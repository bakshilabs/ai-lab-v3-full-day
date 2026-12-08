// mouse.mjs proves the hand (BUILDER-RULES.md section 6). It calls no function of the game: it reads where the targets are from
// window.farm.targets() (published for this purpose only) and what the page shows from the page itself, and then uses only the mouse:
// move, press, release, at pixel positions, with real pauses. It saves a picture after each part in pictures/mouse/.
//   1 careful play, 2 careless play, 3 (this level has no drags), 4 the dead middle of every target, 5 hovering over living things,
//   6 the careful play again at 1024 by 768 and at 1280 by 680.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node mouse.mjs [careful|careless|middle|hover|sizes]
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../..');
const PORT = 8815, folder = path.relative(root, here).split(path.sep).join('/'), ONLY = process.argv[2] || 'all';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const out = path.join(here, 'pictures', 'mouse'); fs.mkdirSync(out, { recursive: true });
// a run of everything, or of the careful play (the first part), starts the folder afresh; each part numbers its pictures from its own hundred
if (ONLY === 'all' || ONLY === 'careful') for (const f of fs.readdirSync(out)) if (/^\d+-.*\.(jpg|png)$/.test(f)) fs.unlinkSync(path.join(out, f));
const found = [], errors = []; let n = ONLY === 'all' ? 0 : 100 * (1 + ['careful', 'careless', 'middle', 'hover', 'sizes'].indexOf(ONLY));
const note = (ok, text) => { found.push(`${ok ? 'pass' : 'FAIL'}: ${text}`); console.log(`${ok ? 'pass' : 'FAIL'}: ${text}`); };

async function open(W = 1280, H = 720, q = '') { const page = await b.newPage({ viewport: { width: W, height: H } }); page.on('pageerror', (e) => { errors.push(e.message); console.log('PAGE ERROR', e.message); });
  await page.goto(`http://localhost:${PORT}/${folder}/index.html?fx=on${q}`); await page.waitForFunction(() => window.farm && window.farm.targets, null, { timeout: 60000 }); await page.evaluate(() => { try { localStorage.removeItem('robotfarm.v1'); } catch (e) { /* none */ } }); await page.waitForTimeout(1200);
  const m = { page, W, H };
  m.T = () => page.evaluate(() => window.farm.targets());
  m.pause = (ms) => page.waitForTimeout(ms);
  m.shot = async (name) => { n++; await page.screenshot({ path: path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`), type: 'jpeg', quality: 84 }); };
  m.click = async (p, what, { dbl = false, fast = false } = {}) => { if (!p) throw new Error(`no place on the screen for ${what}`); await page.mouse.move(p[0], p[1], { steps: fast ? 2 : 10 }); await m.pause(fast ? 30 : 150); await page.mouse.down(); await m.pause(60); await page.mouse.up(); if (dbl) { await m.pause(90); await page.mouse.down(); await m.pause(50); await page.mouse.up(); } await m.pause(fast ? 40 : 140); };
  m.until = async (test, what, ms = 30000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const t = await m.T(); if (test(t)) return t; await m.pause(150); } await m.shot('STUCK'); throw new Error(`waited ${ms / 1000} seconds for ${what}; the page shows ${await page.evaluate(() => JSON.stringify(window.farm.state()))}`); };
  m.say = () => page.evaluate(() => document.getElementById('say').innerText.trim());
  m.step = () => page.evaluate(() => document.getElementById('step').innerText.trim());
  m.signs = () => page.evaluate(() => [...document.querySelectorAll('.sgn')].map((e) => e.innerText.replace(/\s+/g, ' ').trim()));
  m.flags = () => page.evaluate(() => [...document.querySelectorAll('.flagtag')].map((e) => (e.innerHTML.includes('#3f9fe6') ? 'water' : e.innerHTML.includes('#a8d8ff') ? 'ask' : e.innerHTML.includes('#f7f3ea') ? 'none' : '?')));
  m.away = async () => { const t = await m.T(); await page.mouse.move(t.empty[0], t.empty[1], { steps: 6 }); await m.pause(200); };
  m.empty = async () => { const t = await m.T(); await m.click(t.empty, 'the empty grass'); };
  // the close views: a probe or a match card glides the camera in to one bed; wait until the camera is back and nothing moves
  m.idle = (ms = 20000) => page.waitForFunction(() => { const s = window.farm.state(); return !s.busy && !s.close; }, null, { timeout: ms });
  m.openCard = async (k) => { const t = await m.T(); await m.click(t[`flag${k}`], `the flag of bed ${k}`); await page.waitForFunction(() => { const s = window.farm.state(); return s.card && !s.busy; }, null, { timeout: 15000 }); };
  m.closeCard = async () => { const cb = (await m.T()).card; await m.click([cb && cb[0] > W / 2 ? 60 : W - 60, 300], 'the picture away from the card'); await m.idle(); };
  return m; }
const WAITBED = 15000;   // a probe's close view takes about five seconds before the two buttons open
// Florence's numbers against the signs, read from the page
async function counts(m, name) { const say = await m.say(), signs = await m.signs(); const f = (re, s) => { const x = s.match(re); return x ? +x[1] : 0; };
  const F = [f(/(\d+) of 6 beds are well/, say), f(/(\d+) beds? (?:is|are) thirsty/, say), f(/(\d+) beds? (?:is|are) flooded/, say), f(/tank for (\d+)/, say)];
  const all = signs.join(' | '), G = [f(/well: (\d+) of 6/, all), f(/Thirsty beds: (\d+)/, all), f(/Flooded beds: (\d+)/, all), f(/enough for (\d+)/, all)];
  note(F.join() === G.join() && say.length > 0, `${name}: Florence "${say}" and the signs "${all}" agree`); }
// the band's buttons in order; the last one moves on
const last = (t) => t.tray[t.tray.length - 1];
async function result(m, what) { return m.until((t) => t.tray.length >= 2 && t.signs, what, 40000); }

async function careful(W, H, tag) { const m = await open(W, H); await m.shot(`careful${tag}-opens`);
  // Saturday: probe every bed, then flags on beds 1, 3, 4 and 6
  for (const k of [1, 2, 3, 4, 5, 6]) { let t = await m.T(); await m.click(t[`bed${k}`], `bed ${k}`); t = await m.until((x) => x.water && x.dont, `the two buttons beside bed ${k}`, WAITBED);
    if (k === 2 || k === 5) await m.click(t.dont, 'Do not water it'); else if (k === 6) await m.click(t.water, 'Water this bed tomorrow'); else await m.empty(); }
  await m.away(); await m.shot(`careful${tag}-saturday-flags`); note((await m.flags()).join(' ') === 'water none water water none water', `careful${tag}: the flags are on beds 1, 3, 4 and 6 (${(await m.flags()).join(' ')})`);
  let t = await m.T(); await m.click(t.go, 'Let tomorrow come'); t = await result(m, 'the first result'); await m.pause(600); await m.shot(`careful${tag}-saturday-result`); await counts(m, `careful${tag} Saturday`);
  await m.click(last(t), 'Help Drip learn'); t = await m.until((x) => x['hang-probe'], 'the three cards', 10000); await m.pause(400); await m.shot(`careful${tag}-learn`);
  await m.click(t['hang-probe'], 'the soil probe card'); await m.pause(500);
  for (const k of [1, 2, 3, 4]) { t = await m.T(); await m.click(t[`bed${k}`], `bed ${k}`); await m.until((x) => x.water, `the buttons beside bed ${k}`, WAITBED); await m.empty(); await m.away(); }
  t = await m.until((x) => x.rain5 && x.rain6, 'the rain to be announced', 12000); await m.pause(600); await m.shot(`careful${tag}-rain`);
  for (const k of [5, 6]) { t = await m.T(); await m.click(t[`bed${k}`], `bed ${k}`); t = await m.until((x) => x.water && x.dont, `the buttons beside bed ${k}`, WAITBED); await m.click(t.dont, 'Do not water it'); }
  await m.away(); await m.shot(`careful${tag}-sunday-flags`); t = await m.T(); await m.click(t.go, 'Let tomorrow come'); t = await result(m, 'the Monday result'); await m.pause(600); await m.shot(`careful${tag}-monday-result`); await counts(m, `careful${tag} Monday`);
  const say = await m.say(); note(/6 of 6 beds are well/.test(say), `careful${tag}: every bed is well on Monday`);
  await m.click(last(t), 'Finish'); await m.until((x) => x.tray.length === 1, 'the last button', 15000); await m.pause(800); await m.shot(`careful${tag}-end`);
  note(/soil probe and the weather/.test(await m.say()), `careful${tag}: the end says what Drip learns from`); await m.page.close(); }

async function careless() { const m = await open(); let t = await m.T();
  // the story button the moment it appears, double-clicked, with no bed checked: the warning, and then the night
  await m.click(t.go, 'Let tomorrow come', { dbl: true, fast: true }); await m.pause(300); await m.shot('careless-go-at-once');
  // click during the night: beds, the empty picture, the button, the labels
  for (let i = 0; i < 6; i++) { t = await m.T(); await m.click(t[`bed${(i % 6) + 1}`], 'a bed during the night', { fast: true }); await m.click(t.empty, 'the grass during the night', { fast: true }); if (t.go) await m.click(t.go, 'the button during the night', { fast: true }); if (t.tank) await m.click(t.tank, 'the tank label', { fast: true }); }
  await m.shot('careless-clicking-in-the-night'); t = await result(m, 'the first result'); await m.pause(200); await m.shot('careless-first-result'); await counts(m, 'careless, Saturday with no bed checked');
  // double-click the signs and the labels, then "Change the flags"
  for (const p of [t.signs, t.tank]) if (p) await m.click(p, 'a sign or a label', { dbl: true, fast: true });
  await m.click(t.tray[0], 'Change the flags', { dbl: true }); await m.pause(200); t = await m.T(); note(!!t.go, 'careless: "Change the flags" goes back to Saturday with the button');
  for (let i = 0; i < 10; i++) { await m.click([t.empty[0] - i * 30, t.empty[1] - (i % 3) * 20], 'the empty picture', { fast: true }); } await m.shot('careless-ten-empty-clicks');
  // a click during a close view skips it: the camera is back within a second and a half
  { await m.click(t.bed4, 'bed 4', { fast: true }); await m.pause(500); await m.click([m.W / 2, 200], 'the picture during the close view', { fast: true }); const t0 = Date.now(); let back = true;
    try { await m.page.waitForFunction(() => !window.farm.state().close, null, { timeout: 1500 }); } catch (e) { back = false; }
    note(back, `careless: a click during the close view of a probe skips it (the camera was back after ${((Date.now() - t0) / 1000).toFixed(1)} seconds)`); await m.idle(); t = await m.T(); }
  // probe a bed and click everything while the camera glides in to it
  await m.click(t.bed3, 'bed 3', { fast: true }); for (const p of [t.bed1, t.flag2, t.go, t.diary, t.forecast]) if (p) await m.click(p, 'something during the close view', { fast: true }); await m.pause(900); await m.shot('careless-clicks-during-the-close-view');
  // if one of those clicks opened a match card, a click away closes it; then everything has stopped moving
  if (await m.page.evaluate(() => window.farm.state().card)) await m.closeCard(); await m.idle(); await m.empty(); await m.idle();
  // the first press of this double-click can fall while the camera is still leaning back, and then only the warning comes: press once more, as a child would
  t = await m.T(); await m.click(t.go, 'Let tomorrow come', { dbl: true, fast: true }); await m.pause(300); if (/not checked every bed/.test(await m.say())) { note(true, 'careless: a double-click during the lean gives the warning, not two presses'); await m.click((await m.T()).go, 'Let tomorrow come'); }
  t = await result(m, 'the second result'); await m.pause(200); await counts(m, 'careless, second Saturday');
  await m.click(last(t), 'Help Drip learn', { dbl: true }); await m.pause(150);
  // during the chalk on the diary: click the flags, the diary and the beds
  t = await m.T(); for (const p of [t.flag1, t.diary, t.bed4, t.bed5]) if (p) await m.click(p, 'something during the chalk', { fast: true }); await m.pause(300); await m.shot('careless-during-the-chalk');
  t = await m.until((x) => x['hang-weather'], 'the three cards', 10000);
  for (const k of ['weather', 'probe', 'colour']) await m.click(t[`hang-${k}`], `the card ${k}`, { dbl: true, fast: true });
  await m.pause(300); const on = await m.page.evaluate(() => [...document.querySelectorAll('.hang')].map((e) => e.classList.contains('on')));
  note(on.some(Boolean), `careless: after double-clicking every card Drip still learns from something (${on.join(' ')})`);
  // the least the level allows: the weather alone, and the button pressed at once (the rain comes first)
  t = await m.T(); await m.click(t.go, 'Let tomorrow come', { fast: true }); await m.pause(300); await m.shot('careless-go-on-sunday-brings-the-rain');
  note(!!(await m.T()).rain5, 'careless: pressing the button on Sunday brings the rain before the night');
  t = await m.T(); await m.click(t.go, 'Let tomorrow come', { dbl: true, fast: true }); for (let i = 0; i < 4; i++) { t = await m.T(); await m.click(t.bed6, 'a bed in the rain', { fast: true }); await m.click(t.empty, 'the grass', { fast: true }); }
  t = await result(m, 'the Monday result'); await m.pause(200); await m.shot('careless-monday-result'); await counts(m, 'careless, Monday');
  await m.click(last(t), 'Finish', { dbl: true }); await m.pause(200); for (let i = 0; i < 5; i++) await m.click(t.empty, 'the grass at the end', { fast: true });
  await m.until((x) => x.tray.length === 1, 'the last button', 15000); await m.pause(600); await m.shot('careless-end');
  const say = await m.say(); note(say.length > 20, `careless: the end is reached and Florence says "${say}"`);
  const boxes = await m.page.evaluate(() => [...document.querySelectorAll('#hud > *:not(.hide), .say, .tray .btn')].filter((e) => e.offsetWidth && !e.innerText.trim() && !e.querySelector('svg') && !e.matches('.tail')).map((e) => e.className));
  note(boxes.length === 0, `careless: no empty box on the screen${boxes.length ? ` (${boxes.join(', ')})` : ''}`); await m.page.close(); }

async function middle() { const m = await open(); let t = await m.T();
  for (let k = 1; k <= 6; k++) { t = await m.T(); const before = Object.keys(t).filter((x) => /^reading/.test(x) && t[x]).length; await m.click(t[`bed${k}`], `the middle of bed ${k}`); t = await m.until((x) => x.water, `the buttons of bed ${k}`, WAITBED);
    const now = Object.keys(t).filter((x) => /^reading/.test(x) && t[x]); note(!!t[`reading${k}`] && now.length === before + 1, `middle: clicking the middle of bed ${k} probes bed ${k} and no other`);
    if (k === 1) await m.shot('middle-bed-1'); await m.empty(); }
  for (let k = 1; k <= 6; k++) { await m.openCard(k); const c = await m.page.evaluate(() => { const e = document.querySelector('.mcard'); return e && !e.classList.contains('hide') ? e.innerText : ''; });
    note(c.includes(`Bed ${k}`), `middle: the flag of bed ${k} opens Drip's match card for bed ${k}`); if (k === 6) await m.shot('middle-flag-6'); await m.closeCard(); }
  { t = await m.T(); await m.click(t.bed2, 'bed 2'); t = await m.until((x) => x.water, 'the buttons', WAITBED); await m.click(t.dont, 'the middle of "Do not water it"'); const f = await m.flags(); note(f[1] === 'none' && f[0] === 'water', `middle: "Do not water it" changes bed 2 only (${f.join(' ')})`);
    t = await m.T(); await m.click(t.bed2, 'bed 2'); t = await m.until((x) => x.water, 'the buttons', WAITBED); await m.click(t.water, 'the middle of "Water this bed tomorrow"'); const g = await m.flags(); note(g[1] === 'water', `middle: "Water this bed tomorrow" puts the blue flag back on bed 2 (${g.join(' ')})`); }
  { t = await m.T(); const s0 = await m.say(); await m.click(t.go, 'the middle of "Let tomorrow come"'); await m.pause(300); note((await m.say()) !== s0, 'middle: the story button answers'); await m.click((await m.T()).go, 'again'); t = await result(m, 'the result'); }
  await m.click(t.tray[0], 'the middle of "Change the flags"'); await m.pause(400); note(/Saturday/.test(await m.step()), 'middle: "Change the flags" goes back to Saturday');
  t = await m.T(); await m.click(t.go, 'Let tomorrow come'); t = await result(m, 'the result'); await m.click(last(t), 'the middle of "Help Drip learn"'); t = await m.until((x) => x['hang-colour'], 'the cards', 10000); await m.pause(300);
  for (const k of ['probe', 'colour', 'weather']) { const before = await m.page.evaluate(() => [...document.querySelectorAll('.hang')].map((e) => e.classList.contains('on'))); t = await m.T(); await m.click(t[`hang-${k}`], `the middle of the card ${k}`); await m.pause(300);
    const after = await m.page.evaluate(() => [...document.querySelectorAll('.hang')].map((e) => e.classList.contains('on'))); const i = ['weather', 'probe', 'colour'].indexOf(k), changed = after.map((x, j) => x !== before[j]);
    note(changed[i] && changed.filter(Boolean).length === 1, `middle: the card ${k} changes itself and no other card (${before.join(' ')} to ${after.join(' ')})`); }
  await m.shot('middle-cards'); await m.page.close(); }

async function hover() { const m = await open(); { const t0 = await m.T(); await m.click(t0.bed3, 'bed 3'); await m.until((x) => x.water, 'the buttons of bed 3', WAITBED); await m.empty(); await m.away(); await m.pause(400); } const t = await m.T();
  const clipOf = (p, r = 46) => ({ x: Math.max(0, p[0] - r), y: Math.max(0, p[1] - r), width: 2 * r, height: 2 * r });
  // the mean change of colour per pixel between two pictures, decoded in a blank page
  const dec = await b.newPage();
  const diff = (a, c) => dec.evaluate(async ([x, y]) => { const load = (s) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = `data:image/png;base64,${s}`; }); const [A, B] = [await load(x), await load(y)];
    const cv = document.createElement('canvas'); cv.width = A.width; cv.height = A.height; const g = cv.getContext('2d'); g.drawImage(A, 0, 0); const da = g.getImageData(0, 0, A.width, A.height).data; g.clearRect(0, 0, A.width, A.height); g.drawImage(B, 0, 0); const db = g.getImageData(0, 0, A.width, A.height).data;
    let d = 0; for (let i = 0; i < da.length; i += 4) d += Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]); return +(d / (da.length / 4)).toFixed(2); }, [a.toString('base64'), c.toString('base64')]);
  const things = [['Drip', t.drip], ['Nell', t.nell], ['Kit', t.kit], ['Biscuit the dog', t.biscuit], ['the reading of bed 3', t.reading3 && t.reading3.slice(0, 2)], ['the crops of bed 6', t.bed6], ['the crops of bed 3', t.bed3],['the board of bed 1', t.board1], ['the board of bed 5', t.board5], ['the tank label', t.tank && t.tank.slice(0, 2)], ['the diary', t.diary && t.diary.slice(0, 2)], ['the forecast sign', t.forecast && [t.forecast[0] - t.forecast[2] / 2 + 60, t.forecast[1]]], ['the crops of bed 2', t.bed2], ['the crops of bed 4', t.bed4]];
  let moved = 0;
  const small = ['Biscuit the dog', 'the water tower', 'Kit'];
  for (const [name, p] of things) { if (!p) { note(false, `hover: no place for ${name}`); continue; } const R = small.includes(name) ? 22 : 46;
    // the change over the same short time with the mouse away, against the change from just before the mouse arrives to just after
    await m.away(); await m.pause(700); const c1 = await m.page.screenshot({ clip: clipOf(p, R), type: 'png' }); await m.pause(160); const c2 = await m.page.screenshot({ clip: clipOf(p, R), type: 'png' }); const still = await diff(c1, c2);
    const a = await m.page.screenshot({ clip: clipOf(p, R), type: 'png' }); await m.page.mouse.move(p[0], p[1], { steps: 3 }); await m.pause(140); const bb = await m.page.screenshot({ clip: clipOf(p, R), type: 'png' }); const d = await diff(a, bb);
    const ok = d > still * 1.5 + 0.4; if (ok) moved++; note(ok, `hover: ${name} answers the mouse (change ${d} against ${still} with the mouse away)`);
    if (moved === 3 && ok) await m.shot('hover-on-something'); }
  note(moved >= 10, `hover: ${moved} of ${things.length} living things moved`); await m.page.close(); }

if (ONLY === 'all' || ONLY === 'careful') await careful(1280, 720, '');
if (ONLY === 'all' || ONLY === 'careless') await careless();
if (ONLY === 'all' || ONLY === 'middle') await middle();
if (ONLY === 'all' || ONLY === 'hover') await hover();
if (ONLY === 'all' || ONLY === 'sizes') { await careful(1024, 768, '-1024x768'); await careful(1280, 680, '-1280x680'); }
// the owner's other two laptop and screen sizes (added in the repair after the review)
if (ONLY === 'sizes2') { n = 600; await careful(1366, 768, '-1366x768'); await careful(1920, 1080, '-1920x1080'); }
note(true, 'drags: this level has no drag; every action is a click');
console.log(errors.length ? `${errors.length} page errors` : 'no page errors'); console.log(`${found.filter((x) => x.startsWith('FAIL')).length} failures of ${found.length} checks`);
await b.close(); srv.close(); process.exitCode = errors.length || found.some((x) => x.startsWith('FAIL')) ? 1 : 0;
