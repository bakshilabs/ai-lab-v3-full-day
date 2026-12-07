// One test picture of the level as it opens, with page errors printed (a working file, not part of the level).
// node shot.mjs [width] [height] [name]
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const PORT = 8835, Wd = +(process.argv[2] || 1280), Ht = +(process.argv[3] || 720), name = process.argv[4] || `test-${Wd}`;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; console.log('404', q.url); return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
fs.mkdirSync(path.join(here, 'pictures/test'), { recursive: true });
try {
  const p = await browser.newPage({ viewport: { width: Wd, height: Ht } });
  p.on('pageerror', (e) => console.log('PAGE ERROR', e.message)); p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('CONSOLE', m.type(), m.text()); });
  await p.goto(`http://localhost:${PORT}/concepts/power-city/levels/4-grid-balancer/index.html`);
  await p.waitForFunction(() => window.pc && window.pc.ready, null, { timeout: 120000 }); await p.waitForTimeout(3500);
  await p.screenshot({ path: path.join(here, 'pictures/test', name + '.jpg'), type: 'jpeg', quality: 85 });
  console.log('shot', name, JSON.stringify(await p.evaluate(() => ({ step: pc.step, say: pc.say(), s: pc.state() }))));
} finally { await browser.close(); srv.close(); }
