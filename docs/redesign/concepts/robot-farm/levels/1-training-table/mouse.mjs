// Tries to break Training Table with the mouse (BUILDER-RULES.md section 6).
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node mouse.mjs [--no-sizes]
// It serves docs/redesign on port 8842 and stops its own server, and only moves, presses and releases the mouse at pixel positions.
//   1. Careless play: ten clicks on the empty picture, clicks on labels, a tomato dropped outside every target, double clicks on tomatoes
//      and buttons, clicks during the belt, and still the level must reach its end with no page error.
//   2. Every move done both ways: a drag, and a click on the thing and then a click on the place (crate to heading, and book to crate).
//   3. The dead middle of every target: every tomato in the crate, every heading, every result tomato, and every button.
//   4. Ten live things hovered: a picture of the thing just before and half a second after the pointer arrives, compared pixel by pixel,
//      against the same two pictures with the pointer away (so the barn's own movement is not counted as an answer).
//   5. Unless --no-sizes: the careful play again at 1024 by 768 and at 1280 by 680 (play.mjs --size).
// Pictures go to pictures/mouse/. Each check prints ok or FAIL, and the last line gives the number of failures.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url'; import { execFileSync } from 'child_process';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const PORT = 8842, W = 1280, H = 720;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const p = await b.newPage({ viewport: { width: W, height: H } }); const errors = [];
p.on('pageerror', (e) => { errors.push(e.message); console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors.push(m.text()); console.log('CONSOLE', m.text()); } });
const folder = path.relative(root, here).split(path.sep).join('/'), outDir = path.join(here, 'pictures', 'mouse');
fs.mkdirSync(outDir, { recursive: true }); for (const f of fs.readdirSync(outDir)) if (f.endsWith('.jpg')) fs.unlinkSync(path.join(outDir, f));
let n = 0, fails = 0; const shot = async (name) => { n++; await p.screenshot({ path: path.join(outDir, `${String(n).padStart(2, '0')}-${name}.jpg`), type: 'jpeg', quality: 84 }); };
const ok = (cond, what) => { console.log(`  ${cond ? 'ok  ' : 'FAIL'} ${what}`); if (!cond) fails++; return cond; };
const T = () => p.evaluate(() => window.farm.targets()), F = (fn) => p.evaluate(fn);
const pause = (ms) => p.waitForTimeout(ms);
const until = async (fn, what, sec = 40) => { const t0 = Date.now(); while (Date.now() - t0 < sec * 1000) { if (await p.evaluate(fn)) return true; await pause(150); } ok(false, `waiting for ${what}`); return false; };
const moveTo = async ([x, y], steps = 10) => p.mouse.move(x, y, { steps });
async function click(xy, why) { if (!xy) { ok(false, `no place to click for ${why}`); return; } await moveTo(xy); await pause(150); await p.mouse.down(); await pause(60); await p.mouse.up(); await pause(260); }
async function dbl(xy, why) { if (!xy) { ok(false, `no place to double click for ${why}`); return; } await moveTo(xy); await pause(120); await p.mouse.click(xy[0], xy[1], { clickCount: 1 }); await pause(40); await p.mouse.click(xy[0], xy[1], { clickCount: 2 }); await pause(500); }
async function drag(from, to, why) { if (!from || !to) { ok(false, `no place for ${why}`); return; } await moveTo(from); await pause(120); await p.mouse.down(); await pause(80); await moveTo([(from[0] + to[0]) / 2, Math.min(from[1], to[1]) - 30], 8); await moveTo(to, 8); await pause(120); await p.mouse.up(); await pause(450); }
const pagesNow = async () => Object.keys((await T()).pages);
const inBook = async (id) => (await pagesNow()).includes(id);
const say = () => F(() => document.getElementById('say').innerText);
const empty = async () => (await T()).empty;   // a point on the picture where nothing can be clicked

// the pixel difference between two pictures of the same small square, counted in the page itself
async function differ(a, c) { return p.evaluate(async ([a, c]) => { const load = (s) => new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.src = 'data:image/png;base64,' + s; });
  const [ia, ic] = await Promise.all([load(a), load(c)]); const cv = document.createElement('canvas'); cv.width = ia.width; cv.height = ia.height; const g = cv.getContext('2d');
  g.drawImage(ia, 0, 0); const da = g.getImageData(0, 0, cv.width, cv.height).data; g.clearRect(0, 0, cv.width, cv.height); g.drawImage(ic, 0, 0); const dc = g.getImageData(0, 0, cv.width, cv.height).data;
  let k = 0; for (let i = 0; i < da.length; i += 4) if (Math.abs(da[i] - dc[i]) + Math.abs(da[i + 1] - dc[i + 1]) + Math.abs(da[i + 2] - dc[i + 2]) > 30) k++; return k; }, [a, c]); }
const square = async ([x, y], r = 70) => { const x0 = Math.max(0, Math.min(W - 2 * r, x - r)), y0 = Math.max(0, Math.min(H - 2 * r, y - r)); return (await p.screenshot({ type: 'png', clip: { x: x0, y: y0, width: 2 * r, height: 2 * r } })).toString('base64'); };

const t0 = Date.now();
try {
  await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=on`); await p.waitForFunction(() => window.ready, null, { timeout: 60000 });
  await until(() => window.farm.step === 'fill', 'the crate to settle');
  console.log('1. careless play');
  const e0 = await empty();
  for (let i = 0; i < 10; i++) await click([e0[0] + (i % 3) * 9, e0[1] + (i % 2) * 7], 'the empty picture');
  ok((await F(() => window.farm.step)) === 'fill' && (await pagesNow()).length === 0, 'ten clicks on the empty picture change nothing');
  await shot('ten-empty-clicks'); ok((await say()).length > 0, `Florence answers an empty click: "${(await say()).split('\n')[0]}"`);
  let t = await T();
  await click(t.count, 'the page counter label'); await click(t.headings.Ripe, 'a heading with nothing chosen'); await click([90, 40], 'the title chip'); await click(t.signs || [1150, 120], 'the eye window');
  ok((await pagesNow()).length === 0, 'clicks on labels put nothing in the book');
  t = await T(); await drag(t.tray.ripe1, [W / 2, 90], 'ripe1 dropped on the sky'); ok(!(await inBook('ripe1')) && !!(await T()).tray.ripe1, 'a tomato dropped outside every target goes back to the crate');
  ok(/Drop it on/.test(await say()), `and Florence says where to drop it: "${(await say()).split('\n')[0]}"`); await shot('dropped-outside');
  t = await T(); await drag(t.tray.ripe1, t.table, 'ripe1 dropped on the bare table'); ok(!(await inBook('ripe1')), 'a tomato dropped on the bare table goes back too');
  t = await T(); await dbl(t.tray.ripe2, 'a double click on ripe2'); ok(!(await inBook('ripe2')), 'a double click on a tomato does not put it in the book');
  t = await T(); await click(t.headings.Ripe, 'Ripe after the double click');
  const after = await pagesNow(); ok(after.length <= 1, `the heading takes at most the one chosen tomato (${after.join(', ') || 'none'})`);
  if (after.includes('ripe2')) { t = await T(); await click(t.pages.ripe2, 'ripe2 in the book'); await click(t.trayZone, 'the crate'); }

  console.log('2. every move both ways, and 3. the dead middle of every target');
  const plan = [['ripe1', 'Ripe', 'click'], ['green-medium', 'Not ripe yet', 'drag'], ['brown-medium', 'Rotten', 'click'], ['ripe2', 'Ripe', 'drag'], ['ripe3', 'Ripe', 'click'], ['ripe4', 'Ripe', 'drag'], ['ripe5', 'Ripe', 'click'], ['ripe6', 'Ripe', 'drag']];
  for (const [id, label, how] of plan) { t = await T(); if (how === 'drag') await drag(t.tray[id], t.headings[label], id); else { await click(t.tray[id], id); await click(t.headings[label], label); }
    ok(await inBook(id), `${id} onto ${label} by ${how === 'drag' ? 'dragging' : 'click and then click'}, at the dead middle of both`); }
  t = await T(); await dbl(t.tray['ripe-small'], 'a ninth tomato'); t = await T(); await click(t.headings.Ripe, 'Ripe with the book full');
  ok((await pagesNow()).length === 8, `a full book takes no ninth tomato, and Florence says: "${(await say()).split('\n')[0]}"`); await shot('book-full-ninth-refused');
  t = await T(); await drag(t.pages.ripe6, t.trayZone, 'ripe6 back to the crate'); ok(!(await inBook('ripe6')), 'a page dragged back to the crate leaves the book');
  t = await T(); await click(t.pages.ripe5, 'ripe5 in the book'); await click(t.trayZone, 'the crate'); ok(!(await inBook('ripe5')), 'a page clicked and then the crate clicked leaves the book');
  for (const [id, label] of [['ripe5', 'Ripe'], ['ripe6', 'Ripe']]) { t = await T(); await drag(t.tray[id], t.headings[label], id); }
  ok((await pagesNow()).length === 8, 'the book is full again');
  t = await T(); await dbl(t.act, 'Start the belt'); await pause(1200); await shot('belt-after-double-click');
  ok((await F(() => window.farm.step)) === 'belt', 'a double click on Start the belt starts one belt');
  for (let i = 0; i < 6; i++) { t = await T(); await click(i % 2 ? (t.act || e0) : [e0[0] + i * 30, e0[1]], 'a click during the belt'); }
  await until(() => window.farm.step === 'result' && window.farm.shown, 'the first result', 60); await pause(500); await shot('first-result');
  const r1 = await F(() => window.farm.result.counts); ok(r1.right === 8 && r1.wrong === 2 && r1.asked === 2, `clicks during the belt did not change the result (${r1.right}, ${r1.wrong}, ${r1.asked})`);
  t = await T(); let opened = 0;
  for (const r of t.results) { await click(r.xy, `result tomato ${r.id}`); if (await F(() => { const c = document.querySelector('.rf-card'); return c && !c.hidden && getComputedStyle(c).display !== 'none'; })) opened++; }
  ok(opened === t.results.length, `the dead middle of every result tomato opens its match card (${opened} of ${t.results.length})`); await shot('last-match-card');
  await click(e0, 'the empty picture during the result'); ok((await F(() => window.farm.step)) === 'result', 'an empty click on the result changes nothing');
  t = await T(); await dbl(t.go, 'Go on to the new crate'); await until(() => window.farm.step === 'purple', 'Nell and the new crate');
  ok((await F(() => window.farm.counts.moveOn)) === 1, 'a double click on Go on counts one move on');
  await until(() => !document.getElementById('act').hidden, 'the purple Start the belt button'); await pause(700);
  t = await T(); await dbl(t.act, 'Start the belt for the purple crate'); await until(() => window.farm.step === 'purple-result' && window.farm.shown, 'the purple result', 60);
  t = await T(); const pr = t.results.find((r) => r.wrong); await click(pr && pr.xy, 'a wrong purple tomato');
  await until(() => window.farm.step === 'pages' && Object.keys(window.farm.targets().tray).length === 6, 'four more pages', 25); await pause(800); await shot('four-more-pages');
  t = await T(); await click(t.pages.ripe1, 'an old page that is locked'); await click(t.trayZone, 'the crate'); ok(await inBook('ripe1'), 'an old page cannot be taken out in part two');
  t = await T(); await click(t.tray.m1, 'm1'); await click(t.headings.Ripe, 'Ripe'); t = await T(); await drag(t.tray.m5, t.headings.Rotten, 'm5');
  ok((await inBook('m1')) && (await inBook('m5')), 'two new pages, one by click and one by drag');
  t = await T(); await click(t.act, 'Start the belt'); await until(() => window.farm.step === 'purple-result-2' && !document.getElementById('act').hidden, 'the last result', 60); await pause(500);
  const r3 = await F(() => window.farm.result.counts); ok(r3.right === 8 && r3.wrong === 0, `the purple examples sort all eight (${r3.right} of ${r3.n})`);
  t = await T(); for (const xy of (t.tries || []).filter(Boolean)) { await click(xy, 'an earlier try'); } await shot('tries-clicked');

  console.log('4. ten live things answer the pointer');
  t = await T(); const names = Object.keys(t.alive); let alive = 0;
  for (const k of names) { const xy = t.alive[k]; if (!xy) { ok(false, `no place for ${k}`); continue; }
    const under = await p.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e ? e.tagName + (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : '') : 'nothing'; }, xy);
    if (!under.startsWith('CANVAS')) { ok(false, `${k} is covered on the screen by ${under}`); continue; }
    await p.mouse.move(40, H - 40); await pause(400); const a0 = await square(xy); await pause(500); const a1 = await square(xy); const still = await differ(a0, a1);
    await moveTo(xy, 6); await pause(150); const b0 = await square(xy); await pause(500); const b1 = await square(xy); const moved = Math.max(await differ(b0, b1), await differ(a1, b0));
    const yes = moved > still * 1.5 + 40; if (yes) alive++;
    const hand = await p.evaluate(() => getComputedStyle(document.querySelector('canvas')).cursor);
    if (!yes && hand === 'pointer') console.log(`  note ${k} is quiet here because a clickable thing lies under the pointer (the kit quiets live answers there)`);
    else console.log(`  ${yes ? 'ok  ' : 'weak'} ${k} answers the pointer (changed pixels ${moved}, without the pointer ${still})`); }
  // the rule is ten live things; one item can read weak when the barn behind it moves a lot (Pip's eyes follow the pointer), so only the total fails
  await shot('after-hovering'); ok(alive >= 10, `${alive} of ${names.length} live things answered`);
  t = await T(); await dbl(t.go, 'Finish'); await until(() => window.farm.step === 'end', 'the end'); await pause(3000); await shot('end');
  ok((await F(() => window.farm.counts.moveOn)) === 2, 'a double click on Finish counts one move on');
  const rec = await F(() => window.farm.record()); ok(rec && rec.book && rec.first && rec.last, 'the record has book, first and last');
} catch (e) { ok(false, String(e).split('\n')[0]); }
ok(errors.length === 0, `no page errors (${errors.length})`);
console.log(`mouse play took ${((Date.now() - t0) / 1000).toFixed(0)} s`);
await b.close(); srv.close();
if (!process.argv.includes('--no-sizes')) for (const size of ['1024x768', '1280x680']) {
  console.log(`5. the careful play at ${size}`);
  try { const out = execFileSync(process.execPath, [path.join(here, 'play.mjs'), '--size', size], { env: process.env, encoding: 'utf8' }); const last = out.trim().split('\n').slice(-3).join(' | '); ok(/failures 0/.test(out) && /page errors 0/.test(out), `${size}: ${last}`); }
  catch (e) { ok(false, `${size}: ${String(e.stdout || e).trim().split('\n').slice(-2).join(' | ')}`); }
}
console.log(`failures ${fails}`); process.exitCode = fails ? 1 : 0;
