// Plays Training Table along the brief's sample path with the real mouse, and proves the story (BUILDER-RULES.md section 6).
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs [--again] [--size 1024x768] [--at result]
// It serves docs/redesign on port 8842 and stops its own server. It never calls a function of the game: it reads window.farm for the step,
// the counts, the record and the screen places of the targets, and then moves, presses and releases the mouse at pixel positions.
// It saves a numbered picture of every step in pictures/play/ (or pictures/play-<size>/), prints every page error, the record and the four
// counts, and at every result checks that each number in Florence's sentence equals the signs on the crates. --at <name> saves one picture.
import { fast, picsOr } from '../../farm/fast.mjs';
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const arg = (n, d = null) => { const i = process.argv.indexOf(n); return i < 0 ? d : process.argv[i + 1] || true; };
const AGAIN = process.argv.includes('--again'), SIZE = arg('--size', '1280x720'), AT = arg('--at'), [W, H] = SIZE.split('x').map(Number), PORT = +process.env.PORT || 8842;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const p = await fast(await b.newPage({ viewport: { width: W, height: H } })); const errors = [];
p.on('pageerror', (e) => { errors.push(e.message); console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors.push(m.text()); console.log('CONSOLE', m.text()); } });
const folder = path.relative(root, here).split(path.sep).join('/'), outDir = picsOr(path.join(here, 'pictures', SIZE === '1280x720' ? (AGAIN ? 'play-again' : 'play') : `play-${SIZE}`));
fs.mkdirSync(outDir, { recursive: true }); for (const f of fs.readdirSync(outDir)) if (f.endsWith('.jpg')) fs.unlinkSync(path.join(outDir, f));
let n = 0, fails = 0; const shot = async (name) => { n++; const f = path.join(outDir, `${String(n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86 }); console.log('  picture', path.basename(f)); };
const T = () => p.evaluate(() => window.farm.targets()), step = () => p.evaluate(() => window.farm.step);
const until = async (fn, what, sec = 40) => { const t0 = Date.now(); while (Date.now() - t0 < sec * 1000) { if (await p.evaluate(fn)) return true; await p.waitForTimeout(150); } console.log(`FAIL waiting for ${what}`); fails++; return false; };
const pause = (ms) => p.waitForTimeout(ms);
async function moveTo([x, y], steps = 12) { await p.mouse.move(x, y, { steps }); }
async function click(xy, why) { if (!xy) { console.log(`FAIL no place to click for ${why}`); fails++; return; } await moveTo(xy); await pause(180); await p.mouse.down(); await pause(70); await p.mouse.up(); await pause(260); }
async function drag(from, to, why) { if (!from || !to) { console.log(`FAIL no place for ${why}`); fails++; return; } await moveTo(from); await pause(150); await p.mouse.down(); await pause(90); await moveTo([(from[0] + to[0]) / 2, Math.min(from[1], to[1]) - 30], 10); await moveTo(to, 10); await pause(140); await p.mouse.up(); await pause(420); }
// puts a tomato from the crate onto a heading: by dragging, or by a click on the tomato and a click on the heading
async function put(id, label, how = 'drag') { const t = await T(); const from = t.tray[id], to = t.headings[label]; if (!from) { console.log(`FAIL ${id} is not in the crate`); fails++; return; } if (how === 'drag') await drag(from, to, id); else { await click(from, id); await click(to, label); }
  const done = (await T()).pages[id]; if (!done) { console.log(`FAIL ${id} did not reach the book by ${how} (from ${from} to ${to})`); fails++; } }
async function back(id, how = 'drag') { const t = await T(); const from = t.pages[id]; if (!from) { console.log(`FAIL ${id} is not in the book`); fails++; return; } if (how === 'drag') await drag(from, t.trayZone, id); else { await click(from, id); await click(t.trayZone, 'crate'); }
  if ((await T()).pages[id]) { console.log(`FAIL ${id} did not leave the book by ${how}`); fails++; } }
async function check(label) {
  const r = await p.evaluate(() => ({ say: document.getElementById('say').innerText, signs: document.getElementById('signs').innerText, res: window.farm.result && window.farm.result.counts }));
  const signs = [...r.signs.matchAll(/(\d+) right, (\d+) wrong/g)].map((m) => [+m[1], +m[2]]), asked = +((r.signs.match(/Ask Grandad Joe: (\d+)/) || [])[1]);
  const right = signs.reduce((a, s) => a + s[0], 0), wrong = signs.reduce((a, s) => a + s[1], 0);
  const m = r.say.match(/sorted (\d+) of (\d+) tomatoes into the right crate, put (\d+) in the wrong crate, and asked Grandad Joe about (\d+)/) || r.say.match(/Now Pip sorted (\d+) of (\d+)/);
  const ok = m && +m[1] === right && (m[3] === undefined || (+m[3] === wrong && +m[4] === asked)) && +m[2] === right + wrong + asked;
  console.log(`  ${label}: Florence "${r.say.split('\n')[0]}" / signs ${right} right, ${wrong} wrong, ${asked} asked -> ${ok ? 'they agree' : 'THEY DIFFER'}`); if (!ok) fails++;
}
const goBtn = async () => (await T()).go, actBtn = async () => (await T()).act;
// the shared instruction pages (backlog plan 10): presses "Next" on each page and the last page's own button; on a page that waits for the child it
// presses "Show me" first. Resolves when the run has ended
async function readPages(why) { const t0 = Date.now(); while (Date.now() - t0 < 60000) { const st = await p.evaluate(() => { const b = document.querySelector('[data-instruct=next], [data-instruct=last]'), s = document.querySelector('[data-instruct=showme]');
    const c = (e) => { if (!e || !e.offsetWidth) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; }; return { on: !!document.body.dataset.instruct, next: c(b), showme: c(s) }; });
  if (!st.on) return; if (st.next) { await pause(500); await click(st.next, `${why}: Next`); await pause(700); } else if (st.showme) { await click(st.showme, `${why}: Show me`); await pause(4000); } else await pause(300); }
  console.log(`FAIL the pages of ${why} did not end`); fails++; }
const t0 = Date.now();
try {
  await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=on${AT ? `&at=${AT}` : ''}`); await p.waitForFunction(() => window.ready, null, { timeout: 60000 });
  if (AT) { await pause(2500); await shot(`at-${AT}`); throw 'done'; }
  await until(() => window.farm.step === 'fill' && document.body.dataset.instruct === 'on', 'the first page'); await shot('first-page'); await readPages('part one');
  await until(() => window.farm.step === 'fill', 'the crate to settle'); await shot('open');
  // the first book: six of the same ripe tomato, one green and one brown, half dragged and half by click-then-click
  const t = await T(); await moveTo(t.tray['mouldy-medium']); await pause(700); await shot('joe-names-a-tomato');
  for (const [i, id] of ['ripe1', 'ripe2', 'ripe3', 'ripe4'].entries()) await put(id, 'Ripe', i % 2 ? 'click' : 'drag');
  await shot('three-pages-and-the-belt-button');
  for (const [i, id] of ['ripe5', 'ripe6'].entries()) await put(id, 'Ripe', i % 2 ? 'click' : 'drag');
  await put('green-medium', 'Not ripe yet', 'click'); await put('brown-medium', 'Rotten', 'drag'); await shot('book-full');
  await click(await actBtn(), 'Start the belt'); await pause(4000); await shot('belt-running');
  await until(() => window.farm.step === 'result' && window.farm.shown, 'the first result'); await pause(600); await shot('first-result'); await check('first result');
  const mould = (await T()).results.find((r) => r.wrong && (r.id === 'b6' || r.id === 'b12')); await click(mould && mould.xy, 'a mouldy tomato'); await pause(500); await shot('match-card-mouldy');
  const asked = (await T()).results.find((r) => r.asked); await click(asked && asked.xy, 'a tomato on the plank'); await pause(400); await shot('match-card-plank');
  // change the examples to the good book, and run again at twice the speed
  await click(await actBtn(), "Change Pip's examples"); await until(() => window.farm.step === 'fill', 'the book again');
  for (const [i, id] of ['ripe2', 'ripe3', 'ripe4', 'ripe5', 'ripe6'].entries()) await back(id, i % 2 ? 'click' : 'drag');
  await put('ripe-small', 'Ripe', 'drag'); await put('ripe-big', 'Ripe', 'click'); await put('half-medium', 'Not ripe yet', 'drag'); await put('mouldy-medium', 'Rotten', 'click'); await put('green-small', 'Not ripe yet', 'drag');
  await shot('good-book'); await click(await actBtn(), 'Start the belt'); await pause(1500); await shot('belt-twice-as-fast');
  await until(() => window.farm.step === 'result' && window.farm.shown, 'the second result'); await pause(600); await shot('second-result'); await check('second result');
  if (AGAIN) { const tr = (await T()).tries; await click(tr[0], 'First try'); await pause(800); await shot('first-try-shown-again'); await check('first try shown again'); await click((await T()).tries[1], 'Second try'); await pause(800); }
  // part two: the Midnight tomatoes
  await click(await goBtn(), 'Go on to the new crate'); await until(() => document.body.dataset.instruct === 'on', 'Nell and the new crate'); await pause(500); await shot('nell-brings-midnight');
  await readPages('part two'); await pause(3500); await shot('purple-belt');   // the last page's button starts the belt
  await until(() => window.farm.step === 'purple-result' && window.farm.shown, 'the purple result'); await pause(500); await shot('purple-result'); await check('purple result');
  const purple = (await T()).results.find((r) => r.wrong && /^p[1-4]$/.test(r.id)); await click(purple && purple.xy, 'a purple tomato'); await pause(500); await shot('match-card-purple');
  await until(() => window.farm.step === 'pages' && Object.keys(window.farm.targets().tray).length === 6, 'four more pages', 20); await pause(1200); await shot('four-more-pages');
  await put('m1', 'Ripe', 'drag'); await put('m5', 'Rotten', 'click'); await shot('two-new-pages');
  await click(await actBtn(), 'Start the belt'); await until(() => window.farm.step === 'purple-result-2' && !document.getElementById('act').hidden, 'the last result'); await pause(600); await shot('purple-result-again'); await check('second purple result');
  if (AGAIN) { await click(await actBtn(), 'Change the new examples'); await until(() => window.farm.step === 'pages', 'the new pages again'); await back('m5', 'drag'); await put('m3', 'Ripe', 'drag'); await put('m6', 'Rotten', 'click'); await shot('changed-new-examples');
    await click(await actBtn(), 'Start the belt'); await until(() => window.farm.step === 'purple-result-2' && !document.getElementById('act').hidden, 'the third purple result'); await pause(600); await shot('purple-result-third'); await check('third purple result'); }
  // part three: Kit's peppers (backlog plan 3.2): two pages, Kit's book, the belt, a wrong pepper's card, two swaps, the belt again
  await click(await goBtn(), "Go on to Kit's peppers"); await until(() => document.body.dataset.instruct === 'on', 'Kit and his pages'); await pause(600); await shot('kit-brings-peppers');
  await readPages('part three'); await until(() => window.farm.step === 'peppers', "Kit's book"); await pause(800); await shot('kits-book');
  await click(await actBtn(), 'Start the belt'); await until(() => window.farm.step === 'pepper-result' && window.farm.shown, 'the pepper result'); await pause(600); await shot('pepper-result');
  const pep = (await T()).results.find((r) => r.wrong); await click(pep && pep.xy, 'a wrong pepper'); await pause(500); await shot('match-card-pepper');
  await click(await actBtn(), "Change Pip's examples"); await until(() => window.farm.step === 'swap', 'the swapping');
  for (const [pg, sp] of [['k1', 's1'], ['k4', 's3']]) { await click((await T()).pages[pg], `page ${pg}`); await pause(600); await click((await T()).tray[sp], `spare ${sp}`); await pause(900); }
  await shot('two-swaps'); await click(await actBtn(), 'Start the belt'); await until(() => window.farm.step === 'pepper-result' && window.farm.shown, 'the second pepper result'); await pause(600); await shot('pepper-result-again');
  await click(await goBtn(), 'Finish'); await until(() => window.farm.step === 'end', 'the end'); await pause(4500); await shot('end');
} catch (e) { if (e !== 'done') { console.log('FAIL', String(e).split('\n')[0]); fails++; } }
const out = await p.evaluate(() => ({ counts: window.farm.counts, record: window.farm.record(), step: window.farm.step })).catch(() => ({}));
console.log('record', JSON.stringify(out.record)); console.log(`counts: moveOn ${out.counts && out.counts.moveOn}, decisions ${out.counts && out.counts.decisions}, longestWait ${out.counts && out.counts.longestWait} s, firstAction ${out.counts && out.counts.firstAction} s`);
console.log(`careful play took ${((Date.now() - t0) / 1000).toFixed(0)} s; page errors ${errors.length}; failures ${fails}`);
await b.close(); srv.close(); process.exitCode = fails || errors.length ? 1 : 0;
