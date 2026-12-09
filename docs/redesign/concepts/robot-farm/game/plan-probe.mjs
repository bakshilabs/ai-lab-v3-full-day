// For the proud plan's round 1: one picture of the joined game (or of a level page), an expression evaluated in the page, and pixels sampled from
// the picture. It never overwrites a picture: it stops if the output file exists. Port 8819, its own server.
//   node plan-probe.mjs <path under docs/redesign, with query> <out.jpg under game/> [secs] [expression] [x,y x,y ...]
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'); const { chromium } = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '../../..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const [url, out, secs = '8', expr = '', ...pts] = process.argv.slice(2); const file = path.join(HERE, out);
if (fs.existsSync(file)) { console.log('the picture exists already, choose a new name:', out); process.exit(2); }
const server = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(p, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); r.end(b); }); });
await new Promise((go) => server.listen(8819, go));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
try { const pg = await browser.newPage({ viewport: { width: 1280, height: 720 } }); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e.stack || e).split('\n').slice(0, 4).join(' | '))); pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(`http://localhost:8819/${url}`); await pg.waitForTimeout(+secs * 1000);
  // PROBE_HOVER=<name of a target of window.game.targets()>, or x,y: the mouse rests there before the picture
  if (process.env.PROBE_HOVER) { const h = process.env.PROBE_HOVER; const xy = /^\d+,\d+$/.test(h) ? h.split(',').map(Number) : await pg.evaluate((k) => window.game.targets()[k], h); console.log('hover at', JSON.stringify(xy)); await pg.mouse.move(xy[0], xy[1], { steps: 8 }); await pg.waitForTimeout(900); }
  if (expr) { try { console.log('value:', JSON.stringify(await pg.evaluate(expr))); } catch (e) { console.log('value error:', e.message.split('\n')[0]); } await pg.waitForTimeout(600); }
  fs.mkdirSync(path.dirname(file), { recursive: true }); const buf = await pg.screenshot({ path: file, type: 'jpeg', quality: 88 }); console.log('picture', out);
  if (pts.length) { const png = (await pg.screenshot({ type: 'png' })).toString('base64');
    const px = await pg.evaluate(async ([b64, list]) => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
      return list.map((p) => { const [a, b] = p.split(',').map(Number); const d = x.getImageData(a - 2, b - 2, 5, 5).data; let r = 0, g = 0, bl = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; bl += d[i + 2]; } return `${p}: ${Math.round(r / 25)} ${Math.round(g / 25)} ${Math.round(bl / 25)}`; }); }, [png, pts]);
    console.log(px.join('\n')); }
  console.log('errors:', [...new Set(errs)].join('\n') || 'none');
} finally { await browser.close(); server.close(); }
