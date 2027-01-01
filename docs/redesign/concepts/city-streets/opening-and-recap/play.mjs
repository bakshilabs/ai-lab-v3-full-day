// Plays the opening and then the closing of City Streets from start to finish, takes the sample path, and saves a 1280 by 720 picture of every step
// in pictures/play/, numbered in order. It prints one line for each picture and every page error, and it starts and stops its own server on port 8811.
//   node play.mjs            plays both pieces at the real speed (about ten minutes on the recording machine, which draws in software)
//   node play.mjs 3          plays the animations three times faster, for a quick check only
//   node play.mjs 1 opening  plays only the opening ("closing" plays only the closing)
// The sample path: the child looks at all six places, tries all three goals in the order cars, bus, people on foot, and starts with "People cross safely".
// In the closing the child chooses safe crossings, clean air and reaching the hospital. The closing is then opened once more with a record of an hour
// in which little was changed, to show that the district is only as improved as the record says.
// It uses the pre-installed Playwright Chromium (do not install Playwright), with the same launch flags as ../district/shoot.mjs.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const speed = +(process.argv[2] || 1) || 1, only = process.argv[3] || '', out = process.env.OUT || path.join(here, 'pictures/play'), PORT = +(process.env.PORT || 8811), WAIT = 300000;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
fs.mkdirSync(out, { recursive: true }); for (const f of fs.readdirSync(out)) if (/^\d\d-.*\.jpg$/.test(f) && !only) fs.unlinkSync(path.join(out, f));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), ctx = await b.newContext({ viewport: { width: 1280, height: 720 } }), p = await ctx.newPage();
let errors = 0, n = only === 'closing' ? 40 : 0; p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CON', m.text()); } });
const url = (page) => `http://localhost:${PORT}/concepts/city-streets/opening-and-recap/${page}?fx=on&speed=${speed}`;
const open = async (page) => { await p.goto(url(page)); await p.waitForFunction(() => window.part && window.part.G.step !== 'load', null, { timeout: WAIT }); };
// saves the next picture after waiting ms, and prints its name, its size and the step the page says it is on
async function shot(name, ms = 1500) { await p.waitForTimeout(ms / speed + 400); await p.waitForFunction(() => { const v = document.querySelector('.veil'); return !v.classList.contains('on') && +getComputedStyle(v).opacity < 0.02; }, null, { timeout: WAIT }); await p.waitForTimeout(500);   // never in the middle of a cut between two views
  const file = path.join(out, `${String(++n).padStart(2, '0')}-${name}.jpg`); let q = 86; do { await p.screenshot({ path: file, type: 'jpeg', quality: q, timeout: 180000 }); q -= 8; } while (fs.statSync(file).size > 300000 && q > 40);
  console.log(path.basename(file), fs.statSync(file).size, 'bytes, step:', await p.evaluate(() => `${window.part.G.step} | ${document.getElementById('step').textContent}`)); }
const click = (t) => p.getByRole('button', { name: t, exact: true }).click({ force: true, timeout: WAIT });
const step = (name) => p.waitForFunction((name) => window.part.G.step === name && !window.part.busy, name, { timeout: WAIT });
// clicks a thing in the picture: the page says where it is in the world, and the stage's own projection gives the place on the screen
async function tap(name, id) { const q = await p.evaluate(([name, id]) => window.partProject(...window.part.spot(name, id), document.getElementById('c').getBoundingClientRect()), [name, id]); await p.mouse.move(q[0], q[1]); await p.waitForTimeout(700); await p.mouse.click(q[0], q[1]); }
const record = () => p.evaluate(() => localStorage.getItem('citystreets.v1'));

if (only !== 'closing') {
  await open('index.html'); await p.evaluate(() => localStorage.removeItem('citystreets.v1')); await open('index.html');
  await shot('bridge', 2500); await click('Drive into the town'); await shot('driving-in', 2600); await step('board'); await shot('board', 1500);
  for (const id of ['school', 'shops', 'hospital', 'work', 'park', 'homes']) { await tap('marker', id); await step('visit'); await shot(`place-${id}`, 2200); await click('Back to the bus'); await step('board'); if (id === 'school') await shot('board-one-seen', 800); }
  await shot('board-all-seen', 800); await click('Next'); await shot('queue-moves', 1200); await step('box'); await shot('goal-frame-empty', 1500);
  const GOALS = ['cars', 'bus', 'crossing'];
  // Each test is held at three moments (6, 14 and 22 of its 25 seconds), so that the picture shows the test itself and not its end
  const held = async (name) => { await p.waitForFunction(() => window.part.paused, null, { timeout: WAIT }); await shot(name, 0); await p.evaluate(() => window.part.release()); };
  for (const [i, goal] of GOALS.entries()) { await tap('card', goal); await shot(`card-${goal}-in-frame`, 900); await p.evaluate(() => window.part.hold([6, 14, 22])); await click('Try it');
    await held(`test-${goal}-early`); await held(`test-${goal}-middle`); await held(`test-${goal}-late`); await step('result'); await shot(`result-${goal}`, 2200); console.log('  result:', await p.evaluate((g) => JSON.stringify(window.part.G.results[g]), goal));
    if (i < 2) { await click(i === 0 ? 'Try another goal' : 'Try the last goal'); await step('box'); if (i === 0) await shot('eight-o-clock-again', 1000); } }
  await click('Go on'); await step('choose'); await shot('which-goal', 1500); await p.click('[data-goal="crossing"]', { force: true, timeout: WAIT }); await step('end'); await shot('opening-end', 1500);
  console.log('the record after the opening:', await record());
}
if (only !== 'opening') {
  await open('closing.html'); console.log('the closing built the district at better =', await p.evaluate(() => window.part.better), 'from the record', await record());
  await shot('ride-home', 2500); await click('Look at the street'); await step('street'); await shot('street-laid-out', 1800); await click('Next'); await step('debrief'); await shot('mission-debrief', 1800);
  await click("Florence's three questions"); await step('q1'); await click('Skip the questions'); await step('goals');   /* 7 Dec 2026: the debrief replaced the third look; the questions are skipped here (../game/pictures/debrief/ has them) */ await shot('goal-board-empty', 1500); await tap('goal', 'safe'); await shot('one-goal', 900); await tap('goal', 'air'); await tap('goal', 'hospital'); await shot('three-goals', 900);
  await tap('goal', 'air'); await shot('one-taken-back', 900); await tap('goal', 'air'); await p.waitForTimeout(600);
  await click('Put these goals on the bridge'); await shot('goals-go-up', 2600 * speed + 800); await step('end'); await shot('district-open', 1500); console.log('the record after the closing:', await record());
  // the same closing after an hour in which the child changed little: the street is still mostly for cars, and the town is less bright and less green
  await p.evaluate(() => localStorage.setItem('citystreets.v1', JSON.stringify({ goal: 'cars', route: { stops: ['Shops'], servesFarHomes: false }, street: ['parking', 'cars', 'cars', 'cars', 'cars', 'walking'], shuttle: { passed: [], untested: ['Rain', 'Fog', 'Night'] }, rush: { change: 'longer green lights for cars', concert: [] } })));
  await open('closing.html'); console.log('with little changed, better =', await p.evaluate(() => window.part.better)); await shot('little-changed-ride', 2500); await click('Look at the street'); await step('street'); await shot('little-changed-street', 1800);
  await p.evaluate(() => localStorage.removeItem('citystreets.v1'));
}
console.log(errors ? `finished with ${errors} page errors` : 'finished with no page errors'); await b.close(); srv.close(); process.exit(errors ? 1 : 0);
