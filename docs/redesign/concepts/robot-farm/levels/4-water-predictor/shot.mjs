// Test pictures of Water Predictor at named steps: saves pictures/test/<name>.jpg and prints page errors and the sizes on screen.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node shot.mjs [at,at,...] [WxH]
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../..');
const PORT = 8815, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const ats = (process.argv[2] || "saturday").split(","), [W, H] = (process.argv[3] || "1280x720").split("x").map(Number), CAMQ = process.argv[4] ? `&cam=${encodeURIComponent(process.argv[4])}` : "", TAG = process.argv[5] || "";
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const out = path.join(here, 'pictures', 'test'); fs.mkdirSync(out, { recursive: true });
for (const at of ats) { const p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', (e) => console.log('ERR', at, e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', at, m.text()); });
  try { await p.evaluate(() => 0); await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=on${at === "saturday" ? "" : `&at=${at}`}${CAMQ}`); await p.waitForFunction(() => window.farm && window.farm.state, null, { timeout: 60000 }); await p.waitForTimeout(3500);
    await p.screenshot({ path: path.join(out, `${at}-${W}x${H}${TAG}.jpg`), type: 'jpeg', quality: 85 });
    const o = await p.evaluate(() => ({ st: window.farm.state(), sz: window.farm.sizes() })); console.log(at, JSON.stringify(o.st)); console.log('  sizes', JSON.stringify(o.sz)); }
  catch (e) { console.log(at, 'FAILED', e.message.split('\n')[0]); }
  await p.close(); }
await b.close(); srv.close();
