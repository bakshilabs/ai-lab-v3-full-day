// A careless play of Sky Routes (the click revision, 7 Dec 2026): a child who clicks anywhere, quickly, without reading.
//   node careless.mjs [--port 8873] [--out <dir>]
// It opens a game in which the first five levels after the opening are played (?map=5), clicks thirty random places on the town map, opens and
// presses the map's music button twice, then opens each open or finished sign in turn, clicks forty random places inside the level
// (on the picture and on Florence's band, pressing whatever is there), and leaves by the level's round map button. At the end it presses
// "Start a new game" on the map, says no, presses it again, says yes, and checks that the opening of a new game begins.
// Owner's revision of 8 Dec 2026: no drop-down list; the map has three small buttons at its top right, a level has one round map button.
// It prints every page error, how many things are marked as the next press on each screen it pictures, and takes one picture after each level and one
// of the map at the end. Every press is a real mouse click.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json' };
const args = process.argv.slice(2), opt = (name, d) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : d; };
const PORT = +opt('--port', 8873), out = path.resolve(here, opt('--out', 'pictures/click/careless'));
fs.mkdirSync(out, { recursive: true });
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const W = 1280, H = 720, T = 600000; let errors = 0, n = 0;
const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(T);
p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); });
p.on('console', (m) => { if (m.type() === 'error' && !/favicon|404/.test(m.text())) { errors++; console.log('CONSOLE ERROR', m.text().slice(0, 300)); } });
await p.addInitScript(() => { try { if (window === window.top && !sessionStorage.getItem('c')) { localStorage.removeItem('skyroutes.v1'); localStorage.removeItem('skyroutes.game.v1'); sessionStorage.setItem('c', '1'); } } catch (e) { /* none */ } });
const save = async (name) => { const f = path.join(out, `${String(++n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 80, timeout: 300000 }); console.log(f); };
const rnd = (a, b) => a + Math.random() * (b - a);
// a random place, kept away from the map's three small buttons at the top right ("AI Lab start page" would leave the game, and "Start a new game" is
// pressed on purpose at the end) and from the level's round map button in the top-left corner
const spot = (top = 10) => { for (;;) { const x = rnd(10, W - 10), y = rnd(top, H - 10); if (!(x > W - 260 && y < 190) && !(x < 90 && y < 90)) return [x, y]; } };
const nexts = async (where) => { const r = await p.evaluate(() => { const top = document.querySelectorAll('[data-press="next"]').length; let inner = null; try { const f = document.querySelector('#hold iframe'); if (f && window.game.playing >= 0) inner = f.contentDocument.querySelectorAll('[data-press="next"]').length; } catch (e) { inner = 'unreadable'; } return { top, inner }; }); console.log(`   next presses on ${where}: map page ${r.top}, level ${r.inner}`); };
const onMap = () => p.waitForFunction(() => window.game && window.game.mapShown >= 1 && window.game.playing < 0 && !window.game.arriving, null, { timeout: T });

await p.goto(`http://localhost:${PORT}/concepts/sky-routes/game/index.html?map=5`); await onMap(); await p.waitForTimeout(1500);
// thirty random clicks on the map, quickly; a click that opens a level is followed back to the map by the corner button
for (let k = 0; k < 30; k++) { await p.mouse.click(...spot()); await p.waitForTimeout(rnd(60, 300));
  if (await p.evaluate(() => window.game.playing >= 0)) { await p.waitForTimeout(4000); await leave(); } }
// the map's small buttons (by their words), or in a level the round map button
async function corner(words) { const inLevel = await p.evaluate(() => window.game.playing >= 0);
  const it = inLevel ? p.locator('#hold > .press-corner > button').first() : p.locator('#corner button', { hasText: words }).first(); if (await it.count()) await it.click({ force: true }); else console.log(`NO BUTTON for "${words}"`); await p.waitForTimeout(400); }
// a click can open a level a moment after it lands, so wait and go back to the map if one opened
await p.waitForTimeout(3000); if (await p.evaluate(() => window.game.playing >= 0)) { await p.waitForTimeout(4000); await leave(); }
await corner('Music'); await corner('Music'); await p.mouse.click(W / 2, 40); await save('map-after-careless-clicks'); await nexts('the map');
async function leave() { await corner('Town map'); await onMap(); await p.waitForTimeout(800); }
// each sign that can be opened, with forty random clicks inside its level
const opened = await p.evaluate(() => window.game.played.slice());
console.log('levels played before the careless round:', JSON.stringify(opened));
for (const i of [2, 1, 3, 4, 5, 6]) {
  const [x, y] = await p.evaluate((k) => window.game.signSpot(k), i); await p.mouse.move(x, y, { steps: 4 }); await p.mouse.click(x, y);
  const went = await p.waitForFunction((k) => window.game.playing === k, i, { timeout: 15000 }).then(() => true).catch(() => false);
  if (!went) { console.log(`sign ${i} did not open a level`); continue; }
  await p.waitForTimeout(6000);
  for (let k = 0; k < 40; k++) { await p.mouse.click(...spot(60)); await p.waitForTimeout(rnd(80, 400)); if (await p.evaluate(() => window.game.playing < 0)) break; }
  await save(`level-${i}-after-careless-clicks`); await nexts(`level ${i}`);
  if (await p.evaluate(() => window.game.playing >= 0)) await leave();
}
await save('map-at-the-end');
// "Start a new game" from the map: no first, then yes; the opening of a new game must begin
await p.locator('#corner button', { hasText: 'Start a new game' }).click({ force: true }); await p.waitForTimeout(600); await save('new-game-question');
await p.locator('#ask button', { hasText: 'No, keep my game' }).click({ force: true }); await p.waitForTimeout(600);
const keptAsk = await p.evaluate(() => ({ hidden: document.getElementById('ask').hidden, played: window.game.played }));
await p.locator('#corner button', { hasText: 'Start a new game' }).click({ force: true }); await p.waitForTimeout(600);
await p.locator('#ask button', { hasText: 'Yes, start a new game' }).click({ force: true });
const fresh = await p.waitForFunction(() => window.game.playing === 0, null, { timeout: 60000 }).then(() => true).catch(() => false);
await p.waitForTimeout(5000); await save('new-game-opening');
console.log('new game: after "No" the question closed:', keptAsk.hidden, 'and the game kept', JSON.stringify(keptAsk.played), '; after "Yes" the opening began:', fresh, 'played now', JSON.stringify(await p.evaluate(() => window.game.played)));
if (!fresh) errors++;
console.log(`careless play done: ${errors} page errors`);
await browser.close(); srv.close();
