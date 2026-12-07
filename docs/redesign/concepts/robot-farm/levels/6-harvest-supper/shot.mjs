// A quick picture of the level for checking: NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node shot.mjs [query] [name] [WxH]
// It serves docs/redesign on port 8847, opens index.html?<query>&fx=on, waits for window.farm.ready, saves pictures/check/<name>.jpg and prints the sizes.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const PORT = 8847, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const [query = '', name = 'check', size = '1280x720'] = process.argv.slice(2); const [W, H] = size.split('x').map(Number);
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const p = await b.newPage({ viewport: { width: W, height: H } });
p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => { if (m.type() === 'error' || m.text().startsWith('LOG')) console.log('CON', m.text()); });
try { await p.goto(`http://localhost:${PORT}/${folder}/index.html?${query}&fx=on`); await p.waitForFunction(() => window.farm && window.farm.ready, null, { timeout: 60000 }); await p.waitForTimeout(+process.env.WAIT || 2500);
  fs.mkdirSync(path.join(here, 'pictures', 'check'), { recursive: true }); await p.screenshot({ path: path.join(here, 'pictures', 'check', `${name}.jpg`), type: 'jpeg', quality: 88 });
  console.log(JSON.stringify(await p.evaluate(() => window.farm.sizes && window.farm.sizes()))); }
catch (e) { console.log('FAILED', e.message.split('\n')[0]); }
await b.close(); srv.close(); process.exit(0);
