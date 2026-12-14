// Checks the Mission Debrief and Florence's three questions of Eco Town in the pre-installed Chromium, with real mouse clicks, and saves pictures in pictures/debrief/.
// Run it from this folder:
//   node debrief-check.mjs shot <query> <width> <height> <name>     one picture of the game opened with ?<query>, for example "at=debrief&record=sample"
//   node debrief-check.mjs sizes                                     the debrief and the three questions at 1280x720, 1366x768, 1920x1080 and 1024x768, with the words that are under 14 pixels, cut or covered
//   node debrief-check.mjs play <sample|none|changed> [width] [height]   plays the ending with the mouse: the debrief, a card enlarged and a card under the pointer, then the questions:
//                                                     question 1 answered as Florence meant, question 2 with another answer and then the answer Florence meant, question 3 with another answer then "Go on";
//                                                     and a second run in which "Skip the questions" is pressed on question 1. "changed" is a record in which Homes was not played
//                                                     and a plan was changed in Power, put in the device's memory as a level would put it there.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = process.env.SITE_ROOT ? path.resolve(process.env.SITE_ROOT) : path.resolve(here, '../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { if (process.env.SITE_ROOT && !q.url.startsWith("/api/")) console.log("MISSING FILE", q.url); r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(0);
await new Promise((r) => srv.once('listening', r));
const out = process.env.OUT ? path.resolve(process.env.OUT) : path.join(here, 'pictures/debrief'); fs.mkdirSync(out, { recursive: true });
const [what = 'shot', ...args] = process.argv.slice(2), base = `http://localhost:${srv.address().port}/concepts/game/index.html`;
const b = await chromium.launch(); const errors = [];
async function page(w, h, query, init) { const ctx = await b.newContext({ viewport: { width: +w, height: +h } }), p = await ctx.newPage(); p.setDefaultTimeout(240000);
  p.on('pageerror', (e) => { errors.push(e.message); console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') console.log('CON', m.text()); });
  if (init) await p.addInitScript(init); await p.goto(`${base}?fx=on${query ? `&${query}` : ''}`); await p.waitForFunction(() => window.game); return { p, ctx }; }
const shot = async (p, name, ms = 1800) => { await p.waitForTimeout(ms); await p.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 84, timeout: 240000 }); console.log('picture', name); };
// every piece of words that is smaller than 14 pixels, cut off by its box or by the picture, or covered by something else
const audit = (p) => p.evaluate(() => { const bad = [], view = document.getElementById('view').getBoundingClientRect();
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = walk.nextNode())) { const t = n.textContent.trim(); if (!t) continue; const e = n.parentElement; if (!e.closest('.dq-board, .dq-q, .dq-big, .band')) continue;
    const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none') continue; const r = document.createRange(); r.selectNodeContents(n); const rects = [...r.getClientRects()]; if (!rects.length) continue;
    if (parseFloat(cs.fontSize) < 14) bad.push(`small ${cs.fontSize}: ${t.slice(0, 40)}`);
    for (const q of rects) { const inBand = !!e.closest('.band'); const lim = inBand ? { top: 0, bottom: innerHeight, left: 0, right: innerWidth } : view; if (q.bottom > lim.bottom + 1 || q.top < lim.top - 1 || q.right > lim.right + 1 || q.left < lim.left - 1) { bad.push(`outside: ${t.slice(0, 40)}`); break; }
      let a = e; while (a && a !== document.body) { const s = getComputedStyle(a); if (/(hidden|clip|auto|scroll)/.test(s.overflow + s.overflowX + s.overflowY)) { const ar = a.getBoundingClientRect(); if (q.bottom > ar.bottom + 1 || q.right > ar.right + 1) { bad.push(`cut: ${t.slice(0, 40)}`); break; } } a = a.parentElement; }
      const x = (q.left + q.right) / 2, y = (q.top + q.bottom) / 2, top = document.elementFromPoint(x, y); if (top && !e.contains(top) && !top.contains(e) && !top.closest('.dq-tab')) { bad.push(`covered by ${top.className || top.tagName}: ${t.slice(0, 40)}`); break; } } }
  // (small points, 14 Dec 2026) the lead-in before question 1 says that there is no score; that sentence is the shared one and is not an alarm
  let words = document.body.innerText; for (const l of document.querySelectorAll('.dq-lead')) if (l.innerText.trim()) words = words.split(l.innerText.trim()).join(' ');
  for (const w of ['score', 'right', 'wrong', 'incorrect', 'points', 'star']) if (new RegExp(`\\b${w}\\b`, 'i').test(words)) bad.push(`word "${w}" on the page`);
  return [...new Set(bad)]; });
// pressable things move a little while they wait (owner, 7 Dec 2026), so a click waits until the button is shown and does not wait for it to stand still
const click = async (p, text) => { const l = p.getByRole('button', { name: text, exact: true }); await l.waitFor({ state: 'visible' }); await l.click({ force: true }); };
const clickAns = (p, k) => p.locator('.dq-ans').nth(k).click({ force: true });
// (small points, 14 Dec 2026) the answers Florence is looking for are read from the questions as the game builds them from its record (as quiz-check.mjs does),
// not written here as numbers, because they change when a question or a record changes. others(k) are the answers of question k that she is not looking for
const meantOf = (p) => p.evaluate(async () => { const nb = await import('./notice-board.js'); return nb.questions(window.game.records, window.game.LEVELS.map((l) => l.name)).map((q) => [].concat(q.right)); });
const othersOf = (R, k) => [0, 1, 2].filter((i) => !R[k].includes(i));
const CHANGED = async () => { const { SAMPLE } = await import('./records.js'); const r = SAMPLE.map((x) => JSON.parse(JSON.stringify(x))); r[2] = null; r[4].tried = [0, 2]; r[3].asks = 1; return r; };

if (what === 'shot') { const [q = 'at=debrief&record=sample', w = 1280, h = 720, name = 'test'] = args; const { p } = await page(w, h, q); await shot(p, name, 6000); console.log(await audit(p)); }
if (what === 'sizes') { for (const [w, h] of [[1280, 720], [1366, 768], [1920, 1080], [1024, 768]]) { const { p, ctx } = await page(w, h, 'at=debrief&record=sample');
    await shot(p, `size-${w}x${h}-debrief`, 6000); console.log(w, h, 'debrief', await audit(p));
    for (const k of [1, 2, 3]) { await p.goto(`${base}?fx=on&record=sample&at=q${k}`); await p.waitForFunction(() => window.game); await shot(p, `size-${w}x${h}-q${k}`, 5000); console.log(w, h, `q${k}`, await audit(p)); }
    await ctx.close(); } }
if (what === 'play') { const [rec = 'sample', w = 1280, h = 720] = args, tag = `play-${rec}`;
  const init = rec === 'changed' ? `localStorage.setItem('eco-town-record-1', ${JSON.stringify(JSON.stringify(await CHANGED()))}); localStorage.setItem('eco-town-game-1', '[0,1,3,4,5]');` : null;
  const { p, ctx } = await page(w, h, rec === 'changed' ? '' : `record=${rec}`, init);
  await p.evaluate(() => window.game.ending()); await shot(p, `${tag}-01-town-at-dusk`, 5000);
  await click(p, 'Next'); await shot(p, `${tag}-02-debrief`, 3500); console.log('debrief', await audit(p));
  const cards = p.locator('.dq-card:not(.is-empty)'); if (await cards.count()) { await cards.first().hover(); await shot(p, `${tag}-03-card-under-pointer`, 600); await cards.last().click({ force: true }); await shot(p, `${tag}-04-card-enlarged`, 1200); console.log('enlarged', await audit(p)); await p.mouse.click(30, 300); await p.waitForTimeout(500); }
  await click(p, "Florence's three questions"); const R = await meantOf(p); console.log('answers Florence is looking for:', JSON.stringify(R));
  await shot(p, `${tag}-05-q1-asked`, 2500); console.log('q1', await audit(p));
  await clickAns(p, R[0][0]); await shot(p, `${tag}-06-q1-meant`, 1800); console.log('q1 meant', await audit(p));
  await click(p, 'Next question'); await shot(p, `${tag}-07-q2-asked`, 2500); console.log('q2', await audit(p));
  await clickAns(p, othersOf(R, 1)[0]); await shot(p, `${tag}-08-q2-other-hint`, 1500); console.log('q2 hint', await audit(p));
  // the question never leaves the sheet (12 Dec 2026): the other answers stay pressable after a hint
  await clickAns(p, R[1][0]); await shot(p, `${tag}-10-q2-meant`, 1800); console.log('q2 meant', await audit(p));
  await click(p, 'Next question'); await shot(p, `${tag}-11-q3-asked`, 2500); console.log('q3', await audit(p));
  await clickAns(p, othersOf(R, 2)[0]); await shot(p, `${tag}-12-q3-other-hint`, 1500);
  // "Go on" after a hint leads on at once
  const t0 = Date.now(); await click(p, 'Go on'); await p.waitForFunction(() => !document.querySelector('.dq-q')); console.log('Go on after a hint took', Date.now() - t0, 'ms');
  await shot(p, `${tag}-13-farewell`, 2500); console.log('quiz kept in memory:', JSON.stringify(await p.evaluate(() => window.game.quiz)));
  // a second run: a second other answer on question 1, then "Skip the questions"
  await p.evaluate(() => { window.game.ask(0); }); await p.waitForTimeout(800); for (const i of othersOf(R, 0).slice(0, 2)) await clickAns(p, i); await shot(p, `${tag}-14-q1-second-other-meant`, 1800);
  await click(p, 'Next question'); await p.waitForTimeout(600); const t1 = Date.now(); await click(p, 'Skip the questions'); await p.waitForFunction(() => !document.querySelector('.dq-q')); console.log('Skip took', Date.now() - t1, 'ms');
  await shot(p, `${tag}-15-after-skip`, 2000); console.log('quiz kept in memory:', JSON.stringify(await p.evaluate(() => window.game.quiz)));
  console.log('stored on the device:', await p.evaluate(() => Object.keys(localStorage).join(', ')));
  await ctx.close(); }
console.log('page errors:', errors.length ? errors : 'none');
await b.close(); srv.close();
