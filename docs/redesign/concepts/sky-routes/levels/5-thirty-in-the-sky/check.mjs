// The second scripted run: checks in the real page that the day comes out as the brief says and that a rule changes what happens.
//   node check.mjs     (port 8826; run it only when no other render of this level is running)
// 1. The ready-made record: the day gives 8, 30, 3, 3 with no surprise rules, and 0, 30, 0, 0 once the four good rules are added and every part is run again.
// 2. Each part run again with its rule added brings something different from its first run.
// 3. A record with a pad on the school roof (pads 2, 3, 6): the morning brings the school line; "Move the pad" on the board moves the pad and turns the switch on;
//    the morning run again then brings something different.
// Parts are run at once, with no animation (window.sky.run), so this takes a minute or two. It prints "yes" or "NO" for every check.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..'), port = 8826;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(port);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let errors = 0, fails = 0;
const want = (ok, what) => { console.log(ok ? 'yes' : 'NO ', what); if (!ok) fails++; };
const rec = (pads) => JSON.stringify({ colour: 'orange', pads, rules: { painted: [[4, 7], [10, 3], [11, 3], [10, 7], [11, 7]], zones: { school: true, lake: true, planes: true }, extra: 0, gap: 5, heights: 2 }, way: { path: 'wide', minutes: 6, delayed: 7, byHand: true } });
const open = async (pads) => { const p = await browser.newPage({ viewport: { width: 1280, height: 720 } }); p.setDefaultTimeout(300000); p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); });
  await p.addInitScript((r) => { try { localStorage.setItem('skyroutes.v1', r); } catch (e) { /* none */ } }, rec(pads));
  await p.goto(`http://localhost:${port}/concepts/sky-routes/levels/5-thirty-in-the-sky/index.html?speed=4`); await p.waitForFunction(() => window.sky && window.sky.step, null, { timeout: 400000 }); return p; };
const run = (p, part) => p.evaluate((x) => window.sky.run(x), part), day = (p) => p.evaluate(() => window.sky.day()), rule = (p, c, v) => p.evaluate(([a, b]) => window.sky.rule(a, b), [c, v]);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b), show = (l) => l.map((e) => `${e.kind}@${e.min}`).join(' ') || 'nothing';

{ const p = await open([1, 3, 6]); const first = {};
  for (const part of ['morning', 'afternoon', 'evening']) first[part] = await run(p, part);
  const d0 = await day(p); want(same(d0, { close: 8, finished: 30, late: 3, noisy: 3 }), `ready-made record, no surprise rules: ${JSON.stringify(d0)}`);
  for (const [part, card, v] of [['morning', 'rush', 'groups'], ['afternoon', 'wind', 'slow'], ['afternoon', 'pad', 'next'], ['evening', 'sensor', 'land']]) {
    await rule(p, card, v); const again = await run(p, part); want(!same(again, first[part]), `the ${part} run again with ${card} = ${v} brings something different: before ${show(first[part])}; after ${show(again)}`); first[part] = again; }
  const d1 = await day(p); want(same(d1, { close: 0, finished: 30, late: 0, noisy: 0 }), `ready-made record, the four good rules: ${JSON.stringify(d1)}`);
  await rule(p, 'pad', 'depot'); await run(p, 'afternoon'); const d2 = await day(p); want(d2.finished === 26, `"Take the parcel back to the Depot" leaves four journeys not finished: ${JSON.stringify(d2)}`);
  const rows = await p.evaluate(() => ['morning', 'afternoon', 'evening'].map((x) => window.sky.runs[x].length)); want(same(rows, [2, 4, 2]), `every run is kept: ${rows}`);
  await p.close(); }

{ const p = await open([2, 3, 6]); const m1 = await run(p, 'morning');
  want(m1.some((e) => e.fx === 'school'), `a pad on the school roof: the morning brings the school line (${show(m1)})`);
  const locked = await p.evaluate(() => window.sky.R.zones.school); want(locked === false, 'the school switch starts off');
  await p.click('button:text-is("My rules")', { force: true }); await p.waitForFunction(() => window.sky.step === 'rules');
  want(await p.isDisabled('.cb[data-zone="school"]'), 'the school switch cannot be turned on while the pad is there');
  await p.click('button:text-is("Move the pad")', { force: true }); await p.waitForFunction(() => !document.querySelector('.board').hidden && window.sky.R.zones.school === true, null, { timeout: 120000 });
  const st = await p.evaluate(() => ({ pads: window.sky.S.pads, school: window.sky.R.zones.school, gone: !document.querySelector('button[data-move]') }));
  want(same(st.pads, [7, 3, 6]) && st.school && st.gone, `"Move the pad" moves the pad to site 7 and turns the switch on: ${JSON.stringify(st)}`);
  await p.click('button:text-is("Back to the sky")', { force: true }); const m2 = await run(p, 'morning');
  want(!same(m1, m2) && !m2.some((e) => e.fx === 'school'), `the morning run again after the move brings something different: before ${show(m1)}; after ${show(m2)}`);
  await p.close(); }

console.log(errors ? `${errors} page errors` : 'no page errors', fails ? `${fails} checks failed` : 'every check passed'); await browser.close(); srv.close(); process.exit(errors || fails ? 1 : 0);
