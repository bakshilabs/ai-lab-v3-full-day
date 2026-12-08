// One picture of one Sky Routes page, for checking the click revision (7 December 2026).
//   node shot.mjs <page path under docs/redesign> <out.jpg> [WxH] [wait ms] [js run in the page before the picture] [port]
// It serves docs/redesign itself and uses the pre-installed Playwright Chromium with software WebGL. It prints page errors.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const [pg, out, size = '1280x720', pre = 6000, js = '', port = 0] = process.argv.slice(2), [W, H] = size.split('x').map(Number);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(+port);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: W, height: H } });
p.on('pageerror', (e) => console.log('PAGE ERROR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE ERROR', m.text().slice(0, 300)); });
await p.goto(`http://localhost:${srv.address().port}/${pg}`); await p.waitForTimeout(+pre);
if (js) { const r = await p.evaluate(js); if (r !== undefined) console.log('js:', JSON.stringify(r)); await p.waitForTimeout(1500); }
await p.screenshot({ path: out, type: 'jpeg', quality: 84, timeout: 300000 }); console.log('saved', out); await b.close(); srv.close();
