// Plays Lanterns on the Hill by its sample path (BRIEF.md, "The sample path for play.mjs") and saves a numbered picture of every step into a new
// folder pictures/<run>/, with a contact sheet. Things in the picture are clicked with the mouse at the places the level publishes on
// window.rescue.targets; the band's buttons are pressed by their words. Run it by its full path:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=r1
//   options: --size=1366x768   --at=<step>[,<step>...] (single pictures; add --record=sample|poor|none|notriage and --disc=none|75|all)
//            --only=sample|variants (the sample path alone, or the other records alone)
// Besides the rules' checks (one next press, no forbidden words, no yellow on things that only tell) it checks that every sentence of the debrief
// agrees with the record it was made from, that the three columns on the page of notes hold exactly the answers of the day book, that a held
// sentence stays for 30 seconds, and that no tick or cross shows on a question sheet before the child has answered. It prints the counts and the
// record. It serves docs/redesign on port 8911 (or uses the server that is already there).
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const PORT = 8911, folder = path.relative(root, here).split(path.sep).join('/');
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
let page = null;
const sleep = (ms) => page.waitForTimeout(ms);
async function newPage() { if (page) await page.close(); page = await ctx.newPage(); page.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', e.message, (e.stack || '').split('\n')[1] || ''); }); page.on('console', (m) => { if (m.type() === 'error' && !/404/.test(m.text())) console.log('CONSOLE', m.text().slice(0, 300)); }); return page; }
async function shot(name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); for (let t = 1; t <= 3; t++) { try { await page.screenshot({ path: f, type: 'jpeg', quality: 84, timeout: 120000 }); break; } catch (e) { console.log('retry', name, e.message); } } shots.push(f); await check(name); log.push(`${((Date.now() - T0) / 1000).toFixed(1)}s ${name}`); }
async function check(name) { const r = await page.evaluate(() => { const vis = (e) => { const q = e.getBoundingClientRect(); return q.width > 2 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[hidden]') && getComputedStyle(e).display !== 'none'; };
    const nx = [...document.querySelectorAll('.pc-next')].filter(vis);
    const text = document.body.innerText; const bad = ['points', 'score', 'trial', 'placeholder', 'lens', 'solution', 'smoke'].filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text.replace(/There is no score\./g, '')));
    // nothing that only tells is yellow: the headings, the banner, the job signs and "Question 1 of 3"
    const yellow = (e) => { const c = getComputedStyle(e).backgroundColor.match(/\d+/g); return c && +c[0] > 225 && +c[1] > 180 && +c[2] < 130 && (c[3] === undefined || +c[3] > 0); };
    const tells = [...document.querySelectorAll('.dq-head, .dq-title, .dq-place, .dq-join, .dq-note, .lh-banner, .lh-banner *, .lh-sign, .lh-sign *, .lh-lines *, .lh-colhead, .lh-ring-words')].filter(vis).filter(yellow).map((e) => e.className);
    // no tick or cross on a question sheet before the child has answered
    const q = document.querySelector('.dq-q'); const marks = q && !q.querySelector('.is-other, .is-meant') ? [...q.querySelectorAll('.lh-mark')].filter((e) => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden').length : 0;
    const say = document.getElementById('say').innerText.trim(), bub = window.rescue.bubble();
    return { next: nx.map((e) => e.getAttribute('aria-label') || e.textContent.trim().slice(0, 30) || e.className), bad, tells, marks, say: say || (bub ? `(bubble) ${bub}` : ''), step: window.rescue.step }; });
  if (r.next.length > 1) { console.log(`  [${name}] MORE THAN ONE next press:`, r.next); failed++; }
  if (r.bad.length) { console.log(`  [${name}] forbidden words:`, r.bad); failed++; }
  if (r.tells.length) { console.log(`  [${name}] yellow on things that only tell:`, r.tells); failed++; }
  if (r.marks) { console.log(`  [${name}] a tick or cross shows before an answer`); failed++; }
  console.log(`  ${name}: step=${r.step} next=${JSON.stringify(r.next)} say="${r.say.slice(0, 110)}"`); }
const target = async (k, tries = 80) => { for (let i = 0; i < tries; i++) { const p = await page.evaluate((key) => window.rescue && window.rescue.targets[key], k); if (p) return p; await sleep(100); } throw new Error(`no target ${k}`); };
async function clickAt(k, wait = 450) { const [x, y] = await target(k); await page.mouse.move(x, y, { steps: 4 }); await sleep(60); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
async function press(sel, wait = 450) { const l = page.locator(sel).last(); await l.waitFor({ state: 'visible', timeout: 60000 }); await l.click({ force: true }); await sleep(wait); }
const bandText = (t, wait) => press(`.band button:has-text("${t}")`, wait);
const step = () => page.evaluate(() => window.rescue.step);
async function waitStep(list, ms = 40000) { const want = [].concat(list); const t = Date.now(); while (Date.now() - t < ms) { if (want.includes(await step())) return; await sleep(200); } console.log(`  waited for step ${want.join('|')}, it is ${await step()}`); failed++; }
async function waitHold() { for (let i = 0; i < 150 && !(await page.locator('[data-instruct="hold"]').count()); i++) await sleep(200); }
const hold = async (wait = 700) => { await waitHold(); await press('[data-instruct="hold"]', wait); };
const expect = (what, ok, detail = '') => { if (!ok) { console.log(`  NOT AS EXPECTED: ${what} ${detail}`); failed++; } else console.log(`  ok: ${what}`); };
const ans = (i, wait = 1200) => press(`.dq-q >> nth=-1 >> .dq-ans >> nth=${i}`, wait);
const R = (fn, a) => page.evaluate(fn, a);
async function fresh(q) { await newPage(); await page.goto(`${URL0}`); await page.evaluate(() => { try { localStorage.clear(); } catch (e) { /* nothing kept */ } }); await page.goto(`${URL0}?${q}`); }

// the debrief agrees with the record, and the three columns with the day book
async function agree(tag) { const r = await R(() => ({ e: window.rescue.expected(), d: window.rescue.debrief() }));
  for (const [k, v] of Object.entries(r.e)) { if (k === 'looks' || v == null) continue; expect(`${tag}: the debrief says the ${k} sentence`, r.d.replace(/\s+/g, ' ').includes(v), `"${v}"`); } }
async function columns(tag) { const r = await R(() => ({ c: window.rescue.columns(), d: window.rescue.daybook(), n: window.rescue.notes(), e: window.rescue.expected() }));
  expect(`${tag}: the three columns hold the day book's answers`, r.c && r.c.go === r.d.go && r.c.look === r.d.look && r.c.change === r.d.change, JSON.stringify(r));
  if (r.e.looks) expect(`${tag}: the page of notes has the evening sentence`, r.n.replace(/\s+/g, ' ').includes(r.e.looks), r.e.looks);
  if (r.e.did) { const nums = (r.e.did.match(/\d+|none/g) || []).map((x) => (x === 'none' ? 0 : +x)); expect(`${tag}: the debrief's sentence has the same three numbers as the columns`, nums[0] === r.d.go && nums[1] === r.d.look && nums[2] === r.d.change, r.e.did); } }

async function sample() {
  await fresh('record=sample&disc=75'); await sleep(2500); await shot('arrive');
  await sleep(4500); await shot('arrive-done');
  const s0 = await step(); await sleep(30000); expect('Captain Ife\'s held sentence stayed for 30 seconds', s0 === 'arrive' && (await step()) === 'arrive' && !!(await R(() => window.rescue.bubble())));
  await hold(900); await waitStep('book'); await shot('book');
  // a visitor waves under the pointer
  const [px, py] = await target('person:pop'); await page.mouse.move(px, py, { steps: 5 }); await sleep(500); await shot('hover-pop');
  await clickAt('book', 1600); await waitStep('debrief'); await shot('debrief'); await agree('sample');
  await clickAt('card:morning', 1200); await waitStep('debrief-card'); await shot('debrief-card'); await clickAt('big', 900); await waitStep('debrief');
  await bandText('Day Book notes', 2200); await waitStep('notes'); await shot('notes'); await columns('sample');
  await clickAt('stamp', 500); await shot('stamp-held'); await clickAt('ring', 900); await waitStep('stamp'); await shot('stamp');
  await bandText('Back to the Debrief', 900); await waitStep('debrief'); await shot('debrief-again');
  await bandText('Florence has three questions', 1500); await page.waitForSelector('.dq-q'); await sleep(2500); await shot('q1');
  await press('.dq-hint', 900); await shot('q1-hint'); await press('.dq-hint', 300);
  await ans(0); await shot('q1-other'); await ans(1, 3500); await shot('q1-yes');
  await bandText('Next question', 1500); await page.waitForSelector('.dq-q'); await sleep(2000); await shot('q2');
  await ans(2, 3500); await shot('q2-yes');
  await bandText('Next question', 1500); await page.waitForSelector('.dq-q'); await sleep(2000); await shot('q3');
  await ans(0); await shot('q3-other'); await ans(2, 3800); await shot('q3-meant');
  await bandText('Go on', 2500); await shot('card'); expect('the fact card is shown with "Keep the card"', (await page.locator('button:has-text("Keep the card")').count()) > 0);
  await press('button:has-text("Keep the card")', 1500); await waitStep('question', 20000); await sleep(1500); await shot('question');
  await bandText('Say good night', 1200); await shot('jobs'); await waitStep('end', 20000); await waitHold(); await sleep(1500); await shot('end-ife');
  const [sx, sy] = await target('sign:juno'); await page.mouse.move(sx, sy, { steps: 4 }); await sleep(300);
  await hold(1200); await shot('end');
  const f = await R(() => ({ counts: window.rescue.counts, record: window.rescue.record(), quiz: window.rescue.state.quiz }));
  console.log('  counts', JSON.stringify(f.counts)); console.log('  record', JSON.stringify(f.record));
  expect('the record holds the stamp, three first answers and done', f.record && f.record.stamped === true && f.record.done === true && f.record.quiz.length === 3 && f.record.quiz[0].answer === 0 && f.record.quiz[1].answer === 2 && f.record.quiz[2].answer === 0, JSON.stringify(f.record));
  expect('the counts: 4 presses that move on before the last button, at least 5 decisions, the first action within 6 seconds', f.counts.moveOn === 4 && f.counts.decisions >= 5 && f.counts.firstAction != null, JSON.stringify(f.counts));
  expect('the last button says "Play again" when the level is opened alone', (await page.locator('.band button:has-text("Play again")').count()) === 1);
}

async function variants() {
  // no fact card: Florence's sentence about the face-down card at the good night; "Skip the questions" on question 1
  await fresh('record=sample&disc=none'); await sleep(1500); await hold(900); await clickAt('book', 1600); await bandText('Florence has three questions', 1500); await page.waitForSelector('.dq-q'); await sleep(1500);
  await press('.dq-skip', 2500); await waitStep('question', 20000); await sleep(1200); await shot('none-question');
  await bandText('Say good night', 1200); await waitStep('end', 20000); await waitHold(); await hold(1200); await waitStep('end-closed', 10000); await waitHold(); await sleep(600); await shot('none-end-closed');
  expect('Florence says the sentence about the face-down card', /face down/.test(await R(() => window.rescue.florence())));
  await hold(900); await shot('none-end');
  const rq = await R(() => window.rescue.record()); expect('after "Skip the questions" the record holds one skipped question', rq && rq.quiz.length === 1 && rq.quiz[0].answer === 'skipped', JSON.stringify(rq));
  // a day in which the child changed nothing and tried nothing twice
  await fresh('record=poor&at=debrief'); await sleep(6000); await shot('poor-debrief'); await agree('poor');
  await fresh('record=poor&at=notes'); await sleep(6000); await shot('poor-notes'); await columns('poor');
  await fresh('record=poor&at=q2'); await sleep(7000); await shot('poor-q2');
  await fresh('record=poor&at=q3'); await sleep(7000); await shot('poor-q3');
  // a record with no Triage Desk: two questions, "Question 1 of 2"
  await fresh('record=notriage&at=q1'); await sleep(7000); await shot('notriage-q1');
  expect('a record without Triage Desk asks two questions', /Question 1 of 2/.test(await R(() => document.querySelector('.dq-place') && document.querySelector('.dq-place').textContent)));
  // no record: empty cards, and no questions
  await fresh('record=none&at=debrief'); await sleep(6000); await shot('none-debrief');
  expect('with no record every card is empty', (await page.locator('.dq-card.is-empty').count()) === 6);
}

const LONG = ['question', 'jobs', 'end', 'end-closed', 'card'];
try {
  if (args.at) { for (const at of String(args.at).split(',')) { await newPage(); await page.goto(URL0); await page.evaluate(() => { try { localStorage.clear(); } catch (e) { /* nothing kept */ } });
    await page.goto(`${URL0}?at=${at}&record=${args.record || 'sample'}&disc=${args.disc || '75'}`); await page.waitForTimeout(LONG.includes(at) ? 12000 : 7000); n++;
    const f = path.join(out, `${String(n).padStart(2, '0')}-${at}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f); await check(at); } }
  else { if (args.only !== 'variants') await sample(); if (args.only !== 'sample') await variants(); }
  console.log(log.join('\n'));
} catch (e) { console.log('FAILED', e.message); failed++; if (page) { await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); shots.push(path.join(out, 'failed.jpg')); } }
try {
  const cells = shots.filter((f) => fs.existsSync(f)).map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 5 * 390 + 60, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 13px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(5,380px);gap:10px;padding:10px}figure{margin:0}img{width:380px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg'), shots.length, 'pictures');
} finally { await b.close(); if (srv) srv.close(); }
console.log(failed ? `${failed} problems` : 'no problems'); process.exit(failed ? 1 : 0);
