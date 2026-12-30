// Plays the opening whole with a real mouse, as BRIEF.md's sample path says, saves a picture at every step and makes a contact sheet.
// Run it by full path with the Mac's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs play-1            the sample path at 1280 by 720,
//                                                                    then the second visit (--early: the sign pressed at once, "Skip the ride") and --back (?at=paint)
//   NODE_PATH=... node <this folder>/play.mjs keys-1366 --size 1366x768 --at title,map,ride,told-1,paint,patch,ordinary,passed,asked,unusual,idea,end
//   NODE_PATH=... node <this folder>/play.mjs one-1 --at paint                                                           one test picture
// The first word is the new folder under pictures/ (a new run always writes to a new folder). It serves docs/redesign itself on port 8912, or on any
// free port if 8912 is taken, and stops the server at the end. --quick leaves out the 30-second checks that the page and the held sentences wait.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
async function listen(port) { return new Promise((res) => { const bad = () => res(false); srv.once('error', bad); srv.listen(port, () => { srv.off('error', bad); res(true); }); }); }
let PORT = process.argv.includes('--port') ? +process.argv[process.argv.indexOf('--port') + 1] : 8912; if (!(await listen(PORT))) { await listen(0); PORT = srv.address().port; }
console.log('serving on port', PORT);

const args = process.argv.slice(2), run = args[0] && !args[0].startsWith('--') ? args.shift() : `run-${Date.now()}`;
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const [W, H] = (opt('--size') || '1280x720').split('x').map(Number), ATS = opt('--at') ? opt('--at').split(',') : null, QUICK = args.includes('--quick'), EXTRA = opt('--q') || '';
const out = path.join(here, 'pictures', run); if (fs.existsSync(out)) { console.log('the folder', run, 'is there already; choose a new name'); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const shots = []; let errors = 0, n = 0;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: { width: W, height: H } }); ctx.setDefaultTimeout(240000);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fail = (what) => { errors++; console.log('   FAULT:', what); };
async function open(q = '') { const p = await ctx.newPage(); p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('CON', m.type(), m.text().slice(0, 300)); if (m.type() === 'error') errors++; });
  await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=on${q}${EXTRA}`, { timeout: 180000 }); await p.waitForFunction(() => window.base && document.getElementById('c'), null, { timeout: 180000 }); await sleep(2000); return p; }
async function shot(p, name) { n++; const file = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84 }); shots.push(file);
  const words = await p.evaluate(() => window.base.words()), bub = await p.evaluate(() => window.base.bubble()); console.log(path.basename(file), Math.round(fs.statSync(file).size / 1024) + ' KB', '|', words.slice(0, 150), bub ? `| bubble: ${bub.slice(0, 90)}` : ''); }
const until = async (p, fn, arg, ms = 90000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 100 });
const T = (p) => p.evaluate(() => window.base.targets());
async function press(p, sel) { const el = await p.waitForSelector(sel, { state: 'visible', timeout: 60000 }); await sleep(250); const bx = await el.boundingBox(); await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2, { steps: 6 }); await sleep(120); await p.mouse.click(bx.x + bx.width / 2, bx.y + bx.height / 2); await sleep(350); }
async function at(p, pt, what) { if (!pt) throw new Error(`nothing to click for ${what}`); await p.mouse.move(pt.x, pt.y, { steps: 6 }); await sleep(150); await p.mouse.click(pt.x, pt.y); await sleep(350); console.log('   click', what); }
const phase = (p) => p.evaluate(() => window.base.phase);
// a held sentence: waits 30 seconds without the mouse (unless --quick) and proves that the words and the bubble have not changed, then presses "Next"
async function held(p, name) { await p.waitForSelector('[data-instruct="hold"]', { state: 'visible', timeout: 60000 }); await sleep(600); if (name) await shot(p, name);
  if (!QUICK) { const w0 = await p.evaluate(() => window.base.words() + '|' + window.base.bubble()); await sleep(30000); const w1 = await p.evaluate(() => window.base.words() + '|' + window.base.bubble()); console.log(`   ${name} after 30 seconds:`, w0 === w1 ? 'the same words' : `CHANGED to ${w1}`); if (w0 !== w1) fail(`the words of ${name} changed`); }
  await press(p, '[data-instruct="hold"]'); }
const outlines = (p) => p.evaluate(() => [...document.querySelectorAll('[data-press="next"], .next')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 2 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[hidden]'); }).map((e) => e.getAttribute('aria-label') || e.textContent.trim().slice(0, 30) || e.className));
async function oneOutline(p, where) { const o = [...new Set(await outlines(p))]; console.log(`   turning outline (${where}):`, o.length ? o.join(' | ') : 'none'); if (o.length > 1) fail(`more than one turning outline at ${where}`); return o; }
const sizes = async (p, where) => { const bx = await p.evaluate(() => window.base.boxes()); console.log(`   sizes (${where}):`, Object.entries(bx).filter(([k]) => k !== 'view').map(([k, v]) => `${k} ${v.h}`).join(', ')); return bx; };
// while a flight runs, the model's height in pixels at its smallest, and where it lies at the end
async function watchFlight(p, name, shotsAt = [700, 1500]) { let least = 1e9; const t0 = Date.now(); let k = 0; while (Date.now() - t0 < 6000) { const ph = await phase(p); const [px, up] = await p.evaluate(() => [window.base.modelPx(), (window.base.modelAt() || [0, 0])[1]]); if (ph === 'flying' && up > 0.45) least = Math.min(least, px); /* in the air only, not lying on the grass */ if (k < shotsAt.length && Date.now() - t0 > shotsAt[k]) { await shot(p, `${name}-flight-${k + 1}`); k++; } if (ph !== 'flying' && Date.now() - t0 > 500) break; await sleep(80); }
  const lie = await p.evaluate(() => window.base.modelAt()); console.log(`   ${name}: the model was at least ${least} pixels tall in flight, and lies at ${JSON.stringify(lie)} (in the launcher's own units)`); if (least < 60) console.log(`   note: the model was ${least} pixels tall at its smallest`); }

// a later attempt: the attempt's record is cleared as the shared replay does it, and the level opens with ?begin=lawn
async function replay() { { const c = await ctx.newPage(); await c.goto(`http://localhost:${PORT}/${folder}/play.mjs`); await c.evaluate(() => { for (const k of Object.keys(localStorage)) if (/^rocketbase\.|attempt/.test(k)) localStorage.removeItem(k); }); await c.close(); }
  const q = await open('&begin=lawn'); await q.waitForSelector('.brief-go', { state: 'visible', timeout: 90000 }); await sleep(1200); await shot(q, 'replay-brief');
  if (await q.evaluate(() => !!document.querySelector('.plate.nexttown'))) fail('a replay shows the world map'); await press(q, '.brief-go'); await until(q, () => window.base.phase === 'pages', null, 30000); await sleep(2500); await shot(q, 'replay-told-1');
  await press(q, '[data-instruct="last"], [data-instruct="next"]'); await sleep(900); await at(q, (await T(q)).tins.teal, 'the teal tin'); await sleep(900); await at(q, (await T(q)).patches.comet, 'the comet patch'); await sleep(600); await press(q, '#tray .btn.sun'); await sleep(600);
  const rec = await q.evaluate(() => window.base.record()); console.log('   the record of the replay:', JSON.stringify(rec)); if (!rec || rec.colour !== 'teal' || rec.patch !== 'comet') fail('the replay does not write the record'); await q.close(); }

try {
  if (ATS) {
    for (const a of ATS) { let done = false; for (let k = 1; k <= 3 && !done; k++) { try { const p = await open(`&at=${a}`);
      const w = { title: 2500, map: 9000, ride: 7000, 'told-1': 5500, end: 5000 }[a] || 4000; await sleep(w); await shot(p, `${a}-${W}x${H}`);
      if (!['title', 'map', 'ride'].includes(a)) await sizes(p, a); await oneOutline(p, a);
      if (opt('--probe')) { const [px, py] = opt('--probe').split(',').map(Number); console.log('   at', px, py, ':', JSON.stringify(await p.evaluate(([x, y]) => document.elementsFromPoint(x, y).slice(0, 6).map((e) => `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}.${[...e.classList].join('.')}`), [px, py]))); }
      if (opt('--js')) console.log('   js:', JSON.stringify(await p.evaluate(opt('--js'))));
      await p.close(); done = true; } catch (e) { console.log(a, 'attempt', k, 'failed:', e.message.split('\n')[0]); } } } }
  else if (args.includes('--replay')) { await replay(); }
  else {
    const p = await open();
    // the title: only the name and "Start"; the lawn has not been built behind it
    await shot(p, 'title'); if (await p.evaluate(() => window.base.lawnBuilt)) fail('the lawn is built behind the title'); await oneOutline(p, 'title');
    await at(p, (await T(p)).start, 'Start'); await sleep(2000); await shot(p, 'map-arriving');
    await until(p, () => window.base.targets().sign, null, 120000); await sleep(800); await shot(p, 'map');
    const mapPress = await p.evaluate(() => [...document.querySelectorAll('#plates .plate')].filter((e) => getComputedStyle(e).display !== 'none' && e.classList.contains('tap')).length); console.log('   pressable signs on the map:', mapPress); if (mapPress !== 1) fail('not exactly one pressable sign on the map');
    if (await p.evaluate(() => window.base.lawnBuilt)) fail('the lawn is built behind the map'); await oneOutline(p, 'map');
    // the dive and the ride: Florence's one sentence stays the whole way
    await at(p, (await T(p)).sign, 'the sign "Rocket Base"'); let empty = 0, changed = 0; const w0 = await p.evaluate(() => window.base.words());
    for (let s = 1; s <= 16; s++) { await sleep(1000); const w = await p.evaluate(() => window.base.words()), ph = await phase(p); if (ph === 'ride' && !w) empty++; if (ph === 'ride' && w !== w0) changed++; if ([1, 3, 5, 7, 9, 11].includes(s) && ph === 'ride') await shot(p, `ride-${s}s`); if (ph !== 'ride') break; }
    console.log('   the band was empty during the ride', empty, 'times, and changed', changed, 'times'); if (empty || changed) fail('the band did not keep its one sentence during the ride');
    // the briefing card stands over the lawn, once in each attempt
    await until(p, () => window.base.phase === 'brief', null, 60000); await p.waitForSelector('.brief-go', { state: 'visible', timeout: 60000 }); await sleep(1200); await shot(p, 'brief'); await press(p, '.brief-go');
    await until(p, () => window.base.phase === 'pages', null, 60000); await sleep(1500); await shot(p, 'told-1'); await sizes(p, 'arrival'); await oneOutline(p, 'told-1');
    if (!QUICK) { const a0 = await p.evaluate(() => window.base.words() + '|' + window.base.bubble()); await sleep(30000); const a1 = await p.evaluate(() => window.base.words() + '|' + window.base.bubble()); console.log('   the page after 30 seconds:', a0 === a1 ? 'the same words' : `CHANGED to ${a1}`); if (a0 !== a1) fail('the words of the page changed'); }
    await press(p, '[data-instruct="last"], [data-instruct="next"]'); await sleep(900);
    // the colour: teal, then coral; the patch: the kestrel
    await shot(p, 'paint'); await oneOutline(p, 'paint');
    await at(p, (await T(p)).tins.teal, 'the teal tin'); await sleep(900); await shot(p, 'teal-rolling'); await sleep(1400); await shot(p, 'teal'); await oneOutline(p, 'after a colour');
    await at(p, (await T(p)).tins.coral, 'the coral tin'); await sleep(2400); await shot(p, 'coral');
    console.log('   the first flag:', await p.evaluate(() => window.base.flag()));
    await at(p, (await T(p)).patches.kestrel, 'the kestrel patch'); await sleep(900); await shot(p, 'patch'); await oneOutline(p, 'after the patch');
    await press(p, '#tray .btn.sun'); await sleep(300);
    // the ordinary test
    await until(p, () => window.base.phase === 'ordinary', null, 30000); await sleep(600); await shot(p, 'ordinary'); await sizes(p, 'ordinary'); await oneOutline(p, 'ordinary');
    await at(p, (await T(p)).plunger, 'the plunger'); await watchFlight(p, 'calm', [500, 1500, 2600]);
    await held(p, 'passed'); await held(p, 'asked');
    // the unusual things
    await until(p, () => window.base.phase === 'choose', null, 30000); await sleep(600); await shot(p, 'unusual'); const o9 = await oneOutline(p, 'unusual (none: the choice is the child\'s)'); if (o9.length) fail('an unusual thing has the turning outline');
    for (const k of ['gust', 'load']) { await at(p, (await T(p)).things[k], `the ${k}`); await until(p, () => window.base.phase === 'armed', null, 30000); await sleep(400); await shot(p, `${k}-set`); await oneOutline(p, `${k} set up`);
      await at(p, (await T(p)).plunger, 'the plunger'); await watchFlight(p, k, [400, 1100, 1900]); await sleep(300); await shot(p, `${k}-landed`); await held(p, `idea-${k}`);
      await until(p, () => window.base.phase === 'more', null, 30000); await sleep(500); await shot(p, `${k}-more`); await oneOutline(p, `after ${k}`); }
    // one repeat at twice the speed
    await at(p, (await T(p)).plunger, 'the plunger again'); const r0 = Date.now(); await until(p, () => window.base.phase === 'more', null, 30000); console.log('   the repeat took', ((Date.now() - r0) / 1000).toFixed(1), 'seconds');
    await press(p, '#tray .btn.sun');
    await until(p, () => window.base.phase === 'end' && !window.base.busy, null, 30000); await sleep(1200); await shot(p, 'end'); await sizes(p, 'end'); await oneOutline(p, 'end');
    const res = await p.evaluate(() => ({ counts: window.base.counts, record: window.base.record() }));
    console.log('counts', JSON.stringify(res.counts)); console.log('record', JSON.stringify(res.record));
    if (!res.record || res.record.colour !== 'coral' || res.record.patch !== 'kestrel' || JSON.stringify(res.record.tried) !== '["gust","load"]') fail('the record is not { coral, kestrel, [gust, load] }');
    await press(p, '#tray .btn.sun'); await sleep(2500); await p.close();
    // --early: the second visit opens on the map; the sign is pressed the moment it shows, and "Skip the ride" is used
    { const q = await open(); await sleep(400); console.log('   the second visit opens on:', await q.evaluate(() => window.base.step)); if ((await T(q)).start) await at(q, (await T(q)).start, 'Start'); await until(q, () => { const d = document.querySelector('.plate.nexttown'); return !!(window.base.targets().signEarly && d && !d.getAnimations().some((a) => a.animationName === 'world-pop' && a.playState === 'running')); }, null, 120000); /* (21 Dec 2026) the sign shows only at the end of the arrival: wait until it is shown and its pop has finished */ await at(q, (await T(q)).signEarly, 'the sign, at once'); await sleep(1200); await shot(q, 'early-ride');
      const sk = await q.evaluate(() => !!document.querySelector('#tray .skip')); console.log('   "Skip the ride" offered:', sk); if (!sk) fail('no "Skip the ride"');
      await press(q, '#tray .skip'); await sleep(1500); if (await q.evaluate(() => !!document.querySelector('.brief-card'))) fail('the briefing card shows a second time in one attempt'); await until(q, () => window.base.phase === 'pages', null, 60000); await sleep(2500); await shot(q, 'early-landed');
      const si = await q.evaluate(() => !!document.querySelector('[data-instruct="skip"]')); console.log('   "Skip the instructions" offered:', si); if (si) { await press(q, '[data-instruct="skip"]'); await sleep(900); await shot(q, 'early-skipped'); } await q.close(); }
    // --back: the base map's signboard opens the level at the paint tins, with the child's own colour and patch on the rocket
    { const q = await open('&at=paint'); await sleep(3000); await shot(q, 'back-paint'); console.log('   back at the tins with', JSON.stringify(await q.evaluate(() => [window.base.state.colour, window.base.state.patch]))); await oneOutline(q, 'back at paint');
      await at(q, (await T(q)).tins.violet, 'the violet tin'); await sleep(2400); await shot(q, 'back-violet'); await q.close(); }
    // --replay: a later attempt opens on the lawn, with the briefing card and without the title, the map or the ride; and the record is written
    { await replay(); }
  }
  // the contact sheet, in order
  const cols = 4, cw = 400, ch = Math.round(cw * H / W);
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const spg = await ctx.newPage(); await spg.setViewportSize({ width: cols * (cw + 10) + 10, height: 400 });
  await spg.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 13px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:10px;padding:10px}figure{margin:0}img{width:${cw}px;height:${ch}px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sleep(500); for (let k = 1; k <= 3; k++) { try { await spg.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); break; } catch (e) { console.log('the sheet, attempt', k, 'failed:', e.message.split('\n')[0]); if (k === 3) throw e; await sleep(2000); } } console.log('sheet', shots.length, 'pictures', path.join(out, 'sheet.jpg'));
} catch (e) { errors++; console.log('PLAY STOPPED:', e.message.split('\n')[0]); try { const pg = ctx.pages()[ctx.pages().length - 1]; if (pg) { await pg.screenshot({ path: path.join(out, 'stopped.jpg'), type: 'jpeg', quality: 80 }); console.log('words now:', await pg.evaluate(() => window.base.words()), '| step', await pg.evaluate(() => window.base.step + ' ' + window.base.phase)); } } catch (e2) { /* nothing more */ } }
finally { await b.close(); srv.close(); }
console.log(errors ? `${errors} errors` : 'no errors'); process.exit(errors ? 1 : 0);
