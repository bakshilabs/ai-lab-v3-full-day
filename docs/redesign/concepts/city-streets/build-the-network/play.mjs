// Plays "Build the Bus Network" from start to finish and saves a 1280 by 720 picture of every step in pictures/play/, numbered in order.
// Run it from this folder:   node play.mjs            the whole sample path
//                            STOP=5 node play.mjs     stops after five pictures, for a quick look
//                            SPEED=4 node play.mjs    plays the animations faster, for checking only
// It serves docs/redesign on port 8813, uses the pre-installed Playwright Chromium (do not install Playwright), which draws in software, prints one line
// for each picture and every page error, and ends with "page errors: N".
// The sample path: meet three people, ask for the fast route, run it, hear one person at the far homes, line up, plant a pin at the far homes,
// run again, compare the two mornings and keep the new one, pull out the hospital pin, run a third morning, compare and keep the newest,
// make it the bus line, choose green and a name, and see the bus in the street. The last line printed before the errors is the record.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const PORT = +(process.env.PORT || 8813), SPEED = +(process.env.SPEED || 1), STOP = +(process.env.STOP || 999), out = path.join(here, process.env.OUT || 'pictures/play'); fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
let errors = 0, n = 0; p.setDefaultTimeout(240000); p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CON', m.text()); } });
const done = async () => { console.log('the discoveries:', await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('citystreets.discovery.v1') || '{}').got || {}).join(', ')).catch(() => 'the page is gone')); console.log('page errors:', errors); await b.close(); srv.close(); process.exit(errors ? 1 : 0); };
const pause = (ms) => p.waitForTimeout(ms / SPEED + 300);
const shot = async (name, ms = 900) => { await pause(ms); const file = path.join(out, `${String(++n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84, timeout: 180000 }); console.log(path.basename(file), fs.statSync(file).size, 'bytes'); if (n >= STOP) await done(); };
// every wait asks the page from here twice a second, and says what the page shows if it has waited for two minutes
const state = () => p.evaluate(() => `step "${document.getElementById('step').textContent}", busy ${window.part.busy}, progress ${window.part.progress.toFixed(2)}, buttons: ${[...document.querySelectorAll('button')].map((x) => x.textContent + (x.disabled ? ' (off)' : '')).join(' | ')}`);
const until = async (what, fn, arg) => { const t0 = Date.now(); let told = false; for (;;) { if (await p.evaluate(fn, arg)) return; if (!told && Date.now() - t0 > 120000) { told = true; console.log('STILL WAITING for', what, '-', await state()); } if (Date.now() - t0 > 600000) { console.log('GAVE UP waiting for', what); errors++; await done(); } await p.waitForTimeout(500); } };
const has = (t) => until(`the button "${t}"`, (t) => [...document.querySelectorAll('button')].some((x) => x.textContent === t && !x.disabled), t);
const click = async (t) => { await has(t); await p.getByRole('button', { name: t, exact: true }).click({ force: true, timeout: 240000 }); };
const tap = async (kind, id) => { const q = await p.evaluate(([kind, id]) => window.part.at(kind, id), [kind, id]); await p.mouse.move(q[0], q[1]); await p.waitForTimeout(250); await p.mouse.click(q[0], q[1]); };
const during = async (name, share) => { await until(`${name} (the morning at ${share})`, (share) => window.part.busy && window.part.progress >= share, share); await shot(name, 0); };

await p.goto(`http://localhost:${PORT}/concepts/city-streets/build-the-network/index.html?fx=on&speed=${SPEED}`); await p.waitForFunction(() => window.part);
await shot('the-model', 2500);
await tap('peg', 'nurse'); await shot('meet-the-nurse');
await tap('peg', 'pupil1'); await tap('peg', 'far1'); await shot('meet-three'); await click('Plan a bus route');
await shot('ask'); await click('gets people there fast'); await shot('florences-route', 1200);
await click('Start the morning'); await during('morning-1-running', 0.5);
await has('Line everyone up'); await shot('morning-1-who-did-not-get-there', 1200); await tap('peg', 'far1'); await shot('a-person-speaks');
await click('Line everyone up'); await has('Change the route'); await shot('morning-1-on-the-rail', 1200);
await click('Change the route'); await shot('edit', 1800); await tap('stop', 'farHomes'); await shot('pin-at-the-far-homes', 1000);
await click('Start the morning'); await during('morning-2-running', 0.55); await has('Line everyone up'); await shot('morning-2-who-was-late', 1200);
await click('Line everyone up'); await has('Keep this morning'); await shot('two-mornings-side-by-side', 1200);
await p.click('[data-keep="1"]', { force: true }); await has('Change the route again'); await shot('morning-2-kept', 1200);
await click('Change the route again'); await shot('edit-again', 1800); await tap('stop', 'hospital'); await shot('hospital-pin-out', 1000);
await click('Start the morning'); await during('morning-3-running', 0.6); await has('Line everyone up'); await shot('morning-3-who-was-left', 1200);
await click('Line everyone up'); await has('Keep this morning'); await shot('two-mornings-again', 1200);
await p.click('[data-keep="2"]', { force: true }); await has('This is my bus line'); await shot('morning-3-kept', 1500);
await click('This is my bus line'); await shot('your-line', 1500); await click('Green'); await click('The Clock Tower Line'); await shot('your-line-green');
await p.evaluate(() => { window.part.hold = true; }); await click('See your bus'); await until('the bus in the street', () => window.part.street >= 0.5); await shot('the-bus-is-coming', 3000); await p.evaluate(() => { window.part.hold = false; });
await has('Play again'); await shot('the-bus-has-arrived', 1500);
console.log('record citystreets.v1:', await p.evaluate(() => window.part.record()));
await done();
