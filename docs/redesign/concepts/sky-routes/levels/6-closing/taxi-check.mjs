// Takes a series of pictures of the taxi's movement after the answer Florence was looking for in question 3 (QUIZ-RETHINK.md, question 3,
// "Movement after the right answer"), at 1280x720, in the pre-installed Chromium, and saves them in pictures/quiz-taxi/.
//   node taxi-check.mjs
// Two records: sample (kept the wide path, sent Taxi 7 down by hand: the cab sinks straight down) and whole (kept the whole sky without sending
// Taxi 7 down: the cab flies on across the band and out). For each it opens ?at=q3, clicks the answer Florence was looking for (the first button),
// takes one picture while the row pulses, and then holds the cab's own animation still at six moments (0, 0.4, 0.8, 1.2, 1.7 and the end) for one
// picture each, of the whole window and, enlarged, of the card that says "Your path". It prints the cab's place in the card at each moment.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(0);
await new Promise((r) => srv.once('listening', r));
const out = path.join(here, 'pictures/quiz-taxi'); fs.mkdirSync(out, { recursive: true });
const base = `http://localhost:${srv.address().port}/concepts/sky-routes/levels/6-closing/index.html`;
const zones = { school: true, lake: false, planes: true };
const WHOLE = { colour: 'teal', licence: { flights: 2, closeCalls: 1, lowOverPeople: 0, landing: 'gentle', path: [] }, pads: [1, 3, 6],
  rules: { painted: [[4, 7], [10, 7], [11, 7]], zones, extra: 0, gap: 20, heights: 2 }, way: { path: 'whole', minutes: 8, delayed: 23, byHand: false },
  fleet: { rush: 'one', wind: 'land', pad: 'next', sensor: 'land', runs: 5, first: { close: 2, finished: 30, late: 9, noisy: 1 }, last: { close: 0, finished: 30, late: 3, noisy: 0 }, rules: { zones, extra: 0, gap: 20, heights: 2 }, way: 'whole', pads: [1, 3, 6] } };
const RUNS = [['sample', null, 'down'], ['whole', WHOLE, 'on']];
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const errors = [];
const shot = async (p, name, opts = {}) => { for (let k = 1; k <= 3; k++) { try { await p.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 86, timeout: 240000, ...opts }); console.log('picture', name); return; } catch (e) { console.log('retry', name, e.message); } } console.log('FAILED picture', name); };
// the gaps, in CSS pixels at the card's drawn size, between the taxi's leftmost rotor and the emergency drone's rightmost rotor, and between the taxi's
// right edge and the house's left edge, each with half of its stroke counted (bounding boxes, so the house gap is the narrowest it could be)
const GAPS = () => { const svg = document.querySelector('.sr-pcard.is-yours svg.sr-way'), cab = svg.querySelector('.sr-cab');
  const edge = (el) => { const r = el.getBoundingClientRect(), sw = parseFloat(el.closest('[stroke-width]').getAttribute('stroke-width')) * el.getScreenCTM().a / 2; return { l: r.left - sw, r: r.right + sw }; };
  const drone = Math.max(...[...svg.querySelectorAll('ellipse[rx="7"]')].filter((e) => !cab.contains(e)).map((e) => edge(e).r));
  const parts = [...cab.querySelectorAll('ellipse, rect')].map(edge), cabL = Math.min(...[...cab.querySelectorAll('ellipse')].map((e) => edge(e).l)), cabR = Math.max(...parts.map((e) => e.r));
  const roof = [...svg.querySelectorAll('path[fill="#c4553f"]')][0], houseL = Math.min(...[roof, ...roof.parentNode.querySelectorAll('rect')].map((e) => edge(e).l));
  return { pxPerUnit: +svg.getScreenCTM().a.toFixed(3), droneGap: +(cabL - drone).toFixed(1), houseGap: +(houseL - cabR).toFixed(1), opacity: +(+getComputedStyle(cab).opacity).toFixed(2) }; };
const VIEWS = [[1280, 720, true], [1366, 768, false]];
for (const [vw, vh, pics] of VIEWS) for (const [rec, stored, want] of RUNS) {
  const ctx = await b.newContext({ viewport: { width: vw, height: vh }, deviceScaleFactor: 1 }), p = await ctx.newPage(); p.setDefaultTimeout(240000);
  p.on('pageerror', (e) => { errors.push(`${rec}: ${e.message}`); console.log('ERR', e.message); });
  await p.addInitScript(`try { localStorage.removeItem('skyroutes.v1'); ${stored ? `localStorage.setItem('skyroutes.v1', ${JSON.stringify(JSON.stringify(stored))});` : ''} } catch (e) {}`);
  await p.goto(`${base}?fx=on&at=q3${stored ? '' : `&record=${rec}`}`, { timeout: 300000 }); await p.waitForFunction(() => window.ready && document.querySelector('.dq-q'), null, { timeout: 300000 }); await p.waitForTimeout(5000);
  console.log(rec, 'cards:', await p.evaluate(() => [...document.querySelectorAll('.sr-pcard')].map((c) => `${c.dataset.path}${c.classList.contains('is-yours') ? ' (your path, cab: ' + !!c.querySelector('.sr-cab') + ')' : ''}`).join(' | ')));
  await p.locator('.dq-ans').nth(0).click({ force: true });
  // the pulse of the row that differs, held still
  await p.waitForTimeout(450); await p.evaluate(() => document.getAnimations().forEach((a) => a.pause()));
  if (pics) await shot(p, `${rec}-0-pulse`); await p.evaluate(() => document.getAnimations().forEach((a) => a.play()));
  await p.waitForFunction(() => document.querySelector('.sr-pcard.is-yours .sr-cab.is-down, .sr-pcard.is-yours .sr-cab.is-on'), null, { timeout: 60000 });
  const cls = await p.evaluate(() => document.querySelector('.sr-pcard.is-yours .sr-cab').getAttribute('class')); console.log(rec, 'cab class:', cls, '| wanted:', want, cls.includes(`is-${want}`) ? 'OK' : 'WRONG');
  const dur = await p.evaluate(() => { const a = document.querySelector('.sr-pcard.is-yours .sr-cab').getAnimations()[0]; a.pause(); return a.effect.getComputedTiming().duration; });
  const card = p.locator('.sr-pcard.is-yours');
  // the gaps while the cab is fully seen, and every 50 ms whether any of it is still visible while it touches the house
  const gaps = await p.evaluate(({ src, d }) => { const G = eval(src), a = document.querySelector('.sr-pcard.is-yours .sr-cab').getAnimations()[0]; a.currentTime = 700; const seen = G(); let worst = null;
    for (let t = 0; t < d; t += 50) { a.currentTime = t; const g = G(); if (g.opacity > 0 && (worst === null || g.houseGap < worst.houseGap)) worst = { ms: t, ...g }; } return { seen, closestToHouseWhileVisible: worst }; }, { src: `(${GAPS})`, d: dur });
  console.log(`${vw}x${vh}`, rec, 'gaps:', JSON.stringify(gaps));
  if (!pics) { await ctx.close(); continue; }
  for (const [i, t] of [0, 400, 800, 1200, 1700, dur - 1].entries()) {
    const at = await p.evaluate((ms) => { const c = document.querySelector('.sr-pcard.is-yours .sr-cab'), a = c.getAnimations()[0]; a.currentTime = ms; const st = getComputedStyle(c), svg = c.closest('svg').getBoundingClientRect(), r = c.getBoundingClientRect();
      return { ms: Math.round(ms), opacity: (+st.opacity).toFixed(2), transform: st.transform, cabInSvg: [Math.round(r.left - svg.left), Math.round(r.top - svg.top), Math.round(r.right - svg.left), Math.round(r.bottom - svg.top)], svg: [Math.round(svg.width), Math.round(svg.height)] }; }, t);
    console.log(rec, 'moment', i + 1, JSON.stringify(at));
    await shot(p, `${rec}-${i + 1}-${Math.round(t)}ms`); const bb = await card.boundingBox();
    await shot(p, `${rec}-${i + 1}-${Math.round(t)}ms-card`, { clip: { x: bb.x - 4, y: bb.y - 4, width: bb.width + 8, height: Math.min(bb.height, 200) + 8 }, scale: 'device' }); }
  await ctx.close(); }
console.log('page errors:', errors.length ? errors : 'none');
await b.close(); srv.close();
