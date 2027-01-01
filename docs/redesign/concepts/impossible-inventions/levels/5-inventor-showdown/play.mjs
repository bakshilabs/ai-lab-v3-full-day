// Plays Inventor Showdown by its sample path (BRIEF.md, "The sample path for play.mjs") and saves a numbered picture of every step into a new folder
// pictures/<run>/, with a contact sheet. The starter, the request cards' buttons, the tickets, the photographs and the parts are clicked with the real
// mouse at the places the level publishes on window.fair.targets; the band's buttons are pressed by their instruction marks or their words.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=r1
//   options: --size=1366x768   --again (keep the horn, take it off through Nan Dot, refuse the low step and leave her unanswered, then go back)
//            --return (play twice; the second time skips the instructions)   --at=<step>[,<step>...] (single pictures of single page loads)   --probe
// It serves docs/redesign on port 8908, or the one given with --port= (or uses the server that is already there) and prints the counts, the discoveries, the record and the times.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const PORT = +(((process.argv.join(' ').match(/--port[= ](\d+)/)) || [])[1] || 8908), folder = path.relative(root, here).split(path.sep).join('/');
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
if (args.voice) { const { pretend, VOICES } = await import(pathToFileURL(path.join(root, 'concepts/explorer/speak/serve.mjs')).href); await ctx.addInitScript(pretend, { voices: VOICES, ms: 600 }); }   // --voice: a pretend voice of this device, so that the speaker buttons are drawn
const page = await ctx.newPage(); page.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', e.message); }); page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 300)); });
const sleep = (ms) => page.waitForTimeout(ms);
async function shot(name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f); await check(name); log.push(`${((Date.now() - T0) / 1000).toFixed(1)}s ${name}`); }
async function check(name) { const r = await page.evaluate(() => { const vis = (e) => { const q = e.getBoundingClientRect(), st = getComputedStyle(e); return q.width > 2 && st.visibility !== 'hidden' && st.display !== 'none' && !e.closest('[hidden]') && st.opacity !== '0'; };
    const nx = [...document.querySelectorAll('[data-press="next"]')].filter(vis);
    const text = document.body.innerText; const bad = ['points', 'score', 'trial', 'placeholder', 'lens', 'solution', 'smoke'].filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text));
    const hit = (a, c) => a.left < c.right - 1 && a.right > c.left + 1 && a.top < c.bottom - 1 && a.bottom > c.top + 1;
    const press = [...document.querySelectorAll('[data-press="next"], .tray button, .ss-starter, .ss-photo, .ss-knot, .ss-cb, .ct-spare:not(.gone), .ct-place, .press-corner button')].filter(vis);
    const covers = []; for (const sel of ['.disc-slip', '.ii-bub', '.ss-hung', '.ss-card', '.ss-big', '.ss-board', '.ss-rosette']) for (const s of document.querySelectorAll(sel)) { if (!vis(s)) continue; const sr = s.getBoundingClientRect();
      for (const e of press) { if (s.contains(e) || e.contains(s)) continue; if (hit(sr, e.getBoundingClientRect())) covers.push(`${sel} over ${e.getAttribute('aria-label') || e.textContent.trim().slice(0, 24) || e.className}`); } }
    const tellers = [...document.querySelectorAll('.ss-hung, .ss-card .paper, .ii-bub, .ss-big, .ss-board .sheet, .ss-rail')].filter(vis); for (let i = 0; i < tellers.length; i++) for (let j = i + 1; j < tellers.length; j++) { const a = tellers[i], c = tellers[j]; if (a.contains(c) || c.contains(a)) continue; if (hit(a.getBoundingClientRect(), c.getBoundingClientRect())) covers.push(`${a.className.split(' ')[0]} touches ${c.className.split(' ')[0]}`); }
    const v = document.getElementById('view').getBoundingClientRect(); const cut = [...document.querySelectorAll('#ii > *')].filter(vis).filter((e) => !e.classList.contains('ss-knots') && !e.classList.contains('ss-ribbons')).filter((e) => { const q = e.getBoundingClientRect(); return q.left < v.left - 1 || q.right > v.right + 1 || q.top < v.top - 1 || q.bottom > v.bottom + 1; }).map((e) => e.className);
    return { next: nx.map((e) => e.getAttribute('aria-label') || e.textContent.trim().slice(0, 30) || e.className), bad, covers, cut, say: document.getElementById('say').innerText.trim(), riding: typeof window.fair.state.filmT === 'number', spd: window.fair.state.rideSpd }; });
  if (r.next.length > 1) { console.log(`  [${name}] MORE THAN ONE next press:`, r.next); failed++; }
  if (r.bad.length) { console.log(`  [${name}] forbidden words:`, r.bad); failed++; }
  if (r.covers.length) { console.log(`  [${name}] overlaps:`, r.covers.join('; ')); failed++; }
  if (r.cut.length) { console.log(`  [${name}] cut by the edge:`, r.cut.join(', ')); failed++; }
  // PROUD-PLAN round 2 item 1: at every step but a ride the band must hold a sentence
  if (!r.say && !r.riding) { console.log(`  [${name}] Florence's box is empty`); failed++; }
  // round 4: during a ride the band holds the ride's own sentence: the double-speed sentence on a repeat ride, the setting-off sentence on a first ride at normal speed
  const rideSay = r.spd === 2 ? 'This time it plays at double speed.' : 'Your invention is setting off up the tower with its passenger.';
  if (r.riding && r.say !== rideSay) { console.log(`  [${name}] Florence's box holds something other than "${rideSay}" during the ride`); failed++; }
  console.log(`  ${name}: next=${JSON.stringify(r.next)} say="${r.say.slice(0, 170).replace(/\n/g, ' / ')}"`); }
const target = async (k) => { for (let i = 0; i < 120; i++) { const p = await page.evaluate((key) => window.fair && window.fair.targets[key], k); if (p) return p; await sleep(100); } throw new Error(`no target ${k}`); };
async function clickAt(k, wait = 450) { const [x, y] = Array.isArray(k) ? k : await target(k); await page.mouse.move(x, y, { steps: 4 }); await sleep(80); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
async function band(sel, wait = 450) { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 30000 }); await l.click({ force: true }); await sleep(wait); }
const bandText = (t, wait) => band(`.tray button:has-text("${t}")`, wait);
async function idle() { for (let i = 0; i < 400; i++) { if (!(await page.evaluate(() => window.fair.state.busy))) return; await sleep(100); } throw new Error('the level stayed busy'); }
const held = () => band('[data-instruct="hold"]', 500);
// a ride from the starter: it is timed, the held sentence is pictured and pressed, and the camera comes back to the faces
// PROUD-PLAN item 1: mid: pictures taken during the ride in the ride view, each when the film reaches its moment ({ at: seconds of the film, name })
// The film waits at each moment (window.fair.state.pauseAt, for the scripts only) while the picture is taken; the time it waited is not counted.
const filmAt = async (at) => { for (let i = 0; i < 900; i++) { const t = await page.evaluate(() => window.fair.state.filmT); if (t === 'hold' || t === 'back' || (typeof t === 'number' && t >= at - 1e-6)) return; await sleep(30); } };
async function ride(name, { hold = true, mid = [] } = {}) { let paused = 0; if (mid.length) await page.evaluate((a) => { window.fair.state.pauseAt = a; }, mid[0].at);
  const t = Date.now(); await clickAt('starter', 0);
  for (let i = 0; i < mid.length; i++) { const m = mid[i]; await filmAt(m.at); const p0 = Date.now(); await sleep(400); await shot(m.name); paused += Date.now() - p0; await page.evaluate((a) => { window.fair.state.pauseAt = a; }, mid[i + 1] ? mid[i + 1].at : null); }
  await page.locator('[data-instruct="hold"]').first().waitFor({ state: 'visible', timeout: 30000 }); const s = (Date.now() - t - paused) / 1000;
  // the ride is 6 seconds, then the view stays on the seat for 1.5 seconds and comes back to the tower in 1 second (PROUD-PLAN item 1)
  console.log(`  the ride took ${s.toFixed(1)}s`); if (s > 9.3) { console.log(`  [${name}] the ride took LONGER than 9.3 seconds (8.5 and the plan's hold at the top and return)`); failed++; } await sleep(300); await shot(name); if (hold) { await held(); await idle(); await sleep(500); } }
const fair = () => page.evaluate(() => ({ step: window.fair.step, counts: window.fair.counts, record: window.fair.record().showdown, build: window.fair.record().build, brief: window.fair.record().brief, got: window.discovery ? window.discovery.got() : [] }));
const photoOf = (way) => page.evaluate((w) => { const p = window.fair.state.photos.find((x) => x.out.inv.wayUp === w || x.out.inv.extras.includes(w)); return p ? `photo:${p.key}` : null; }, way);

async function straight(second = false) {
  if (!second) await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }).catch(() => {});
  await page.goto(URL0); await sleep(4000);
  await shot(second ? 'again-open' : 'open');
  await ride('ride1', { mid: second ? [] : [{ at: 3.1, name: 'ride1-half' }, { at: 4.95, name: 'ride1-top' }] });
  if (second) { const skip = await page.locator('[data-instruct="skip"]').count(); console.log(`  second play: "Skip the instructions" ${skip ? 'is offered' : 'is NOT offered'}`); if (!skip) failed++; await band('[data-instruct="skip"]', 700); }
  else { await shot('requests.1'); await band('[data-instruct="next"]', 600); await shot('requests.2'); await band('[data-instruct="back"]', 600); await band('[data-instruct="next"]', 600); await band('[data-instruct="last"], [data-instruct="next"]', 700); }
  await shot('requests');
  // Juno's rocket boosters: checked, tried on the tower, taken off again
  await clickAt('check:juno', 800); await shot('check-juno');
  await clickAt('try:juno', 400); await idle(); await sleep(400); await shot('try-juno');
  await ride('ride-rockets', { mid: second ? [] : [{ at: 3.75, name: 'ride-rockets-fail' }] }); await shot('keep-juno'); await clickAt('takeoff:juno', 800); await shot('took-off');
  // Ms Fizz's horn checked; Nan Dot's low step tried and kept
  await clickAt('check:fizz', 800); await shot('check-fizz');
  await clickAt('try:nan', 400); await idle(); await sleep(400); await ride('ride-step'); await clickAt('keep:nan', 800); await shot('kept-step');
  // the defence
  await bandText('This is my invention', 600); await sleep(400); await shot('fizz-defence'); await held(); await sleep(600);
  if (!second) { await shot('defence.1'); await band('[data-instruct="showme"]', 600); await sleep(3500); await shot('showme'); }
  await clickAt('card:juno', 500); await shot('juno-picked');
  await clickAt('rule:stairs', 300); await shot('slip'); await sleep(700);
  const ph = await photoOf('rockets'); await clickAt(ph, 700); await shot('juno-tied');
  await clickAt('card:fizz', 500); await clickAt('rule:quiet', 700); await shot('fizz-tied');
  if (!second && await page.locator('[data-instruct="last"], [data-instruct="next"]').count()) await band('[data-instruct="last"], [data-instruct="next"]', 700);
  await shot('defence-done');
  const t = Date.now(); await bandText('Hear the result', 300); await page.locator('.tray button:has-text("Go to the yard map")').waitFor({ state: 'visible', timeout: 40000 }); console.log(`  the result took ${((Date.now() - t) / 1000).toFixed(1)}s`);
  await sleep(800); await shot('end');
  const f = await fair(); console.log('  step', f.step, 'counts', JSON.stringify(f.counts)); console.log('  discoveries', f.got.join(', ')); console.log('  record showdown', JSON.stringify(f.record)); console.log('  record build', JSON.stringify(f.build));
  const ok = f.record && f.record.rosette === 'made' && f.build.extras.includes('step') && f.record.first && f.record.ties.some((x) => x.held);
  console.log(`  the record ${ok ? 'holds' : 'does NOT hold'} the rosette, the low step, the first ride and the ties`); if (!ok) failed++;
  for (const id of ['show.brief', 'show.alt', 'show.defend']) if (!f.got.includes(id)) { console.log(`  discovery ${id} NOT awarded`); failed++; }
  return f; }

// --again: keep the horn and watch Pickle hide, take it off through Nan Dot's request, refuse the low step and leave Nan Dot unanswered, then go back
async function again() {
  await page.goto(URL0); await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await page.goto(URL0); await sleep(4000);
  await ride('ag-ride1'); await band('[data-instruct="skip"], [data-instruct="last"]', 700); await sleep(300);
  await clickAt('try:fizz', 400); await idle(); await sleep(300); await ride('ag-horn'); await clickAt('keep:fizz', 800); await shot('ag-horn-kept');
  await clickAt('check:nan', 700); await shot('ag-nan-quiet'); await clickAt('try:nan', 400); await idle(); await ride('ag-horn-off'); await clickAt('keep:nan', 800); await shot('ag-step-asked');
  await bandText('This is my invention', 600); await held(); await sleep(600); if (await page.locator('[data-instruct="skip"]').count()) await band('[data-instruct="skip"]', 600);
  await clickAt('card:nan', 500); await clickAt('rule:quiet', 600); await shot('ag-nan-slip'); await held().catch(() => {}); await bandText('Leave it unanswered', 600);
  const left = await page.evaluate(() => ['juno', 'fizz'].filter((w) => window.fair.targets[`card:${w}`]));
  for (const w of left) { await clickAt(`card:${w}`, 500); const ph = await photoOf(w === 'juno' ? 'rockets' : 'horn'); if (ph) await clickAt(ph, 700); else await bandText('Leave it unanswered', 600); }
  await shot('ag-defence');
  if (await page.locator('.tray button:has-text("Hear the result")').count()) { await bandText('Hear the result', 300); await page.locator('.tray button:has-text("Go back to the requests")').waitFor({ state: 'visible', timeout: 40000 }); await sleep(800); await shot('ag-end');
    await bandText('Go back to the requests', 400); await idle(); await sleep(500); await shot('ag-back'); }
  const f = await fair(); console.log('  again: showdown', JSON.stringify(f.record), 'build', JSON.stringify(f.build)); }

// through an instruction run or a held sentence to its end, however slowly the page draws
async function through() { for (let k = 0, still = 0; k < 150 && still < 3; k++) { const l = page.locator('.tray [data-instruct="next"], .tray [data-instruct="last"], .tray [data-instruct="hold"], .tray [data-instruct="showme"]').first(); if (await l.isVisible().catch(() => false)) { still = 0; await l.click({ force: true, timeout: 5000 }).catch(() => {}); await sleep(700); } else { still = await page.evaluate(() => !!document.body.dataset.instruct) ? 0 : still + 1; await sleep(500); } } }
// the careless path, for ../../game/play.mjs --careless: the shortest way through the level, with nothing looked at that need not be
async function held1() { const h = page.locator('[data-instruct="hold"]').first(); if (await h.isVisible().catch(() => false)) { await h.click({ force: true }); await sleep(600); } }
async function careless() {
  await page.goto(URL0); await sleep(4000); await clickAt('starter', 0); await page.locator('[data-instruct="hold"]').first().waitFor({ state: 'visible', timeout: 90000 }); await held(); await idle(); await sleep(500);
  await through();
  await shot('c-requests'); await bandText('This is my invention', 600); await sleep(400); await held(); await sleep(600);
  await through();
  for (const w of ['juno', 'nan', 'fizz']) if (await page.evaluate((x) => !!window.fair.targets[`card:${x}`], w)) { await clickAt(`card:${w}`, 500); const l = page.locator('.tray button:has-text("Leave it unanswered")').first(); if (!(await l.isVisible().catch(() => false))) await clickAt(await page.evaluate(() => Object.keys(window.fair.targets).find((k) => k.startsWith('rule:') && window.fair.targets[k])), 1200); await held1(); if (await l.isVisible().catch(() => false)) await bandText('Leave it unanswered', 700); }   // each request gets the first rule on the card, or is left unanswered
  await bandText('Hear the result', 300); await page.locator('.tray button:has-text("Go to the yard map")').waitFor({ state: 'visible', timeout: 90000 }); await sleep(800); await shot('c-end');
  const f = await fair(); console.log('  careless discoveries', (f.got || []).join(', ')); return f; }

try {
  if (args.at) { for (const at of String(args.at).split(',')) { const p2 = await ctx.newPage(); p2.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', at, e.message); }); p2.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', at, m.text().slice(0, 300)); });
      await p2.goto(`${URL0}?at=${at}${args.q ? `&${args.q}` : ''}`);
      await p2.waitForTimeout(['ride1', 'try'].includes(at) ? 12000 : ['board', 'end', 'change', 'defence', 'defence.1', 'tie'].includes(at) ? 12000 : 5000);
      const f = path.join(out, `${at}.jpg`); await p2.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f);
      if (args.probe) console.log(at, JSON.stringify(await p2.evaluate(() => window.fair.boxes()))); console.log(at, 'saved'); await p2.close(); } }
  else if (args.again) await again();
  else { const first = await straight(); if (args.return) { const before = first.got.length; const second = await straight(true); console.log(`  discoveries after the second play: ${second.got.length} (first play ${before}); each id once:`, new Set(second.got).size === second.got.length); } }
  console.log(log.join('\n'));
  const cols = 4, cw = 480;
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: cols * (cw + 10) + 10, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 13px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:10px;padding:10px}figure{margin:0}img{width:${cw}px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg'), shots.length, 'pictures');
} catch (e) { console.log('FAILED', e.message); failed++; await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); }
finally { await b.close(); if (srv) srv.close(); }
console.log(failed ? `${failed} problems` : 'no problems'); process.exit(failed ? 1 : 0);
