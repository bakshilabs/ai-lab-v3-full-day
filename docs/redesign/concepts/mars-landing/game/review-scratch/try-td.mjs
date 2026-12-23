// reviewer's test: Touchdown's second camera with a lower aim, without changing any game file (the scene file is changed on its way to the page)
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..'), types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.woff2': 'font/woff2' };
const s = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); r.setHeader('cache-control', 'no-store'); fs.createReadStream(f).pipe(r); });
await new Promise((r) => s.listen(9497, r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
const tries = JSON.parse(process.argv[2]);
for (const [name, eye, at, fov, q] of tries) {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.route('**/6-touchdown/scene.js', async (route) => { let t = fs.readFileSync(path.join(root, 'concepts/mars-landing/levels/6-touchdown/scene.js'), 'utf8'); const a = 'eye: [x - 1.2, 1.75, 4.4], at: [x - 1.2, 1.95, -6.8], fov: 40'; if (!t.includes(a)) console.log('NOT FOUND'); t = t.replace(a, `eye: [x - 1.2, ${eye[0]}, ${eye[1]}], at: [x - 1.2, ${at}, -6.8], fov: ${fov}`); await route.fulfill({ body: t, contentType: 'text/javascript' }); });
  await p.goto(`http://localhost:9497/concepts/mars-landing/levels/6-touchdown/index.html?at=${q || 'ladder'}&record=none&speed=4`, { timeout: 180000 });
  for (let i = 0; i < 360 && !(await p.evaluate(() => window.ready)); i++) await p.waitForTimeout(500);
  await p.waitForTimeout(9000); await p.screenshot({ path: path.join(here, `td-${name}.jpg`), type: 'jpeg', quality: 86, timeout: 180000 }); console.log('done', name, await p.evaluate(() => window.basin && window.basin.step)); await p.close(); }
await b.close(); s.close();
