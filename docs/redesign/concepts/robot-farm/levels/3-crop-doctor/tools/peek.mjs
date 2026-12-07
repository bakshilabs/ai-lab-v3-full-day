// A quick look at the level for building it: opens index.html with the given query, waits, saves one picture and prints the errors and sizes.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node tools/peek.mjs "at=result" 6 [--size 1280x720] [--name x] [--hover x,y]
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../..');
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; }, size = opt('--size', '1280x720'), [W, H] = size.split('x').map(Number);
const q = args[0] || '', secs = +(args[1] || 5), name = opt('--name', (q.replace(/[^a-z0-9]+/gi, '-') || 'start') + '-' + size), hover = opt('--hover', '');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((qq, r) => { const f = path.join(root, decodeURIComponent(qq.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(8814);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] }); fs.mkdirSync(path.join(here, 'shots'), { recursive: true });
try { const p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CON', m.text()); });
  await p.goto(`http://localhost:8814/concepts/robot-farm/levels/3-crop-doctor/index.html?${q}`); await p.waitForTimeout(secs * 1000);
  if (hover) { const [x, y] = hover.split(',').map(Number); await p.mouse.move(x - 30, y - 10); await p.mouse.move(x, y, { steps: 5 }); await p.waitForTimeout(400); }
  const f = path.join(here, 'shots', `${name}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 88 });
  console.log(f); console.log(JSON.stringify(await p.evaluate(() => ({ step: window.farm && window.farm.step, say: window.farm && window.farm.say(), m: window.farm && window.farm.measure(), counts: window.farm && window.farm.counts }))));
} catch (e) { console.log('FAILED', e.message.split('\n')[0]); }
await b.close(); srv.close();
