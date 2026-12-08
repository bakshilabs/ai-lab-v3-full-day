// A careless play of City Streets, and going back into a part from the start screen (7 Dec 2026, for ../CLICK-AUDIT.md).
// For each of the seven steps it opens the game at that step (the page's "?step="), presses with the mouse at 24 random places over the picture and the band,
// as a careless child might, opens the round corner button, leaves through "Back to the start screen", and goes back in with "Carry on". It saves a picture
// of the corner button open and one after going back in, into pictures/click/careless/, and counts page errors. Nothing is expected to break.
//   node careless.mjs [first step] [last step]
// It serves docs/redesign on port 8826 and uses the pre-installed Playwright Chromium.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const A = +(process.argv[2] || 1), Z = +(process.argv[3] || 7), out = path.join(here, 'pictures/click/careless'), PORT = 8826, LONG = 600000;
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
  await p.waitForTimeout(1500); await p.mouse.click(38, 38); await p.waitForTimeout(1200); await p.screenshot({ path: path.join(out, `${i}a-corner-open.jpg`), type: 'jpeg', quality: 80 });
  await pageClick('Back to the start screen'); await p.waitForFunction(() => window.game.step === -1); await p.waitForTimeout(5000); await p.screenshot({ path: path.join(out, `${i}b-start-screen.jpg`), type: 'jpeg', quality: 80 });
  await pageClick(await p.evaluate(() => [...document.querySelectorAll('button')].some((x) => x.textContent.trim() === 'Carry on' && x.offsetParent) ? 'Carry on' : 'Start'));   /* with nothing played yet the start screen offers "Start" */ await p.waitForFunction(() => window.game.step >= 0 && window.game.frame); await p.waitForTimeout(14000); await p.screenshot({ path: path.join(out, `${i}c-back-in.jpg`), type: 'jpeg', quality: 80 });
  console.log(`step ${i}: careless presses done, left and came back in to part ${await p.evaluate(() => window.game.step + 1)}, errors so far ${errors}`); }
console.log(errors ? `finished with ${errors} page errors` : 'finished with no page errors'); await b.close(); srv.close(); process.exit(errors ? 1 : 0);
