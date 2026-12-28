// Plays Traffic Detective from start to finish and saves a 1280 by 720 picture of every step in pictures/play/, numbered in order.
//   node play.mjs                 the whole part at its real speed (the machine draws in software, so this takes a long time)
//   SPEED=4 node play.mjs         the same, with the animations played faster; for a quick check only
//   GO=bus STOP=6 node play.mjs   starts at one journey (driver, walker, nurse, bus, van) or at the last step (count), and stops after that many pictures
// It prints one line for each picture and every page error. It serves docs/redesign on port 8812 and uses the pre-installed Playwright Chromium.
// The sample child follows the journeys in the order driver, walk to school, nurse, bus, van, and at the end tries cars, vehicles and then people.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..'), PORT = +(process.env.PORT || 8812);
const SPEED = +(process.env.SPEED || 1), GO = process.env.GO || '', STOP = +(process.env.STOP || 999), out = path.resolve(here, process.env.OUT || 'pictures/play'), LONG = 600000;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
let errors = 0, n = 0; p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CON', m.text()); } }); p.setDefaultTimeout(LONG);
const done = async (code) => { console.log('the discoveries:', await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('citystreets.discovery.v1') || '{}').got || {}).join(', ')).catch(() => 'the page is gone')); console.log(`${n} pictures, ${errors} page errors`); await b.close(); srv.close(); process.exit(code); };
fs.mkdirSync(out, { recursive: true }); if (!GO && !process.env.OUT) for (const f of fs.readdirSync(out)) if (f.endsWith('.jpg')) fs.unlinkSync(path.join(out, f));
const shot = async (name, ms = 900) => { await p.waitForTimeout(ms / SPEED + 250); const file = path.join(out, `${String(++n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84, timeout: LONG }); console.log(path.basename(file), fs.statSync(file).size, 'bytes'); if (n >= STOP) await done(0); };
const want = (w) => p.waitForFunction((w) => window.td && window.td.want === w, w, { timeout: LONG });
const at = (pt) => p.evaluate((pt) => window.trialProject(...pt, document.getElementById('c').getBoundingClientRect()), pt);
const tapMark = async () => { await want('tap'); const q = await at(await p.evaluate(() => window.td.point)); await p.mouse.move(q[0], q[1]); await p.waitForTimeout(150); await p.mouse.click(q[0], q[1]); };
const press = (t) => p.getByRole('button', { name: t, exact: true }).click({ force: true, timeout: LONG });
const seen = (name) => p.waitForFunction((name) => window.td.seen.includes(name), name, { timeout: LONG });
try {
  await p.goto(`http://localhost:${PORT}/concepts/city-streets/traffic-detective/index.html?fx=on&speed=${SPEED}${GO ? `&go=${GO}` : ''}`); await p.waitForFunction(() => window.td && window.td.want, null, { timeout: LONG });
  // what the sample child does in each journey: the button that starts it, the name of each step that needs a click in the picture, moments in between worth a picture, and the photograph that gets the pin
  const PLAY = {
    driver: { go: 'Go with the driver', beats: ['queue-from-behind', 'face-in-the-queue', 'nearly-at-the-cable'], photo: 1 },
    walker: { go: 'Go with them', beats: ['kerb', 'island'], mid: [['walker-waiting', 'waiting', 5200], ['walker-green', 'green-figure', 500]], photo: 0 },
    nurse: { go: 'Go with the nurse', beats: ['first-street', 'second-street', 'third-street'], photo: 1 },
    bus: { go: 'Go with the bus rider', beats: ['bus-in-queue', 'twenty-counted', 'four-left-behind'], mid: [['bus-counting', 'counting', 4200]], photo: 1 },
    van: { go: 'Go with the van driver', beats: ['loading-place-full', 'still-full'], mid: [['van-turning', 'turning-round', 6000]], photo: 0 },
  };
  const ids = GO && PLAY[GO] ? [GO] : GO === 'count' ? [] : Object.keys(PLAY);
  for (const [n0, id] of ids.entries()) { const J = PLAY[id];
    if (!GO) { await want('person'); await shot(n0 ? `choose-after-${ids[n0 - 1]}` : 'board-florence-counted-cars', 2500); const q = await at(await p.evaluate((id) => window.td.person(id), id)); await p.mouse.move(q[0], q[1]); await p.waitForTimeout(150); await p.mouse.click(q[0], q[1]); }
    await want('button'); await shot(`${id}-meet`, 1500); await press(J.go);
    for (const [k, name] of J.beats.entries()) { await want('tap'); await shot(`${id}-${name}`, 1500); await tapMark(); for (const [words, mname, ms] of (J.mid || [])) if (k === 0) { await seen(words); await shot(`${id}-${mname}`, ms); } }
    await want('button'); await shot(`${id}-end`, 900); await press('See the photographs'); await want('photo'); await p.waitForTimeout(800); await p.click(`#over .photo[data-photo="${J.photo}"]`, { force: true }); await shot(`${id}-photograph-chosen`, 600); await press('Put my pin here'); await shot(`${id}-pin-in`, 1200); }
  if (GO && PLAY[GO]) await done(errors ? 1 : 0);
  await want('word'); await shot('count-five-pins-in', 2600);
  for (const [i, w] of ['cars', 'vehicles', 'people'].entries()) { if (i) await p.evaluate(() => { window.td.hold = true; }); await press(w); if (i) { await seen(`fill-${i}`); await shot(`count-${w}-filling`, 300); await p.evaluate(() => { window.td.hold = false; }); } await want('word'); await shot(`count-${w}`, 900); }   // the filling is held part-way while its picture is taken
  await press('Go on'); await shot('end', 2500);
  // this part reads nothing from the record of the game and writes nothing, and this line shows it
  console.log('RECORD citystreets.v1 =', await p.evaluate(() => { try { return localStorage.getItem('citystreets.v1'); } catch (e) { return 'cannot be read'; } }));
} catch (e) { console.log('FAILED', e.message.split('\n')[0]); await done(1); }
await done(errors ? 1 : 0);
