// Plays Weather Watch with real mouse moves, presses and drags at the places a child would use, and saves a picture of every step.
// Run it from this folder with the Mac's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs --test        a few test pictures
//   NODE_PATH=... node play.mjs                    the sample path to the end, with a second day (pictures/play/)
//   NODE_PATH=... node play.mjs --careless         a careless path (pictures/careless/)
//   NODE_PATH=... node play.mjs --sizes            the main steps at 1280x680 and 1024x768 (pictures/sizes/)
//   NODE_PATH=... node play.mjs --drag             slow, quick and edge-to-edge drags of the cloud and the windsock (pictures/drag/)
//   NODE_PATH=... node play.mjs --toys             rests on and clicks twenty things that are not buttons, and says which answered
//   NODE_PATH=... node play.mjs --sheet            makes the contact sheets from the pictures already saved
// It serves docs/redesign on port 8833 with its own small server, uses the pre-installed Playwright Chromium, prints every page error,
// the four counts and the record powercity.v1, and stops the server at the end. It never calls the level's functions: it reads where
// things are (window.pc) and acts with the mouse.
import { easier } from '../../game/easier.mjs';   // GAP=600 and PLAIN=1 help a slow machine
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const args = process.argv.slice(2), has = (a) => args.includes(a), PORT = +process.env.PORT || 8833;
const OUT_AT = (process.argv.find((a) => a.startsWith('--out=')) || `--out=${here}`).slice(6);   // --out=<folder> writes the pictures there and leaves the kept ones as they are
// the discoveries that this path has earned (game/PART-2-PLAN.md section 11)
const discoveries = async (p) => { const got = await p.evaluate(() => { try { return Object.keys(JSON.parse(localStorage.getItem('powercity.discovery.v1') || '{}').got || {}); } catch (e) { return []; } }); console.log('DISCOVERIES', got.length, got.join(', ') || 'none'); return got; };
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const URL = `http://localhost:${PORT}/concepts/power-city/levels/2-weather-watch/index.html`;
const browser = has('--sheet') ? null : await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
let errors = 0;
const open = async (W, H, query = '', keep = false) => { const p = await browser.newPage({ viewport: { width: W, height: H } }); await easier(p); p.setDefaultTimeout(120000);
  p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CONSOLE', m.text().slice(0, 300)); } });
  if (!keep) await p.addInitScript(() => { try { localStorage.removeItem('powercity.v1'); } catch (e) { /* none */ } });
  await p.addInitScript(() => { window.__snd = 0; const A = window.AudioContext || window.webkitAudioContext; if (!A) return; for (const f of ['createOscillator', 'createBufferSource']) { const o = A.prototype[f]; A.prototype[f] = function (...a) { window.__snd++; return o.apply(this, a); }; } });
  await p.goto(`${URL}?fx=on${query ? '&' + query : ''}`); await p.waitForFunction(() => window.pc && window.pc.ready); await p.waitForTimeout(1200); await insNext(p); return p; };
// the shared instruction pages (backlog plan section 9.2): the opening page, and the first sky-cards page, each wait for "Next"
const insNext = async (p) => { const l = p.locator('[data-instruct="next"], [data-instruct="last"]').first(); try { await l.waitFor({ state: 'visible', timeout: 120000 }); } catch (e) { return; } const b = await l.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 6 }); await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(500); };
// when all three things are found: the list stays for 20 seconds without a press, then "Next" and the first page of the sky cards
const toCards = async (p) => { await p.waitForFunction(() => document.querySelector('[data-instruct="next"]'), null, { timeout: 300000 }); const before = await p.evaluate(() => [window.pc.step, document.getElementById('say').innerText]);
  await p.waitForTimeout(20000); const after = await p.evaluate(() => [window.pc.step, document.getElementById('say').innerText]); console.log('  the list after 20 seconds without a press:', before[0] === after[0] && before[1] === after[1] ? 'unchanged' : 'CHANGED', after[0]);
  await insNext(p); await insNext(p); };
let shotN = 0;
const shot = async (p, dir, name) => { fs.mkdirSync(path.join(OUT_AT, dir), { recursive: true }); const f = path.join(OUT_AT, dir, `${String(++shotN).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86 });
  const st = await p.evaluate(() => ({ step: window.pc.step, total: window.pc.total, sky: window.pc.sky(), say: document.getElementById('say').innerText.replace(/\s+/g, ' ').slice(0, 100) })); console.log(path.relative(here, f), Math.round(fs.statSync(f).size / 1024) + ' KB', st.step, 'jars', st.total, JSON.stringify(st.sky), '|', st.say); };
// whether anything in the band or over the picture is cut, outside the window, or smaller than 14 pixels
const fitCheck = (p, label) => p.evaluate(() => { const vw = innerWidth, vh = innerHeight, bad = [];
  for (const el of document.querySelectorAll('.band *, .top *, #ov > *')) { if (!el.getClientRects().length || getComputedStyle(el).display === 'none') continue; const r = el.getBoundingClientRect();
    if (r.width && (r.right > vw + 0.5 || r.bottom > vh + 0.5 || r.left < -0.5)) bad.push(`${el.className.baseVal ?? el.className ?? el.tagName} outside the window`);
    const card = el.closest('.scard'); if (card && el !== card) { const c = card.getBoundingClientRect(); if (r.width && (r.right > c.right + 3 || r.left < c.left - 3)) bad.push(`${el.className || el.tagName} sticks out of its card`); }
    if (el.matches('p, span, b, button, .mname, .wname') && el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflow !== 'visible') bad.push(`${el.className || el.tagName} cut`); }
  const band = document.querySelector('.band'), bandOver = band.scrollHeight > band.clientHeight + 2, tray = document.getElementById('tray'), trayOver = tray.scrollWidth > tray.clientWidth + 2 || tray.scrollHeight > tray.clientHeight + 2;
  const small = [...document.querySelectorAll('.band *, .top *, #ov *')].filter((el) => el.getClientRects().length && [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()) && parseFloat(getComputedStyle(el).fontSize) < 14).map((el) => el.className || el.tagName);
  // the names of the windsock's stops must not lie over each other, over the cloud's ring or over the day and night plate
  const boxes = [...document.querySelectorAll('.wname, #ov .ring, #ov .dn')].filter((el) => !el.classList.contains('off') || el.classList.contains('ring')).map((el) => ({ n: el.textContent || el.className, r: el.getBoundingClientRect() }));
  const overlaps = []; for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) { const a = boxes[i].r, b = boxes[j].r; if (a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 2 && b.top < a.bottom - 2) overlaps.push(`${boxes[i].n} / ${boxes[j].n}`); }
  const racks = [...document.querySelectorAll('.rack .j')].map((el) => el.getBoundingClientRect()); const smallJar = racks.some((r) => r.width < 26 || r.height < 22);
  return { bad: [...new Set(bad)], small: [...new Set(small)], bandOver, trayOver, overlaps, smallJar, view: document.getElementById('view').clientHeight }; }).then((r) => { if (r.bad.length || r.small.length || r.bandOver || r.trayOver || r.overlaps.length || r.smallJar) console.log('  FIT', label, JSON.stringify(r)); else console.log('  fit ok', label, 'picture height', r.view); return r; });
const box = async (p, sel) => { const b = await p.locator(sel).first().boundingBox(); return b ? [b.x + b.width / 2, b.y + b.height / 2] : null; };
const clickAt = async (p, xy) => { await p.mouse.move(xy[0], xy[1], { steps: 6 }); await p.waitForTimeout(80); await p.mouse.down(); await p.waitForTimeout(70); await p.mouse.up(); };
const press = async (p, words) => { const b = await box(p, `button:text-is("${words}")`); if (!b) { console.log('  NO BUTTON', words); return false; } await clickAt(p, b); return true; };
const dragTo = async (p, from, to, steps = 30, pause = 16) => { await p.mouse.move(from[0], from[1], { steps: 4 }); await p.mouse.down(); for (let k = 1; k <= steps; k++) { await p.mouse.move(from[0] + (to[0] - from[0]) * k / steps, from[1] + (to[1] - from[1]) * k / steps); await p.waitForTimeout(pause); } await p.waitForTimeout(120); await p.mouse.up(); await p.waitForTimeout(400); };
const pcv = (p, expr) => p.evaluate(expr);
const cloudTo = async (p, name, steps = 30) => { const a = await pcv(p, () => window.pc.cloudRing()), b = await p.evaluate((n) => window.pc.cloudRingFor(n), name); await dragTo(p, a, b, steps); };
const windTo = async (p, i, steps = 24) => { const a = await pcv(p, () => window.pc.windRing()), b = await p.evaluate((k) => window.pc.stop(k), i); await dragTo(p, a, b, steps); };
const dayNight = async (p) => { await clickAt(p, await pcv(p, () => window.pc.dayNight())); await p.waitForTimeout(1400); };
const rackJar = (p, card, n) => box(p, n === 0 ? `.rack[data-card="${card}"] .base` : `.rack[data-card="${card}"] .j[data-n="${n}"]`);
const waitStep = (p, st, ms = 300000) => p.waitForFunction((s) => window.pc.step === s, st, { timeout: ms });
const counts = async (p) => { const c = await p.evaluate(() => ({ ...window.pc.counts, decisions_log: window.pc.log, record: window.pc.record() })); console.log('COUNTS: presses that only move the story on', c.moveOn, '| real decisions', c.decisions, '| longest wait', c.longestWait, 's | first action', c.firstAction, 's'); console.log('DECISIONS', c.decisions_log.join('; ')); console.log('RECORD', c.record); return c; };

async function test(dir) {
  const p = await open(1280, 720); console.log('CLOUD PLACES', JSON.stringify(await pcv(p, () => window.pc.cloudAt)));
  console.log('WHERE kit', JSON.stringify(await pcv(p, () => window.pc.where('kit'))), 'amara', JSON.stringify(await pcv(p, () => window.pc.where('amara'))), 'forecaster', JSON.stringify(await pcv(p, () => window.pc.where('forecaster'))), 'rack 0 and 9', JSON.stringify(await pcv(p, () => [window.pc.rackJar(0), window.pc.rackJar(9)])));
  console.log('PANELS corners', JSON.stringify(await pcv(p, () => [0, 15, 48, 63].map((i) => window.pc.panel(i).map(Math.round)))));
  await shot(p, dir, 'start'); await fitCheck(p, 'start');
  await cloudTo(p, 'over'); await p.waitForTimeout(600); console.log('SHADE', JSON.stringify(await pcv(p, () => window.pc.shade()))); await shot(p, dir, 'cloud-over');
  await windTo(p, 3); await p.waitForTimeout(2500); await shot(p, dir, 'storm-by-day');
  await dayNight(p); await shot(p, dir, 'night-storm');
  await p.close();
  const q = await open(1280, 720, 'at=cards'); await q.waitForTimeout(2500); await shot(q, dir, 'cards'); await fitCheck(q, 'cards'); await q.close();
  const r = await open(1024, 768, 'at=result&speed=3'); await r.waitForFunction(() => window.pc.step === 'keep', null, { timeout: 300000 }); await r.waitForTimeout(1200); await shot(r, dir, 'result-1024'); await fitCheck(r, 'result 1024'); await r.close(); }

// sets the four racks of the cards by clicking jars (n 0 clicks "No jars")
async function setRacks(p, ns, dir, name) { for (let i = 0; i < 4; i++) { await clickAt(p, await rackJar(p, i, ns[i])); await p.waitForTimeout(250); } if (dir) await shot(p, dir, name); }
const sayIs = (p, words, ms = 30000) => p.waitForFunction((w) => document.getElementById('say').innerText.includes(w), words, { timeout: ms });

async function samplePath(dir) {
  const p = await open(1280, 720); await shot(p, dir, 'start-breeze-and-sun-8-jars'); await fitCheck(p, 'start');
  // the first move: the cloud right over the terraces
  await cloudTo(p, 'over', 40); await p.waitForTimeout(700); await shot(p, dir, 'cloud-over-the-terraces');
  await sayIs(p, 'Find a sky that fills all ten jars.'); await shot(p, dir, 'the-list-of-three-things');
  await cloudTo(p, 'clear', 30); await windTo(p, 2); await p.waitForTimeout(900); await shot(p, dir, 'ten-jars-clear-sun-strong-wind');
  await dayNight(p); await shot(p, dir, 'night-four-jars');
  // the wind to no wind by two clicks: the ring, then the stop
  await clickAt(p, await pcv(p, () => window.pc.windRing())); await p.waitForTimeout(400); await shot(p, dir, 'two-clicks-ring-armed');
  await clickAt(p, await pcv(p, () => window.pc.stop(0))); await p.waitForTimeout(900); await shot(p, dir, 'no-jars-night-no-wind');
  await dayNight(p); await windTo(p, 3, 30); await p.waitForTimeout(2600); await shot(p, dir, 'storm-by-day-turbines-stop-all-ticked');
  await toCards(p); await waitStep(p, 'cards', 300000); await p.waitForTimeout(2600); await shot(p, dir, 'four-sky-cards'); await fitCheck(p, 'cards');
  await p.mouse.move(...(await box(p, '.scard[data-part="Afternoon"] .sc-head'))); await p.waitForTimeout(600); await shot(p, dir, 'afternoon-not-sure-hint');
  // the afternoon's card is "not sure": the child tries its other sky, thick cloud, sees fewer jars, and counts on less than the best guess
  await windTo(p, 1); await cloudTo(p, 'over'); await p.waitForTimeout(800); await shot(p, dir, 'trying-the-afternoon-sky');
  await setRacks(p, [8, 6, 3, 4], dir, 'four-racks-set'); await fitCheck(p, 'racks set');
  await p.waitForTimeout(700); await press(p, 'Let tomorrow come'); await p.waitForTimeout(1400); await shot(p, dir, 'tomorrow-morning');
  await p.waitForTimeout(5000); await shot(p, dir, 'tomorrow-afternoon-cloud-early'); await p.waitForTimeout(3000); await shot(p, dir, 'tomorrow-evening-storm');
  await p.waitForFunction(() => ['result', 'keep'].includes(window.pc.step), null, { timeout: 120000 });   // (a slow computer can pass the first step while a picture is saved)
  await p.waitForTimeout(700); await shot(p, dir, 'result-evidence-first');
  await waitStep(p, 'keep', 300000); await p.waitForTimeout(900); await shot(p, dir, 'result-sentences-and-florence'); await fitCheck(p, 'result');
  await press(p, 'Try another day'); await waitStep(p, 'cards'); await p.waitForTimeout(2600); await shot(p, dir, 'second-day-cards-earlier-kept');
  await setRacks(p, [7, 5, 8, 1]); await p.waitForTimeout(700); await press(p, 'Let tomorrow come'); await waitStep(p, 'keep', 300000); await p.waitForTimeout(900); await shot(p, dir, 'second-day-result'); await fitCheck(p, 'second result');
  await press(p, 'Keep this day'); await p.waitForTimeout(1500); await shot(p, dir, 'kept'); await fitCheck(p, 'end');
  await counts(p); await discoveries(p); await p.close(); }

async function carelessPath(dir) {
  const p = await open(1280, 720);
  // presses the plate of day and night twice at once, holds the cloud ring without moving, drops the windsock far from its rail
  const dn = await pcv(p, () => window.pc.dayNight()); await clickAt(p, dn); await p.waitForTimeout(60); await clickAt(p, dn); await p.waitForTimeout(1600); await shot(p, dir, 'day-night-twice');
  const cr = await pcv(p, () => window.pc.cloudRing()); await p.mouse.move(cr[0], cr[1], { steps: 3 }); await p.mouse.down(); await p.waitForTimeout(1500); await p.mouse.up(); await p.waitForTimeout(400); await shot(p, dir, 'held-cloud-ring-armed');
  await clickAt(p, [600, 30]); await p.waitForTimeout(700); await shot(p, dir, 'armed-cloud-clicked-at-the-top');
  const wr = await pcv(p, () => window.pc.windRing()); await dragTo(p, wr, [300, 380], 20); await p.waitForTimeout(700); await shot(p, dir, 'windsock-dropped-far-went-back');
  // a very fast drag of the cloud from edge to edge, and past the edges of the sky
  const c2 = await pcv(p, () => window.pc.cloudRing()); await dragTo(p, c2, [1270, 700], 4, 5); await p.waitForTimeout(600); await shot(p, dir, 'cloud-flung-to-the-bottom-right-stays-in-the-sky');
  const c3 = await pcv(p, () => window.pc.cloudRing()); await dragTo(p, c3, [2, 2], 4, 5); await p.waitForTimeout(600); await shot(p, dir, 'cloud-flung-to-the-top-left');
  // the three things, done in a different order: the storm by day first
  await windTo(p, 3, 10); await p.waitForTimeout(2200); await shot(p, dir, 'storm-by-day-first');
  await windTo(p, 2, 10); await cloudTo(p, 'clear', 10); await p.waitForTimeout(3000);
  await windTo(p, 0, 10); await dayNight(p); await p.waitForTimeout(3600); await shot(p, dir, 'all-three-found');
  await toCards(p); await waitStep(p, 'cards', 300000); await p.waitForTimeout(2400);
  // clicks between two jars, the base twice, and changes a rack three times
  const a = await rackJar(p, 0, 3), b = await rackJar(p, 0, 4); await clickAt(p, [(a[0] + b[0]) / 2, a[1]]); await p.waitForTimeout(250);
  await clickAt(p, await rackJar(p, 1, 0)); await clickAt(p, await rackJar(p, 1, 0)); await clickAt(p, await rackJar(p, 1, 10)); await clickAt(p, await rackJar(p, 1, 2));
  await clickAt(p, await rackJar(p, 2, 6)); await shot(p, dir, 'three-racks-set-no-button-yet');
  await clickAt(p, await rackJar(p, 3, 9)); await p.waitForTimeout(200); await shot(p, dir, 'fourth-rack-set-button-comes-later');
  await p.waitForTimeout(700); const go = await box(p, 'button:text-is("Let tomorrow come")'); await clickAt(p, go); await p.waitForTimeout(40); await clickAt(p, go); await p.waitForTimeout(1600);
  // tries to drag the cloud while tomorrow is coming: the ring has lost its yellow
  const c4 = await pcv(p, () => window.pc.cloudRing()); await dragTo(p, c4, [c4[0] + 200, c4[1] + 60], 8); await shot(p, dir, 'handles-off-while-tomorrow-comes');
  await waitStep(p, 'keep', 300000); await p.waitForTimeout(700); const tb = await box(p, 'button:text-is("Try another day")'); await clickAt(p, tb); await p.waitForTimeout(60); await clickAt(p, tb); await p.waitForTimeout(2600); await shot(p, dir, 'try-another-day-pressed-twice');
  await setRacks(p, [0, 0, 0, 0]); await p.waitForTimeout(800); await press(p, 'Let tomorrow come'); await waitStep(p, 'keep', 300000); await p.waitForTimeout(800); await shot(p, dir, 'second-day-all-zero');
  await press(p, 'Try another day'); await waitStep(p, 'cards'); await p.waitForTimeout(2400); await shot(p, dir, 'third-day-is-the-first-again');
  await setRacks(p, [10, 10, 10, 10]); await p.waitForTimeout(700); const t0 = Date.now(); await press(p, 'Let tomorrow come'); await waitStep(p, 'result', 300000); console.log('  the third day passed in', ((Date.now() - t0) / 1000).toFixed(1), 's (double speed)');
  await waitStep(p, 'keep', 300000); await p.waitForTimeout(800); await shot(p, dir, 'third-day-result-two-earlier-days');
  const kb = await box(p, 'button:text-is("Keep this day")'); await clickAt(p, kb); await p.waitForTimeout(60); await clickAt(p, kb); await p.waitForTimeout(1400); await shot(p, dir, 'kept-pressed-twice');
  await counts(p); await discoveries(p); await p.close(); }

async function sizes(dir) {
  for (const [W, H] of [[1280, 680], [1024, 768]]) { const tag = `${W}x${H}`;
    const p = await open(W, H); await shot(p, dir, `${tag}-start`); await fitCheck(p, `${tag} start`);
    await windTo(p, 3); await cloudTo(p, 'over'); await p.waitForTimeout(1600); await shot(p, dir, `${tag}-storm-cloud-over`); await fitCheck(p, `${tag} storm`); await p.close();
    const q = await open(W, H, 'at=cards'); await q.waitForTimeout(2600); await setRacks(q, [8, 6, 5, 4]); await q.waitForTimeout(800); await shot(q, dir, `${tag}-cards-set`); await fitCheck(q, `${tag} cards`);
    await press(q, 'Let tomorrow come'); await waitStep(q, 'keep', 300000); await q.waitForTimeout(900); await shot(q, dir, `${tag}-result`); await fitCheck(q, `${tag} result`);
    await press(q, 'Try another day'); await waitStep(q, 'cards'); await q.waitForTimeout(2400); await shot(q, dir, `${tag}-second-day-cards`); await fitCheck(q, `${tag} second cards`); await q.close(); } }

async function drags(dir) {
  const p = await open(1280, 720);
  // the cloud dragged slowly in a line across the terraces, with the state at each step, to see that it does not chatter at the edges
  const start = await pcv(p, () => window.pc.cloudRing()), over = await p.evaluate(() => window.pc.cloudRingFor('over'));
  await p.mouse.move(start[0], start[1], { steps: 3 }); await p.mouse.down(); const seen = []; const from = [over[0] - 420, over[1]], to = [over[0] + 360, over[1]];
  for (let k = 0; k <= 60; k++) { await p.mouse.move(from[0] + (to[0] - from[0]) * k / 60, from[1] + Math.sin(k * 0.9) * 3); await p.waitForTimeout(40); const s = await pcv(p, () => window.pc.sky()); seen.push(s.cloud); if (k === 22 || k === 34) await shot(p, dir, `slow-cloud-step-${k}`); }
  await p.mouse.up(); let flips = 0; for (let i = 1; i < seen.length; i++) if (seen[i] !== seen[i - 1]) flips++; console.log('  cloud states along a slow line', seen.join(''), 'changes', flips);
  // up and down at the edge of the half state, to see the slack
  const half = await p.evaluate(() => window.pc.cloudRingFor('half')); const cr = await pcv(p, () => window.pc.cloudRing()); await p.mouse.move(cr[0], cr[1]); await p.mouse.down(); const seen2 = [];
  for (let k = 0; k <= 40; k++) { await p.mouse.move(half[0] + Math.sin(k * 0.8) * 6, half[1]); await p.waitForTimeout(30); seen2.push((await pcv(p, () => window.pc.sky())).cloud); } await p.mouse.up(); console.log('  cloud states while wobbling at one place', seen2.join(''));
  // the windsock slowly from no wind to a storm and back, and quickly
  await windTo(p, 0, 40); await shot(p, dir, 'wind-0'); for (const i of [1, 2, 3]) { await windTo(p, i, 40); await p.waitForTimeout(1500); await shot(p, dir, `wind-${i}`); }
  await windTo(p, 0, 3); await p.waitForTimeout(300); console.log('  quick drag to no wind gives', JSON.stringify(await pcv(p, () => window.pc.sky())));
  // the corners of the sky
  for (const [n, xy] of [['top-left', [0, 0]], ['top-right', [1280, 0]], ['bottom-left', [0, 440]], ['bottom-right', [1280, 440]]]) { const c = await pcv(p, () => window.pc.cloudRing()); await dragTo(p, c, xy, 12); await shot(p, dir, `cloud-${n}`); await fitCheck(p, `cloud ${n}`); }
  await p.close(); }

async function toys() {
  const p = await open(1280, 720);
  const things = [['Kit', () => window.pc.where('kit')], ['Volt', () => window.pc.where('volt')], ['Amara', () => window.pc.where('amara')], ['the Forecaster', () => window.pc.where('forecaster')],
    ['a jar of the rack', () => window.pc.rackJar(2)], ['the last jar', () => window.pc.rackJar(9)], ['the cloud', () => window.pc.where('cloud')], ['a front panel', () => window.pc.panel(52)], ['a far panel', () => window.pc.panel(8)],
    ['the windsock pole', () => window.pc.pole()], ['the grass by Kit\'s feet', () => [100, 505]], ['the deck', () => [820, 485]], ['a turbine', () => window.pc.turbine(2)], ['Kit\'s hut', () => window.pc.hut()],
    ['a light line bead', () => window.pc.lineMid()], ['a house at the right', () => [1160, 340]], ['the sky', () => [820, 40]]];
  const report = [];
  for (const [n, f] of things) { const xy = await p.evaluate(f); if (!xy) { report.push(`${n}: not found`); continue; } const a = await pcv(p, () => window.__snd); await p.mouse.move(xy[0], xy[1], { steps: 4 }); await p.waitForTimeout(250); await clickAt(p, xy); await p.waitForTimeout(500); const b = await pcv(p, () => window.__snd); report.push(`${n} at ${xy.map(Math.round)}: ${b > a ? 'answered with a sound' : 'NO SOUND'}`); }
  for (const [n, sel] of [['Florence', '#flo'], ['the counter', '.count'], ['Florence\'s words', '#say'], ['the name "A storm"', '.wname:text-is("A storm")']]) { const xy = await box(p, sel); const a = await pcv(p, () => window.__snd); await clickAt(p, xy); await p.waitForTimeout(400); const b = await pcv(p, () => window.__snd); report.push(`${n}: ${b > a ? 'answered with a sound' : 'NO SOUND'}`); }
  console.log('TOYS\n  ' + report.join('\n  ')); await shot(p, 'pictures/drag', 'after-toys'); await p.close(); }

async function sheet(dir, cols = 3) { const files = fs.readdirSync(path.join(OUT_AT, dir)).filter((f) => f.endsWith('.jpg') && f !== 'sheet.jpg').sort(); if (!files.length) return;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1800, height: 1000 } });
  const html = `<body style="margin:0;background:#222;display:grid;grid-template-columns:repeat(${cols},1fr);gap:6px;padding:6px;font:13px sans-serif;color:#eee">${files.map((f) => `<figure style="margin:0"><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(OUT_AT, dir, f)).toString('base64')}" style="width:100%;display:block"><figcaption>${f}</figcaption></figure>`).join('')}</body>`;
  await p.setContent(html); await p.waitForTimeout(300); const h = await p.evaluate(() => document.body.scrollHeight); await p.setViewportSize({ width: 1800, height: h }); await p.screenshot({ path: path.join(OUT_AT, dir, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); await b.close(); console.log('sheet', dir, files.length, 'pictures'); }

try {
  const fresh = (d) => fs.rmSync(path.join(OUT_AT, d), { recursive: true, force: true });
  if (has('--test')) { fresh('pictures/test'); await test('pictures/test'); }
  else if (has('--careless')) { fresh('pictures/careless'); await carelessPath('pictures/careless'); }
  else if (has('--sizes')) { fresh('pictures/sizes'); await sizes('pictures/sizes'); }
  else if (has('--drag')) { fresh('pictures/drag'); await drags('pictures/drag'); }
  else if (has('--toys')) { await toys(); }
  else if (!has('--sheet')) { fresh('pictures/play'); await samplePath('pictures/play'); }
  if (has('--sheet')) { for (const d of ['pictures/play', 'pictures/careless', 'pictures/sizes', 'pictures/drag', 'pictures/test']) if (fs.existsSync(path.join(OUT_AT, d))) await sheet(d); }
} finally { if (browser) await browser.close(); srv.close(); console.log('page errors', errors); }
