// A quick single picture of the journey, for checking while it is built:  node dev-shoot.mjs 0 6.5 12 19   (seconds after the press; "map" is the map before the press)
// It serves docs/redesign on port 8819, uses the pre-installed Playwright Chromium, saves pictures/check/at-<seconds>.jpg and stops its server.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..'), PORT = 8819;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res, rej) => { srv.once('error', rej); srv.listen(PORT, res); });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const extra = process.env.Q || '';
for (const at of process.argv.slice(2)) { const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); p.on('pageerror', (e) => console.log('PAGE ERROR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE ERROR', m.text()); });
  await p.goto(`http://localhost:${PORT}/concepts/city-streets/journey/index.html?fx=on${at === 'map' ? '' : `&at=${at}`}${extra}`); await p.waitForFunction(() => window.journey, null, { timeout: 300000 }); await p.waitForTimeout(6000);
  const file = path.join(here, 'pictures/check', `at-${at}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 86, timeout: 180000 }); console.log(file, Math.round(fs.statSync(file).size / 1024), 'KB'); await p.close(); }
await b.close(); srv.close();
