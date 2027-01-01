// Plays "Redesign the Street" from start to finish along the sample path and saves a 1280 by 720 picture of every step in pictures/play/, numbered in order.
//   node play.mjs            the whole part at its real pace (about ten minutes on this machine, which draws in software)
//   node play.mjs 3          the animations three times as fast, for a quick check only
// It prints one line for each picture and one for each page error, starts and stops its own server on port 8814, and uses the pre-installed Playwright Chromium.
// The sample child: runs the first street; lays pavement, trees, two car lanes, a bus lane (dragged) and pavement; runs it; asks Florence for the cleanest air and
// then for the most people; keeps their own street; puts the crossing in the middle; chooses yellow.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..'), speed = +process.argv[2] || 1, out = process.env.OUT || path.join(here, 'pictures/play');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(+(process.env.PORT || 8814));
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
let errors = 0, n = 0; p.setDefaultTimeout(300000); p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CON', m.text()); } });
fs.mkdirSync(out, { recursive: true });
const pause = (ms) => p.waitForTimeout(ms / speed + 200);
const shot = async (name, ms = 600) => { await pause(ms); const file = path.join(out, `${String(++n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84, timeout: 180000 }); console.log(path.basename(file), fs.statSync(file).size, 'bytes'); };
const until = (fn, arg = null) => p.waitForFunction(fn, arg, { timeout: 300000 });
// A press is made with the mouse at the middle of the button, as a child would make it. The machine draws slowly, so the script does not wait for the browser to say that the button has stopped moving.
const hit = async (sel, text = null) => { const q = (await until(([sel, text]) => { const el = [...document.querySelectorAll(sel)].find((b) => (text === null || b.textContent === text) && !b.disabled); if (!el) return null; const r = el.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, [sel, text])); const [x, y] = await q.jsonValue(); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.up(); };
const press = (t) => hit('button', t);
const at = (name, i) => p.evaluate(([name, i]) => window.part.project(...window.part.spotOf(name, i)), [name, i]);
const tap = async (name, i) => { const q = await at(name, i); await p.mouse.move(q[0], q[1]); await p.mouse.down(); await p.mouse.up(); };
const lay = async (kind, i) => { await hit(`[data-kind="${kind}"]`); await tap('space', i); await pause(700); };
const phase = (name) => until((name) => window.part.state.phase === name, name);
// one run of the street: a picture of the traffic from above, one of the family waiting, one of them crossing, and one of the result
const runIt = async (name, lamps) => { await press('Start the street'); await shot(`${name}-traffic`, 3600);
  if (lamps !== null) { await until((k) => window.part.state.lampsLit >= k, lamps); await shot(`${name}-waiting`, 300); await until(() => window.part.state.famG.position.z > -3); await shot(`${name}-crossing`, 0); await until(() => window.part.state.famG.position.z > 11.2); await shot(`${name}-across`, 900); }
  await phase('result'); await shot(`${name}-result`, 900); };
try {
  await p.goto(`http://localhost:${process.env.PORT || 8814}/concepts/city-streets/redesign-the-street/index.html?fx=on&speed=${speed}`); await until(() => window.part); await p.evaluate(() => localStorage.removeItem('citystreets.v1'));
  await shot('cross-street', 4000); await runIt('first', 4);
  await press('Change the street'); await shot('build-empty', 2600); await hit('[data-kind="walking"]'); await shot('build-strip-chosen', 500); await tap('space', 0); await shot('build-first-strip', 2400);
  await lay('trees', 1); await shot('build-trees-beside-pavement', 300); await lay('cars', 2); await lay('cars', 3);
  { const c = await p.locator('[data-kind="bus"]').boundingBox(), q = await at('space', 4); await p.mouse.move(c.x + 40, c.y + 30); await p.mouse.down(); await p.mouse.move(c.x + 70, c.y - 40, { steps: 3 }); await p.mouse.move((c.x + q[0]) / 2, q[1] - 30, { steps: 3 }); await shot('build-dragging-bus-lane', 300); await p.mouse.move(q[0], q[1], { steps: 3 }); await p.mouse.up(); await pause(700); }
  await lay('walking', 5); await shot('build-full', 900); await runIt('mine', 2);
  await press('Ask Florence'); await shot('ask', 1800); await press('the air stays cleanest'); await shot('ask-goal-chosen', 400); await p.evaluate(() => { window.part.state.hold = true; }); await press('Ask Florence'); await until(() => window.part.state.laidN >= 3); await shot('florence-lays-strips', 1500); await p.evaluate(() => { window.part.state.hold = false; }); await phase('laid'); await shot('florence-clean-air-street', 600); await runIt('clean-air', 0);
  await press('Ask again'); await press('the most people get through'); await press('Ask Florence'); await phase('laid'); await shot('florence-most-people-street', 600); await runIt('most-people', 2);
  await press('Keep a street'); await shot('keep-cards', 1800); const mine = await p.evaluate(() => window.part.state.runs.slice(-5).findIndex((q) => q.key === 'mine')); await hit(`[data-keep="${mine}"]`); await shot('place-the-bus-stop', 1800);
  await tap('shelter', 1); await shot('the-bus-stop', 1800); await tap('crossing', 1); await shot('choose-a-colour', 2400); await hit('.sw[data-c="1"]'); await shot('colour-yellow', 900); await p.evaluate(() => { window.part.state.hold = true; }); await press('Finish the street'); await until(() => window.part.state.view === 'end'); await shot('family-at-crossing', 2200); await until(() => window.part.state.famG.position.z > -2.1); await shot('family-crossing', 600); await p.evaluate(() => { window.part.state.hold = false; }); await phase('end'); await shot('end', 1500);
  console.log('record', await p.evaluate(() => localStorage.getItem('citystreets.v1')));
} catch (e) { errors++; console.log('FAILED', e.message.split('\n')[0]); await shot('failed', 0).catch(() => {}); }
console.log('the discoveries:', await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('citystreets.discovery.v1') || '{}').got || {}).join(', ')).catch(() => 'the page is gone'));
console.log(errors ? `${errors} errors` : 'no errors', `${n} pictures`); await b.close(); srv.close(); process.exit(errors ? 1 : 0);
