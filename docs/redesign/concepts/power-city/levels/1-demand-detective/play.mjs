// Plays Demand Detective with real mouse moves, presses and drags at the places a child would use, and saves a picture of every step.
// Run it from this folder with the Mac's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs --test        two test pictures (start, and after dragging to 19:00)
//   NODE_PATH=... node play.mjs                    the sample path to the end, then a second try (pictures/play/)
//   NODE_PATH=... node play.mjs --careless         a careless path (pictures/careless/)
//   NODE_PATH=... node play.mjs --sizes            the main steps at 1280x680 and 1024x768 (pictures/sizes/)
//   NODE_PATH=... node play.mjs --drag             slow, quick and edge-to-edge drags of the bead, timing every frame (pictures/drag/)
//   NODE_PATH=... node play.mjs --sheet            makes the contact sheets from the pictures already saved
// It serves docs/redesign on port 8832 with its own small server, uses the pre-installed Playwright Chromium, prints every page error,
// the four counts and the record powercity.v1, and stops the server at the end. It never calls the level's functions: it reads where
// things are (window.pc) and acts with the mouse.
import { easier } from '../../game/easier.mjs';   // GAP=600 and PLAIN=1 help a slow machine
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const args = process.argv.slice(2), has = (a) => args.includes(a), PORT = +process.env.PORT || 8832;
const OUT_AT = (process.argv.find((a) => a.startsWith('--out=')) || `--out=${here}`).slice(6);   // --out=<folder> writes the pictures there and leaves the kept ones as they are
// the discoveries that this path has earned (game/PART-2-PLAN.md section 11)
const discoveries = async (p) => { const got = await p.evaluate(() => { try { return Object.keys(JSON.parse(localStorage.getItem('powercity.discovery.v1') || '{}').got || {}); } catch (e) { return []; } }); console.log('DISCOVERIES', got.length, got.join(', ') || 'none'); return got; };
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const URL = `http://localhost:${PORT}/concepts/power-city/levels/1-demand-detective/index.html`;
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
let errors = 0;
const open = async (W, H, query = '', keep = false) => { const p = await browser.newPage({ viewport: { width: W, height: H } }); await easier(p); p.setDefaultTimeout(120000);
  p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CONSOLE', m.text().slice(0, 300)); } });
  if (!keep) await p.addInitScript(() => { try { localStorage.removeItem('powercity.v1'); } catch (e) { /* none */ } });
  // counts every sound the page starts, so that the toy check can tell whether a rest or a click made a sound
  await p.addInitScript(() => { window.__snd = 0; const A = window.AudioContext || window.webkitAudioContext; if (!A) return; for (const f of ['createOscillator', 'createBufferSource']) { const o = A.prototype[f]; A.prototype[f] = function (...a) { window.__snd++; return o.apply(this, a); }; } });
  await p.goto(`${URL}?fx=on${query ? '&' + query : ''}`); await p.waitForFunction(() => window.pc && window.pc.ready); await p.waitForTimeout(1200); await insAll(p); return p; };
let shotN = 0;
const shot = async (p, dir, name) => { fs.mkdirSync(path.join(OUT_AT, dir), { recursive: true }); const f = path.join(OUT_AT, dir, `${String(++shotN).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86 });
  const st = await p.evaluate(() => ({ step: window.pc.step, hour: window.pc.hour.toFixed(2), say: document.getElementById('say').innerText.replace(/\s+/g, ' ').slice(0, 90) })); console.log(path.relative(here, f), Math.round(fs.statSync(f).size / 1024) + ' KB', st.step, st.hour, '|', st.say); };
// whether anything in the band or over the picture is cut, outside the window, or smaller than 14 pixels
const fitCheck = (p, label) => p.evaluate(() => { const vw = innerWidth, vh = innerHeight, bad = [];
  for (const el of document.querySelectorAll('.band *, .top *, #ov > *, #rail, #first *')) { if (!el.getClientRects().length || getComputedStyle(el).display === 'none') continue; const r = el.getBoundingClientRect();
    if (r.width && (r.right > vw + 0.5 || r.bottom > vh + 0.5 || r.left < -0.5)) bad.push(`${el.className || el.tagName} outside the window`);
    if (el.matches('p, span, b, button, .slot') && el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflow !== 'visible') bad.push(`${el.className || el.tagName} cut`); }
  const band = document.querySelector('.band'), bandOver = band.scrollHeight > band.clientHeight + 2;
  const small = [...document.querySelectorAll('.band *, .top *, #ov *, #first *')].filter((el) => el.getClientRects().length && [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()) && parseFloat(getComputedStyle(el).fontSize) < 14).map((el) => el.className || el.tagName);
  return { bad: [...new Set(bad)], small: [...new Set(small)], bandOver, view: document.getElementById('view').clientHeight }; }).then((r) => { if (r.bad.length || r.small.length || r.bandOver) console.log('  FIT', label, JSON.stringify(r)); else console.log('  fit ok', label, 'picture height', r.view); return r; });
const box = async (p, sel) => { const b = await p.locator(sel).first().boundingBox(); return b ? [b.x + b.width / 2, b.y + b.height / 2] : null; };
// drags the bead from where it is to an hour, in steps, as a hand would
async function dragBead(p, toHour, steps = 40, holdShots = []) { const b = await box(p, '#bead'), rr = await p.locator('#rail').boundingBox(); const tx = rr.x + rr.width * toHour / 24;
  await p.mouse.move(b[0], b[1], { steps: 4 }); await p.mouse.down();
  for (let k = 1; k <= steps; k++) { const x = b[0] + (tx - b[0]) * k / steps; await p.mouse.move(x, b[1] + Math.sin(k) * 2); await p.waitForTimeout(16);
    for (const hs of holdShots) if (!hs.done) { const h = await p.evaluate(() => window.pc.hour); if ((tx > b[0] && h >= hs.h) || (tx < b[0] && h <= hs.h)) { hs.done = true; await p.waitForTimeout(500); await shot(p, hs.dir, hs.name); } } }
  await p.mouse.up(); await p.waitForTimeout(300); }
const clickAt = async (p, xy) => { await p.mouse.move(xy[0], xy[1], { steps: 6 }); await p.waitForTimeout(80); await p.mouse.down(); await p.waitForTimeout(70); await p.mouse.up(); };
const press = async (p, words) => { const b = await box(p, `button:text-is("${words}")`); if (!b) { console.log('  NO BUTTON', words); return false; } await clickAt(p, b); return true; };
const lantern = (p, i) => p.evaluate((k) => window.pc.lantern(k), i);
const place = (p, name) => box(p, `.pring[aria-label="${name}"]`);
// the shared instruction pages (backlog plan section 9): the script presses "Next", the last page's button, a held sentence's button and the level's own
// "Next" with the real mouse; a step counts as reached only when no run of pages is showing
const INS = '[data-instruct="next"], [data-instruct="last"], [data-instruct="hold"], #tray button.sun:text-is("Next")';
async function insAll(p) { for (let k = 0; k < 10; k++) { const l = p.locator(INS).first(); if (!(await l.count()) || !(await l.isVisible().catch(() => false))) return; const b = await l.boundingBox(); if (!b) return; await clickAt(p, [b.x + b.width / 2, b.y + b.height / 2]); await p.waitForTimeout(500); } }
const waitStep = async (p, st, ms = 300000) => { const end = Date.now() + ms; for (;;) { if (await p.evaluate((s) => window.pc.step === s && !document.body.dataset.instruct, st)) return; if (Date.now() > end) throw new Error(`step ${st} not reached`); await insAll(p); await p.waitForTimeout(300); } };
async function dragCard(p, key, toTray = true) { const c = await box(p, `.day[data-day="${key}"]`), t = await box(p, '.trayplate'); const to = toTray ? t : [t[0] + 330, t[1] - 120];
  await p.mouse.move(c[0], c[1], { steps: 4 }); await p.mouse.down(); for (let k = 1; k <= 24; k++) { await p.mouse.move(c[0] + (to[0] - c[0]) * k / 24, c[1] + (to[1] - c[1]) * k / 24); await p.waitForTimeout(16); } await p.waitForTimeout(150); await p.mouse.up(); await p.waitForTimeout(500); }
const counts = async (p) => { const c = await p.evaluate(() => ({ ...window.pc.counts, decisions_log: window.pc.log, record: window.pc.record() })); console.log('COUNTS: presses that only move the story on', c.moveOn, '| real decisions', c.decisions, '| longest wait', c.longestWait, 's | first action', c.firstAction, 's'); console.log('DECISIONS', c.decisions_log.join('; ')); console.log('RECORD', c.record); return c; };

async function samplePath(dir) {
  const p = await open(1280, 720); await shot(p, dir, 'start-6am'); await fitCheck(p, 'start');
  await dragBead(p, 23.9, process.env.GAP ? 60 : 220, [{ h: 7.1, dir, name: 'drag-7am-trams-and-queue' }, { h: 8.15, dir, name: 'drag-8am-children-arrive' }, { h: 12.05, dir, name: 'drag-noon-bakery-queue' }, { h: 15.05, dir, name: 'drag-3pm-school-out' }, { h: 19.2, dir, name: 'drag-7pm-evening' }]);
  await p.waitForTimeout(600); await shot(p, dir, 'drag-midnight-lit-18');
  await dragBead(p, 0.5, 60); await p.waitForTimeout(400); await shot(p, dir, 'drag-back-to-start');
  await waitStep(p, 'flags'); await p.waitForTimeout(700); await shot(p, dir, 'three-busy-times'); await fitCheck(p, 'flags');
  await clickAt(p, await lantern(p, 3)); await p.waitForTimeout(700); await shot(p, dir, 'a-low-lantern-swings');
  await clickAt(p, await lantern(p, 7)); await waitStep(p, 'ask'); await p.waitForTimeout(1200); await shot(p, dir, 'flag-7-which-place'); await fitCheck(p, 'ask');
  await clickAt(p, await place(p, 'The school')); await p.waitForTimeout(800); await shot(p, dir, 'school-at-7-is-dark');
  await clickAt(p, await place(p, 'The homes')); await p.waitForTimeout(900); await shot(p, dir, 'homes-at-7-yes');
  await clickAt(p, await lantern(p, 16)); await waitStep(p, 'ask'); await p.waitForTimeout(1200); await clickAt(p, await place(p, 'The tram stop')); await p.waitForTimeout(900); await shot(p, dir, 'trams-at-16-yes');
  await clickAt(p, await lantern(p, 19)); await waitStep(p, 'ask'); await p.waitForTimeout(1200); await clickAt(p, await place(p, 'The bakery')); await p.waitForTimeout(700); await clickAt(p, await place(p, 'The homes')); await p.waitForTimeout(900); await shot(p, dir, 'homes-at-19-yes');
  await waitStep(p, 'cards'); await p.waitForTimeout(1800); await shot(p, dir, 'days-for-the-forecaster'); await fitCheck(p, 'cards');
  await dragCard(p, 'thursday'); await shot(p, dir, 'thursday-on-the-tray');
  await clickAt(p, await box(p, '.day[data-day="sunday"]')); await p.waitForTimeout(300); await clickAt(p, await box(p, '.trayplate')); await p.waitForTimeout(400);
  await waitStep(p, 'guess'); await p.waitForTimeout(2600); await shot(p, dir, 'the-pale-guess'); await fitCheck(p, 'guess');
  await press(p, 'Test the guess on a real Friday'); await p.waitForTimeout(4200); await shot(p, dir, 'the-test-half-way');
  await waitStep(p, 'result'); await p.waitForTimeout(900); await shot(p, dir, 'the-result-arrives');
  await waitStep(p, 'keep'); await p.waitForTimeout(800); await shot(p, dir, 'keep-or-change'); await fitCheck(p, 'keep');
  await press(p, 'Try other days'); await waitStep(p, 'cards'); await p.waitForTimeout(900); await shot(p, dir, 'second-try-earlier-pair-kept');
  await dragCard(p, 'monday'); await dragCard(p, 'thursday'); await waitStep(p, 'guess'); await p.waitForTimeout(2600); await shot(p, dir, 'second-guess');
  await press(p, 'Test the guess on a real Friday'); await waitStep(p, 'keep', 300000); await p.waitForTimeout(800); await shot(p, dir, 'second-result-all-close');
  await press(p, 'Keep these days'); await p.waitForTimeout(1400); await shot(p, dir, 'kept'); await fitCheck(p, 'end');
  await counts(p); await discoveries(p); await p.close(); }

async function carelessPath(dir) {
  const p = await open(1280, 720);
  const b = await box(p, '#bead'); await p.mouse.move(b[0], b[1]); await p.mouse.down(); await p.waitForTimeout(1500); await p.mouse.up();
  await clickAt(p, await lantern(p, 19)); await p.waitForTimeout(400); await shot(p, dir, 'lantern-clicked-too-early-only-swings');
  const rr = await p.locator('#rail').boundingBox(); await clickAt(p, [rr.x + rr.width * 0.95, rr.y + rr.height / 2]); await p.waitForTimeout(900); await shot(p, dir, 'rail-clicked-far-right');
  await dragBead(p, 0, 6); await dragBead(p, 23.99, 5); await p.waitForTimeout(500); await shot(p, dir, 'fast-drags-to-both-edges');
  await waitStep(p, 'flags'); await p.waitForTimeout(600);
  await clickAt(p, await lantern(p, 12)); await clickAt(p, await lantern(p, 12)); await p.waitForTimeout(500);
  await clickAt(p, await lantern(p, 8)); await waitStep(p, 'ask'); await p.waitForTimeout(900);
  await clickAt(p, await lantern(p, 20)); await p.waitForTimeout(300); await shot(p, dir, 'lantern-clicked-during-question');
  await clickAt(p, await place(p, 'The bakery')); await clickAt(p, await place(p, 'The school')); await p.waitForTimeout(500); await shot(p, dir, 'two-wrong-places-both-lanterns-shown');
  await clickAt(p, await place(p, 'The tram stop')); await p.waitForTimeout(700);
  await clickAt(p, await lantern(p, 7)); await p.waitForTimeout(700); await shot(p, dir, 'second-morning-flag-moves-the-first');
  await clickAt(p, await lantern(p, 17)); await waitStep(p, 'ask'); await p.waitForTimeout(900); await clickAt(p, await place(p, 'The school')); await p.waitForTimeout(500);
  await clickAt(p, await lantern(p, 18)); await waitStep(p, 'ask'); await p.waitForTimeout(900); await clickAt(p, await place(p, 'The homes'));
  await waitStep(p, 'cards'); await p.waitForTimeout(1800);
  await clickAt(p, await box(p, '.trayplate')); await p.waitForTimeout(400); await shot(p, dir, 'tray-clicked-with-no-card');
  await dragCard(p, 'parade', false); await p.waitForTimeout(300); await shot(p, dir, 'card-dropped-in-the-wrong-place-goes-back');
  await dragCard(p, 'parade'); await clickAt(p, await box(p, '.day[data-day="parade"]')); await p.waitForTimeout(300);
  await dragCard(p, 'sunday'); await waitStep(p, 'guess'); await p.waitForTimeout(2600);
  const tb = await box(p, 'button:text-is("Test the guess on a real Friday")'); await clickAt(p, tb); await p.waitForTimeout(60); await clickAt(p, tb);
  await waitStep(p, 'keep', 300000); await p.waitForTimeout(800); await shot(p, dir, 'sunday-and-parade-result');
  const kb = await box(p, 'button:text-is("Keep these days")'); await clickAt(p, kb); await p.waitForTimeout(100); await clickAt(p, kb); await p.waitForTimeout(300); await shot(p, dir, 'no-new-button-under-the-pointer');
  await p.waitForTimeout(1200); await shot(p, dir, 'kept-loose'); await counts(p); await p.close(); }

async function sizes(dir) { for (const [W, H] of [[1280, 680], [1024, 768]]) {
  let p = await open(W, H); await dragBead(p, 7.2, 30); await p.waitForTimeout(600); await shot(p, dir, `${W}x${H}-drag`); await fitCheck(p, `${W}x${H} drag`); await p.close();
  p = await open(W, H, 'at=flags'); await clickAt(p, await lantern(p, 19)); await waitStep(p, 'ask'); await p.waitForTimeout(1200); await clickAt(p, await place(p, 'The tram stop')); await p.waitForTimeout(600); await shot(p, dir, `${W}x${H}-ask`); await fitCheck(p, `${W}x${H} ask`); await p.close();
  p = await open(W, H, 'at=cards'); await p.waitForTimeout(1000); await shot(p, dir, `${W}x${H}-cards`); await fitCheck(p, `${W}x${H} cards`); await p.close();
  p = await open(W, H, 'at=result&pair=thursday,parade'); await p.waitForTimeout(2200); await shot(p, dir, `${W}x${H}-result`); await fitCheck(p, `${W}x${H} result`); await p.close(); } }

async function dragTest(dir) { const p = await open(1280, 720);
  await p.evaluate(() => { window.__gaps = []; let last = performance.now(); const f = (n) => { window.__gaps.push(n - last); last = n; requestAnimationFrame(f); }; requestAnimationFrame(f); });
  await dragBead(p, 23.9, 300); await dragBead(p, 0.2, 300); await dragBead(p, 23.99, 12); await dragBead(p, 0, 12);
  const g = await p.evaluate(() => { const a = window.__gaps.slice(5).sort((x, y) => x - y); return { n: a.length, median: a[Math.floor(a.length / 2)].toFixed(1), worst: a[a.length - 1].toFixed(1), over40: a.filter((x) => x > 40).length }; });
  console.log('DRAG frames', JSON.stringify(g)); await shot(p, dir, 'after-drags'); await p.close(); }

// rests the pointer on twenty things that are not buttons, then clicks each, and counts the sounds and any change of step that each one causes
async function toyCheck(dir) { const p = await open(1280, 720); await dragBead(p, 8.12, 50); await p.waitForTimeout(900);
  const W = (n, k) => p.evaluate(([a, b]) => window.pc.where(a, b), [n, k]);
  const T = [['Amara', () => W('amara')], ['the Forecaster', () => W('forecaster')], ['Jonas the baker', () => W('jonas')], ['Ms Rivera at the school gate', () => W('rivera')],
    ['a child going to school', () => W('crowd', 8)], ['the tram', () => W('tram')], ['lantern for 3:00', () => lantern(p, 3)], ['lantern for 20:00', () => lantern(p, 20)],
    ['the school wall', () => [560, 300]], ['the homes, upper floor', () => [760, 110]], ['the bakery window', () => [1010, 330]], ['a street lamp', () => [296, 300]],
    ['the street clock', () => [948, 258]], ['the road', () => [900, 440]], ['the hour sign 9:00', () => [515, 219]], ['the string of lights at the top', () => [300, 72]],
    ['the hedge at the right', () => [1230, 400]], ['Florence', () => box(p, '#flo')], ['the clock box in the band', () => box(p, '.clockbox')], ['Florence\'s words', () => box(p, '#say')]];
  const dead = []; let n = 0;
  for (const [name, at] of T) { const xy = await at(); if (!xy) { console.log(`TOY ${++n} ${name}: not in the picture at this hour`); dead.push(name + ' (not in the picture)'); continue; }
    const st0 = await p.evaluate(() => window.pc.step), s0 = await p.evaluate(() => window.__snd);
    await p.mouse.move(xy[0] - 30, xy[1] - 8, { steps: 3 }); await p.mouse.move(xy[0], xy[1], { steps: 6 }); await p.waitForTimeout(700); const s1 = await p.evaluate(() => window.__snd);
    const cur = await p.evaluate(([x, y]) => getComputedStyle(document.elementFromPoint(x, y)).cursor, xy);
    await p.mouse.down(); await p.waitForTimeout(60); await p.mouse.up(); await p.waitForTimeout(650); const s2 = await p.evaluate(() => window.__snd), st1 = await p.evaluate(() => window.pc.step);
    const ok = s2 - s1 > 0; if (!ok) dead.push(name);
    console.log(`TOY ${++n} ${name} at ${xy.map(Math.round).join(',')}: rest ${s1 - s0} sounds, click ${s2 - s1} sounds, cursor ${cur}${st1 !== st0 ? ', STEP CHANGED to ' + st1 : ''}${ok ? '' : '  <- NOTHING HEARD'}`);
    if (n === 4 || n === 12) await shot(p, dir, `toys-after-${n}`); }
  console.log('TOYS that made no sound when clicked:', dead.length ? dead.join('; ') : 'none'); await p.close(); }

async function sheet(dir, cols = 4) { const d = path.join(OUT_AT, dir); if (!fs.existsSync(d)) return; const files = fs.readdirSync(d).filter((f) => f.endsWith('.jpg') && f !== 'sheet.jpg').sort(); if (!files.length) return;
  const cells = files.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(d, f)).toString('base64')}"><figcaption>${f}</figcaption></figure>`).join('');
  const sp = await browser.newPage({ viewport: { width: cols * 490 + 20, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 14px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(${cols},480px);gap:10px;padding:10px}figure{margin:0}img{width:480px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(d, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); await sp.close(); console.log('sheet', dir, files.length, 'pictures'); }

try {
  if (has('--test')) { const p = await open(1280, 720); await shot(p, 'pictures/test', 'start'); await fitCheck(p, 'start'); await dragBead(p, 19.2, 80); await p.waitForTimeout(700); await shot(p, 'pictures/test', 'dragged-to-19'); await p.close(); }
  else if (has('--careless')) { await carelessPath('pictures/careless'); await sheet('pictures/careless'); }
  else if (has('--sizes')) { await sizes('pictures/sizes'); await sheet('pictures/sizes'); }
  else if (has('--drag')) { await dragTest('pictures/drag'); }
  else if (has('--toys')) { await toyCheck('pictures/toys'); }
  else if (has('--sheet')) { for (const d of ['pictures/play', 'pictures/careless', 'pictures/sizes']) await sheet(d); }
  else { await samplePath('pictures/play'); await sheet('pictures/play'); }
} catch (e) { errors++; console.log('FAILED', e.message.split('\n').slice(0, 3).join(' ')); }
finally { console.log('page errors:', errors); await browser.close(); srv.close(); }
