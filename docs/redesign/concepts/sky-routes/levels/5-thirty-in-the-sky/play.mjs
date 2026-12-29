// Plays Thirty in the Sky on the brief's sample path and saves a picture of every step in pictures/play/, then a contact sheet pictures/play/sheet.jpg.
//   node play.mjs                    the sample path with the ready-made record
//   node play.mjs --again            the same, and before keeping the day: "First" in "Afternoons", then "Run the whole day again" (pictures/play-again/)
//   node play.mjs --bad              a record with a pad on the school roof (pads 2, 3, 6): after the first morning "Move the pad" is pressed (pictures/play-bad/)
//   node play.mjs --speed 3          everything three times as fast, for a quick check
//   node play.mjs --pause            Part 2, stage 3: the morning and the afternoon are paused, a drone, a sky taxi and a pin are clicked, and the day is carried on
//   --out <folder>                   saves the pictures of a run in another folder
//   --size 1024x768 changes the size of the pictures, --port the port (8826)
//   node play.mjs --at "name::at=day&rush=groups::6000" ...   single pictures of later steps (name :: the page's query :: how long to wait), saved in pictures/check/
// It serves docs/redesign and uses the pre-installed Playwright Chromium with software WebGL. It prints one line for each picture, every page error,
// the four counts (moveOn, decisions, longestWait, firstAction) and the record skyroutes.v1.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const args = process.argv.slice(2), opt = (name, d) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : d; };
const port = +opt('--port', 8826), speed = +opt('--speed', 1), single = args.includes('--at'), again = args.includes('--again'), bad = args.includes('--bad'), [W, H] = opt('--size', '1280x720').split('x').map(Number);
const pauseRun = args.includes('--pause');
const out = opt('--out', '') ? opt('--out', '') : again ? 'pictures/play-again' : bad ? 'pictures/play-bad' : 'pictures/play';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(port);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const BASE = `http://localhost:${port}`, URL = `${BASE}/concepts/sky-routes/levels/5-thirty-in-the-sky/index.html`; let errors = 0, n = 0;
// the ready-made record of DIRECTION.md, or one with a pad on the school roof (site 2)
const RECORD = { colour: 'orange', pads: bad ? [2, 3, 6] : [1, 3, 6], rules: { painted: [[4, 7], [10, 3], [11, 3], [10, 7], [11, 7]], zones: { school: true, lake: true, planes: true }, extra: 0, gap: 5, heights: 2 }, way: { path: 'wide', minutes: 6, delayed: 7, byHand: true } };
const open = async (query) => { const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(300000);
  p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  await p.addInitScript((rec) => { try { if (!sessionStorage.getItem('played')) { localStorage.removeItem('skyroutes.discovery.v1'); localStorage.setItem('skyroutes.v1', rec); sessionStorage.setItem('played', '1'); } } catch (e) { /* no record */ } }, JSON.stringify(RECORD));
  await p.goto(`${URL}?speed=${speed}&${query}`); await p.waitForFunction(() => window.sky && window.sky.step, null, { timeout: 400000 }); return p; };
const save = async (p, dir, name) => { fs.mkdirSync(path.join(here, dir), { recursive: true }); const file = path.join(here, dir, `${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84, timeout: 240000 }); console.log(`${dir}/${name}.jpg`, fs.statSync(file).size, 'bytes', await p.evaluate(() => `${window.sky.step}, longest wait so far ${window.sky.counts.longestWait}`)); return file; };
// whether the board or the day board is inside the picture, and whether any button is cut or any text under 14 px
const fitOf = (p) => p.evaluate(() => { const v = document.getElementById('view').getBoundingClientRect(), app = document.querySelector('.app').getBoundingClientRect(), small = [], cut = [];
  for (const el of document.querySelectorAll('.board:not([hidden]) *, .tray *, .say *')) { if (!el.offsetParent || !el.childNodes.length || ![...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim())) continue; const fs = parseFloat(getComputedStyle(el).fontSize); if (fs < 14) small.push(el.textContent.trim().slice(0, 30));
    // a button's turning outline (its ::before) lies outside the button and is not part of it, so a button's words are measured against the button's own box
    if (el.tagName === 'BUTTON') { const g = document.createRange(); g.selectNodeContents(el); const w = g.getBoundingClientRect(), b = el.getBoundingClientRect(); if (w.left < b.left - 1 || w.right > b.right + 1 || w.top < b.top - 2 || w.bottom > b.bottom + 2) cut.push(el.textContent.trim().slice(0, 30)); continue; }
    if (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 2) cut.push(el.textContent.trim().slice(0, 30)); }
  for (const el of document.querySelectorAll('.board:not([hidden]) button, .tray button')) { const r = el.getBoundingClientRect(); if (!r.width) continue; if (r.bottom > app.bottom + 1 || r.right > app.right + 1 || r.left < app.left - 1) cut.push(`outside: ${el.textContent.trim().slice(0, 30)}`);
    const box = el.closest('.rbs, .board'); if (box) { const b = box.getBoundingClientRect(); if (r.bottom > b.bottom + 1 || r.right > b.right + 1) cut.push(`clipped: ${el.textContent.trim().slice(0, 30)}`); } }
  const b = document.querySelector('.board:not([hidden])'), sc = b ? [...b.querySelectorAll('.col')].map((c) => c.scrollHeight - c.clientHeight) : [];
  return { overflowCols: sc, small, cut, spareBelowView: Math.round(v.bottom - app.bottom) }; });
const sheet = async (dir) => { const files = fs.readdirSync(path.join(here, dir)).filter((f) => f.endsWith('.jpg') && f !== 'sheet.jpg').sort(); const cols = 4, w = 400, h = Math.round(w * H / W);
  const p = await browser.newPage({ viewport: { width: cols * (w + 8) + 8, height: Math.ceil(files.length / cols) * (h + 30) + 8 } });
  await p.setContent(`<body style="margin:0;padding:4px;background:#222;display:flex;flex-wrap:wrap;font:13px sans-serif;color:#eee">${files.map((f) => `<figure style="margin:4px;width:${w}px"><img src="${BASE}/concepts/sky-routes/levels/5-thirty-in-the-sky/${dir}/${f}" style="width:${w}px;height:${h}px;display:block"><figcaption>${f}</figcaption></figure>`).join('')}</body>`);
  await p.waitForLoadState('networkidle'); await p.screenshot({ path: path.join(here, dir, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); await p.close(); console.log(`${dir}/sheet.jpg made from ${files.length} pictures`); };

if (single) { for (const a of args.slice(args.indexOf('--at') + 1).filter((q) => q.includes('::'))) { const [name, query, ms = 5000] = a.split('::'); const p = await open(query); await p.waitForTimeout(+ms);
  if (query.includes('board=1')) { await p.click('button:text-is("My rules")', { force: true }); await p.waitForTimeout(1200); }
  await save(p, opt('--out', 'pictures/check'), name); console.log('   fit', JSON.stringify(await fitOf(p))); await p.close(); } }
else {
  const p = await open(''), shot = async (name, ms = 1500) => { await p.waitForTimeout(ms); await save(p, out, `${String(++n).padStart(2, '0')}-${name}`); };
  const press = (words) => p.click(`button:text-is("${words}")`, { force: true }), step = (name) => p.waitForFunction((s) => window.sky.step === s, name);
  // A part is held at a share of its length while its picture is taken, because the recording machine does not keep time. hold(1) lets it run to its end.
  const hold = (k) => p.evaluate((v) => { window.sky.S.holdAt = v; }, k), held = (k) => p.waitForFunction((v) => window.sky.S.heldAt === v, k);
  const runTo = async (button, part, stops, names) => { await hold(stops[0] ?? 1); await press(button); for (let i = 0; i < stops.length; i++) { await held(stops[i]); await shot(names[i], 1200); await hold(stops[i + 1] ?? 1); } await step(`after-${part}`); };
  const rules = async (...choices) => { await press('My rules'); await step('rules'); for (const c of choices) { await press(c); await p.waitForTimeout(300); } };
  const fit = async (label) => { const f = await fitOf(p); console.log(`   fit of ${label}`, JSON.stringify(f), f.small.length || f.cut.length || f.overflowCols.some((v) => v > 1) ? 'NOT RIGHT' : 'right'); };

  if (pauseRun) { const S3 = () => p.evaluate(() => ({ u: window.sky.S.u, crafts: window.sky.crafts() })), say = () => p.evaluate(() => document.getElementById('say').textContent);
    const click = async (i) => { const q = await p.evaluate((k) => window.sky.craftSpot(k), i); await p.mouse.click(q[0], q[1]); await p.waitForTimeout(1200); return p.evaluate(() => [...document.querySelectorAll('.craftsign')].map((e) => [...e.children].map((c) => c.textContent).join(' | ')).join(' ; ')); };
    const still = async (label) => { const a = await S3(); await p.waitForTimeout(6000); const b = await S3(); const far = Math.max(...a.crafts.map((c, i) => Math.hypot(...c.at.map((v, j) => v - b.crafts[i].at[j])))); console.log(`   ${label}: the clock moved ${(b.u - a.u).toFixed(3)}, the farthest a craft moved ${far.toFixed(2)}, smallest click area ${Math.min(...b.crafts.map((c) => c.px)).toFixed(0)} px, states ${JSON.stringify(b.crafts.reduce((o, c) => ({ ...o, [c.state]: (o[c.state] || 0) + 1 }), {}))}`); return b.crafts; };
    // a craft well inside the picture, clear of the others and of the signs
    const pickOne = (list, ok) => list.map((c, i) => ({ ...c, i })).filter((c) => ok(c) && c.x > 260 && c.x < W - 260 && c.y > 150 && c.y < H * 0.62).sort((a, b) => list.filter((q) => Math.hypot(q.x - a.x, q.y - a.y) < 60).length - list.filter((q) => Math.hypot(q.x - b.x, q.y - b.y) < 60).length)[0];
    await shot('first-screen', 4000); await hold(0.62); await press('Start the morning'); await held(0.62); await shot('morning-with-the-pause-button', 800); await press('Pause'); await hold(1); await p.waitForTimeout(1500);
    let list = await still('morning paused'); console.log('   Florence:', await say()); const drone = pickOne(list, (c) => c.kind === 'drone' && c.state === 'Flying'); console.log('   clicked', drone && drone.k, '->', drone && await click(drone.i)); await shot('morning-paused-craft-sign', 600);
    const pin = await p.evaluate(() => window.sky.pinSpot(0)); if (pin) { await p.mouse.click(pin[0], pin[1]); await shot('morning-paused-pin-sign', 1000); } else console.log('   no pin yet');
    console.log('   rules button in the tray:', await p.evaluate(() => [...document.querySelectorAll('#tray button')].map((b) => b.textContent).join(', '))); await press('Carry on'); await step('after-morning'); console.log('   counts', JSON.stringify(await p.evaluate(() => window.sky.counts)));
    await hold(0.14); await press('Start the afternoon'); await held(0.14); await press('Pause'); await hold(1); await p.waitForTimeout(1500); list = await still('afternoon paused in the wind');
    const st0 = await p.evaluate(() => [...document.querySelectorAll('.streaks i')].map((e) => e.getBoundingClientRect().left)); await p.waitForTimeout(2500); const st1 = await p.evaluate(() => [...document.querySelectorAll('.streaks i')].map((e) => e.getBoundingClientRect().left)); console.log('   the wind\'s streaks moved', Math.max(...st0.map((v, i) => Math.abs(v - st1[i]))).toFixed(1), 'px');
    const other = pickOne(list, (c) => c.kind === 'taxi') || pickOne(list, () => true); console.log('   clicked', other.k, '->', await click(other.i)); await shot('afternoon-paused-craft-sign', 600); { const f = await fitOf(p); console.log('   fit', JSON.stringify(f)); }
    await press('Carry on'); await shot('afternoon-carries-on', 400); await step('after-afternoon'); await shot('afternoon-ends', 1500); console.log('   counts', JSON.stringify(await p.evaluate(() => window.sky.counts)));
    console.log('   discoveries earned:', await p.evaluate(() => Object.keys((JSON.parse(localStorage.getItem('skyroutes.discovery.v1') || '{}').got) || {}).join(', ') || 'none')); console.log(errors ? `${errors} page errors` : 'no page errors'); await browser.close(); srv.close(); process.exit(errors ? 1 : 0); }
  await shot('first-screen', 4000);
  await runTo('Start the morning', 'morning', [0.3, 0.6], ['morning-at-3-seconds', 'morning-at-6-seconds']); await shot('morning-ends', 1500);
  const pin = await p.evaluate(() => window.sky.pinSpot(0)); if (pin) { await p.mouse.click(pin[0], pin[1]); await shot('first-pin', 1000); } else console.log('NO PIN after the first morning');
  if (bad) {   // the pad on the school roof: open the board, press "Move the pad", and see it fly to its new site
    await rules(); await shot('board-pad-on-school', 1200); await press('Move the pad'); await p.waitForTimeout(800); await shot('pad-moving', 300); await step('rules');
    await p.waitForFunction(() => !document.querySelector('.board').hidden); await shot('pad-moved-switch-on', 1200);
    console.log('pads now', await p.evaluate(() => JSON.stringify(window.sky.S.pads)), 'school switch', await p.evaluate(() => window.sky.R.zones.school)); await fit('the board'); await press('Back to the sky'); await step('after-morning');
    await runTo('Run the morning again', 'morning', [], []); await shot('morning-after-the-pad-moved', 1500); }
  await rules(); await shot('board', 1200); await fit('the board'); await press('Send drones in small groups'); await shot('board-small-groups', 800); await press('Back to the sky'); await step('after-morning');
  await runTo('Run the morning again', 'morning', [], []); await shot('calm-morning', 1500);
  await runTo('Start the afternoon', 'afternoon', [0.2, 0.7], ['afternoon-at-2-seconds', 'afternoon-at-7-seconds']); await shot('afternoon-ends', 1500);
  await rules('Fly slowly and leave a bigger gap', 'Take the parcel back to the Depot'); await shot('board-wind-and-pad', 800); await press('Back to the sky'); await step('after-afternoon');
  await runTo('Run the afternoon again', 'afternoon', [], []); await shot('afternoon-four-not-finished', 1500);
  await rules('Go to the next nearest pad'); await press('Back to the sky'); await step('after-afternoon');
  await runTo('Run the afternoon again', 'afternoon', [], []); await shot('afternoon-next-pad', 1500);
  await runTo('Start the evening', 'evening', [0.2, 0.6], ['evening-at-2-seconds', 'evening-at-6-seconds']); await shot('evening-ends', 1500);
  await rules('Land on the nearest pad and call for help'); await press('Back to the sky'); await step('after-evening');
  await runTo('Run the evening again', 'evening', [], []); await shot('evening-sensor-rule', 1500);
  await press('See the whole day'); await step('day'); await shot('whole-day', 1500); await fit('the day board'); console.log('day counts', JSON.stringify(await p.evaluate(() => window.sky.day())));
  if (again) {
    await p.click('.dtab'); await shot('tries-tab-opened', 1200);   // the tries are a compact tab that opens on a press
    await p.click('.drow[data-part="afternoon"] .rb:text-is("First")', { force: true }); await shot('first-afternoon-shown', 1500);
    await press('Run the whole day again'); await step('after-morning'); await press('Start the afternoon'); await step('after-afternoon'); await press('Start the evening'); await step('after-evening'); await shot('whole-day-again-ends', 1500);
    await press('See the whole day'); await step('day'); await shot('whole-day-after-again', 1500); }
  await press('Keep this day'); await step('end'); await shot('end', 4000);
  console.log('counts', JSON.stringify(await p.evaluate(() => window.sky.counts)));
  console.log('discoveries earned:', await p.evaluate(() => Object.keys((JSON.parse(localStorage.getItem('skyroutes.discovery.v1') || '{}').got) || {}).join(', ') || 'none')); 
  console.log('record written:', await p.evaluate(() => localStorage.getItem('skyroutes.v1'))); await p.close(); await sheet(out); }
console.log(errors ? `${errors} page errors` : 'no page errors'); await browser.close(); srv.close(); process.exit(errors ? 1 : 0);
