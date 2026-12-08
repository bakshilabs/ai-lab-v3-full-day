// mouse.mjs proves the hand (BUILDER-RULES.md section 6). It never calls a function of the game and never presses anything by its words: it
// reads where each target is from window.farm.targets(), then uses only the mouse (move, press, release at pixel positions, with real pauses).
// It reads window.farm only to check what happened. Pictures go to pictures/mouse/. Run from this folder:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node mouse.mjs [--part careful|careless|middle|hover|sizes]
// Crop Doctor has nothing to drag (BRIEF.md: "There is no dragging"), so part 3 of the rules (every drag also as two clicks) does not apply.
import fs from 'fs'; import path from 'path';
import { chromium, here, serve, URL0, sleep, hand, sheet } from './tools/common.mjs';
const args = process.argv.slice(2), part = (() => { const i = args.indexOf('--part'); return i >= 0 ? args[i + 1] : 'all'; })();
const dir = path.join(here, 'pictures', 'mouse'); fs.mkdirSync(dir, { recursive: true });
const srv = await serve(), browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] }), errors = [], fails = [], allShots = [];
const check = (ok, what) => { console.log(ok ? 'ok  ' : 'FAIL', what); if (!ok) fails.push(what); };
async function open(W = 1280, H = 720, q = '') { const ctx = await browser.newContext({ viewport: { width: W, height: H } }), page = await ctx.newPage(); const sub = path.join(dir, `${W}x${H}`); fs.mkdirSync(sub, { recursive: true });
  const M = hand(page, sub, errors); M.label = `${W}x${H}`; await page.goto(`${URL0}${q}`); await M.until(() => window.farm && window.farm.mode() === 'leaf' && !!window.farm.targets().leaf, 30000); await sleep(1200); return { ctx, page, M }; }
const sayOk = async (M, where) => { const s = await M.farm(() => window.farm.say()); check(s.length > 10, `${M.label} ${where}: Florence's box has words`); };
// the cut test: nothing the child must read or press lies outside the picture or under the band
async function nothingCut(M, where) { const bad = await M.farm(() => { const v = document.getElementById('view').getBoundingClientRect(), out = [];
    for (const e of document.querySelectorAll('#hud > *:not([hidden]), .rf-eye, .btn, .bub')) { if (!e.getClientRects().length || getComputedStyle(e).display === 'none' || getComputedStyle(e).opacity === '0') continue; const r = e.getBoundingClientRect(); if (!r.width) continue;
      const inBand = e.closest('.band'); const box = inBand ? document.querySelector('.band').getBoundingClientRect() : v; if (r.left < box.left - 1 || r.right > box.right + 1 || r.top < box.top - 1 || r.bottom > box.bottom + 1) out.push(`${e.className || e.id} ${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.right)},${Math.round(r.bottom)}`); }
    return out; }); check(!bad.length, `${M.label} ${where}: nothing is cut by an edge or the band ${bad.join(' | ')}`); }

// ---- 1 and 6: the careful play, by mouse alone ------------------------------------------------------------------------------------------------
async function careful(W, H) { const { ctx, M } = await open(W, H); const t = Date.now();
  await M.shot('careful-open'); await nothingCut(M, 'leaf view'); await sayOk(M, 'opening');
  const plan = { A: 'treat', B: 'leave', C: 'leave', D: 'watch', E: 'treat', F: 'leave' };
  for (const L of Object.keys(plan)) { if (L !== 'A') { await M.click(`shelf:${L}`); await sleep(700); }
    if (L === 'C') { await M.click('wipe'); await M.until(() => !!document.querySelector('.bub.fern.click'), 8000); await M.click('bubble'); await sleep(500); await M.shot('careful-C-card'); }
    if (L === 'E') { await M.click('turn'); await sleep(900); const lf = await M.where('leaf'); await M.move(lf[0], lf[1] - 20); await sleep(400); await M.shot('careful-E-under'); }
    await M.click(`act:${plan[L]}`); await sleep(400); }
  await M.shot('careful-all-set'); await nothingCut(M, 'all set');
  await M.click('days'); await M.until(() => window.farm.mode() === 'result' && window.farm.marks().length === 2 && window.farm.marks().every(Boolean), 25000); await sleep(500);
  await M.shot('careful-result'); await nothingCut(M, 'result'); await sayOk(M, 'result');
  await M.click('plant:E'); await sleep(400); await M.shot('careful-card-E');
  await M.click('teach'); await sleep(1300); await M.click('plant:C'); await sleep(1200); await M.click('plant:E'); await sleep(1300); await M.shot('careful-pages'); await nothingCut(M, 'two pages');
  await M.click('send'); await M.until(() => ['ask', 'end'].includes(window.farm.mode()), 20000); await sleep(400); await M.shot('careful-asks'); await nothingCut(M, 'second row');
  for (const k of ['row2:F', 'row2:D']) { await M.click(k); await sleep(600); await nothingCut(M, `small view ${k}`); await M.click('act:leave'); await sleep(500); }
  await M.until(() => window.farm.mode() === 'end', 10000); await sleep(2000); await M.shot('careful-end'); await nothingCut(M, 'end'); await sayOk(M, 'end');
  const c = await M.farm(() => window.farm.counts); console.log(`${M.label} careful play: ${((Date.now() - t) / 1000).toFixed(0)} s, counts ${JSON.stringify(c)}`);
  check(c.longestWait <= 9.5, `${M.label} longest wait ${c.longestWait} s`); allShots.push(...M.shots); await ctx.close(); }

// ---- 2: the careless play ------------------------------------------------------------------------------------------------------------------------
async function careless() { const { ctx, page, M } = await open(); const dbl = async (name) => { const p = await M.where(name); await M.move(p[0], p[1]); await page.mouse.dblclick(p[0], p[1]); await sleep(250); };
  const empty = [[700, 470], [1000, 470], [200, 300], [1240, 470], [640, 300]];
  for (let i = 0; i < 10; i++) { const [x, y] = empty[i % empty.length]; await M.press(x, y); } await sayOk(M, 'after ten clicks on the empty picture'); await M.shot('careless-empty-clicks');
  const t0 = await M.targets(); for (const k of Object.keys(t0).filter((k) => k.startsWith('label:'))) await M.press(t0[k][0], t0[k][1]); await sayOk(M, 'after clicking every label');
  for (const L of ['A', 'B', 'C', 'D', 'E', 'F']) { if (L !== 'A') await dbl(`shelf:${L}`); await dbl('act:treat'); await dbl('turn'); await dbl('wipe'); await dbl('next'); await dbl(`shelf:${L}`); await dbl('act:leave'); }
  await dbl('shelf:A'); await dbl('act:treat'); await dbl('shelf:B'); await dbl('act:treat'); await dbl('shelf:C'); await dbl('act:treat'); await dbl('shelf:D'); await M.click('act:treat'); await sleep(300);
  check(/bottle is empty/.test(await M.farm(() => window.farm.say())), 'a fourth dose shakes the bottle and Florence explains'); await M.shot('careless-empty-bottle');
  const acts = await M.farm(() => window.farm.acts()); check(Object.values(acts).filter((a) => a === 'treat').length === 3, `never more than three doses (${JSON.stringify(acts)})`);
  await dbl('days'); for (let i = 0; i < 16; i++) { await M.press(200 + (i * 71) % 900, 150 + (i * 53) % 330); const t = await M.targets(); if (t.change) break; }
  await M.until(() => window.farm.mode() === 'result', 20000); await sleep(1600); await sayOk(M, 'result after careless test'); await M.shot('careless-result');
  const r = await M.farm(() => ({ tags: window.farm.tags(), shown: window.farm.shown() })); check(r.tags[0] === r.shown.spread && r.tags[1] === r.shown.wasted, `careless result: tags ${r.tags} agree with the result`);
  for (const k of Object.keys(await M.targets()).filter((k) => k.startsWith('label:'))) { const p = (await M.targets())[k]; if (p) await M.press(p[0], p[1]); }
  await dbl('change'); await sleep(600); await dbl('days'); await M.until(() => window.farm.mode() === 'result', 20000); await sleep(1500); await M.shot('careless-second');
  await dbl('try:0'); await dbl('try:1'); await dbl('teach'); await sleep(200); for (let i = 0; i < 4; i++) await M.press(640, 480);
  await sleep(900); await dbl('plant:A'); await sleep(900); await dbl('plant:B'); await sleep(900); await M.click('plant:B'); await sleep(900); await M.click('plant:F'); await sleep(900);
  const pages = await M.farm(() => window.farm.added()); check(pages.length === 2, `two pages after double-clicks (${pages})`);
  await dbl('send'); for (let i = 0; i < 10; i++) await M.press(300 + i * 60, 300); await M.until(() => ['ask', 'end'].includes(window.farm.mode()), 20000); await sleep(400); await M.shot('careless-row');
  const rowKeys = Object.keys(await M.targets()).filter((x) => x.startsWith('row2:'));
  for (const k of rowKeys) { if ((await M.farm(() => window.farm.mode())) === 'end') break; await dbl(k); await dbl('act:watch'); await dbl('act:treat'); await sleep(300); }
  check(!(await M.farm(() => String(window.getSelection()).trim())),'double-clicks select no words on the page');
  await M.until(() => window.farm.mode() === 'end', 15000); await sleep(1500); await sayOk(M, 'careless end'); await M.shot('careless-end');
  allShots.push(...M.shots); await ctx.close(); }

// ---- 4: the dead middle of every target ------------------------------------------------------------------------------------------------------------
async function middle() { const { ctx, M } = await open();
  for (const L of ['B', 'C', 'D', 'E', 'F', 'A']) { await M.click(`shelf:${L}`); await sleep(600); check((await M.farm(() => window.farm.cur())) === L, `the middle of pot ${L} on the shelf brings leaf ${L}`); }
  for (const a of ['watch', 'leave', 'treat']) { await M.click(`act:${a}`); await sleep(300); const acts = await M.farm(() => window.farm.acts()); check(acts.A === a && Object.keys(acts).length === 1, `the middle of ${a} chooses ${a} for A and nothing else`); }
  await M.click('turn'); await sleep(900); check((await M.farm(() => window.farm.cur())) === 'A', 'turning the leaf keeps the same plant');
  for (const L of ['B', 'C', 'D', 'E', 'F']) { await M.click(`shelf:${L}`); await sleep(500); await M.click('act:leave'); await sleep(250); }
  await M.click('days'); await M.until(() => window.farm.mode() === 'result' && window.farm.marks().length === 2, 25000); await sleep(800);
  for (const L of ['A', 'B', 'C', 'D', 'E', 'F']) { await M.click(`plant:${L}`); await sleep(400); const c = await M.farm(() => document.querySelector('.pcard').dataset.letter); check(c === L, `the middle of plant ${L} on the bench shows its own card`); }
  await M.shot('middle-card'); await M.click('teach'); await sleep(1300);
  for (const L of ['D', 'F']) { await M.click(`plant:${L}`); await sleep(1300); } check(JSON.stringify(await M.farm(() => window.farm.added())) === '["D","F"]', 'the middle of two plants makes exactly those two pages');
  await M.click('plant:D'); await sleep(600); check(JSON.stringify(await M.farm(() => window.farm.added())) === '["F"]', 'a second click takes a page back'); await M.click('plant:C'); await sleep(1300);
  await M.click('send'); await M.until(() => ['ask', 'end'].includes(window.farm.mode()), 20000); await sleep(400);
  const t = await M.targets(); for (const k of Object.keys(t).filter((x) => x.startsWith('row2:'))) { await M.click(k); await sleep(500); check((await M.farm(() => document.getElementById('small').dataset.letter)) === k.split(':')[1], `the middle of ${k} opens its own small leaf view`); await M.click('act:leave'); await sleep(400); }
  await M.shot('middle-end'); allShots.push(...M.shots); await ctx.close(); }

// ---- 5: hover over things that are only alive -----------------------------------------------------------------------------------------------------
async function hover() { const { ctx, page, M } = await open(); const t = await M.targets(); let moved = 0, tried = 0;
  const clip = (p) => ({ x: Math.max(0, p[0] - 60), y: Math.max(0, p[1] - 60), width: 120, height: 120 });
  const toys = ['toy:fern', 'toy:joe', 'toy:bottle', 'toy:mog', 'toy:pot0', 'toy:pot12', 'toy:pepper', ...Object.keys(t).filter((k) => k.startsWith('label:'))].filter((k) => t[k]);
  for (const k of toys) { const p = t[k]; if (p[1] > 700 || p[0] < 0 || p[0] > 1280) continue; tried++; await M.move(p[0] - 40, p[1] + 10, 4); await sleep(150); await M.move(p[0], p[1], 6); await sleep(80);
    const a = await page.screenshot({ clip: clip(p), type: 'png' }); await sleep(500); const b = await page.screenshot({ clip: clip(p), type: 'png' }); const diff = !a.equals(b); if (diff) moved++; console.log(diff ? 'moved' : 'STILL', k); }
  await M.shot('hover-last'); check(moved >= 10, `hovered ${tried} things that are only alive, ${moved} moved`); allShots.push(...M.shots); await ctx.close(); }

try {
  if (part === 'all' || part === 'careful') await careful(1280, 720);
  if (part === 'all' || part === 'careless') await careless();
  if (part === 'all' || part === 'middle') await middle();
  if (part === 'all' || part === 'hover') await hover();
  if (part === 'all' || part === 'sizes') { await careful(1024, 768); await careful(1280, 680); }
  if (part === 'sizes2') { await careful(1366, 768); await careful(1920, 1080); }
} catch (e) { console.log('STOPPED', e.message); fails.push(e.message); }
if (allShots.length) await sheet(browser, allShots, path.join(dir, part === 'all' ? 'sheet.jpg' : `sheet-${part}.jpg`), `Crop Doctor, mouse.mjs ${part}`);
console.log(`page errors: ${errors.length}`); console.log(fails.length ? `FAILED: ${fails.length}\n${fails.join('\n')}` : 'PASSED');
await browser.close(); srv.close();
