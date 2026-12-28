// Plays the opening whole with a real mouse, as BRIEF.md's sample path says, saves a picture at every step and makes a contact sheet.
// Run it by full path with the Mac's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs play-1 --back        the whole play at 1280 by 720
//   NODE_PATH=... node <this folder>/play.mjs at-1366 --size 1366x768 --at title,map,flight,arrive-1,arrive-2,tip,jars,emblem,gate,visitors,same,result,end
//   NODE_PATH=... node <this folder>/play.mjs one-1 --at tip                                                                  one test picture
// The first word is the new folder under pictures/ (a new run always writes to a new folder). It serves docs/redesign itself, on port 8907, or on
// 8903 if 8907 is taken, or on any free port, and stops the server at the end. --back also opens the level a second time and uses both skips.
// --quick leaves out the 30-second check of the instruction page.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
async function listen(port) { return new Promise((res) => { const bad = () => res(false); srv.once('error', bad); srv.listen(port, () => { srv.off('error', bad); res(true); }); }); }
let PORT = 8907; if (!(await listen(8907))) { PORT = 8903; if (!(await listen(8903))) { await listen(0); PORT = srv.address().port; } }
console.log('serving on port', PORT);

const args = process.argv.slice(2), run = args[0] && !args[0].startsWith('--') ? args.shift() : `run-${Date.now()}`;
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const [W, H] = (opt('--size') || '1280x720').split('x').map(Number), ATS = opt('--at') ? opt('--at').split(',') : null, BACK = args.includes('--back'), QUICK = args.includes('--quick');
const out = path.join(here, 'pictures', run); if (fs.existsSync(out)) { console.log('the folder', run, 'is there already; choose a new name'); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const shots = []; let errors = 0, n = 0;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: { width: W, height: H } });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fail = (what) => { errors++; console.log('   FAULT:', what); };
async function open(q = '') { const p = await ctx.newPage(); p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('CON', m.type(), m.text().slice(0, 300)); if (m.type() === 'error') errors++; });
  await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=on${q}`); await p.waitForFunction(() => window.fest && document.querySelector('#say p'), null, { timeout: 180000 }); await sleep(1500); return p; }
async function shot(p, name) { n++; const file = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84 }); shots.push(file);
  const words = await p.evaluate(() => window.fest.words()); console.log(path.basename(file), Math.round(fs.statSync(file).size / 1024) + ' KB', '|', words.slice(0, 170)); }
const until = async (p, fn, arg, ms = 90000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 100 });
const T = (p) => p.evaluate(() => window.fest.targets());
async function press(p, sel) { const el = await p.waitForSelector(sel, { state: 'visible', timeout: 60000 }); await sleep(250); await el.click(); await sleep(350); }
async function at(p, pt, what) { if (!pt) throw new Error(`nothing to click for ${what}`); await p.mouse.move(pt.x, pt.y, { steps: 6 }); await sleep(150); await p.mouse.click(pt.x, pt.y); await sleep(350); console.log('   click', what); }
const held = async (p, name) => { await p.waitForSelector('[data-instruct="hold"]', { state: 'visible', timeout: 60000 }); await sleep(500); if (name) await shot(p, name); await press(p, '[data-instruct="hold"]'); };
// one thing on the screen at most has the turning outline, and nothing glows
// the mission briefing card, once in each attempt: its picture, its words and its button
async function brief(p, name = 'briefing') { await p.waitForSelector('.brief-go', { state: 'visible', timeout: 240000 }); await sleep(1500); await shot(p, name); await oneOutline(p, name);
  const q = await p.evaluate(() => ({ band: !!document.querySelector('.band').getClientRects().length, words: document.querySelector('.brief-words p').textContent.length, phase: window.fest.phase })); console.log('   briefing:', JSON.stringify(q)); if (q.band || q.phase !== 'land') fail('Florence’s band shows with the briefing card, or the phase is not land'); await press(p, '.brief-go'); }
const outlines = (p) => p.evaluate(() => [...document.querySelectorAll('[data-press="next"]')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 2 && getComputedStyle(e).visibility !== 'hidden'; }).map((e) => e.getAttribute('aria-label') || e.textContent.trim().slice(0, 30) || e.className));
async function oneOutline(p, where) { const o = await outlines(p); console.log(`   turning outline (${where}):`, o.length ? o.join(' | ') : 'none'); if (o.length > 1) fail(`more than one turning outline at ${where}`); }
const sizes = async (p, where) => { const bx = await p.evaluate(() => window.fest.boxes()); console.log(`   sizes (${where}):`, Object.entries(bx).filter(([k]) => !['view', 'faces', 'round'].includes(k)).map(([k, v]) => `${k} ${v.h}`).join(', '), bx.faces ? `| faces in the round ${JSON.stringify(bx.faces)}` : '', bx.round ? `| round ${bx.round}` : ''); return bx; };
const picture = (p) => p.evaluate(() => window.fest.picture().join('x'));

try {
  if (ATS) {
    for (const a of ATS) { let done = false; for (let k = 1; k <= 3 && !done; k++) { try { const p = await open(`&at=${a}`);
      const wait = { title: 2500, map: 9000, flight: 9000, result: 5000, end: 6000 }[a] || 4000; await sleep(wait); await shot(p, `${a}-${W}x${H}`);
      if (!['title', 'map', 'flight'].includes(a)) { await sizes(p, a); await oneOutline(p, a); }
      // --probe x,y: what lies at that point of the page, topmost first (for finding a stray line or box)
      if (opt('--probe')) { const [px, py] = opt('--probe').split(',').map(Number); console.log('   at', px, py, ':', JSON.stringify(await p.evaluate(([x, y]) => document.elementsFromPoint(x, y).slice(0, 6).map((e) => `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}.${[...e.classList].join('.')}`), [px, py]))); }
      if (a === 'arrive-1' || a === 'arrive-2') { const rr = await p.evaluate(() => { const e = document.querySelector('.ins-ring, [data-instruct-ring], .instruct-ring'); const v = document.getElementById('view').getBoundingClientRect(); if (!e) return null; const r = e.getBoundingClientRect(); return { inside: r.left >= v.left && r.top >= v.top && r.right <= v.right && r.bottom <= v.bottom, r: [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)] }; }); console.log('   ring:', JSON.stringify(rr)); if (rr && !rr.inside) fail(`the ring of ${a} is not wholly inside the picture`); }
      await p.close(); done = true; } catch (e) { console.log(a, 'attempt', k, 'failed:', e.message.split('\n')[0]); } } } }
  else {
    const p = await open(); let pic0 = await picture(p);
    // the title screen: only the name and "Start"; the gate has not been started behind it
    await shot(p, 'title'); console.log('   gate built behind the title:', await p.evaluate(() => window.fest.gateBuilt)); if (await p.evaluate(() => window.fest.gateBuilt)) fail('the gate scene is built behind the title');
    await oneOutline(p, 'title');
    await at(p, (await T(p)).start, 'Start'); await sleep(1800); await shot(p, 'map-arriving');
    await until(p, () => window.fest.targets().sign, null, 30000); await sleep(800); await shot(p, 'map');
    const mapPress = await p.evaluate(() => [...document.querySelectorAll('#plates .plate')].filter((e) => getComputedStyle(e).display !== 'none' && e.classList.contains('tap')).length); console.log('   pressable signs on the map:', mapPress); if (mapPress !== 1) fail('more than one pressable sign on the map');
    console.log('   gate built behind the map:', await p.evaluate(() => window.fest.gateBuilt)); await oneOutline(p, 'map');
    // the dive and the flight: the band is never empty
    await at(p, (await T(p)).sign, 'the Festival Frenzy sign'); let empty = 0;
    for (let s = 1; s <= 23; s++) { await sleep(1000); const w = await p.evaluate(() => window.fest.words()); const ph = await p.evaluate(() => window.fest.phase); if (ph === 'flight' && !w) empty++; if ([2, 8, 15, 21].includes(s) && ph === 'flight') await shot(p, `flight-${s}s`); if (ph !== 'flight') break; }
    console.log('   the band was empty during the flight', empty, 'times'); if (empty) fail('the band was empty during the flight');
    console.log('   skip offered on the first flight:', await p.evaluate(() => !!document.querySelector('#tray .skip')));
    await brief(p); await until(p, () => window.fest.phase === 'pages', null, 240000); await sleep(3500); await shot(p, 'arrive-1');   // the flight lasts longer than a minute on a busy machine; the same condition, a longer wait
    console.log('   gate built after landing:', await p.evaluate(() => window.fest.gateBuilt)); await sizes(p, "arrive"); pic0 = await picture(p);
    const w0 = await p.evaluate(() => window.fest.words()); if (!QUICK) { await sleep(30000); const w1 = await p.evaluate(() => window.fest.words()); console.log('   page after 30 seconds:', w0 === w1 ? 'the same words' : `CHANGED to ${w1}`); if (w0 !== w1) fail('the words of page 1 changed'); }
    await press(p, '[data-instruct="next"]'); await sleep(900); await shot(p, 'arrive-2a'); await sleep(2600); await shot(p, 'arrive-2b');
    await press(p, '[data-instruct="back"]'); await sleep(700); await shot(p, 'back'); await press(p, '[data-instruct="next"]'); await sleep(600); await press(p, '[data-instruct="last"]'); await sleep(800);
    // step 1 and 2: Tip
    await shot(p, 'tip'); await oneOutline(p, 'tip'); await at(p, (await T(p)).tip, 'Tip'); await sleep(1600); await shot(p, 'tinks'); await held(p, 'jars');
    // step 3: the emblem: a click on the middle of a flag, then on a name
    await sleep(900); await shot(p, 'emblem'); await oneOutline(p, 'emblem (none: an equal choice)');
    await at(p, (await T(p)).flags.wave, 'the wave flag'); console.log('   chosen:', await p.evaluate(() => window.fest.chosen())); if (await p.evaluate(() => window.fest.chosen()) !== 'wave') fail('the wave flag did not choose the wave');
    await sleep(500); await shot(p, 'wave');
    await at(p, (await T(p)).names.drum, 'the name "Drum"'); console.log('   chosen:', await p.evaluate(() => window.fest.chosen())); if (await p.evaluate(() => window.fest.chosen()) !== 'drum') fail('the name Drum did not choose the drum');
    await sleep(500); await shot(p, 'drum'); await oneOutline(p, 'after a choice');
    await press(p, '#tray .btn.sun'); await sleep(1500); await shot(p, 'flying'); await sleep(2600); await shot(p, 'stamp');
    // step 4: the gate
    await until(p, () => window.fest.phase === 'gate', null, 30000); await sleep(800); await shot(p, 'gate'); await sizes(p, 'gate'); await oneOutline(p, 'gate');
    console.log('   flags:', (await p.evaluate(() => window.fest.flagsWith())).join(', '), '| emblem on Tip:', await p.evaluate(() => window.fest.tipEmblem()), '| record:', JSON.stringify(await p.evaluate(() => window.fest.record())));
    await at(p, (await T(p)).rope, 'the rope');
    // step 5: the three visitors
    for (let i = 0; i < 3; i++) { await until(p, () => window.fest.phase === 'visitors', null, 30000); await sleep(400); await shot(p, `visitor-${i + 1}`); if (i === 0) await oneOutline(p, 'visitor');
      await at(p, (await T(p)).visitor, `visitor ${i + 1}`); await sleep(2700); await shot(p, `suggests-${i + 1}`); }
    await held(p, 'same');
    // step 6: the round picture
    await until(p, () => window.fest.phase === 'result', null, 30000); await sleep(1800); await shot(p, 'result'); const bx = await sizes(p, 'result');
    if (bx.faces) for (const [k, v] of Object.entries(bx.faces)) if (v < 90) console.log(`   note: ${k}'s face in the round is ${v} pixels high`);
    await press(p, '[data-instruct="hold"]');
    // step 7: the end; a click on Tip opens the round picture again
    await until(p, () => window.fest.phase === 'end' && !window.fest.busy, null, 30000); await sleep(1000); await shot(p, 'end'); await oneOutline(p, 'end');
    await at(p, (await T(p)).tip, 'Tip again'); await sleep(900); await shot(p, 'round-again'); await at(p, (await T(p)).tip, 'Tip once more'); await sleep(500);
    const res = await p.evaluate(() => ({ counts: window.fest.counts, record: window.fest.record() }));
    console.log('counts', JSON.stringify(res.counts)); console.log('record', JSON.stringify(res.record));
    const pic1 = await picture(p); console.log('   picture size after the landing and at the end (the title and the map hide the band):', pic0, pic1); if (pic0 !== pic1) fail('the picture changed size');
    await press(p, '#tray .btn.sun'); await sleep(2500); await p.close();
    if (BACK) { const q = await open(); await sleep(1500); await shot(q, 'back-open'); const st = await q.evaluate(() => window.fest.step); console.log('   second visit opens on:', st); if (st === 'title') fail('the title showed on the second visit');
      await until(q, () => window.fest.targets().sign, null, 30000); await at(q, (await T(q)).sign, 'the sign'); await sleep(1200); await shot(q, 'back-flight');
      const sk = await q.evaluate(() => !!document.querySelector('#tray .skip')); console.log('   "Skip the flight" offered:', sk); if (!sk) fail('no "Skip the flight"');
      await press(q, '#tray .skip'); await until(q, () => window.fest.phase === 'pages', null, 240000); await sleep(3500); await shot(q, 'back-landed');
      const si = await q.evaluate(() => !!document.querySelector('[data-instruct="skip"]')); console.log('   "Skip the instructions" offered:', si); if (!si) fail('no "Skip the instructions"');
      await press(q, '[data-instruct="skip"]'); await sleep(900); await shot(q, 'back-skipped'); await q.close(); }
  }
  // the contact sheet, in order
  const cols = 4, cw = 400, ch = Math.round(cw * H / W);
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await ctx.newPage(); await sp.setViewportSize({ width: cols * (cw + 10) + 10, height: 400 });
  await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 13px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:10px;padding:10px}figure{margin:0}img{width:${cw}px;height:${ch}px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', shots.length, 'pictures', path.join(out, 'sheet.jpg'));
} catch (e) { errors++; console.log('PLAY STOPPED:', e.message.split('\n')[0]); try { const pages = ctx.pages(); const pg = pages[pages.length - 1]; if (pg) { await pg.screenshot({ path: path.join(out, 'stopped.jpg'), type: 'jpeg', quality: 80 }); console.log('words now:', await pg.evaluate(() => window.fest.words()), '| step', await pg.evaluate(() => window.fest.step + ' ' + window.fest.phase)); } } catch (e2) { /* nothing more */ } }
finally { await b.close(); srv.close(); }
console.log(errors ? `${errors} errors` : 'no errors'); process.exit(errors ? 1 : 0);
