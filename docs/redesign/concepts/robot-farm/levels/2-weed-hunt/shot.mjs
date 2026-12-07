// Single test pictures of Weed Hunt, for checking the look: node shot.mjs tag row3 result end [--size 1280x720] [--wait 3000]
// Each name opens index.html?at=<name> and saves pictures/check/<name>.jpg. Port 8813. It starts and stops its own server.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const [W, H] = opt('--size', '1280x720').split('x').map(Number), waitMs = +opt('--wait', 3500), names = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(8813);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] }); const out = path.join(here, 'pictures', 'check'); fs.mkdirSync(out, { recursive: true });
for (const name of names.length ? names : ['tag']) { const [at, extra] = name.split('+'); const p = await b.newPage({ viewport: { width: W, height: H } });
  p.on('pageerror', (e) => console.log('PAGE ERROR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  await p.addInitScript(() => { try { localStorage.removeItem('robotfarm.v1'); } catch (e) { /* none */ } });
  await p.goto(`http://localhost:8813/concepts/robot-farm/levels/2-weed-hunt/index.html?fx=on&at=${at}${extra ? `&${extra}` : ''}`); await p.waitForFunction(() => window.farm, null, { timeout: 60000 }); await p.waitForTimeout(waitMs);
  const file = path.join(out, `${name.replace(/[^a-z0-9-]/gi, '_')}-${W}x${H}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 88 });
  console.log(file, JSON.stringify(await p.evaluate(() => ({ step: window.farm.step, m: window.farm.measure(), say: window.farm.say() })))); await p.close(); }
await b.close(); srv.close();
