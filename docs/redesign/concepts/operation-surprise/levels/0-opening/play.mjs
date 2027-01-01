// Plays the opening of Operation Surprise, "We just won't tell Nook", by its sample path (BRIEF.md, "The sample path for play.mjs") and saves a
// numbered picture of every step into a new folder pictures/<run>/, with a contact sheet (sheet.jpg). Things in the picture are clicked with the
// mouse at the places the level publishes on window.surprise.targets; the band's buttons are pressed by their instruction marks or their words.
// Then, in the same browser (the device remembers the first play), a second play checks that the title is not shown again, that "Skip the ride" is
// offered, and that "Skip the instructions" shows on the first page of each run and works. Run it by its full path with the Mac's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=r1
//   --replay: a new attempt (?journey=off): no title, no map and no ride, the briefing card over the porch, and the record is written as in a whole play
//   options: --size=1366x768   --at=<step>[,<step>...] (one picture of each step, opened by its address)   --test (one picture of ?at=look)
// It checks the route of the ride with world/path.js, serves docs/redesign on port 9642 or the next free one, and prints the counts,
// the record, the sizes of the people, the camera's fastest turn in the ride and the times.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
let PORT = (process.argv.includes('--port') ? +process.argv[process.argv.indexOf('--port') + 1] : 9642) /* --port gives the port */; const folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
let srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res) => { srv.on('error', (e) => { if (e.code === 'EADDRINUSE' && PORT < 9649) srv.listen(++PORT); else throw e; }); srv.once('listening', res); srv.listen(PORT); });
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const [VW, VH] = (args.size || '1280x720').split('x').map(Number), run = args.run || `run-${Date.now()}`;
const out = path.join(here, 'pictures', run); fs.mkdirSync(out, { recursive: true });
const URL0 = `http://localhost:${PORT}/${folder}/index.html`;
let failed = 0; const log = [], T0 = Date.now(), shots = [];

// the route of the ride: no heading may jump (world/path.js)
{ const { checkPath } = await import(pathToFileURL(path.join(root, 'concepts/world/path.js')).href), R = await import(pathToFileURL(path.join(here, 'route.js')).href);
  const res = checkPath(R.path); const bad = Array.isArray(res) ? res : []; console.log(`route: ${Math.round(R.path.length)} units; checkPath ${bad.length ? 'FOUND ' + JSON.stringify(bad).slice(0, 300) : 'passes'}`); if (bad.length) failed++; }

const b = await chromium.launch({ timeout: 180000, args: process.platform === 'darwin' ? ['--ignore-gpu-blocklist'] : ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const SLOW = process.platform === 'darwin' ? 1 : 10;   // the cloud copy draws one or two pictures a second: every limit is longer there
const ctx = await b.newContext({ viewport: { width: VW, height: VH } });
const page = await ctx.newPage(); if (process.platform !== 'darwin') page.setDefaultTimeout(600000); page.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', (e.stack || e.message).split('\n').slice(0, 4).join(' | ')); }); page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 300)); });
await page.route('**/game/index.html', (r) => r.fulfill({ status: 204 }));   // the last press would open the joined game: here it stays on this page
let n = 0;
const sleep = (ms) => page.waitForTimeout(ms);
async function shot(name, o = {}) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f); await check(name, o); log.push(`${((Date.now() - T0) / 1000).toFixed(1)}s ${name}`); }
async function check(name, o = {}) { const r = await page.evaluate(() => { const vis = (e) => { const q = e.getBoundingClientRect(); return q.width > 2 && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).display !== 'none'; };
    const nx = [...document.querySelectorAll('[data-press="next"]')].filter(vis);
    const text = document.body.innerText; const bad = ['points', 'score', 'trial', 'placeholder', 'lens', 'solution', 'smoke'].filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text));
    const bubbles = [...document.querySelectorAll('.os-bubble')].filter(vis).length;
    // the pointing rings must lie wholly inside the window
    const rings = [...document.querySelectorAll('.ins-ring')].filter(vis).map((e) => e.getBoundingClientRect()).filter((q) => q.left < -1 || q.top < -1 || q.right > innerWidth + 1 || q.bottom > innerHeight + 1).length;
    // words over the picture must not run out of the window
    const cut = [...document.querySelectorAll('.os-bubble, .os-said, .os-card, .os-devcard, .o0-name, .o0-plate .os-tell, .os-hat .os-tell')].filter(vis).map((e) => e.getBoundingClientRect()).filter((q) => q.left < 0 || q.top < 0 || q.right > innerWidth || q.bottom > innerHeight).length;
    const say = document.getElementById('say'), band = say && say.closest('.band'); const over = band && say.scrollHeight > band.clientHeight + 2;
    return { next: nx.map((e) => e.getAttribute('aria-label') || e.textContent.trim().slice(0, 30) || e.className), bad, bubbles, rings, cut, over, say: say ? say.innerText.trim() : '', built: window.surprise.built, phase: window.surprise.phase, step: window.surprise.step }; });
  if (r.next.length > 1) { console.log(`  [${name}] MORE THAN ONE next press:`, r.next); failed++; }
  if (r.bad.length) { console.log(`  [${name}] forbidden words:`, r.bad); failed++; }
  if (r.bubbles > 1) { console.log(`  [${name}] ${r.bubbles} bubbles open at once`); failed++; }
  if (r.rings) { console.log(`  [${name}] ${r.rings} pointing rings run off the screen`); failed++; }
  if (r.cut) { console.log(`  [${name}] ${r.cut} boxes of words run off the screen`); failed++; }
  if (r.over) { console.log(`  [${name}] Florence's words run out of her band`); failed++; }
  if (!r.say && !o.emptyOk) { console.log(`  [${name}] Florence's box is empty`); failed++; }
  if (o.unbuilt && r.built) { console.log(`  [${name}] the house has been built behind the ${name}`); failed++; }
  console.log(`  ${name}: step=${r.step} phase=${r.phase} next=${JSON.stringify(r.next)} say="${r.say.slice(0, 90)}"`); return r; }
// (21 Dec 2026) the destination's sign shows only at the end of the arrival (world/arrive.js): wait until it is shown and its pop has finished before clicking it
const signReady = async (ms = 120000) => { for (let i = 0; i < ms * SLOW / 100; i++) { if (await page.evaluate(() => { const d = document.querySelector('.plate.nexttown'); return !!(window.surprise.targets.sign && d && d.style.display !== 'none' && !d.getAnimations().some((a) => a.animationName === 'world-pop' && a.playState === 'running')); })) return true; await sleep(100); } console.log('  the sign on the world map did not appear'); failed++; return false; };
const target = async (k) => { for (let i = 0; i < 80 * SLOW; i++) { const p = await page.evaluate((key) => window.surprise && window.surprise.targets[key], k); if (p) return p; await sleep(100); } throw new Error(`no target ${k}`); };
async function clickAt(k, wait = 350) { const [x, y] = await target(k); await page.mouse.move(x, y, { steps: 4 }); await sleep(60); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
async function band(sel, wait = 400) { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 30000 * SLOW }); await l.click({ force: true }); await sleep(wait); }
const bandText = (t, wait) => band(`#tray button:has-text("${t}")`, wait);
const NEXT = '[data-instruct="next"], [data-instruct="last"]';
const info = () => page.evaluate(() => ({ step: window.surprise.step, phase: window.surprise.phase, counts: window.surprise.counts, record: window.surprise.record() }));
const phaseIs = async (p, ms = 30000) => { for (let i = 0; i < ms * SLOW / 100; i++) { if ((await page.evaluate(() => window.surprise.phase)) === p) return true; await sleep(100); } console.log(`  phase ${p} did not come`); failed++; return false; };
async function sizes(name) { const bx = await page.evaluate(() => window.surprise.boxes()); console.log(`  sizes at ${name}:`, Object.entries(bx).map(([k, v]) => (Array.isArray(v) ? `${k} ${v.join('x')}` : `${k} ${v.h}px tall`)).join(', '));
  for (const [k, min] of [['juno', 300], ['granny', 280], ['teddy', 220]]) if (bx[k] && bx[k].h < min) { console.log(`  ${k} is ${bx[k].h}px, smaller than ${min}`); failed++; } return bx; }

// the mission briefing over the porch (PART-2-PLAN.md section 4): the family waits, and the band, the corner and every ring are out of sight, until its button is pressed
async function briefingCard() { await page.locator('.brief-go').waitFor({ state: 'visible', timeout: 30000 * SLOW }); await sleep(1500);
  const c = await page.evaluate(() => { const q = document.querySelector('.brief-card').getBoundingClientRect(), band = document.querySelector('.band'); return { words: document.querySelector('.brief-card').innerText.replace(/\s+/g, ' '), whole: q.left >= 0 && q.top >= 0 && q.right <= innerWidth && q.bottom <= innerHeight, band: getComputedStyle(band).visibility === 'hidden' || getComputedStyle(band).display === 'none', rings: document.querySelectorAll('.ins-ring').length, bubbles: document.querySelectorAll('.os-bubble').length }; });
  console.log('  the briefing card:', JSON.stringify(c)); if (!c.whole || !c.band || c.rings || c.bubbles) { console.log('  the briefing card is not alone over the porch'); failed++; }
  await shot('briefing', { emptyOk: true }); await band('.brief-go', 200); }
async function straight() {
  await page.goto(URL0); await sleep(2000); await shot('title', { emptyOk: true, unbuilt: true });
  await sleep(2500); const st = await page.evaluate(() => window.surprise.step); if (st !== 'title') { console.log('  the step moved behind the title:', st); failed++; }
  const t0 = Date.now(); await band('button.world-start', 300);
  await signReady(); console.log(`  the arrival on the map took ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  await sleep(400); await shot('map', { unbuilt: true }); await clickAt('sign', 200);
  const r0 = Date.now(); for (const at of [1500, 3600, 6500, 9000, 11000]) { await sleep(Math.max(0, at - (Date.now() - r0))); if ((await page.evaluate(() => window.surprise.phase)) !== 'ride') break; await shot(`ride-${(at / 1000).toFixed(1)}s`); }
  await phaseIs('arrive', 20000); console.log(`  the ride took ${((Date.now() - r0) / 1000).toFixed(1)}s from the press; the camera turned at most ${(await info()).counts.cam.maxTurn} degrees a second`);
  if ((await info()).counts.cam.maxTurn > 40) failed++;
  await briefingCard();
  await sleep(700); await shot('dad-asks'); await sizes('arrive'); await sleep(2900); await shot('nook-answers'); await sleep(3600); await shot('dad-leaves');
  const a0 = Date.now(); await page.locator(NEXT).first().waitFor({ state: 'visible', timeout: 15000 * SLOW }); console.log(`  "Next" could be pressed about ${((Date.now() - a0) / 1000 + 7.2).toFixed(1)}s after arriving`);
  await sleep(300); await shot('told-1'); await band(NEXT); await shot('told-2'); await band('[data-instruct="back"]'); await shot('told-1-again'); await band(NEXT); await band(NEXT); await shot('told-3');
  await band(NEXT, 600); await shot('colour');
  await clickAt('roll:teal', 1300); await shot('teal'); await clickAt('roll:violet', 1300); await shot('violet');
  await band('[data-instruct="hold"]', 300); await sleep(1200); await shot('granny'); await sleep(2600); await shot('teddy-runs');
  await page.locator(NEXT).first().waitFor({ state: 'visible', timeout: 15000 * SLOW }); await sleep(300); await shot('vision-1'); await sizes('clue');
  await band(NEXT); await shot('vision-2');
  await band('[data-instruct="showme"]', 1500); await shot('show-me'); await sleep(3800); await shot('show-me-after');
  await clickAt('vision', 900); await shot('vision-on');
  await band(NEXT); await shot('vision-3'); await band(NEXT, 700); await shot('look');
  await clickAt('ring:peep', 700); await shot('card-peep'); await clickAt('ring:gateSensor', 700); await shot('card-gate'); await clickAt('ring:letterbox', 700); await shot('card-letterbox');
  await clickAt('plate:gate', 200); await sleep(2200); await shot('teddy-to-gate'); await sleep(3200); await shot('gate'); await sleep(2600); await shot('gate-dropped');
  await bandText('Try the other way', 200); await sleep(3000); await shot('teddy-to-door'); await sleep(2800); await shot('door');
  await bandText('Try the other way', 200); await sleep(6200); await shot('gate-again');
  await page.locator('[data-o0="next"]').click(); await sleep(2000); await shot('walkie'); await sleep(5000); await shot('glass');
  await band('[data-instruct="hold"]', 800); await shot('end');
  const f = await info(); console.log('  step', f.step, 'phase', f.phase); console.log('  counts', JSON.stringify(f.counts)); console.log('  record', JSON.stringify(f.record));
  await bandText('Start Operation Surprise', 600);
  const f2 = await info(); console.log('  after the last press: moveOn', f2.counts.moveOn); return f2;
}
async function replay() {
  await page.goto(`${URL0}?journey=off`); await phaseIs('arrive', 60000); if (await page.locator('button.world-start').count()) { console.log('  the title shows on a replay'); failed++; }
  await briefingCard(); await page.locator(NEXT).first().waitFor({ state: 'visible', timeout: 30000 * SLOW }); await sleep(300); await shot('replay-told-1'); await band(NEXT); await band(NEXT); await band(NEXT, 600);
  await clickAt('roll:coral', 1300); await shot('replay-coral');
  const rec = await page.evaluate(() => ({ own: JSON.parse(localStorage.getItem('opsurprise.v1') || '{}'), attempt: JSON.parse(localStorage.getItem('opsurprise.attempt.v1') || '{}') })); console.log('  on the device:', JSON.stringify(rec));
  await band('[data-instruct="hold"]', 300); await phaseIs('vision', 30000); const after = await page.evaluate(() => JSON.parse(localStorage.getItem('opsurprise.v1') || '{}')); console.log('  after the colour is kept:', JSON.stringify(after));
  if (after.colour !== 'coral') { console.log('  the record was not written on a replay'); failed++; } if (!rec.attempt.briefed) { console.log('  the briefing was not marked'); failed++; } }
async function returning() {
  // the device remembers the first play: the title must not show, the ride offers its skip, and each run of pages offers "Skip the instructions"
  await page.goto(URL0); await sleep(2500); const title = await page.locator('button.world-start').count(); console.log(`  the title is ${title ? 'SHOWN again' : 'not shown again'}`); if (title) failed++;
  await signReady(); await shot('return-map');
  await clickAt('sign', 900); await shot('return-ride');
  const skipRide = await page.locator('#tray button.skip').count(); console.log(`  "Skip the ride" ${skipRide ? 'is offered' : 'is NOT offered'}`); if (!skipRide) failed++;
  if (skipRide) await bandText('Skip the ride', 300); await phaseIs('told', 20000); await sleep(400); await shot('return-told-1');
  let skip = await page.locator('[data-instruct="skip"]').count(); console.log(`  "Skip the instructions" on the first run ${skip ? 'is offered' : 'is NOT offered'}`); if (!skip) failed++;
  if (skip) await band('[data-instruct="skip"]', 600); await shot('return-colour');
  await clickAt('roll:coral', 1300); await band('[data-instruct="hold"]', 300); await phaseIs('vision', 20000); await page.locator(NEXT).first().waitFor({ state: 'visible', timeout: 15000 * SLOW }); await sleep(300); await shot('return-vision-1');
  skip = await page.locator('[data-instruct="skip"]').count(); console.log(`  "Skip the instructions" on the second run ${skip ? 'is offered' : 'is NOT offered'}`); if (!skip) failed++;
  if (skip) await band('[data-instruct="skip"]', 800); await shot('return-look');
  const f = await info(); if (f.phase !== 'look') { console.log('  the second skip did not go to the devices'); failed++; }
  console.log('  record after playing again', JSON.stringify(f.record));
}

try {
  if (args.test) args.at = 'look';
  if (args.at) { const list = args.at === 'all' ? ['title', 'map', 'arrive', 'told-1', 'told-2', 'told-3', 'colour', 'colour-chosen', 'clue', 'vision-1', 'vision-2', 'vision-3', 'look', 'test', 'test-door', 'test-gate', 'glass', 'end'] : String(args.at).split(',');
    for (const at of list) { const p2 = await ctx.newPage(); p2.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', at, (e.stack || e.message).split('\n').slice(0, 4).join(' | ')); }); await p2.goto(`${URL0}?at=${at}&record=none`);
      await p2.waitForTimeout(['title', 'map'].includes(at) ? 7000 : at === 'arrive' ? 2500 : at === 'clue' ? 5200 : ['test-door', 'test-gate', 'glass', 'end'].includes(at) ? 5000 : 3500);
      const f = path.join(out, `${at}.jpg`); await p2.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f); const bx = await p2.evaluate(() => window.surprise.boxes ? window.surprise.boxes() : {}); console.log(at, 'step', await p2.evaluate(() => window.surprise.step), JSON.stringify(bx)); await p2.close(); } }
  else if (args.replay) await replay();
  else { await straight(); await returning(); }
  console.log(log.join('\n'));
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 4 * 490 + 50, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 14px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(4,480px);gap:10px;padding:10px}figure{margin:0}img{width:480px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg'), shots.length, 'pictures');
} catch (e) { console.log('FAILED', e.message); failed++; await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); }
finally { await b.close(); if (srv) srv.close(); }
console.log(failed ? `${failed} problems` : 'no problems'); process.exit(failed ? 1 : 0);
