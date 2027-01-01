// play.mjs proves the story of Harvest Supper (BUILDER-RULES.md section 6). It plays the brief's sample path with the mouse at pixel
// positions: open the book, turn all the pages, click one example, see the first day and the last, click one small picture, answer Florence's three questions,
// say good night, and end. It plays the path with the ready-made record, with a record in which every first result equals the last, and with the largest
// record, saves a numbered picture of every step into pictures/<run>/, checks every sentence against what is drawn, and prints the four counts.
// --ending plays it as the game page does at the end of the mission (?seg=ending, PART-2-PLAN.md section 6.2): the four messages in their order, with the
// reveal in the middle, once with the stamp and once without, and each address that starts at a later piece.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs [--record ready|same|big|all] [--size 1280x720] [--again] [--at <name>] [--ending] [--run <folder>]
import { fast, picsOr } from '../../farm/fast.mjs';
import fs from 'fs'; import path from 'path';
import { serve, launch, url, arg, useRecord, click, waitTarget, checkPage, checkFirstLast, sayText, answerThree, here } from './drive.mjs';
import { makeSheet } from './sheet.mjs';

const size = String(arg('size', '1280x720')), [W, H] = size.split('x').map(Number), AT = arg('at'), AGAIN = !!arg('again');
const recs = (() => { const r = String(arg('record', 'all')); return r === 'all' ? ['ready', 'same', 'big'] : [r]; })();
const OUT = picsOr(path.join(here, 'pictures', String(arg('run', 'play')))); fs.mkdirSync(OUT, { recursive: true });
const srv = await serve(), b = await launch(); let fails = 0; const saved = [];
const fail = (m) => { fails++; console.log('FAIL', m); };

if (AT) { // single pictures of named steps, for checking
  const p = await fast(await b.newPage({ viewport: { width: W, height: H } })); p.on('pageerror', (e) => fail(`page error ${e.message}`));
  for (const at of String(AT).split(',')) { await p.goto(url(`at=${at}`), { timeout: 180000 }); await p.waitForFunction(() => window.farm && window.farm.ready, null, { timeout: 180000 }); await p.waitForTimeout(1500);
    const f = path.join(OUT, `at-${at}-${size}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86 }); console.log('saved', path.basename(f)); }
  await b.close(); srv.close(); process.exit(fails ? 1 : 0); }

if (arg('ending')) { // the end of the mission, in pieces. The attempt and the ledger are put on the device by hand, as the game page leaves them after the harvest
  const REW = { once: true, attempt: 1 }, start = async (at, stamp) => { const ctx = await b.newContext({ viewport: { width: W, height: H } }), p = await fast(await ctx.newPage()); p.on('pageerror', (e) => fail(`page error ${e.message}`));
    await p.addInitScript((r) => { if (sessionStorage.getItem('rf-att')) return; sessionStorage.setItem('rf-att', '1'); localStorage.setItem('robotfarm.attempt.v1', JSON.stringify({ n: 1, complete: true, briefed: true })); localStorage.setItem('robotfarm.rewards.v1', JSON.stringify(r)); }, { ...REW, stamp });
    await useRecord(p, recs[0]); await p.goto(url(`seg=ending&next=Back+to+the+farm+map${at ? `&at=${at}` : ''}`), { timeout: 180000 }); await p.waitForFunction(() => window.farm && window.farm.ready, null, { timeout: 180000 }); await p.waitForTimeout(1200);
    let n = 0; const shot = async (name) => { const f = path.join(OUT, `ending-${stamp ? 'stamp' : 'plain'}${at ? `-${at}` : ''}-${size}-${String(++n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 84, timeout: 240000 }); saved.push(f); };
    return { p, ctx, shot, told: () => p.evaluate(() => window.farm.told.join(',')), step: (s) => p.waitForFunction((x) => window.farm.step === x, s, { timeout: 180000 }) }; };
  const bar = (p, w) => p.locator('#tray .btn', { hasText: w }).click({ timeout: 180000 });
  const same = (what, got, want) => { console.log(`${got === want ? 'agrees' : 'DISAGREES'} ${what}: ${got}`); if (got !== want) fail(what); };
  const reveal = async (o, stamp) => { const { p, shot } = o; await p.waitForSelector('.ms-reveal', { timeout: 180000 }); await p.waitForTimeout(3000); await shot('reveal');
    if (!!(await p.$('.ms-stamp')) !== stamp) fail(`the stamp is ${stamp ? 'missing' : 'there without 75'}`); if (stamp) { await bar(p, 'Go on'); await p.waitForTimeout(4500); await shot('reveal-turned'); } await bar(p, 'Keep the postcard'); };
  for (const stamp of [true, false]) { const o = await start('', stamp), { p, shot } = o; await click(p, 'book'); await o.step('book'); await p.waitForTimeout(3000);
    // on a slow machine the first press can come while the book is still opening, so the page is turned until the way on has come
    for (let k = 0; k < 4 && !(await p.evaluate(() => !!window.farm.targets.go)); k++) { await click(p, 'next'); await p.waitForTimeout(5000); } await click(p, 'go'); await o.step('firstlast'); await p.waitForTimeout(900); await shot('debrief'); same('after the debrief opens', await o.told(), '');
    await click(p, 'go'); await answerThree(p, stamp ? shot : undefined, stamp ? 0 : 2); same('the first message', await o.told(), 'debriefed'); await o.step('asked'); await p.waitForTimeout(900); await shot('asked');
    const t = await sayText(p); if (stamp ? !/Those were my three questions/.test(t) : /Those were my three questions/.test(t)) fail(`Florence's thanks after ${stamp ? 'three answers' : 'the questions were skipped'}: "${t}"`);
    await bar(p, 'Go on'); await o.step('reveal'); same('the second message', await o.told(), 'debriefed,asked'); await reveal(o, stamp); await o.step('question'); same('the third message', await o.told(), 'debriefed,asked,revealed'); await waitTarget(p, 'go', 0, 180000); await p.waitForTimeout(500); await shot('question');
    await click(p, 'go'); await p.waitForFunction(() => window.farm.done, null, { timeout: 180000 }); await waitTarget(p, 'go', 0, 180000); await p.waitForTimeout(800); await shot('good-night'); await click(p, 'go'); await p.waitForTimeout(500); same('all the messages', await o.told(), 'debriefed,asked,revealed,end,next'); await o.ctx.close(); }
  for (const [at, step] of [['q1', 'q1'], ['reveal', 'reveal'], ['question', 'question']]) { const o = await start(at, true); await o.step(step); if (at === 'reveal') { await reveal(o, true); await o.step('question'); same('from the reveal', await o.told(), 'revealed'); } else { await o.p.waitForTimeout(2500); await o.shot(at); same(`at=${at}`, await o.told(), ''); } await o.ctx.close(); }
  const f = path.join(OUT, `sheet-ending-${size}.jpg`); await makeSheet(b, saved, f, 4); console.log('sheet', f, saved.length, 'pictures'); await b.close(); srv.close(); console.log(fails ? `${fails} FAILED` : 'all passed'); process.exit(fails ? 1 : 0); }

for (const recName of recs) {
  const ctx = await b.newContext({ viewport: { width: W, height: H } }); const p = await fast(await ctx.newPage()); await useRecord(p, recName);
  const errors = []; p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  let n = 0; const tag = `${recName}${size === '1280x720' ? '' : `-${size}`}${AGAIN ? '-again' : ''}`;
  const shot = async (name) => { n++; const f = path.join(OUT, `${tag}-${String(n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 84 }); saved.push(f); };
  const say = async () => { const t = await sayText(p); if (!t) fail(`${recName}: Florence's box is empty`); return t; };
  const step = () => p.evaluate(() => window.farm.step);
  console.log(`\n---- ${recName} at ${size} ----`);
  await p.goto(url(), { timeout: 180000 }); await p.waitForFunction(() => window.farm && window.farm.ready, null, { timeout: 180000 }); await p.waitForTimeout(1200);
  const sizes = await p.evaluate(() => window.farm.sizes()); const small = Object.entries(sizes).filter(([, v]) => v[0] < 280).map(([k, v]) => `${k} ${v[0]}`);
  console.log('sizes', JSON.stringify(Object.fromEntries(Object.entries(sizes).map(([k, v]) => [k, v[0]])))); if (small.length && size === '1280x720') fail(`smaller than 280 pixels: ${small.join(', ')}`);
  await shot('open'); await say();
  // 1. open the book
  await click(p, 'book'); await p.waitForFunction(() => window.farm.step === 'book'); await p.waitForTimeout(900); await shot('book-pip');
  const pg = []; pg.push(await checkPage(p));
  // 2. turn all the pages, then back to Pip's page and click one example
  for (const nm of ['digby', 'fern', 'drip']) { await click(p, 'next'); await p.waitForTimeout(900); pg.push(await checkPage(p)); await shot(`book-${nm}`); await say(); }
  for (const x of pg) { console.log(`page ${x.robot}: "${x.line}" (${x.why}) ${x.ok ? 'agrees' : 'DISAGREES'}`); if (!x.ok) fail(`${recName}: ${x.robot}'s line disagrees with the page`); }
  for (let k = 0; k < 3; k++) { await click(p, 'prev'); await p.waitForTimeout(800); }
  await click(p, 'ex', 3); await p.waitForTimeout(600); await shot('example-large');
  // 3. see the first day and the last, and click one small picture
  await click(p, 'go'); await p.waitForFunction(() => window.farm.step === 'firstlast'); await p.waitForTimeout(900); await shot('first-and-last');
  for (const r of await checkFirstLast(p)) { console.log(`first and last ${r.id}: "${r.line}" (drawn ${r.first} and ${r.last}) ${r.ok ? 'agrees' : 'DISAGREES'}`); if (!r.ok) fail(`${recName}: ${r.id} sentence disagrees with its pictures`); }
  await click(p, 'pic', 1); await p.waitForTimeout(600); await shot('small-picture-large'); await click(p, 'big'); await p.waitForTimeout(700);
  // 4. Florence's three questions
  await click(p, 'go'); const firsts = await answerThree(p, shot);
  // 5. the teacher's question
  await p.waitForFunction(() => window.farm.step === 'question', null, { timeout: 180000 }); await waitTarget(p, 'go'); await p.waitForTimeout(600); await shot('question'); if (!/Those were my three questions/.test(await say())) fail(`${recName}: Florence's thanks is missing`);
  if (await p.$('.disc-card, .jobs, .ms-reveal')) fail(`${recName}: a fact card, the jobs or the reveal shows in the whole supper`);
  // 6. good night
  await click(p, 'go'); await p.waitForFunction(() => window.farm.step === 'night'); await p.waitForTimeout(2200); await shot('rosa-leaves'); await p.waitForTimeout(2200); await shot('truck-leaves');
  await waitTarget(p, 'go', 0, 180000); await p.waitForTimeout(600); await shot('good-night'); await say();
  const done = await p.evaluate(() => ({ counts: { ...window.farm.counts, moveOn: window.farm.counts.moveOn + 1 }, record: window.farm.record() })); // + 1: the last press (Play again) is a move-on press too, and it leaves the page
  if (AGAIN) { await click(p, 'go'); await p.waitForFunction(() => window.farm && window.farm.ready && window.farm.step === 'open', null, { timeout: 180000 }); await p.waitForTimeout(1000); await shot('played-again');
    await click(p, 'book'); await p.waitForTimeout(900); await shot('again-book'); }
  else await click(p, 'go');
  console.log('record supper', JSON.stringify(done.record && done.record.supper)); console.log('counts', JSON.stringify(done.counts));
  const c = done.counts; if (c.moveOn > 6) fail('more than 6 presses that only move on'); if (c.decisions < 5) fail('fewer than 5 decisions'); if (c.longestWait > 12) fail('a wait longer than 12 seconds'); if (c.firstAction > 30) fail('first action later than 30 seconds');
  const pk = done.record && done.record.supper && done.record.supper.picks; if (JSON.stringify(pk) !== JSON.stringify(firsts)) fail(`${recName}: the record's answers are not the first answers: ${JSON.stringify(pk)} and ${JSON.stringify(firsts)}`);
  if (errors.length) { console.log('page errors', errors); fails += errors.length; } else console.log('page errors: none');
  await ctx.close(); }
const sheet = path.join(OUT, size === '1280x720' && !AGAIN ? 'sheet.jpg' : `sheet-${size}${AGAIN ? '-again' : ''}.jpg`); await makeSheet(b, saved, sheet, 4); console.log('\nsheet', sheet, saved.length, 'pictures');
await b.close(); srv.close(); console.log(fails ? `${fails} FAILED` : 'all passed'); process.exit(fails ? 1 : 0);
