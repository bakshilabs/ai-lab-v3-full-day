// Single pictures for composing the cameras: node shot.mjs name::query::ms ...   (saved in pictures/check/). --photo also saves the photograph itself.
// --size 1024x768 changes the window. It serves docs/redesign on port 8821 with its own server and stops it at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const PORT = +(process.env.PORT || 8821);
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; }, [W, H] = opt('--size', '1280x720').split('x').map(Number);
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
// PICS_SUB=<folder> writes the pictures into pictures/<folder>/ instead of pictures/check/ (a new folder for every run)
const SUB = process.env.PICS_SUB || 'check', out = path.join(here, 'pictures', SUB); fs.mkdirSync(out, { recursive: true });
try {
  for (const a of args.filter((q) => q.includes('::'))) { const [name, query, ms = 4000] = a.split('::');
    const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(240000);
    let shown = 0; p.on('pageerror', (e) => { if (shown++ < 3) console.log('PAGE ERROR', e.message, (e.stack || '').split('\n').slice(1, 4).join(' | ')); }); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE ERROR', m.text().slice(0, 300)); });
    const t0 = Date.now(); await p.goto(`http://localhost:${PORT}/concepts/wildlife-detective/levels/0-the-quiet-river/index.html?fx=on&${query}`);
    await p.waitForFunction(() => window.wild && window.wild.photo, null, { timeout: 90000 }); console.log(name, 'ready after', Date.now() - t0, 'ms');
    await p.waitForTimeout(+ms); await p.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 85 }); console.log(`pictures/${SUB}/${name}.jpg`, await p.evaluate(() => JSON.stringify({ step: window.wild.step, at: window.wild.photo.at, ride: window.wild.ride || null })));
    if (args.includes('--photo')) { const url = await p.evaluate(() => window.wild.photo.url); fs.writeFileSync(path.join(out, 'photo.jpg'), Buffer.from(url.split(',')[1], 'base64')); console.log(`pictures/${SUB}/photo.jpg`); }
    await p.close(); }
} finally { await browser.close(); srv.close(); }
