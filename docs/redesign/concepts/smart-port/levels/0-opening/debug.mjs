// A short look inside the toy's first click (for the builder; takes no pictures). Serves docs/redesign on port 8911 or the next free port.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
let PORT = 8911; for (;;) { const ok = await new Promise((res) => { srv.once('error', () => res(false)); srv.listen(PORT, () => res(true)); }); if (ok) break; PORT++; if (PORT > 8930) throw new Error('no free port'); }
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] }); const ctx = await b.newContext({ viewport: { width: 1280, height: 720 } }); const p = await ctx.newPage();
p.on('pageerror', (e) => console.log('page error', e.message)); p.on('console', (m) => console.log('console', m.type(), m.text()));
await p.goto(`http://localhost:${PORT}/${folder}/index.html?speed=2&at=told3`); await p.waitForFunction(() => window.port && document.querySelector('#say'), null, { timeout: 120000 }); await p.waitForTimeout(4000);
const look = async (w) => console.log(w, JSON.stringify(await p.evaluate(() => ({ step: window.port.step, phase: window.port.state.phase, mode: document.body.dataset.instruct || '', t: window.port.toyTime(), running: window.port.state.running, beam: window.port.state.beam.length, targets: window.port.targets }))));
await look('told3');
const yd = await p.evaluate(() => window.port.targets.yard); await p.mouse.click(yd[0], yd[1]); await p.waitForTimeout(800); await look('after yard');
await p.locator('[data-instruct="last"]').click(); await p.waitForTimeout(1500); await look('after last');
const m = await p.evaluate(() => window.port.targets.mouth); const hit = await p.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e ? e.tagName + '.' + e.className + ' ' + (e.dataset.place || '') : 'none'; }, m); console.log('at the mouth ring', m, hit);
await p.evaluate(() => { window.__log = []; const r = document.querySelector('.op-ring[data-place="mouth"]'); const old = r.onclick; r.onclick = (e) => { window.__log.push('onclick'); try { old(e); window.__log.push('ok'); } catch (x) { window.__log.push('threw ' + x.message); } };
  for (const ty of ['pointerdown', 'pointerup', 'click']) { window.addEventListener(ty, (e) => window.__log.push('win-capture ' + ty + ' ' + e.target.className), true); r.addEventListener(ty, () => window.__log.push('ring ' + ty)); } });
await p.mouse.click(m[0], m[1]); await p.waitForTimeout(1500); await look('after mouth'); console.log(JSON.stringify(await p.evaluate(() => window.__log)));
await b.close(); srv.close();
