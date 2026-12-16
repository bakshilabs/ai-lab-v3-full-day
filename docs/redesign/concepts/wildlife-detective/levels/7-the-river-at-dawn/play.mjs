// A building tool: plays the whole level with real mouse moves, presses and drags, as a child would, and saves a picture at each step in pictures/play/<tag>/.
//   node play.mjs [--size=1280x720] [--rec=full|empty|test|poor] [--mode=careful|careless] [--clicks] [--framed] [--tag=name]
// careful: the brief's sample path (heron, kingfisher, Ripple, angler; trout trusted with the dawn visit, otter questioned with the field guide, the third answer
//   not trusted with its evidence), then the debrief (a card under the pointer and one enlarged), the page, and the three questions (one other answer first on
//   question 2, to see the hint), then the last picture and the way on. --clicks places the answers with two clicks instead of dragging.
// careless: clicks on empty places first, presses things twice, drops an answer outside the spaces, goes on without greeting the kingfisher, and presses
//   "Skip the questions" on question 1.
// --framed plays the level inside a page that holds it, with ?next=, and checks the messages { wildlife: 'end' | 'next' }.
// It prints the time taken, the four counts, the record and any page error. It serves docs/redesign on port 8828.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PORT = 8828;
let HOST = '';   // the page that holds the level, for --framed
const srv = http.createServer((q, r) => { if (q.url.startsWith('/__host')) { r.setHeader('content-type', 'text/html; charset=utf-8'); return r.end(HOST); } const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), opt = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((a) => { const [k, v] = a.slice(2).split('='); return [k, v ?? true]; }));
const [W, H] = String(opt.size || '1280x720').split('x').map(Number), MODE = opt.mode || 'careful', REC = opt.rec || 'full';
const TAG = opt.tag || `${MODE}-${W}x${H}-${REC}${opt.clicks ? '-clicks' : ''}${opt.framed ? '-framed' : ''}`;
const out = path.join(here, 'pictures', 'play', TAG); fs.mkdirSync(out, { recursive: true }); for (const f of fs.readdirSync(out)) if (f.endsWith('.jpg')) fs.unlinkSync(path.join(out, f));
const URL = `http://localhost:${PORT}/concepts/wildlife-detective/levels/7-the-river-at-dawn/index.html`;
const TEST = { colour: 'coral', quiet: ['kingfisher', 'fish', 'otter', 'heron'],
  cameras: { photos: [{ n: 2, spotter: 'Otter', lamps: 2, answer: 'agree', checks: [], visited: false, truth: null }, { n: 3, spotter: 'Pike', lamps: 5, answer: 'agree', checks: [], visited: false, truth: null }, { n: 4, spotter: 'Brown trout', lamps: 5, answer: 'agree', checks: [], visited: false, truth: null }], visited: [] },
  water: { sampled: ['S1', 'S4', 'S5'], buoy3: { askedAgain: 1, secondSample: true, lifted: false }, trust: 'samples' }, board: { stamps: [{ slip: 'buoy', reason: 6 }], pinned: 'weed' } };
const query = `${REC === 'full' ? 'ready' : REC === 'poor' ? 'record=poor' : 'x'}${opt.framed ? '&next=' + encodeURIComponent('Go on to Power City') : ''}`;
const browser = await chromium.launch(), errors = [];
let n = 0; const t0 = Date.now(), log = (s) => console.log(`${((Date.now() - t0) / 1000).toFixed(1).padStart(6)}s  ${s}`);
try {
  const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(60000);
  p.on('pageerror', (e) => { if (!errors.includes(e.message)) console.log('PAGE ERROR', (e.stack || e.message).slice(0, 600)); errors.push(e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors.push(m.text()); console.log('CONSOLE ERROR', m.text().slice(0, 300)); } });
  await p.goto(`${URL}?at=none`); await p.evaluate(([r, t]) => { localStorage.clear(); if (r === 'test') localStorage.setItem('wildlife.v1', JSON.stringify(t)); }, [REC, TEST]);
  let F;
  if (opt.framed) { HOST = `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;height:100%;overflow:hidden}</style><script>window.msgs=[];addEventListener('message',(e)=>msgs.push(e.data))</script><iframe src="${URL}?${query}" style="width:100vw;height:100vh;border:0;display:block"></iframe>`;
    await p.goto(`http://localhost:${PORT}/__host`);
    for (let k = 0; k < 60 && !F; k++) { await p.waitForTimeout(250); F = p.frames().find((f) => f !== p.mainFrame() && f.url().includes('7-the-river-at-dawn')); }
    if (!F) throw new Error(`the level did not open in the frame: ${p.frames().map((f) => f.url()).join(', ')}`); }
  else { await p.goto(`${URL}?${query}`); F = p.mainFrame(); }
  const shot = async (name) => { n++; await p.screenshot({ path: path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`), type: 'jpeg', quality: 80 }); };
  const box = async (sel) => { const b = await F.locator(sel).first().boundingBox(); if (!b) throw new Error(`not on screen: ${sel}`); return b; };
  const centre = (b) => [b.x + b.width / 2, b.y + b.height / 2];
  const moveTo = async (x, y) => { await p.mouse.move(x, y, { steps: 14 }); await p.waitForTimeout(120); };
  const clickAt = async (x, y) => { await moveTo(x, y); await p.mouse.down(); await p.waitForTimeout(70); await p.mouse.up(); };
  const click = async (sel) => { const [x, y] = centre(await box(sel)); await clickAt(x, y); };
  const clickText = async (sel, text) => { const l = F.locator(sel, { hasText: text }).first(); await l.waitFor(); const [x, y] = centre(await l.boundingBox()); await clickAt(x, y); };
  const waitStep = async (s) => { try { await F.waitForFunction((x) => window.wild && window.wild.step === x && window.wild.ready, s, { timeout: 30000 }); }
    catch (e) { await shot('stuck'); throw new Error(`waited for ${s}, but the level is at ${await F.evaluate(() => `${window.wild.step}, ready ${window.wild.ready}`)}`); } };
  const drag = async (fromSel, toSel) => { const a = await box(fromSel), b = await box(toSel); await moveTo(a.x + 10, a.y + a.height / 2); await p.mouse.down();
    const [tx, ty] = centre(b); await p.mouse.move(tx, ty, { steps: 30 }); await p.waitForTimeout(150); await shot('drag'); await p.mouse.up(); await p.waitForTimeout(400); };
  const WHO = ['heron', 'kingfisher', 'otter', 'angler'];
  log(`start ${TAG}`);
  if (MODE === 'careless') { await waitStep('s1'); for (const [x, y] of [[W * 0.15, H * 0.3], [W * 0.85, H * 0.25], [W * 0.5, H * 0.9]]) await clickAt(x, y); await shot('careless-clicks'); }
  for (let i = 0; i < 4; i++) {
    await waitStep(`s${i + 1}`); await p.waitForTimeout(600); await shot(`stop${i + 1}`); log(`stop ${i + 1}: ${await F.evaluate(() => window.wild.said)}`);
    if (MODE === 'careless' && i === 1) { log('careless: waits without greeting the kingfisher, then walks on'); await F.locator('#targets .ring.feet').waitFor({ timeout: 15000 }); await click('#targets .ring.feet'); continue; }
    await click(`#targets .ring[data-name="${WHO[i]}"]`); if (MODE === 'careless') { await p.waitForTimeout(150); await click('canvas'); }
    await p.waitForTimeout(1500); await shot(`greet-${WHO[i]}`);
    if (i < 3) { await F.locator('#targets .ring.feet').waitFor(); await shot(`way${i + 1}`); await click('#targets .ring.feet'); log('walk on'); }
  }
  // the Mission Debrief, a spread of the notebook
  await waitStep('debrief'); await p.waitForTimeout(900); await shot('debrief'); log(`debrief: ${await F.evaluate(() => [...document.querySelectorAll('.dq-card .dq-text')].map((e) => e.textContent).join(' | '))}`);
  if (MODE === 'careful') { const cards = F.locator('.dq-card:not(.is-empty)'); if (await cards.count()) { const [x, y] = centre(await cards.nth(1 % await cards.count()).boundingBox()); await moveTo(x, y); await p.waitForTimeout(300); await shot('debrief-hover');
    await clickAt(x, y); await p.waitForTimeout(500); await shot('debrief-big'); await clickAt(W * 0.5, H * 0.3); await p.waitForTimeout(300); } }
  await clickText('#acts .btn', 'Turn the page');
  // (repair pass, 14 Dec 2026) the debrief's two paragraphs stand on a page of their own, reached by "Turn the page" and left by it again
  if (await F.locator('.wd-notesboard').count()) { await p.waitForTimeout(700); await shot('debrief-page-2'); await clickText('#acts .btn', 'Turn the page'); }
  // the page: three machine answers, each put where it belongs, with its evidence
  await waitStep('book'); await p.waitForTimeout(700); await shot('page');
  const slips = await F.evaluate(() => window.wild.slips), ev = await F.evaluate(() => window.wild.evidence);
  const plan = { trout: ['trusted', 'visit'], otter: ['questioned', 'guide'], pike: ['not', 'visit'] };
  for (const [k, id] of slips.entries()) { const [sp, key] = plan[id] || [['trusted', 'questioned', 'not'][k], null];
    if (MODE === 'careless' && k === 0) { await drag(`.left .slip[data-slip="${id}"]`, '.top'); log('careless: dropped an answer outside the spaces'); await shot('dropped'); }
    if (opt.clicks) { await click(`.left .slip[data-slip="${id}"]`); await p.waitForTimeout(250); await shot(`held-${id}`); await click(`.space[data-space="${sp}"]`); }
    else await drag(`.left .slip[data-slip="${id}"]`, `.space[data-space="${sp}"]`);
    await p.waitForTimeout(500); const keys = (ev[id] || []).map((e) => e.key), want = keys.includes(key) ? key : keys[0];
    if (want) { await click(`.card[data-slip="${id}"][data-key="${want}"]`); await p.waitForTimeout(400); }
    await shot(`placed-${id}`); log(`placed ${id} in ${sp}${want ? ` with ${want}` : ' (no evidence in the record)'}`); }
  await p.waitForTimeout(600); await shot('page-full'); log(`read back: ${await F.evaluate(() => document.querySelector('#book .readback')?.textContent || '')}`);
  await click('#bookFoot .btn');
  // Florence's three questions
  await F.locator('.dq-q').waitFor(); await p.waitForTimeout(500); await shot('q1'); log(`q1: ${await F.evaluate(() => window.wild.said)}`);
  if (MODE === 'careless') { await clickText('#acts .btn', 'Skip the questions'); log('careless: skipped the questions'); }
  else {
    // (backlog plan 11, 12 Dec 2026) question 1 is three cards (Spotter's slip, the Tracker's line, a thing the child saw), the one meant is the third; question 3 is the dark photograph
    const nth = async (k) => { const l = F.locator('.dq-ans').nth(k); await l.waitFor(); const [x, y] = centre(await l.boundingBox()); await clickAt(x, y); };
    await nth(2); await p.waitForTimeout(900); await shot('q1-meant'); log(`q1 said: ${await F.evaluate(() => window.wild.said)}`); await clickText('#acts .btn', 'Next question');
    await p.waitForTimeout(500); await shot('q2'); await clickText('.dq-ans', 'At the Old Pipe.'); await p.waitForTimeout(700); await shot('q2-hint'); log(`q2 hint: ${await F.evaluate(() => window.wild.said)}`);
    await clickText('.dq-ans', 'At Kingfisher Pool.'); await p.waitForTimeout(1200); await shot('q2-meant'); log(`q2 said: ${await F.evaluate(() => window.wild.said)}`); await clickText('#acts .btn', 'Next question');
    await p.waitForTimeout(500); await shot('q3'); await nth(2); await p.waitForTimeout(1200); await shot('q3-meant'); log(`q3 said: ${await F.evaluate(() => window.wild.said)}`); await clickText('#acts .btn', 'Go on');
    await p.waitForTimeout(300); await shot('thanks'); }
  // (backlog plan 2) the fact card after the questions, and Florence's one line when a card is still face down, held with "Next"
  for (const sel of ['.dc-keep, button:has-text("Keep the card")', '[data-instruct="hold"]']) { const l = F.locator(sel).filter({ visible: true }).first();
    try { await l.waitFor({ state: 'visible', timeout: 8000 }); await p.waitForTimeout(800); await shot(sel.startsWith('[') ? 'card-face-down' : 'fact-card'); const [x, y] = centre(await l.boundingBox()); await clickAt(x, y); log(`pressed ${sel}`); } catch (e) { /* not shown for this record */ } }
  // the last picture: the shelf in the Hide, the rise, and the way on
  await F.waitForFunction(() => window.wild.step === 'shelf' || window.wild.step === 'rise', null, { timeout: 30000 }); await p.waitForTimeout(1500); await shot('shelf'); await p.waitForTimeout(2000); await shot('rise');
  await waitStep('end'); await p.waitForTimeout(400); await shot('last'); log(`last: ${await F.evaluate(() => window.wild.said)}`);
  const buttons = await F.evaluate(() => [...document.querySelectorAll('#acts .btn')].map((b) => b.textContent)); log(`buttons: ${buttons.join(' / ')}`);
  await click('#acts .btn.sun'); await p.waitForTimeout(500); await shot('after');
  log(`step after the way on: ${await F.evaluate(() => window.wild.step)}`);
  if (opt.framed) log(`messages to the page that holds it: ${JSON.stringify(await p.evaluate(() => window.msgs))}`);
  const counts = await F.evaluate(() => window.wild.counts), dec = await F.evaluate(() => window.wild.decisionLog);
  log(`counts: ${JSON.stringify(counts)}`); log(`decisions: ${dec.join(', ')}`);
  log(`record dawn: ${JSON.stringify(JSON.parse(await F.evaluate(() => window.wild.record()) || '{}').dawn)}`);
  // words smaller than 14 pixels anywhere on the page at the end
  log(`time taken: ${((Date.now() - t0) / 1000).toFixed(0)} s`);
} finally { await browser.close(); srv.close(); }
console.log(errors.length ? `${errors.length} errors` : 'no errors');
