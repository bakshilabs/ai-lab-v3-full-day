// A small check for the builder: opens ?at=ready and says which element is under the middle of "Send the crew out", then clicks it.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const PORT = 8911, folder = path.relative(root, here).split(path.sep).join('/');
let srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', f.endsWith('.js') ? 'text/javascript' : f.endsWith('.css') ? 'text/css' : f.endsWith('.html') ? 'text/html' : 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res) => { srv.once('error', () => { srv = null; res(); }); srv.listen(PORT, res); });
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist'] }); const page = await b.newPage({ viewport: { width: 1280, height: 720 } });
page.on('pageerror', (e) => console.log('PAGE ERROR', e.message)); page.on('console', (m) => console.log('CONSOLE', m.type(), m.text().slice(0, 200)));
await page.goto(`http://localhost:${PORT}/${folder}/index.html?at=ready`); await page.waitForTimeout(3500);
const r = await page.evaluate(() => { const p = window.rescue.targets.send; const e = document.elementFromPoint(p[0], p[1]); return { p, step: window.rescue.step, under: e && (e.className || e.tagName), inst: document.body.dataset.instruct || '' }; });
console.log(JSON.stringify(r));
console.log(await page.evaluate(() => { const s = document.querySelector('.rc-send'); return String(s.onclick).slice(0, 80) + ' | ' + s.outerHTML.slice(0, 200); }));
await page.evaluate(() => { document.addEventListener('click', (e) => console.log('click reached', e.target.className), true); });
await page.mouse.click(r.p[0], r.p[1]); await page.waitForTimeout(1500); console.log('after click', await page.evaluate(() => window.rescue.step));
await b.close(); if (srv) srv.close();
