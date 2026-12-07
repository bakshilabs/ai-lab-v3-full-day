// A short check used while building: opens the first result, presses the change button and drags one page back to the crate.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..'), PORT = 8842;
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', f.endsWith('.js') ? 'text/javascript' : f.endsWith('.css') ? 'text/css' : f.endsWith('.html') ? 'text/html' : 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] }); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('pageerror', (e) => console.log('PAGE ERROR', e.message)); p.on('console', (m) => console.log('CONSOLE', m.text()));
const folder = path.relative(root, here).split(path.sep).join('/');
await p.goto(`http://localhost:${PORT}/${folder}/index.html?at=result`); await p.waitForFunction(() => window.ready); await p.waitForTimeout(2500);
let t = await p.evaluate(() => window.farm.targets()); console.log('act', t.act, 'step', await p.evaluate(() => window.farm.step));
await p.mouse.move(...t.act, { steps: 8 }); await p.waitForTimeout(200); await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(800);
t = await p.evaluate(() => window.farm.targets()); console.log('step', await p.evaluate(() => window.farm.step), 'pages', JSON.stringify(t.pages), 'trayZone', t.trayZone);
const from = t.pages.ripe2; await p.mouse.move(...from, { steps: 8 }); await p.waitForTimeout(150); await p.mouse.down(); await p.waitForTimeout(80); await p.mouse.move(from[0] - 60, from[1] - 40, { steps: 8 }); await p.mouse.move(...t.trayZone, { steps: 10 }); await p.waitForTimeout(150);
await p.screenshot({ path: path.join(here, 'pictures', 'check', 'dbg-held.jpg'), type: 'jpeg' }); await p.mouse.up(); await p.waitForTimeout(800);
t = await p.evaluate(() => window.farm.targets()); console.log('after: pages', Object.keys(t.pages).join(' '), 'say', await p.evaluate(() => document.getElementById('say').innerText));
await b.close(); srv.close();
