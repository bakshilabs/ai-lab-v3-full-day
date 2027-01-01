// Plays Frankenstein Builder by its sample path (BRIEF.md, "The sample path for play.mjs") and saves a numbered picture of every step into a new folder
// pictures/<run>/, with a contact sheet. Parts are dragged with the real mouse from the plates to the places the level publishes on window.fair.targets,
// or clicked and then their place clicked; the band's buttons are pressed by their instruction marks or their words. Run it by its full path:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=r1
//   options: --size=1366x768   --again (first: the stair crawler and the bucket, a seat dropped on the socket, "Fetch more parts" and back)
//            --return (play twice; the second time skips the instructions)   --at=<step>[,<step>...] (single pictures of single page loads)
//            --pairs (a sheet of all 36 pairs of way up and seat)   --still (wait 30 seconds on every instruction page)   --probe (boxes of everyone)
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
    const press = [...document.querySelectorAll('[data-press="next"], .tray button, .ii-ring, .ii-plate:not(.empty), .ii-tag, .ii-cord, .ii-fetch, .ii-trytab, .ii-arrow, .press-corner button')].filter(vis);
    const covers = []; for (const sel of ['.disc-slip', '.ii-bub', '.ii-card', '.ii-hung', '.ii-slate', '.ii-plab', '.ii-plbl', '.ii-dline', '.ii-dial', '.ii-nameboard']) for (const s of document.querySelectorAll(sel)) { if (!vis(s)) continue; const sr = s.getBoundingClientRect();
      for (const e of press) { if (s.contains(e) || e.contains(s)) continue; const er = e.getBoundingClientRect(); if (hit(sr, er)) covers.push(`${sel} over ${e.getAttribute('aria-label') || e.className} (${[sr.left, sr.top, sr.right, sr.bottom].map(Math.round).join(',')} against ${[er.left, er.top, er.right, er.bottom].map(Math.round).join(',')})`); } }
    const rings = [...document.querySelectorAll('.ii-ring, .ii-tag')].filter(vis); for (let i = 0; i < rings.length; i++) for (let j = i + 1; j < rings.length; j++) { const a = rings[i].getBoundingClientRect(), c = rings[j].getBoundingClientRect(); if (hit(a, c)) covers.push(`${rings[i].className} ${rings[i].dataset.place || rings[i].dataset.tag} touches ${rings[j].className} ${rings[j].dataset.place || rings[j].dataset.tag}`); }
    const labs = [...document.querySelectorAll('.ii-plab, .ii-plbl, .ii-dline')].filter(vis); for (let i = 0; i < labs.length; i++) for (let j = i + 1; j < labs.length; j++) if (hit(labs[i].getBoundingClientRect(), labs[j].getBoundingClientRect())) covers.push(`label "${labs[i].textContent}" touches "${labs[j].textContent}"`);
    const v = document.getElementById('view').getBoundingClientRect(); const cut = [...document.querySelectorAll('#ii > *')].filter(vis).filter((e) => { const q = e.getBoundingClientRect(); return q.left < v.left - 1 || q.right > v.right + 1 || q.top < v.top - 1 || q.bottom > v.bottom + 1; }).map((e) => e.className);
    const fig = document.querySelector('.ii-dial .fig'), line = document.querySelector('.ii-dline'); const m = line && line.textContent.match(/Weight (\d+)/); const numbers = fig && m ? fig.textContent === m[1] : true;
    return { next: nx.map((e) => e.getAttribute('aria-label') || e.textContent.trim().slice(0, 30) || e.className), bad, covers, cut, numbers, say: document.getElementById('say').innerText.trim() }; });
  if (r.next.length > 1) { console.log(`  [${name}] MORE THAN ONE next press:`, r.next); failed++; }
  if (r.bad.length) { console.log(`  [${name}] forbidden words:`, r.bad); failed++; }
  if (r.covers.length) { console.log(`  [${name}] overlaps:`, r.covers.join('; ')); failed++; }
  if (r.cut.length) { console.log(`  [${name}] cut by the edge:`, r.cut.join(', ')); failed++; }
  if (!r.numbers) { console.log(`  [${name}] the dial and the line under it show different weights`); failed++; }
  if (!r.say) { console.log(`  [${name}] Florence's box is empty`); failed++; }
  console.log(`  ${name}: next=${JSON.stringify(r.next)} say="${r.say.slice(0, 160).replace(/\n/g, ' / ')}"`); }
const target = async (k) => { for (let i = 0; i < 60; i++) { const p = await page.evaluate((key) => window.fair && window.fair.targets[key], k); if (p) return p; await sleep(100); } throw new Error(`no target ${k}`); };
async function clickAt(k, wait = 450) { const [x, y] = await target(k); await page.mouse.move(x, y, { steps: 4 }); await sleep(80); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
async function drag(id, place, mid) { const [x, y] = await target(`plate:${id}`), [tx, ty] = await target(`place:${place}`); await page.mouse.move(x, y, { steps: 3 }); await sleep(80); await page.mouse.down(); await sleep(60);
  await page.mouse.move(x + (tx - x) * 0.5, y + (ty - y) * 0.5, { steps: 10 }); await sleep(120);
  if (mid) { await shot(mid); const ok = await page.evaluate(([px, py]) => { const d = document.querySelector('.ii-drag'), r = d.getBoundingClientRect(); return !d.hidden && Math.abs(r.left + r.width / 2 - px) < 90 && Math.abs(r.top + r.height / 2 - py) < 90; }, [x + (tx - x) * 0.5, y + (ty - y) * 0.5]);
    console.log(`  the dragged part ${ok ? 'is' : 'is NOT'} near the pointer (it follows a little behind since the engagement round)`); if (!ok) failed++; }
  await page.mouse.move(tx, ty, { steps: 10 }); await sleep(100); await page.mouse.up(); await sleep(700); }
async function clickThen(id, place) { await clickAt(`plate:${id}`, 300); await clickAt(`ring:${place}`, 700); }
async function band(sel, wait = 450) { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 20000 }); await l.click({ force: true }); await sleep(wait); }
const bandText = (t, wait) => band(`.tray button:has-text("${t}")`, wait);
async function idle() { for (let i = 0; i < 300; i++) { if (!(await page.evaluate(() => window.fair.state.busy))) return; await sleep(100); } throw new Error('the level stayed busy'); }
async function pull(name) { const t = Date.now(); await clickAt('cord', 400); await idle(); await sleep(400); console.log(`  the chalk took ${((Date.now() - t) / 1000).toFixed(1)}s`); await shot(name); }
async function still(name) { if (!args.still) return; const a = await page.evaluate(() => document.getElementById('say').innerText + '|' + document.getElementById('tray').innerText); await sleep(30000);
  const z = await page.evaluate(() => document.getElementById('say').innerText + '|' + document.getElementById('tray').innerText); if (a !== z) { console.log(`  [${name}] the words changed by themselves`); failed++; } else console.log(`  [${name}] unchanged after 30 seconds`); }
const fair = () => page.evaluate(() => ({ step: window.fair.step, counts: window.fair.counts, record: window.fair.record().build, got: window.discovery ? window.discovery.got() : [], fit: window.fair.state.fit }));
const say = () => page.evaluate(() => document.getElementById('say').innerText.trim());
const placeOf = (id) => page.evaluate((k) => Object.keys(window.fair.state.fit).find((p) => window.fair.state.fit[p] === k), id);

// --again: the stair crawler and the bucket, a seat dropped on the socket, and the tent and back, with a rail that has the bucket on it
async function againFirst() {
  await page.goto(URL0); await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); localStorage.setItem('inventions.v1', JSON.stringify({ storm: { rail: ['hoist', 'crawler', 'balloons', 'pod', 'basket', 'tub', 'bucket', 'strap'], out: [] } })); });
  await page.goto(`${URL0}?at=fit`); await sleep(2500); await page.evaluate(() => { for (const p of ['way', 'seat']) if (window.fair.state.fit[p]) document.querySelector(`.ii-ring[data-place="${p}"]`).click(); }); await sleep(600);
  await drag('crawler', 'way'); await drag('bucket', 'seat'); await pull('again-crawler-bucket');
  const s = await page.evaluate(() => window.fair.state.tries.at(-1).lines.map((l) => `${l.key}:${l.mark}`).join(' ')); console.log('  crawler and bucket:', s); if (!/fit:cross/.test(s) || !/stairs:cross/.test(s)) { console.log('  "He fits" and "Where it goes" do NOT both fail'); failed++; }
  // a seat dropped on the socket glides back, and Florence says where a seat goes
  const [x, y] = await target('plate:pod'), [tx, ty] = await target('place:way'); await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(tx, ty, { steps: 12 }); await page.mouse.up(); await sleep(900);
  const s2 = await say(); console.log(`  a seat on the socket: ${/A seat goes in the cradle/.test(s2) ? 'Florence says where a seat goes' : 'NOT SAID'}`); if (!/A seat goes in the cradle/.test(s2)) failed++; await shot('again-seat-on-socket');
  await clickAt('fetch', 2500); await shot('again-tent'); console.log('  "Fetch more parts" opened', page.url().replace(/.*levels\//, ''));
  await page.goto(URL0); await sleep(3000); const kept = await page.evaluate(() => JSON.stringify(window.fair.state.fit)); console.log('  back from the tent, the stand is', kept); if (!/crawler/.test(kept) || !/bucket/.test(kept)) { console.log('  the stand was NOT kept'); failed++; } await shot('again-back');
  await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); }

async function straight(second = false) {
  if (!second) await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }).catch(() => {});
  await page.goto(URL0); await sleep(3000);
  if (second) { const skip = await page.locator('[data-instruct="skip"]').count(); console.log(`  second play: "Skip the instructions" ${skip ? 'is offered' : 'is NOT offered'}`); if (!skip) failed++; await band('[data-instruct="skip"]', 700); await shot('skipped'); }
  else {
    await shot('open.1'); await still('open.1'); await band('[data-instruct="next"]'); await shot('open.2'); await band('[data-instruct="back"]'); await band('[data-instruct="next"]'); await still('open.2');
    await band('[data-instruct="next"]'); await shot('open.3'); await band('[data-instruct="showme"]', 900); await shot('open.3-showme'); await sleep(4000);
    // wait properly on a slow machine: until the demonstration has put its part on the stand and taken it off again (at most 30 seconds more)
    for (let k = 0, seen = false; k < 60; k++) { const d = await page.evaluate(() => ({ demo: !!window.fair.state.demo, way: !!window.fair.state.fit.way })); if (d.demo) seen = true; if (!d.demo && !d.way && (seen || k >= 6)) break; await sleep(500); }   // handover pass: "Show me" takes about 3.4 seconds; 2.5 seconds checked the stand before the part had glided back
    const empty = await page.evaluate(() => !window.fair.state.fit.way); console.log(`  "Show me" ${empty ? 'left the stand as it was' : 'LEFT A PART ON THE STAND'}`); if (!empty) failed++;
    await band('[data-instruct="next"], [data-instruct="last"]'); await shot('open.4'); await still('open.4'); await band('[data-instruct="last"], [data-instruct="next"]', 700); }
  await shot('fit-empty');
  await drag('balloons', 'way', 'drag-balloons'); await shot('balloons-on'); await drag('basket', 'seat'); await shot('basket-on');
  await clickAt('tag:join', 700); await shot('tag-join');
  await pull('chalk-1');
  await clickThen('hoist', 'way'); await shot('hoist-click');
  await drag('tub', 'seat'); await drag('cushion', 'x0'); await drag('strap', 'x1'); await shot('tub-cushion-strap');
  await pull('chalk-2');
  await clickAt('tag:strap', 700); await shot('tag-strap');
  await clickThen('pod', 'seat'); const cp = await placeOf('cushion'); await clickAt(`ring:${cp}`, 700); await shot('pod-no-cushion');
  await pull('chalk-3');
  await clickAt('tab:1', 800); await shot('try-1-again'); await clickAt('empty', 500);
  await bandText('Name my invention', 900); if (await page.evaluate(() => window.fair.step) !== 'name') await bandText('Name my invention', 900); await shot('name');
  await clickAt('reel1down', 300); await shot('name-turned'); await clickAt('reel1up', 400);
  const nm = await page.evaluate(() => [...document.querySelectorAll('.ii-nameboard .word')].map((w) => w.textContent).join(' ')); console.log(`  the name board says "${nm}"`); if (nm !== 'The Sausage Lift') failed++;
  await bandText('Wheel it to the Crash Dome', 900); await shot('wheel'); await idle(); await sleep(800); await shot('end');
  const f = await fair(); console.log('  step', f.step, 'counts', JSON.stringify(f.counts)); console.log('  discoveries', f.got.join(', ')); console.log('  record build', JSON.stringify(f.record));
  const ok = f.record && f.record.wayUp === 'hoist' && f.record.seat === 'pod' && f.record.extras.join() === 'strap' && f.record.name.join(' ') === 'Sausage Lift' && f.record.first && f.record.first.wayUp === 'balloons';
  console.log(`  the record ${ok ? 'holds' : 'does NOT hold'} the rope hoist, the kennel pod, the strap, the name and the first try`); if (!ok) failed++;
  for (const id of ['build.inspect', 'build.test', 'build.revise']) if (!f.got.includes(id)) { console.log(`  discovery ${id} NOT awarded`); failed++; }
  return f; }

// --clean: a first try that is already right. It must not earn build.revise, because nothing was put right (../../game/PART-2-PLAN.md, sections 2 and 10)
async function clean() { await page.goto(URL0); await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); localStorage.setItem('inventions.v1', JSON.stringify({ storm: { rail: ['hoist', 'pod', 'strap'], out: [] } })); }); await page.goto(URL0); await sleep(3000);
  await through();
  await clickThen('hoist', 'way'); await clickThen('pod', 'seat'); await clickThen('strap', 'x0'); await shot('clean-stand'); await pull('clean-chalk'); const f = await fair(); const t = await page.evaluate(() => window.fair.state.tries.at(-1).lines.map((l) => `${l.key}:${l.mark}`).join(' '));
  console.log('  clean try:', t); console.log('  discoveries', f.got.join(', ')); if (f.got.includes('build.revise')) { console.log('  build.revise was awarded for a first try with nothing to put right'); failed++; } if (!f.got.includes('build.test')) { console.log('  build.test NOT awarded'); failed++; } }

async function pairs() { const WAYS = ['balloons', 'rockets', 'spring', 'crawler', 'carpet', 'hoist'], SEATS = ['basket', 'hammock', 'bucket', 'pod', 'tub', ''];
  for (const w of WAYS) for (const s of SEATS) { const ex = s ? (s === 'pod' ? ',strap,bell' : s === 'basket' ? ',cushion' : '') : ''; await page.goto(`${URL0}?parts=${w},${s}${ex}`); await sleep(1800);
    const f = path.join(out, `pair-${w}-${s || 'none'}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 80, clip: { x: Math.round(VW * 0.28), y: 0, width: Math.round(VW * 0.44), height: Math.round(VH - 200) } }); shots.push(f); console.log('  pair', w, s || 'none'); } }

// through an instruction run or a held sentence to its end, however slowly the page draws
async function through() { for (let k = 0, still = 0; k < 150 && still < 3; k++) { const l = page.locator('.tray [data-instruct="next"], .tray [data-instruct="last"], .tray [data-instruct="hold"], .tray [data-instruct="showme"]').first(); if (await l.isVisible().catch(() => false)) { still = 0; await l.click({ force: true, timeout: 5000 }).catch(() => {}); await sleep(700); } else { still = await page.evaluate(() => !!document.body.dataset.instruct) ? 0 : still + 1; await sleep(500); } } }
// the careless path, for ../../game/play.mjs --careless: the shortest way through the level, with nothing looked at that need not be
async function careless() {
  await page.goto(URL0); await sleep(3000);
  await through();
  await clickThen('balloons', 'way'); await clickThen('basket', 'seat'); await pull('c-chalk'); await bandText('Name my invention', 900); if (await page.evaluate(() => window.fair.step) !== 'name') await bandText('Name my invention', 900);
  await bandText('Wheel it to the Crash Dome', 900); await idle(); await sleep(800); await shot('c-end');
  const f = await fair(); console.log('  careless discoveries', (f.got || []).join(', ')); return f; }

try {
  if (args.at) { for (const at of String(args.at).split(',')) { const p2 = await ctx.newPage(); p2.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', at, e.message); }); await p2.goto(`${URL0}?at=${at}${args.q ? `&${args.q}` : ''}`);
      await p2.waitForTimeout(at === 'chalk' || at === 'again' ? 16000 : at === 'end' ? 9000 : 3500);
      const f = path.join(out, `${at}.jpg`); await p2.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f);
      if (args.probe) console.log(at, JSON.stringify(await p2.evaluate(() => window.fair.boxes()))); console.log(at, 'saved'); await p2.close(); } }
  else if (args.pairs) await pairs();
  else if (args.clean) await clean();
  else { if (args.again) await againFirst(); const first = await straight(); if (args.return) { const before = first.got.length; const second = await straight(true); console.log(`  discoveries after the second play: ${second.got.length} (first play ${before}); each id once:`, new Set(second.got).size === second.got.length); } }
  console.log(log.join('\n'));
  const cols = args.pairs ? 6 : 4, cw = args.pairs ? 300 : 480;
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: cols * (cw + 10) + 10, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 13px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:10px;padding:10px}figure{margin:0}img{width:${cw}px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg'), shots.length, 'pictures');
} catch (e) { console.log('FAILED', e.message); failed++; await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); }
finally { await b.close(); if (srv) srv.close(); }
console.log(failed ? `${failed} problems` : 'no problems'); process.exit(failed ? 1 : 0);
