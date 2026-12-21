// Plays the finale whole with a real mouse, as BRIEF.md's sample path says, saves a picture at every step and makes one contact sheet for the run.
// Run it by full path with the Mac's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs play-1                 the four records and the skip, 1280 by 720
//   NODE_PATH=... node <this folder>/play.mjs play-1 --only ready                                                           one record only (ready, bad, bubble, empty, skip)
//   NODE_PATH=... node <this folder>/play.mjs at-1 --size 1366x768 --at show,debrief,debrief-2,q1,q2,q3,card,card-closed,jobs,class,end
// The first word is the new folder under pictures/ (a new run always writes to a new folder). It serves docs/redesign itself on port 8907 (or 8903, or
// any free port) and stops the server at the end. Each record is put on the device before the level opens, in a fresh browser context.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
import { READY, STEPS, TIP_WREN } from './words.js';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
async function listen(port) { return new Promise((res) => { const bad = () => res(false); srv.once('error', bad); srv.listen(port, () => { srv.off('error', bad); res(true); }); }); }
let PORT = 8907; if (!(await listen(8907))) { PORT = 8903; if (!(await listen(8903))) { await listen(0); PORT = srv.address().port; } }
console.log('serving on port', PORT);

const args = process.argv.slice(2), run = args[0] && !args[0].startsWith('--') ? args.shift() : `run-${Date.now()}`;
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const [W, H] = (opt('--size') || '1280x720').split('x').map(Number), ATS = opt('--at') ? opt('--at').split(',') : null, ONLY = opt('--only');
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
const disc = (ids) => ({ v: 1, got: Object.fromEntries(ids.map((i) => [i, 1])), card: 0, told: 0 });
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
  const p = await ctx.newPage(); p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (/needs both a why and a clue/.test(m.text())) return; if (m.type() === 'error' || m.type() === 'warning') console.log('CON', m.type(), m.text().slice(0, 300)); if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errors++; });
  await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=on${R.q}${q}`); await p.waitForFunction(() => window.fest && (document.querySelector('#say p') || document.querySelector('.dq-q') || window.fest.step === 'card'), null, { timeout: 120000 }); await sleep(1500); return p; }
async function shot(p, name) { n++; const file = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84 }); shots.push(file);
  const words = await p.evaluate(() => document.querySelector('#say') ? document.querySelector('#say').innerText.replace(/\s+/g, ' ') : ''); console.log(path.basename(file), Math.round(fs.statSync(file).size / 1024) + ' KB', '|', words.slice(0, 170)); }
const until = async (p, fn, arg, ms = 180000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 100 });
const T = (p) => p.evaluate(() => window.fest.targets());
async function at(p, pt, what) { if (!pt) throw new Error(`nothing to click for ${what}`); await p.mouse.move(pt.x, pt.y, { steps: 6 }); await sleep(150); await p.mouse.click(pt.x, pt.y); await sleep(400); console.log('   click', what); }
const stepIs = (p, re) => until(p, (s) => new RegExp(s).test(window.fest.step) && !window.fest.busy, re.source);

async function playOne(name, R) { console.log(`\n== ${name}`); const p = await open(R);
  console.log('   facts', JSON.stringify(await p.evaluate(() => { const f = window.fest.facts(); return { played: f.played, asked: f.asked, look: f.look, emblem: f.emblem, ready: f.ready }; })));
  await shot(p, `${name}-start`);
  // steps 1 and 2: Marlo's button and the light show
  await at(p, (await T(p)).launch, 'Marlo’s button'); await sleep(3200); await shot(p, `${name}-show-drawing`);
  await until(p, () => window.fest.step === 'show' && window.fest.busy && document.querySelector('.ff-banner') === null, null, 3000).catch(() => {});
  await stepIs(p, /^debrief$/); await sleep(1200); await shot(p, `${name}-debrief`);
  // step 3: one card large, the page turned and back, and on
  const cards = (await T(p)).cards.filter(Boolean); if (cards.length) { await at(p, cards[0], 'a card of the debrief'); await sleep(700); await shot(p, `${name}-card-large`); await at(p, (await T(p)).big, 'the large card, to close it'); await sleep(500); }
  await at(p, (await T(p)).turn, 'Turn the page'); await sleep(900); await shot(p, `${name}-debrief-2`); await at(p, (await T(p)).back, 'Turn back'); await sleep(900);
  if (R.skip) { await at(p, (await T(p)).goOn, 'Go on'); await until(p, () => /^q/.test(window.fest.step), null, 20000); await sleep(1500); await shot(p, `${name}-q-first`); await at(p, (await T(p)).skip, 'Skip the questions'); await sleep(1200); }
  else { await at(p, (await T(p)).goOn, 'Go on'); await sleep(1500);
    // step 4: the questions that are asked
    const asked = (await p.evaluate(() => window.fest.facts().asked));
    for (const [i, q] of asked.entries()) { await until(p, () => document.querySelectorAll('.dq-q .dq-ans').length >= 3, null, 20000); await sleep(1200); await shot(p, `${name}-q${i + 1}-${q}`);
      const A = async (k, what) => { await at(p, (await T(p)).answers[k], `${q}: ${what}`); await sleep(1400); };
      if (q === 'wren') { await at(p, (await T(p)).hint, 'Give me a hint'); await sleep(900); await shot(p, `${name}-q${i + 1}-hint`); await A(2, 'the answer Florence meant'); }
      if (q === 'ines') { await A(0, 'the sport window'); await shot(p, `${name}-q${i + 1}-other`); await A(1, 'the music window'); }
      if (q === 'notices') { await A(1, 'more cards'); await A(2, 'sooner'); }
      await sleep(2600); await shot(p, `${name}-q${i + 1}-answered`);
      const t = await T(p); await at(p, t.nextQ || t.goOn, i + 1 < asked.length ? 'Next question' : 'Go on'); await sleep(1200); } }
  // step 5: the fact card, or Florence's one sentence
  await until(p, () => /^(card|card-closed|jobs)$/.test(window.fest.step), null, 180000); await sleep(1800);
  // (21 Dec 2026) the card lifts from the glass and turns face up; while it turns its button is edge-on and has no target, so wait until it has settled
  await until(p, () => { const c = document.querySelector('.disc-fact'); return !c || !c.getAnimations().some((a) => a.playState === 'running'); }, null, 60000);
  let t = await T(p); if (t.keep) { await shot(p, `${name}-fact-card`); await at(p, t.keep, 'Keep the card'); await sleep(1500); }
  else if (t.hold) { await shot(p, `${name}-card-face-down`); await at(p, t.hold, 'Next'); await sleep(800); }
  // steps 6 and 7: the jobs, and the question for the class
  await stepIs(p, /^jobs$/); await sleep(1200); await shot(p, `${name}-jobs`); await at(p, (await T(p)).goOn, 'Go on');
  await stepIs(p, /^class$/); await sleep(1200); await shot(p, `${name}-class`); await at(p, (await T(p)).goOn, 'Go on');
  // step 8: the end, and the last button to the world map
  await sleep(1600); await shot(p, `${name}-end-turning`); await stepIs(p, /^end$/); await sleep(2500); await shot(p, `${name}-end`);
  const res = await p.evaluate(() => ({ counts: window.fest.counts, record: window.fest.record(), quiz: window.fest.facts().quiz, card: window.fest.facts().card }));
  console.log('   counts', JSON.stringify(res.counts)); console.log('   record', JSON.stringify(res.record)); console.log('   card', res.card);
  await at(p, (await T(p)).last, 'To the world map'); await p.waitForURL(/world\/index\.html/, { timeout: 60000 }); await sleep(4000); console.log('   opened', p.url().replace(/^.*?\/docs\//, ''));
  const steps = await p.evaluate(() => localStorage.getItem('festival.game.v1')); console.log('   game steps', steps); await shot(p, `${name}-world-map`);
  await p.context().close(); }

try {
  if (ATS) { for (const a of ATS) { let done = false; for (let k = 1; k <= 3 && !done; k++) { try { const R = { ...RUNS.ready, q: a === 'card-closed' ? '&disc=none' : '&disc=all' };
    const p = await open(R, `&at=${a}`); await sleep(/show/.test(a) ? 6500 : /end/.test(a) ? 6000 : /debrief/.test(a) ? 3500 : 3000); await shot(p, `${a}-${W}x${H}`);
    if (args.includes('--probe')) console.log('targets', JSON.stringify(await T(p)), '\nprotect', JSON.stringify(await p.evaluate(() => window.fest.protect())));
    await p.context().close(); done = true; } catch (e) { console.log(a, 'attempt', k, 'failed:', e.message.split('\n')[0]); } } } }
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
