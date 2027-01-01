// Plays the opening, "A hat for a fish", by its sample path (BRIEF.md, "The sample path for play.mjs") and saves a numbered picture of every step
// into a new folder pictures/<run>/, with a contact sheet. Things in the picture are clicked with the mouse at the places the level publishes on
// window.fair.targets; the band's buttons are pressed by their instruction marks or their words. Run it by its full path with the Mac's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=r1
//   options: --size=1366x768   --again (presses the sign before the arrival has finished)   --return (starts at the ride, skips it, checks
//            the page of arrive.1 and "Skip the instructions")   --at=<step>[,<step>...] (single pictures of single page loads)
// It also checks the route of the ride with world/path.js, serves docs/redesign on port 8908, or the one given with --port= (or uses the server already there), and prints the
// counts, the record, the sizes of the people and things the brief measures, and the times.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const PORT = +(((process.argv.join(' ').match(/--port[= ](\d+)/)) || [])[1] || 8908), folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
let srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res) => { srv.once('error', () => { srv = null; res(); }); srv.listen(PORT, res); });
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const [VW, VH] = (args.size || '1280x720').split('x').map(Number), run = args.run || `run-${Date.now()}`;
const out = path.join(here, 'pictures', run); fs.mkdirSync(out, { recursive: true });
const URL0 = `http://localhost:${PORT}/${folder}/index.html`;
let failed = 0; const log = [], T0 = Date.now(), shots = [];

// the route of the ride: no heading may jump (world/path.js)
{ const { checkPath } = await import(pathToFileURL(path.join(root, 'concepts/world/path.js')).href), R = await import(pathToFileURL(path.join(here, 'route.js')).href);
  const res = checkPath(R.path); const bad = Array.isArray(res) ? res : (res && res.problems) || []; console.log(`route: ${Math.round(R.path.length)} units; checkPath ${bad.length ? 'FOUND ' + JSON.stringify(bad).slice(0, 300) : 'passes'}`); if (bad.length) failed++; }

const b = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: VW, height: VH } });
const page = await ctx.newPage(); page.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', (e.stack || e.message).split('\n').slice(0, 4).join(' | ')); }); page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 300)); });
await page.route('**/game/index.html', (r) => r.abort());   // the yard map of the joined game is not built yet: the last press stays on this page
let n = 0;
const sleep = (ms) => page.waitForTimeout(ms);
async function shot(name, o = {}) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f); await check(name, o); log.push(`${((Date.now() - T0) / 1000).toFixed(1)}s ${name}`); }
async function check(name, o = {}) { const r = await page.evaluate(() => { const vis = (e) => { const q = e.getBoundingClientRect(); return q.width > 2 && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).display !== 'none'; };
    const nx = [...document.querySelectorAll('[data-press="next"]')].filter(vis);
    const text = document.body.innerText; const bad = ['points', 'score', 'trial', 'placeholder', 'lens', 'solution', 'smoke'].filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text));
    const slip = document.querySelector('.disc-slip'); let covers = [];
    if (slip && vis(slip)) { const s = slip.getBoundingClientRect(); covers = [...document.querySelectorAll('[data-press="next"], [data-press="wait"]')].filter((e) => { const q = e.getBoundingClientRect(); return vis(e) && q.left < s.right && q.right > s.left && q.top < s.bottom && q.bottom > s.top; }).map((e) => e.className || e.tagName); }
    // tickets must never lie over one another
    const tks = [...document.querySelectorAll('.ii-ticket')].filter(vis).map((e) => e.getBoundingClientRect()); let lap = 0; for (let i = 0; i < tks.length; i++) for (let j = i + 1; j < tks.length; j++) { const a = tks[i], c = tks[j]; if (a.left < c.right - 2 && a.right > c.left + 2 && a.top < c.bottom - 2 && a.bottom > c.top + 2) lap++; }
    // the band's words must fit inside the band
    const say = document.getElementById('say'), band = say && say.closest('.band'); const over = band && say.scrollHeight > band.clientHeight + 2;
    return { next: nx.map((e) => e.getAttribute('aria-label') || e.textContent.trim().slice(0, 30) || e.className), bad, covers, lap, over, say: say ? say.innerText.trim() : '', built: window.fair.yardBuilt, phase: window.fair.phase }; });
  if (r.next.length > 1) { console.log(`  [${name}] MORE THAN ONE next press:`, r.next); failed++; }
  if (r.bad.length) { console.log(`  [${name}] forbidden words:`, r.bad); failed++; }
  if (r.covers.length) { console.log(`  [${name}] the slip covers`, r.covers); failed++; }
  if (r.lap) { console.log(`  [${name}] ${r.lap} tickets lie over one another`); failed++; }
  if (r.over) { console.log(`  [${name}] Florence's words run out of her band`); failed++; }
  if (!r.say && !o.emptyOk) { console.log(`  [${name}] Florence's box is empty`); failed++; }
  if (o.unbuilt && r.built) { console.log(`  [${name}] the yard has been built behind the ${name}`); failed++; }
  console.log(`  ${name}: phase=${r.phase} next=${JSON.stringify(r.next)} say="${r.say.slice(0, 100)}"`); return r; }
const target = async (k) => { for (let i = 0; i < 60; i++) { const p = await page.evaluate((key) => window.fair && window.fair.targets[key], k); if (p) return p; await sleep(100); } throw new Error(`no target ${k}`); };
async function clickAt(k, wait = 350) { const [x, y] = await target(k); await page.mouse.move(x, y, { steps: 4 }); await sleep(60); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
async function band(sel, wait = 400) { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 20000 }); await l.click({ force: true }); await sleep(wait); }
const bandText = (t, wait) => band(`.tray button:has-text("${t}")`, wait);
const fair = () => page.evaluate(() => ({ step: window.fair.step, phase: window.fair.phase, counts: window.fair.counts, mark: window.fair.record().mark, cap: window.fair.lastCapsule }));
const phaseIs = async (p, ms = 30000) => { for (let i = 0; i < ms / 100; i++) { if ((await page.evaluate(() => window.fair.phase)) === p) return true; await sleep(100); } return false; };
async function sizes(name) { const bx = await page.evaluate(() => window.fair.boxes()); console.log(`  sizes at ${name}:`, Object.entries(bx).map(([k, v]) => (Array.isArray(v) ? `${k} ${v.join('x')}` : `${k} ${v.w}x${v.h}`)).join(', ')); return bx; }

async function straight(again) {
  await page.goto(URL0); await sleep(1500); await shot('title', { emptyOk: true, unbuilt: true });
  const t0 = Date.now(); await band('button.world-start', 300); console.log(`  "Start" pressed ${((Date.now() - T0) / 1000).toFixed(1)}s after the page opened`);
  if (again) { await sleep(1400); await shot('map-early', { emptyOk: true, unbuilt: true }); await clickAt('sign', 300); }
  else { for (let i = 0; i < 120; i++) { if (await page.evaluate(() => !!document.querySelector('.plate.tap'))) break; await sleep(100); } console.log(`  the arrival on the map took ${((Date.now() - t0) / 1000).toFixed(1)}s`); await sleep(400); await shot('map', { unbuilt: true }); await clickAt('sign', 300); }
  // the ride: Florence's one sentence must stay the whole way
  const r0 = Date.now(); let says = new Set(); for (const at of [1200, 2600, 5000, 7600, 9600]) { await sleep(Math.max(0, at - (Date.now() - r0))); says.add(await page.evaluate(() => document.getElementById('say').innerText.trim())); await shot(`ride-${(at / 1000).toFixed(1)}s`); if ((await page.evaluate(() => window.fair.phase)) !== 'ride') break; }
  if (says.size !== 1) { console.log('  Florence\'s sentence changed during the ride:', [...says]); failed++; }
  await phaseIs('arrive', 15000); console.log(`  the ride took ${((Date.now() - r0) / 1000).toFixed(1)}s from the press`); await sleep(1200); await brief('briefing'); await sleep(250); await shot('arrive-pop', { emptyOk: true });
  await sleep(1400); await shot('arrive-title', { emptyOk: true });
  const a0 = Date.now(); await page.locator('[data-instruct="next"], [data-instruct="last"]').first().waitFor({ state: 'visible', timeout: 15000 }); console.log(`  "Next" could be pressed ${((Date.now() - a0 + 1650) / 1000).toFixed(1)}s after arriving`);
  await sleep(300); await shot('arrive.2'); await sizes('arrive'); await band('[data-instruct="next"], [data-instruct="last"]', 600);
  await shot('pull');
  for (const [i, name] of [[1, 'fish-hat'], [2, 'snail-skates'], [3, 'moon-umbrella']]) { await clickAt('lever', 150); const p0 = Date.now(); await shot(`${name}-rattle`); await sleep(2700 - (Date.now() - p0)); const f = await fair(); console.log(`  pull ${i}: capsule to model ${f.cap}s`); if (i < 3) await shot(name); }
  await sleep(1700); await shot('nobody.1'); await sizes('nobody');
  await band('[data-instruct="next"]'); await shot('nobody.2'); await band('[data-instruct="back"]'); await band('[data-instruct="next"]'); await band('[data-instruct="next"]'); await shot('nobody.3');
  await band('[data-instruct="last"], [data-instruct="next"]', 600); await shot('find-my-workshop');
  for (const name of ['cloud-leash', 'soup-socks', 'only-rattles']) { await clickAt('lever', 2800); await shot(name); }
  await clickAt('model:snailSkates', 1200); await shot('snail-trick');
  await bandText('Find my workshop', 2600); await shot('shed'); await sizes('shed');
  await clickAt('tin:coral', 3600); await shot('coral'); await clickAt('tin:teal', 3600); await shot('teal');
  await clickAt('stamp:paw', 2600); await shot('paw'); await clickAt('stamp:cog', 2600); await shot('cog'); await sizes('mark');
  await bandText('My shed is ready', 2400); await shot('call');
  const f = await fair();   // read before the last press: outside the game the press leaves the page for the yard map
  await bandText('Go to the yard map', 800);
  console.log('  step', f.step, 'phase', f.phase, 'counts', JSON.stringify(f.counts)); console.log('  record mark', JSON.stringify(f.mark)); return f;
}
// the mission briefing over the yard (../../../explorer/briefing.js): the card stands alone, without the band, a bubble, the title or the corner button
async function brief(name) { await page.locator('.brief-go').first().waitFor({ state: 'visible', timeout: 60000 }); await sleep(900); if (name) await shot(name, { emptyOk: true });
  const r = await page.evaluate(() => { const vis = (e) => { const q = e.getBoundingClientRect(), st = getComputedStyle(e); return q.width > 2 && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05; }; const c = document.querySelector('.brief-card'), p = c.querySelector('p'), q = c.getBoundingClientRect(), v = document.getElementById('view').getBoundingClientRect();
    return { also: [...document.querySelectorAll('.band, .press-corner, .ii-bub, .ii-pop, .disc-glass')].filter(vis).map((e) => e.className), cut: p.scrollHeight > p.clientHeight + 1 || q.top < v.top || q.bottom > v.bottom + 1 || q.left < 0 || q.right > innerWidth }; });
  console.log(`  the briefing card: ${r.cut ? 'CUT' : 'whole'}; also on the screen: ${r.also.join(', ') || 'nothing'}`); if (r.cut || r.also.length) failed++; await band('.brief-go', 300); }
async function returning() {
  // a first visit has read the arrival's page and seen the ride
  await page.goto(`${URL0}?at=arrive`); await sleep(1500); await brief(); await sleep(1500); await band('[data-instruct="next"], [data-instruct="last"]', 300);
  await page.evaluate(() => localStorage.setItem('inventions.ride.seen', '1'));
  await page.goto(`${URL0}?at=ride`); await sleep(1600); await shot('return-ride');
  const skipRide = await page.locator('.tray button.skip').count(); console.log(`  "Skip the ride" ${skipRide ? 'is offered' : 'is NOT offered'}`); if (!skipRide) failed++;
  await bandText('Skip the ride', 300); await phaseIs('arrive', 5000); await sleep(3600); await shot('return-arrive.1');
  const r = await page.evaluate(() => ({ say: document.getElementById('say').innerText.trim(), skip: !!document.querySelector('[data-instruct="skip"]') }));
  if (!/This is Juno/.test(r.say)) { console.log('  arrive.1 does NOT show'); failed++; } else console.log('  arrive.1 shows');
  if (!r.skip) { console.log('  "Skip the instructions" is NOT offered'); failed++; } else console.log('  "Skip the instructions" is offered');
  await band('[data-instruct="skip"]', 600); await shot('return-skipped');
  const f = await fair(); console.log('  counts', JSON.stringify(f.counts));
}

// through an instruction run or a held sentence to its end, however slowly the page draws
async function through() { for (let k = 0, still = 0; k < 150 && still < 3; k++) { const l = page.locator('.tray [data-instruct="next"], .tray [data-instruct="last"], .tray [data-instruct="hold"], .tray [data-instruct="showme"]').first(); if (await l.isVisible().catch(() => false)) { still = 0; await l.click({ force: true, timeout: 5000 }).catch(() => {}); await sleep(700); } else { still = await page.evaluate(() => !!document.body.dataset.instruct) ? 0 : still + 1; await sleep(500); } } }
// the careless path, for ../../game/play.mjs --careless: the shortest way through the level, with nothing looked at that need not be
async function careless() {
  await page.goto(URL0); await band('button.world-start', 300); await clickAt('sign', 300); await phaseIs('arrive', 90000); await brief(); await page.locator('[data-instruct="next"], [data-instruct="last"]').first().waitFor({ state: 'visible', timeout: 60000 });
  await through();
  for (let k = 0; k < 3; k++) await clickAt('lever', 3200); await sleep(1700);
  await through();
  await bandText('Find my workshop', 2600); await clickAt('tin:teal', 3600); await clickAt('stamp:cog', 2600); await bandText('My shed is ready', 2400); const f = await fair(); await bandText('Go to the yard map', 800); return f; }

try {
  if (args.at) { for (const at of String(args.at).split(',')) { const p2 = await ctx.newPage(); p2.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', at, (e.stack || e.message).split('\n').slice(0, 4).join(' | ')); }); await p2.goto(`${URL0}?at=${at}`); await p2.waitForTimeout(['title', 'map'].includes(at) ? 7000 : at === 'ride' ? 6000 : 4200);
      const f = path.join(out, `${at}.jpg`); await p2.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f); const bx = await p2.evaluate(() => window.fair.boxes()); console.log(at, 'saved', JSON.stringify(bx)); await p2.close(); } }
  else if (args.return) await returning();
  else await straight(!!args.again);
  console.log(log.join('\n'));
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 4 * 490 + 50, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 14px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(4,480px);gap:10px;padding:10px}figure{margin:0}img{width:480px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg'), shots.length, 'pictures');
} catch (e) { console.log('FAILED', e.message); failed++; await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); }
finally { await b.close(); if (srv) srv.close(); }
console.log(failed ? `${failed} problems` : 'no problems'); process.exit(failed ? 1 : 0);
