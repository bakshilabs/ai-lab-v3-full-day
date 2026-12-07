// Quick pictures of the level at its ?at= steps, for checking while building: saves pictures/shots/<name>.jpg and prints errors and state.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node shot.mjs "name::at=wrong::4000" ...   (the last part is how long to wait, in ms)
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../..');
const PORT = 8816, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const out = path.join(here, 'pictures', 'shots'); fs.mkdirSync(out, { recursive: true });
for (const a of process.argv.slice(2)) { const [name, query, ms, size] = a.split('::'); const [w, h] = (size || '1280x720').split('x').map(Number); const p = await b.newPage({ viewport: { width: w, height: h } });
  p.on('pageerror', (e) => console.log('ERR', name, e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CON', name, m.text()); });
  try { await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=on&${query}`); await p.waitForTimeout(+(ms || 4000));
    await p.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 85 });
    const st = await p.evaluate(() => ({ step: window.farm && window.farm.step, say: window.farm && window.farm.say(), shown: window.farm && window.farm.shown(), boards: window.farm && window.farm.boards(), measure: window.farm && window.farm.measure() }));
    console.log(name, JSON.stringify(st)); }
  catch (e) { console.log(name, 'FAILED', e.message.split('\n')[0]); }
  await p.close(); }
await b.close(); srv.close();
