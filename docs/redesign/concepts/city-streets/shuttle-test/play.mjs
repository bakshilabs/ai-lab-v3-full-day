// Plays the Shuttle Test from start to finish along the sample path, and saves a 1280 by 720 picture of every step in pictures/play/.
// Run it with Node from this folder:   node play.mjs
//   node play.mjs <folder>          saves into another folder
//   SPEED=4 node play.mjs           plays the animations faster (for a quick check only; the pictures of movement are then less exact)
//   AT=bay node play.mjs            starts later in the part: board, bay, mix or plate (the page's "?at=" switch, for checking only)
//   STOP=5 node play.mjs            stops after five pictures
// It prints one line for each picture and every page error, and it ends with "DONE" and the number of errors.
// It serves docs/redesign itself on port 8815 and stops that server at the end. It uses the pre-installed Playwright Chromium, which
// draws in software, so the whole part takes about ten minutes. Do not install Playwright, and run one recording at a time.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const { chromium } = createRequire('/')('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const out = path.resolve(here, process.argv[2] || 'pictures/play'), SPEED = +(process.env.SPEED || 1), AT = process.env.AT || 'start', STOP = +(process.env.STOP || 999), PORT = +(process.env.PORT || 8815), LONG = 240000;
fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res, rej) => { srv.once('error', rej); srv.listen(PORT, res); });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
let errors = 0, n = 0; p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CON', m.text()); } }); p.setDefaultTimeout(LONG);
const finish = async (code = 0) => { console.log('DONE', n, 'pictures,', errors, 'errors'); await b.close(); srv.close(); process.exit(code || (errors ? 1 : 0)); };
try {
  await p.goto(`http://localhost:${PORT}/concepts/city-streets/shuttle-test/index.html?fx=on&speed=${SPEED}&at=${AT}`, { timeout: 600000 }); await p.waitForFunction(() => window.trial && window.trial.cur, null, { timeout: 600000 });
  const pause = (ms) => p.waitForTimeout(ms / SPEED + 200);
  // saves the next picture after waiting, and prints the title of the step and what Florence says
  const shot = async (name, ms = 900) => { await pause(ms); const f = path.join(out, `${String(++n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 84, timeout: LONG });
    const t = await p.evaluate(() => `${document.getElementById('step').textContent} | ${document.getElementById('say').innerText.replace(/\n+/g, ' ')}`); console.log(path.basename(f), Math.round(fs.statSync(f).size / 1024), 'KB |', t); if (n >= STOP) await finish(); };
  // presses the button with exactly these words, once it can be pressed
  const has = (t) => p.waitForFunction((t) => [...document.querySelectorAll('button')].some((x) => x.textContent === t && !x.disabled), t);
  const click = async (t) => { await has(t); await p.evaluate((t) => [...document.querySelectorAll('button')].find((x) => x.textContent === t && !x.disabled).click(), t); };
  // presses the small button with this name: a tile of the test board, a practice set, or a choice in a mixed test
  const tok = async (name) => { await p.waitForFunction((name) => [...document.querySelectorAll('button.tok')].some((x) => x.querySelector('span').textContent === name && !x.disabled), name); await p.evaluate((name) => [...document.querySelectorAll('button.tok')].find((x) => x.querySelector('span').textContent === name && !x.disabled).click(), name); };
  // taps a yellow place in the hall with the mouse. The hall says where it is: scene.spot(name, i) gives [x, y, z]
  const tap = async (name, i = 0, ms = 1100) => { await p.waitForFunction((name) => window.trial.cur.live().includes(name), name); await pause(1700);   // the camera glides to the place first
    const q = await p.evaluate(([name, i]) => window.trialProject(...window.trial.cur.spot(name, i), document.getElementById('c').getBoundingClientRect()), [name, i]); await p.mouse.move(q[0], q[1]); await p.waitForTimeout(120); await p.mouse.click(q[0], q[1]); await pause(ms); };
  const stepHas = (t) => p.waitForFunction((t) => document.getElementById('step').textContent.includes(t), t);
  // runs the test that is set up, and takes a picture of the result
  const holdOn = () => p.evaluate(() => { const c = window.trial.cur; c.hold = true; c.held = 0; c.released = 0; }), holdOff = () => p.evaluate(() => { const c = window.trial.cur; c.hold = false; c.released = 99; });
  // the hall holds each drive still for a moment, part of the way along the lane, until the picture of it is taken
  const drive = async (name) => { await p.waitForFunction(() => window.trial.cur.held >= 1); await shot(`${name}-driving`, 200); await holdOff(); await has('Next'); await shot(`${name}-result`, 700); await click('Next'); };
  const runIt = async (name) => { await holdOn(); await click('Start the test'); await drive(name); };
  const practise = async (set, name, pics = false) => { await tok(set); if (pics) await shot(`bay-${name}-chosen`, 600); if (pics) await p.evaluate(() => { const c = window.trial.cur; c.hold = true; c.held = 0; c.released = 0; }); await click('Start the practice');
    // the hall holds the practice still at two moments (the middle of the night, and dawn) until each picture is taken
    if (pics) { for (const [k, when] of [[1, 'night'], [2, 'dawn']]) { await p.waitForFunction((k) => window.trial.cur.held === k, k); await shot(`bay-${name}-${when}`, 300); await p.evaluate((k) => { if (k === 2) window.trial.cur.hold = false; window.trial.cur.released = k; }, k); } }
    await has('Choose another practice set'); await shot(`bay-${name}-morning`, 1000); };
  const again = async (test, name) => { await holdOn(); await click(`Test again: ${test}`); await drive(`${name}-again`); };
  const from = ['start', 'board', 'bay', 'mix', 'plate'].indexOf(AT);

  if (from <= 0) { await shot('intro', 2500); await runIt('clear'); }
  if (from <= 1) { await shot('board', 1500);
    await tok('Rain'); await shot('rain-to-set-up', 1900); await tap('lever', 0, 1800); await shot('rain-set-up', 300); await runIt('rain');
    await tok('Roadworks'); await shot('roadworks-to-set-up', 1900); for (const i of [0, 3, 4]) await tap('cone', i, 500); await shot('roadworks-set-up', 300); await runIt('roadworks');
    await tok('Cyclist'); await shot('cyclist-to-set-up', 1900); await tap('side', 1, 700); await shot('cyclist-set-up', 300); await runIt('cyclist');
    await tok('Dog'); await shot('dog-to-set-up', 1900); for (let i = 0; i < 3; i++) await tap('crate', 0, 600); await shot('dog-set-up', 300); await runIt('dog');
    await tok('School crossing'); await shot('crossing-to-set-up', 1900); await tap('sign', 0, 600); for (let i = 0; i < 3; i++) await tap('kid', 0, 600); await shot('crossing-set-up', 300); await runIt('crossing');
    await tok('Darkness'); await shot('darkness-to-set-up', 1900); await tap('shutter', 0, 900); await shot('darkness-one-shutter', 200); await tap('shutter', 0, 1100); await shot('darkness-set-up', 300); await runIt('darkness');
    await shot('board-all-seven', 1500); await click('Go to the practice room'); }
  if (from <= 2) { await has('Back to the test chart'); await shot('bay', 2800);
    // a practice set that does not match: nothing changes
    await practise('Clear road', 'clear-road', true); await again('Darkness', 'darkness-no-match'); await click('Go to the practice room'); await has('Back to the test chart'); await pause(2500);
    await practise('Night', 'night', true); await again('Darkness', 'darkness'); await click('Go to the practice room'); await has('Back to the test chart'); await pause(2500);
    await practise('Rain', 'rain'); await again('Rain', 'rain'); await click('Go to the practice room'); await has('Back to the test chart'); await pause(2500);
    await practise('Animals', 'animals'); await again('Dog', 'dog'); await click('Go to the practice room'); await has('Back to the test chart'); await pause(2500);
    await practise('Children', 'children'); await again('School crossing', 'crossing'); }
  if (from <= 3) { await shot('board-all-passed', 1500); await click('Build a mixed test'); await shot('mix-empty', 800); await tok('Darkness'); await tok('Dog'); await shot('mix-dog-in-the-dark', 500); await click('Set up this test');
    await tap('shutter', 0, 1300); await tap('crate', 0, 900); await shot('mix-set-up', 300); await runIt('mix-dog-dark');
    await shot('board-with-own-test', 1500); await click('Go to the practice room'); await has('Back to the test chart'); await shot('bay-new-sets', 2800);
    await practise('Animals, rain and night', 'animals-mix', true); await again('Dog in the dark', 'mix-dog-dark');
    await click('Build a mixed test'); await tok('Rain'); await tok('Cyclist'); await click('Set up this test'); await tap('lever', 0, 1900); await tap('side', 0, 800); await shot('mix-cyclist-rain-set-up', 300); await runIt('mix-cyclist-rain'); }
  if (from < 4) { await shot('board-end', 1500); await click('Put on the label'); } await shot('plate', 3000); await holdOn(); await click('Take the first ride'); await p.waitForFunction(() => window.trial.cur.held >= 1); await shot('ride-start', 0); await p.evaluate(() => { window.trial.cur.released = 1; }); await p.waitForFunction(() => window.trial.cur.held >= 2); await shot('ride-middle', 0); await holdOff(); await has('Play again'); await shot('ride-end', 800);
  console.log('RECORD', await p.evaluate(() => localStorage.getItem('citystreets.v1')));
  console.log('the discoveries:', await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('citystreets.discovery.v1') || '{}').got || {}).join(', ')));
  await finish();
} catch (e) { errors++; console.log('FAILED', e.message.split('\n')[0]); try { await p.screenshot({ path: path.join(out, 'failed.jpg'), type: 'jpeg', quality: 70, timeout: 60000 }); } catch (x) { /* no picture */ } await finish(1); }
