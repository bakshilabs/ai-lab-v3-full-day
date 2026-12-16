// debrief.mjs proves the Mission Debrief and Florence's three questions (docs/redesign/DEBRIEF-AND-QUIZ.md, section 6) with real mouse plays.
//   --part sizes    the ready-made record at 1280x720, 1366x768, 1920x1080 and 1024x768: the debrief, a card under the pointer and enlarged,
//                   question 1 with two other answers ("Try again", then "Here is the one I meant"; answer ids of 10 Dec 2026, QUIZ-RETHINK.md), question 2 with the answer Florence meant,
//                   question 3 with another answer and "Go on"; checks the record's quiz, the sizes of the words and that nothing is cut
//   --part records  at 1280x720: the poor record, no record, and a device record with Crop Doctor and Weed Hunt missing, each played through
//                   with the answers Florence meant; and "Skip the questions" on question 1
//   --part sheet    the contact sheet of pictures/debrief/
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node debrief.mjs --part sizes
import fs from 'fs'; import path from 'path';
import { serve, launch, url, arg, clickAt, here } from './drive.mjs';
import { makeSheet } from './sheet.mjs';

const PART = String(arg('part', 'sizes')), OUT = path.join(here, 'pictures', 'debrief'); fs.mkdirSync(OUT, { recursive: true });
let fails = 0; const fail = (m) => { fails++; console.log('FAIL', m); }; const note = (m) => console.log('  ', m);

if (PART === 'sheet') { const b = await launch(); const only = arg('only');
  const files = fs.readdirSync(OUT).filter((f) => f.endsWith('.jpg') && !f.startsWith('sheet') && (!only || f.startsWith(only))).sort().map((f) => path.join(OUT, f));
  await makeSheet(b, files, path.join(OUT, `sheet${only ? `-${only}` : ''}.jpg`), 4); await b.close(); console.log('sheet', files.length); process.exit(0); }

const srv = await serve(), b = await launch();
const READY_MINUS = (() => { const src = fs.readFileSync(path.join(here, '../../farm/record.js'), 'utf8'); return src; })();
// a device record with every level except Weed Hunt and Crop Doctor, taken from the ready-made values
async function deviceRecord(page) { await page.addInitScript(() => { if (sessionStorage.getItem('rf-set')) return; sessionStorage.setItem('rf-set', '1'); localStorage.removeItem('robotfarm.v1'); }); }

const T = (p) => p.evaluate(() => window.farm && window.farm.targets);
async function target(p, kind, id = null, timeout = 20000) { const t0 = Date.now(); while (Date.now() - t0 < timeout) { const t = await T(p); const list = t && t[kind]; if (list && list.length) { const a = id ? list.find((x) => x.id === id) : list[0]; if (a) return a; } await p.waitForTimeout(100); } throw new Error(`no target ${kind} ${id || ''}`); }
const press = async (p, kind, id = null) => { const a = await target(p, kind, id); await clickAt(p, a, { steps: 6, pause: 90 }); return a; };
const say = (p) => p.evaluate(() => document.getElementById('say').innerText.replace(/\s+/g, ' ').trim());
const step = (p) => p.evaluate(() => window.farm.step);
// every visible word: its size, and whether it is inside the window; the things laid over the picture must stay inside the picture
const audit = (p) => p.evaluate(() => { const W = innerWidth, H = innerHeight, v = document.getElementById('view').getBoundingClientRect(); let min = 99, minTxt = ''; const out = [];
  const shown = (e) => { for (let a = e; a; a = a.parentElement) { const s = getComputedStyle(a); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.05) return false; } return true; };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (!t) continue; const e = n.parentElement; if (!shown(e)) continue; const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue;
    const fs = parseFloat(getComputedStyle(e).fontSize); if (fs < min) { min = fs; minTxt = t.slice(0, 50); } if (r.right > W + 1 || r.bottom > H + 1 || r.left < -1 || r.top < -1) out.push(`off the window: ${t.slice(0, 50)}`); }
  for (const e of document.querySelectorAll('.book.on, .dq-q .dq-ev, .dq-picans.down, .dq-answers.dq-words, .big.on')) { if (!shown(e)) continue; const r = e.getBoundingClientRect(); if (r.top < v.top - 1 || r.bottom > v.bottom + 1 || r.left < v.left - 1 || r.right > v.right + 1) out.push(`outside the picture: ${e.className} ${Math.round(r.top)}..${Math.round(r.bottom)} of ${Math.round(v.top)}..${Math.round(v.bottom)}`); }
  // the evidence and the book must not cover the corner chip or the placeholder label
  const hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
  for (const e of document.querySelectorAll('.book.on .pages, .dq-q .dq-ev')) { if (!shown(e)) continue; const r = e.getBoundingClientRect(); for (const s of [document.querySelector('.chip'), document.getElementById('label')]) if (s && hit(r, s.getBoundingClientRect())) out.push(`${e.className} covers ${s.className || s.id}`); }
  const ask = document.body.classList.contains('rf-quiz') ? parseFloat(getComputedStyle(document.getElementById('say')).fontSize) : null;
  // Florence's own sentences from the plan ("There is no score", "and was wrong") are left out of the search; everything else on the page is searched
  const say = document.getElementById('say').innerText; const text = document.body.innerText.replace(say, ''); return { min, minTxt, out, ask, banned: (text.match(/\bscore\b|\bwrong\b|✓|✕|★|\bpoints?\b/gi) || []), right: (text.match(/\bright\b/gi) || []).length }; });
async function check(p, name) { const a = await audit(p); if (a.min < 14) fail(`${name}: a word of ${a.min} pixels ("${a.minTxt}")`); for (const o of a.out) fail(`${name}: ${o}`); if (a.ask !== null && a.ask < 20) fail(`${name}: Florence's question is ${a.ask} pixels`);
  if (a.banned.length) fail(`${name}: the page says ${a.banned.join(', ')}`); return a; }

async function open(ctx, q, setup) { const p = await ctx.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  if (setup) await setup(p); await p.goto(url(q)); await p.waitForFunction(() => window.farm && window.farm.ready, null, { timeout: 60000 }); await p.waitForTimeout(900); return { p, errors }; }
// from the start to the debrief with the mouse: open the book, turn one page, "See the first day and the last"
async function toDebrief(p) { await press(p, 'book'); await p.waitForFunction(() => window.farm.step === 'book'); await p.waitForTimeout(700); await press(p, 'next'); await p.waitForTimeout(800); await press(p, 'go'); await p.waitForFunction(() => window.farm.step === 'firstlast'); await p.waitForTimeout(900); }
const ready = (p) => p.waitForFunction(() => { const a = [...document.querySelectorAll('.dq-ans')]; return a.length === 3 && a.every((x) => !x.classList.contains('rf-deal') || x.classList.contains('ready')); }, null, { timeout: 20000 }).then(() => p.waitForTimeout(500));

if (PART === 'probe') { for (const size of ['1280x720', '1024x768', '1366x768']) { const [W, H] = size.split('x').map(Number); const ctx = await b.newContext({ viewport: { width: W, height: H } }); const { p } = await open(ctx, 'record=sample&at=debrief'); await p.waitForTimeout(800);
  console.log(size, JSON.stringify(await p.evaluate(() => { const B = document.querySelector('.book'), v = document.getElementById('view').getBoundingClientRect(), c = document.querySelector('.chip').getBoundingClientRect(), l = document.getElementById('label').getBoundingClientRect();
    const parts = [...B.querySelectorAll('.flrows > *')].map((e) => `${e.className}:${Math.round(e.getBoundingClientRect().height)}`);
    return { view: Math.round(v.height), top: B.offsetTop, h: B.offsetHeight, w: B.offsetWidth, pw: B.style.getPropertyValue('--pw'), chip: [Math.round(c.right), Math.round(c.bottom)], label: [Math.round(l.left), Math.round(l.bottom)], parts }; }))); await ctx.close(); } }

if (PART === 'sizes') {
  for (const size of String(arg('sizes', '1280x720,1366x768,1920x1080,1024x768')).split(',')) { const [W, H] = size.split('x').map(Number);
    const ctx = await b.newContext({ viewport: { width: W, height: H } }); const { p, errors } = await open(ctx, 'record=sample', (pg) => pg.addInitScript(() => { try { localStorage.removeItem('robotfarm.v1'); } catch (e) { /* none */ } }));
    const shot = async (n) => { const f = path.join(OUT, `${size}-${n}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 84 }); await check(p, `${size} ${n}`); };
    console.log(`\n---- ready-made record at ${size} ----`);
    await press(p, 'book'); await p.waitForFunction(() => window.farm.step === 'book'); await p.waitForTimeout(800); await shot('01-what-you-did');
    await press(p, 'next'); await p.waitForTimeout(800); await press(p, 'go'); await p.waitForFunction(() => window.farm.step === 'firstlast'); await p.waitForTimeout(1200);
    await shot('02-debrief'); note(await say(p));
    const lines = await p.evaluate(() => [...document.querySelectorAll('.rf-tcard .dq-text, .flline')].map((e) => e.textContent)); for (const l of lines) note(l);
    const c = await target(p, 'tcard', 'spread'); await p.mouse.move(c.x, c.y, { steps: 6 }); await p.waitForTimeout(400); await shot('03-card-under-pointer');
    await clickAt(p, c); await p.waitForTimeout(600); await shot('04-card-enlarged'); await p.mouse.click(40, 300); await p.waitForTimeout(500);
    if (await p.evaluate(() => document.querySelector('.big.on'))) fail(`${size}: the enlarged card did not close`);
    await press(p, 'go'); await p.waitForFunction(() => window.farm.step === 'q1'); await ready(p); await shot('05-q1-asked'); note(await say(p));
    // (14 Dec 2026) the ready-made record asks question 1 in form A (BACKLOG-PLAN.md 9.2); after two other answers Florence shows the one she meant
    await press(p, 'answer', 'nothing-like'); await p.waitForTimeout(700); await shot('06-q1-another-answer'); note(await say(p));
    await press(p, 'answer', 'too-many'); await p.waitForTimeout(1200); await shot('07-q1-the-one-I-meant'); note(await say(p));
    await press(p, 'qsun'); await p.waitForFunction(() => window.farm.step === 'q2'); await ready(p); await shot('08-q2-asked');
    await press(p, 'answer', 'dock'); await p.waitForTimeout(1300); await shot('09-q2-meant'); note(await say(p));
    await press(p, 'qsun'); await p.waitForFunction(() => window.farm.step === 'q3'); await ready(p); await shot('10-q3-asked');
    await press(p, 'answer', 'no-red'); await p.waitForTimeout(700); await shot('11-q3-another-answer'); note(await say(p));
    const t0 = Date.now(); await press(p, 'qquiet'); await p.waitForFunction(() => window.farm.step === 'question', null, { timeout: 4000 }).catch(() => fail(`${size}: "Go on" did not reach the teacher's question`)); note(`"Go on" reached the next screen in ${Date.now() - t0} ms`);
    await p.waitForTimeout(2600); await shot('12-after-questions'); note(await say(p));
    const quiz = await p.evaluate(() => { const r = window.farm.record(); return r && r.supper; }); note(`record: ${JSON.stringify(quiz)}`);
    if (!quiz || JSON.stringify(quiz.quiz) !== JSON.stringify(['nothing-like', 'dock', 'no-red'])) fail(`${size}: the record's quiz is ${JSON.stringify(quiz && quiz.quiz)}`);
    await press(p, 'go'); await p.waitForFunction(() => window.farm.done === true, null, { timeout: 40000 }); await p.waitForTimeout(600); if (size === '1280x720') await shot('13-good-night');
    if (errors.length) fail(`${size}: page errors ${errors.join(' | ')}`); await ctx.close(); }
}

if (PART === 'records') { const size = '1280x720', [W, H] = [1280, 720];
  const runs = [{ name: 'poor', q: 'record=sample'.replace('sample', 'poor') }, { name: 'none', q: 'record=none' }, { name: 'missing', q: '', setup: (pg) => pg.addInitScript(([src]) => { if (sessionStorage.getItem('rf-set')) return; sessionStorage.setItem('rf-set', '1');
    // the ready-made record of every level except Weed Hunt and Crop Doctor, written as a level would write it
    const m = src.match(/export const READY = (\{[\s\S]*?\n\});/); const R = Function(`return ${m[1]}`)(); delete R.weeds; delete R.doctor; localStorage.setItem('robotfarm.v1', JSON.stringify(R)); }, [READY_MINUS]) }];
  for (const r of runs) { const ctx = await b.newContext({ viewport: { width: W, height: H } }); const { p, errors } = await open(ctx, r.q, r.setup);
    const shot = async (n) => { const f = path.join(OUT, `${r.name}-${n}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 84 }); await check(p, `${r.name} ${n}`); };
    console.log(`\n---- ${r.name} record ----`); note(`played: ${JSON.stringify(await p.evaluate(() => window.farm.played))}`);
    await press(p, 'book'); await p.waitForFunction(() => window.farm.step === 'book'); await p.waitForTimeout(800); await shot('01-pip');
    await press(p, 'next'); await p.waitForTimeout(800); await shot('02-digby'); await press(p, 'next'); await p.waitForTimeout(800); await shot('03-fern');
    await press(p, 'go'); await p.waitForFunction(() => window.farm.step === 'firstlast'); await p.waitForTimeout(1200); await shot('04-debrief');
    for (const l of await p.evaluate(() => [...document.querySelectorAll('.rf-tcard .dq-text, .flline, .book .rf-gap')].map((e) => e.textContent))) note(l);
    // (14 Dec 2026) each record asks only the questions that fit it (BACKLOG-PLAN.md 9.2): the list comes from quiz.js, and each is answered with the answer Florence meant
    await press(p, 'go'); await p.waitForFunction(() => window.farm.step !== 'firstlast'); const QL = await p.evaluate(async () => (await import('./quiz.js')).current); note(`questions: ${JSON.stringify(QL)}`);
    const want = ['skipped', 'skipped', 'skipped'];
    for (const q of QL) { const n = q.slot + 1; await p.waitForFunction((k) => window.farm.step === `q${k}`, n); await ready(p); await shot(`0${4 + n}-q${n}${q.form}`);
      await press(p, 'answer', q.ids[q.right]); await p.waitForTimeout(1300); note(await say(p)); await shot(`0${4 + n}-q${n}${q.form}-meant`); want[q.slot] = q.ids[q.right]; await press(p, 'qsun'); }
    await p.waitForFunction(() => window.farm.step === 'question'); await p.waitForTimeout(2600); note(await say(p));
    const quiz = await p.evaluate(() => window.farm.record().supper.quiz); note(`record: ${JSON.stringify(quiz)}`); if (JSON.stringify(quiz) !== JSON.stringify(want)) fail(`${r.name}: the record's quiz is ${JSON.stringify(quiz)}`);
    if (errors.length) fail(`${r.name}: page errors ${errors.join(' | ')}`); await ctx.close(); }
  // "Skip the questions" on question 1
  { const ctx = await b.newContext({ viewport: { width: W, height: H } }); const { p, errors } = await open(ctx, 'record=sample'); console.log('\n---- skip the questions ----');
    await toDebrief(p); await press(p, 'go'); await p.waitForFunction(() => window.farm.step === 'q1'); await ready(p);
    const t0 = Date.now(); await press(p, 'qskip'); await p.waitForFunction(() => window.farm.step === 'question', null, { timeout: 4000 }).catch(() => fail('"Skip the questions" did not reach the teacher\'s question'));
    note(`"Skip the questions" reached the next screen in ${Date.now() - t0} ms`); await p.waitForTimeout(2600); await p.screenshot({ path: path.join(OUT, 'skip-01-after-skip.jpg'), type: 'jpeg', quality: 84 }); note(await say(p));
    const quiz = await p.evaluate(() => window.farm.record().supper.quiz); note(`record: ${JSON.stringify(quiz)}`); if (JSON.stringify(quiz) !== JSON.stringify(['skipped', 'skipped', 'skipped'])) fail(`skip: the record's quiz is ${JSON.stringify(quiz)}`);
    await press(p, 'go'); await p.waitForFunction(() => window.farm.done === true, null, { timeout: 40000 }); note('reached the good night');
    if (errors.length) fail(`skip: page errors ${errors.join(' | ')}`); await ctx.close(); }
}
await b.close(); srv.close(); console.log(fails ? `\n${fails} FAILED` : '\nall passed'); process.exit(fails ? 1 : 0);
