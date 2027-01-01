// Plays The Rescue Plan from start to end with a real mouse (moves, presses, drags and clicks at the places the page reports), inside a frame,
// as the joined game will hold it. It takes a picture at each step into pictures/play-<mode>[-WxH]/ and prints the record, the counts, the choices,
// the frame messages and any errors.
//   node play.mjs                      careful: the pinned plan, the barrier below the pool, every raft dragged, the field guide, agree, keep
//   node play.mjs --mode=again         try again: the pipe first, the case board, another plan, the brook barrier, see again below, keep
//   node play.mjs --mode=careless      careless: clicks on nothing, drops rafts in the water, clicks a raft then the heap, lets the crew finish
//   --out=<name> writes to pictures/<name>/ and clears nothing
//   add --size=1024x768 (or 1366x768, 1920x1080) for another window size
import fs from 'fs'; import path from 'path'; import { serve, launch, BASE, args, outDir } from './serve.mjs';
const A = args(), MODE = A.mode || 'careful', [W, H] = (A.size || '1280x720').split('x').map(Number);
const out = A.out ? outDir(A.out) : outDir(`play-${MODE}${W === 1280 && H === 720 ? '' : `-${W}x${H}`}`, true);
const srv = await serve(), browser = await launch(), t0 = Date.now();
const log = (...a) => console.log(`[${((Date.now() - t0) / 1000).toFixed(1)}s]`, ...a);
let n = 0, fr = null, page = null; const errors = [];
const snap = async (name) => { n++; await page.screenshot({ path: path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`), type: 'jpeg', quality: 82 }); };
const wild = (fn, arg) => fr.evaluate(fn, arg);
const step = () => wild(() => window.wild.step);
async function until(test, what, sec = 120) { const end = Date.now() + sec * 1000; while (Date.now() < end) { if (await test()) return; await page.waitForTimeout(150); } throw new Error(`waited too long for ${what} (step ${await step()})`); }
const atStep = (s, sec) => until(async () => (Array.isArray(s) ? s : [s]).includes(await step()), `step ${s}`, sec);
const T = () => wild(() => { const t = window.wild.targets(); return { ...t, heap: t.heap || window.wild.bank() }; });   // the heap is no longer a thing to press; a raft is pulled to the bank in front of it
async function glideTo(x, y, steps = 14) { await page.mouse.move(x, y, { steps }); await page.waitForTimeout(120); }
async function clickAt(x, y) { await glideTo(x, y); await page.mouse.down(); await page.waitForTimeout(70); await page.mouse.up(); await page.waitForTimeout(200); }
async function button(text, sec = 60) { let b = null; await until(async () => { b = (await T()).buttons.find((x) => x.text.startsWith(text) && x.at); return !!b; }, `the button "${text}"`, sec); log('click', JSON.stringify(text)); await clickAt(b.at[0], b.at[1]); }
async function planCard(id) { let c = null; await until(async () => { c = (await T()).plans.find((p) => p.plan === id && p.at); return !!c; }, `the plan card ${id}`); log('plan', id); await clickAt(c.at[0], c.at[1]); }
async function barTo(id) { let b = null; await until(async () => { b = (await T()).bars[id]; return !!(b && b.mid); }, `the bar ${id}`); await page.waitForTimeout(400); b = (await T()).bars[id]; log('barrier', id, JSON.stringify(b.mid)); await clickAt(b.mid[0], b.mid[1]); }
async function close() { let c = null; await until(async () => { c = (await T()).close; return !!c; }, 'the close button', 20); await clickAt(c[0], c[1]); }
async function dragRaft(i, toHeap = true) { const t = await T(), r = t.rafts.find((x) => x.i === i); if (!r || !r.at || r.done) return false;
  await glideTo(r.at[0], r.at[1]); await page.mouse.down(); await page.waitForTimeout(80);
  const to = toHeap ? t.heap : [r.at[0] - 120, r.at[1] + 40]; await page.mouse.move(to[0], to[1], { steps: 24 }); await page.waitForTimeout(150); await page.mouse.up();
  log(toHeap ? 'dragged raft' : 'dropped raft in the water', i); await page.waitForTimeout(toHeap ? 1300 : 700); await until(async () => !(await wild(() => window.wild.pulling)), 'the raft to land'); return true; }
async function rakeAll(careless) { await atStep('rake'); await page.waitForTimeout(1800); await snap('rake-start');
  if (careless) { const t = await T(); await clickAt(t.heap[0], t.heap[1]); log('clicked the heap with nothing chosen'); await dragRaft(0, false); await snap('raft-dropped-in-water');
    const r = (await T()).rafts.find((x) => x.i === 1); await clickAt(r.at[0], r.at[1]); const h = (await T()).heap; await clickAt(h[0], h[1]); log('clicked raft 1, then the heap'); await page.waitForTimeout(1300); }
  for (let k = 0; k < 12; k++) { const t = await T(), left = t.rafts.filter((r) => !r.done && r.at); if (!left.length) break;
    if (careless && t.rafts.filter((r) => r.done).length >= 3) { await snap('three-rafts'); await button('Let the crew finish'); await page.waitForTimeout(4500); break; }
    await dragRaft(left[0].i); if (k === 2) await snap('three-rafts'); }
  await until(async () => (await T()).rafts.every((r) => r.done), 'all rafts on the heap', 120); await page.waitForTimeout(800); await snap('rafts-done'); }
async function threeWeeks(name) { await button('See the river in three weeks'); await page.waitForTimeout(3000); await snap(`${name}-weeks`); }
async function goodPath(barId, { guide = true, careless = false } = {}) {
  await atStep('barrier'); await page.waitForTimeout(800); await snap('barrier-choice'); await barTo(barId); await page.waitForTimeout(700); await snap('barrier-drawn');
  await rakeAll(careless); await threeWeeks('good'); await atStep('spotter'); await page.waitForTimeout(1500); await snap('spotter');
  if (guide) { await button('Open the field guide'); await page.waitForTimeout(600); await snap('field-guide'); await close(); }
  await button('I agree with Spotter'); await atStep('result'); await page.waitForTimeout(1200); await snap('good-result'); }
try {
  page = await browser.newPage({ viewport: { width: W, height: H } }); page.setDefaultTimeout(120000);
  // the record is cleared from an empty page of the same address (opening the level itself here would leave its timers running behind the frame)
  await page.goto(`${BASE}no-page-here`); await page.evaluate(() => { try { localStorage.removeItem('wildlife.v1'); } catch (e) { /* none */ } });
  await page.setContent(`<!doctype html><style>html,body{margin:0;height:100%;overflow:hidden;background:#000}iframe{border:0;width:100%;height:100%;display:block}</style><iframe src="${BASE}index.html?fx=on&ready&next=Next%20game"></iframe><script>window.__msgs=[];addEventListener('message',(e)=>window.__msgs.push(e.data));</script>`);
  fr = page.frames().find((f) => f !== page.mainFrame()); page.on('pageerror', (e) => errors.push(`${(e.stack || e.message).split('\n').slice(0, 3).join(' | ')} (at ${((Date.now() - t0) / 1000).toFixed(1)}s)`)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
  await until(() => wild(() => !!(window.wild && window.wild.ready)), 'the level to be ready', 120); await page.waitForTimeout(1200); await snap('plans'); log('ready');
  if (MODE === 'again') {
    await planCard('pipe'); await page.waitForTimeout(1500); await snap('pipe-job'); await threeWeeks('pipe'); await atStep('result'); await page.waitForTimeout(2500); await snap('pipe-result');
    await button('Look at the case board'); await page.waitForTimeout(600); await snap('case-board'); await close();
    await button('Try another plan'); await atStep('plans'); await page.waitForTimeout(1200); await snap('plans-again');
    await planCard('weed'); await goodPath('brook', { guide: false });
    await button('Move the barrier and see again'); await atStep('again'); await page.waitForTimeout(800); await snap('see-again'); await barTo('below');
    await atStep('weeks'); await page.waitForTimeout(1500); await snap('again-weeks'); await atStep('spotter'); await page.waitForTimeout(1200); await button('I agree with Spotter'); await atStep('result'); await page.waitForTimeout(1200); await snap('again-result');
    const tr = (await T()).tries; if (tr[0]) { await clickAt(tr[0][0], tr[0][1]); await page.waitForTimeout(600); await snap('earlier-try'); await close(); }
  } else if (MODE === 'careless') {
    const t = await T(); await clickAt(Math.round(W * 0.5), Math.round(H * 0.3)); await clickAt(Math.round(W * 0.85), Math.round(H * 0.15)); log('clicked the sky and the trees');
    await planCard('mink'); await page.waitForTimeout(1500); await snap('mink-job'); await threeWeeks('mink'); await atStep('result'); await page.waitForTimeout(2500); await snap('mink-result');
    await button('Try another plan'); await atStep('plans'); void t; await planCard('weed'); await goodPath('above', { guide: false, careless: true });
  } else { await planCard('weed'); await goodPath('below'); }
  await button('Keep this'); await atStep('end'); await page.waitForTimeout(2200); await snap('end');
  await button('Next game'); await page.waitForTimeout(500);
  const rec = await wild(() => window.wild.record()), info = await wild(() => ({ counts: window.wild.counts, decisions: window.wild.decisions, tries: window.wild.tries() })), msgs = await page.evaluate(() => window.__msgs);
  log('RECORD rescue =', JSON.stringify((JSON.parse(rec || '{}')).rescue)); log('COUNTS', JSON.stringify(info.counts)); log('DECISIONS', JSON.stringify(info.decisions)); log('TRIES', JSON.stringify(info.tries)); log('MESSAGES', JSON.stringify(msgs));
  log(`DONE ${MODE} at ${W}x${H} in ${((Date.now() - t0) / 1000).toFixed(0)} seconds, ${n} pictures in ${out}`);
} catch (e) { log('FAILED', e.message); if (page) await snap('failed').catch(() => {}); }
finally { log(errors.length ? `ERRORS ${errors.length}, the first: ${errors[0]} ; the last: ${errors[errors.length - 1]} ; different kinds: ${new Set(errors.map((x) => x.replace(/\(at .*\)$/, ''))).size}` : 'no errors'); await browser.close(); srv.close(); }
void fs;
