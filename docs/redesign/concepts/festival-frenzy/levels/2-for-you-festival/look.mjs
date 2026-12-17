// Takes single pictures of single page loads of For You Festival, for checking one step or one camera. Run it by full path:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/look.mjs <new folder> "<query>" ["<query>" ...] [--size 1366x768]
// Each query is the part after index.html? (for example "at=meet" or "look=pizzaWheel"). Pictures go to pictures/<new folder>/ with a contact sheet.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
async function listen(port) { return new Promise((res) => { const bad = () => res(false); srv.once('error', bad); srv.listen(port, () => { srv.off('error', bad); res(true); }); }); }
let PORT = 8907; if (!(await listen(8907))) { PORT = 8903; if (!(await listen(8903))) { await listen(0); PORT = srv.address().port; } }
const args = process.argv.slice(2), run = args.shift(); const si = args.indexOf('--size'); const [W, H] = (si >= 0 ? args.splice(si, 2)[1] : '1280x720').split('x').map(Number);
const wi = args.indexOf('--wait'); const WAIT = wi >= 0 ? +args.splice(wi, 2)[1] : 3500;
const out = path.join(here, 'pictures', run); if (fs.existsSync(out)) { console.log('the folder', run, 'is there already; choose a new name'); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] }); const ctx = await b.newContext({ viewport: { width: W, height: H } });
const shots = []; let errors = 0, n = 0;
try {
  for (const q of args) { n++; const p = await ctx.newPage(); p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CON', m.text().slice(0, 300)); } });
    await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=on&${q}`); await p.waitForFunction(() => window.fest, null, { timeout: 120000 }); await new Promise((r) => setTimeout(r, WAIT));
    const file = path.join(out, `${String(n).padStart(2, '0')}-${q.replace(/[^a-z0-9=,.-]/gi, '_').slice(0, 60)}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 85 }); shots.push(file);
    const info = await p.evaluate(() => (window.fest && window.fest.info ? window.fest.info() : '')); console.log(path.basename(file), Math.round(fs.statSync(file).size / 1024) + ' KB', info ? JSON.stringify(info).slice(0, 600) : ''); await p.close(); }
  const cols = Math.min(3, shots.length), cw = 420, ch = Math.round(cw * H / W);
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await ctx.newPage(); await sp.setViewportSize({ width: cols * (cw + 10) + 10, height: 300 });
  await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 13px system-ui,sans-serif}main{display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:10px;padding:10px}figure{margin:0}img{width:${cw}px;height:${ch}px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', shots.length, 'pictures', path.join(out, 'sheet.jpg'));
} catch (e) { errors++; console.log('STOPPED:', e.message.split('\n')[0]); }
finally { await b.close(); srv.close(); }
console.log(errors ? `${errors} errors` : 'no errors'); process.exit(errors ? 1 : 0);
