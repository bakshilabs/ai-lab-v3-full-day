// A building tool: node probe.mjs name@eye@at@fov[@extra query] ...   saves pictures/probe/<name>.jpg and prints where the sampling points fall.
// Example: node probe.mjs deck@-8.9,2.16,-23.3@-3,-0.2,8@58
// It serves docs/redesign on port 8824 with its own small server and stops it at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const PORT = 8824;
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), out = path.join(here, 'pictures', 'probe'); fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
try {
  for (const a of args) { const [name, eye, at, fov, extra] = a.split('@');
    const p = await browser.newPage({ viewport: { width: 1280, height: 720 } }); p.setDefaultTimeout(90000);
    p.on('pageerror', (e) => console.log('PAGE ERROR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE ERROR', m.text().slice(0, 300)); });
    await p.goto(`http://localhost:${PORT}/concepts/wildlife-detective/levels/3-rain-on-the-river/probe.html?fx=on&eye=${eye}&at=${at}&fov=${fov || 58}${extra ? '&' + extra : ''}`);
    await p.waitForFunction(() => window.ready, null, { timeout: 90000 }); await p.waitForTimeout(600);
    await p.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 80 });
    console.log(name, JSON.stringify(await p.evaluate(() => window.proj())));
    await p.close(); }
} finally { await browser.close(); srv.close(); }
