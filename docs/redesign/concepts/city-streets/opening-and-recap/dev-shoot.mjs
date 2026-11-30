// A quick look for the designer: opens the page with each query given, waits, and saves a small picture of each in the scratch folder given first.
//   node dev-shoot.mjs <out dir> <page> <name=query[@seconds]> ...
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(8811);
await new Promise((r) => srv.once('listening', r));
const [out, page, ...shots] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
for (const sh of shots) { const name = sh.slice(0, sh.indexOf('=')), [query, sec = 6] = sh.slice(sh.indexOf('=') + 1).split('@'); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', (e) => console.log('ERR', name, (e.stack || e.message).split('\n').slice(0, 4).join(' | '))); p.on('console', (m) => { if (m.type() === 'error') console.log('CON', name, m.text()); });
  try { await p.goto(`http://localhost:8811/concepts/city-streets/opening-and-recap/${page}?fx=on&${query.replace(/,/g, '&')}`); await p.waitForFunction(() => window.part, null, { timeout: 120000 }); await p.waitForTimeout(sec * 1000); await p.screenshot({ path: `${out}/${name}.jpg`, type: 'jpeg', quality: 80, timeout: 180000 }); console.log(name, 'ok'); } catch (e) { console.log(name, 'FAILED', e.message.split('\n')[0]); }
  await p.close(); }
await b.close(); srv.close(); process.exit(0);
