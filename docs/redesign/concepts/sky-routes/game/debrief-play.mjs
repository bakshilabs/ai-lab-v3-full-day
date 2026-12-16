// Plays the closing of Sky Routes inside the joined game with the mouse, to check the Mission Debrief and Florence's three questions
// (docs/redesign/DEBRIEF-AND-QUIZ.md, sections 3, 4 and 6). It opens the game with ?step=6 (the ready-made record before the closing) and, through
// the closing's own address, ?record=sample, poor or none, or changes the stored record just before the closing loads (a level skipped, a level
// played again with a different choice). Every press is a real mouse click on the place where the thing is drawn.
//   node debrief-play.mjs              every run below; pictures and the contact sheet go to pictures/debrief/
//   node debrief-play.mjs --only sizes one run (sample, poor, none, skipped, again, sizes)
// After each picture it checks the words in sight (14 pixels or more, not cut, inside the picture), every yellow fill (only on things that can be clicked),
// and the words for a count, a tick, a cross, a star, "score", "right" or "wrong". It prints every page error. Port 8875.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.json': 'application/json' };
const args = process.argv.slice(2), only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null, PORT = 8875, T = 600000;
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const OUT = path.join(here, 'pictures/debrief'); fs.mkdirSync(OUT, { recursive: true });
let errors = 0; const problems = [], shots = [], hits = [];

// opens the game at the closing; change(rec) may alter the stored record just before the closing reads it
async function openClosing(size, part, change) { const [W, H] = size.split('x').map(Number), p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(T);
  p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CONSOLE ERROR', m.text().slice(0, 300)); } });
  await p.addInitScript(([fn]) => { try { if (window === window.top) { localStorage.removeItem('skyroutes.v1'); localStorage.removeItem('skyroutes.game.v1'); }
    else if (fn && location.pathname.includes('6-closing')) { const r = JSON.parse(localStorage.getItem('skyroutes.v1') || '{}'); (0, eval)(`(${fn})`)(r); localStorage.setItem('skyroutes.v1', JSON.stringify(r)); } } catch (e) { /* none */ } }, [change ? change.toString() : '']);
  await p.goto(`http://localhost:${PORT}/concepts/sky-routes/game/index.html?step=6&journey=off&fx=on${part ? `&part=${encodeURIComponent(part)}` : ''}`);
  let f = null; for (let k = 0; k < 400 && !f; k++) { f = p.frames().find((x) => x.url().includes('/levels/6-closing/index.html')); if (!f) await p.waitForTimeout(300); }
  await f.waitForFunction(() => window.ready, null, { timeout: T }); await p.waitForTimeout(2500); return { p, f }; }
// a real mouse click on the middle of an element in the closing
async function click(p, loc) { await loc.waitFor({ state: 'visible', timeout: T }); const b = await loc.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 5 }); await p.waitForTimeout(250); await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2); }
const press = (p, f, words) => click(p, f.locator(`button:text-is("${words}")`).last());
const answer = (p, f, i) => click(p, f.locator('.dq-ans').nth(i));
// the place of the answer Florence is looking for in each question (QUIZ-RETHINK.md, 10 Dec 2026), for the sample record and for no record: the third button,
// the middle card, and the first button (the sample kept the wide path; with no record the whole sky stands against the wide path)
const MEANT = [2, 1, 0];
// the time from the mouse press to the moment the farewell's title shows, measured inside the page so that a slow software renderer does not count
const watchFarewell = (f) => f.evaluate(() => { window.__c = 0; window.__t = 0; addEventListener('pointerup', () => { window.__c = performance.now(); }, { capture: true, once: true });
  new MutationObserver(() => { if (!window.__t && document.getElementById('step').textContent.includes('Robot Farm')) window.__t = performance.now(); }).observe(document.getElementById('step'), { childList: true, characterData: true, subtree: true }); });
const farewellMs = (f) => f.evaluate(() => Math.round(window.__t - window.__c));
const step = (f, s) => f.waitForFunction((q) => window.sky.step === q, s, { timeout: T });
// (14 Dec 2026) Florence's reply to an answer and her hint stand on the question sheet under the answers (.dq-fb); her other words in the band (#say)
const say = (f) => f.evaluate(() => { const q = [...document.querySelectorAll('.dq-q')].pop(), fb = q && q.querySelector('.dq-fb.is-on'); return [fb ? fb.innerText : '', document.getElementById('say').innerText].map((t) => t.replace(/\s+/g, ' ').trim()).filter(Boolean).join(' | '); });

// what is checked on every picture
const check = (f, name) => f.evaluate(() => { const bad = [], words = [], yellow = [], view = document.getElementById('view').getBoundingClientRect(), band = document.querySelector('.band').getBoundingClientRect();
  const sun = 'rgb(255, 210, 87)', live = (el) => { const st = getComputedStyle(el); return st.display !== 'none' && st.visibility !== 'hidden' && el.getBoundingClientRect().width > 0 && !el.closest('[hidden]'); };
  for (const el of document.querySelectorAll('.dq-board *, .dq-q *, .dq-big *, .band *, .top *')) { if (!live(el)) continue; const own = [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()); const st = getComputedStyle(el), r = el.getBoundingClientRect();
    if (own) { const t = el.textContent.trim().slice(0, 44); words.push(el.textContent.trim()); if (parseFloat(st.fontSize) < 14) bad.push(`"${t}" is ${st.fontSize}`);
      const inBand = el.closest('.band'), box = inBand ? band : view; if (r.left < box.left - 1 || r.right > box.right + 1 || r.top < box.top - 1 || r.bottom > box.bottom + 1) bad.push(`"${t}" goes past ${inBand ? 'the band' : 'the picture'}`);
      if (el.scrollWidth > el.clientWidth + 2 && st.overflow !== 'visible') bad.push(`"${t}" is cut`); }
    if (st.backgroundColor === sun && !el.closest('button') && !el.closest('.ring')) yellow.push(`${el.tagName.toLowerCase()}.${el.className} "${el.textContent.trim().slice(0, 30)}"`); }
  for (const b of document.querySelectorAll('.dq-board, .dq-q')) { const r = b.getBoundingClientRect(); if (r.bottom > view.bottom + 1 || r.top < view.top - 1) bad.push(`${b.className} goes past the picture`);
    // the placeholder note and the chip are checked only when they are shown (the note is hidden in every level since 8 Dec 2026)
    const lab = document.getElementById('label').getBoundingClientRect(), chip = document.querySelector('.chip').getBoundingClientRect();
    for (const k of b.querySelectorAll('.sr-book, .dq-ev, .dq-side')) { const q = k.getBoundingClientRect(); for (const [n, o] of [['the placeholder label', lab], ['the corner chip', chip]]) if (o.width && q.left < o.right && q.right > o.left && q.top < o.bottom && q.bottom > o.top) bad.push(`${k.className} covers ${n}`); } }
  return { bad, yellow, text: words.join(' | ') }; }).then(({ bad, yellow, text }) => {
  for (const b of bad) { problems.push(`${name}: ${b}`); console.log(`   PROBLEM ${b}`); } for (const y of yellow) { problems.push(`${name}: yellow on something that cannot be clicked: ${y}`); console.log(`   YELLOW ${y}`); }
  // "Question 1 of 3" shows the place only, and "There is no score." is the plan's own sentence before the first question; both are left out of the search and named in the report
  const m = text.replace(/Question \d of 3/g, '').replace(/There is no score\./g, '').match(/\b(score|scores|right|wrong|correct|incorrect|points?)\b|[✓✔✕✗★☆]|\b\d+\s*(of|out of)\s*3\b/gi); if (m) { hits.push(`${name}: ${[...new Set(m)].join(', ')}`); console.log(`   WORDS FOUND ${[...new Set(m)].join(', ')}`); } });
async function save(p, f, name) { const file = path.join(OUT, `${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84 }); shots.push(file); console.log(`pictures/debrief/${name}.jpg`); await check(f, name); }

const RUNS = {
  // the sample record at 1280 by 720: the whole closing from the night town, with every state of a question
  async sample() { const { p, f } = await openClosing('1280x720', 'record=sample'); const t0 = Date.now();
    await save(p, f, 'sample-01-night'); await press(p, f, 'Next'); await step(f, 'who'); await p.waitForTimeout(1500);
    const drag = async (card, box) => { const a = await f.locator(`.wcard[data-card="${card}"]`).boundingBox(), b = await f.locator(`.dbox[data-box="${box}"]`).boundingBox();
      await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down(); await p.mouse.move(a.x + a.width / 2 + 10, a.y + a.height / 2 + 10, { steps: 2 }); await p.mouse.move(b.x + b.width / 2, b.y + b.height * 0.6, { steps: 10 }); await p.mouse.up(); await p.waitForTimeout(600); };
    await drag(1, 'people'); await drag(2, 'people'); await drag(3, 'people'); await drag(4, 'autopilot'); await drag(5, 'autopilot'); await f.waitForSelector('button:text-is("Next")', { timeout: T }); await p.waitForTimeout(1500);
    await save(p, f, 'sample-02-who-decides-before-the-debrief'); await press(p, f, 'Next'); await step(f, 'debrief'); await p.waitForTimeout(3200);
    await save(p, f, 'sample-03-debrief');
    const card = f.locator('.dq-card:not(.is-empty)').nth(2), b = await card.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 5 }); await p.waitForTimeout(400); await save(p, f, 'sample-04-card-under-pointer');
    await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await p.waitForTimeout(600); await save(p, f, 'sample-05-card-enlarged');
    await p.mouse.click(60, 300); await p.waitForTimeout(500); if (await f.locator('.dq-big').count()) problems.push('sample: the enlarged card did not close');
    const h = await f.locator('.dq-head').first().boundingBox(); await p.mouse.move(h.x + 20, h.y + 8, { steps: 3 }); await p.mouse.click(h.x + 20, h.y + 8); await p.waitForTimeout(150);
    await press(p, f, "Florence's three questions"); await step(f, 'q1'); await p.waitForTimeout(900); await save(p, f, 'sample-06-q1-asked');
    await answer(p, f, 2); await p.waitForTimeout(1300); await save(p, f, 'sample-07-q1-meant'); console.log('   Florence:', await say(f));
    await press(p, f, 'Next question'); await step(f, 'q2'); await p.waitForTimeout(900); await save(p, f, 'sample-08-q2-asked');
    await answer(p, f, 0); await p.waitForTimeout(700); await save(p, f, 'sample-09-q2-other-hint'); console.log('   Florence:', await say(f));
    // (12 Dec 2026, shared sheet) there is no "Try again": after another answer the child may press a remaining answer or "Go on"; after a second other
    // answer Florence shows the answer she meant herself
    await answer(p, f, 2); await p.waitForTimeout(1600); await save(p, f, 'sample-10-q2-second-other-meant-shown'); console.log('   Florence:', await say(f));
    if (!(await f.evaluate(() => { const q = [...document.querySelectorAll('.dq-q')].pop(); return !!(q && q.querySelector('.dq-ans.is-meant')); }))) problems.push('sample: after two other answers Florence did not show the answer she meant');
    await press(p, f, 'Next question'); await step(f, 'q3'); await p.waitForTimeout(900); await save(p, f, 'sample-12-q3-asked');
    await answer(p, f, 2); await p.waitForTimeout(700); await save(p, f, 'sample-13-q3-other-hint');
    await watchFarewell(f); await press(p, f, 'Go on'); await step(f, 'jobs'); console.log(`   "Go on" after a hint reached the farewell ${await farewellMs(f)} ms after the press`);
    await p.waitForTimeout(3200); await save(p, f, 'sample-14-farewell'); console.log('   Florence:', await say(f));
    const rec = await f.evaluate(() => JSON.parse(localStorage.getItem('skyroutes.v1'))); console.log('   quiz kept:', JSON.stringify(rec.quiz), 'whoDecides:', JSON.stringify(rec.whoDecides));
    if (JSON.stringify(rec.quiz) !== '[2,0,2]') problems.push(`sample: quiz kept as ${JSON.stringify(rec.quiz)}, not [2,0,2]`);
    await click(p, f.locator('.ring[data-k="drone"]')); await step(f, 'end'); await p.waitForTimeout(1000); await save(p, f, 'sample-15-end');
    console.log(`   the sample run took ${Math.round((Date.now() - t0) / 1000)} s`); await p.close(); },
  // the poor record: the debrief, then "Skip the questions" on question 1
  async poor() { const { p, f } = await openClosing('1280x720', 'record=poor&at=debrief'); await step(f, 'debrief'); await p.waitForTimeout(3200); await save(p, f, 'poor-01-debrief');
    await press(p, f, "Florence's three questions"); await step(f, 'q1'); await p.waitForTimeout(900); await save(p, f, 'poor-02-q1-asked');
    await answer(p, f, 0); await p.waitForTimeout(700); await save(p, f, 'poor-03-q1-other-hint');
    await watchFarewell(f); await press(p, f, 'Skip the questions'); await step(f, 'jobs'); console.log(`   "Skip the questions" reached the farewell ${await farewellMs(f)} ms after the press`); await p.waitForTimeout(3000); await save(p, f, 'poor-04-after-skip');
    console.log('   Florence:', await say(f)); const rec = await f.evaluate(() => JSON.parse(localStorage.getItem('skyroutes.v1'))); console.log('   quiz kept:', JSON.stringify(rec.quiz));
    if (JSON.stringify(rec.quiz) !== '["skipped","skipped","skipped"]') problems.push(`poor: quiz kept as ${JSON.stringify(rec.quiz)}`);
    // the poor record's questions 2 and 3, answered as Florence was looking for
    for (const q of [2, 3]) { const { p: p2, f: f2 } = await openClosing('1280x720', `record=poor&at=q${q}`); await step(f2, `q${q}`); await p2.waitForTimeout(900); await answer(p2, f2, 1); await p2.waitForTimeout(1300); await save(p2, f2, `poor-0${3 + q}-q${q}-meant`); console.log('   Florence:', await say(f2)); await p2.close(); }
    await p.close(); },
  // no record at all: every card is the dashed card, and Florence's sentences leave out their personal part
  async none() { const { p, f } = await openClosing('1280x720', 'record=none&at=debrief'); await step(f, 'debrief'); await p.waitForTimeout(3200); await save(p, f, 'none-01-debrief');
    await press(p, f, "Florence's three questions");
    for (const q of [1, 2, 3]) { await step(f, `q${q}`); await p.waitForTimeout(900); await save(p, f, `none-0${q * 2}-q${q}-asked`); await answer(p, f, MEANT[q - 1]); await p.waitForTimeout(1300); await save(p, f, `none-0${q * 2 + 1}-q${q}-meant`); console.log('   Florence:', await say(f)); await press(p, f, q < 3 ? 'Next question' : 'Go on'); }
    await step(f, 'jobs'); await p.waitForTimeout(2500); await save(p, f, 'none-08-farewell-thanks'); console.log('   Florence:', await say(f)); await p.close(); },
  // a level skipped: the stored record has no Make Way! (its field and Thirty in the Sky's copy of the path are taken out)
  async skipped() { const { p, f } = await openClosing('1280x720', 'at=debrief', (r) => { delete r.way; if (r.fleet) delete r.fleet.way; }); await step(f, 'debrief'); await p.waitForTimeout(3200); await save(p, f, 'skipped-01-make-way-not-played-debrief');
    await press(p, f, "Florence's three questions"); await step(f, 'q1');
    await answer(p, f, 2); await p.waitForTimeout(400); await press(p, f, 'Next question'); await step(f, 'q2'); await answer(p, f, 1); await p.waitForTimeout(400); await press(p, f, 'Next question'); await step(f, 'q3'); await p.waitForTimeout(900);
    await save(p, f, 'skipped-02-q3-asked'); await answer(p, f, 0); await p.waitForTimeout(1300); await save(p, f, 'skipped-03-q3-meant'); console.log('   Florence:', await say(f)); await p.close(); },
  // Make Way! played again with a different choice: the record holds the newest choice, a narrow path, and the board shows it
  async again() { const { p, f } = await openClosing('1280x720', 'at=debrief', (r) => { r.way = { path: 'narrow', minutes: 9, delayed: 3, byHand: false }; if (r.fleet) r.fleet.way = 'narrow'; });
    await step(f, 'debrief'); await p.waitForTimeout(3200); await save(p, f, 'again-01-make-way-replayed-narrow-path'); await p.close(); },
  // the four screen sizes: the debrief and each question as asked
  async sizes() { for (const size of ['1280x720', '1366x768', '1920x1080', '1024x768']) { const { p, f } = await openClosing(size, 'record=sample&at=debrief'); await step(f, 'debrief'); await p.waitForTimeout(3200); await save(p, f, `size-${size}-debrief`);
    await press(p, f, "Florence's three questions"); for (const q of [1, 2, 3]) { await step(f, `q${q}`); await p.waitForTimeout(900); await save(p, f, `size-${size}-q${q}`); await answer(p, f, MEANT[q - 1]); await p.waitForTimeout(400); await press(p, f, q < 3 ? 'Next question' : 'Go on'); }
    await step(f, 'jobs'); await p.close(); } },
};
for (const [name, run] of Object.entries(RUNS)) { if (only && only !== name) continue; console.log(`== ${name}`); try { await run(); } catch (e) { errors++; console.log('RUN FAILED', name, e.message.split('\n')[0]); problems.push(`${name}: the run failed: ${e.message.split('\n')[0]}`); } }

// the contact sheet: every picture of this run, small, with its file name under it, at most 2400 pixels wide
if (!only) { const list = shots.map((s) => path.basename(s)), cols = 5, w = 470, sheet = await browser.newPage({ viewport: { width: cols * (w + 10) + 10, height: 600 } });
  await sheet.setContent(`<body style="margin:0;padding:10px;background:#222;font:14px sans-serif;color:#fff;display:grid;grid-template-columns:repeat(${cols},${w}px);gap:10px">${list.map((n) => `<figure style="margin:0"><img src="http://localhost:${PORT}/concepts/sky-routes/game/pictures/debrief/${n}" style="width:${w}px;display:block"><figcaption style="padding:3px 0 0">${n}</figcaption></figure>`).join('')}</body>`);
  await sheet.waitForLoadState('networkidle'); await sheet.screenshot({ path: path.join(OUT, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('pictures/debrief/sheet.jpg'); }
console.log(`\npage errors: ${errors}`); console.log(problems.length ? `problems:\n  ${problems.join('\n  ')}` : 'no problems found'); console.log(hits.length ? `words found:\n  ${hits.join('\n  ')}` : 'none of the searched words found');
await browser.close(); srv.close();
