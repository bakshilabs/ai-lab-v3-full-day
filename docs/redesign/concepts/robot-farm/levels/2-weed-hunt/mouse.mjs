// Tries to break Weed Hunt with the mouse (BUILDER-RULES.md section 6).
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node mouse.mjs [--no-sizes]
// It serves docs/redesign on port 8813 and stops its own server, and only moves, presses and releases the mouse at pixel positions; it reads
// window.farm for the step, the words and the screen places of targets, and never calls a function of the game.
//   1. Careful play by mouse alone: play.mjs is run (it plays the sample path with the real mouse); its result is printed here.
//   2. Careless play: ten clicks on the empty picture, clicks on the counter, Florence, the stakes and the marks, double clicks on plants and
//      buttons, the send button pressed the moment it appears with the least the level allows (three tags), clicks all through both runs and
//      the put-back scene, and still the level must reach its end with no page error, no empty band and true numbers.
//   3. Click then click: the level has no drag; every move is already a click and then a click (plant, then Keep or Pull).
//   4. The dead middle of every target: all 19 plates in the tagging step, Keep, Pull, Change the tag, Take the tag away, both send buttons,
//      every red-ringed plant in the result, Change the tags, the tries and Finish; each must answer, and nothing else may.
//   5. Ten things that are only alive are hovered; a picture of the place before and half a second after the pointer arrives must differ more
//      than two pictures of the same place half a second apart with the pointer away.
//   6. Careful play again at 1024 by 768 and at 1280 by 680 (play.mjs --size).
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url'; import { spawnSync } from 'child_process';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const NO_SIZES = process.argv.includes('--no-sizes'), PORT = 8813;
const out = path.join(here, 'pictures', 'mouse'); fs.mkdirSync(out, { recursive: true }); for (const f of fs.readdirSync(out)) if (f.endsWith('.jpg')) fs.unlinkSync(path.join(out, f));
let fails = 0; const fail = (m) => { fails++; console.log('FAIL', m); }; const ok = (m) => console.log('OK  ', m);

// ---- 1 and 6: careful play, by play.mjs, at three sizes --------------------------------------------------------------------------------------
function careful(size) { const args = [path.join(here, 'play.mjs')]; if (size) args.push('--size', size); const r = spawnSync(process.execPath, args, { cwd: here, env: process.env, encoding: 'utf8', timeout: 240000 });
  const text = `${r.stdout || ''}${r.stderr || ''}`, lines = text.split('\n'); const pick = lines.filter((l) => /^(OK|FAIL|COUNTS|no page errors|\d+ page errors|PAGE ERROR|  careful play)/.test(l.trim()) || /fails/.test(l));
  console.log(`-- careful play at ${size || '1280x720'}`); for (const l of pick) console.log('   ', l.trim());
  if (r.status !== 0 || /FAIL|PAGE ERROR|\d+ FAILS/.test(text)) fail(`careful play at ${size || '1280x720'}`); else ok(`careful play at ${size || '1280x720'}`);
  return text; }
careful(null);

// ---- the server and the page for checks 2 to 5 -------------------------------------------------------------------------------------------------
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
let p, errors = [], n = 0;
const shot = async (name) => { n++; await p.screenshot({ path: path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`), type: 'jpeg', quality: 84 }); };
const T = () => p.evaluate(() => window.farm.targets()), F = (fn) => p.evaluate(fn);
const pause = (ms) => p.waitForTimeout(ms);
async function moveTo([x, y], steps = 8) { await p.mouse.move(x, y, { steps }); }
async function click(at, steps = 8) { await moveTo(at, steps); await pause(120); await p.mouse.down(); await pause(60); await p.mouse.up(); await pause(180); }
async function dbl(at) { await moveTo(at); await pause(100); await p.mouse.down(); await pause(40); await p.mouse.up(); await pause(60); await p.mouse.down(); await pause(40); await p.mouse.up(); await pause(250); }
const until = async (fn, what, sec = 40) => { const t0 = Date.now(); while (Date.now() - t0 < sec * 1000) { if (await p.evaluate(fn)) return true; await p.waitForTimeout(150); } fail(`waiting for ${what}`); return false; };
async function open() { p = await b.newPage({ viewport: { width: 1280, height: 720 } }); errors = [];
  p.on('pageerror', (e) => { errors.push(e.message); console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors.push(m.text()); console.log('CONSOLE', m.text()); } });
  await p.addInitScript(() => { try { localStorage.removeItem('robotfarm.v1'); } catch (e) { /* none */ } });
  await p.goto(`http://localhost:${PORT}/concepts/robot-farm/levels/2-weed-hunt/index.html?fx=on`); await p.waitForFunction(() => window.farm, null, { timeout: 60000 });
  await until(() => window.farm.mode() === 'tag' && !window.farm.busy(), 'the tag step', 20); await pause(600); }
async function numbersTrue(name) { const say = await F(() => window.farm.say()), st = await F(() => window.farm.stakes()), sh = await F(() => window.farm.shown());
  const num = (re) => { const m = say.match(re); return !m ? 0 : m[1] === 'no' ? 0 : +m[1]; };
  const said = [num(/pulled (\d+|no) crops? by mistake/), num(/left (\d+|no) weeds? behind/), num(/asked Kit about (\d+|no) plants?/)];
  if (!sh || !said.every((v, i) => v === st[i]) || num(/got (\d+) of 18/) !== sh.right) fail(`${name}: Florence "${say}" against stakes ${st}`); else ok(`${name}: the numbers are true (${st.join(', ')})`); }
const bandOk = async (name) => { const say = await F(() => window.farm.say()); if (!say) fail(`${name}: Florence's band is empty`); };
// empty places: the far edge of the field at the top of the picture, where nothing answers in any step
const EMPTY = [[600, 15], [650, 22], [700, 15], [760, 20], [820, 15], [880, 22], [940, 15], [560, 22], [1000, 18], [660, 10]];

// ---- 2. careless play -------------------------------------------------------------------------------------------------------------------------------
console.log('-- careless play');
await open();
for (const e of EMPTY) await click(e, 3); await shot('careless-ten-empty-clicks');
if ((await F(() => window.farm.tags())).length) fail('an empty click made a tag'); await bandOk('after empty clicks');
let t = await T(); for (const k of Object.keys(t).filter((k) => k.startsWith('label:'))) await click(t[k], 3);
// a double click on a plant opens and closes its buttons; then it is opened once and its button double-clicked
for (const [k, role] of [['1:6', 'keep'], ['2:6', 'pull'], ['1:4', 'keep']]) { t = await T(); await dbl(t[`plant:${k}`]); t = await T(); if (!t[role]) { await click(t[`plant:${k}`]); t = await T(); } if (t[role]) await dbl(t[role]); else fail(`no ${role} button for ${k}`); }
console.log('   tags after double clicks:', (await F(() => window.farm.tags())).join(' '));
// the send button the moment it appears, double-clicked, with three tags (the least the level allows)
await until(() => !!window.farm.targets().send3, 'the send button', 5); t = await T(); await dbl(t.send3); await shot('careless-sent-at-once');
for (let i = 0; i < 8; i++) { await click(EMPTY[i % EMPTY.length], 2); await click([640, 260], 2); }
await shot('careless-clicks-during-row3');
await until(() => !!window.farm.targets().send4, 'the fourth-row button', 20); t = await T(); await dbl(t.send4);
for (let i = 0; i < 6; i++) await click([640 + i * 30, 300], 2);
await until(() => window.farm.mode() === 'result' && !window.farm.busy() && !!window.farm.targets().finish, 'the result', 30); await pause(400);
await shot('careless-result'); await numbersTrue('careless result');
t = await T(); for (const k of Object.keys(t).filter((k) => k.startsWith('label:'))) await click(t[k], 3);
t = await T(); const why = Object.keys(t).find((k) => k.startsWith('why:')); if (why) { await dbl(t[why]); await shot('careless-card'); if (!(await F(() => window.farm.card))) fail('the match card is empty'); }
t = await T(); await dbl(t.change); for (let i = 0; i < 6; i++) await click(EMPTY[i], 2); await shot('careless-during-put-back');
await until(() => window.farm.mode() === 'tag' && !window.farm.busy(), 'the tag step again', 20); await bandOk('after the put-back');
const kept = await F(() => window.farm.tags()); if (kept.length < 3) fail(`tags were lost on the way back (${kept.join(' ')})`); else ok(`the tags were kept (${kept.length})`);
t = await T(); await dbl(t.send3); await until(() => !!window.farm.targets().send4, 'the fourth-row button', 20); t = await T(); await dbl(t.send4);
await until(() => window.farm.mode() === 'result' && !window.farm.busy() && !!window.farm.targets().finish, 'the second result', 30); await numbersTrue('careless second result');
t = await T(); await dbl(t.finish); for (let i = 0; i < 4; i++) await click(EMPTY[i], 2);
await until(() => window.farm.step === 'end' && !window.farm.busy(), 'the end', 15); await pause(800); await shot('careless-end'); await bandOk('at the end');
if (errors.length) fail(`careless play: ${errors.length} page errors`); else ok('careless play reached the end with no page error');
await p.close();

// ---- 3. click then click ------------------------------------------------------------------------------------------------------------------------------
console.log('-- click then click: the level has no drag; every move is a click on the plant and then a click on Keep or Pull (proved in 1 and 4).');

// ---- 4. the dead middle of every target ---------------------------------------------------------------------------------------------------------------
console.log('-- dead middle');
await open();
const plates = Object.keys(await T()).filter((k) => k.startsWith('plant:'));
if (plates.length !== 19) fail(`${plates.length} plates in the tagging step, not 19`);
let answered = 0;
for (const k of plates) { t = await T(); const at = t[k]; await click(at); t = await T();
  const has = !!(t.keep || t.changeTag), near = has && Math.abs((t.keep || t.changeTag)[0] - at[0]) < 260; if (has && near) answered++; else fail(`${k} did not open its own buttons`);
  if ((await F(() => window.farm.tags())).length) fail(`clicking ${k} made a tag by itself`);
  await click(at, 3); t = await T(); if (t.keep || t.changeTag) fail(`a second click on ${k} did not close its buttons`); }
ok(`${answered} of ${plates.length} plates opened their own two buttons, and no tag was made`); await shot('dead-middle-plates');
async function tagBy(key, role) { t = await T(); await click(t[`plant:${key}`]); t = await T(); if (!t[role]) { fail(`no ${role} button for ${key}`); return; } await click(t[role]); await pause(300); }
await tagBy('1:6', 'keep'); if (!(await F(() => window.farm.tags())).includes('1:6=Keep')) fail('Keep did not tag'); else ok('Keep answered in its middle');
await tagBy('2:6', 'pull'); if (!(await F(() => window.farm.tags())).includes('2:6=Pull')) fail('Pull did not tag'); else ok('Pull answered in its middle');
await tagBy('1:6', 'changeTag'); if (!(await F(() => window.farm.tags())).includes('1:6=Pull')) fail('Change the tag did not change it'); else ok('Change the tag answered');
await tagBy('1:6', 'takeAway'); if ((await F(() => window.farm.tags())).some((x) => x.startsWith('1:6='))) fail('Take the tag away did not'); else ok('Take the tag away answered');
await tagBy('1:7', 'keep'); await tagBy('2:7', 'pull'); await shot('dead-middle-tagged');
await until(() => !!window.farm.targets().send3, 'the send button', 5); t = await T(); await click(t.send3); await pause(400);
if ((await F(() => window.farm.step)) !== 'row3') fail('the send button did not start the run'); else ok('Send Digby down the third row answered');
await until(() => !!window.farm.targets().send4, 'the fourth-row button', 25); t = await T(); await shot('dead-middle-send4'); await click(t.send4); await pause(400);
if ((await F(() => window.farm.mode())) !== 'run') fail('the fourth-row button did not start the run'); else ok('Send Digby down the fourth row answered');
await until(() => window.farm.mode() === 'result' && !window.farm.busy() && !!window.farm.targets().finish, 'the result', 30); await pause(500);
t = await T(); const whys = Object.keys(t).filter((k) => k.startsWith('why:')); let cards = 0;
for (const k of whys) { await click(t[k]); const c = await F(() => document.querySelector('.rf-card') && document.querySelector('.rf-card').dataset.for); if (c === k.slice(4)) cards++; else fail(`${k} did not show its own card (showed ${c})`); await click(EMPTY[1], 3); }
ok(`${cards} of ${whys.length} red-ringed plants showed their own card`); await click(t[whys[0]]); await shot('dead-middle-card'); await click(EMPTY[1], 3);
t = await T(); await click(t.change); await until(() => window.farm.mode() === 'tag' && !window.farm.busy(), 'the tag step again', 20); ok('Change the tags answered');
t = await T(); await click(t.send3); await until(() => !!window.farm.targets().send4, 'the fourth-row button', 25); t = await T(); await click(t.send4);
await until(() => window.farm.mode() === 'result' && !window.farm.busy() && !!window.farm.targets().try0, 'the second result with tries', 30); await pause(400);
t = await T(); await click(t.try0); await pause(700); t = await T(); await shot('dead-middle-try1');
if (await until(() => { const e = document.querySelector('[data-role=try0]'); return e && e.getAttribute('aria-pressed') === 'true' && window.farm.shown().tags === 3; }, 'Try 1 to show', 3)) ok('Try 1 answered and its three tags are shown');
await click(t.try1); await pause(700); t = await T(); await click(t.finish); await pause(500);
if ((await F(() => window.farm.step)) !== 'end') fail('Finish did not answer'); else ok('Finish answered');
await until(() => !window.farm.busy(), 'the end to settle', 10); t = await T(); if (t.again) { await shot('dead-middle-end'); ok('Play again is there at the end'); }
if (errors.length) fail(`dead middle: ${errors.length} page errors`);
await p.close();

// ---- 5. ten things that are only alive ---------------------------------------------------------------------------------------------------------------
console.log('-- alive things');
await open();
const cmp = await b.newPage(); await cmp.setContent('<canvas id=c></canvas>'); await pause(2500);
async function diff(a, bb) { return cmp.evaluate(async ([x, y]) => { const load = (s) => new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.src = `data:image/png;base64,${s}`; });
  const [i1, i2] = await Promise.all([load(x), load(y)]); const c = document.getElementById('c'); c.width = i1.width; c.height = i1.height; const g = c.getContext('2d');
  g.drawImage(i1, 0, 0); const d1 = g.getImageData(0, 0, c.width, c.height).data; g.drawImage(i2, 0, 0); const d2 = g.getImageData(0, 0, c.width, c.height).data; let k = 0;
  for (let i = 0; i < d1.length; i += 4) if (Math.abs(d1[i] - d2[i]) + Math.abs(d1[i + 1] - d2[i + 1]) + Math.abs(d1[i + 2] - d2[i + 2]) > 40) k++; return k; }, [a.toString('base64'), bb.toString('base64')]); }
t = await T(); const alive = Object.keys(t).filter((k) => k.startsWith('alive:') || k.startsWith('head:')).filter((k) => { const [x, y] = t[k]; return x > 40 && x < 1240 && y > 80 && y < 500; });
const pickOrder = ['alive:digby', 'head:kit', 'head:mina', 'alive:sign', 'alive:barrow', 'alive:bis', ...alive.filter((k) => k.startsWith('alive:plant:'))];
const chosen = pickOrder.filter((k) => alive.includes(k)).slice(0, 18); let moved = 0, tried = 0;
for (const k of chosen) { if (moved >= 10) break; t = await T(); const [x, y] = t[k], clip = { x: Math.max(0, x - 60), y: Math.max(0, y - 60), width: 120, height: 120 };
  await moveTo([640, 700], 4); await pause(900); const c0 = await p.screenshot({ clip }); await pause(500); const c1 = await p.screenshot({ clip }); const still = await diff(c0, c1);
  // a thing that moves by itself all the time (Digby's screen and lamp) cannot show its answer against its own motion; it is reported and skipped
  if (still > 150) { console.log(`   moves by itself, skipped: ${k} (${still} pixels change with the pointer away)`); continue; } tried++;
  await moveTo([x, y], 6); await pause(80); const h0 = await p.screenshot({ clip }); await pause(500); const h1 = await p.screenshot({ clip }); const hover = Math.max(await diff(c1, h1), await diff(h0, h1));
  const okk = hover > Math.max(30, still * 1.5); if (okk) moved++; console.log(`   ${okk ? 'moved' : 'STILL'} ${k}: ${hover} pixels changed on hover, ${still} with the pointer away`);
  if (moved === 3) await shot('alive-hover'); }
if (moved < 10) fail(`only ${moved} of ${tried} alive things answered the pointer`); else ok(`${moved} of ${tried} alive things answered the pointer`);
await p.close(); await cmp.close();
await b.close(); srv.close();

// ---- 6. careful play at the other two sizes ---------------------------------------------------------------------------------------------------------
if (!NO_SIZES) { careful('1024x768'); careful('1280x680'); }
console.log(fails ? `${fails} FAILS` : 'no fails');
