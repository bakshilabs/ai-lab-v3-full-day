// A small check for the pressable revision: opens Training Table inside the joined game with a full book, and presses the belt's button with the
// real mouse, logging what the level hears.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', f.endsWith('.js') ? 'text/javascript' : f.endsWith('.css') ? 'text/css' : f.endsWith('.html') ? 'text/html' : 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(8818);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] }), pg = await browser.newPage({ viewport: { width: 1280, height: 720 } });
pg.on('pageerror', (e) => console.log('PAGE ERROR', e.message)); pg.on('console', (m) => console.log('console', m.text()));
await pg.goto('http://localhost:8818/concepts/robot-farm/game/index.html?step=1&part=at%3Dfill'); await pg.waitForTimeout(10000);
const fr = pg.frames().find((f) => /levels/.test(f.url())); console.log('frame', fr.url());
await fr.evaluate(() => { const a = document.getElementById('act'); for (const k of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) document.addEventListener(k, (e) => console.log(k, e.target.className || e.target.tagName, Math.round(e.clientX), Math.round(e.clientY)), true); });
const box = await (await pg.$('#hold iframe')).boundingBox(); console.log('frame box', JSON.stringify(box));
const press = async (p) => { await pg.mouse.move(p[0] + box.x, p[1] + box.y, { steps: 10 }); await pg.waitForTimeout(180); await pg.mouse.down(); await pg.waitForTimeout(70); await pg.mouse.up(); await pg.waitForTimeout(500); };
for (const [id, h] of [['ripe1', 'Ripe'], ['ripe2', 'Ripe'], ['ripe3', 'Ripe'], ['ripe4', 'Ripe'], ['ripe5', 'Ripe'], ['ripe6', 'Ripe'], ['green-medium', 'Not ripe yet'], ['brown-medium', 'Rotten']]) {
  let q = await fr.evaluate(() => window.farm.targets()); if (!q.tray[id]) { console.log('no', id); continue; } await press(q.tray[id]); q = await fr.evaluate(() => window.farm.targets()); await press(q.headings[h]); }
await pg.waitForTimeout(1500);
const t = await fr.evaluate(() => window.farm.targets()); console.log('step', await fr.evaluate(() => window.farm.step), 'act', JSON.stringify(t.act));
const xy = [t.act[0] + box.x, t.act[1] + box.y];
await pg.mouse.move(xy[0], xy[1], { steps: 10 }); await pg.waitForTimeout(180); await pg.mouse.down(); await pg.waitForTimeout(70); await pg.mouse.up(); await pg.waitForTimeout(1500);
console.log('step after press', await fr.evaluate(() => window.farm.step));
console.log('at the point', await fr.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e && (e.className || e.tagName); }, t.act));
console.log('parent at the point', await pg.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e && (e.className || e.tagName); }, xy));
await browser.close(); srv.close();
