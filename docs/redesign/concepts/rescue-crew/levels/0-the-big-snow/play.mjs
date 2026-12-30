// Plays The Big Snow by its sample path (BRIEF.md, "The sample path for play.mjs") and saves a numbered picture of every step into a new folder
// pictures/<run>/, with a contact sheet. Things in the picture are clicked and dragged with the mouse at the places the level publishes on
// window.rescue.targets; the band's buttons are pressed by their instruction marks or their words. Run it by its full path:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=r1
//   options: --size=1366x768   --second (then a game part-way through: the map without the title, "Skip the ride", "Skip the instructions")
//            --at=<step>[,<step>...] (single pictures)   --quick (no 30-second waits on the pages)
// It serves docs/redesign on port 8911, or --port=, (or uses the server that is already there), proves the ride's path under Node, and prints the counts,
// the discoveries and the record.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const PORT = +((process.argv.find((a) => a.startsWith('--port=')) || '=8911').split('=')[1]), folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
let srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res) => { srv.once('error', () => { srv = null; res(); }); srv.listen(PORT, res); });
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const s = a.replace(/^--/, ''), i = s.indexOf('='); return i < 0 ? [s, true] : [s.slice(0, i), s.slice(i + 1)]; }));
const [VW, VH] = (args.size || '1280x720').split('x').map(Number), run = args.run || `run-${Date.now()}`;
const out = path.join(here, 'pictures', run); fs.mkdirSync(out, { recursive: true });
const URL0 = `http://localhost:${PORT}/${folder}/index.html`;
let n = 0, failed = 0; const log = [], T0 = Date.now(), shots = [];

// ---- the ride, proved under Node: the plough's heading never jumps, and the camera's heading stays near the plough's ------------------------------------
{ const ride = await import(pathToFileURL(path.join(here, 'ride.js')).href), P = await import(pathToFileURL(path.join(root, 'concepts/world/path.js')).href);
  const jumps = P.checkPath(ride.path), cam = P.compareCamera(ride.path, (d) => ride.camHeading(d), 0.5, 30), turn = ride.turnRates();
  console.log(`ride: length ${ride.path.length.toFixed(1)}, checkPath ${jumps.length ? 'FAILS ' + JSON.stringify(jumps) : 'passes'}, compareCamera ${cam.length ? 'FAILS ' + JSON.stringify(cam.slice(0, 3)) : 'passes'}, the camera turns at most ${turn.max.toFixed(1)} degrees in a second`);
  if (jumps.length || cam.length || turn.max > 40) failed++; }

const b = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
let ctx = await b.newContext({ viewport: { width: VW, height: VH } });
let page = null; const sleep = (ms) => page.waitForTimeout(ms);
const FORBID = ['points', 'score', 'trial', 'placeholder', 'lens', 'solution', 'smoke'];
async function newPage(url) { page = await ctx.newPage(); page.setDefaultTimeout(300000); page.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', e.message); }); page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 300)); }); await page.goto(url); }
async function shot(name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f); await check(name); log.push(`${((Date.now() - T0) / 1000).toFixed(1)}s ${name}`); }
async function check(name) { const r = await page.evaluate((FORBID) => { const nx = [...document.querySelectorAll('.pc-next')].filter((e) => e.getBoundingClientRect().width > 2 && getComputedStyle(e).visibility !== 'hidden');
    const text = document.body.innerText; const bad = FORBID.filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text));
    const say = (document.getElementById('say').innerText || '').trim(), ife = window.rescue ? window.rescue.ife() : '';
    return { next: nx.map((e) => e.getAttribute('aria-label') || e.textContent.trim().slice(0, 30) || e.className), bad, say: say || (ife ? `(Ife) ${ife}` : '') }; }, FORBID);
  if (r.next.length > 1) { console.log(`  [${name}] MORE THAN ONE next press:`, r.next); failed++; }
  if (r.bad.length) { console.log(`  [${name}] forbidden words:`, r.bad); failed++; }
  console.log(`  ${name}: next=${JSON.stringify(r.next)} say="${r.say.slice(0, 110)}"`); }
const target = async (k) => { for (let i = 0; i < 900; i++) { const p = await page.evaluate((key) => window.rescue && window.rescue.targets[key], k); if (p) return p; await sleep(100); } throw new Error(`no target ${k}`); };
async function clickAt(k, wait = 400) { const [x, y] = await target(k); await page.mouse.move(x, y, { steps: 4 }); await sleep(60); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
async function dragTo(a, z, wait = 900) { const [x0, y0] = await target(a); await page.mouse.move(x0, y0, { steps: 3 }); await page.mouse.down(); await sleep(80); const [x1] = await target(z); await page.mouse.move(x1, y0 + 4, { steps: 30 }); await sleep(250); await page.mouse.up(); await sleep(wait); }
async function band(sel, wait = 450) { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 180000 }); await l.click({ force: true, timeout: 300000 }); await sleep(wait); }
const bandText = (t, wait) => band(`button:has-text("${t}")`, wait);
const ev = (f, a) => page.evaluate(f, a);
async function waitFor(f, ms = 30000, what = '') { const t = Date.now(); while (Date.now() - t < Math.max(ms, 600000)) /* a busy machine is slow */  { if (await ev(f)) return true; await sleep(150); } console.log(`  waited for ${what || f.toString().slice(0, 80)}`); failed++; return false; }
const step = () => ev(() => window.rescue.step);
// a page or a held sentence that waits: nothing changes on its own in 30 seconds
async function stays(name) { if (args.quick) return; const a = await ev(() => [window.rescue.step, document.getElementById('say').innerText, window.rescue.ife(), document.querySelector('#tray').innerText]); await sleep(30000);
  const z = await ev(() => [window.rescue.step, document.getElementById('say').innerText, window.rescue.ife(), document.querySelector('#tray').innerText]);
  const same = JSON.stringify(a) === JSON.stringify(z); console.log(`  [${name}] after 30 seconds: ${same ? 'unchanged' : 'CHANGED'}`); if (!same) failed++; }
const info = () => ev(() => ({ step: window.rescue.step, counts: window.rescue.counts, record: window.rescue.record(), got: window.discovery ? window.discovery.got() : [], sizes: window.rescue.sizes(), music: window.game.music() }));

async function straight() {
  await newPage(`${URL0}?brief=1`); await sleep(1500);
  const t = await ev(() => ({ built: window.rescue.towerBuilt(), title: !!document.querySelector('.world-start'), shown: window.rescue.counts.startShown, done: window.rescue.worldDone() }));
  console.log(`  title: tower built ${t.built}, Start shown ${t.title} after ${t.shown} s, finished games from worldState('resc'): ${JSON.stringify(t.done)}`);
  if (t.built || !t.title || t.shown > 30) failed++; if (!t.done || t.done.length !== 11) failed++;
  await shot('title');
  await band('.world-start', 600); const mu = await ev(() => window.game.music()); console.log('  music after Start:', JSON.stringify(mu && mu.wanted)); if (!mu || !mu.wanted) failed++;
  await sleep(1200); await shot('map-arrive');
  await waitFor(() => { const s = document.querySelector('.tap'); return s && getComputedStyle(s).display !== 'none'; }, 15000, 'the sign');
  await sleep(500); await shot('map'); if (await ev(() => window.rescue.towerBuilt())) { console.log('  the valley was built before the sign was pressed'); failed++; }
  await clickAt('sign', 1200); await shot('dive');
  await sleep(3000); await shot('ride-1'); await sleep(4000); await shot('ride-2'); await sleep(3500); await shot('ride-3');
  await waitFor(() => window.rescue.step === 'night', 150000, 'the night'); await sleep(1500); await shot('night');
  // the mission briefing card, once in an attempt, with its one button as the only next press
  await waitFor(() => ['brief', 'colour'].includes(window.rescue.phase), 150000, 'the tower'); await sleep(900);
  if (await ev(() => window.rescue.phase === 'brief')) { await page.locator('.brief-go').waitFor({ state: 'visible', timeout: 180000 }); await sleep(500); await shot('brief'); await band('.brief-go', 700); } else { console.log('  no briefing card before the colours'); failed++; }
  await waitFor(() => window.rescue.phase === 'colour', 30000, 'the colours'); await sleep(600); await shot('colour');
  await clickAt('flag:purple', 1100); await shot('purple'); await clickAt('flag:teal', 1100); await clickAt('badge:lantern', 900); await shot('emblem');
  console.log('  sizes', JSON.stringify(await ev(() => window.rescue.sizes())));
  await bandText('Meet Tally', 400); await waitFor(() => window.rescue.step === 'tally-1' && document.querySelector('[data-instruct="next"]'), 15000, 'the first page about Tally'); await sleep(500); await shot('tally-1'); await stays('tally-1');
  await band('[data-instruct="next"]'); await shot('tally-2'); await band('[data-instruct="back"]'); await band('[data-instruct="next"]'); await band('[data-instruct="next"]'); await shot('tally-3');
  await band('[data-instruct="last"]', 600); await shot('slips');
  await clickAt('slip:bridge', 700); await shot('source'); await clickAt('overlay', 900);
  await waitFor(() => window.rescue.step === 'telescope-1', 8000, 'the telescope pages'); await sleep(400); await shot('telescope-1'); await stays('telescope-1');
  await band('[data-instruct="next"]'); await shot('telescope-2');
  await band('[data-instruct="showme"]', 600); await sleep(1200); await shot('show-me'); await waitFor(() => !document.querySelector('.ins-ghost'), 15000, '"Show me" to finish'); await sleep(500);
  await dragTo('scope', 'scopeTo:bridge', 1200); await shot('look-bridge'); console.log('  telescope', JSON.stringify(await ev(() => window.rescue.scope())));
  await band('[data-instruct="last"]', 600);
  await clickAt('sky', 500); await shot('nothing-there');
  await clickAt('photo', 1400); await shot('photo-bridge');
  await clickAt('ring:pond', 1500); await shot('look-pond'); await clickAt('photo', 1400); await shot('photo-pond');
  await clickAt('ring:bakery', 1500); await clickAt('photo', 1400); await shot('photo-bakery');
  await waitFor(() => document.querySelector('[data-instruct="hold"]'), 10000, 'the result'); await sleep(400); await shot('result-1'); await stays('result-1');
  await band('[data-instruct="hold"]', 600); await shot('result-2'); await band('[data-instruct="hold"]', 1600); await shot('end');
  await clickAt('pair:bridge', 900); await shot('pair-bridge'); await clickAt('overlay', 600);
  const f = await info(); console.log('  step', f.step, 'counts', JSON.stringify(f.counts)); console.log('  discoveries', JSON.stringify(f.got)); console.log('  record', JSON.stringify(f.record));
  if (f.got.length) { console.log('  a discovery was awarded in the opening'); failed++; }
  await page.close(); return f; }

async function second() {
  // a game part-way through: the level opens on the map, without the title
  await newPage(URL0); await sleep(1800);
  const t = await ev(() => ({ title: !!document.querySelector('.world-start'), step: window.rescue.step }));
  console.log(`  second play: title ${t.title ? 'SHOWS' : 'does not show'}, step ${t.step}`); if (t.title) failed++;
  await waitFor(() => document.querySelector('.tap'), 15000, 'the sign'); await sleep(400); await shot('second-map');
  await clickAt('sign', 1500); const skip = await page.locator('.bs-skip').count(); console.log(`  "Skip the ride" ${skip ? 'is offered' : 'is NOT offered'}`); if (!skip) failed++;
  await shot('second-ride'); await band('.bs-skip', 2500); await shot('second-tower');
  await clickAt('flag:green', 900); await clickAt('badge:paw', 900); await bandText('Meet Tally', 400);
  await waitFor(() => document.querySelector('[data-instruct="skip"]'), 15000, '"Skip the instructions"'); await shot('second-skip'); await band('[data-instruct="skip"]', 500);
  await clickAt('slip:pond', 700); await clickAt('overlay', 900);
  await waitFor(() => document.querySelector('[data-instruct="skip"]'), 15000, '"Skip the instructions" on the telescope'); await band('[data-instruct="skip"]', 500);
  await clickAt('ring:bridge', 1500); await shot('second-look');
  console.log('  record', JSON.stringify(await ev(() => window.rescue.record()))); await page.close(); }

try {
  if (args.at) { for (const at of String(args.at).split(',')) { await newPage(`${URL0}?at=${at}`); await sleep(['ride'].includes(at) ? 9000 : ['night'].includes(at) ? 2500 : at.startsWith('result') || at === 'end' ? 9000 : 4500);
      const f = path.join(out, `${at}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f); await check(at); await page.close(); } }
  else { await straight(); if (args.second) await second(); }
  console.log(log.join('\n'));
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 4 * 490 + 50, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 14px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(4,480px);gap:10px;padding:10px}figure{margin:0}img{width:480px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg'), shots.length, 'pictures');
} catch (e) { console.log('FAILED', e.message); failed++; if (page) await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); }
finally { await b.close(); if (srv) srv.close(); }
console.log(failed ? `${failed} problems` : 'no problems'); process.exit(failed ? 1 : 0);
