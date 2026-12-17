// T-Minus 60: single pictures of single page loads, for checking the framing while building.
//   node look.mjs "<query>" [name] [WxH] [seconds]    e.g. node look.mjs "at=warning" warning 1280x720 4
// Port 8912 (another builder of this game may be using it: the script waits for it to be free). Each run writes to a new folder under pictures/.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../../..');
const PORT = 8912, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); r.setHeader('cache-control', 'no-store'); fs.createReadStream(f).pipe(r); });
for (let i = 0; ; i++) { const ok = await new Promise((res) => { srv.once('error', () => res(false)); srv.listen(PORT, () => res(true)); }); if (ok) break; if (i > 90) { console.log('FAILED port', PORT, 'stays busy'); process.exit(1); } console.log('port busy, waiting'); await new Promise((r) => setTimeout(r, 10000)); }
const [qs = '', name = 'look', size = '1280x720', secs = '3'] = process.argv.slice(2); const [w, h] = size.split('x').map(Number);
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-');
const out = path.join(here, 'pictures', `look-${stamp}`); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist'] }); let errors = 0;
try { const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', (e) => { errors++; console.log('ERR', e.message, (e.stack || '').split('\n').slice(1, 4).join(' | ')); }); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 300)); });
  await p.goto(`http://localhost:${PORT}/${folder}/index.html?${qs}`); await p.waitForFunction(() => window.ready, null, { timeout: 120000 }); await p.waitForTimeout(+secs * 1000);
  const file = path.join(out, `${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84 }); console.log('picture', file);
  const info = await p.evaluate(() => (window.base && window.base.probe ? window.base.probe() : null)); if (info) console.log('probe', JSON.stringify(info));
} catch (e) { errors++; console.log('FAILED', e.message.split('\n')[0]); }
await b.close(); srv.close(); process.exit(errors ? 1 : 0);
