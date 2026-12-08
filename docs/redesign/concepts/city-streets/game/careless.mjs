// A careless play of City Streets, and going back into a part from the start screen (7 Dec 2026, for ../CLICK-AUDIT.md).
// For each of the seven steps it opens the game at that step (the page's "?step="), presses with the mouse at 24 random places over the picture and the band,
// as a careless child might, goes back to the start screen with the round map button in the corner (8 Dec 2026; it was a list before), and goes back in with
// "Carry on". At the end it presses "Start a new game" on the start screen and answers its question. It saves a picture after the careless presses and one after going back in, into pictures/click/careless/, and counts page errors. Nothing is expected to break.
//   node careless.mjs [first step] [last step]
// It serves docs/redesign on port 8826 and uses the pre-installed Playwright Chromium.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const A = +(process.argv[2] || 1), Z = +(process.argv[3] || 7), out = path.join(here, 'pictures/revision-dec8/careless'), PORT = 8826, LONG = 600000;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r)); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
let errors = 0, now = ''; p.setDefaultTimeout(LONG);
p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', `(${now})`, e.message); }); p.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) { errors++; console.log('CONSOLE ERROR', `(${now})`, m.text()); } });
const pageClick = async (t) => { const q = await (await p.waitForFunction((t) => { const x = [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === t && getComputedStyle(b).display !== 'none' && getComputedStyle(b).visibility !== 'hidden' && !b.closest('[hidden]')); if (!x) return null; const r = x.getBoundingClientRect(); return r.width > 2 ? [r.x + r.width / 2, r.y + r.height / 2] : null; }, t)).jsonValue(); await p.mouse.click(q[0], q[1]); };
for (let i = A; i <= Z; i++) { now = `step ${i}`;
  await p.goto(`http://localhost:${PORT}/concepts/city-streets/game/index.html?step=${i}&fx=on&journey=off`); await p.waitForFunction(() => window.game && window.game.frame); await p.waitForTimeout(16000);
  for (let k = 0; k < 24; k++) { await p.mouse.click(30 + Math.random() * 1220, 70 + Math.random() * 630); await p.waitForTimeout(350); }
  await p.waitForTimeout(1500); await p.screenshot({ path: path.join(out, `${i}a-after-careless-presses.jpg`), type: 'jpeg', quality: 80 });
  // 8 Dec 2026 (owner): the corner holds one round map button with no list; one press goes back to the start screen, which is the game's map
  const mb = await p.evaluate(() => { const x = document.querySelector('#play .press-corner-btn'); if (!x) return null; const r = x.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }); if (!mb) { errors++; console.log('NO MAP BUTTON', now); }
  else await p.mouse.click(mb[0], mb[1]); await p.waitForFunction(() => window.game.step === -1);
  if (await p.evaluate(() => !!document.querySelector('#view .press-corner, #view .press-corner-menu'))) { errors++; console.log('A CORNER BUTTON OR LIST ON THE START SCREEN', now); } await p.waitForTimeout(5000); await p.screenshot({ path: path.join(out, `${i}b-start-screen.jpg`), type: 'jpeg', quality: 80 });
  await pageClick(await p.evaluate(() => [...document.querySelectorAll('button')].some((x) => x.textContent.trim() === 'Carry on' && x.offsetParent) ? 'Carry on' : 'Start'));   /* with nothing played yet the start screen offers "Start" */ await p.waitForFunction(() => window.game.step >= 0 && window.game.frame); await p.waitForTimeout(14000); await p.screenshot({ path: path.join(out, `${i}c-back-in.jpg`), type: 'jpeg', quality: 80 });
  console.log(`step ${i}: careless presses done, left and came back in to part ${await p.evaluate(() => window.game.step + 1)}, errors so far ${errors}`); }
// "Start a new game" from the start screen: it is a small button there (8 Dec 2026). The question comes first, then the journey begins with an empty record
now = 'Start a new game'; await p.goto(`http://localhost:${PORT}/concepts/city-streets/game/index.html?fx=on&journey=off`); await p.waitForFunction(() => window.game && window.game.home); await p.waitForTimeout(6000);
await p.screenshot({ path: path.join(out, '9a-map-screen-in-the-middle-of-a-game.jpg'), type: 'jpeg', quality: 80 });
await pageClick('Start a new game'); await p.waitForTimeout(1500); await p.screenshot({ path: path.join(out, '9b-start-a-new-game-question.jpg'), type: 'jpeg', quality: 80 });
await pageClick('Yes, start a new game'); await p.waitForFunction(() => window.game.step === 0 && window.game.at === 0 && window.game.record() === null); console.log('"Start a new game" asked its question, emptied the record and opened part 1');
console.log(errors ? `finished with ${errors} page errors` : 'finished with no page errors'); await b.close(); srv.close(); process.exit(errors ? 1 : 0);
