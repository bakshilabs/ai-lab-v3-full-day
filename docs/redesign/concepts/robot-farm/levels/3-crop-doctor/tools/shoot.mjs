// Takes still pictures of compose.html for checking the composition of the three cameras. Run from the level's folder:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node tools/shoot.mjs leaf bench row2 [--size 1280x720] [--q L=C]
// It serves docs/redesign on port 8814, saves pictures in tools/shots/, prints where the main things are on the screen, and stops its own server.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../..');
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; }, size = opt('--size', '1280x720'), [W, H] = size.split('x').map(Number), q = opt('--q', '');
const names = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((qq, r) => { const f = path.join(root, decodeURIComponent(qq.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(8814);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] }); fs.mkdirSync(path.join(here, 'shots'), { recursive: true });
try {
  for (const n of names) { const p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CON', m.text()); });
    await p.goto(`http://localhost:8814/concepts/robot-farm/levels/3-crop-doctor/tools/compose.html?shot=${n}&fx=on${q ? '&' + q : ''}`); await p.waitForFunction(() => window.ready, null, { timeout: 60000 });
    const f = path.join(here, 'shots', `${n}-${size}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 88 }); console.log(f, JSON.stringify(await p.evaluate(() => window.boxes))); await p.close(); }
} catch (e) { console.log('FAILED', e.message.split('\n')[0]); }
await b.close(); srv.close();
