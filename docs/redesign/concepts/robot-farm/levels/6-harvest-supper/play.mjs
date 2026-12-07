// play.mjs proves the story of Harvest Supper (BUILDER-RULES.md section 6). It plays the brief's sample path with the mouse at pixel
// positions: open the book, turn all the pages, click one example, see the first day and the last, click one small picture, choose the
// summer cabbage and then the snowy cabbage, the blue egg and the lantern-light apple, say good night, and end.
// It plays the path with the ready-made record, with a record in which every first result equals the last, and with the largest record,
// saves a numbered picture of every step into pictures/play/, checks every sentence against what is drawn, and prints the four counts.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs [--record ready|same|big|all] [--size 1280x720] [--again] [--at <name>]
import fs from 'fs'; import path from 'path';
import { serve, launch, url, arg, useRecord, click, clickAt, waitTarget, targets, checkPage, checkFirstLast, sayText, here } from './drive.mjs';
import { makeSheet } from './sheet.mjs';

const size = String(arg('size', '1280x720')), [W, H] = size.split('x').map(Number), AT = arg('at'), AGAIN = !!arg('again');
const recs = (() => { const r = String(arg('record', 'all')); return r === 'all' ? ['ready', 'same', 'big'] : [r]; })();
const OUT = path.join(here, 'pictures', 'play'); fs.mkdirSync(OUT, { recursive: true });
const srv = await serve(), b = await launch(); let fails = 0; const saved = [];
const fail = (m) => { fails++; console.log('FAIL', m); };

if (AT) { // single pictures of named steps, for checking
  const p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', (e) => fail(`page error ${e.message}`));
  for (const at of String(AT).split(',')) { await p.goto(url(`at=${at}`)); await p.waitForFunction(() => window.farm && window.farm.ready, null, { timeout: 60000 }); await p.waitForTimeout(1500);
    const f = path.join(OUT, `at-${at}-${size}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86 }); console.log('saved', path.basename(f)); }
  await b.close(); srv.close(); process.exit(fails ? 1 : 0); }

for (const recName of recs) {
  const ctx = await b.newContext({ viewport: { width: W, height: H } }); const p = await ctx.newPage(); await useRecord(p, recName);
  const errors = []; p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  let n = 0; const tag = `${recName}${size === '1280x720' ? '' : `-${size}`}${AGAIN ? '-again' : ''}`;
  const shot = async (name) => { n++; const f = path.join(OUT, `${tag}-${String(n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 84 }); saved.push(f); };
  const say = async () => { const t = await sayText(p); if (!t) fail(`${recName}: Florence's box is empty`); return t; };
  const step = () => p.evaluate(() => window.farm.step);
  console.log(`\n---- ${recName} at ${size} ----`);
  await p.goto(url()); await p.waitForFunction(() => window.farm && window.farm.ready, null, { timeout: 60000 }); await p.waitForTimeout(1200);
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
  // 4. the three puzzles
  await click(p, 'go'); await p.waitForFunction(() => window.farm.step === 'puzzle1'); await p.waitForTimeout(400); await shot('puzzle1-dealing');
  const choose = async (id) => { const a = await (async () => { const t0 = Date.now(); while (Date.now() - t0 < 20000) { const T = await targets(p); const x = T.photo && T.photo.find((o) => o.id === id); if (x) return x; await p.waitForTimeout(100); } throw new Error(`no photograph ${id}`); })(); await clickAt(p, a); };
  await choose('summer-cabbage'); await p.waitForTimeout(500); await shot('puzzle1-summer-cabbage'); const hint = await say(); if (!/It is the snow that is new/.test(hint)) fail(`${recName}: the hint for the summer cabbage is missing`);
  await choose('snow-cabbage'); await p.waitForTimeout(700); await shot('puzzle1-snowy-cabbage');
  await p.waitForFunction(() => window.farm.step === 'puzzle2', null, { timeout: 20000 }); await p.waitForTimeout(1300); await shot('puzzle2'); await choose('blue-egg'); await p.waitForTimeout(700); await shot('puzzle2-blue-egg');
  await p.waitForFunction(() => window.farm.step === 'puzzle3', null, { timeout: 20000 }); await p.waitForTimeout(1300); await shot('puzzle3'); await choose('lantern-apple'); await p.waitForTimeout(700); await shot('puzzle3-lantern-apple');
  // 5. the teacher's question
  await p.waitForFunction(() => window.farm.step === 'question', null, { timeout: 20000 }); await waitTarget(p, 'go'); await p.waitForTimeout(600); await shot('question'); await say();
  // 6 and 7. three jobs, and good night
  await click(p, 'go'); await p.waitForFunction(() => window.farm.step === 'night'); await p.waitForTimeout(2200); await shot('jobs-rosa-leaves'); await p.waitForTimeout(2200); await shot('truck-leaves');
  await waitTarget(p, 'go', 0, 30000); await p.waitForTimeout(600); await shot('good-night'); await say();
  const done = await p.evaluate(() => ({ counts: { ...window.farm.counts, moveOn: window.farm.counts.moveOn + 1 }, record: window.farm.record() })); // + 1: the last press (Play again) is a move-on press too, and it leaves the page
  if (AGAIN) { await click(p, 'go'); await p.waitForFunction(() => window.farm && window.farm.ready && window.farm.step === 'open', null, { timeout: 60000 }); await p.waitForTimeout(1000); await shot('played-again');
    await click(p, 'book'); await p.waitForTimeout(900); await shot('again-book'); }
  else await click(p, 'go');
  console.log('record supper', JSON.stringify(done.record && done.record.supper)); console.log('counts', JSON.stringify(done.counts));
  const c = done.counts; if (c.moveOn > 6) fail('more than 6 presses that only move on'); if (c.decisions < 5) fail('fewer than 5 decisions'); if (c.longestWait > 12) fail('a wait longer than 12 seconds'); if (c.firstAction > 30) fail('first action later than 30 seconds');
  const pk = done.record && done.record.supper && done.record.supper.picks; if (!pk || pk[0] !== 'summer-cabbage' || pk[1] !== 'blue-egg' || pk[2] !== 'lantern-apple') fail(`${recName}: the record's picks are not the first choices`);
  if (errors.length) { console.log('page errors', errors); fails += errors.length; } else console.log('page errors: none');
  await ctx.close(); }
const sheet = path.join(OUT, size === '1280x720' && !AGAIN ? 'sheet.jpg' : `sheet-${size}${AGAIN ? '-again' : ''}.jpg`); await makeSheet(b, saved, sheet, 4); console.log('\nsheet', sheet, saved.length, 'pictures');
await b.close(); srv.close(); console.log(fails ? `${fails} FAILED` : 'all passed'); process.exit(fails ? 1 : 0);
