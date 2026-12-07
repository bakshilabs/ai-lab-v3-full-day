// Checks the reserve with its aliveness at three window sizes (1280 by 720, 1280 by 680 and 1024 by 768): the page loads with no errors, the pointer
// is moved over the picture and clicked in several places (people, water, reeds, trees), and nothing breaks. It saves one picture at each size after
// the clicks, into pictures/alive/, so that a wave, a ring on the water or a bent reed can be seen.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node alive-test.mjs
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const PORT = +process.env.PORT || 8820, folder = path.relative(root, here).split(path.sep).join('/'), out = path.join(here, 'pictures', 'alive');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
fs.mkdirSync(out, { recursive: true });
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
let bad = 0;
for (const [W, H, shot] of [[1280, 720, 'l7-dawn'], [1280, 680, 'l0-jetty'], [1024, 768, 'l6-sunset']]) {
  const p = await b.newPage({ viewport: { width: W, height: H } }); let errors = 0; p.on('pageerror', (e) => { errors++; console.log('ERR', W + 'x' + H, e.message); });
  await p.goto(`http://localhost:${PORT}/${folder}/demo.html?shot=${shot}&fx=on`); await p.waitForFunction(() => window.ready || window.failed, null, { timeout: 120000 });
  const before = await p.evaluate(() => window.s.eye.join(','));
  // sweep the pointer over the picture, then click a grid of points
  for (let i = 0; i <= 12; i++) { await p.mouse.move(W * (0.1 + 0.8 * i / 12), H * (0.45 + 0.3 * Math.sin(i))); await p.waitForTimeout(60); }
  for (const [fx, fy] of [[0.5, 0.6], [0.3, 0.75], [0.7, 0.55], [0.8, 0.4], [0.62, 0.62], [0.2, 0.5], [0.45, 0.7]]) { await p.mouse.click(W * fx, H * fy); await p.waitForTimeout(150); }
  await p.waitForTimeout(400); const after = await p.evaluate(() => window.s.eye.join(','));
  await p.screenshot({ path: path.join(out, `${shot}-${W}x${H}.jpg`), type: 'jpeg', quality: 85 });
  const moved = before !== after; if (moved || errors) bad++;
  console.log(`${W}x${H} ${shot}: ${errors} page errors, camera ${moved ? 'MOVED' : 'did not move'}`); await p.close(); }
await b.close(); srv.close(); process.exit(bad ? 1 : 0);
