// Plays Crane Scheduler along the sample path of BRIEF.md with the mouse, saves numbered pictures and a contact sheet, and checks the level's rules.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --out=run1            the whole play, 1280 by 720
//   NODE_PATH=... node <this folder>/play.mjs --out=run1-1366 --size=1366x768 --at=lists,muddle,plan1,plan10,card,clock,lowwater,result,board   single steps (?at=)
//   --port=9980 begins to look for a free port there
// Pictures go to pictures/<out>/ with sheet.jpg and report.json; a new run is given a new folder and nothing is deleted. It serves docs/redesign
// on port 8910 (or the next free port) and stops its own server at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/');
const arg = (k, d) => { const a = process.argv.find((v) => v.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d; };
const [W, H] = arg('size', '1280x720').split('x').map(Number), outName = arg('out', `run-${Date.now()}`), ats = arg('at', ''), SPEED = +arg('speed', '2');
const out = path.join(here, 'pictures', outName); if (fs.existsSync(out)) { console.log('that folder exists already; give a new --out'); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
let PORT = +arg('port', '8910'); for (;;) { const ok = await new Promise((res) => { srv.once('error', () => res(false)); srv.listen(PORT, () => res(true)); }); if (ok) break; PORT++; if (PORT > 9984) throw new Error('no free port'); }
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const URL0 = `http://localhost:${PORT}/${folder}/index.html`;
const notes = [], problems = [], shots = []; let n = 0, errors = 0;
const note = (s) => { console.log(s); notes.push(s); }, bad = (s) => { console.log('PROBLEM', s); problems.push(s); };
async function open(ctx, q = '') { const p = await ctx.newPage(); p.on('pageerror', (e) => { errors++; bad(`page error: ${e.message}`); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; bad(`console: ${m.text()}`); } });
  await p.goto(`${URL0}?speed=${SPEED}${q}${arg('q', '') ? '&' + arg('q', '') : ''}`); await p.waitForFunction(() => window.port && document.querySelector('#say'), null, { timeout: 900000 }); await p.waitForTimeout(2500); return p; }
async function shot(p, name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}${W === 1280 ? '' : '-' + W}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86 }); shots.push(f);
  const nx = await p.evaluate(() => [...document.querySelectorAll('.sp-next')].filter((e) => e.offsetParent !== null).length); if (nx > 1) bad(`${name}: ${nx} things have the turning outline`);
  const ov = await p.evaluate(() => window.port.overlaps()); if (ov.out.length) bad(`${name}: ${ov.out.join('; ')}`);
  note(`${path.basename(f)}  ${Math.round(fs.statSync(f).size / 1024)} KB  outline on ${nx}`); }
const say = (p) => p.evaluate(() => document.querySelector('#say').innerText.trim());
const press = async (p, sel, i = 0) => { const el = p.locator(sel).nth(i); await el.waitFor({ state: 'visible', timeout: 900000 }); await el.click(); await p.waitForTimeout(500); };
const button = (p, words) => press(p, `#tray button:has-text("${words}")`);
const xy = (p, what, ...a) => p.evaluate(([w, a]) => window.port.targets[w](...a), [what, a]);
const at = async (p, what, ...a) => { const c = await xy(p, what, ...a); if (!c) { bad(`no ${what} ${a.join(' ')} on the screen`); return false; } await p.mouse.click(c[0], c[1]); await p.waitForTimeout(450); return true; };
// drags crane L by its cab ring along the rail to place P
async function drag(p, L, P) { const c = await xy(p, 'ring', L), t = await xy(p, 'railAt', P); if (!c || !t) { bad(`cannot drag crane ${L} to ${P}`); return; } await p.mouse.move(c[0], c[1]); await p.mouse.down(); await p.mouse.move(t[0], c[1], { steps: 18 }); await p.waitForTimeout(250); await p.mouse.up(); await p.waitForTimeout(900); }
// clicks crane L's cab and then the yellow plate of place P
async function place(p, L, P) { await at(p, 'ring', L); await p.waitForTimeout(250); await at(p, 'plate', P); await p.waitForTimeout(900); }
const ready = (p) => p.waitForFunction(() => ['plan', 'result'].includes(window.port.step) && !window.port.state.running, null, { timeout: 900000 });
async function work(p, name = '') { const T0 = Date.now(); await button(p, 'Work this hour'); if (name) { await p.waitForTimeout(1400 / SPEED); await shot(p, `${name}-lifting`); } await ready(p); await p.waitForTimeout(500);
  const h = await p.evaluate(() => window.port.state.h); note(`hour to ${10 + h}:00 took ${Math.round((Date.now() - T0) / 100) / 10} s at speed ${SPEED}; Florence: ${await say(p)}`); }
async function result(p, name) { await p.waitForFunction(() => window.port.step === 'result', null, { timeout: 900000 }); await p.waitForTimeout(1600 / SPEED + 800); const r = await p.evaluate(() => window.port.result());
  const fn = /^All 3 ships/.test(r.say) ? 3 : +((r.say.match(/(\d) of 3 ships/) || [])[1] ?? -1), wn = r.lines.slice(0, 3).filter((l) => /sailed at/.test(l)).length;
  if (fn !== r.onTime || wn !== r.onTime) bad(`${name}: Florence says ${fn}, the white words show ${wn} sailed, the result gave ${r.onTime}`); else note(`${name}: ${r.onTime} of 3 on time, idle ${r.idle}; Florence and the white words agree. Florence: ${r.say} | ${r.lines.join(' | ')}`);
  await shot(p, `${name}-result`); return r; }
// the ring round the clock is left to fill once, so that the next hour works itself. Before and after that the play holds it still, because on a slow machine an
// hour would be over before the mouse reached its button
async function letRing(p) { const h = await p.evaluate(() => window.port.state.h); const T0 = Date.now(); await p.evaluate(() => { const c = document.querySelector('.cr-clock'); window.soonSeen = false; new MutationObserver(() => { if (c.classList.contains('soon')) window.soonSeen = true; }).observe(c, { attributes: true, attributeFilter: ['class'] }); window.port.state.ringHeld = false; }); await p.waitForFunction((k) => window.port.state.h > k && (window.port.state.ringHeld = true), h, { timeout: 900000 }).catch(() => bad('the ring did not start the next hour')); if (await p.evaluate(() => window.soonSeen)) note('the ring beat before the hour was worked'); else bad('the ring filled without its warning'); await ready(p); note(`the ring filled and worked the hour by itself in ${Math.round((Date.now() - T0) / 100) / 10} s at speed ${SPEED}; Florence: ${await say(p)}`); }
// presses "Pause" once; the ring must then stand still, and it stays paused for the rest of the play
async function pause(p) { await at(p, 'pause'); await p.evaluate(() => { window.port.state.ringHeld = false; }); const r = () => p.evaluate(() => [window.port.state.paused, window.port.state.ring, window.port.state.h]); const a = await r(); await p.waitForTimeout(3000); const c = await r(); if (!a[0]) bad('"Pause" did not pause the port'); if (!/The clock is waiting/.test(await say(p))) bad('Florence does not say that the clock is waiting'); if (!(await p.locator('.cr-clock.paused').count())) bad('the ring does not look paused'); if (a[1] !== c[1] || a[2] !== c[2]) bad(`the ring went on while the port was paused: ${a} then ${c}`); else note(`paused at ${10 + a[2]}:00 with the ring at ${Math.round(a[1] * 100)} of 100, and it stood still`); }
// an hour worked while the port stays paused: Florence's paused sentence is back under the news, or the news alone fills the four lines
async function pausedHour(p) { const r = await p.evaluate(() => { const ps = [...document.querySelectorAll('#say p')], lh = (q) => Math.round(q.getBoundingClientRect().height / parseFloat(getComputedStyle(q).lineHeight)); return { paused: window.port.state.paused, line: !!document.querySelector('#say .cr-paused-say'), last: !!ps.length && ps[ps.length - 1].classList.contains('cr-paused-say'), news: ps.filter((q) => !q.classList.contains('cr-paused-say')).reduce((s, q) => s + lh(q), 0), all: ps.reduce((s, q) => s + lh(q), 0), carry: /Carry on/.test(document.querySelector('#tray').innerText), ring: !!document.querySelector('.cr-clock.paused') }; }); if (!r.paused || !r.carry || !r.ring) bad(`after an hour worked while paused the port does not look paused: ${JSON.stringify(r)}`); if (r.line ? !r.last || !r.news || r.all > 4 : r.news < 3) bad(`after an hour worked while paused the band is wrong: ${JSON.stringify(r)}`); else note(`after an hour worked while paused: ${JSON.stringify(r)}`); }
const words = (s) => s.split(/\s+/).filter(Boolean).length;
const still = async (p, k) => { const look = () => p.evaluate(() => document.querySelector('#say').innerText + ' | ' + document.querySelector('#tray').innerText); const a = await look(); await p.waitForTimeout(30000); if ((await look()) !== a) bad(`page ${k} changed by itself in 30 seconds`); else note(`page ${k} stayed the same for 30 seconds`); };

if (ats) { // single steps
  for (const a of ats.split(',')) { let done = false; for (let k = 1; k <= 3 && !done; k++) { const ctx = await b.newContext({ deviceScaleFactor: +arg('dpr', '1'), viewport: { width: W, height: H } }); ctx.setDefaultTimeout(900000); try { const p = await open(ctx, `&at=${a}`);
    await p.waitForTimeout(a === 'muddle' ? 4200 / SPEED : a === 'hour' ? 1500 / SPEED : ['end', 'board', 'result', 'again'].includes(a) ? 6000 : 2500);
    if (arg('click', '')) { await p.click(arg('click', '')); await p.waitForTimeout(800); }
    if (arg('eval', '')) note(`${a} eval: ${JSON.stringify(await p.evaluate(arg('eval', '')))}`);
    await shot(p, a); if (['plan10', 'muddle', 'card'].includes(a)) note(`${a}: sizes ${JSON.stringify(await p.evaluate(() => window.port.sizes()))}`); done = true; } catch (e) { console.log(a, 'attempt', k, 'failed', e.message.split('\n')[0]); } await ctx.close(); } }
} else {
  const ctx = await b.newContext({ deviceScaleFactor: +arg('dpr', '1'), viewport: { width: W, height: H } }); ctx.setDefaultTimeout(900000); const p = await open(ctx);
  // the first run of pages: the lists, the muddle, "Nobody was wrong"
  const s1 = await say(p); note(`page 1 says ${words(s1)} words`); await shot(p, 'lists'); await still(p, 1);
  await press(p, '[data-instruct="next"]'); await p.waitForTimeout(3000 / SPEED); await shot(p, 'muddle'); note(`sizes in the muddle: ${JSON.stringify(await p.evaluate(() => window.port.sizes()))}`);
  await p.waitForTimeout(6000 / SPEED); await shot(p, 'muddle-end'); await still(p, 2);
  await press(p, '[data-instruct="back"]'); if ((await say(p)) !== s1) bad('Back did not show page 1 again'); await press(p, '[data-instruct="next"]');
  await press(p, '[data-instruct="next"]'); note(`page 3 says ${words(await say(p))} words`); await shot(p, 'told3'); await still(p, 3);
  await press(p, '[data-instruct="last"]'); await p.waitForTimeout(1500);
  // the second run of pages: the three things; the practice move
  note(`page 4 says ${words(await say(p))} words`); await shot(p, 'plan1'); await still(p, 4);
  await press(p, '[data-instruct="next"]'); await shot(p, 'plan2');
  await press(p, '[data-instruct="showme"]'); await p.waitForTimeout(1300); await shot(p, 'showme'); await p.waitForTimeout(3500); await p.waitForFunction(() => !document.querySelector('.ins-ghost'), null, { timeout: 900000 }).catch(() => bad('the drawn pointer of "Show me" did not go')); // its timers stretch on a slow machine
  const waits = await p.evaluate(() => { const b = document.querySelector('[data-instruct="next"], [data-instruct="last"]'); return b ? b.disabled || b.getAttribute('aria-disabled') === 'true' : null; }); note(`Next after Show me and before the child's own move: ${waits ? 'waits' : 'open'}`);
  await drag(p, 'A', 'W2'); await shot(p, 'tried'); await drag(p, 'A', 'M1');
  await press(p, '[data-instruct="last"], [data-instruct="next"]'); await p.waitForFunction(() => window.port.step === 'plan', null, { timeout: 900000 }); await p.waitForTimeout(800);
  await shot(p, 'plan10'); note(`sizes at 10:00: ${JSON.stringify(await p.evaluate(() => window.port.sizes()))}`);
  // the first plan of the sample path
  await at(p, 'thing', 'tide'); await shot(p, 'card-tide'); await p.mouse.click(40, 380); await p.waitForTimeout(300);
  await drag(p, 'A', 'E1'); await shot(p, 'buffer'); note(`after sliding A past B: ${await p.evaluate(() => document.querySelector('.cr-card').innerText)}; A is at ${await p.evaluate(() => window.port.state.cur.A)}`);
  await p.mouse.click(40, 380); await p.waitForTimeout(300);
  await p.evaluate(() => { window.port.state.ringHeld = true; }); await work(p, 'h10'); if (!/From now on the clock keeps going/.test(await say(p))) bad('no sentence about the clock after the 10:00 hour'); if (await p.locator('.cr-back').count()) bad('"Go back one hour" is still there');
  await shot(p, 'after10'); await letRing(p); await pause(p); await shot(p, 'paused'); if (await p.evaluate(() => window.port.state.h) !== 2) bad('the play expected 12:00 after the ring');
  await place(p, 'B', 'E1'); await shot(p, 'moved-B'); await work(p); await pausedHour(p); await shot(p, 'paused-hour'); await work(p); await pausedHour(p); await shot(p, 'lowwater'); if (!/low water/.test(await say(p))) bad('no low water sentence at 14:00');
  await drag(p, 'A', 'W1'); await work(p); await work(p);
  let r = await result(p, 'plan1'); await p.waitForTimeout(1500); await shot(p, 'plan1-marks');
  // the second plan
  await button(p, 'Plan the six hours again'); await p.waitForFunction(() => window.port.step === 'plan', null, { timeout: 900000 }); await p.waitForTimeout(1200); await shot(p, 'again');
  await at(p, 'thing', 'sign'); await p.waitForTimeout(600); await shot(p, 'card-sign'); await p.mouse.click(40, 380); await p.waitForTimeout(300);
  await place(p, 'B', 'E1'); await work(p); await work(p); await work(p); await drag(p, 'A', 'W1'); await drag(p, 'B', 'M2'); await shot(p, 'plan2-13');
  for (let k = 0; k < 3; k++) { if (await p.evaluate(() => window.port.step === 'result')) break; await work(p); }
  r = await result(p, 'plan2'); if (r.onTime !== 3) bad(`the second plan should get all 3 ships out on time: ${r.onTime}`);
  await at(p, 'frame', 1); await p.waitForTimeout(700); await shot(p, 'frame-11'); await at(p, 'frame', 3); await p.waitForTimeout(700); await shot(p, 'frame-13'); await at(p, 'frame', 3); await p.waitForTimeout(800);
  if (await p.locator('.cr-try').count()) { await press(p, '.cr-try', 0); await p.waitForTimeout(800); await shot(p, 'try1-again'); await press(p, '.cr-try', 1); await p.waitForTimeout(800); }
  await button(p, 'Put my plan on the Port Board'); await p.waitForTimeout(2500); await shot(p, 'board'); await p.waitForFunction(() => window.port.step === 'end', null, { timeout: 900000 }); await p.waitForTimeout(1500); await shot(p, 'end');
  const st = await p.evaluate(() => ({ got: window.discovery && window.discovery.got ? window.discovery.got() : null, rec: window.port.record(), counts: window.port.counts, say: document.querySelector('#say').innerText }));
  note(`end says: ${st.say}`); note(`discoveries: ${JSON.stringify(st.got)}`); note(`record: ${JSON.stringify(st.rec).slice(0, 500)}`); note(`counts: ${JSON.stringify(st.counts)}`);
  // the second play: the pages can be skipped, and no discovery comes twice
  const p2 = await open(ctx); const sk = await p2.locator('[data-instruct="skip"]').count(); if (!sk) bad('no skip on the second play'); else { await press(p2, '[data-instruct="skip"]'); note('the second play offers the skip'); }
  await p2.waitForTimeout(1500); const sk2 = await p2.locator('[data-instruct="skip"]').count(); if (sk2) { await press(p2, '[data-instruct="skip"]'); note('the second run of pages offers the skip too'); }
  await p2.waitForTimeout(800); const twice = await p2.evaluate(() => !!document.querySelector('.disc-toast, .discovery-toast, [data-discovery-new]')); if (twice) bad('a discovery seemed to come a second time'); await shot(p2, 'second-play');
  await ctx.close();
}
const files = shots.filter((f) => fs.existsSync(f));
const sheet = await b.newPage({ viewport: { width: 1600, height: 400 } });
await sheet.setContent(`<body style="margin:0;background:#1f2a44;font:600 14px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;padding:5px">${files.map((f) => `<figure style="margin:0"><img style="width:100%;display:block" src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption style="padding:2px">${path.basename(f)}</figcaption></figure>`).join('')}</div></body>`);
await sheet.waitForTimeout(600); await sheet.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true });
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify({ notes, problems, errors }, null, 1));
console.log(`sheet: ${path.join(out, 'sheet.jpg')}`); console.log(`${problems.length} problems, ${errors} page errors`);
await b.close(); srv.close(); process.exit(problems.length ? 1 : 0);
