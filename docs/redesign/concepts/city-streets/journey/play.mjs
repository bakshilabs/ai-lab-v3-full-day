// Plays the journey that opens City Streets and saves a 1280 by 720 picture of each of its moments into pictures/play/, numbered in order.
//   node play.mjs            the journey by itself, held at each chosen moment, and then the joined game from "Start" through the journey into part 1
//   node play.mjs alone      only the journey by itself          node play.mjs game      only the joined game
//   node play.mjs --speed 3  plays the animations three times as fast, for a quick check          --out pictures/check   saves the pictures in another folder
// The journey is held at: the map, the way down, the bus stop, the hop on, the family's faces, the green town, the side of the bus, the river, the turn on to the
// bridge (the change to grey), car town, and the arrival at the clock tower. In the joined game it also checks that "?step=2" and "Carry on" do not show the journey.
// It prints one line for each picture and every page error. It serves docs/redesign on port 8819 and stops that server at the end.
// It uses the pre-installed Playwright Chromium, which draws in software (do not install Playwright), so a full run takes several minutes.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const args = process.argv.slice(2), opt = (name, d) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : d; }, SPEED = +opt('--speed', 1) || 1, out = path.resolve(here, opt('--out', 'pictures/play')), PORT = 8819, LONG = 900000, BAR = 0   /* 7 Dec 2026: the game's top bar was folded into the corner button (../CLICK-AUDIT.md) */;
const ALONE = !args.includes('game'), GAME = !args.includes('alone');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res, rej) => { srv.once('error', rej); srv.listen(PORT, res); });
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let errors = 0, pictures = 0, now = '', failed = 0; const t0 = Date.now(), mins = () => `${((Date.now() - t0) / 60000).toFixed(1)} min`;
const watch = (p) => { p.setDefaultTimeout(LONG); p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', `(${now})`, e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CONSOLE ERROR', `(${now})`, m.text()); } }); };
const shot = async (p, name) => { const file = path.join(out, `${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 86, timeout: 180000 }); pictures++; console.log(`${name}.jpg`, Math.round(fs.statSync(file).size / 1024), 'KB,', mins()); };
// the part's name and number now sit in the corner button's list (7 Dec 2026): open it, read them and close it again
const whereText = async (p) => { await p.click('#play .press-corner-btn', { force: true }); await p.waitForSelector('#play .press-where'); const t = await p.textContent('#play .press-where'); await p.click('#play .press-corner-btn', { force: true }); return t; };
const check = (ok, what) => { console.log(ok ? 'OK  ' : 'FAIL', what); if (!ok) failed++; };
const base = `http://localhost:${PORT}/concepts/city-streets`, q = `fx=on${SPEED !== 1 ? `&speed=${SPEED}` : ''}`;

// ---- the journey by itself, held at each chosen moment -------------------------------------------------------------------------------------------
if (ALONE) { now = 'the journey alone'; const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); watch(p);
  await p.goto(`${base}/journey/index.html?${q}`); await p.waitForFunction(() => window.journey); await p.waitForTimeout(6000);
  const T = await p.evaluate(() => window.journey.TIMES); console.log(`the journey takes ${T.end} seconds after the press: ${T.dive} down from the map, ${T.board} to hop on, ${T.ride} on the bus and ${T.settle} at the end`);
  const MOMENTS = [[1.9, '02-the-way-down'], [T.board0, '03-the-bus-stop'], [T.board0 + 0.5, '04-hopping-on'], [T.ride0 + 1.6, '05-the-family-on-the-bus'], [T.ride0 + 3.6, '06-through-the-green-town'], [T.ride0 + 5.9, '07-beside-the-homes'], [T.ride0 + 7.9, '08-the-river-comes-near'],
    [T.ride0 + 9.6, '09-turning-on-to-the-bridge'], [T.ride0 + 11.2, '10-green-gives-way-to-grey'], [T.ride0 + 12.6, '11-car-town'], [T.end, '12-arrival-at-the-clock-tower']];
  await shot(p, '01-the-world-map'); await p.evaluate((list) => window.journey.holdAt(list), MOMENTS.map((m) => m[0]));
  await p.getByRole('button', { name: 'Set off for City Streets', exact: true }).click({ force: true });
  for (const [t, name] of MOMENTS) { await p.waitForFunction((t) => window.journey.held && Math.abs(window.journey.T - t) < 0.001, t); await p.waitForTimeout(3500); await shot(p, name); await p.evaluate(() => window.journey.release()); }
  await p.waitForFunction(() => window.journey.over); await p.waitForTimeout(1500); check(await p.getByRole('button', { name: 'Play again', exact: true }).isVisible(), 'alone, the journey ends with "Play again"');
  check((await p.evaluate(() => localStorage.getItem('citystreets.v1'))) === null, 'the journey wrote nothing to the record'); await p.close(); }

// ---- the joined game: "Start", the journey, and the first screen of part 1 -------------------------------------------------------------------------
if (GAME) { now = 'the joined game'; const p = await b.newPage({ viewport: { width: 1280, height: 720 + BAR }, deviceScaleFactor: 1 }); watch(p);
  await p.goto(`${base}/game/index.html?${q}`); await p.evaluate(() => { localStorage.clear(); }); await p.goto(`${base}/game/index.html?${q}`); await p.waitForFunction(() => window.game && window.game.home); await p.waitForTimeout(6000); await shot(p, '13-game-start-screen');
  await p.getByRole('button', { name: 'Start', exact: true }).click({ force: true }); await p.waitForFunction(() => window.game.journey); const el = await p.waitForSelector('#hold iframe'), F = await el.contentFrame();
  await F.waitForFunction(() => window.journey); await p.waitForTimeout(6000); await shot(p, '14-game-the-journey-opens'); check((await whereText(p)).includes('The journey from Eco Town'), 'the bar names the journey and does not count it as a part');
  const t1 = Date.now(); await F.evaluate(() => [...document.querySelectorAll('button')].find((x) => x.textContent === 'Set off for City Streets').click());
  await F.waitForFunction(() => window.journey.T > 9); await p.waitForTimeout(500); await shot(p, '15-game-on-the-way');
  await p.waitForFunction(() => window.game.step === 0 && window.game.frame); console.log(`from the press to the hand-over: ${((Date.now() - t1) / 1000).toFixed(0)} seconds on this machine (it draws in software; the journey itself is ${await F.evaluate(() => window.journey.TIMES.end)} seconds)`);
  await shot(p, '16-game-hand-over-last-picture-of-the-journey');
  await p.waitForFunction(() => document.querySelectorAll('#hold iframe').length === 1); const O = await (await p.waitForSelector('#hold iframe')).contentFrame(); await O.waitForFunction(() => window.part && window.part.G.step === 'bridge'); await p.waitForTimeout(4000); await shot(p, '17-game-first-screen-of-part-1');
  check((await whereText(p)).includes('Part 1 of 7'), 'the bar says "Part 1 of 7" for the opening'); check(await p.evaluate(() => window.game.at === 0 && window.game.record() === null), 'no part is counted as played and the record is still empty');
  check(await O.evaluate(() => [...document.querySelectorAll('button')].some((x) => x.textContent === 'Drive into the town')), 'the opening shows its own first button');
  // "?step=2" and "Carry on" must not show the journey
  now = '?step=2'; await p.goto(`${base}/game/index.html?${q}&step=2`); await p.waitForFunction(() => window.game && window.game.step === 1 && window.game.frame); check(await p.evaluate(() => !window.game.journey && document.querySelectorAll('#hold iframe').length === 1), '"?step=2" opens part 2 without the journey');
  now = 'Carry on'; await p.goto(`${base}/game/index.html?${q}`); await p.waitForFunction(() => window.game && window.game.home); await p.getByRole('button', { name: 'Carry on', exact: true }).click({ force: true }); await p.waitForFunction(() => window.game.step === 1 && window.game.frame); check(await p.evaluate(() => !window.game.journey), '"Carry on" opens the next part without the journey');
  now = '?journey=off'; await p.goto(`${base}/game/index.html?${q}&journey=off`); await p.waitForFunction(() => window.game && window.game.home); await p.click('#view .press-corner-btn', { force: true }); await p.getByRole('button', { name: 'Start a new game', exact: true }).click({ force: true }); await p.getByRole('button', { name: 'Yes, start a new game', exact: true }).click({ force: true }); await p.waitForFunction(() => window.game.step === 0 && window.game.frame); check(await p.evaluate(() => !window.game.journey), '"?journey=off" starts part 1 at once');
  await p.close(); }
console.log(`DONE: ${pictures} pictures, ${errors} page errors, ${failed} failed checks, ${mins()}`); await b.close(); srv.close(); process.exit(errors || failed ? 1 : 0);
