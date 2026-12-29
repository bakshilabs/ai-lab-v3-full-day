// Plays the Mission Debrief and Florence's three questions of City Streets with the mouse and saves pictures of them in pictures/debrief/ (7 Dec 2026).
// Every click is a real mouse click at the place where the button, the card or the answer is on the screen.
//   node debrief-check.mjs played    the whole game at 1280 by 720 from step 7 with its ready-made record: the debrief, a card under the pointer and enlarged,
//                                    question 1 with two other answers (Florence then shows the answer she meant), question 2 answered, question 3 with "Go on" after a hint,
//                                    then the Goal board, the bridge and the end of the game, and the record afterwards
//   node debrief-check.mjs empty     the closing as it stands in the game (1280 by 680) with an empty record on the device
//   node debrief-check.mjs skipped   the same with a record in which Plan the Bus Route and Traffic Detective were not played; "Skip the questions" on question 1
//   node debrief-check.mjs sizes     the whole game at 1024 by 768, 1366 by 768 and 1920 by 1080: the debrief and the three questions
//   node debrief-check.mjs poor      the debrief with the poor record, and the debrief after Redesign the Street wrote a different street (as when it is played again)
// Since Part 2 (28 Dec 2026) the debrief comes after the Street Studio, as a piece of its own (closing.html?seg=debrief), and after the questions Florence says thank you and
// "Go on" leads to the postcard. The Goal board comes before the debrief and is played by play.mjs.
// It serves docs/redesign on port 9769 and uses the pre-installed Playwright Chromium. It prints each picture, the page errors, any word smaller than 14 pixels,
// anything cut off, and any count, tick, cross, star or the words "score", "right" and "wrong" that it finds in the band or over the picture.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const MODE = process.argv[2] || 'played', PORT = 9769, BAR = 0 /* 8 Dec 2026: the game has had no bar above a part since 7 Dec (play.mjs uses 0 too), so the window is 1280 by 720 */, out = path.join(here, 'pictures/part2/debrief'); fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res) => srv.listen(PORT, res));
const b = await chromium.launch(); let errors = 0, p, F;
const LONG = 150000;
async function page(w, h) { if (p) await p.close(); p = await b.newPage({ viewport: { width: w, height: h } }); p.setDefaultTimeout(LONG);
  p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CONSOLE ERROR', m.text()); } }); }
const shot = async (name, wait = 900) => { await p.waitForTimeout(wait); const file = path.join(out, `${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 86 }); console.log(name, Math.round(fs.statSync(file).size / 1024), 'KB'); await audit(name); };
const step = (name) => F.waitForFunction((n) => window.part && window.part.G.step === n && !window.part.busy, name);
// a real mouse click in the middle of the first visible element that matches
async function clickAt(sel, text) { const h = await F.waitForFunction(([sel, text]) => [...document.querySelectorAll(sel)].find((x) => (text === undefined || x.textContent.trim() === text) && x.offsetParent && !x.disabled && getComputedStyle(x).visibility !== 'hidden'), [sel, text]);
  const bx = await h.asElement().boundingBox(); await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2, { steps: 4 }); await p.waitForTimeout(250); await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(300); }
const press = (text) => clickAt('button', text);
const answer = (i) => clickAt(`.dq-q .dq-answers > .dq-ans:nth-child(${i + 1})`);
async function hover(sel) { const bx = await (await F.waitForSelector(sel)).boundingBox(); await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2, { steps: 6 }); }
// the checks of section 6 of the plan, on what is on screen now: words under 14 pixels, words cut off, anything outside the picture, and words that must not appear
async function audit(name) { const r = await F.evaluate(() => { const view = document.getElementById('view').getBoundingClientRect(), bad = [], small = new Set(), cut = [];
  const roots = [...document.querySelectorAll('.dq-board, .dq-q, .dq-big, .band')];
  for (const root of roots) for (const e of root.querySelectorAll('*')) { if (!e.offsetParent && getComputedStyle(e).position !== 'fixed') continue; const own = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (own) { const fs = parseFloat(getComputedStyle(e).fontSize) * (parseFloat(getComputedStyle(e).zoom) || 1); let z = 1; for (let a = e; a; a = a.parentElement) z *= parseFloat(getComputedStyle(a).zoom) || 1; if (parseFloat(getComputedStyle(e).fontSize) * z < 13.95) small.add(`${e.className || e.tagName}: ${parseFloat(getComputedStyle(e).fontSize) * z}px "${e.textContent.trim().slice(0, 30)}"`);
      if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow !== 'visible') cut.push(`${e.className}: wider than its box`); if (e.scrollHeight > e.clientHeight + 2 && getComputedStyle(e).overflow !== 'visible') cut.push(`${e.className}: taller than its box`); } }
  for (const sel of ['.cs-glass', '.dq-ev', '.dq-side', '.dq-bigcard']) for (const e of document.querySelectorAll(sel)) { const q = e.getBoundingClientRect(); if (q.left < view.left + 23 || q.right > view.right - 23 || q.bottom > view.bottom - 23 || q.top < view.top) bad.push(`${sel} reaches ${Math.round(q.left)},${Math.round(q.top)} to ${Math.round(q.right)},${Math.round(q.bottom)} in a picture of ${Math.round(view.width)} by ${Math.round(view.height)}`); }
  // the placeholder note is hidden inside every part since 8 Dec 2026 (it is said once, on the start screen), so it is only checked when it is shown
  const label = document.getElementById('label').getBoundingClientRect(); for (const sel of ['.cs-rail', '.cs-gf', '.cs-flag', '.dq-ev', '.dq-place']) for (const e of document.querySelectorAll(sel)) { const q = e.getBoundingClientRect(); if (q.width && label.width && !(q.right < label.left || q.left > label.right || q.bottom < label.top || q.top > label.bottom)) bad.push(`${sel} covers the placeholder label`); }
  const words = [...document.querySelectorAll('.dq-board, .dq-q, .band')].map((e) => e.innerText).join(' '), found = [];
  for (const w of [/\bscore\b/i, /\bright\b/i, /\bwrong\b/i, /[✓✔✕✗★☆]/, /\b\d+\s*(?:of|out of)\s*3\b/i]) { const m = words.match(w); if (m) found.push(m[0]); }
  return { small: [...small], cut, bad, found, words: words.replace(/\s+/g, ' ').slice(0, 2000) }; });
  if (r.small.length) console.log('  SMALL WORDS:', r.small.join(' | ')); if (r.cut.length) console.log('  CUT:', r.cut.join(' | ')); if (r.bad.length) console.log('  PLACE:', r.bad.join(' | ')); if (r.found.length) console.log('  WORDS FOUND:', r.found.join(', '));
  fs.appendFileSync(path.join(out, 'words.txt'), `${name}: ${r.words}\n`); }
// the whole game at step 7 with its ready-made record; the closing is played with the mouse to the debrief
async function inGame(w, h) { await page(w, h); await p.goto(`http://localhost:${PORT}/concepts/city-streets/game/index.html?step=7`); await p.waitForFunction(() => window.game && window.game.frame); const SAMPLE = await p.evaluate(() => JSON.parse(localStorage.getItem('citystreets.v1')));
  await p.goto(`http://localhost:${PORT}/concepts/city-streets/game/rewards/postcard-s.jpg`);
  await p.evaluate((m) => { localStorage.clear(); for (const [k, v] of Object.entries(m)) localStorage.setItem(k, JSON.stringify(v)); }, { 'explorer.v1': { offered: true }, 'citystreets.v1': SAMPLE, 'citystreets.game.v1': 7, 'citystreets.attempt.v1': { n: 1, complete: true, briefed: true, stage: 'debrief' } });
  await p.goto(`http://localhost:${PORT}/concepts/city-streets/game/index.html`); await p.waitForFunction(() => window.game && window.game.frame); F = await (await p.waitForSelector('#hold iframe[src*="seg=debrief"]')).contentFrame(); await step('debrief'); await p.waitForTimeout(6000); }
// the closing by itself at the size it has in the game, with this record on the device
async function alone(w, h, rec) { await page(w, h - BAR); await p.addInitScript((r) => { try { if (r) localStorage.setItem('citystreets.v1', JSON.stringify(r)); else localStorage.removeItem('citystreets.v1'); } catch (e) { /* none */ } }, rec);
  await p.goto(`http://localhost:${PORT}/concepts/city-streets/opening-and-recap/closing.html?seg=debrief`); F = p.mainFrame(); await step('debrief'); await p.waitForTimeout(6000); }
const record = () => F.evaluate(() => localStorage.getItem('citystreets.v1'));

try {
  if (MODE === 'played') { await inGame(1280, 720 + BAR); await shot('played-01-debrief', 1500);
    await hover('.dq-card[data-card="street"]'); await shot('played-02-card-under-pointer', 300);
    await clickAt('.dq-card[data-card="shuttle"]'); await shot('played-03-card-enlarged', 600); await p.mouse.click(200, 300); await p.waitForTimeout(500);
    await hover('.cs-rail'); await shot('played-04-rail-under-pointer', 150);
    await press("Florence's three questions"); await step('q1'); await shot('played-05-q1-asked');
    // (14 Dec 2026, shared sheet) no "Try again" since 12 Dec: after another answer the other answers stay pressable beside "Go on"; after a second other
    // answer Florence shows the answer she meant herself, and "Next question" goes on
    await answer(0); await shot('played-06-q1-other-hint', 600);
    await answer(1); await shot('played-08-q1-second-other-meant-shown', 1300); await press('Next question'); await step('q2'); await shot('played-09-q2-asked');
    await answer(0); await shot('played-10-q2-meant-reward', 1300); await press('Next question'); await step('q3'); await shot('played-11-q3-asked');
    await answer(2); await shot('played-12-q3-other-hint', 600); const t0 = Date.now(); await press('Go on'); await step('asked'); console.log('  "Go on" reached Florence\'s thank you in', Date.now() - t0, 'ms (the cut between views takes about half a second)');
    await shot('played-13-after-go-on-thank-you', 800); console.log('  quiz in the record:', JSON.parse(await record()).quiz);
    await press('Go on'); await p.waitForSelector('.ms-reveal'); await p.waitForTimeout(3000); await p.screenshot({ path: path.join(out, 'played-14-the-postcard.jpg'), type: 'jpeg', quality: 86 }); }
  if (MODE === 'empty') { await alone(1280, 720, null); await shot('empty-01-debrief', 1500); await press("Florence's three questions"); await step('q1'); await shot('empty-02-q1-asked');
    await answer(2); await shot('empty-03-q1-meant', 1300); await press('Next question'); await step('q2'); await shot('empty-04-q2-asked');
    await answer(1); await shot('empty-05-q2-other-hint', 600); await answer(2); await shot('empty-06-q2-second-other', 1300); await press('Next question'); await step('q3'); await shot('empty-07-q3-asked');
    await answer(1); await shot('empty-08-q3-meant', 1300); await press('Go on'); await step('asked'); await shot('empty-09-thank-you', 800); console.log('  quiz in the record:', JSON.parse(await record()).quiz); }
  if (MODE === 'skipped') { const rec = { goal: 'bus', street: ['walking', 'cars', 'bikes', 'bus', 'trees', 'walking'], shuttle: { passed: ['clear', 'rain'], notPassed: ['dog'], untested: ['fog', 'snow', 'ice', 'dog+rain'] }, rush: { change: 'One more bus instead of forty cars (tried, then taken back)', concert: [] } };
    await alone(1280, 720, rec); await shot('skipped-01-debrief', 1500); await press("Florence's three questions"); await step('q1'); await shot('skipped-02-q1-asked');
    const t0 = Date.now(); await press('Skip the questions'); await step('asked'); console.log('  "Skip the questions" reached Florence\'s thank you in', Date.now() - t0, 'ms'); await shot('skipped-03-after-skip', 800); console.log('  quiz in the record:', JSON.parse(await record()).quiz);
    await alone(1280, 720, rec); await press("Florence's three questions"); await step('q1'); await answer(2); await press('Next question'); await step('q2'); await shot('skipped-04-q2-no-detective-record'); await answer(0); await shot('skipped-05-q2-meant', 1300); }
  if (MODE === 'sizes') for (const [w, h] of [[1024, 768], [1366, 768], [1920, 1080]]) { const tag = `size-${w}x${h}`; await inGame(w, h); await shot(`${tag}-debrief`, 1500);
    await press("Florence's three questions"); await step('q1'); await shot(`${tag}-q1`); await answer(2); await shot(`${tag}-q1-meant`, 1300); await press('Next question'); await step('q2'); await shot(`${tag}-q2`);
    await answer(1); await shot(`${tag}-q2-hint`, 600); await answer(0); await press('Next question'); await step('q3'); await shot(`${tag}-q3`); await answer(1); await press('Go on'); await step('asked'); }
  if (MODE === 'poor') { const POOR = { goal: 'cars', detective: { asked: ['cars'] }, route: { stops: ['Shops', 'Crossroads', 'Offices'], servesFarHomes: false }, street: ['walking', 'parking', 'cars', 'cars', 'parking', 'walking'],
      shuttle: { passed: ['clear', 'cones', 'cyclist'], notPassed: ['rain', 'dog', 'crossing', 'dark'], untested: ['fog', 'snow', 'ice'] }, rush: { change: 'Longer green lights on Cross Street', concert: [] } };   // the same as POOR in shelter-poster.js
    await alone(1280, 720, POOR); await shot('poor-01-debrief', 1500);
    // Redesign the Street played again with a different street: the part writes the new street over the old one, and the debrief shows the new one
    await alone(1280, 720, { ...POOR, street: ['walking', 'trees', 'bikes', 'bus', 'trees', 'walking'] }); await shot('poor-02-debrief-after-street-played-again', 1500); }
} catch (e) { errors++; console.log('FAILED:', e.message.split('\n')[0]); try { await p.screenshot({ path: path.join(out, `failed-${MODE}.jpg`) }); } catch (x) { /* none */ } }
console.log(`DONE ${MODE}: ${errors} page errors`); await b.close(); srv.close(); process.exit(errors ? 1 : 0);
