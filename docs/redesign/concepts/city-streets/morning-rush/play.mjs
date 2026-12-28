// Plays Morning Rush with the concert surprise from start to finish and saves a 1280 by 720 picture of every step in pictures/play/.
//   node play.mjs                 the whole part, on the sample path (about ten minutes on a machine that draws in software)
//   node play.mjs --speed 3       the same, with the animations three times as fast, for a quick check
//   node play.mjs --again         the sample path with one more try at each of the two compare screens ("Try a different change" and "Try different settings"), saved in pictures/play-again/
//   --size 1024x768 changes the size of the pictures, --port 8826 the port, and --page try.html the page that is opened
//   node play.mjs --at "name::at=gate&set=212::4000" ...   single pictures of later steps (name :: the page's query :: how long to wait), saved in pictures/check/
// It serves docs/redesign on port 8816 and uses the pre-installed Playwright Chromium with software WebGL. It prints one line for each picture and every page error.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(+(process.argv.includes('--port') ? process.argv[process.argv.indexOf('--port') + 1] : 8816));
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), opt = (name, d) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : d; }, speed = +opt('--speed', 1), single = args.includes('--at'), again = args.includes('--again'), [W, H] = opt('--size', '1280x720').split('x').map(Number), out = again ? 'pictures/play-again' : 'pictures/play';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const URL = `http://localhost:${opt('--port', 8816)}/concepts/city-streets/morning-rush/${opt('--page', 'index.html')}`; let errors = 0, n = 0;
const open = async (query) => { const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(240000); p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  await p.addInitScript(() => { try { localStorage.removeItem('citystreets.v1'); } catch (e) { /* no record */ } }); await p.goto(`${URL}?fx=on&${query}`); await p.waitForFunction(() => window.rush && window.rush.step, null, { timeout: 300000 }); return p; };
const save = async (p, dir, name) => { fs.mkdirSync(path.join(here, dir), { recursive: true }); const file = path.join(here, dir, `${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84, timeout: 180000 }); console.log(`${dir}/${name}.jpg`, fs.statSync(file).size, 'bytes', await p.evaluate(() => window.rush.step)); };

if (single) { for (const a of args.slice(args.indexOf('--at') + 1).filter((q) => q.includes('::'))) { const [name, query, ms = 5000] = a.split('::'); const p = await open(query); await p.waitForTimeout(+ms); await save(p, 'pictures/check', name);
  // when a board is on the screen, say whether all of it is inside the picture and whether any button in its list of tries is cut
  const fit = await p.evaluate(() => { const b = document.querySelector('#ov .board'); if (!b) return null; const v = document.getElementById('view').getBoundingClientRect(), r = b.getBoundingClientRect(), box = b.querySelector('.chips'), c = box && box.getBoundingClientRect();
    const cut = box ? [...box.querySelectorAll('.trybtn')].filter((q) => { const t = q.getBoundingClientRect(); return t.bottom > c.top + 1 && t.top < c.bottom - 1 && (t.top < c.top - 3 || t.bottom > c.bottom + 1 || t.right > c.right + 1); }).length : 0;
    return { spareBelow: Math.round(v.bottom - r.bottom - 8), spareSides: Math.round(Math.min(r.left - v.left, v.right - r.right)), buttons: box ? box.querySelectorAll('.trybtn').length : 0, cut, turning: box ? !b.querySelector('.pager').hidden : false }; });
  if (fit) console.log('   board fit', JSON.stringify(fit), fit.spareBelow < 0 || fit.cut ? 'NOT RIGHT' : 'right'); await p.close(); } }
else {
  const p = await open(`speed=${speed}`), shot = async (name, ms = 1500) => { await p.waitForTimeout(ms); await save(p, out, `${String(++n).padStart(2, '0')}-${name}`); };
  const press = (words) => p.click(`button:text-is("${words}")`, { force: true }), sign = (words) => p.click(`.plate.tap:has-text("${words}")`, { force: true }), step = (name) => p.waitForFunction((s) => window.rush.step === s, name);
  // A morning or a night is held at a share of its length while its picture is taken, because the recording machine does not keep time. hold(1) lets it run to its end.
  const hold = (k) => p.evaluate((v) => { window.rush.S.holdAt = v; }, k), held = (k) => p.waitForFunction((v) => window.rush.S.heldAt === v, k);
  await shot('seven-o-clock', 4000); await hold(0.25); await press('Start Monday morning'); await held(0.25); await shot('morning-half-past-seven', 1500); await hold(0.65); await held(0.65); await shot('morning-quarter-past-eight', 1500); await hold(1); await step('look'); await shot('bell-at-nine', 1500);
  for (const [name, words] of [['school', 'The school'], ['street', 'Cross Street'], ['hospital', 'The hospital'], ['far-homes', 'The far homes']]) { await sign(words); await shot(`visit-${name}`, 3500 / speed + 2500); await press('Back up high'); await step('look'); await p.waitForTimeout(800); }
  await shot('all-four-seen', 500); await press('I have looked'); await shot('stamps-empty', 1200);
  for (const [row, kind] of [[0, 'happy'], [1, 'change'], [2, 'happy'], [3, 'change']]) await p.click(`.stamp[data-row="${row}"][data-kind="${kind}"]`, { force: true });
  await shot('stamps-done', 800); await press('I have stamped all four'); await shot('one-change-ask', 1200); await p.click('.word:text-is("everyone reach a bus")', { force: true }); await shot('two-changes', 1500);
  await p.click('.over .card:nth-child(1) button', { force: true }); await p.waitForSelector('button:text-is("Start the second Monday")'); await shot('change-in-town', 1500); await hold(0.6); await press('Start the second Monday');
  await held(0.6); await shot('second-monday-ten-past-eight', 1500); await hold(1); await step('compare'); await shot('what-changed', 1500);
  if (again) {   // the extra path: try a different change once, look at the first one again, and keep that one
    await press('Try a different change'); await step('change'); await shot('again-one-change-ask', 1500); await p.click('.word:text-is("everyone reach a bus")', { force: true }); await shot('again-card-already-tried', 1500); await p.click('.word:text-is("make journeys safe")', { force: true }); await shot('again-two-changes', 1500);
    await p.click('.over .card:nth-child(1) button', { force: true }); await p.waitForSelector('button:text-is("Start the second Monday")'); await shot('again-change-in-town', 1500); await hold(0.6); const t0 = Date.now(); await press('Start the second Monday');
    await held(0.6); await shot('again-second-monday-ten-past-eight', 1500); await hold(1); await step('compare'); console.log('the repeated Monday took', Date.now() - t0, 'ms on this machine, with two stops for pictures'); await shot('again-what-changed', 1500);
    await p.click('.trybtn:not(.on)', { force: true }); await p.waitForTimeout(1500); await step('compare'); await shot('again-first-change-shown-again', 2500); }
  await press('Keep the change');
  await step('friday'); await shot('friday-nine', 5000); await hold(0.45); await press('Open the gate'); await held(0.45); await shot('friday-five-to-ten', 1500); await hold(1); await step('fridayEnd'); await shot('friday-eleven', 1500); await press('Get ready for Saturday');
  await shot('gate-three-things', 3500 / speed + 2500); await sign('Timetable sign'); await p.waitForTimeout(700); await sign('Timetable sign'); await shot('board-straight-home', 1200); await sign('Barriers'); await shot('posts-up', 1500); await sign('Shuttle sign'); await p.waitForTimeout(700); await sign('Shuttle sign'); await shot('shuttle-sign', 1200);
  await hold(0.3); await press('Open the gate on Saturday'); await held(0.3); await shot('saturday-ten-past-nine', 1500); await hold(0.7); await held(0.7); await shot('saturday-half-past-nine', 1500); await hold(1); await step('saturdayEnd'); await shot('saturday-end', 1500); await press('See the two nights'); await shot('two-nights', 1500);
  if (again) {   // the extra path: go back to the gate once, put the barriers down, run Saturday again, then show the first Saturday again and keep it
    await press('Try different settings'); await step('gate'); await shot('again-gate', 3500 / speed + 2500); await sign('Barriers'); await shot('again-barriers-down', 1500);
    await hold(0.5); const t0 = Date.now(); await press('Open the gate on Saturday'); await held(0.5); await shot('again-saturday-half-way', 1500); await hold(1); await step('saturdayEnd'); console.log('the repeated Saturday took', Date.now() - t0, 'ms on this machine, with one stop for a picture'); await shot('again-saturday-end', 1500);
    await press('See the two nights'); await shot('again-two-nights', 1500); await p.click('.trybtn:not(.on)', { force: true }); await shot('again-first-saturday-shown-again', 1500); }
  await p.click('.sw[data-c="1"]', { force: true }); await shot('lantern-colour', 1500); await press('Finish'); await shot('end', 1500);
  console.log('record written:', await p.evaluate(() => localStorage.getItem('citystreets.v1'))); await p.close(); }
console.log('the discoveries:', await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('citystreets.discovery.v1') || '{}').got || {}).join(', ')).catch(() => 'the page is gone'));
console.log(errors ? `${errors} page errors` : 'no page errors'); await browser.close(); srv.close(); process.exit(errors ? 1 : 0);
