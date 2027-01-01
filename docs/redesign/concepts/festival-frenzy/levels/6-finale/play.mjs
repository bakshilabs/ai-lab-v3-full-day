// Plays the finale whole with a real mouse, as BRIEF.md's sample path says, saves a picture at every step and makes one contact sheet for the run.
// Run it by full path with the Mac's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs play-1                 the four records and the skip, 1280 by 720
//   NODE_PATH=... node <this folder>/play.mjs play-1 --only ready                                                           one record only (ready, bad, bubble, empty, skip)
//   NODE_PATH=... node <this folder>/play.mjs at-1 --size 1366x768 --at show,debrief,debrief-2,q1,q2,q3,class,end
//   NODE_PATH=... node <this folder>/play.mjs seg-1 --seg show,debrief,q1,farewell      the three pieces of the joined game, each alone (q1: the questions alone)
// The first word is the new folder under pictures/ (a new run always writes to a new folder). It serves docs/redesign itself on port 8907 (or 8903, or
// any free port) and stops the server at the end. Each record is put on the device before the level opens, in a fresh browser context.
// --port=N gives another port to try first; --no-glow leaves the glow out, for a machine with no graphics card.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
import { READY, STEPS, TIP_WREN } from './words.js';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
async function listen(port) { return new Promise((res) => { const bad = () => res(false); srv.once('error', bad); srv.listen(port, () => { srv.off('error', bad); res(true); }); }); }
const ASKED = +((process.argv.find((a) => a.startsWith('--port=')) || '--port=8907').slice(7)); let PORT = ASKED; if (!(await listen(ASKED))) { PORT = 8903; if (!(await listen(8903))) { await listen(0); PORT = srv.address().port; } }
console.log('serving on port', PORT);

const args = process.argv.slice(2), run = args[0] && !args[0].startsWith('--') ? args.shift() : `run-${Date.now()}`;
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const [W, H] = (opt('--size') || '1280x720').split('x').map(Number), ATS = opt('--at') ? opt('--at').split(',') : null, ONLY = opt('--only'), SEGS = opt('--seg') ? opt('--seg').split(',') : null;
const out = path.join(here, 'pictures', run); if (fs.existsSync(out)) { console.log('the folder', run, 'is there already; choose a new name'); process.exit(2); } fs.mkdirSync(out, { recursive: true });

// ---- the records put on the device -------------------------------------------------------------------------------------------------------------
const BAD = {
  emblem: 'drum',
  lineup: { actions: [{ act: 'pixelTent', kind: 'games', did: 'not' }, { act: 'pizzaWheel', kind: 'food', did: 'not' }, { act: 'drumCircle', kind: 'music', did: 'more' }], jars: { music: 2, games: 0, food: 0, sport: 0, making: 0 } },
  routes: { wren: { route: TIP_WREN, first: { smiles: 4 }, last: { smiles: 4 } }, ines: { route: ['pizzaWheel', 'mainStage', 'noodleCart', 'drumCircle'], last: { smiles: 9, sat: 3 } }, tariq: {} },
  bubble: { wheel: 0, windows: [], first: { smiles: 9, found: null }, last: { smiles: 9, found: null }, tries: [{ wheel: 0, windows: [], smiles: 9, found: null }] },
  viral: { order: ['badgers', 'pixelTent', 'pizzaWheel', 'luna', 'climbingWall'], megaphone: 'loud', lunaStage: 'little', secondShow: false, askedFlorence: false, first: { outside: 90, missed: 60, nobody: 15 }, last: { outside: 90, missed: 60, nobody: 15 }, tries: [{}] },
  fake: { notice: { says: 'not true', cards: ['watched', 'friends'] }, first: { setOff: 40, believed: 32 }, last: { setOff: 40, believed: 32 }, tries: [{ checks: 0, cards: ['watched', 'friends'], says: 'not true', setOff: 40, believed: 32 }] },
};
const BUBBLE_ONLY = { emblem: 'leaf', bubble: { wheel: 1, windows: ['music'], first: { smiles: 9, found: null }, last: { smiles: 12, found: null }, tries: [] } };
const disc = (ids) => ({ v: 1, got: Object.fromEntries(ids.map((i) => [i, 1])) });
const RUNS = {
  ready: { rec: READY, steps: STEPS, q: '&disc=all', disc: null },
  bad: { rec: BAD, steps: STEPS, q: '', disc: disc(['lineup.pattern', 'routes.why', 'fake.cues']) },
  bubble: { rec: BUBBLE_ONLY, steps: [], q: '', disc: disc(['bubble.outside', 'bubble.test']) },
  empty: { rec: null, steps: [], q: '', disc: null },
  skip: { rec: READY, steps: STEPS, q: '&disc=all', disc: null, skip: true },
};

const shots = []; let errors = 0, n = 0;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function open(R, q = '') { const ctx = await b.newContext({ viewport: { width: W, height: H } });
  await ctx.addInitScript(({ rec, steps, d }) => { try { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1'); localStorage.clear(); if (rec) localStorage.setItem('festival.v1', JSON.stringify(rec)); localStorage.setItem('festival.game.v1', JSON.stringify(steps)); if (d) localStorage.setItem('festival.discovery.v1', JSON.stringify(d)); } catch (e) { /* nothing */ } }, { rec: R.rec, steps: R.steps, d: R.disc });
  const p = await ctx.newPage(); p.setDefaultTimeout(300000);   /* a slow page is not a fault */
  p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (/needs both a why and a clue/.test(m.text())) return; if (m.type() === 'error' || m.type() === 'warning') console.log('CON', m.type(), m.text().slice(0, 300)); if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errors++; });
  await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=${process.argv.includes('--no-glow') ? 'off' : 'on'}${R.q}${q}`); await p.waitForFunction(() => window.fest && (document.querySelector('#say p') || document.querySelector('.dq-q')), null, { timeout: 120000 }); await sleep(1500); return p; }
async function shot(p, name) { n++; const file = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84 }); shots.push(file);
  const words = await p.evaluate(() => document.querySelector('#say') ? document.querySelector('#say').innerText.replace(/\s+/g, ' ') : ''); console.log(path.basename(file), Math.round(fs.statSync(file).size / 1024) + ' KB', '|', words.slice(0, 170)); }
const until = async (p, fn, arg, ms = 180000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 100 });
const T = (p) => p.evaluate(() => window.fest.targets());
async function at(p, pt, what) { if (!pt) throw new Error(`nothing to click for ${what}`); await p.mouse.move(pt.x, pt.y, { steps: 6 }); await sleep(150); await p.mouse.click(pt.x, pt.y); await sleep(400); console.log('   click', what); }
const stepIs = (p, re) => until(p, (s) => new RegExp(s).test(window.fest.step) && !window.fest.busy, re.source);

// the pieces: seg 'show' ends at its own button, 'debrief' at the button after the questions, 'farewell' at the last button; '' plays them all
async function playOne(name, R, seg = '') { console.log(`\n== ${name}${seg ? ` (${seg})` : ''}`); const p = await open(R, seg === 'q1' ? '&seg=debrief&at=q1' : seg ? `&seg=${seg}` : ''), does = (k) => !seg || seg === k || (seg === 'q1' && k === 'questions') || (seg === 'debrief' && k === 'questions');
  console.log('   facts', JSON.stringify(await p.evaluate(() => { const f = window.fest.facts(); return { played: f.played, asked: f.asked, look: f.look, emblem: f.emblem, ready: f.ready }; })));
  await shot(p, `${name}-start`);
  // steps 1 and 2: Marlo's button and the light show
  if (does('show')) { for (let i = 0; i < 3; i++) { await p.waitForFunction((k) => window.fest.switches().thrown > k || (!!window.fest.targets().launch && !window.fest.busy), i, { timeout: 180000 }); if (await p.evaluate((k) => window.fest.switches().thrown > k, i)) continue;   /* three switches, and Marlo throws one himself after six seconds */
      await at(p, (await T(p)).launch, `switch ${i + 1} of Marlo’s box`); await p.waitForFunction((k) => window.fest.switches().thrown > k, i, { timeout: 180000 }); } await sleep(3200); await shot(p, `${name}-show-drawing`);
  await until(p, () => window.fest.step === 'show' && window.fest.busy && document.querySelector('.ff-banner') === null, null, 3000).catch(() => {});
  await stepIs(p, /^show-done$/); await sleep(900); await shot(p, `${name}-show-done`); const m = await p.evaluate(() => window.fest.measure()); console.log('   the emblem is whole in the picture:', m.inside); if (!m.inside) { errors++; console.log('   FAULT the emblem is cut off'); }
  await at(p, (await T(p)).goOn, 'Go on'); if (seg) { await p.context().close(); return; } }
  if (does('debrief')) { await stepIs(p, /^debrief$/); await sleep(1200); await shot(p, `${name}-debrief`);
  // step 3: one card large, the page turned and back, and on
  const cards = (await T(p)).cards.filter(Boolean); if (cards.length) { await at(p, cards[0], 'a card of the debrief'); await sleep(700); await shot(p, `${name}-card-large`); await at(p, (await T(p)).big, 'the large card, to close it'); await sleep(500); }
  await at(p, (await T(p)).turn, 'Turn the page'); await sleep(900); await shot(p, `${name}-debrief-2`); await at(p, (await T(p)).back, 'Turn back'); await sleep(900); }
  if (does('questions')) { const go = async () => { if (seg !== 'q1') await at(p, (await T(p)).goOn, 'Go on'); };
  if (R.skip) { await go(); await until(p, () => /^q/.test(window.fest.step), null, 20000); await sleep(1500); await shot(p, `${name}-q-first`); await at(p, (await T(p)).skip, 'Skip the questions'); await sleep(1200); }
  else { await go(); await sleep(1500);
    // step 4: the questions that are asked
    const asked = (await p.evaluate(() => window.fest.facts().asked));
    for (const [i, q] of asked.entries()) { await until(p, () => document.querySelectorAll('.dq-q .dq-ans').length >= 3, null, 20000); await sleep(1200); await shot(p, `${name}-q${i + 1}-${q}`);
      const A = async (k, what) => { await at(p, (await T(p)).answers[k], `${q}: ${what}`); await sleep(1400); };
      if (q === 'wren') { await at(p, (await T(p)).hint, 'Give me a hint'); await sleep(900); await shot(p, `${name}-q${i + 1}-hint`); await A(2, 'the answer Florence meant'); }
      if (q === 'ines') { await A(0, 'the sport window'); await shot(p, `${name}-q${i + 1}-other`); await A(1, 'the music window'); }
      if (q === 'notices') { await A(1, 'more cards'); await A(2, 'sooner'); }
      await sleep(2600); await shot(p, `${name}-q${i + 1}-answered`);
      const t = await T(p); await at(p, t.nextQ || t.goOn, i + 1 < asked.length ? 'Next question' : 'Go on'); await sleep(1200); } }
  await stepIs(p, /^asked$/); await sleep(900); await shot(p, `${name}-asked`); await at(p, (await T(p)).goOn, 'Go on'); if (seg) { await p.context().close(); return; } }
  // the question for the class
  await stepIs(p, /^class$/); await sleep(1200); await shot(p, `${name}-class`); await at(p, (await T(p)).goOn, 'Go on');
  // the end, and the last button to the world map
  await sleep(1600); await shot(p, `${name}-end-turning`); await stepIs(p, /^end$/); await sleep(2500); await shot(p, `${name}-end`);
  const res = await p.evaluate(() => ({ counts: window.fest.counts, record: window.fest.record(), quiz: window.fest.facts().quiz }));
  console.log('   counts', JSON.stringify(res.counts)); console.log('   record', JSON.stringify(res.record));
  await at(p, (await T(p)).last, 'To the world map'); await p.waitForURL(/world\/index\.html/, { timeout: 60000 }); await sleep(4000); console.log('   opened', p.url().replace(/^.*?\/docs\//, ''));
  const steps = await p.evaluate(() => localStorage.getItem('festival.game.v1')); console.log('   game steps', steps); await shot(p, `${name}-world-map`);
  await p.context().close(); }

try {
  if (ATS) { for (const a of ATS) { let done = false; for (let k = 1; k <= 3 && !done; k++) { try { const R = RUNS.ready;
    const p = await open(R, `&at=${a}`); await sleep(/show/.test(a) ? 6500 : /end/.test(a) ? 6000 : /debrief/.test(a) ? 3500 : 3000); await shot(p, `${a}-${W}x${H}`);
    if (args.includes('--probe')) console.log('targets', JSON.stringify(await T(p)), '\nprotect', JSON.stringify(await p.evaluate(() => window.fest.protect())));
    await p.context().close(); done = true; } catch (e) { console.log(a, 'attempt', k, 'failed:', e.message.split('\n')[0]); } } } }
  else if (SEGS) for (const g of SEGS) { try { await playOne(g, RUNS[ONLY || 'ready'], g); } catch (e) { errors++; console.log('PLAY STOPPED', g, ':', e.message.split('\n')[0]); } }
  else for (const [name, R] of Object.entries(RUNS)) { if (ONLY && ONLY !== name) continue; try { await playOne(name, R); } catch (e) { errors++; console.log('PLAY STOPPED', name, ':', e.message.split('\n')[0]); } }
  // the contact sheet, in order
  const cols = 5, cw = 320, ch = Math.round(cw * H / W);
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sc = await b.newContext({ viewport: { width: cols * (cw + 10) + 10, height: 400 } }); const sp = await sc.newPage();
  await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 12px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:10px;padding:10px}figure{margin:0}img{width:${cw}px;height:${ch}px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', shots.length, 'pictures', path.join(out, 'sheet.jpg'));
} catch (e) { errors++; console.log('STOPPED:', e.message.split('\n')[0]); }
finally { await b.close(); srv.close(); }
console.log(errors ? `${errors} errors` : 'no errors'); process.exit(errors ? 1 : 0);
