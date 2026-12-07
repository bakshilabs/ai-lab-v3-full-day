// Shoots the balcony from a few candidate cameras, for choosing the camera only (not part of the level).
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const PORT = 8835;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
const list = JSON.parse(fs.readFileSync(path.join(here, process.argv[2] || 'camlist.json'), 'utf8'));
fs.mkdirSync(path.join(here, 'pictures/cam'), { recursive: true });
try {
  for (const [name, q] of list) { const p = await browser.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', (e) => console.log('PAGE ERROR', e.message));
    await p.goto(`http://localhost:${PORT}/concepts/power-city/levels/4-grid-balancer/camtest.html?fx=on&${q}`); await p.waitForFunction(() => window.ready, null, { timeout: 120000 }); await p.waitForTimeout(1500);
    await p.screenshot({ path: path.join(here, 'pictures/cam', name + '.jpg'), type: 'jpeg', quality: 85 }); console.log('shot', name); await p.close(); }
} finally { await browser.close(); srv.close(); }
