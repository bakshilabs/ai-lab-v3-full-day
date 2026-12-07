// A test of candidate cameras for Water Predictor: saves one picture each in pictures/cams/ and prints the size on screen of every bed.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node camshot.mjs
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../..');
const PORT = 8815, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const CAMS = JSON.parse(fs.readFileSync(path.join(here, 'cams.json'), 'utf8'));
const out = path.join(here, 'pictures', 'cams'); fs.mkdirSync(out, { recursive: true });
for (const [name, v] of Object.entries(CAMS)) { const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', (e) => console.log('ERR', e.message));
  try { await p.goto(`http://localhost:${PORT}/${folder}/camtest.html?fx=on&v=${encodeURIComponent(JSON.stringify(v))}`); await p.waitForFunction(() => window.ready, null, { timeout: 60000 }); await p.waitForTimeout(800);
    await p.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 85 }); const o = await p.evaluate(() => window.out);
    console.log(name, 'view', o.view.join('x')); for (const d of o.beds) console.log(`  bed ${d.n}: x ${d.l}..${d.r} (${d.r - d.l} wide) y ${d.t}..${d.b}  board ${d.board.l}..${d.board.r} y ${d.board.t}..${d.board.b}`);
    for (const f of o.figs) console.log(`  ${f.who}: ${f.b - f.t} tall at x ${f.l}..${f.r} y ${f.t}..${f.b}`); }
  catch (e) { console.log(name, 'FAILED', e.message.split('\n')[0]); }
  await p.close(); }
await b.close(); srv.close();
