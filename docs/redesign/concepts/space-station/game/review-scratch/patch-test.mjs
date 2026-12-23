// reviewer's test picture: serves one level with text replacements made on the way to the browser. Nothing on disk is changed.
//   node patch-test.mjs <level folder> <at> <seconds> <name> <patch file: JSON list of [file ending, from, to]> [clicks: JSON list of target keys]
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const [level, at, wait, name, pf] = process.argv.slice(2), patches = pf ? JSON.parse(fs.readFileSync(pf, 'utf8')) : [];
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(root, u); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); r.setHeader('cache-control', 'no-store'); const ps = patches.filter((p) => u.endsWith(p[0])); if (!ps.length) return fs.createReadStream(f).pipe(r); let t = fs.readFileSync(f, 'utf8'); for (const [, a, b] of ps) { if (!t.includes(a)) console.log('PATCH NOT FOUND', a.slice(0, 60)); t = t.split(a).join(b); } r.end(t); });
let port = 9477; for (;;) { const ok = await new Promise((r) => { srv.once('error', () => r(false)); srv.listen(port, () => r(true)); }); if (ok) break; port++; }
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.setDefaultTimeout(400000);
p.on('pageerror', (e) => console.log('ERR', e.message.slice(0, 300)));
await p.goto(`http://localhost:${port}/concepts/space-station/levels/${level}/index.html?at=${at}`);
await p.waitForFunction(() => window.ready && document.fonts.status === 'loaded');
await p.waitForTimeout(+wait * 1000);
await p.screenshot({ path: path.join(here, 'test', `${name}.jpg`), type: 'jpeg', quality: 86 });
console.log('step', await p.evaluate(() => window.station && window.station.step));
await b.close(); srv.close();
