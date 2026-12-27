// Plays The Prize-Giving by its sample path (BRIEF.md, "The sample path for play.mjs") and saves a numbered picture of every step into a new folder
// pictures/<run>/, with a contact sheet. The lantern, the camera, the evidence cards and the answers are clicked with the real mouse at the places the
// level publishes on window.fair.targets; the band's buttons are pressed by their words.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=r1
//   options: --size=1366x768   --again (the poor record with ?disc=none: Gus carries Pickle up, one question, no card)   --at=<step>[,<step>...] (single pictures)
//            --q=<more query words for --at, for example record=poor&disc=none>   --probe (prints the people's sizes in pixels with --at)
// It serves docs/redesign on port 8908 (or uses the server that is already there) and prints the counts, the record's closing field and the times.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const PORT = 8908, folder = path.relative(root, here).split(path.sep).join('/');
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
const page = await ctx.newPage(); page.setDefaultTimeout(60000); page.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', e.message); }); page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 300)); }); page.on('response', (r) => { if (r.status() >= 400) console.log('MISSING', r.status(), r.url()); });
const sleep = (ms) => page.waitForTimeout(ms);
async function shot(name, o = {}) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f); await check(name, o); log.push(`${((Date.now() - T0) / 1000).toFixed(1)}s ${name}`); }
async function check(name, o) { const r = await page.evaluate(() => { const vis = (e) => { const q = e.getBoundingClientRect(), st = getComputedStyle(e); return q.width > 2 && st.visibility !== 'hidden' && st.display !== 'none' && !e.closest('[hidden]') && st.opacity !== '0'; };
    const nx = [...document.querySelectorAll('[data-press="next"]')].filter(vis);
    const text = document.body.innerText; const bad = ['points', 'score', 'trial', 'placeholder', 'lens', 'solution', 'smoke', 'wrong', 'incorrect'].filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text.replace(/There is no score\./g, '')));
    const hit = (a, c) => a.left < c.right - 1 && a.right > c.left + 1 && a.top < c.bottom - 1 && a.bottom > c.top + 1;
    const press = [...document.querySelectorAll('[data-press="next"], .tray button, .pg-lantern, .pg-shutter, .dq-card:not(.is-empty), .dq-ans, .press-corner button')].filter(vis);
    const covers = []; for (const sel of ['.disc-slip', '.ii-bub', '.pg-ros', '.pg-print', '.pg-envelope']) for (const s of document.querySelectorAll(sel)) { if (!vis(s)) continue; const sr = s.getBoundingClientRect();
      for (const e of press) { if (s.contains(e) || e.contains(s)) continue; if (hit(sr, e.getBoundingClientRect())) covers.push(`${sel} over ${e.getAttribute('aria-label') || e.textContent.trim().slice(0, 24) || e.className}`); } }
    // the speech bubbles and the board never cover the face of a person who is speaking: a bubble against the board or the sheet
    for (const bb of document.querySelectorAll('.ii-bub')) for (const s of document.querySelectorAll('.dq-board .dq-sheet, .dq-q')) if (vis(bb) && vis(s) && hit(bb.getBoundingClientRect(), s.getBoundingClientRect())) covers.push('a bubble touches the board');
    const v = document.getElementById('view').getBoundingClientRect(); const cut = [...document.querySelectorAll('#ii > *, .dq-board, .dq-q')].filter(vis).filter((e) => !e.classList.contains('pg-flash') && !e.classList.contains('pg-ros')).filter((e) => { const q = e.getBoundingClientRect(); return q.left < v.left - 1 || q.right > v.right + 1 || q.top < v.top - 1 || q.bottom > v.bottom + 1; }).map((e) => e.className);
    const small = []; for (const e of document.querySelectorAll('.dq-board *, .pg-print *, .ii-bub, .pg-ros span')) { if (!vis(e) || !e.childNodes.length || ![...e.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim())) continue; const fs = parseFloat(getComputedStyle(e).fontSize); if (fs < 14) small.push(`${e.textContent.trim().slice(0, 20)} ${fs}px`); }
    const yellow = [...document.querySelectorAll('#ii *, .dq-board *, .dq-q *')].filter(vis).filter((e) => { const c = getComputedStyle(e).backgroundColor; return /rgb\(255, 210, 63\)/.test(c) && !e.closest('button, .pg-lantern, .pg-shutter, .dq-card, .dq-ans, .dq-tab'); }).map((e) => e.className);
    return { next: nx.map((e) => e.getAttribute('aria-label') || e.textContent.trim().slice(0, 30) || e.className), bad, covers, cut, small, yellow, say: (document.getElementById('say').innerText || '').trim(), q: !!document.querySelector('.dq-q') }; });
  if (r.next.length > 1) { console.log(`  [${name}] MORE THAN ONE next press:`, r.next); failed++; }
  if (r.bad.length) { console.log(`  [${name}] forbidden words:`, r.bad); failed++; }
  if (r.covers.length) { console.log(`  [${name}] overlaps:`, r.covers.join('; ')); failed++; }
  if (r.cut.length) { console.log(`  [${name}] cut by the edge:`, r.cut.join(', ')); failed++; }
  if (r.small.length) { console.log(`  [${name}] words under 14 pixels:`, r.small.slice(0, 6).join('; ')); failed++; }
  if (r.yellow.length) { console.log(`  [${name}] yellow on something that cannot be pressed:`, r.yellow.slice(0, 6).join(', ')); failed++; }
  if (!r.say && !r.q && !o.quiet) { console.log(`  [${name}] Florence's box is empty`); failed++; }
  console.log(`  ${name}: next=${JSON.stringify(r.next)} say="${r.say.slice(0, 170).replace(/\n/g, ' / ')}"`); }
const target = async (k) => { for (let i = 0; i < 150; i++) { const p = await page.evaluate((key) => window.fair && window.fair.targets[key], k); if (p) return p; await sleep(100); } throw new Error(`no target ${k}`); };
async function clickAt(k, wait = 450) { const [x, y] = Array.isArray(k) ? k : await target(k); await page.mouse.move(x, y, { steps: 4 }); await sleep(80); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
async function band(sel, wait = 450) { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 60000 }); await l.click({ force: true }); await sleep(wait); }
const bandText = (t, wait) => band(`.tray button:has-text("${t}")`, wait);
const held = () => band('[data-instruct="hold"]', 500);
const fair = () => page.evaluate(() => ({ step: window.fair.step, counts: window.fair.counts, closing: window.fair.record().closing, quiz: window.fair.quiz(), from: window.fair.from, got: window.discovery ? window.discovery.got() : [] }));
// the bedtime ride: timed from the click on the lantern to the first "Next"
// PROUD-PLAN item 2: the lantern is pressed in Tower Court (picture name-court); the film waits half-way up while its picture is taken (for the scripts
// only, window.fair.state.pauseAt), and the held "Next" is pictured level with the loft balcony; the time the film waited is not counted
async function bedtime(name) { for (let i = 0; i < 600 && !(await page.evaluate(() => window.fair.targets.lantern)); i++) await sleep(100); await sleep(600); await shot(`${name}-court`, { quiet: true });
  await page.evaluate(() => { window.fair.state.pauseAt = 2.95; }); const t = Date.now(); await clickAt('lantern', 0);
  for (let i = 0; i < 900; i++) { const f = await page.evaluate(() => window.fair.state.filmT); if (f === 'end' || (typeof f === 'number' && f >= 2.95 - 1e-6)) break; await sleep(30); }
  const p0 = Date.now(); await sleep(400); await shot(`${name}-ride`, { quiet: true }); const paused = Date.now() - p0; await page.evaluate(() => { window.fair.state.pauseAt = null; });
  await page.locator('[data-instruct="hold"]').first().waitFor({ state: 'visible', timeout: 60000 });
  const s = (Date.now() - t - paused) / 1000; console.log(`  from the lantern to "Next": ${s.toFixed(1)}s`); if (s > 8.5) { console.log(`  [${name}] the ride took too long`); failed++; } await sleep(300); await shot(name); }
// a question: the answers are clicked with the mouse by their places
const ans = (i, w = 1400) => clickAt(`ans:${i}`, w);

async function straight() {
  await page.goto(`${URL0}?disc=all`); await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }).catch(() => {}); await page.goto(`${URL0}?disc=all`); await sleep(4500);
  await shot('open');
  await bedtime('bed'); await held(); await sleep(400); await shot('look-back');
  await sleep(1200); await shot('debrief');
  await clickAt('card:1', 800); await shot('card-large'); await clickAt('big', 600);
  await bandText('Turn the page', 900); await shot('debrief.2'); await bandText('Turn back', 900); await shot('debrief-back');
  await bandText('Florence’s three questions', 2500); await shot('q1');
  await band('.dq-hint', 1200); await shot('q1-hint'); await ans(1); await shot('q1-other'); await ans(0, 3200); await shot('q1-meant');
  await bandText('Next question', 2500); await shot('q2'); await ans(0); await shot('q2-other'); await ans(1, 3200); await shot('q2-meant');
  await bandText('Next question', 2500); await shot('q3'); await bandText('Skip the questions', 1800); await shot('closing', { quiet: true });   // after a skip Florence stays quiet (QUESTIONS.md)
  await page.waitForFunction(() => !!window.fair.targets.shutter, null, { timeout: 60000 });
  await sleep(1200); await shot('photo'); await clickAt('shutter', 400); await sleep(200); await shot('flash', { quiet: true });
  await page.locator('.tray button:has-text("Go to the yard map")').waitFor({ state: 'visible', timeout: 30000 }); await sleep(1800); await shot('end');
  const f = await fair(); console.log('  step', f.step, 'counts', JSON.stringify(f.counts)); console.log('  closing', JSON.stringify({ ...f.closing, photograph: f.closing && f.closing.photograph ? `${f.closing.photograph.length} characters` : null }));
  console.log('  questions', JSON.stringify(f.quiz.map((q) => ({ id: q.id, answer: q.answer })))); console.log('  record from', f.from, 'discoveries', f.got.length);
  const ok = f.closing && Array.isArray(f.closing.quiz) && f.closing.quiz.length === 3 && f.closing.quiz[2] === 'skipped' && f.closing.photograph; console.log(`  the closing field ${ok ? 'holds' : 'does NOT hold'} the answers and the photograph`); if (!ok) failed++;
  await bandText('Go to the yard map', 1500); }

// --again: only Tin Pickle could ride, no rain test and no fitting round; ?disc=none: one question, no card, Florence's sentence about the face-down card
async function again() {
  await page.goto(`${URL0}?record=poor&disc=none`); await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }).catch(() => {}); await page.goto(`${URL0}?record=poor&disc=none`); await sleep(4500);
  await shot('ag-open'); await bedtime('ag-bed'); await held(); await sleep(1500); await shot('ag-look-back'); await held(); await sleep(1200); await shot('ag-debrief');
  if (await page.locator('.tray button:has-text("Turn the page")').count()) { await bandText('Turn the page', 900); await shot('ag-debrief.2'); await bandText('Turn back', 900); }
  await bandText('Florence’s questions', 2500); await shot('ag-q1'); await ans(2, 3200); await shot('ag-q1-meant'); await bandText('Go on', 2200); await shot('ag-closing', { quiet: true });
  await page.waitForFunction(() => !!window.fair.targets.shutter, null, { timeout: 60000 }); await sleep(1600); await shot('ag-photo');
  await clickAt('shutter', 400); await page.locator('.tray button:has-text("Go to the yard map")').waitFor({ state: 'visible', timeout: 30000 }); await sleep(1800); await shot('ag-end');
  const f = await fair(); console.log('  again: counts', JSON.stringify(f.counts), 'questions', JSON.stringify(f.quiz.map((q) => q.id)), 'from', f.from); }

// --seg=ride, --seg=debrief, --seg=farewell: one piece of the ending, in a frame as the game page shows it, with the messages that it sends (../../game/PART-2-PLAN.md, section 6)
async function piece(seg) { const said = () => page.evaluate(() => window.said), kept = () => page.evaluate(() => { const v = localStorage.getItem('inventions.postcard.v1'); return v ? JSON.parse(v) : null; });
  await page.goto(URL0.replace('index.html', 'level.css')); await page.evaluate(() => { if (!new URLSearchParams(location.search).has('keep')) { localStorage.clear(); sessionStorage.clear(); } });
  await page.evaluate((u) => { document.body.innerHTML = ''; document.body.style.margin = '0'; window.said = []; addEventListener('message', (e) => { if (e.data && e.data.impossibleInventions) window.said.push(`${e.data.impossibleInventions}:${e.data.seg || ''}`); }); const f = document.createElement('iframe'); f.src = u; f.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;border:0'; document.body.append(f); }, `${URL0}?seg=${seg}`);
  let fr = null; for (let i = 0; i < 600 && !fr; i++) { const f = page.frames().find((x) => x.url().includes('seg=')); if (f && await f.evaluate(() => !!(window.fair && window.fair.targets)).catch(() => false)) fr = f; else await sleep(100); }
  const pt = async (k) => { for (let i = 0; i < 600; i++) { const p = await fr.evaluate((key) => window.fair.targets[key], k); if (p) return p; await sleep(100); } throw new Error(`no target ${k}`); }, pic = async (name) => { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f); };
  const push = async (sel, w = 700) => { const l = fr.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 90000 }); await l.click({ force: true }); await sleep(w); }, must = (ok, what) => { console.log(`  ${ok ? 'yes' : 'NO '}  ${what}`); if (!ok) failed++; };
  if (seg === 'ride') { await sleep(2500); await pic('ride-court'); for (let i = 0; i < 600 && !(await fr.evaluate(() => window.fair.state.step === 'open' && window.fair.state.view === 'court' && !window.fair.state.busy)); i++) await sleep(100); await clickAt(await pt('lantern'), 0); await fr.locator('[data-instruct="hold"]').first().waitFor({ state: 'visible', timeout: 120000 }); await pic('ride-bed'); await push('[data-instruct="hold"]'); await pt('shutter'); await sleep(900); await pic('ride-photo');
    must(!(await said()).length, 'nothing is sent before the photograph'); await clickAt(await pt('shutter'), 300); await fr.locator('.tray button:has-text("Go on")').waitFor({ state: 'visible', timeout: 60000 }); await sleep(900); await pic('ride-print');
    must((await said()).join() === 'complete:ride', '"complete" is sent once, after the photograph'); const k = await kept(); must(!!k && k.v === 1 && /^data:image\/jpeg/.test(k.jpeg), `the photograph is kept for the postcard (${k ? Math.round(k.jpeg.length / 1024) : 0} KB)`); if (k) fs.writeFileSync(path.join(out, 'kept-postcard.jpg'), Buffer.from(k.jpeg.split(',')[1], 'base64'));
    await push('.tray button:has-text("Go on")'); must((await said()).at(-1) === 'next:ride', '"Go on" sends "next"'); }
  if (seg === 'debrief') { await push('[data-instruct="hold"]', 2000); await pic('debrief'); await push('.tray button:has-text("Florence’s")', 2500); must((await said()).includes('debriefed:debrief'), 'the first question sends "debriefed"'); await push('button:has-text("Skip the questions")', 2000); await pic('debrief-asked'); await push('.tray button:has-text("Go on")'); must((await said()).at(-1) === 'asked:debrief', '"Go on" sends "asked"'); }
  if (seg === 'farewell') { await fr.locator('.tray button:has-text("Go to the world map")').waitFor({ state: 'visible', timeout: 90000 }); await sleep(1800); await pic('farewell'); await push('.tray button:has-text("Go to the world map")'); must((await said()).at(-1) === 'next:farewell', 'the last press sends "next"'); must(!(await said()).some((x) => x.startsWith('complete')), 'the farewell completes nothing'); } }

try {
  if (args.seg) { await piece(args.seg); } else if (args.at) { for (const at of String(args.at).split(',')) { const p2 = await ctx.newPage(); p2.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', at, e.message); }); p2.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', at, m.text().slice(0, 300)); });
      await p2.goto(`${URL0}?at=${at}${args.q ? `&${args.q}` : ''}`);
      await p2.waitForTimeout(at === 'bed' ? 5500 : ['end'].includes(at) ? 7000 : at === 'photo' ? 6000 : 4500);
      const f = path.join(out, `${at}${args.tag ? `-${args.tag}` : ''}.jpg`); await p2.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f);
      if (args.probe) console.log(at, JSON.stringify(await p2.evaluate(() => window.fair.boxes()))); console.log(at, 'saved'); await p2.close(); } }
  else if (args.again) await again();
  else await straight();
  console.log(log.join('\n'));
  const cols = 4, cw = 480;
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: cols * (cw + 10) + 10, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 13px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:10px;padding:10px}figure{margin:0}img{width:${cw}px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg'), shots.length, 'pictures');
} catch (e) { console.log('FAILED', e.message); failed++; await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); }
finally { await b.close(); if (srv) srv.close(); }
console.log(failed ? `${failed} problems` : 'no problems'); process.exit(failed ? 1 : 0);
