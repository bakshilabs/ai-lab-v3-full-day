// play.mjs proves the story (BUILDER-RULES.md section 6). It plays the sample path of BRIEF.md with the real mouse, at pixel positions read
// from window.farm.targets(), saves a numbered picture of every step in pictures/play/, prints every page error, the record and the four counts,
// and fails if a number in Florence's sentence differs from the tag that shows the same thing. Run from this folder:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs [--size 1024x768] [--at]
// --at saves one picture of each ?at= step instead. The sample path already takes the try-again path ("Change what you did").
import { fast, picsOr } from '../../farm/fast.mjs';
import fs from 'fs'; import path from 'path';
import { chromium, here, serve, URL0, sleep, hand, sheet } from './tools/common.mjs';
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; }, size = opt('--size', '1280x720'), [W, H] = size.split('x').map(Number);
const dir = picsOr(path.join(here, 'pictures', size === '1280x720' ? 'play' : `play-${size}`)); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const srv = await serve(), browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] }), errors = [], fails = [];
const ctx = await browser.newContext({ viewport: { width: W, height: H } }), page = await fast(await ctx.newPage()), M = hand(page, dir, errors);
const check = (ok, what) => { if (!ok) { fails.push(what); console.log('FAIL', what); } };
// the numbers in Florence's sentence must equal the two tags
async function agree(label) { const r = await M.farm(() => ({ shown: window.farm.shown(), tags: window.farm.tags(), say: window.farm.say(), marks: window.farm.marks() }));
  const words = { no: 0, one: 1, two: 2, a: 1 }; const spreadSaid = /No blight spread/.test(r.say) ? 0 : +(r.say.match(/spread to (\d+)/) || [])[1]; const wastedSaid = /no dose was wasted/.test(r.say) ? 0 : +(r.say.match(/(\d+) doses? (?:was|were) used/) || [])[1];
  console.log(label, JSON.stringify(r)); check(spreadSaid === r.tags[0] && r.tags[0] === r.shown.spread, `${label}: spread in the sentence ${spreadSaid}, on the tag ${r.tags[0]}`); check(wastedSaid === r.tags[1] && r.tags[1] === r.shown.wasted, `${label}: wasted in the sentence ${wastedSaid}, on the tag ${r.tags[1]}`); void words; }
const choose = async (L, act) => { if (L) { await M.click(`shelf:${L}`); await sleep(700); } await M.click(`act:${act}`); await sleep(500); };

try {
  if (args.includes('--at')) {
    for (const at of ['leafA', 'leafC', 'days', 'result', 'teach', 'row2', 'end']) { await page.goto(`${URL0}?at=${at}`); await sleep(at === 'days' ? 6000 : at === 'row2' ? 7000 : at === 'end' ? 16000 : 4500); await M.shot(`at-${at}`); }
  } else {
    await page.goto(URL0); await M.until(() => window.farm && window.farm.mode() === 'leaf' && !!window.farm.targets().leaf, 30000); await sleep(1500);
    // (backlog plan 6) the two instruction pages: "Next" on page one; on page two the glass is moved over the leaf (or "Show me" is pressed), then "Look at the leaf"
    { const pressAt = async (sel) => { const b = await page.$(sel); if (!b) return false; const r = await b.boundingBox(); if (!r) return false; await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2, { steps: 8 }); await sleep(150); await page.mouse.down(); await sleep(70); await page.mouse.up(); await sleep(700); return true; };
      await M.shot('page-1'); await pressAt('[data-instruct=next]'); await sleep(900); await M.shot('page-2');
      const lf = await M.where('leaf'); await page.mouse.move(lf[0], lf[1], { steps: 14 }); await sleep(400); await page.mouse.move(lf[0] + 40, lf[1] + 10, { steps: 6 }); await sleep(800);
      if (!(await pressAt('[data-instruct=last]'))) { await pressAt('[data-instruct=showme]'); await sleep(5000); await pressAt('[data-instruct=last]'); }
      await M.until(() => !document.body.dataset.instruct, 20000); await sleep(800); }
    await M.shot('opens-on-A');
    // the magnifying glass over A's spots, then treat A
    const leaf = await M.where('leaf'); await M.move(leaf[0] - 30, leaf[1] - 40, 14); await sleep(500); await M.shot('glass-over-A');
    await choose(null, 'treat'); await M.shot('A-treated');
    await choose('B', 'leave');
    await M.click('shelf:C'); await sleep(900); await M.shot('C-fern-says-sick'); await M.click('act:treat'); await sleep(400);
    await M.click('shelf:D'); await sleep(3200); await M.shot('D-not-sure-joe'); await M.click('act:leave'); await sleep(400);
    await choose('E', 'leave'); await choose('F', 'leave'); await M.shot('all-have-a-plan');
    // the test: three days in 9 seconds
    await M.click('days'); const t0 = Date.now();
    for (const ms of [1400, 3600, 6000, 8400]) { await sleep(Math.max(0, ms - (Date.now() - t0))); await M.shot(`days-${ms}`); }
    await M.until(() => window.farm.mode() === 'result' && window.farm.marks().every(Boolean) && window.farm.marks().length === 2, 20000); console.log('days took', ((Date.now() - t0) / 1000).toFixed(1), 's'); await sleep(600);
    await M.shot('result-1'); await agree('first result');
    await M.click('plant:A'); await sleep(500); await M.shot('card-A'); await M.click('plant:C'); await sleep(500); await M.shot('card-C');
    // change what you did: the ready-made acts, looking under E and wiping C
    await M.click('change'); await sleep(900); await M.shot('back-on-day-1');
    await M.click('shelf:C'); await sleep(800); await M.click('wipe'); await M.until(() => !!document.querySelector('.bub.fern.click'), 8000); await sleep(300); await M.shot('C-wiped'); await M.click('bubble'); await sleep(500); await M.shot('C-match-card'); await M.click('act:leave');
    await M.click('shelf:D'); await sleep(700); await M.click('act:watch');
    await M.click('shelf:E'); await sleep(700); await M.click('turn'); await sleep(1100); const l2 = await M.where('leaf'); await M.move(l2[0] + 10, l2[1] - 30, 12); await sleep(500); await M.shot('E-underside'); await M.click('act:treat');
    await sleep(400); await M.shot('second-plan');
    await M.click('days'); const t1 = Date.now(); await sleep(2300); await M.shot('days-again');
    await M.until(() => window.farm.mode() === 'result' && window.farm.marks().length === 2 && window.farm.marks().every(Boolean), 20000); console.log('second days took', ((Date.now() - t1) / 1000).toFixed(1), 's'); await sleep(600);
    await M.shot('result-2'); await agree('second result');
    await M.click('try:0'); await sleep(700); await M.shot('try-1-again'); await agree('first try shown again'); await M.click('try:1'); await sleep(700);
    // two new pages for Fern
    await M.click('teach'); await sleep(1500); await M.shot('teach');
    await M.click('plant:C'); await sleep(1300); await M.click('plant:E'); await sleep(1400); await M.shot('two-pages');
    await M.click('send'); const t2 = Date.now(); for (const ms of [2700, 5600, 8000]) { await sleep(Math.max(0, ms - (Date.now() - t2))); await M.shot(`row2-${ms}`); }
    await M.until(() => ['ask', 'end'].includes(window.farm.mode()), 20000); console.log('row took', ((Date.now() - t2) / 1000).toFixed(1), 's'); await sleep(500); await M.shot('fern-asks');
    const row2 = await M.farm(() => window.farm.row2()); console.log('second row', JSON.stringify(row2.out.map((o) => [o.letter, o.sure ? o.answer : 'not sure'])));
    check(JSON.stringify(row2.out.map((o) => (o.sure ? o.answer : null))) === JSON.stringify(['Not sick', 'Sick', null, 'Sick', null]), 'with C and E added Fern answers Not sick, Sick, not sure, Sick, not sure');
    for (const o of row2.out.filter((x) => !x.sure)) { await M.click(`row2:${o.letter}`); await sleep(700); await M.shot(`small-${o.letter}`); await M.click(o.letter === 'F' ? 'act:leave' : 'act:leave'); await sleep(600); }
    await M.until(() => window.farm.mode() === 'end', 10000); await sleep(2200); await M.shot('end');
    const out = await M.farm(() => ({ counts: window.farm.counts, decisions: window.farm.decisions, record: window.farm.record(), say: window.farm.say() }));
    console.log('end words:', out.say); console.log('record:', out.record);
    const c = out.counts; console.log(`COUNTS before the last press: moves on ${c.moveOn} (the last button makes ${c.moveOn + 1}), decisions ${c.decisions}, longest wait ${c.longestWait} s, first action ${c.firstAction} s`);
    console.log('decisions:', out.decisions.join(' '));
    check(c.moveOn + 1 <= 6 && c.decisions >= 8 && c.longestWait <= 9.5 && c.firstAction <= 4, 'the four counts');
    await M.click('last'); await sleep(1500); await M.shot('after-play-again');
  }
} catch (e) { console.log('STOPPED', e.message); fails.push(e.message); try { await M.shot('stopped'); } catch (e2) { /* no picture */ } }
await sheet(browser, M.shots, path.join(dir, 'sheet.jpg'), `Crop Doctor, play.mjs ${size}${args.includes('--at') ? ' --at' : ''}`);
console.log(`pictures: ${M.shots.length} in ${dir}`); console.log(`page errors: ${errors.length}`); console.log(fails.length ? `FAILED: ${fails.length}` : 'PASSED');
await browser.close(); srv.close();
