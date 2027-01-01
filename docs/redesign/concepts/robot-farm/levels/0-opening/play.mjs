// Plays the opening of Robot Farm on the brief's sample path with the mouse, and saves a numbered picture of every step in pictures/play/.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs
//   --again              the other path: "This is not a tomato" first, then "This is a tomato", a match card, a change of badge, and "Play again"
//                        (pictures/play-again/)
//   --size 1024x768      or 1280x680: another size of window (pictures/play-<size>/)
//   --speed 1            how fast the page plays (1 is normal; the counts are kept in seconds at normal speed)
//   --at map landing show emblem end    single pictures of the named moments, in pictures/check/
// It serves docs/redesign on port 8811 with its own server and uses the Mac's own graphics. It prints one line for each picture, every page error,
// any word that is cut or smaller than 14 pixels, the record robotfarm.v1 and the four counts, and checks that every answer Pip gives and every
// line Florence says about it agree with the farm's brain. It ends with the contact sheet sheet.jpg in the folder of the pictures.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/'), PORT = +process.env.PORT || 8811;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), opt = (name, d) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : d; };
const again = args.includes('--again'), single = args.includes('--at'), speed = +opt('--speed', 1), size = opt('--size', '1280x720'), [W, H] = size.split('x').map(Number);
const out = single ? 'pictures/check' : again ? 'pictures/play-again' : size === '1280x720' ? 'pictures/play' : `pictures/play-${size}`;
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const URL = `http://localhost:${PORT}/${folder}/index.html`; let errors = 0, n = 0; const problems = [];
fs.rmSync(path.join(here, out), { recursive: true, force: true }); fs.mkdirSync(path.join(here, out), { recursive: true });

const open = async (query) => { const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(120000);
  p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CONSOLE ERROR', m.text().slice(0, 300)); } });
  await p.addInitScript(() => { try { if (!sessionStorage.getItem('played')) { localStorage.removeItem('robotfarm.v1'); sessionStorage.setItem('played', '1'); } } catch (e) { /* no record */ } });
  await p.goto(`${URL}?fx=on&speed=${speed}${query ? '&' + query : ''}`); await p.waitForFunction(() => window.farm && (window.farm.ready || document.querySelector('.world-start')), null, { timeout: 120000 }); return p; };   // a new game first shows the shared title beat (backlog plan 2.2)
// every word on the page that is in sight: is any of it cut by the edge of the window or of its box, or smaller than 14 pixels?
const checkWords = (p, name) => p.evaluate(() => { const bad = [], vw = innerWidth, vh = innerHeight;
  for (const el of document.querySelectorAll('.chip, .trial, .say p, .btn, .plate, .rf-card, .rf-name')) { const st = getComputedStyle(el), r = el.getBoundingClientRect(); if (st.display === 'none' || st.visibility === 'hidden' || +st.opacity === 0 || !r.width || !el.textContent.trim()) continue;
    if (el.classList.contains('plate') && (r.right < 0 || r.left > vw || r.bottom < 0 || r.top > vh)) continue;      // a sign that is out of the picture is not in sight
    const px = parseFloat(st.fontSize); if (px < 14) bad.push(`"${el.textContent.trim().slice(0, 40)}" is ${px} px`);
    if (r.left < -1 || r.right > vw + 1 || r.bottom > vh + 1 || (r.top < -1 && !el.classList.contains('plate'))) bad.push(`"${el.textContent.trim().slice(0, 40)}" goes past the window`);
    if (el.scrollWidth > el.clientWidth + 1 && !el.classList.contains('plate')) bad.push(`"${el.textContent.trim().slice(0, 40)}" is cut`); }
  return bad; }).then((bad) => { for (const b of bad) { problems.push(`${name}: ${b}`); console.log(`   WORDS: ${b}`); } });
const save = async (p, name) => { const file = path.join(here, out, `${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84 }); console.log(`${out}/${name}.jpg`); await checkWords(p, name); };

// the mouse: it finds a target on the page's list of screen positions and moves there in small steps, then presses and releases
const where = (p, name) => p.waitForFunction((q) => window.farm.targets[q], name, { timeout: 60000 }).then((h) => h.jsonValue());
async function click(p, name, { hover = 250 } = {}) { const [x, y] = await where(p, name); await p.mouse.move(x, y, { steps: 8 }); await p.waitForTimeout(hover); await p.mouse.down(); await p.waitForTimeout(70); await p.mouse.up(); return [x, y]; }
const until = (p, fn, arg) => p.waitForFunction(fn, arg, { timeout: 120000 });
const idle = (p, step) => until(p, (s) => window.farm.step === s && !window.farm.busy, step);

// what the farm's brain says about each thing, with the one example "Tomato" (farm/brain.js; checked again here from what the page shows)
const EXPECT = { 'second-tomato': 'Tomato', 'red-apple': 'Tomato', ball: 'Tomato', 'green-tomato': 'not sure' };
const LINES = { 'second-tomato': 'Pip is right.', 'red-apple': 'That is an apple.', ball: 'That is Biscuit\'s ball!', 'green-tomato': 'This one really is a tomato, a green one.' };
async function showTo(p, id, label) {
  await click(p, id); await p.waitForTimeout(900 / speed); await save(p, `${String(++n).padStart(2, '0')}-${label}-held-up`);
  await until(p, () => window.farm.bubble); await p.waitForTimeout(400 / speed); await save(p, `${String(++n).padStart(2, '0')}-${label}-pip-answers`);
  const s = await p.evaluate(() => ({ shown: window.farm.shown, bubble: window.farm.bubble, said: window.farm.said }));
  const got = s.shown.find((x) => x.id === id), want = again ? null : EXPECT[id];
  const bubbleOk = got && (got.answer === 'not sure' ? s.bubble === 'I am not sure.' : s.bubble === `${got.answer}!`), lineOk = s.said.startsWith(LINES[id]);
  if (!bubbleOk || !lineOk || (want && got.answer !== want)) { problems.push(`${id}: Pip said "${s.bubble}" (${got && got.answer}), Florence said "${s.said.slice(0, 60)}"`); console.log(`   CHECK FAILED for ${id}`); }
  else console.log(`   check: ${id} -> "${s.bubble}", and Florence's line agrees`);
  await idle(p, 'show'); }

if (single) {
  for (const at of args.slice(args.indexOf('--at') + 1).filter((a) => !a.startsWith('--'))) { const p = await open(at === 'map' ? '' : `at=${at}`); await p.waitForTimeout(at === 'end' ? 7000 : 2500); await save(p, at); await p.close(); }
} else {
  const p = await open(''), shot = async (name, ms = 600) => { await p.waitForTimeout(ms / speed); await save(p, `${String(++n).padStart(2, '0')}-${name}`); };
  const t0 = Date.now();
  // 0. the title beat over the clouded world: one press on "Start" parts the clouds, and the finished towns appear in turn (backlog plan 2.2)
  if (await p.$('.world-start')) { await shot('title', 1200); const b = await (await p.$('.world-start')).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 8 }); await p.mouse.down(); await p.waitForTimeout(70); await p.mouse.up();
    await shot('clouds-part', 1500); await p.waitForFunction(() => window.farm.ready, null, { timeout: 120000 }); }
  // 1. the world map
  await shot('world-map', 1200);
  { const [x, y] = await where(p, 'fly'); await p.mouse.move(x, y, { steps: 8 }); await shot('fly-button-under-the-pointer', 300); }
  const firstAction = (Date.now() - t0) / 1000;
  await click(p, 'fly', { hover: 50 }); const tFly = Date.now();
  // 2. the flight
  await shot('flight-over-eco-town', 2600);
  await until(p, () => window.farm.said.startsWith('The farm is just ahead')); await shot('flight-the-farm-ahead', 1400);
  await shot('flight-down-to-the-farm', 2300);
  // 3. the landing
  await until(p, () => window.farm.step === 'landing'); await shot('landing-in-the-yard', 700);
  await idle(p, 'tomato'); const flight = (Date.now() - tFly) / 1000 * speed;
  await shot('nell-and-pip', 200);
  // 4. the tomato to Pip's eye; on the other path the child first says it is not a tomato
  const teach = async (words) => { const name = words === 'yes' ? 'this-is-a-tomato' : 'this-is-not-a-tomato';
    await click(p, 'basket-tomato'); await until(p, () => window.farm.step === 'label' && !window.farm.busy); await shot('tomato-at-pips-eye', 300);
    { const [x, y] = await where(p, words); await p.mouse.move(x, y, { steps: 6 }); } await shot(`${name}-under-the-pointer`, 250); await click(p, words, { hover: 50 }); };
  if (again) { await teach('no'); await until(p, () => window.farm.bubble); await shot('pip-answers-from-not-a-tomato', 300); await idle(p, 'tomato'); await shot('teach-pip-again', 300); }
  await teach('yes'); await shot('the-page-flutters-onto-pip', 500); await idle(p, 'show'); await shot('one-example-show-pip-things', 300);
  // 6. four things, in the brief's order of the lines
  await showTo(p, 'second-tomato', 'second-tomato');
  await showTo(p, 'red-apple', 'red-apple');
  await click(p, 'ball'); await p.waitForTimeout(900 / speed); await save(p, `${String(++n).padStart(2, '0')}-ball-held-up`);
  await until(p, () => window.farm.bubble); await shot('ball-pip-says-tomato', 300); await shot('ball-in-the-basket-biscuit-jumps', 1300); await shot('biscuit-takes-the-ball-back', 1500);
  { const s = await p.evaluate(() => ({ shown: window.farm.shown, bubble: window.farm.bubble, said: window.farm.said })); const got = s.shown.find((x) => x.id === 'ball');
    if (!got || (!again && got.answer !== 'Tomato') || !s.said.startsWith(LINES.ball)) { problems.push(`ball: ${JSON.stringify(got)} "${s.said.slice(0, 50)}"`); console.log('   CHECK FAILED for ball'); } else console.log('   check: ball -> "Tomato!", and Florence\'s line agrees'); }
  await idle(p, 'show'); await shot('pip-needs-more-examples-appears', 900);
  await showTo(p, 'green-tomato', 'green-tomato');
  // the match card for the ball, opened by clicking it again
  await click(p, 'ball'); await shot('match-card-for-the-ball', 700); await click(p, 'ball'); await p.waitForTimeout(400);
  if (again) { await click(p, 'red-apple'); await shot('match-card-for-the-apple', 700); await p.mouse.click(Math.round(W * 0.5), Math.round(H * 0.15)); await p.waitForTimeout(400); }
  // 7. the badge
  await click(p, 'go'); await idle(p, 'emblem'); await shot('nell-holds-up-the-badges', 600);
  { const [x, y] = await where(p, 'badge-bee'); await p.mouse.move(x, y, { steps: 8 }); } await shot('bee-badge-under-the-pointer', 300);
  await click(p, 'badge-bee', { hover: 50 }); await shot('bee-snaps-onto-pip', 700);
  await until(p, () => window.farm.phase === 'flag'); await shot('the-flag-runs-up-the-team-comes', 1700);
  await until(p, () => window.farm.step === 'end' && !window.farm.busy); await shot('grandad-joe-calls', 1200);
  if (again) { await click(p, 'badge-leaf'); await until(p, () => window.farm.phase === 'flag'); await shot('changed-to-the-leaf', 900); await until(p, () => !window.farm.busy); await shot('leaf-back-in-the-yard', 900); }
  // 8. the end
  await until(p, () => window.farm.targets.go); await shot('go-to-the-farm-map', 300);
  await click(p, 'go'); await shot('finished-play-again', 1500);
  const record = await p.evaluate(() => window.farm.record()), counts = await p.evaluate(() => window.farm.counts);
  if (again) { await click(p, 'go'); await p.waitForFunction(() => window.farm && window.farm.ready && window.farm.step === 'map', null, { timeout: 120000 }); await shot('played-again-the-map-at-twice-the-speed', 800);
    console.log('record kept after Play again:', await p.evaluate(() => window.farm.record())); }
  console.log('\nrecord robotfarm.v1:', record);
  console.log('the four counts:');
  console.log(`  presses that only move the story on: ${counts.moveOn} (the brief expects 3)`);
  console.log(`  real decisions: ${counts.decisions} (at least 5)`);
  console.log(`  longest wait: ${counts.longestWait} seconds (at most 12; the flight from the press to the first click in the yard took ${flight.toFixed(1)} seconds here)`);
  console.log(`  first action: the "Fly to Robot Farm" button is there ${counts.firstAction} seconds after the map opens (this run pressed it after ${firstAction.toFixed(1)} seconds of looking); the first click in the yard is possible ${counts.firstAfterLanding} seconds after the taxi touches down`);
  await p.close();
  // the contact sheet: every picture of this run, small, in order
  const files = fs.readdirSync(path.join(here, out)).filter((f) => /^\d\d-.*\.jpg$/.test(f)).sort();
  const sheet = await browser.newPage({ viewport: { width: 1600, height: 400 } });
  await sheet.setContent(`<body style="margin:0;background:#1f2a44;font:600 14px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:6px">${files.map((f) => `<figure style="margin:0"><img style="width:100%;display:block" src="data:image/jpeg;base64,${fs.readFileSync(path.join(here, out, f)).toString('base64')}"><figcaption style="padding:3px 2px">${f}</figcaption></figure>`).join('')}</div></body>`);
  await sheet.waitForTimeout(500); await sheet.screenshot({ path: path.join(here, out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log(`${out}/sheet.jpg`);
}
console.log(`\npage errors: ${errors}; problems: ${problems.length}`); for (const q of problems) console.log('  ' + q);
await browser.close(); srv.close();
