// Plays Weed Hunt along the brief's sample path with the real mouse, and proves the story (BUILDER-RULES.md section 6).
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs [--again] [--size 1024x768] [--at result]
// It serves docs/redesign on port 8813 and stops its own server. It never calls a function of the game: it reads window.farm for the step,
// the counts, the record and the screen places of the targets, and then moves, presses and releases the mouse at pixel positions.
// Sample path: tag the six sunny plants rightly; send Digby down both rows; open the match card of the muddy lettuce; change the tags to the
// twelve of the second result; run again; finish. It saves a numbered picture of every step in pictures/play/ (or play-<size>/ or play-again/),
// prints every page error, the record and the four counts, and at each result checks that Florence's numbers equal the stakes.
// --again starts with the ready-made record already stored (a child coming back). --at <name> opens ?at=<name> and saves one picture.
import { fast, picsOr } from '../../farm/fast.mjs';
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const arg = (n, d = null) => { const i = process.argv.indexOf(n); return i < 0 ? d : process.argv[i + 1] || true; };
const AGAIN = process.argv.includes('--again'), SIZE = arg('--size', '1280x720'), AT = arg('--at'), [W, H] = SIZE.split('x').map(Number), PORT = +process.env.PORT || 8813;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const p = await fast(await b.newPage({ viewport: { width: W, height: H } })); const errors = [];
p.on('pageerror', (e) => { errors.push(e.message); console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors.push(m.text()); console.log('CONSOLE', m.text()); } });
const outDir = picsOr(path.join(here, 'pictures', SIZE === '1280x720' ? (AGAIN ? 'play-again' : 'play') : `play-${SIZE}`));
fs.mkdirSync(outDir, { recursive: true }); for (const f of fs.readdirSync(outDir)) if (f.endsWith('.jpg')) fs.unlinkSync(path.join(outDir, f));
let n = 0, fails = 0; const shot = async (name) => { n++; const f = path.join(outDir, `${String(n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86 }); console.log('  picture', path.basename(f));
  // no words may be cut off: Florence's band, the buttons, the bubbles and the labels must show all of their words
  const cut = await p.evaluate(() => [...document.querySelectorAll('.say, .btn, .bub, .stake b, .markrow, .count, .rf-card p')].filter((e) => { if (!e.offsetParent) return false; if (!e.classList.contains('btn')) return true; const q = document.createRange(); q.selectNodeContents(e); const w = q.getBoundingClientRect(), r = e.getBoundingClientRect(); return w.right > r.right + 1 || w.left < r.left - 1 || w.bottom > r.bottom + 1 || w.top < r.top - 1; })   /* a button by its words, because the turning outline is larger than its button */
    .filter((e) => (e.scrollHeight > e.clientHeight + 2 || (!e.classList.contains('bub') && e.scrollWidth > e.clientWidth + 2))).map((e) => `${e.className}: ${e.innerText.slice(0, 40)}`)
    .concat([...document.querySelectorAll('button, .say, .count')].filter((e) => e.offsetParent).filter((e) => { const r = e.getBoundingClientRect(); return r.bottom > innerHeight + 1 || r.right > innerWidth + 1 || r.top < -1 || r.left < -1; }).map((e) => `off the screen: ${e.innerText.slice(0, 30)}`)));
  // nothing that can be clicked may sit over the corner label
  const over = await p.evaluate(() => { const n = document.getElementById('chipN'), c = n && (n.closest('.chip') || n.parentElement); if (!c) return []; const a = c.getBoundingClientRect(); return [...document.querySelectorAll('button')].filter((b) => b.offsetParent).filter((b) => { const r = b.getBoundingClientRect(); return r.left < a.right && r.right > a.left && r.top < a.bottom && r.bottom > a.top; }).map((b) => b.innerText.slice(0, 30)); });
  if (cut.length) { fails++; console.log(`FAIL words cut off in ${path.basename(f)}: ${cut.join(' | ')}`); } if (over.length) { fails++; console.log(`FAIL a button over the corner label in ${path.basename(f)}: ${over.join(' | ')}`); } };
const T = () => p.evaluate(() => window.farm.targets()), step = () => p.evaluate(() => window.farm.step);
const until = async (fn, what, sec = 40) => { const t0 = Date.now(); while (Date.now() - t0 < sec * 1000) { if (await p.evaluate(fn)) return true; await p.waitForTimeout(150); } console.log(`FAIL waiting for ${what}`); fails++; return false; };
const pause = (ms) => p.waitForTimeout(ms);
const xy = (t) => (t ? [t[0], t[1]] : null);
async function moveTo([x, y], steps = 12) { await p.mouse.move(x, y, { steps }); }
async function click(at, why) { if (!at) { console.log(`FAIL no place to click for ${why}`); fails++; return; } await moveTo(at); await pause(200); await p.mouse.down(); await pause(70); await p.mouse.up(); await pause(300); }
const t0 = Date.now(); const secs = () => ((Date.now() - t0) / 1000).toFixed(1);

const url = `http://localhost:${PORT}/concepts/robot-farm/levels/2-weed-hunt/index.html?fx=on${AT ? `&at=${AT}` : ''}`;
await p.addInitScript((again) => { try { if (!again) localStorage.removeItem('robotfarm.v1'); } catch (e) { /* none */ } }, AGAIN);
await p.goto(url); await p.waitForFunction(() => window.farm, null, { timeout: 60000 });
if (AT) { await pause(9000); await shot(`at-${AT}`); await b.close(); srv.close(); process.exit(0); }
// (backlog plan 4.2) the three instruction pages: "Next", "Next" and the last page's own button
async function readPages(why) { const tS = Date.now(); while (Date.now() - tS < 60000) { const st = await p.evaluate(() => { const b = document.querySelector('[data-instruct=next], [data-instruct=last]'), s = document.querySelector('[data-instruct=showme]');
    const c = (e) => { if (!e || !e.offsetWidth) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; }; return { on: !!document.body.dataset.instruct, next: c(b), showme: c(s) }; });
  if (!st.on) return; if (st.next) { await pause(500); await click(st.next, `${why}: Next`); await pause(700); } else if (st.showme) { await click(st.showme, `${why}: Show me`); await pause(4000); } else await pause(300); }
  console.log(`FAIL the pages of ${why} did not end`); fails++; }
await until(() => document.body.dataset.instruct === 'on', 'the first page', 40); await pause(900); await shot('first-page'); await readPages('the opening');
await until(() => window.farm.mode() === 'tag' && !window.farm.busy(), 'the tag step', 20); await pause(900);
await shot('opens');

// tag one plant: hover (Kit speaks), click, then press Keep or Pull in the chooser
async function tag(key, label, picture) {
  let t = await T(); const at = xy(t[`plant:${key}`]); if (at && /^2:/.test(key)) at[1] -= 24;   /* the leaves, because the foot of a plant in row 2 is behind row 1 (as in game/play.mjs) */ if (!at) { console.log(`FAIL plant ${key} is not clickable`); fails++; return; }
  await moveTo(at); await pause(700); if (picture) await shot(`${picture}-hover`);
  await click(at, key); await until(() => { const q = window.farm.targets(); return !!(q.keep || q.changeTag); }, `the choices of ${key}`, 30); await pause(250); t = await T();   // it waits for the choices themselves, because a slow machine shows them late
  const role = t.keep ? (label === 'Keep' ? 'keep' : 'pull') : 'changeTag'; if (picture) await shot(`${picture}-chooser`);
  await click(xy(t[role]), `${label} for ${key}`); await until(() => { const q = window.farm.targets(); return !(q.keep || q.changeTag); }, `the choices of ${key} to close`, 30); await pause(500);
}
// checks that every number in Florence's sentence equals the stakes
async function checkNumbers(name) {
  const say = await p.evaluate(() => window.farm.say()), st = await p.evaluate(() => window.farm.stakes()), shown = await p.evaluate(() => window.farm.shown());
  const num = (re) => { const m = say.match(re); return !m ? null : m[1] === 'no' ? 0 : +m[1]; };
  const said = [num(/pulled (\d+|no) crops? by mistake/), num(/left (\d+|no) weeds? behind/), num(/asked Kit about (\d+|no) plants?/)];
  const right = num(/got (\d+) of 18/);
  /* since the backlog round Florence gives only the number right, so the other numbers are checked only when she says them */ const ok = said.every((v, i) => v === null || v === st[i]) && (right === null || right === shown.right);
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}: Florence "${say}" | stakes ${st.join(', ')} | shown ${JSON.stringify(shown)} | marks ${(await p.evaluate(() => window.farm.marks())).join(', ')}`); if (!ok) fails++;
}
async function run(label) {
  let t = await T(); await click(xy(t.send3), 'send3'); console.log(`  ${secs()}s sent down row 3`);
  await pause(2600); await shot(`${label}-row3`);
  // (backlog plan 4.3) one press sends Digby down both test rows
  await until(() => window.farm.step === 'row4', 'row 4', 40); await pause(2200); await shot(`${label}-row4`);
  await until(() => window.farm.mode() === 'result' && !window.farm.busy() && document.querySelector('[data-role=finish]'), 'the result', 60); await pause(600);
  await shot(`${label}-result`); await checkNumbers(label);
}

// first try: the six sunny plants, rightly labelled
await tag('1:6', 'Keep', 'tag1'); await tag('1:7', 'Keep'); await tag('1:8', 'Keep', 'tag3');
await tag('2:6', 'Pull'); await tag('2:7', 'Pull'); await tag('2:8', 'Pull', 'tag6');
await run('try1');
// the match card of the muddy lettuce, which Digby pulled
let t = await T(); const lettuce = Object.keys(t).find((k) => k === 'why:3:5') || Object.keys(t).find((k) => /^why:3:[345]$/.test(k)); if (!lettuce) { console.log('FAIL no muddy crop has a ring'); fails++; }
else { await moveTo(xy(t[lettuce])); await pause(500); await click(xy(t[lettuce]), 'muddy lettuce'); await pause(900); await shot('card-muddy-lettuce'); console.log('  card:', await p.evaluate(() => window.farm.card)); }
// change the tags: back to step 2 with the tags kept
t = await T(); await click(xy(t.change), 'change'); await pause(1000); await shot('put-back');
await until(() => window.farm.mode() === 'tag' && !window.farm.busy(), 'the tag step again', 20); await pause(500); await shot('tags-kept');
// second try: the twelve tags of the second result
await tag('3:9', 'Keep', 'pumpkin'); await tag('1:3', 'Keep'); await tag('1:4', 'Keep'); await tag('2:3', 'Pull'); await tag('2:0', 'Pull'); await tag('1:0', 'Keep', 'tag12');
console.log('  tags:', (await p.evaluate(() => window.farm.tags())).join(' '));
await run('try2');
// the earlier try can be shown again
t = await T(); if (t.try0) { await click(xy(t.try0), 'try 1'); await pause(1200); await shot('try1-again'); t = await T(); await click(xy(t.try1), 'try 2'); await pause(1200); } else { console.log('FAIL no button for the earlier try'); fails++; }
// finish
t = await T(); await click(xy(t.finish), 'finish');
// (the engagement round, RF-5) the giant weed is pulled out by hand before the end picture
if (await until(() => !!window.farm.targets().giant, 'the giant weed', 40)) { await pause(900); const g = (await T()).giant; /* no picture first: Digby pulls after 8 seconds of waiting */ if (g) { await moveTo([g[0], g[1]]); await p.mouse.down(); await pause(80); await moveTo([g[0], g[1] - 160]); await pause(80); await p.mouse.up(); } await pause(500); await shot('the-giant-weed-is-out'); }
await pause(2200); await shot('end');
await until(() => window.farm.step === 'end' && !window.farm.busy(), 'the end', 60); await pause(1500); await shot('end-settled');
console.log(`  careful play took ${secs()} s`);
console.log('RECORD', await p.evaluate(() => window.farm.record()));
console.log('COUNTS', JSON.stringify(await p.evaluate(() => window.farm.counts)));
console.log('DECISIONS', (await p.evaluate(() => window.farm.decisions)).length);
console.log(errors.length ? `${errors.length} page errors` : 'no page errors', '|', fails ? `${fails} FAILS` : 'no fails');
await b.close(); srv.close();
