// Camera trials for the repair after the independent review: one picture per variant in pictures/repairs-review/cam/, with the sizes on screen.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node repair-cam.mjs '<json list of {name, cam, ppl, at, size}>'
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../..');
const PORT = 8815, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const list = JSON.parse(process.argv[2]); const out = path.join(here, 'pictures', 'repairs-review', 'cam'); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
for (const v of list) { const [W, H] = (v.size || '1280x720').split('x').map(Number); const p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', (e) => console.log('ERR', v.name, e.message));
  const q = `?fx=on${v.at ? `&at=${v.at}` : ''}${v.cam ? `&cam=${encodeURIComponent(JSON.stringify(v.cam))}` : ''}${v.ppl ? `&ppl=${encodeURIComponent(JSON.stringify(v.ppl))}` : ''}`;
  try { await p.goto(`http://localhost:${PORT}/${folder}/index.html${q}`); await p.waitForFunction(() => window.farm && window.farm.state, null, { timeout: 60000 }); await p.waitForTimeout(v.wait || 3500);
    if (v.night) { await p.evaluate(() => { window.farm.test.go(); }); await p.waitForTimeout(400); await p.evaluate(() => { window.farm.test.go(); });
      for (let k = 1; k <= 8; k++) { await p.waitForTimeout(v.night); await p.screenshot({ path: path.join(out, `${v.name}-${k}.jpg`), type: 'jpeg', quality: 80 }); console.log(v.name, k, JSON.stringify(await p.evaluate(() => [window.farm.state().step, window.farm.state().clock]))); } }
    await p.screenshot({ path: path.join(out, `${v.name}.jpg`), type: 'jpeg', quality: 85 });
    if (v.diag) console.log(v.name, 'targets', JSON.stringify(await p.evaluate(() => { const t = window.farm.targets(), o = {}; for (const k of ['bed1', 'bed2', 'bed3', 'bed4', 'bed5', 'bed6', 'flag2', 'flag5', 'empty']) { const q = t[k]; if (!q) continue; const e = document.elementFromPoint(q[0], q[1]); o[k] = [Math.round(q[0]), Math.round(q[1]), e ? (e.className || e.tagName) : null]; } return o; })));
    const sz = await p.evaluate(() => window.farm.sizes()); console.log(v.name, JSON.stringify({ drip: sz.drip, nell: sz.nell, kit: sz.kit, beds: [1, 2, 3, 4, 5, 6].map((i) => `${sz['bed' + i].w}x${sz['bed' + i].h}`) })); }
  catch (e) { console.log(v.name, 'FAILED', e.message.split('\n')[0]); }
  await p.close(); }
await b.close(); srv.close();
