// Plays the closing of Smart Port, "Lights on the water", along the sample path of BRIEF.md with the mouse, saves numbered pictures and a contact sheet, and checks the counts.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --out=run1                  the three whole plays, 1280 by 720
//   NODE_PATH=... node <this folder>/play.mjs --out=run1-1366 --size=1366x768 --at=open,debrief,notes,q1,q3,photo,lamp,end          single steps (?at=)
//   --runs=1,2,3,4,5 picks which plays run: 1 to 3 the whole page, 4 the piece ?seg=debrief, 5 the piece ?seg=farewell (game/PART-2-PLAN.md section 7.2); --q=&record=poor adds to the address of single steps.
// Pictures go to pictures/<out>/ with sheet.jpg and report.json; a new run is given a new folder and nothing is deleted. It serves docs/redesign
// on port 8910 (or the next free port) and stops its own server at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/');
const arg = (k, d) => { const a = process.argv.find((v) => v.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d; };
const [W, H] = arg('size', '1280x720').split('x').map(Number), outName = arg('out', `run-${Date.now()}`), ats = arg('at', ''), SPEED = +arg('speed', '2'), RUNS = arg('runs', '1,2,3,4,5').split(',').map(Number);
const out = path.join(here, 'pictures', outName); if (fs.existsSync(out)) { console.log('that folder exists already; give a new --out'); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
let PORT = +arg('port', '8910'); for (;;) { const ok = await new Promise((res) => { srv.once('error', () => res(false)); srv.listen(PORT, () => res(true)); }); if (ok) break; PORT++; if (PORT > 9984) throw new Error('no free port'); }
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const URL0 = `http://localhost:${PORT}/${folder}/index.html`;
const notes = [], problems = [], shots = []; let n = 0, errors = 0;
const note = (s) => { console.log(s); notes.push(s); }, bad = (s) => { console.log('PROBLEM', s); problems.push(s); };
async function open(ctx, q = '') { const p = await ctx.newPage(); p.on('pageerror', (e) => { errors++; bad(`page error: ${(e.stack || e.message).split('\n').slice(0, 3).join(' | ')}`); }); p.on('console', (m) => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) { errors++; bad(`console: ${m.text()}`); } });
  await p.goto(`${URL0}?speed=${SPEED}${q}${ats ? '' : arg('q', '') ? '&' + arg('q', '') : ''}`, { timeout: 900000 }); await p.waitForFunction(() => window.port && window.port.targets && window.port.targets.can && document.querySelector('#say'), null, { timeout: 900000 }); await p.waitForTimeout(2500); return p; }
async function shot(p, name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}${W === 1280 ? '' : '-' + W}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86 }); shots.push(f);
  const nx = await p.evaluate(() => [...document.querySelectorAll('.sp-next')].filter((e) => e.offsetParent !== null && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden').length); if (nx > 1) bad(`${name}: ${nx} things have the turning outline`);
  const ov = await p.evaluate(() => window.port.overlaps()); if (ov.out.length) bad(`${name}: ${ov.out.join('; ')}`);
  const scroll = await p.evaluate(() => document.documentElement.scrollHeight > innerHeight + 2 || document.documentElement.scrollWidth > innerWidth + 2); if (scroll) bad(`${name}: the page scrolls`);
  note(`${path.basename(f)}  ${Math.round(fs.statSync(f).size / 1024)} KB  outline on ${nx}  ${JSON.stringify(ov.rects)}`); }
const say = (p) => p.evaluate(() => document.querySelector('#say').innerText.trim().replace(/\s+/g, ' '));
const xy = (p, what, ...a) => p.evaluate(([w, a]) => window.port.targets[w](...a), [what, a]);
const at = async (p, what, ...a) => { let c = null; for (let k = 0; k < 40 && !c; k++) { c = await xy(p, what, ...a); if (!c) await p.waitForTimeout(300); } if (!c) { bad(`no ${what} ${a.join(' ')} on the screen`); return false; } await p.mouse.move(c[0], c[1], { steps: 6 }); await p.mouse.click(c[0], c[1]); await p.waitForTimeout(600); return true; };
const elsewhere = async (p) => { const c = await xy(p, 'empty'); await p.mouse.click(c[0], c[1]); await p.waitForTimeout(500); };
const step = (p) => p.evaluate(() => window.port.step);
const until = async (p, s, ms = 60000) => { try { await p.waitForFunction((s) => [].concat(s).includes(window.port.step), s, { timeout: ms }); } catch (e) { bad(`the step did not become ${s} (it is ${await step(p)})`); } await p.waitForTimeout(700); };
const sizes = async (p, k) => note(`sizes at ${k}: ${JSON.stringify(await p.evaluate(() => window.port.sizes()))}`);
const small = async (p, k) => { const s = await p.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => e.offsetParent !== null && [...e.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < 14 && !e.closest('svg')).map((e) => `${e.className || e.tagName}:${getComputedStyle(e).fontSize}:${e.textContent.trim().slice(0, 30)}`).slice(0, 6)); if (s.length) bad(`${k}: words under 14 pixels: ${s.join(' | ')}`); };
const said = async (p, k) => note(`${k} Florence: ${await say(p)}`);
const sheetText = (p) => p.evaluate(() => [...document.querySelectorAll('.dq-sheet .dq-text, .dq-sheet .dq-note, .cl-line3')].map((e) => e.innerText.trim().replace(/\s+/g, ' ')).join(' | '));

// one question: picks the answers in order, presses the hint first when asked, then takes the way on
async function ask(p, k, picks, o = {}) { await until(p, `q${k}`); await p.waitForFunction(() => document.querySelectorAll('.dq-ans').length >= 3, null, { timeout: 900000 }).catch(() => bad(`question ${k} has no answers`)); await p.waitForTimeout(900);
  await shot(p, `q${k}-asked`); await small(p, `q${k}`);
  if (o.skip) { await at(p, 'skip'); await p.waitForTimeout(800); return; }
  if (o.hint) { await at(p, 'hint'); await p.waitForTimeout(700); await shot(p, `q${k}-hint`); await said(p, `q${k} hint`); }
  for (const i of picks) { await at(p, 'answer', i); await p.waitForTimeout(1300); }
  await p.waitForTimeout(1200); await shot(p, `q${k}-after`); await said(p, `q${k} after`);
  await at(p, 'on'); await p.waitForTimeout(700); }

// from the photograph's canister to the end
async function farewell(p, tag) { await at(p, 'can'); await p.waitForTimeout(1500); await shot(p, `${tag}-photo`); await at(p, 'can'); await p.waitForTimeout(400);
  if (await step(p) === 'photo') { await at(p, 'can'); await p.waitForTimeout(1000); await elsewhere(p); }
  await until(p, 'lamp'); await p.waitForFunction(() => window.port.targets.ring(), null, { timeout: 900000 }).catch(() => bad(`${tag}: no lamp ring`)); await p.waitForTimeout(800); await shot(p, `${tag}-lamp`); await said(p, `${tag} lamp`);
  await at(p, 'ring'); await p.waitForTimeout(700); await shot(p, `${tag}-flash`); await p.waitForTimeout(1500); if (await xy(p, 'ring')) await at(p, 'ring'); await p.waitForTimeout(1600); await shot(p, `${tag}-leaving`);
  await until(p, 'end', 60000); await p.waitForTimeout(3500); await shot(p, `${tag}-end`); await said(p, `${tag} end`); }
// the old fact card and the three jobs are gone
const gone = async (p, tag) => { if (await p.locator('.cl-jobs, .cl-job, .disc-card, .disc-keep').count()) bad(`${tag}: the old fact card or the job portraits are on the page`); };
const sent = (p) => p.evaluate(() => window.port.state.sent.join());

// one piece of the page by itself
async function piece(seg) { const tag = seg, ctx = await b.newContext({ deviceScaleFactor: +arg('dpr', '1'), viewport: { width: W, height: H } }); ctx.setDefaultTimeout(900000); const p = await open(ctx, `&record=sample&disc=all&seg=${seg}`);
  if (seg === 'farewell') { await until(p, 'photo'); await gone(p, tag); await p.waitForTimeout(1200); await shot(p, `${tag}-can`); await said(p, `${tag} can`); await farewell(p, tag); if (await sent(p) !== 'end') bad(`${tag}: it sent ${await sent(p)} and not end`); await ctx.close(); return; }
  await shot(p, `${tag}-open`); await at(p, 'can'); await until(p, 'debrief'); await p.waitForTimeout(900); if (await sent(p)) bad(`${tag}: it sent ${await sent(p)} before the questions`); await at(p, 'tray', 'cl-q'); await until(p, 'q1'); if (await sent(p) !== 'debriefed') bad(`${tag}: it did not send debriefed at the questions`);
  await ask(p, 1, [1]); await ask(p, 2, [1]); await ask(p, 3, [1]); await until(p, 'asked'); await p.waitForTimeout(600); await gone(p, tag); await shot(p, `${tag}-asked`); await said(p, `${tag} asked`); if (!(await say(p))) bad(`${tag}: no thanks after the third answer`);
  await at(p, 'tray', 'cl-goon'); if (await sent(p) !== 'debriefed,asked') bad(`${tag}: it sent ${await sent(p)}`); else note(`${tag}: it sent debriefed, then asked`);
  // starting at the first question, and passing the questions over
  await p.close(); const q = await open(ctx, '&record=sample&disc=all&seg=debrief&at=q1'); await ask(q, 1, [], { skip: true }); await until(q, 'asked'); await shot(q, `${tag}-skipped`); if (await say(q)) bad(`${tag}: Florence gives thanks for questions that were passed over`); if (!(await xy(q, 'tray', 'cl-goon'))) bad(`${tag}: no way on after the skip`);
  await ctx.close(); }

async function whole(r) { if (r === 4) return piece('debrief'); if (r === 5) return piece('farewell'); const R = [null, { rec: 'sample', disc: 'all' }, { rec: 'poor', disc: 'none' }, { rec: 'none', disc: '75' }][r]; const tag = `r${r}`;
  const ctx = await b.newContext({ deviceScaleFactor: +arg('dpr', '1'), viewport: { width: W, height: H } }); ctx.setDefaultTimeout(900000); const p = await open(ctx, `&record=${R.rec}&disc=${R.disc}`);
  await shot(p, `${tag}-open`); await sizes(p, `${tag} open`); await said(p, `${tag} open`);
  await at(p, 'can'); await until(p, 'debrief'); await p.waitForTimeout(900); await shot(p, `${tag}-debrief`); note(`${tag} board: ${await sheetText(p)}`); await small(p, `${tag} debrief`);
  // two evidence cards
  for (const id of ['rush', 'moved']) { const c = await xy(p, 'card', id); if (c) { await at(p, 'card', id); await p.waitForTimeout(600); if (id === 'rush') await shot(p, `${tag}-card-${id}`); await at(p, 'big'); await p.waitForTimeout(400); if (await xy(p, 'big')) bad(`${tag}: the large card ${id} did not close`); } else note(`${tag}: no card ${id} (empty card)`); }
  await at(p, 'tray', 'cl-turn'); await until(p, 'notes'); await p.waitForTimeout(900); await shot(p, `${tag}-notes`); note(`${tag} notes: ${await sheetText(p)}`);
  const c2 = await xy(p, 'card', 'sort'); if (c2) { await at(p, 'card', 'sort'); await p.waitForTimeout(700); await shot(p, `${tag}-card-sort`); await at(p, 'big'); } else note(`${tag}: no card sort (empty card)`);
  await at(p, 'tray', 'cl-back'); await until(p, 'debrief'); await at(p, 'tray', 'cl-q');
  if (r === 1) { await ask(p, 1, [0, 1], { hint: true }); await ask(p, 2, [2, 0]); await ask(p, 3, [0, 2]); }
  if (r === 2) { await ask(p, 1, [0, 2]); await ask(p, 2, [1]); await ask(p, 3, [1]); }
  if (r === 3) { await ask(p, 1, [1]); await ask(p, 2, [], { skip: true }); }
  await until(p, 'photo', 30000); note(`${tag}: after the questions the photograph comes, record close ${JSON.stringify(await p.evaluate(() => window.port.record()))}`); await gone(p, tag); await p.waitForTimeout(1500); await shot(p, `${tag}-photo-can`);
  await farewell(p, tag);
  const s = await p.evaluate(() => ({ counts: window.port.counts, close: window.port.record() })); note(`${tag} counts: ${JSON.stringify(s.counts)}  close: ${JSON.stringify(s.close)}`);
  if (s.counts.moveOn !== 3) bad(`${tag}: ${s.counts.moveOn} presses that only move on (3 expected before the last button, counting the photograph once)`);
  const dec = r === 3 ? 2 : 4; if (s.counts.decisions !== dec) bad(`${tag}: ${s.counts.decisions} decisions (${dec} expected)`);
  if (s.counts.firstAction > 5 * 2) bad(`${tag}: the first action came after ${s.counts.firstAction} s`);
  await ctx.close(); }

if (ats) { // single steps
  for (const a of ats.split(',')) { let done = false; for (let k = 1; k <= 3 && !done; k++) { const ctx = await b.newContext({ deviceScaleFactor: +arg('dpr', '1'), viewport: { width: W, height: H } }); ctx.setDefaultTimeout(900000); try { const p = await open(ctx, `&at=${a}${arg('q', '&record=sample&disc=all')}`);
    await p.waitForTimeout(['lamp', 'end'].includes(a) ? 7000 : a === 'photo' ? 5000 : 4000);
    await shot(p, a); await sizes(p, a); await small(p, a); done = true; } catch (e) { console.log(a, 'attempt', k, 'failed', e.message.split('\n')[0]); } await ctx.close(); } }
} else { for (const r of RUNS) { for (let k = 1; k <= 3; k++) { try { await whole(r); break; } catch (e) { bad(`run ${r} attempt ${k} failed: ${e.message.split('\n')[0]}`); } } } }
const files = shots.filter((f) => fs.existsSync(f));
const sheet = await b.newPage({ viewport: { width: 1600, height: 400 } });
await sheet.setContent(`<body style="margin:0;background:#1f2a44;font:600 14px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;padding:5px">${files.map((f) => `<figure style="margin:0"><img style="width:100%;display:block" src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption style="padding:2px">${path.basename(f)}</figcaption></figure>`).join('')}</div></body>`);
await sheet.waitForTimeout(600); await sheet.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true });
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify({ notes, problems, errors }, null, 1));
console.log(`sheet: ${path.join(out, 'sheet.jpg')}`); console.log(`${problems.length} problems, ${errors} page errors`);
await b.close(); srv.close(); process.exit(problems.length ? 1 : 0);
