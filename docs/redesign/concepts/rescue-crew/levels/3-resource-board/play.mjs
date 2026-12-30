// Plays Resource Board by its sample path (BRIEF.md, "The sample path for play.mjs") and saves a numbered picture of every step into a new folder
// pictures/<run>/, with a contact sheet. Pieces are dragged and things are clicked with the mouse at the places the level publishes on
// window.rescue.targets; the band's buttons are pressed by their instruction marks or their words. Run it by its full path:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=r1
//   options: --size=1366x768   --second (play again; the second time skips the instructions)   --tickfirst (a run whose first plan is the tick
//   plan, to confirm that board.waited is awarded)   --at=<step>[,<step>...] (single pictures)
// Besides the rules' checks it presses "Pause" half-way through the first hour, waits ten seconds and checks that the clock and the pieces have
// not moved, leaves an instruction page alone for 30 seconds and checks that its words did not change, and takes a picture of the discovery slip
// at each of the three awards, checking that it covers nothing pressable. It serves docs/redesign on port 8911, or --port=, (or uses the server that is
// already there) and prints the counts, the discoveries and the record.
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
const page = await ctx.newPage(); page.setDefaultTimeout(180000); page.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', e.message); }); page.on('console', (m) => { if (m.type() === 'error' && !/404/.test(m.text())) console.log('CONSOLE', m.text().slice(0, 300)); });
const sleep = (ms) => page.waitForTimeout(ms);
// diagnostics only (they change no check): every press the window sees first (capture) and whether it came back out (bubble), kept as the last 14
await page.addInitScript(() => { const d = (e) => (e && e.tagName ? `${e.tagName.toLowerCase()}.${String(e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className || '').replace(/ /g, '.')}${e.dataset && e.dataset.piece ? `[${e.dataset.piece}]` : ''}` : String(e));
  window.__ev = []; const add = (o) => { window.__ev.push(o); if (window.__ev.length > 14) window.__ev.shift(); };
  for (const t of ['pointerdown', 'mousedown', 'pointerup', 'click']) { window.addEventListener(t, (e) => add({ t, ph: 'in', x: e.clientX, y: e.clientY, tg: d(e.target), btn: e.buttons, pid: e.pointerId }), true); document.addEventListener(t, (e) => add({ t, ph: 'out', tg: d(e.target), dp: e.defaultPrevented }), false); } });
const why = (x, y) => page.evaluate(([x, y]) => { const d = (e) => `${e.tagName.toLowerCase()}.${String(e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className).replace(/ /g, '.')}${e.dataset && e.dataset.piece ? `[${e.dataset.piece}]` : ''}`;
  const cs = (e) => { if (!e) return null; const c = getComputedStyle(e), r = e.getBoundingClientRect(); return { z: c.zIndex, pos: c.position, pe: c.pointerEvents, tr: c.transform, tl: c.translate, sc: c.scale, press: e.dataset.press || null, at: e.dataset.at || null, hidden: e.hidden, r: [r.left, r.top, r.width, r.height].map(Math.round) }; };
  return JSON.stringify({ under: document.elementsFromPoint(x, y).slice(0, 6).map(d), scout: cs(document.querySelector('.rb-piece[data-piece="scout"]')), tab: cs(document.querySelectorAll('.rb-tab')[4]), ev: window.__ev, lastDown: window.rescue.state.lastDown || null }); }, [x, y]);
async function shot(name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 84, timeout: 240000 }); shots.push(f); await check(name); log.push(`${((Date.now() - T0) / 1000).toFixed(1)}s ${name}`); }
async function check(name) { const r = await page.evaluate(() => { const vis = (e) => { const q = e.getBoundingClientRect(); return q.width > 2 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[hidden]'); };
    const nx = [...document.querySelectorAll('.pc-next')].filter(vis);
    const text = document.body.innerText; const bad = ['points', 'score', 'trial', 'placeholder', 'lens', 'solution', 'smoke'].filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text));
    const slipE = document.querySelector('.disc-slip'); let covers = [];
    if (slipE && vis(slipE)) { const s = slipE.getBoundingClientRect(); const hit = (e) => { const q = e.getBoundingClientRect(); return q.width > 2 && q.left < s.right && q.right > s.left && q.top < s.bottom && q.bottom > s.top; };
      covers = [...document.querySelectorAll('button')].filter((e) => vis(e) && !e.closest('.disc-slip, .disc-glass, .band') && hit(e)).map((e) => e.getAttribute('aria-label') || e.className || e.tagName); }
    // no card, flag, waiting figure or shelf card overlaps a dock, a piece or another card
    const boxes = (sel) => [...document.querySelectorAll(sel)].filter(vis).map((e) => ({ e, r: e.getBoundingClientRect() }));
    const ov = (a, c) => a.r.left < c.r.right - 2 && a.r.right > c.r.left + 2 && a.r.top < c.r.bottom - 2 && a.r.bottom > c.r.top + 2;
    const cards = boxes('.rb-card'), things = boxes('.rb-dock, .rb-piece:not(.held), .rb-flag, .rb-wait'); const clash = [];
    // the mark sentence and the facts lie on nothing: no card, dock, piece, flag or waiting figure, and not on each other (PROUD-PLAN item 8)
    const notes = boxes('.rb-mark, .rb-facts .rc-fact'); for (const a of notes) { for (const t of [...cards, ...things]) if (ov(a, t)) clash.push(`${a.e.textContent.trim().slice(0, 28)} over ${t.e.className.split(' ')[0]} ${t.e.dataset.place || t.e.dataset.piece || ''}`); for (const d of notes) if (a !== d && ov(a, d)) clash.push(`${a.e.textContent.trim().slice(0, 28)} over ${d.e.textContent.trim().slice(0, 28)}`); }
    for (const c of cards) { for (const t of things) if (ov(c, t)) clash.push(`${c.e.dataset.place} card over ${t.e.className.split(' ')[0]} ${t.e.dataset.place || t.e.dataset.piece || ''}`); for (const d of cards) if (c !== d && ov(c, d)) clash.push(`${c.e.dataset.place} card over ${d.e.dataset.place} card`); }
    const say = document.getElementById('say').innerText.trim(), bub = window.rescue.bubble();
    return { next: nx.map((e) => e.getAttribute('aria-label') || e.textContent.trim().slice(0, 30) || e.className), bad, covers, clash: [...new Set(clash)], say: say || (bub ? `(bubble) ${bub}` : ''), step: window.rescue.step, clock: window.rescue.clock(), line: window.rescue.line() }; });
  if (r.next.length > 1) { console.log(`  [${name}] MORE THAN ONE next press:`, r.next); failed++; }
  if (r.bad.length) { console.log(`  [${name}] forbidden words:`, r.bad); failed++; }
  if (r.covers.length) { console.log(`  [${name}] the slip covers`, r.covers); failed++; }
  if (r.clash.length) { console.log(`  [${name}] overlaps:`, r.clash); failed++; }
  if (!r.say) console.log(`  [${name}] nobody is speaking`);
  console.log(`  ${name}: step=${r.step} clock=${r.clock} next=${JSON.stringify(r.next)} say="${r.say.slice(0, 110)}"${r.line ? ` line="${r.line}"` : ''}`); }
const target = async (k, tries = 80) => { for (let i = 0; i < tries; i++) { const p = await page.evaluate((key) => window.rescue && window.rescue.targets[key], k); if (p) return p; await sleep(100); } throw new Error(`no target ${k}`); };
async function clickAt(k, wait = 400) { const [x, y] = await target(k); await page.mouse.move(x, y, { steps: 4 }); await sleep(60); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
// drag a piece from where it is to a dock, with the button held down all the way; picture mid-way if asked
async function drag(piece, dock, { midShot = null, wait = 450 } = {}) { const [x0, y0] = await target(`piece:${piece}`), [x1, y1] = await target(`dock:${dock}`);
  await page.mouse.move(x0, y0, { steps: 4 }); await sleep(80); await page.mouse.down(); await sleep(80);
  // when the press did not lift the piece, say what lay under the pointer and how the level stood (it changes no check)
  const lifted = await page.evaluate((p) => window.rescue.state.held === p, piece);
  if (!lifted) console.log(`  ${piece} why:`, await why(x0, y0));
  if (!lifted) console.log(`  ${piece} was not lifted:`, await page.evaluate(([x, y]) => { const S = window.rescue.state, d = (e) => `${e.tagName.toLowerCase()}.${String(e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className).replace(/ /g, '.')}${e.dataset && e.dataset.piece ? `[${e.dataset.piece}]` : ''}${e.dataset && e.dataset.place ? `[${e.dataset.place}]` : ''}`;
    return JSON.stringify({ under: document.elementsFromPoint(x, y).slice(0, 6).map(d), step: S.step, held: S.held, slipOpen: S.slipOpen, watchAsk: S.watchAsk, roundBusy: S.roundBusy, round: S.round, instruct: document.body.dataset.instruct || null, anim: Object.keys(S.anim), at: S.at, lastDown: S.lastDown || null }); }, [x0, y0]));
  await page.mouse.move((x0 + x1) / 2, (y0 + y1) / 2 - 30, { steps: 10 }); await sleep(120);
  if (midShot) await shot(midShot);
  await page.mouse.move(x1, y1, { steps: 10 }); await sleep(120); await page.mouse.up(); await sleep(wait); }
async function band(sel, wait = 450) { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 180000 }); await l.click({ force: true }); await sleep(wait); }
const bandText = (t, wait) => band(`.band button:has-text("${t}")`, wait);
const step = () => page.evaluate(() => window.rescue.step);
async function waitStep(s, ms = 40000) { const t = Date.now(); while (Date.now() - t < Math.max(ms, 180000)) /* a busy machine is slow */  { if ([].concat(s).includes(await step())) return; await sleep(200); } console.log(`  waited for step ${s}, it is ${await step()}`); failed++; }
const R = (fn) => page.evaluate(fn);
const info = () => page.evaluate(() => ({ step: window.rescue.step, counts: window.rescue.counts, record: window.rescue.record(), got: window.discovery ? window.discovery.got() : [], last: window.rescue.last(), facts: window.rescue.facts() }));
const got = () => page.evaluate(() => (window.discovery ? window.discovery.got() : []));
async function slipShot(id) { for (let i = 0; i < 900; i++) { if ((await got()).includes(id)) break; await sleep(100); } if (!(await got()).includes(id)) { console.log(`  discovery ${id} was NOT awarded`); failed++; } await sleep(700); await shot(`slip-${id.split('.')[1]}`); }
async function waitHold() { for (let i = 0; i < 900 && !(await page.locator('[data-instruct="hold"]').count()); i++) await sleep(200); }
const expect = (what, ok, detail = '') => { if (!ok) { console.log(`  NOT AS EXPECTED: ${what} ${detail}`); failed++; } else console.log(`  ok: ${what}`); };
const TICK = [['scout', 'pine:free'], ['plough', 'bridge:free'], ['truck', 'brook:free'], ['trundle', 'pavilion:free'], ['van', 'brook:free']];

async function straight(second = false, tickFirst = false) {
  await page.goto(URL0); await sleep(1200); await shot('table-1');
  if (second) { const skip = await page.locator('[data-instruct="skip"]').count(); console.log(`  second play: "Skip the instructions" ${skip ? 'is offered' : 'is NOT offered'}`); if (!skip) failed++; await band('[data-instruct="skip"]', 800); }
  else {
    // the 30-second check on the first page: the words do not change while nobody touches the mouse
    const w0 = await R(() => `${document.getElementById('say').innerText}|${window.rescue.bubble()}|${document.querySelector('.tray') ? document.querySelector('.tray').innerText : ''}`);
    await sleep(30000); const w1 = await R(() => `${document.getElementById('say').innerText}|${window.rescue.bubble()}|${document.querySelector('.tray') ? document.querySelector('.tray').innerText : ''}`);
    expect('the first page waited 30 seconds unchanged', w0 === w1);
    await band('[data-instruct="next"]'); await shot('table-2'); await band('[data-instruct="next"]', 700); await shot('table-3');
    await band('[data-instruct="showme"]', 9500);
    // repair pass: "Show me" can run past 9.5 seconds; a turn made while it still runs counts as part of the demonstration (ST.demo), so wait for its end
    { let k = 0; while (k < 900 && (await R(() => window.rescue.state.demo))) { await sleep(200); k++; } console.log(`  "Show me" ended ${(k * 0.2).toFixed(1)} s after the 9.5 s wait`); }
    const after = await R(() => ({ plan: window.rescue.plan(), turned: window.rescue.state.turned, held: window.rescue.state.held }));
    expect('"Show me" left nothing placed', Object.values(after.plan).every((v) => !v) && !after.turned && !after.held, JSON.stringify(after)); await shot('shown');
    if (!tickFirst) { { const [tx, ty] = await target('tab:scout'); await page.mouse.move(tx, ty, { steps: 4 }); await sleep(200); console.log('  tab:scout why (before the press):', await why(tx, ty)); }
      await clickAt('tab:scout', 700); { const [tx, ty] = await target('tab:scout').catch(() => [0, 0]); console.log('  tab:scout why (after):', await why(tx, ty), 'turned', await R(() => `${window.rescue.state.turned} everTurned=${[...window.rescue.state.everTurned]} demo=${window.rescue.state.demo}`)); } await shot('underside'); }
    await band('[data-instruct="last"], [data-instruct="next"]', 700);
  }
  await waitStep('place', 8000); await shot('place-start');
  if (tickFirst) { for (const [p, d] of TICK) await drag(p, d); }
  else {
    if (second) { await clickAt('tab:scout', 600); await clickAt('tab:scout', 400); }
    // a click on the model that does nothing
    await clickAt('model', 500); await shot('w8');
    // Tally's slip: "Go ahead"
    await clickAt('slip', 800); await shot('tally');
    await clickAt('answer:go', 1400); await shot('ready');
  }
  // the first hour, with "Pause" half-way
  await clickAt('start', 300); await waitStep(['hour', 'result1', 'result2'], 3000); await sleep(4200); await shot('hour1');
  if (!second && !tickFirst) {
    if ((await step()) !== 'hour') console.log('  the hour was over before it could be paused'); else { await bandText('Pause', 200); const a = await R(() => ({ c: window.rescue.clock(), p: JSON.stringify(window.rescue.pieceXY()) })); await sleep(10000); const z = await R(() => ({ c: window.rescue.clock(), p: JSON.stringify(window.rescue.pieceXY()) }));
    expect('the clock and the pieces stood still for ten seconds of "Pause"', a.c === z.c && a.p === z.p, `${a.c} ${z.c}`); await shot('paused'); await bandText('Carry on', 200); }
  }
  await waitHold(); await sleep(400); await shot('result1');
  const f1 = await R(() => window.rescue.facts()); console.log('  facts', JSON.stringify(f1));
  if (tickFirst) await slipShot('board.waited');
  await band('[data-instruct="hold"]', 900); await waitStep('mark1'); await shot('mark1');
  if (!tickFirst && !second) {
    const L = await R(() => window.rescue.last()); expect('Tally’s plan leaves the pavilion and the farm waiting, a dash', L.mark === 'dash' && L.waiting.join() === 'pavilion,farm', JSON.stringify(L));
    await clickAt('wait:pavilion', 2400); await shot('picture'); await clickAt('overlay', 1200);
    // try again: Scout to 3 Pine Row, the plough to the bridge hill, the truck to Brook House, Trundle to the pavilion, the van to Brook House
    await bandText('Try the hour again', 900); await shot('again'); await band('[data-instruct="hold"]', 700); await waitStep('place');
    // handover pass: let the pieces be drawn back on their docks before reading where Scout is (in p1 the drag began where Scout stood during the hour)
    await sleep(800);
    await drag('scout', 'pine:0', { midShot: 'place' }); await slipShot('board.underside');
    await drag('plough', 'bridge:free'); await drag('truck', 'brook:free'); await drag('trundle', 'pavilion:0'); await drag('van', 'brook:free'); await shot('tick-plan');
    await clickAt('start', 300); await waitStep(['hour', 'result1', 'result2'], 3000); await waitHold(); await sleep(300);
    await slipShot('board.waited'); await shot('result1b');
    await band('[data-instruct="hold"]', 900); await waitStep('mark1'); await shot('mark1b');
    const L2 = await R(() => window.rescue.last()); expect('the tick plan leaves only the farm waiting, a tick', L2.mark === 'tick' && L2.waiting.join() === 'farm', JSON.stringify(L2));
    await band('.rb-cmpb', 900); await slipShot('board.compare'); await shot('compare'); await clickAt('overlay', 600);
  }
  // the second hour
  await bandText('On to the second hour', 900); await sleep(600);
  if (await page.locator('[data-instruct="hold"]').count()) { await shot('told'); await band('[data-instruct="hold"]', 900); }
  if (second) { const skip = await page.locator('[data-instruct="skip"]').count(); if (skip) await band('[data-instruct="skip"]', 600); else await band('[data-instruct="last"], [data-instruct="next"]', 600); }
  else { await sleep(3800); await shot('hour2-page'); await band('[data-instruct="last"], [data-instruct="next"]', 700); }
  await waitStep('place'); await sleep(800); await drag('truck', 'farm:0'); await drag('van', 'school:0'); await shot('hour2-ready');
  await clickAt('start', 300); await waitStep(['hour', 'result1', 'result2'], 3000); await sleep(2200); await shot('hour2');
  await waitHold(); await sleep(300); await shot('result2'); await band('[data-instruct="hold"]', 900); await waitStep('mark2'); await shot('mark2');
  // BRIEF.md: the tick in the second hour comes "after the tick plan". The second play keeps Tally's plan for the first hour (the pavilion and the
  // farm wait), so there the brief's rule for the mark ("a dash if one is" still waiting) gives a dash with the pavilion still waiting.
  const L3 = await R(() => window.rescue.last());
  if (second) expect('after Tally’s plan, the truck to the farm and the van to the school hall leave the pavilion waiting, a dash', L3.mark === 'dash' && L3.waiting.join() === 'pavilion', JSON.stringify(L3));
  else if (!tickFirst) expect('the truck to the farm and the van to the school hall give a tick', L3.mark === 'tick', JSON.stringify(L3));
  await bandText('Finish', 1600); await shot('end-1'); await band('[data-instruct="hold"]', 900); await shot('end-2');
  const f = await info(); console.log('  step', f.step, 'counts', JSON.stringify(f.counts)); console.log('  discoveries', f.got.join(', ')); console.log('  record', JSON.stringify(f.record)); console.log('  last', JSON.stringify(f.last), 'facts', JSON.stringify(f.facts)); return f;
}

try {
  if (args.at) { for (const at of String(args.at).split(',')) { const p2 = await ctx.newPage(); p2.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', at, e.message); });
    await p2.goto(`${URL0}?at=${at}`); await p2.waitForTimeout(['result1', 'mark1', 'picture', 'compare', 'again', 'told', 'hour2-page', 'hour2', 'result2', 'mark2', 'end'].includes(at) ? 14000 : 5000); const f = path.join(out, `${at}.jpg`); await p2.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f); console.log(at, 'saved', await p2.evaluate(() => `${window.rescue.step} ${window.rescue.clock()}`)); await p2.close(); } }
  else if (args.tickfirst) { await page.goto(URL0); await page.evaluate(() => { try { localStorage.clear(); } catch (e) { /* nothing kept */ } }); const f = await straight(false, true); expect('board.waited is awarded to a first plan that leaves no person waiting', f.got.includes('board.waited')); }
  else { await page.goto(URL0); await page.evaluate(() => { try { localStorage.clear(); } catch (e) { /* nothing kept */ } });
    const first = await straight(false); expect('the three discoveries came in the order underside, waited, compare', first.got.filter((g) => g.startsWith('board.')).join() === 'board.underside,board.waited,board.compare', first.got.join());
    if (args.second) { const before = first.got.length; const s2 = await straight(true); console.log(`  discoveries after the second play: ${s2.got.length} (first play ${before}); each id once:`, new Set(s2.got).size === s2.got.length); } }
  console.log(log.join('\n'));
} catch (e) { console.log('FAILED', e.message); failed++; await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); shots.push(path.join(out, 'failed.jpg')); }
try {
  const cells = shots.filter((f) => fs.existsSync(f)).map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 4 * 490 + 50, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 14px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(4,480px);gap:10px;padding:10px}figure{margin:0}img{width:480px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg'), shots.length, 'pictures');
} finally { await b.close(); if (srv) srv.close(); }
console.log(failed ? `${failed} problems` : 'no problems'); process.exit(failed ? 1 : 0);
