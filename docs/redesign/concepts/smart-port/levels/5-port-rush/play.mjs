// Plays Port Rush along the sample path of BRIEF.md with the mouse, saves numbered pictures and a contact sheet, and checks the level's rules.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --out=run1            the whole play, 1280 by 720
//   NODE_PATH=... node <this folder>/play.mjs --out=run1-1366 --size=1366x768 --at=told1,board,question,between,kittiwake,medicine,wind,result,compare,end   single steps (?at=)
// Pictures go to pictures/<out>/ with sheet.jpg and report.json; a new run is given a new folder and nothing is deleted. It serves docs/redesign
// on port 8910 (or the next free port) and stops its own server at the end. --still=0 leaves out the 30-second checks of the pages.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/');
const arg = (k, d) => { const a = process.argv.find((v) => v.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d; };
const [W, H] = arg('size', '1280x720').split('x').map(Number), outName = arg('out', `run-${Date.now()}`), ats = arg('at', ''), SPEED = +arg('speed', '2'), STILL = arg('still', '30') === '30';
const out = path.join(here, 'pictures', outName); if (fs.existsSync(out)) { console.log('that folder exists already; give a new --out'); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
let PORT = +arg('port', '8910'); for (;;) { const ok = await new Promise((res) => { srv.once('error', () => res(false)); srv.listen(PORT, () => res(true)); }); if (ok) break; PORT++; if (PORT > 9984) throw new Error('no free port'); }
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const URL0 = `http://localhost:${PORT}/${folder}/index.html`;
const notes = [], problems = [], shots = []; let n = 0, errors = 0;
const note = (s) => { console.log(s); notes.push(s); }, bad = (s) => { console.log('PROBLEM', s); problems.push(s); };
async function open(ctx, q = '') { const p = await ctx.newPage(); p.on('pageerror', (e) => { errors++; bad(`page error: ${e.message}`); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; bad(`console: ${m.text()}`); } });
  await p.goto(`${URL0}?speed=${SPEED}${q}${ats ? '' : arg('q', '') ? '&' + arg('q', '') : ''}`); await p.waitForFunction(() => window.port && document.querySelector('#say'), null, { timeout: 900000 }); await p.waitForTimeout(2500); return p; }
async function shot(p, name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}${W === 1280 ? '' : '-' + W}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86, timeout: 900000 });   /* (round 4) a busy shared machine took over 30 seconds for one picture */ shots.push(f);
  const nx = await p.evaluate(() => [...document.querySelectorAll('.sp-next, .pr-next')].filter((e) => e.offsetParent !== null && getComputedStyle(e).display !== 'none').length); if (nx > 1) bad(`${name}: ${nx} things have the turning outline`);
  const ov = await p.evaluate(() => window.port.overlaps()); if (ov.out.length) bad(`${name}: ${ov.out.join('; ')}`);
  note(`${path.basename(f)}  ${Math.round(fs.statSync(f).size / 1024)} KB  outline on ${nx}  ${JSON.stringify(ov.rects)}`); }
const say = (p) => p.evaluate(() => document.querySelector('#say').innerText.trim());
const press = async (p, sel, i = 0) => { const el = p.locator(sel).nth(i); await el.waitFor({ state: 'visible', timeout: 900000 }); const bx = await el.boundingBox(); await p.mouse.click(bx.x + bx.width / 2, bx.y + bx.height / 2); await p.waitForTimeout(500); };
const button = (p, words) => press(p, `#tray button:has-text("${words}")`);
const xy = (p, what, ...a) => p.evaluate(([w, a]) => window.port.targets[w](...a), [what, a]);
const at = async (p, what, ...a) => { let c = null; for (let k = 0; k < 20 && !c; k++) { c = await xy(p, what, ...a); if (!c) await p.waitForTimeout(300); } if (!c) { bad(`no ${what} ${a.join(' ')} on the screen`); return false; } await p.mouse.click(c[0], c[1]); await p.waitForTimeout(450); return true; };
const elsewhere = async (p) => { const c = await xy(p, 'empty'); await p.mouse.click(c[0], c[1]); await p.waitForTimeout(400); };
const step = (p) => p.evaluate(() => window.port.step);
const words = (s) => s.split(/\s+/).filter(Boolean).length;
const still = async (p, k) => { if (!STILL) return; const look = () => p.evaluate(() => document.querySelector('#say').innerText + ' | ' + document.querySelector('#tray').innerText); const a = await look(); await p.waitForTimeout(30000); if ((await look()) !== a) bad(`page ${k} changed by itself in 30 seconds`); else note(`page ${k} stood still for 30 seconds`); };
const sizes = async (p, k) => note(`sizes at ${k}: ${JSON.stringify(await p.evaluate(() => window.port.sizes()))}`);
// runs the hours of a shift: answers each question that comes from the list, opens a canister when asked, takes pictures on the way
async function runShift(p, name, answers = {}, o = {}) { const T0 = Date.now(); let hour = 1, shotsTaken = new Set();
  const notesToOpen = [].concat(o.openNote || []);
  for (let guard = 0; guard < 4000; guard++) { const s = await p.evaluate(() => ({ step: window.port.step, q: window.port.state.q, min: window.port.state.min, hour: window.port.state.hour, paused: window.port.state.paused }));
    if (s.step === 'result') break;
    if (s.step === 'between') { await shot(p, `${name}-between${hour}`); hour++; await button(p, hour === 2 ? 'second hour' : 'third hour'); continue; }
    if (s.q) { await p.waitForTimeout(700); if (!shotsTaken.has(s.q)) { shotsTaken.add(s.q); await shot(p, `${name}-q-${s.q}`); } await at(p, 'answer', answers[s.q]); continue; }
    if (o.pause && s.hour === 1 && s.min > 20 && !o.paused) { o.paused = true; await button(p, 'Pause'); const m0 = await p.evaluate(() => window.port.state.min); await p.waitForTimeout(2500); await shot(p, `${name}-paused`); const m1 = await p.evaluate(() => window.port.state.min); if (Math.abs(m1 - m0) > 0.01) bad(`the clock ran while paused: ${m0} to ${m1}`); await button(p, 'Carry on'); continue; }
    for (const [k, m] of Object.entries(o.shotsAt || {})) if (s.min >= m && !shotsTaken.has(k)) { shotsTaken.add(k); await shot(p, `${name}-${k}`); }
    const N = notesToOpen.find((k) => s.min >= k.min && !shotsTaken.has(`note-${k.id}`));
    if (N) { shotsTaken.add(`note-${N.id}`); await at(p, 'cap', N.id); await p.waitForTimeout(1000); const m0 = await p.evaluate(() => window.port.state.min); await p.waitForTimeout(1500); const m1 = await p.evaluate(() => window.port.state.min); if (Math.abs(m1 - m0) > 0.01) bad('the clock ran while a card was open'); await shot(p, `${name}-card-${N.id}`); await elsewhere(p); if (await p.evaluate(() => window.port.state.ev)) bad('a click elsewhere did not close the card'); continue; }
    await p.waitForTimeout(150); }
  note(`${name}: the shift took ${Math.round((Date.now() - T0) / 100) / 10} s at speed ${SPEED}`);
  await p.waitForTimeout(2200 / SPEED + 800); const r = await p.evaluate(() => window.port.result());
  // the four white lines must carry the result's own figures
  const L = r.lines.join(' | '); if (!L.includes(r.medicine)) bad(`${name}: the lines do not carry the medicine time ${r.medicine}: ${L}`);
  if (!L.includes(`${r.moved} of 30`)) bad(`${name}: the lines do not carry ${r.moved} of 30 boxes: ${L}`);
  const wrongN = r.wrong.length; if (wrongN === 0 ? !/Nothing went wrong/.test(L) : !L.includes(wrongN === 1 ? '1 thing went wrong' : `${wrongN} things went wrong`)) bad(`${name}: the lines do not say ${wrongN} things went wrong: ${L}`);
  note(`${name}: moved ${r.moved}, asked ${r.asks}, wrong [${r.wrong}], medicine ${r.medicine}${r.onTime ? ' in time' : ' late'}. Florence: ${r.say} | ${L}${r.small.length ? ' | small: ' + r.small.join(' / ') : ''}`);
  await shot(p, `${name}-result`); return r; }

if (ats) { // single steps
  for (const a of ats.split(',')) { let done = false; for (let k = 1; k <= 3 && !done; k++) { const ctx = await b.newContext({ deviceScaleFactor: +arg('dpr', '1'), viewport: { width: W, height: H } }); ctx.setDefaultTimeout(900000); try { const p = await open(ctx, `&at=${a}${arg('q', '')}`);
    await p.waitForTimeout(['result', 'compare', 'end'].includes(a) ? 9000 : ['ready'].includes(a) ? 3000 : 4500);
    if (arg('eval', '')) note(`${a} eval: ${JSON.stringify(await p.evaluate(arg('eval', '')))}`);
    await shot(p, a); await sizes(p, a); done = true; } catch (e) { console.log(a, 'attempt', k, 'failed', e.message.split('\n')[0]); } await ctx.close(); } }
} else {
  const ctx = await b.newContext({ deviceScaleFactor: +arg('dpr', '1'), viewport: { width: W, height: H } }); ctx.setDefaultTimeout(900000); const p = await open(ctx);
  // the pages: read 1; on 2 "Show me", then open the card of switch 4, "Next"; on 3 "Back" and "Next", set switch 1 to "Agents decide", "Next"
  const s1 = await say(p); note(`page 1 says ${words(s1)} words`); await shot(p, 'told1'); await sizes(p, 'told1'); await still(p, 1);
  await press(p, '[data-instruct="next"]'); await shot(p, 'told2'); await still(p, 2);
  await press(p, '[data-instruct="showme"]'); await p.waitForTimeout(1500); await shot(p, 'showme'); await p.waitForTimeout(4000); await p.waitForFunction(() => !document.querySelector('.ins-ghost'), null, { timeout: 900000 }).catch(() => bad('the drawn pointer of "Show me" did not go')); // its timers stretch on a slow machine
  if (await p.evaluate(() => window.port.state.cardKind)) bad('the card of Show me is still open'); if (await p.evaluate(() => window.port.state.cardSeen)) bad('Show me counted as a card the child opened');
  await at(p, 'pic', 4); await p.waitForTimeout(700); await shot(p, 'card4');
  await press(p, '[data-instruct="next"]'); note(`page 3 says ${words(await say(p))} words`); await press(p, '[data-instruct="back"]'); await press(p, '[data-instruct="next"]');
  await shot(p, 'told3'); await still(p, 3);
  await at(p, 'end', 1, 'agents'); await p.waitForTimeout(500); await shot(p, 'set1');
  await press(p, '[data-instruct="last"], [data-instruct="next"]'); await p.waitForFunction(() => window.port.step === 'board', null, { timeout: 900000 }); await p.waitForTimeout(600);
  if (await p.locator('.pr-next:visible, .sp-next:visible').count()) bad('something has the turning outline while the switches are being set');
  await at(p, 'pic', 6); await p.waitForTimeout(600); await shot(p, 'card6'); await elsewhere(p); if (await p.evaluate(() => window.port.state.cardKind)) bad('a click elsewhere did not close the card of switch 6');
  for (let k = 2; k <= 6; k++) await at(p, 'end', k, 'agents');
  await shot(p, 'set');
  await button(p, 'Start the first hour'); await p.waitForTimeout(800); await shot(p, 'held'); note(`held: ${await say(p)}`); await button(p, 'Next');
  const r1 = await runShift(p, 'shift1', {}, { pause: true, openNote: [{ min: 30, id: 'e1' }, { min: 141, id: 'e7' }], shotsAt: { early: 12, hour1end: 50, kittiwake: 62, hour3: 128, wind: 145 } });
  if (r1.moved !== 25 || r1.asks !== 0 || r1.medicine !== '20:10' || r1.wrong.join() !== 'dinners,wind') bad(`the first shift should be 25, 0, dinners and wind, 20:10: ${JSON.stringify(r1)}`);
  // the second shift: switches 3 to 6 on "Ask me first"
  await button(p, 'Run the shift again'); await p.waitForFunction(() => window.port.step === 'board', null, { timeout: 900000 }); await p.waitForTimeout(500);
  for (let k = 3; k <= 6; k++) await at(p, 'end', k, 'ask'); await shot(p, 'set2');
  await button(p, 'Start the first hour'); await p.waitForTimeout(700); if (await p.evaluate(() => window.port.step) === 'ready') bad('the held sentence showed a second time in one play');
  const r2 = await runShift(p, 'shift2', { e2: 'open', e4: 'one', e5: 'first', e7: 'stop' }, { shotsAt: { medicine: 92, hospital: 96 } });
  if (r2.moved !== 24 || r2.asks !== 4 || r2.medicine !== '19:05' || r2.wrong.length) bad(`the second shift should be 24, 4, nothing wrong, 19:05: ${JSON.stringify(r2)}`);
  if (!r2.small.length) bad('the first shift is not in small above the second'); if (!/What changed\?/.test(r2.say)) bad('Florence did not ask "What changed?"');
  if (await p.locator('.pr-try').count()) { await press(p, '.pr-try', 0); await p.waitForTimeout(900); await shot(p, 'try1-again'); await press(p, '.pr-try', 0); await p.waitForTimeout(900); }
  await at(p, 'shot', 1); await p.waitForTimeout(900); await shot(p, 'shot2-large'); await elsewhere(p);
  await button(p, 'Keep this shift'); await p.waitForFunction(() => window.port.step === 'end', null, { timeout: 900000 }); await p.waitForTimeout(1500); await shot(p, 'end');
  const st = await p.evaluate(() => ({ got: window.discovery && window.discovery.got ? window.discovery.got() : null, rec: window.port.record(), counts: window.port.counts, say: document.querySelector('#say').innerText }));
  note(`end says: ${st.say}`); note(`discoveries: ${JSON.stringify(st.got)}`); for (const id of ['rush.inspect', 'rush.compare', 'rush.coordinate']) if (!JSON.stringify(st.got || {}).includes(id)) bad(`the sample path did not earn ${id}`); note(`record: ${JSON.stringify(st.rec).slice(0, 600)}`); note(`counts: ${JSON.stringify(st.counts)}`);
  if (!st.rec || st.rec.last.moved !== 24 || st.rec.first.moved !== 25 || st.rec.tries !== 2) bad(`the record is not as played: ${JSON.stringify(st.rec)}`);
  // the second play: the pages can be skipped, the held sentence shows once again in that play, and no discovery comes twice
  const p2 = await open(ctx); const sk = await p2.locator('[data-instruct="skip"]').count(); if (!sk) bad('no skip on the second play'); else { await press(p2, '[data-instruct="skip"]'); note('the second play offers the skip'); }
  await p2.waitForTimeout(800); for (let k = 1; k <= 6; k++) await at(p2, 'end', k, 'agents'); await button(p2, 'Start the first hour'); await p2.waitForTimeout(700);
  if (await step(p2) !== 'ready') bad('the held sentence did not show in the second play'); await shot(p2, 'second-play-held'); await button(p2, 'Next');
  await p2.waitForTimeout(4000); await at(p2, 'cap', 'e1'); await p2.waitForTimeout(800);
  const twice = await p2.evaluate(() => !!document.querySelector('.disc-toast, .discovery-toast, [data-discovery-new]')); if (twice) bad('a discovery seemed to come a second time'); await shot(p2, 'second-play');
  await ctx.close();
}
const files = shots.filter((f) => fs.existsSync(f));
const sheet = await b.newPage({ viewport: { width: 1600, height: 400 } });
await sheet.setContent(`<body style="margin:0;background:#1f2a44;font:600 14px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;padding:5px">${files.map((f) => `<figure style="margin:0"><img style="width:100%;display:block" src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption style="padding:2px">${path.basename(f)}</figcaption></figure>`).join('')}</div></body>`);
await sheet.waitForTimeout(600); await sheet.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true });
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify({ notes, problems, errors }, null, 1));
console.log(`sheet: ${path.join(out, 'sheet.jpg')}`); console.log(`${problems.length} problems, ${errors} page errors`);
await b.close(); srv.close(); process.exit(problems.length ? 1 : 0);
