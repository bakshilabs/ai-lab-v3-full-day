// Plays Pick the Line-up whole with a real mouse, as BRIEF.md's sample path says, saves a picture at every step and makes a contact sheet.
// Run it by full path with the Mac's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs run-1                 the whole play at 1280 by 720
//   NODE_PATH=... node <this folder>/play.mjs run-2 --size 1366x768 --at page-1,round1,why,question,end                     single steps (?at=) at another size
//   NODE_PATH=... node <this folder>/play.mjs run-3 --at round1                                                             one test picture
// The first word is the new folder under pictures/ (a new run always writes to a new folder). It serves docs/redesign itself, on port 8907, or on
// 8902 if 8907 is taken, or on any free port, and stops the server at the end. --back also opens the level a second time and uses the skip.
// --port=N gives another port to try first; --no-glow leaves the glow out, for a machine with no graphics card.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
async function listen(port) { return new Promise((res) => { const bad = () => res(false); srv.once('error', bad); srv.listen(port, () => { srv.off('error', bad); res(true); }); }); }
const ASKED = +((process.argv.find((a) => a.startsWith('--port=')) || '--port=8907').slice(7)); let PORT = ASKED; if (!(await listen(ASKED))) { PORT = 8902; if (!(await listen(8902))) { await listen(0); PORT = srv.address().port; } }
console.log('serving on port', PORT);

const args = process.argv.slice(2), run = args[0] && !args[0].startsWith('--') ? args.shift() : `run-${Date.now()}`;
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const [W, H] = (opt('--size') || '1280x720').split('x').map(Number), ATS = opt('--at') ? opt('--at').split(',') : null, BACK = args.includes('--back');
const out = path.join(here, 'pictures', run); if (fs.existsSync(out)) { console.log('the folder', run, 'is there already; choose a new name'); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const shots = []; let errors = 0, n = 0;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: { width: W, height: H } });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function open(q = '') { const p = await ctx.newPage(); p.setDefaultTimeout(300000);   /* a slow page is not a fault */
  p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (/needs both a why and a clue/.test(m.text()) && !/lineup\./.test(m.text())) return; if (m.type() === 'error' || m.type() === 'warning') console.log('CON', m.type(), m.text().slice(0, 300)); if (m.type() === 'error') errors++; });
  await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=${process.argv.includes('--no-glow') ? 'off' : 'on'}${q}`); await p.waitForFunction(() => window.fest && document.querySelector('#say p'), null, { timeout: 180000 }); await sleep(1500); return p; }
async function shot(p, name) { n++; const file = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84 }); shots.push(file);
  const words = await p.evaluate(() => document.querySelector('#say') ? document.querySelector('#say').innerText.replace(/\s+/g, ' ') : ''); console.log(path.basename(file), Math.round(fs.statSync(file).size / 1024) + ' KB', '|', words.slice(0, 160)); }
const until = async (p, fn, arg = null, ms = 180000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 100 });
const T = (p) => p.evaluate(() => window.fest.targets());
async function press(p, sel) { const el = await p.waitForSelector(sel, { state: 'visible', timeout: 180000 }); await sleep(250); await el.click(); await sleep(300); }
const pressHold = (p) => press(p, '[data-instruct="hold"]');
const pressNext = (p) => press(p, '[data-instruct="next"]');
// the act can be decided in round play, and on the second instruction page (phase 'try'), where the child's first action is made
async function ready(p) { await until(p, () => (window.fest.phase === 'play' || window.fest.phase === 'try') && window.fest.cur() && !document.querySelector('.rail.rnot').hidden && !document.querySelector('.rail.rnot').disabled); await sleep(400); }
// one action on the act on the turntable: a fling with the mouse, or a press on one of the rail buttons
async function act(p, did, how = 'button', o = {}) { await ready(p); const before = await p.evaluate(() => window.fest.record() ? 0 : 0); void before;
  const t = await T(p), who = await p.evaluate(() => window.fest.cur());
  if (how === 'fling') { const dx = did === 'more' ? 220 : -220, d0 = await p.evaluate(() => window.fest.counts.decisions);
    // on a slow machine (a few pictures a second) a fling can start before the act stands where its box says; then the level rightly takes no decision.
    // So check that the fling was taken, and if it was not, wait for the act to be ready again and fling once more, slowly; a second miss stops the path
    for (let k = 0; k < 2; k++) { const a = k ? (await T(p)).act : t.act, pause = k ? 120 : 25; if (k) { await ready(p); await sleep(1500); }
      await p.mouse.move(a.x, a.y); await sleep(k ? 300 : 0); await p.mouse.down(); for (let i = 1; i <= 12; i++) { await p.mouse.move(a.x + dx * i / 12, a.y + (i % 3) - 1); await sleep(pause); }
      if (o.mid && !k) await shot(p, o.mid); await p.mouse.up();
      const took = await until(p, (n) => window.fest.counts.decisions > n, d0, 8000).then(() => true, () => false); if (took) break;
      if (k) throw new Error(`the fling ${did} on ${who} was not taken, twice`); console.log('   the fling was not taken on a slow page; flinging again'); } }
  else { const b2 = t[did]; await p.mouse.move(b2.x, b2.y, { steps: 6 }); await sleep(150); await p.mouse.click(b2.x, b2.y); }
  console.log('  ', who, did, how); await sleep(500); }
// a held page comes after the act has gone off the turntable: on a slow machine that takes longer than the short look below, so first wait while the level
// is busy, and when the level says it is holding, wait for its button as long as any other press
async function heldIfAny(p, name, ms = 2500) { await until(p, () => window.fest.phase !== 'busy', null, 180000).catch(() => {});
  const isHeld = await p.evaluate(() => window.fest.phase === 'held').catch(() => false); if (isHeld) ms = Math.max(ms, 60000);
  try { await p.waitForSelector('[data-instruct="hold"]', { state: 'visible', timeout: ms }); if (name) await shot(p, name); await pressHold(p); return true; } catch (e) { return false; } }

try {
  if (ATS) { for (const at of ATS) { let done = false; for (let k = 1; k <= 3 && !done; k++) { try { const p = await open(`&at=${at}`); await sleep(at === 'end' || at === 'question' || at === 'jars' ? 4500 : 3500); await shot(p, `${at}-${W}x${H}`); await p.close(); done = true; } catch (e) { console.log(at, 'attempt', k, 'failed:', e.message.split('\n')[0]); } } } }
  else {
    const p = await open();
    // the two instruction pages
    await shot(p, 'page-1'); await pressNext(p); await shot(p, 'page-2'); await press(p, '[data-instruct="back"]'); await pressNext(p);
    console.log('   frames in one second:', await p.evaluate(() => new Promise((r) => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 1000) requestAnimationFrame(f); else r(n); }; requestAnimationFrame(f); })));
    const sm0 = Date.now(); await press(p, '[data-instruct="showme"]'); await sleep(1600); await shot(p, 'show-me'); await until(p, () => !!document.querySelector('[data-instruct="last"], [data-instruct="next"]'), null, 180000);
    console.log('   "Show me" ended after', Math.round((Date.now() - sm0) / 100) / 10, 'seconds');
    // the child sends the drummer off to the right on page 2, with the mouse
    await act(p, 'more', 'fling', { mid: 'fling-drummer' }); await sleep(900); await shot(p, 'page-2-sent');
    await press(p, '[data-instruct="last"]'); await heldIfAny(p, 'first-more');
    // round 1, as result 2: more on acts 1, 2 and 6; one Watch again on the tuba; one Take that back
    await act(p, 'more', 'button');                                   // the Pizza Wheel
    await act(p, 'not', 'fling'); await heldIfAny(p, 'first-not');     // the Goal Wall
    await act(p, 'not', 'button'); await shot(p, 'round1');            // the Pixel Tent
    await act(p, 'not', 'button'); await ready(p); await shot(p, 'before-takeback');   // the Pottery Wheel
    await press(p, '.shelf .btn.back'); await ready(p); await shot(p, 'took-back');
    await act(p, 'not', 'button');                                    // the Pottery Wheel again
    await act(p, 'again', 'button'); await heldIfAny(p, 'first-again'); // the tuba, watched again
    await act(p, 'more', 'fling');                                    // the tuba
    for (let i = 0; i < 4; i++) await act(p, 'not', i % 2 ? 'fling' : 'button');
    await until(p, () => !!document.querySelector('#tray .btn.sun')); await sleep(1200); await shot(p, 'jars');
    await press(p, '#tray .btn.sun'); await heldIfAny(p, 'queue', 15000);
    // round 2
    await ready(p); const t = await T(p); await p.mouse.click(t.line.x, t.line.y); await sleep(900); await shot(p, 'why'); await p.mouse.click(Math.round(W * 0.5), H - 30); await sleep(500);
    await act(p, 'more', 'button'); await act(p, 'more', 'fling'); await ready(p); await shot(p, 'round2');
    const d = (await T(p)).door; console.log('   far door', Object.keys(d)); const sport = d.sport || Object.values(d)[0];
    await p.mouse.click(sport.x, sport.y); await heldIfAny(p, 'far-door', 20000); await sleep(4500); await shot(p, 'called-in');
    await act(p, 'more', 'button'); await act(p, 'not', 'button'); await act(p, 'more', 'fling'); await act(p, 'more', 'button');
    await until(p, () => window.fest.phase === 'question'); await sleep(1500); await shot(p, 'question');
    // a wrong token first (a turned-away hand), then a heart on music
    let tk = (await T(p)).tokens; const wrong = tk.find((x) => x.did === 'not'); await p.mouse.click(wrong.x, wrong.y); await sleep(1800); await shot(p, 'question-wrong');
    tk = (await T(p)).tokens; const right = tk.find((x) => x.did === 'more' && x.kind === 'music'); await p.mouse.click(right.x, right.y); await sleep(2600); await shot(p, 'question-right');
    // start again, and like one act of every kind
    await press(p, '#tray .btn.sun'); await heldIfAny(p, 'start-again', 15000);
    for (let i = 0; i < 10; i++) await act(p, i < 5 ? 'more' : 'not', 'button');
    await until(p, () => !!document.querySelector('#tray .btn.sun')); await sleep(1200); await shot(p, 'jars-2');
    await press(p, '#tray .btn.sun'); await heldIfAny(p, 'queue-2', 15000); await sleep(1500); await shot(p, 'line-2');
    const tr = (await T(p)).tries; if (tr[0]) { await p.mouse.click(tr[0].x, tr[0].y); await sleep(900); await shot(p, 'earlier-try'); await p.mouse.click(Math.round(W * 0.5), H - 30); await sleep(500); }
    for (let i = 0; i < 6; i++) await act(p, i % 2 ? 'not' : 'more', 'button');
    await until(p, () => window.fest.phase === 'question'); await sleep(1500); await shot(p, 'question-2');
    const fin = await p.$$('#tray .btn.sun'); await fin[fin.length - 1].click(); await sleep(4000); await shot(p, 'end');
    const res = await p.evaluate(() => ({ counts: window.fest.counts, record: window.fest.record(), got: Object.keys((JSON.parse(localStorage.getItem('festival.discovery.v1') || '{}').got) || {}) }));
    console.log('counts', JSON.stringify(res.counts)); console.log('record forYou', JSON.stringify(res.record.forYou), 'jars', JSON.stringify(res.record.jars), 'called', res.record.called, 'tries', res.record.tries.length);
    console.log('first', JSON.stringify(res.record.first)); console.log('discoveries', res.got.join(', '));
    await p.close();
    if (BACK) { const q = await open(); await shot(q, 'back-page-1'); await press(q, '[data-instruct="skip"]'); await ready(q); await shot(q, 'back-skipped'); await q.close(); }
  }
  // the contact sheet, in order
  const cols = 4, cw = 400, ch = Math.round(cw * H / W);
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await ctx.newPage(); await sp.setViewportSize({ width: cols * (cw + 10) + 10, height: 400 });
  await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 13px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:10px;padding:10px}figure{margin:0}img{width:${cw}px;height:${ch}px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', shots.length, 'pictures', path.join(out, 'sheet.jpg'));
} catch (e) { errors++; console.log('PLAY STOPPED:', e.message.split('\n')[0]); try { const pages = ctx.pages(); if (pages[0]) { await pages[0].screenshot({ path: path.join(out, 'stopped.jpg'), type: 'jpeg', quality: 80 }); console.log('words now:', await pages[0].evaluate(() => document.querySelector('#say').innerText), 'step', await pages[0].evaluate(() => window.fest.step + ' ' + window.fest.phase));
  console.log('band buttons now:', await pages[0].evaluate(() => [...document.querySelectorAll('#tray > *')].map((e) => `${e.tagName}.${e.className}[${e.dataset.instruct || ''}]${e.hidden ? ' hidden' : ''}`).join(' | '))); } } catch (e2) { /* nothing more */ } }
finally { await b.close(); srv.close(); }
console.log(errors ? `${errors} errors` : 'no errors'); process.exit(errors ? 1 : 0);
