// Plays For You Festival whole with a real mouse, as BRIEF.md's sample path says, saves a picture at every step and makes a contact sheet.
// Run it by full path with the Mac's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs play-1 --back             the whole play at 1280 by 720
//   NODE_PATH=... node <this folder>/play.mjs at-1366 --size 1366x768 --at page-1,meet,topfour-result,tip,why,jars,result,drag-try,learn,newroute,end
//   NODE_PATH=... node <this folder>/play.mjs one-1 --at tip                                                                       one test picture
// The first word is the new folder under pictures/ (a new run always writes to a new folder). It serves docs/redesign itself, on port 8907, or on
// 8903 if 8907 is taken, or on any free port, and stops the server at the end. --back also opens the level a second time and uses the skip.
// --port gives another port to try first; --fx off leaves the glow out, for a machine with no graphics card. --quick leaves out the 30-second check of the instruction page.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
async function listen(port) { return new Promise((res) => { const bad = () => res(false); srv.once('error', bad); srv.listen(port, () => { srv.off('error', bad); res(true); }); }); }
const pi = process.argv.indexOf('--port'), FIRST = pi > 0 ? +process.argv[pi + 1] : 8907;
let PORT = FIRST; if (!(await listen(FIRST))) { PORT = 8903; if (!(await listen(8903))) { await listen(0); PORT = srv.address().port; } }
console.log('serving on port', PORT);

const args = process.argv.slice(2), run = args[0] && !args[0].startsWith('--') ? args.shift() : `run-${Date.now()}`;
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const [W, H] = (opt('--size') || '1280x720').split('x').map(Number), ATS = opt('--at') ? opt('--at').split(',') : null, BACK = args.includes('--back'), QUICK = args.includes('--quick');
const out = path.join(here, 'pictures', run); if (fs.existsSync(out)) { console.log('the folder', run, 'is there already; choose a new name'); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const shots = []; let errors = 0, n = 0;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: { width: W, height: H } }); ctx.setDefaultTimeout(300000);   // a slow page is not a fault
// --voice: a pretend voice of this device, so that the speaker buttons show
const voiced = async (c) => { if (!args.includes('--voice')) return; const { pathToFileURL } = await import('url'), { pretend, VOICES } = await import(pathToFileURL(path.join(root, 'concepts/explorer/speak/serve.mjs')).href); await c.addInitScript(pretend, { voices: VOICES, ms: 600 }); };
await voiced(ctx);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function open(q = '') { const p = await ctx.newPage(); p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (/needs both a why and a clue/.test(m.text()) && !/routes\./.test(m.text())) return; if (m.type() === 'error' || m.type() === 'warning') console.log('CON', m.type(), m.text().slice(0, 300)); if (m.type() === 'error') errors++; });
  await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=${opt('--fx') || 'on'}${q}`); await p.waitForFunction(() => window.fest && document.querySelector('#say p'), null, { timeout: 180000 }); await sleep(1500); return p; }
async function shot(p, name) { n++; const file = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84 }); shots.push(file);
  const words = await p.evaluate(() => document.querySelector('#say') ? document.querySelector('#say').innerText.replace(/\s+/g, ' ') : ''); console.log(path.basename(file), Math.round(fs.statSync(file).size / 1024) + ' KB', '|', words.slice(0, 170)); }
const until = async (p, fn, arg = null, ms = 300000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 100 });
const T = (p) => p.evaluate(() => window.fest.targets());
async function press(p, sel) { const el = await p.waitForSelector(sel, { state: 'visible', timeout: 180000 }); await sleep(250); await el.click(); await sleep(300); }
async function at(p, pt, what) { if (!pt) throw new Error(`nothing to click for ${what}`); await p.mouse.move(pt.x, pt.y, { steps: 6 }); await sleep(150); await p.mouse.click(pt.x, pt.y); await sleep(350); console.log('   click', what); }
const free = (p) => until(p, () => window.fest.phase === 'free' && !window.fest.busy);
async function heldIfAny(p, name, ms = 4000) { try { await p.waitForSelector('[data-instruct="hold"]', { state: 'visible', timeout: ms }); if (name) await shot(p, name); await press(p, '[data-instruct="hold"]'); return true; } catch (e) { return false; } }
// drags a block from the model onto a slot, with the mouse held down all the way
async function drag(p, id, v, i, mid) { const t = await T(p), a = t.blocks[id], s = t.slots[v][i]; await p.mouse.move(a.x, a.y, { steps: 5 }); await p.mouse.down();
  for (let k = 1; k <= 16; k++) { await p.mouse.move(a.x + (s.x - a.x) * k / 16, a.y + (s.y - a.y) * k / 16); await sleep(25); } if (mid) await shot(p, mid); await p.mouse.up(); await sleep(900); console.log('   drag', id, '->', v, i + 1); }
// clicks a block, then a slot
async function clickPlace(p, id, v, i) { const t = await T(p); await at(p, t.blocks[id], id); await at(p, (await T(p)).slots[v][i], `${v} slot ${i + 1}`); await sleep(700); }
async function walkWith(p, v, mid) { await free(p); await at(p, (await T(p)).walk[v], `walk with ${v}`); if (mid) { await sleep(1800); await shot(p, `${mid}-a`); await sleep(1400); await shot(p, `${mid}-b`); }
  await until(p, () => !window.fest.busy && (window.fest.phase === 'free' || window.fest.phase === 'drag')); await sleep(600);
  const r = await p.evaluate(() => ({ lines: window.fest.lines(), bubble: window.fest.bubble(), route: window.fest.routes() })); console.log('  ', v, JSON.stringify(r.route[v]), '|', r.lines.join(' / '), '|', r.bubble); }
const closeCard = async (p) => { await p.mouse.click(W - 40, Math.round(H * 0.12)); await sleep(500); };

try {
  if (ATS) { for (const a of ATS) { let done = false; for (let k = 1; k <= 3 && !done; k++) { try { const p = await open(`&at=${a}`);
    await sleep(/walk|result|learn|newroute|end|change/.test(a) ? 9000 : a === 'topfour-result' || a === 'tip' ? 6000 : 3500); await shot(p, `${a}-${W}x${H}`); await p.close(); done = true; } catch (e) { console.log(a, 'attempt', k, 'failed:', e.message.split('\n')[0]); } } } }
  else {
    const p = await open();
    // the instruction page, and the same words after 30 seconds
    await shot(p, 'page-1'); const w0 = await p.evaluate(() => window.fest.words()); if (!QUICK) { await sleep(30000); const w1 = await p.evaluate(() => window.fest.words()); console.log('   page after 30 seconds:', w0 === w1 ? 'the same words' : `CHANGED to ${w1}`); if (w0 !== w1) errors++; }
    await press(p, '[data-instruct="last"], [data-instruct="next"]'); await sleep(900); await shot(p, 'meet');
    // the three visitors, each clicked, then Next
    for (const v of ['ines', 'tariq', 'wren']) { await at(p, (await T(p)).visitors[v], v); await sleep(500); await shot(p, `meet-${v}`); }
    await at(p, (await T(p)).next, 'Next'); await until(p, () => !!window.fest.targets().send); await sleep(800); await shot(p, 'marlo');
    // the Top Four
    await at(p, (await T(p)).send, 'Send all three round the Top Four'); await sleep(4000); await shot(p, 'topfour-walk');
    await heldIfAny(p, 'topfour-result', 300000);
    // Tip's routes
    await until(p, () => !!window.fest.targets().ask); await shot(p, 'ask-tip'); await at(p, (await T(p)).ask, 'Ask Tip'); await free(p); await sleep(800); await shot(p, 'tip-routes');
    // looking closer: the why card on Ines's second stop, then two wristbands side by side
    await at(p, (await T(p)).slots.ines[1], 'Ines slot 2'); await sleep(900); await shot(p, 'why'); await closeCard(p);
    await at(p, (await T(p)).plate.ines, 'Ines wristband'); await sleep(600); await shot(p, 'jars-ines'); await at(p, (await T(p)).plate.wren, 'Wren wristband'); await sleep(900); await shot(p, 'jars-compare'); await closeCard(p);
    // walking with Ines; the dragging page after her result
    await walkWith(p, 'ines', 'walk-ines'); await shot(p, 'result-ines');
    await until(p, () => window.fest.step === 'drag-try'); await sleep(600); await shot(p, 'drag-page');
    await press(p, '[data-instruct="showme"]'); await sleep(1500); await shot(p, 'show-me'); await until(p, () => !!document.querySelector('[data-instruct="last"], [data-instruct="next"]'), null, 300000);
    const same = await p.evaluate(() => JSON.stringify(window.fest.routes().ines)); console.log('   route after Show me:', same);
    await drag(p, 'noodleCart', 'ines', 1, 'dragging'); await shot(p, 'dropped');
    await press(p, '[data-instruct="last"], [data-instruct="next"]'); await free(p); await sleep(500);
    // a missed drop
    { const t = await T(p), a = t.blocks.giantChess; await p.mouse.move(a.x, a.y); await p.mouse.down(); for (let k = 1; k <= 10; k++) { await p.mouse.move(a.x - 30 * k, a.y + 8 * k); await sleep(25); } await p.mouse.up(); await sleep(600); await shot(p, 'missed-drop'); }
    await walkWith(p, 'tariq', 'walk-tariq'); await shot(p, 'result-tariq');
    await walkWith(p, 'wren', 'walk-wren'); await shot(p, 'result-wren');
    // Ines on the 19-cell route, walked again (twice as fast)
    const ines = await p.evaluate(() => window.fest.routes().ines), R19 = ['pizzaWheel', 'noodleCart', 'ukuleleTree', 'iceLollyLab'];
    for (let i = 0; i < 4; i++) { const now = await p.evaluate(() => window.fest.routes().ines); if (now[i] !== R19[i]) { if (i % 2) await clickPlace(p, R19[i], 'ines', i); else await drag(p, R19[i], 'ines', i); } }
    void ines; await shot(p, 'ines-19'); await walkWith(p, 'ines', 'walk-ines-again'); await shot(p, 'result-ines-19');
    // Wren on the 21-cell route; let Tip learn, show Tip's new route, keep the child's own
    const R21 = ['potteryWheel', 'badgeBench', 'ukuleleTree', 'noodleCart'];
    for (let i = 0; i < 4; i++) { const now = await p.evaluate(() => window.fest.routes().wren); if (now[i] !== R21[i]) await drag(p, R21[i], 'wren', i); }
    await shot(p, 'wren-21'); await walkWith(p, 'wren', 'walk-wren-again'); await shot(p, 'result-wren-21');
    await at(p, (await T(p)).learn, 'Let Tip learn'); await heldIfAny(p, 'learned', 300000); await free(p);
    await at(p, (await T(p)).showNew, 'Show Tip\'s new route'); await sleep(900); await shot(p, 'new-route'); await at(p, (await T(p)).keep, 'Keep my route'); await sleep(500);
    // Tariq: one stop changed, then back to Tip's route
    await drag(p, 'fruitKebabBar', 'tariq', 3); await shot(p, 'tariq-changed'); await at(p, (await T(p)).back, 'Back to Tip\'s route'); await sleep(700); await shot(p, 'tariq-back');
    // an earlier walk shown again
    const tr = (await T(p)).tries; if (tr[0]) { await at(p, tr[0], 'an earlier walk'); await sleep(700); await shot(p, 'earlier-walk'); }
    await at(p, (await T(p)).finish, 'Finish'); await sleep(5000); await shot(p, 'end');
    const res = await p.evaluate(() => ({ counts: window.fest.counts, record: window.fest.record(), got: Object.keys((JSON.parse(localStorage.getItem('festival.discovery.v1') || '{}').got) || {}) }));
    console.log('counts', JSON.stringify(res.counts));
    for (const v of ['ines', 'tariq', 'wren']) { const r = res.record[v]; console.log(v, JSON.stringify(r.route), 'first', JSON.stringify(r.first), 'last', JSON.stringify(r.last), 'tries', r.tries.length, 'jars', JSON.stringify(r.jars)); }
    console.log('topFour', res.record.topFour, '| discoveries', res.got.join(', '));
    await p.close();
    if (BACK) { const q = await open(); await shot(q, 'back-page-1'); await press(q, '[data-instruct="skip"]'); await sleep(900); await shot(q, 'back-skipped'); await q.close(); }
  }
  // the contact sheet, in order
  const cols = 4, cw = 400, ch = Math.round(cw * H / W);
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await ctx.newPage(); await sp.setViewportSize({ width: cols * (cw + 10) + 10, height: 400 });
  await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 13px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:10px;padding:10px}figure{margin:0}img{width:${cw}px;height:${ch}px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', shots.length, 'pictures', path.join(out, 'sheet.jpg'));
} catch (e) { errors++; console.log('PLAY STOPPED:', e.message.split('\n')[0]); try { const pages = ctx.pages(); if (pages[0]) { await pages[0].screenshot({ path: path.join(out, 'stopped.jpg'), type: 'jpeg', quality: 80 }); console.log('words now:', await pages[0].evaluate(() => document.querySelector('#say').innerText), 'step', await pages[0].evaluate(() => window.fest.step + ' ' + window.fest.phase)); } } catch (e2) { /* nothing more */ } }
finally { await b.close(); srv.close(); }
console.log(errors ? `${errors} errors` : 'no errors'); process.exit(errors ? 1 : 0);
