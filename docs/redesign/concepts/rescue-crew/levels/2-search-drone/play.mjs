// Plays Search Drone by its sample path (BRIEF.md, "The sample path for play.mjs") and saves a numbered picture of every step into a new folder
// pictures/<run>/, with a contact sheet. Things in the picture are clicked and held with the mouse at the places the level publishes on
// window.rescue.targets; the band's buttons are pressed by their instruction marks or their words. Run it by its full path:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=r1
//   options: --size=1366x768   --second (play twice; the second time skips the instructions)   --at=<step>[,<step>...] (single pictures)
// Besides the rules' checks it lets go of the hold after half a second and checks that Scout rose and nothing was lost, takes a picture of the
// discovery slip at each of the three awards, and checks that the slip never touches the picture switch.
// It serves docs/redesign on port 8911, or --port=, (or uses the server that is already there) and prints the counts, the discoveries and the record.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const PORT = +((process.argv.find((a) => a.startsWith('--port=')) || '=8911').split('=')[1]), folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
let srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res) => { srv.once('error', () => { srv = null; res(); }); srv.listen(PORT, res); });
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const s = a.replace(/^--/, ''), i = s.indexOf('='); return i < 0 ? [s, true] : [s.slice(0, i), s.slice(i + 1)]; }));
const [VW, VH] = (args.size || '1280x720').split('x').map(Number), run = args.run || `run-${Date.now()}`;
const out = path.join(here, 'pictures', run); fs.mkdirSync(out, { recursive: true });
const URL0 = `http://localhost:${PORT}/${folder}/index.html`;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: VW, height: VH } });
let n = 0, failed = 0; const log = [], T0 = Date.now(); const shots = [];
const page = await ctx.newPage(); page.setDefaultTimeout(180000); page.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', e.message); }); page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 300)); });
const sleep = (ms) => page.waitForTimeout(ms);
async function shot(name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 84, timeout: 240000 }); shots.push(f); await check(name); log.push(`${((Date.now() - T0) / 1000).toFixed(1)}s ${name}`); }
async function check(name) { const r = await page.evaluate(() => { const vis = (e) => { const q = e.getBoundingClientRect(); return q.width > 2 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[hidden]'); };
    const nx = [...document.querySelectorAll('.pc-next')].filter(vis);
    const text = document.body.innerText; const bad = ['points', 'score', 'trial', 'placeholder', 'lens', 'solution', 'smoke'].filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text));
    const slip = document.querySelector('.disc-slip'); let covers = [], sw = false;
    if (slip && vis(slip)) { const s = slip.getBoundingClientRect(); const hit = (e) => { const q = e.getBoundingClientRect(); return q.width > 2 && q.left < s.right && q.right > s.left && q.top < s.bottom && q.bottom > s.top; };
      covers = [...document.querySelectorAll('button, .sd-ring, .sd-arrow')].filter((e) => vis(e) && !e.closest('.disc-slip, .disc-glass, .band') && hit(e)).map((e) => e.className || e.tagName);
      const swE = document.querySelector('.sd-switch'); sw = !!(swE && vis(swE) && hit(swE)); }
    const say = document.getElementById('say').innerText.trim(), juno = window.rescue.juno();
    return { next: nx.map((e) => e.getAttribute('aria-label') || e.textContent.trim().slice(0, 30) || e.className), bad, covers, sw, say: say || (juno ? `(Juno) ${juno}` : ''), step: window.rescue.step, clock: window.rescue.clock() }; });
  if (r.next.length > 1) { console.log(`  [${name}] MORE THAN ONE next press:`, r.next); failed++; }
  if (r.bad.length) { console.log(`  [${name}] forbidden words:`, r.bad); failed++; }
  if (r.covers.length) { console.log(`  [${name}] the slip covers`, r.covers); failed++; }
  if (r.sw) { console.log(`  [${name}] the slip touches the picture switch`); failed++; }
  if (!r.say) { console.log(`  [${name}] nobody is speaking`); }
  console.log(`  ${name}: step=${r.step} clock=${r.clock} next=${JSON.stringify(r.next)} say="${r.say.slice(0, 100)}"`); }
const target = async (k, tries = 80) => { for (let i = 0; i < tries; i++) { const p = await page.evaluate((key) => window.rescue && window.rescue.targets[key], k); if (p) return p; await sleep(100); } throw new Error(`no target ${k}`); };
async function clickAt(k, wait = 400) { const [x, y] = await target(k); await page.mouse.move(x, y, { steps: 4 }); await sleep(60); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
async function holdAt(k, ms, wait = 400) { const [x, y] = await target(k); await page.mouse.move(x, y, { steps: 4 }); await sleep(60); await page.mouse.down(); await sleep(ms); await page.mouse.up(); await sleep(wait); }
async function band(sel, wait = 450) { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 180000 }); await l.click({ force: true }); await sleep(wait); }
const bandText = (t, wait) => band(`button:has-text("${t}")`, wait);
const step = () => page.evaluate(() => window.rescue.step);
async function waitStep(s, ms = 40000) { const t = Date.now(); while (Date.now() - t < Math.max(ms, 180000)) /* a busy machine is slow */  { if ((await step()) === s) return; await sleep(200); } console.log(`  waited for step ${s}, it is ${await step()}`); failed++; }
const R = (fn) => page.evaluate(fn);
const info = () => page.evaluate(() => ({ step: window.rescue.step, counts: window.rescue.counts, record: window.rescue.record(), got: window.discovery ? window.discovery.got() : [], last: window.rescue.last(), facts: window.rescue.facts() }));
const got = () => page.evaluate(() => (window.discovery ? window.discovery.got() : []));
async function slipShot(id) { for (let i = 0; i < 900; i++) { if ((await got()).includes(id)) break; await sleep(100); } await sleep(700); await shot(`slip-${id.split('.')[1]}`); }
async function still() { for (let i = 0; i < 900; i++) { if (await R(() => window.rescue.state.cam === 'hover' && !window.rescue.state.busy)) return; await sleep(100); } }
// the hold fills by the picture's own time, so on a slow machine the button is held until Scout is low (at most a minute), not for a fixed 1.9 seconds
async function holdLow(k) { const [x, y] = await target(`ring:${k}`); await page.mouse.move(x, y, { steps: 4 }); await sleep(60); await page.mouse.down(); await sleep(1900);
  for (let i = 0; i < 300; i++) { if (await R(() => window.rescue.state.low || window.rescue.step === 'low')) break; await sleep(200); } await page.mouse.up(); await sleep(500); }
async function goLow(k, how) { await still(); await sleep(200); if (how === 'button') { await clickAt('lower', 2100); } else { await holdLow(k); } await waitStep('low', 60000); }

async function straight(second = false) {
  await page.goto(URL0); await sleep(900); await shot('start-1');
  if (second) { const skip = await page.locator('[data-instruct="skip"]').count(); console.log(`  second play: "Skip the instructions" ${skip ? 'is offered' : 'is NOT offered'}`); if (!skip) failed++; await band('[data-instruct="skip"]', 2400); }
  else { await sleep(1800); await band('[data-instruct="next"]'); await shot('start-2'); await band('[data-instruct="next"]', 900); await shot('start-3'); await band('[data-instruct="last"], [data-instruct="next"]'); }
  await waitStep('slip', 8000); await shot('slip');
  await clickAt('slip', 700); await shot('slip-open');
  if (second) { await clickAt('answer:look', 600); }
  else { await clickAt('answer:go', 2600); await shot('first-trip'); await band('[data-instruct="hold"]', 600); }
  await waitStep('fly'); await shot('fly');
  await clickAt('land', 500); await shot('empty-land');
  if (!second) {
    // Sledging Hill: the tryIt page, "Show me", an early let-go, then the hold
    await clickAt('mark:4', 400); await waitStep('over', 15000); await sleep(600); await shot('low-try');
    await band('[data-instruct="showme"]', 4600); for (let i = 0; i < 300 && await R(() => window.rescue.state.demo); i++) await sleep(200); /* the demonstration runs by the picture's own time: wait for it to end */ const afterShow = await R(() => ({ low: window.rescue.state.low, k: window.rescue.lowK(), step: window.rescue.step }));
    console.log('  after Show me', JSON.stringify(afterShow)); if (afterShow.low || afterShow.k > 0.01) { console.log('  Show me left Scout low'); failed++; } await shot('shown');
    const y0 = await R(() => window.rescue.scoutY()), pins0 = await R(() => window.rescue.pins().length);
    await holdAt('ring:4', 500, 50); await shot('let-go'); await sleep(1000);
    const early = await R(() => ({ low: window.rescue.state.low, k: window.rescue.lowK(), y: window.rescue.scoutY(), pins: window.rescue.pins().length, step: window.rescue.step }));
    console.log('  early let-go', JSON.stringify(early), 'Scout at first', y0.toFixed(2)); if (early.low || early.k > 0.01 || Math.abs(early.y - y0) > 0.05 || early.pins !== pins0 || early.step !== 'over') { console.log('  the early let-go lost something'); failed++; }
    await goLow(4, 'hold'); await sleep(400); await shot('low-4-ready'); await band('[data-instruct="last"], [data-instruct="next"]', 500); await shot('low-4');
    await clickAt('photo', 500); await slipShot('search.verysure');
    await clickAt('nobody', 700); await shot('checked-4');
    // Heron Hut: low, the heat picture and back, a photograph, the team
    await clickAt('mark:3', 400); await waitStep('over', 15000); await sleep(400); await shot('over-3');
    await goLow(3, 'hold'); await sleep(300); await shot('low-3');
    await clickAt('heat', 600); await shot('heat-3'); await clickAt('camera', 500);
    await clickAt('photo', 700); await shot('photo-3');
    await clickAt('send', 4000); await shot('family-going'); await waitStep('family', 2000);
    for (let i = 0; i < 900 && !(await page.locator('[data-instruct="hold"]').count()); i++) await sleep(200);
    await shot('family');
    await band('[data-instruct="hold"]', 600); await sleep(3600); await shot('result');
    await band('[data-instruct="hold"]', 900); await waitStep('mark'); await shot('mark');
    await clickAt('stop:1', 900); await shot('inspect-1'); await clickAt('overlay', 600);
    await clickAt('pinkind:jas', 900); await shot('inspect-jas'); await clickAt('overlay', 600);
    await bandText('Fly the search again', 900); await shot('again'); await band('[data-instruct="hold"]', 2400);
    await waitStep('slip'); await sleep(1500); await clickAt('slip', 600); await clickAt('answer:look', 600);
  }
  // the search with the footprints: the camera picture shows them; the two ways; straight to the hut with "Go lower"
  await waitStep('fly'); await clickAt('foot', 900); await shot('footprints');
  await clickAt('compare', 900); await slipShot('search.twoways'); await shot('compare'); await clickAt('compare', 600); await shot('compare-off');
  await clickAt('mark:3', 400); await waitStep('over', 15000);
  if (second) { await sleep(500); const skip = await page.locator('[data-instruct="skip"]').count(); console.log(`  second play, low look: "Skip the instructions" ${skip ? 'is offered' : 'is NOT offered'}`); if (skip) await band('[data-instruct="skip"]', 500); }
  await sleep(300); await goLow(3, 'button'); await shot('low-3b');
  await clickAt('photo', 600); await clickAt('send', 3000);
  for (let i = 0; i < 900 && !(await page.locator('[data-instruct="hold"]').count()); i++) await sleep(200);
  await slipShot('search.human');
  await band('[data-instruct="hold"]', 600); await sleep(3600); await shot('result-2');
  await band('[data-instruct="hold"]', 900); await waitStep('mark'); await shot('mark-2');
  if (!second) { await band('.sd-left button', 900); await shot('first-try-shown'); await band('.sd-left button >> nth=1', 900); }
  await bandText('Finish', 2600); await shot('end-1'); await band('[data-instruct="hold"]', 900); await shot('end-2'); await band('[data-instruct="hold"]', 900); await shot('end-3');
  const f = await info(); console.log('  step', f.step, 'counts', JSON.stringify(f.counts)); console.log('  discoveries', f.got.join(', ')); console.log('  record', JSON.stringify(f.record)); console.log('  last', JSON.stringify(f.last), 'facts', JSON.stringify(f.facts)); return f;
}

try {
  if (args.at) { for (const at of String(args.at).split(',')) { const p2 = await ctx.newPage(); p2.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', at, e.message); }); p2.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', at, m.text().slice(0, 300)); });
    await p2.goto(`${URL0}?at=${at}`); await p2.waitForTimeout(['family', 'result', 'mark', 'inspect', 'again', 'end', 'first-trip'].includes(at) ? 12000 : 4500); const f = path.join(out, `${at}.jpg`); await p2.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f); console.log(at, 'saved', await p2.evaluate(() => `${window.rescue.step} ${window.rescue.clock()}`)); await p2.close(); } }
  else { const first = await straight(false); if (args.second) { const before = first.got.length; const s2 = await straight(true); console.log(`  discoveries after the second play: ${s2.got.length} (first play ${before}); each id once:`, new Set(s2.got).size === s2.got.length); } }
  console.log(log.join('\n'));
} catch (e) { console.log('FAILED', e.message); failed++; await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); shots.push(path.join(out, 'failed.jpg')); }
try {
  const cells = shots.filter((f) => fs.existsSync(f)).map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 4 * 490 + 50, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 14px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(4,480px);gap:10px;padding:10px}figure{margin:0}img{width:480px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg'), shots.length, 'pictures');
} finally { await b.close(); if (srv) srv.close(); }
console.log(failed ? `${failed} problems` : 'no problems'); process.exit(failed ? 1 : 0);
