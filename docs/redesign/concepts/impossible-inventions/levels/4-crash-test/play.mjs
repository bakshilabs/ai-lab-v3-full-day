// Plays Crash Test by its sample path (BRIEF.md, "The sample path for play.mjs") and saves a numbered picture of every step into a new folder
// pictures/<run>/, with a contact sheet. Controls, plates, parts and the scrub bar are clicked with the real mouse at the places the level publishes on
// window.fair.targets; the band's buttons are pressed by their instruction marks or their words. Run it by its full path:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=r1
//   options: --size=1366x768   --again (the rocket boosters, the kennel pod and the glitter trail, with only "sparkle" on the brief)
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
async function check(name) { const r = await page.evaluate(() => { const vis = (e) => { const q = e.getBoundingClientRect(), st = getComputedStyle(e); return q.width > 2 && st.visibility !== 'hidden' && st.display !== 'none' && !e.closest('[hidden]'); };
    const nx = [...document.querySelectorAll('[data-press="next"]')].filter(vis);
    const text = document.body.innerText; const bad = ['points', 'score', 'trial', 'placeholder', 'lens', 'solution', 'smoke'].filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text));
    const hit = (a, c) => a.left < c.right - 1 && a.right > c.left + 1 && a.top < c.bottom - 1 && a.bottom > c.top + 1;
    const press = [...document.querySelectorAll('[data-press="next"], .tray button, .ct-ctl, .ct-hist.on, .ct-add, .ct-step, .ct-pring, .ct-spare:not(.gone), .ct-place, .press-corner button')].filter(vis);
    const covers = []; for (const sel of ['.disc-slip', '.ii-bub', '.ii-card', '.ct-hung', '.ct-plate', '.ct-clab', '.ct-label', '.ct-tested', '.ct-histpop', '.ct-flap']) for (const s of document.querySelectorAll(sel)) { if (!vis(s)) continue; const sr = s.getBoundingClientRect();
      for (const e of press) { if (s.contains(e) || e.contains(s)) continue; if (sel === '.ct-flap' && e.classList.contains('ct-ctl')) continue; if (hit(sr, e.getBoundingClientRect())) covers.push(`${sel} over ${e.getAttribute('aria-label') || e.className}`); } }
    const tellers = [...document.querySelectorAll('.ct-hung, .ct-plate, .ii-bub, .ii-card, .ct-label, .ct-tested')].filter(vis); for (let i = 0; i < tellers.length; i++) for (let j = i + 1; j < tellers.length; j++) { const a = tellers[i], c = tellers[j]; if (a.classList.contains('ct-plate') && c.classList.contains('ct-plate')) continue; if (hit(a.getBoundingClientRect(), c.getBoundingClientRect())) covers.push(`${a.className.split(' ')[0]} touches ${c.className.split(' ')[0]}`); }
    const v = document.getElementById('view').getBoundingClientRect(); const cut = [...document.querySelectorAll('#ii > *, .ct-plate')].filter(vis).filter((e) => !e.classList.contains('ct-tags') && !e.classList.contains('ct-film')).filter((e) => { const q = e.getBoundingClientRect(); return q.left < v.left - 1 || q.right > v.right + 1 || q.top < v.top - 1 || q.bottom > v.bottom + 1; }).map((e) => e.className);
    return { next: nx.map((e) => e.getAttribute('aria-label') || e.textContent.trim().slice(0, 30) || e.className), bad, covers, cut, say: document.getElementById('say').innerText.trim() }; });
  if (r.next.length > 1) { console.log(`  [${name}] MORE THAN ONE next press:`, r.next); failed++; }
  if (r.bad.length) { console.log(`  [${name}] forbidden words:`, r.bad); failed++; }
  if (r.covers.length) { console.log(`  [${name}] overlaps:`, r.covers.join('; ')); failed++; }
  if (r.cut.length) { console.log(`  [${name}] cut by the edge:`, r.cut.join(', ')); failed++; }
  if (!r.say) { console.log(`  [${name}] Florence's box is empty`); failed++; }
  console.log(`  ${name}: next=${JSON.stringify(r.next)} say="${r.say.slice(0, 170).replace(/\n/g, ' / ')}"`); }
const target = async (k) => { for (let i = 0; i < 80; i++) { const p = await page.evaluate((key) => window.fair && window.fair.targets[key], k); if (p) return p; await sleep(100); } throw new Error(`no target ${k}`); };
async function clickAt(k, wait = 450) { const [x, y] = Array.isArray(k) ? k : await target(k); await page.mouse.move(x, y, { steps: 4 }); await sleep(80); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
async function band(sel, wait = 450) { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 30000 }); await l.click({ force: true }); await sleep(wait); }
const bandText = (t, wait) => band(`.tray button:has-text("${t}")`, wait);
async function idle() { for (let i = 0; i < 400; i++) { if (!(await page.evaluate(() => window.fair.state.busy))) return; await sleep(100); } throw new Error('the level stayed busy'); }
const held = () => band('[data-instruct="hold"]', 500);
async function test(k, name, { hold = true } = {}) { const t = Date.now(); await clickAt(`ctl:${k}`, 300); for (let i = 0; i < 100 && !(await page.evaluate(() => window.fair.state.busy)); i++) await sleep(50); await idle(); const s = (Date.now() - t) / 1000; console.log(`  the ${k} took ${s.toFixed(1)}s`); if (s > 7.6) { console.log(`  [${k}] LONGER than 7 seconds`); failed++; } await sleep(500); await shot(name); if (hold) await held(); }
const fair = () => page.evaluate(() => ({ step: window.fair.step, counts: window.fair.counts, record: window.fair.record().crash, build: window.fair.record().build, brief: window.fair.record().brief, got: window.discovery ? window.discovery.got() : [] }));
const say = () => page.evaluate(() => document.getElementById('say').innerText.trim());

async function straight(second = false) {
  if (!second) await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }).catch(() => {});
  await page.goto(URL0); await sleep(3500);
  if (second) { const skip = await page.locator('[data-instruct="skip"]').count(); console.log(`  second play: "Skip the instructions" ${skip ? 'is offered' : 'is NOT offered'}`); if (!skip) failed++; await band('[data-instruct="skip"]', 700); await shot('skipped'); }
  else { await shot('open.1'); await band('[data-instruct="last"], [data-instruct="next"]', 700); }
  await shot('weigh');
  await test('weigh', 'weigh-result'); if (!second && (await fair()).got.includes('crash.test')) { console.log('  crash.test was awarded for one kind of test'); failed++; } await shot('after-weigh');
  await test('ride', 'ride-result'); if (!(await fair()).got.includes('crash.test')) { console.log('  crash.test NOT awarded at the second, different test'); failed++; } await test('wriggle', 'wriggle-result');
  // the rain: the wheel is clicked shut once during the ride, then opened again
  // (the second click lands where the first did, as soon as the rain runs, however slowly the page draws)
  await clickAt('ctl:rain', 0); for (let i = 0; i < 100 && (await page.evaluate(() => window.fair.state.running)) !== 'rain'; i++) await sleep(100); await sleep(300); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(300); await idle(); await sleep(400); await shot('rain-shut');
  const s1 = await say(); if (!/The rain has to fall for the whole ride/.test(s1)) { console.log('  the wheel shut WITHOUT the sentence about the rain'); failed++; }
  // a second visit starts from the invention as the first visit left it (BRIEF.md: "Each change of a part changes the invention for the rest of the game"),
  // so with the umbrella already fitted the rain passes: Florence's held sentence on the first result of this visit, no Nan Dot or Gus, and the "Tested" tag with no change
  if (second && (await fair()).build.extras.includes('umbrella')) {
    await test('rain', 'rain-dry'); await sleep(800);
    const st = await page.evaluate(() => { const P = window.fair.state.plates.rain, r = P && P.runs[P.runs.length - 1]; return { pass: !!(r && r.pass), tested: !!window.fair.state.tested, holds: document.querySelectorAll('[data-instruct="hold"]').length }; });
    if (!st.pass) { console.log('  second play: the rain did NOT pass with the umbrella fitted'); failed++; }
    if (st.holds) { console.log('  second play: a held sentence still waits after the rain passed'); failed++; }
    if (!st.tested) { console.log('  second play: the "Tested" tag was NOT given after all four passed'); failed++; }
    await shot('tested');
    await bandText('Take it to the tower', 400); await idle(); await sleep(600); await shot('end');
    const f = await fair(); console.log('  step', f.step, 'counts', JSON.stringify(f.counts)); console.log('  discoveries', f.got.join(', ')); console.log('  record crash', JSON.stringify(f.record)); console.log('  record build', JSON.stringify(f.build));
    const ok = f.record && f.record.tested && f.build.extras.includes('umbrella') && !f.build.extras.includes('strap') && f.record.first && f.record.first.rain === false && f.record.firstRain && f.record.firstRain.seat === 'pod';
    console.log(`  the record ${ok ? 'still holds' : 'does NOT still hold'} the tag, the umbrella in place of the strap, the first results and the first rain`); if (!ok) failed++;
    for (const id of ['crash.inspect', 'crash.test', 'crash.improve']) if (!f.got.includes(id)) { console.log(`  discovery ${id} NOT kept`); failed++; }
    return f; }
  if (await page.evaluate(() => window.fair.state.holding)) await shot('rainfail'); /* the page drew too slowly for the second click, and the rain ran to its end */ else await test('rain', 'rainfail', { hold: false });
  await clickAt('ctl:ride', 900); if (!(await page.evaluate(() => window.fair.state.holding && !window.fair.state.running && !!document.querySelector('[data-instruct="hold"]')))) { console.log('  a control pressed while a sentence waits took its "Next" away'); failed++; }
  await held(); await shot('nan'); await held(); await shot('gus'); await held(); await shot('rain-found');
  // the replay of the rain, with its tryIt page
  await bandText('Watch it again slowly', 900); await shot('replay.1'); await band('[data-instruct="showme"]', 600); await sleep(3200); await shot('replay-showme');
  const [hx, hy] = await target('handle'); const [bx] = await target('barR'); await page.mouse.move(hx, hy); await page.mouse.down(); await page.mouse.move(bx - 40, hy, { steps: 12 }); await page.mouse.move(hx + 60, hy, { steps: 8 }); await page.mouse.up(); await sleep(300);
  const [lx, ly] = await target('barL'); await clickAt([lx + 260, ly], 300); await clickAt('stepR', 200); await clickAt('stepR', 200);
  await band('[data-instruct="last"], [data-instruct="next"]', 700); await shot('replay');
  await clickAt('part:hoist', 700); await shot('wrong-part'); await clickAt('part:pod', 900); await shot('label'); await held(); await shot('umbrella-given');
  // the change: the strap for the umbrella
  await bandText('Change one part', 400); await idle(); await sleep(400); await shot('change');
  await clickAt('spare:umbrella', 400); await shot('umbrella-held'); const ex = await page.evaluate(() => { const i = window.fair.state.inv.extras.filter((e) => e !== 'step'); return `place:x${i.indexOf('strap')}`; }); await clickAt(ex, 900); await shot('changed');
  await bandText('Test it again', 400); await idle(); await sleep(500); await shot('again');
  const t = Date.now(); await bandText('Run all four again', 300); await idle(); const all = (Date.now() - t) / 1000; console.log(`  "Run all four again" took ${all.toFixed(1)}s`); if (all > 11.8) { console.log('  "Run all four again" took LONGER than 11 seconds'); failed++; }
  await sleep(600); await shot('tested');
  await bandText('Take it to the tower', 400); await idle(); await sleep(600); await shot('end');
  const f = await fair(); console.log('  step', f.step, 'counts', JSON.stringify(f.counts)); console.log('  discoveries', f.got.join(', ')); console.log('  record crash', JSON.stringify(f.record)); console.log('  record build', JSON.stringify(f.build));
  const ok = f.record && f.record.tested && f.build.extras.includes('umbrella') && !f.build.extras.includes('strap') && f.record.first && f.record.first.rain === false && f.record.firstRain && f.record.firstRain.seat === 'pod';
  console.log(`  the record ${ok ? 'holds' : 'does NOT hold'} the tag, the umbrella in place of the strap, the first results and the first rain`); if (!ok) failed++;
  for (const id of ['crash.inspect', 'crash.test', 'crash.improve']) if (!f.got.includes(id)) { console.log(`  discovery ${id} NOT awarded`); failed++; }
  return f; }

// --again: the rocket boosters, the kennel pod and the glitter trail, with only "sparkle" on the brief
async function again() {
  await page.goto(URL0); await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); localStorage.setItem('inventions.v1', JSON.stringify({ brief: { who: 'pickle', need: 'loft', rules: ['sparkly'] }, build: { wayUp: 'rockets', seat: 'pod', extras: ['glitter'], name: ['Sky', 'Whizzer'] } })); });
  await page.goto(URL0); await sleep(3500); await band('[data-instruct="last"], [data-instruct="next"]', 700);
  await test('weigh', 'again-weigh'); await test('ride', 'again-ride');
  await clickAt('add:ride:quiet', 700); await shot('again-rule-added'); const br = (await fair()).brief; console.log('  the brief now holds', br.rules.join(', ')); if (!br.rules.includes('quiet')) { console.log('  "quiet" was NOT added'); failed++; }
  await bandText('Watch it again slowly', 900); await band('[data-instruct="showme"]', 600); await sleep(3200); await band('[data-instruct="last"], [data-instruct="next"]', 700); await shot('again-replay');
  await clickAt('part:rockets', 900); await shot('again-label');
  await bandText('Change one part', 400); await idle(); await sleep(300); await clickAt('spare:hoist', 300); await clickAt('place:way', 900); await shot('again-hoist');
  await bandText('Test it again', 400); await idle(); await bandText('Run all four again', 300); await idle(); await sleep(600); await shot('again-tested');
  const f = await fair(); console.log('  again: crash', JSON.stringify(f.record), 'build', JSON.stringify(f.build)); }

// through an instruction run or a held sentence to its end, however slowly the page draws
async function through() { for (let k = 0, still = 0; k < 150 && still < 3; k++) { const l = page.locator('.tray [data-instruct="next"], .tray [data-instruct="last"], .tray [data-instruct="hold"], .tray [data-instruct="showme"]').first(); if (await l.isVisible().catch(() => false)) { still = 0; await l.click({ force: true, timeout: 5000 }).catch(() => {}); await sleep(700); } else { still = await page.evaluate(() => !!document.body.dataset.instruct) ? 0 : still + 1; await sleep(500); } } }
// the careless path, for ../../game/play.mjs --careless: the shortest way through the level, with nothing looked at that need not be
async function careless() {
  await page.goto(URL0); await sleep(3500);
  await through();
  const to = page.locator('.tray button:has-text("Take it to the tower")').first();
  for (const k of ['weigh', 'ride', 'wriggle', 'rain']) { if (await to.isVisible().catch(() => false)) break; await clickAt(`ctl:${k}`, 300); await idle(); await sleep(600);
    for (let j = 0; j < 6; j++) { const h = page.locator('[data-instruct="hold"]').first(); if (!(await h.isVisible().catch(() => false))) break; await h.click({ force: true }); await sleep(1500); } }
  await shot('c-tests'); await bandText('Take it to the tower', 400); await idle(); await sleep(600); if (await page.evaluate(() => window.fair.step) !== 'end' && await to.isVisible()) { await bandText('Take it to the tower', 400); await idle(); await sleep(600); } await shot('c-end');
  const f = await fair(); console.log('  careless discoveries', (f.got || []).join(', ')); return f; }

try {
  if (args.at) { for (const at of String(args.at).split(',')) { const p2 = await ctx.newPage(); p2.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', at, e.message); }); await p2.evaluate(() => 0).catch(() => {}); await p2.goto(`${URL0}?at=${at}${args.q ? `&${args.q}` : ''}`);
      await p2.waitForTimeout(['ride', 'wriggle', 'rain', 'rainfail'].includes(at) ? 11000 : ['end', 'change', 'label'].includes(at) ? 12000 : 4500);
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
