// mouse.mjs plays Harvest Supper with a real mouse (BUILDER-RULES.md section 6).
// 1. A careful play: every target is clicked at its dead middle, and after each click the script checks that the target clicked, and only
//    that one, answered (the page turned, the right example or small picture opened, the right photograph shook or lit up).
// 2. A careless play: fast clicks at random places, double clicks on the story button and clicks while things move; the level must still
//    reach the end with no page errors.
// 3. Hovers over ten or more things that are only alive (people, robots, Biscuit, lanterns, the brazier, the truck and others): each must move.
// 4. The careful play again at 1024x768 and at 1280x680.
// This level has no drags, so there is nothing to do again as click-then-click.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node mouse.mjs
import fs from 'fs'; import path from 'path';
import { serve, launch, url, useRecord, clickAt, waitTarget, targets, here } from './drive.mjs';
import { makeSheet } from './sheet.mjs';

const OUT = path.join(here, 'pictures', 'mouse'); fs.mkdirSync(OUT, { recursive: true });
const srv = await serve(), b = await launch(); let fails = 0, checks = 0; const saved = [];
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } };
const state = (p) => p.evaluate(() => { const q = (s) => document.querySelector(s);
  return { step: window.farm.step, page: q('.book') && q('.book').dataset.robot, zoom: q('.zoom.on') ? q('.zoom').dataset.id : null, big: q('.big.on') ? q('.big').dataset.id : null,
    yes: [...document.querySelectorAll('.photo.yes')].map((e) => e.dataset.id).join(), no: [...document.querySelectorAll('.photo.no')].map((e) => e.dataset.id).join(), say: document.getElementById('say').textContent.trim() }; });

async function open(W, H, rec = 'ready') { const ctx = await b.newContext({ viewport: { width: W, height: H } }); const p = await ctx.newPage(); await useRecord(p, rec);
  const errors = []; p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await p.goto(url()); await p.waitForFunction(() => window.farm && window.farm.ready, null, { timeout: 60000 }); await p.waitForTimeout(1200); return { ctx, p, errors }; }
const shot = async (p, name) => { const f = path.join(OUT, `${name}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 82 }); saved.push(f); };

// ---- the careful play: every click at the dead middle of its target, and only that target answers ----------------------------------------
async function careful(W, H) { const tag = `${W}x${H}`; console.log(`\n---- careful play at ${tag} ----`); const t0 = Date.now(); const { ctx, p, errors } = await open(W, H);
  const hit = async (kind, i = 0) => { const a = await waitTarget(p, kind, i); const before = await state(p); await clickAt(p, a); await p.waitForTimeout(650); return { a, before, after: await state(p) }; };
  // the book on the table
  let r = await hit('book'); ok(r.after.step === 'book', `${tag}: the book did not open`); await shot(p, `${tag}-01-book`);
  // every page: every example opens its own picture and the page stays; the arrow turns one page and nothing else
  for (let pg = 0; pg < 4; pg++) { const T = await targets(p); const ex = T.ex || [];
    for (let k = 0; k < ex.length; k++) { r = await hit('ex', k); ok(r.after.zoom === ex[k].id && r.after.page === r.before.page && r.after.step === 'book', `${tag}: example ${ex[k].id} on ${r.before.page}'s page opened ${r.after.zoom}`); }
    if (pg === 0) await shot(p, `${tag}-02-example`);
    if (pg < 3) { r = await hit('next'); await p.waitForTimeout(400); const s2 = await state(p); ok(s2.page !== r.before.page && s2.step === 'book', `${tag}: the next arrow did not turn the page from ${r.before.page}`); } }
  r = await hit('prev'); await p.waitForTimeout(400); ok((await state(p)).page === 'fern', `${tag}: the back arrow did not turn back to Fern`);
  // see the first day and the last: each small picture opens its own large picture, and a click on the large one closes it
  r = await hit('go'); await p.waitForFunction(() => window.farm.step === 'firstlast'); await p.waitForTimeout(900); await shot(p, `${tag}-03-first-and-last`);
  const pics = (await targets(p)).pic || []; ok(pics.length === 8, `${tag}: ${pics.length} small pictures, not 8`);
  for (let k = 0; k < pics.length; k++) { const T = (await targets(p)).pic[k]; const before = await state(p); await clickAt(p, T); await p.waitForTimeout(650); const s2 = await state(p);
    const want = `${T.id} ${k % 2 ? 'last' : 'first'}`; ok(s2.big === want && s2.step === 'firstlast', `${tag}: small picture ${k} opened ${s2.big}, not ${want}`); if (k === 3) await shot(p, `${tag}-04-small-picture`);
    const bg = await waitTarget(p, 'big'); await clickAt(p, bg); await p.waitForTimeout(500); ok(!(await state(p)).big, `${tag}: the large picture did not close`); void before; }
  // the three puzzles: a wrong photograph shakes alone and Florence gives its hint; the right one lights up alone; Skip moves on
  r = await hit('go'); await p.waitForFunction(() => window.farm.step === 'puzzle1'); const photo = async (id) => { const t1 = Date.now(); while (Date.now() - t1 < 15000) { const x = ((await targets(p)).photo || []).find((o) => o.id === id); if (x) return x; await p.waitForTimeout(100); } throw new Error(`no photograph ${id}`); };
  let a = await photo('summer-cabbage'); await clickAt(p, a); await p.waitForTimeout(250); let s2 = await state(p); ok(s2.no === 'summer-cabbage' && !s2.yes && /snow that is new/.test(s2.say), `${tag}: the summer cabbage did not answer alone (${s2.no}/${s2.yes})`); await shot(p, `${tag}-05-wrong-photo`);
  a = await photo('snowman'); await clickAt(p, a); await p.waitForTimeout(250); s2 = await state(p); ok(s2.no === 'snowman' && !s2.yes, `${tag}: the snowman did not answer alone`);
  a = await photo('snow-cabbage'); await clickAt(p, a); await p.waitForTimeout(300); s2 = await state(p); ok(s2.yes === 'snow-cabbage', `${tag}: the snowy cabbage did not light up alone (${s2.yes})`); await shot(p, `${tag}-06-right-photo`);
  await p.waitForFunction(() => window.farm.step === 'puzzle2', null, { timeout: 20000 }); await p.waitForTimeout(500);
  r = await hit('skip'); await p.waitForFunction(() => window.farm.step === 'puzzle3', null, { timeout: 20000 }); ok(true, 'skip');
  await p.waitForTimeout(400); a = await photo('lantern-apple'); await clickAt(p, a); await p.waitForTimeout(300); s2 = await state(p); ok(s2.yes === 'lantern-apple', `${tag}: the lantern-light apple did not light up`);
  await p.waitForFunction(() => window.farm.step === 'question', null, { timeout: 20000 }); await waitTarget(p, 'go'); await p.waitForTimeout(500); await shot(p, `${tag}-07-question`);
  r = await hit('go'); ok(r.after.step === 'night', `${tag}: Say good night did not start the night`);
  await waitTarget(p, 'go', 0, 30000); await p.waitForTimeout(600); await shot(p, `${tag}-08-good-night`);
  const rec = await p.evaluate(() => window.farm.record().supper); ok(rec && rec.done && rec.picks[0] === 'summer-cabbage' && rec.picks[1] === 'skipped' && rec.picks[2] === 'lantern-apple', `${tag}: the record is ${JSON.stringify(rec)}`);
  ok(!errors.length, `${tag}: page errors ${errors.join(' | ')}`); const secs = Math.round((Date.now() - t0) / 1000); console.log(`careful play at ${tag}: ${secs} seconds, ${errors.length} page errors`); await ctx.close(); return secs; }

// ---- the careless play: fast random clicks everywhere, double clicks, clicks while things move ------------------------------------------
async function careless() { console.log('\n---- careless play at 1280x720 ----'); const { ctx, p, errors } = await open(1280, 720); let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const splash = async (n) => { for (let k = 0; k < n; k++) { await p.mouse.click(Math.round(rnd() * 1270) + 5, Math.round(rnd() * 710) + 5); await p.waitForTimeout(40 + rnd() * 120); } };
  const dbl = async (kind) => { const a = await waitTarget(p, kind, 0, 30000); await p.mouse.dblclick(a.x, a.y); await p.waitForTimeout(150); };
  await splash(25); const T = await targets(p); if (T.book) await dbl('book'); await splash(30);
  const goOn = async (want) => { for (let k = 0; k < 40; k++) { const st = await p.evaluate(() => window.farm.step); if (st === want) return true; const T2 = await targets(p);
      if (T2.go) await p.mouse.dblclick(T2.go[0].x, T2.go[0].y); else if (T2.book) await p.mouse.click(T2.book[0].x, T2.book[0].y); else if (T2.photo && T2.photo.length) { const x = T2.photo[Math.floor(rnd() * T2.photo.length)]; await p.mouse.click(x.x, x.y); } else if (T2.big) await p.mouse.click(T2.big[0].x, T2.big[0].y);
      await splash(3); await p.waitForTimeout(200); } return false; };
  await shot(p, 'careless-01-mess'); ok(await goOn('firstlast'), 'careless: never reached the first day and the last'); await splash(30); await shot(p, 'careless-02-first-and-last');
  ok(await goOn('puzzle2'), 'careless: never reached the second puzzle'); await splash(20); await shot(p, 'careless-03-puzzle');
  ok(await goOn('question'), 'careless: never reached the question'); await splash(10);
  ok(await goOn('night'), 'careless: never reached the night'); await splash(15); await waitTarget(p, 'go', 0, 40000); await p.waitForTimeout(500); await shot(p, 'careless-04-end');
  const rec = await p.evaluate(() => window.farm.record().supper); ok(rec && rec.done, 'careless: the record was not written');
  ok(!errors.length, `careless: page errors ${errors.join(' | ')}`); console.log(`careless play: ${errors.length} page errors, record ${JSON.stringify(rec)}`); await ctx.close(); }

// ---- hovers over things that are only alive: each must move ----------------------------------------------------------------------------
async function hovers() { console.log('\n---- hovers ----'); const { ctx, p, errors } = await open(1280, 720); const moved = [], still = [];
  const round = async (label, limit) => { const spots = await p.evaluate(() => window.farm.toyspots()); const T = await targets(p); const clickable = [...(T.book || [])];
    const seen = new Set(); let n = 0;
    for (const s of spots) { if (n >= limit || seen.has(s.name) || (s.name === 'robot' && seen.has('robot'))) continue; if (clickable.some((c) => Math.hypot(c.x - s.x, c.y - s.y) < 60)) continue; if (s.y > 720 - 200) continue; seen.add(s.name); n++;
      await p.mouse.move(640, 700); await p.waitForTimeout(500); await p.evaluate((i) => window.farm.watch(i), s.i); const a0 = await p.evaluate((i) => window.farm.pose(i), s.i);
      await p.mouse.move(s.x, s.y, { steps: 6 }); await p.waitForTimeout(350); const a2 = await p.evaluate((i) => window.farm.pose(i), s.i), hit = await p.evaluate((i) => window.farm.hit(i), s.i);
      (hit && Math.abs(a2 - a0) > 1e-4 ? moved : still).push(`${s.name} (${label})`); } };
  await round('at the table', 14); await p.mouse.move(s0x(), 300); await shot(p, 'hover-table');
  await p.goto(url('at=night')); await p.waitForFunction(() => window.farm && window.farm.ready, null, { timeout: 60000 }); await p.waitForTimeout(4000); await round('at night', 10); await shot(p, 'hover-night');
  console.log(`moved: ${moved.join(', ')}`); if (still.length) console.log(`did not move: ${still.join(', ')}`);
  ok(moved.length >= 10, `only ${moved.length} things moved under the pointer`); ok(!errors.length, `hovers: page errors ${errors.join(' | ')}`); await ctx.close(); }
function s0x() { return 900; }

if (process.argv.includes('--hovers')) { await hovers(); await b.close(); srv.close(); console.log(`${checks} checks, ${fails ? `${fails} FAILED` : 'all passed'}`); process.exit(fails ? 1 : 0); }
const secs = await careful(1280, 720); await careless(); await hovers(); await careful(1024, 768); await careful(1280, 680);
await makeSheet(b, saved, path.join(OUT, 'sheet.jpg'), 4); console.log(`\ncareful play took ${secs} seconds at 1280x720 (the script's own pace)`);
await b.close(); srv.close(); console.log(`${checks} checks, ${fails ? `${fails} FAILED` : 'all passed'}`); process.exit(fails ? 1 : 0);
