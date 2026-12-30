// Plays Override Room by its sample path (BRIEF.md, "The sample path for play.mjs") and saves a numbered picture of every step into a new folder
// pictures/<run>/, with a contact sheet. The handle of the lever is dragged and things are clicked with the mouse at the places the level
// publishes on window.rescue.targets; the band's buttons are pressed by their instruction marks or their words. Run it by its full path:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=r1
//   options: --size=1366x768   --second (play again; the second time skips the instructions)   --at=<step>[,<step>...] (single pictures)
// Besides the rules' checks it leaves the first instruction page alone for 30 seconds and checks that its words did not change, drags the handle
// to a notch and away again without pressing "Give Tally this answer" and checks that no answer was given, checks that "Show me" gives no
// answer, takes a picture of the discovery slip at each of the three awards and checks that it covers nothing pressable, and checks that no two
// things on the table lie over each other. It serves docs/redesign on port 8911, or --port=, (or uses the server that is already there) and prints the
// counts, the discoveries and the record.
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
async function shot(name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 84, timeout: 240000 }); shots.push(f); await check(name); log.push(`${((Date.now() - T0) / 1000).toFixed(1)}s ${name}`); }
async function check(name) { const r = await page.evaluate(() => { const vis = (e) => { const q = e.getBoundingClientRect(); return q.width > 2 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[hidden]') && getComputedStyle(e).display !== 'none'; };
    const nx = [...document.querySelectorAll('.pc-next')].filter(vis);
    const text = document.body.innerText; const bad = ['points', 'score', 'trial', 'placeholder', 'lens', 'solution', 'smoke'].filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text));
    const slipE = document.querySelector('.disc-slip'); let covers = [];
    if (slipE && vis(slipE)) { const s = slipE.getBoundingClientRect(); const hit = (e) => { const q = e.getBoundingClientRect(); return q.width > 2 && q.left < s.right && q.right > s.left && q.top < s.bottom && q.bottom > s.top; };
      covers = [...document.querySelectorAll('button, .rc-openable')].filter((e) => vis(e) && !e.closest('.disc-slip, .disc-glass, .band') && hit(e)).map((e) => e.getAttribute('aria-label') || e.className || e.tagName); }
    // no two parts of the table lie over each other (the large round window lies over the slip and the links on purpose, for six seconds)
    const parts = ['.ov-slip', '.ov-link', '.ov-src', '.ov-big', '.ov-tok', '.ov-q', '.ov-plate', '.ov-grip', '.ov-give', '.ov-anyway', '.ov-round.small', '.ov-stamp', '.ov-fact', '.ov-earlier', '.ov-bubble', '.ov-sumcol', '.ov-mark', '.ov-sumline'];
    const boxes = parts.flatMap((sel) => [...document.querySelectorAll(sel)].filter(vis).map((e) => ({ sel, e, r: e.getBoundingClientRect() })));
    const ov = (a, c) => a.r.left < c.r.right - 3 && a.r.right > c.r.left + 3 && a.r.top < c.r.bottom - 3 && a.r.bottom > c.r.top + 3; const clash = [];
    for (let i = 0; i < boxes.length; i++) for (let k = i + 1; k < boxes.length; k++) { const a = boxes[i], c = boxes[k]; if (a.e.contains(c.e) || c.e.contains(a.e)) continue; if (ov(a, c)) clash.push(`${a.sel}${a.e.dataset.i || ''} over ${c.sel}${c.e.dataset.i || ''}`); }
    // a mark never stands alone: "Using the evidence" is beside it (game/PROUD-PLAN.md, "Small faults", item 1)
    const alone = [...document.querySelectorAll('.ov-earlier .mark, .ov-sum .mark')].filter(vis).filter((e) => !e.previousElementSibling || e.previousElementSibling.textContent.trim() !== 'Using the evidence').length;
    const say = document.getElementById('say').innerText.trim(), bub = window.rescue.bubble();
    return { next: nx.map((e) => e.getAttribute('aria-label') || e.textContent.trim().slice(0, 30) || e.className), bad, covers, clash: [...new Set(clash)], alone, say: say || (bub ? `(bubble) ${bub}` : ''), step: window.rescue.step, clock: window.rescue.clock() }; });
  if (r.next.length > 1) { console.log(`  [${name}] MORE THAN ONE next press:`, r.next); failed++; }
  if (r.bad.length) { console.log(`  [${name}] forbidden words:`, r.bad); failed++; }
  if (r.covers.length) { console.log(`  [${name}] the slip covers`, r.covers); failed++; }
  if (r.clash.length) { console.log(`  [${name}] overlaps:`, r.clash); failed++; }
  if (r.alone) { console.log(`  [${name}] ${r.alone} marks without their label`); failed++; }
  if (!r.say) console.log(`  [${name}] nobody is speaking`);
  console.log(`  ${name}: step=${r.step} clock=${r.clock} next=${JSON.stringify(r.next)} say="${r.say.slice(0, 110)}"`); }
const target = async (k, tries = 80) => { for (let i = 0; i < tries; i++) { const p = await page.evaluate((key) => window.rescue && window.rescue.targets[key], k); if (p) return p; await sleep(100); } throw new Error(`no target ${k}`); };
async function clickAt(k, wait = 450) { const [x, y] = await target(k); await page.mouse.move(x, y, { steps: 4 }); await sleep(60); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
// drags the handle of the lever from its grip to a notch ('go', 'look' or 'change'), with the button held down all the way
async function lever(to, { wait = 700, midShot = null } = {}) { const [x0, y0] = await target('grip'), [x1, y1] = await target(`notch:${to}`);
  await page.mouse.move(x0, y0, { steps: 4 }); await sleep(80); await page.mouse.down(); await sleep(80);
  await page.mouse.move((x0 + x1) / 2, (y0 + y1) / 2 - 10, { steps: 8 }); await sleep(100); if (midShot) await shot(midShot);
  await page.mouse.move(x1, y1, { steps: 8 }); await sleep(100); await page.mouse.up(); await sleep(wait); }
async function band(sel, wait = 450) { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 180000 }); await l.click({ force: true }); await sleep(wait); }
const bandText = (t, wait) => band(`.band button:has-text("${t}")`, wait);
const step = () => page.evaluate(() => window.rescue.step);
async function waitStep(s, ms = 40000) { const t = Date.now(); while (Date.now() - t < Math.max(ms, 180000)) /* a busy machine is slow */  { if ((await step()) === s) return; await sleep(200); } console.log(`  waited for step ${s}, it is ${await step()}`); failed++; }
const R = (fn) => page.evaluate(fn);
const info = () => page.evaluate(() => ({ step: window.rescue.step, counts: window.rescue.counts, record: window.rescue.record(), got: window.discovery ? window.discovery.got() : [], last: window.rescue.last() }));
const got = () => page.evaluate(() => (window.discovery ? window.discovery.got() : []));
async function slipShot(id) { for (let i = 0; i < 900; i++) { if ((await got()).includes(id)) break; await sleep(100); } if (!(await got()).includes(id)) { console.log(`  discovery ${id} was NOT awarded`); failed++; } await sleep(700); await shot(`slip-${id.split('.')[1]}`); }
async function waitHold() { for (let i = 0; i < 900 && !(await page.locator('[data-instruct="hold"]').count()); i++) await sleep(200); }
const hold = async (wait = 700) => { await waitHold(); await band('[data-instruct="hold"]', wait); };
const expect = (what, ok, detail = '') => { if (!ok) { console.log(`  NOT AS EXPECTED: ${what} ${detail}`); failed++; } else console.log(`  ok: ${what}`); };
const last = () => R(() => window.rescue.last());
// gives the answer: the handle to its notch, then "Give Tally this answer"
async function answer(to) { await lever(to); await clickAt('give', 700); }
// the result: the window, the held sentence, the mark
async function resultTo(name, wait = true) { await sleep(/[23]$/.test(name) ? 1200 : 2500); await shot(`${name}-window`); await waitHold(); await sleep(300); await shot(`${name}-result`);
  const f = await R(() => ({ fact: window.rescue.fact(), say: document.getElementById('say').innerText.trim(), clock: window.rescue.clock() }));
  const t = (f.fact.match(/\d{1,2}:\d\d/) || [''])[0]; expect(`the fact card's time ${t} is the wall clock's ${f.clock}`, t === f.clock, f.fact);
  await band('[data-instruct="hold"]', 900); if (wait) await waitStep('mark'); await shot(`${name}-mark`); }

async function straight(second = false) {
  await page.goto(URL0); await sleep(1400); await shot('links-1');
  if (second) { const skip = await page.locator('[data-instruct="skip"]').count(); console.log(`  second play: "Skip the instructions" ${skip ? 'is offered' : 'is NOT offered'}`); if (!skip) failed++; await band('[data-instruct="skip"]', 800);
    await clickAt('grip', 600); await clickAt('note', 900); await hold(800);
    const skip2 = await page.locator('[data-instruct="skip"]').count(); console.log(`  second play, the lever's pages: "Skip the instructions" ${skip2 ? 'is offered' : 'is NOT offered'}`); if (!skip2) failed++; await band('[data-instruct="skip"]', 800);
    await answer('change'); await clickAt('link:1', 900); await hold(800); await resultTo('second'); const f = await info(); console.log('  second play: step', f.step, 'counts', JSON.stringify(f.counts)); return f; }
  // the 30-second check on the first page: the words do not change while nobody touches the mouse
  const w0 = await R(() => `${document.getElementById('say').innerText}|${document.querySelector('.tray') ? document.querySelector('.tray').innerText : ''}`);
  await sleep(30000); const w1 = await R(() => `${document.getElementById('say').innerText}|${document.querySelector('.tray') ? document.querySelector('.tray').innerText : ''}`);
  expect('the first page waited 30 seconds unchanged', w0 === w1);
  await band('[data-instruct="next"]', 600); await shot('links-2'); await band('[data-instruct="last"], [data-instruct="next"]', 700);
  await waitStep('decide', 8000); await shot('bridge');
  // a click on the table that does nothing
  await clickAt('table', 500); await shot('w9');
  // decision 1: open no link, click the lever so that the note arrives, read the note
  await clickAt('grip', 800); await shot('bridge-note');
  await clickAt('note', 900); await shot('ife-note'); await band('[data-instruct="hold"]', 900);
  await sleep(600); await shot('lever-1'); await band('[data-instruct="next"]', 800); await shot('lever-2');
  await band('[data-instruct="showme"]', 600); await sleep(8000); for (let i = 0; i < 300 && await R(() => window.rescue.state.demo); i++) await sleep(200); /* the demonstration runs by the picture's own time: wait for it to end */ const sm = await R(() => ({ notch: window.rescue.lever(), last: window.rescue.last(), moved: window.rescue.state.childMoved }));
  expect('"Show me" gave no answer and left the handle in the middle', sm.notch === 0 && !sm.last && !sm.moved, JSON.stringify(sm)); await shot('shown');
  // the handle to a notch and away again, without "Give Tally this answer": no answer is given
  await lever('change'); await shot('moved'); await lever('look', { wait: 800 });
  const nz = await R(() => ({ notch: window.rescue.lever(), last: window.rescue.last(), step: window.rescue.step }));
  expect('moving the handle to a notch and back gave no answer', nz.notch === 0 && !nz.last, JSON.stringify(nz));
  await band('[data-instruct="last"], [data-instruct="next"]', 700); await waitStep('decide');
  await lever('go'); await shot('bridge-lever'); await clickAt('give', 700);
  await resultTo('bridge'); let L = await last(); expect('"Go ahead" at the bridge: 15:30, a cross', L.time === '15:30' && L.mark === 'cross', JSON.stringify(L));
  // decide it again: open link 2, read Mrs Pell's note, ask for Scout over Bridge Road, "Change it", name link 1 (it holds), name link 2
  await bandText('Decide this one again', 900); await shot('again'); await band('[data-instruct="hold"]', 900); await waitStep('decide');
  await clickAt('link:1', 400); await slipShot('override.link'); await shot('bridge-source'); await clickAt('link:1', 500);
  await clickAt('note', 900); await shot('bridge-bignote'); await clickAt('note', 500);
  await clickAt('grip', 800); await shot('bridge-questions'); await clickAt('q:0', 600); await slipShot('override.question'); await shot('bridge-answer'); await hold(900);
  await answer('change'); await shot('bridge-name'); await clickAt('link:0', 800); await shot('bridge-holds');
  await clickAt('link:1', 300); await waitHold(); await shot('ife-change'); await band('[data-instruct="hold"]', 800);
  await resultTo('bridge2'); L = await last(); expect('"Change it" after a question at the bridge: 15:00, a tick, link 2 named', L.time === '15:00' && L.mark === 'tick' && L.named === 2, JSON.stringify(L));
  // decision 2: open link 2, ask Mr Finch when he saw the tree, "Go ahead"
  await bandText('Next decision', 1200); await waitStep('decide'); await shot('lane');
  await clickAt('link:1', 700); await shot('lane-source'); await clickAt('link:1', 600); await shot('lane-note'); await clickAt('note', 800); await clickAt('note', 400);
  await clickAt('grip', 700); await shot('lane-questions'); await clickAt('q:0', 1500); await shot('lane-answer');
  await answer('go'); await resultTo('lane'); L = await last(); expect('"Go ahead" after a question on Mill Lane: 15:05, a tick', L.time === '15:05' && L.mark === 'tick', JSON.stringify(L));
  // decision 3: open link 1, ask the power company, "Change it", name link 1
  await bandText('Next decision', 1200); await waitStep('decide'); await shot('brook');
  await clickAt('link:0', 700); await shot('brook-source'); await clickAt('link:0', 600); await clickAt('note', 800); await shot('brook-note'); await clickAt('note', 400);
  await clickAt('grip', 700); await clickAt('q:0', 1500); await shot('brook-answer');
  await answer('change'); await shot('brook-name'); await clickAt('link:0', 300); await slipShot('override.reason'); await waitHold(); await band('[data-instruct="hold"]', 800);
  await resultTo('brook'); L = await last(); expect('"Change it" after a question at Brook House: 15:50, a tick', L.time === '15:50' && L.mark === 'tick', JSON.stringify(L));
  await bandText('Finish', 1200); await waitHold(); await shot('summary-1'); await band('[data-instruct="hold"]', 900); await waitHold(); await shot('summary-2'); await band('[data-instruct="hold"]', 900); await shot('summary');
  // reopen decision 2 from the three slips: "Change it", name two links, "Change it anyway"; then decide it again and "Go ahead"
  await clickAt('sumslip:1', 900); await hold(900); await waitStep('decide'); await shot('lane-again');
  await answer('change'); await clickAt('link:0', 700); await clickAt('link:2', 700); await shot('lane-sound');
  await clickAt('anyway', 700); await waitHold(); await shot('ife-lane'); await band('[data-instruct="hold"]', 800);
  await resultTo('lane2'); L = await last(); expect('"Change it anyway" on Mill Lane: 15:25, a cross', L.time === '15:25' && L.mark === 'cross', JSON.stringify(L));
  await bandText('Decide this one again', 900); await hold(900); await waitStep('decide'); await answer('go'); await resultTo('lane3');
  await bandText('Finish', 1200); await hold(900); await hold(900); await shot('summary-again');
  await bandText('Finish', 1400); await waitHold(); await sleep(1500); await shot('end-1'); await band('[data-instruct="hold"]', 900); await shot('end-2');
  const f = await info(); console.log('  step', f.step, 'counts', JSON.stringify(f.counts)); console.log('  discoveries', f.got.join(', ')); console.log('  record', JSON.stringify(f.record)); console.log('  last', JSON.stringify(f.last)); return f;
}

const LONG = ['bridge-result', 'bridge-mark', 'lane-result', 'lane-mark', 'brook-result', 'brook-mark', 'summary', 'end', 'lane-sound', 'brook', 'lane'];
try {
  if (args.at) { for (const at of String(args.at).split(',')) { const p2 = await ctx.newPage(); p2.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', at, e.stack); });
    await p2.goto(`${URL0}?at=${at}`); await p2.waitForTimeout(LONG.includes(at) ? 9000 : 5000); const f = path.join(out, `${at}.jpg`); await p2.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f); console.log(at, 'saved', await p2.evaluate(() => `${window.rescue.step} ${window.rescue.clock()}`)); await p2.close(); } }
  else { await page.goto(URL0); await page.evaluate(() => { try { localStorage.clear(); } catch (e) { /* nothing kept */ } });
    const first = await straight(false); expect('the three discoveries came in the order link, question, reason', first.got.filter((g) => g.startsWith('override.')).join() === 'override.link,override.question,override.reason', first.got.join());
    if (args.second) { const before = first.got.length; const s2 = await straight(true); console.log(`  discoveries after the second play: ${s2.got.length} (first play ${before}); each id once:`, new Set(s2.got).size === s2.got.length); } }
  console.log(log.join('\n'));
} catch (e) { console.log('FAILED', e.message); failed++; await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); shots.push(path.join(out, 'failed.jpg')); }
try {
  const cells = shots.filter((f) => fs.existsSync(f)).map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 4 * 490 + 50, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 14px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(4,480px);gap:10px;padding:10px}figure{margin:0}img{width:480px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg'), shots.length, 'pictures');
} finally { await b.close(); if (srv) srv.close(); }
console.log(failed ? `${failed} problems` : 'no problems'); process.exit(failed ? 1 : 0);
