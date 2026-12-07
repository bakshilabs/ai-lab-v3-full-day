// One still picture of a page of this level, for judging the look: node still.mjs <page with query> <out name> [WxH]
// Serves docs/redesign on port 8842 and stops its own server at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const [page = 'look.html', name = 'look', size = '1280x720'] = process.argv.slice(2), [W, H] = size.split('x').map(Number), PORT = 8842;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', (e) => console.log('PAGE ERROR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
const folder = path.relative(root, here).split(path.sep).join('/');
try { await p.goto(`http://localhost:${PORT}/${folder}/${page}${page.includes('?') ? '&' : '?'}fx=on`); await p.waitForFunction(() => window.ready, null, { timeout: 60000 }); await p.waitForTimeout(1200);
  fs.mkdirSync(path.join(here, 'pictures', 'check'), { recursive: true }); const file = path.join(here, 'pictures', 'check', `${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 88 });
  console.log(file, JSON.stringify(await p.evaluate(() => window.sizes || null))); } catch (e) { console.log('FAILED', e.message.split('\n')[0]); }
await b.close(); srv.close();
