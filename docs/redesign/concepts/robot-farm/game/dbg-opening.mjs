// A short look for the repair round of 7 December: Training Table's end, 3 and 12 seconds after it opens, to see Nell's and Grandad Joe's heads. Port 8819.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node dbg-opening.mjs
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(8819);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
page.on('pageerror', (e) => console.log('PAGEERROR', String(e)));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), OUT = path.join(here, 'pictures', 'repairs-review', 'after');
await page.goto('http://localhost:8819/concepts/robot-farm/levels/1-training-table/index.html?at=end');
await sleep(3000); await page.screenshot({ path: path.join(OUT, 'table-end-3s.jpg'), type: 'jpeg', quality: 80 });
await sleep(9000); await page.screenshot({ path: path.join(OUT, 'table-end-12s.jpg'), type: 'jpeg', quality: 80 });
console.log('step', await page.evaluate(() => window.farm && window.farm.step));
await browser.close(); srv.close();
