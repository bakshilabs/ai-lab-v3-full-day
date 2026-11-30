// A quick look for the design agent only: opens the part, does a few things given on the command line, and saves pictures in pictures/quick/.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(8814);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.setDefaultTimeout(240000); p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CON', m.text()); });
const out = path.join(here, 'pictures/quick'); fs.mkdirSync(out, { recursive: true });
await p.goto(`http://localhost:8814/concepts/city-streets/redesign-the-street/index.html?fx=on&speed=${process.env.SPEED || 1}`); await p.waitForFunction(() => window.part, null, { timeout: 300000 });
const shot = async (name) => { await p.screenshot({ path: path.join(out, name + '.jpg'), type: 'jpeg', quality: 80, timeout: 180000 }); console.log('saved', name); };
const script = (await import(path.resolve(process.argv[2]))).default; try { await script({ p, shot }); } catch (e) { console.log('FAILED', e.message.split('\n')[0]); await shot('failed'); }
await b.close(); srv.close();
