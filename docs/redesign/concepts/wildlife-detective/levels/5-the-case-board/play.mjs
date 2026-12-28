// Plays the sample path of The Case Board (BRIEF.md, "The sample path for the play script") with real mouse moves, presses and releases at
// pixel positions, inside a frame, as the joined game will hold it. Saves pictures to pictures/play/ and makes a contact sheet of them
// (pictures/play/sheet.jpg, copied to pictures/sheet.jpg for the default run).
//   node play.mjs [--again] [--size 1024x768] [--record ready|empty|alt]
// --again plays the try-again path: card 7 first goes on "Fits" under the pipe theory, the child weighs, answers "Move it",
// moves it, and weighs again; then the path goes on as before.
// It prints every page error, the record, the four counts, the frame messages and the words of the last button (set by ?next=).
// It serves docs/redesign on port 8826 and stops the server at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PORT = +(process.env.PORT || 8826), BASE = `http://localhost:${PORT}`, LEVEL = '/concepts/wildlife-detective/levels/5-the-case-board/index.html', NEXT = 'On to the rescue plan';
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; }, AGAIN = args.includes('--again');
const [W, H] = opt('--size', '1280x720').split('x').map(Number), REC = opt('--record', 'ready');
const ALT = { colour: 'rose', quiet: ['kingfisher', 'otter'], cameras: { photos: [{ n: 2, answer: 'agree', visited: false, truth: null }, { n: 3, answer: 'agree', visited: false, truth: null }], visited: ['riffle', 'reedbeds'] },
  ripple: { fork: 'guess', answer: 'food', journeys: 1 }, water: { sampled: ['S1', 'S4', 'S5'], untested: ['S2', 'S3', 'S6'], buoy3: { askedAgain: 3, secondSample: false, lifted: false }, trust: 'buoy', rounds: 1 }, picture: { label: 'Meadow grass', lit: 3 } };
const q = `fx=on${REC === 'ready' ? '&ready' : ''}&next=${encodeURIComponent(NEXT)}`;
// the page that holds the level in a frame, as the joined game does, and keeps every message the level sends
const FRAME = `<!doctype html><meta charset="utf-8"><title>frame</title><style>html,body{margin:0;height:100%;overflow:hidden;background:#000}iframe{position:fixed;inset:0;width:100%;height:100%;border:0}</style>
<iframe id="f" src="${LEVEL}?${q}"></iframe><script>window.msgs=[];addEventListener('message',(e)=>{if(e.data&&e.data.wildlife)window.msgs.push(e.data);});</script>`;
const srv = http.createServer((rq, r) => { const u = rq.url.split('?')[0]; if (u === '/__frame.html') { r.setHeader('content-type', 'text/html; charset=utf-8'); return r.end(FRAME); }
  const f = path.join(root, decodeURIComponent(u)); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const OUTN = opt('--out', ''), out = path.join(here, 'pictures', OUTN || 'play');   // --out <name>: a folder of its own, which is not cleared fs.mkdirSync(out, { recursive: true });
const tag = `${AGAIN ? 'again-' : ''}${REC === 'ready' ? '' : `${REC}-`}${W === 1280 && H === 720 ? '' : `${W}x${H}-`}`;
if (!OUTN) for (const f of fs.readdirSync(out)) if (f.startsWith(tag) && /^\d/.test(f.slice(tag.length)) && f.endsWith('.jpg')) fs.unlinkSync(path.join(out, f));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const errors = [], shots = [], problems = []; let n = 0, mx = W / 2, my = H / 2;
const t0 = Date.now(), secs = () => ((Date.now() - t0) / 1000).toFixed(1);
try {
  const page = await browser.newPage({ viewport: { width: W, height: H } }); page.setDefaultTimeout(90000);
  page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
  await page.goto(`${BASE}${LEVEL}?plain`); await page.evaluate(([kind, alt]) => { try { localStorage.removeItem('wildlife.v1'); localStorage.setItem('instruct:seen:wildlife.board.told', '1'); if (kind === 'alt') localStorage.setItem('wildlife.v1', JSON.stringify(alt)); } catch (e) { /* none */ } }, [REC, ALT]);
  await page.goto(`${BASE}/__frame.html`);
  const fr = page.frameLocator('#f'), frame = () => page.frame({ url: /5-the-case-board\/index\.html/ });
  await page.waitForFunction(() => { const f = document.getElementById('f'); const w = f && f.contentWindow && f.contentWindow.wild; return w && (w.ready || w.step === 'arriving' || w.step === 'told'); }, null, { timeout: 90000 });
  const wild = (fn, a) => frame().evaluate(fn, a);
  const step = () => wild(() => window.wild.step);
  const until = async (fn, what, ms = 30000) => { const end = Date.now() + ms; while (Date.now() < end) { if (await wild(fn)) return true; await page.waitForTimeout(120); } problems.push(`waited too long for ${what}`); return false; };
  const shot = async (name) => { n++; const f = `${tag}${String(n).padStart(2, '0')}-${name}.jpg`; await page.screenshot({ path: path.join(out, f), type: 'jpeg', quality: 84 }); shots.push(f); };
  const box = async (loc) => { const b = await loc.boundingBox(); if (!b) throw new Error('not on screen'); return b; };
  const centre = (b) => [b.x + b.width / 2, b.y + b.height / 2];
  // real moves: the pointer travels in at least twelve steps from where it is
  const glide = async (x, y, steps = 14) => { await page.mouse.move(x, y, { steps }); mx = x; my = y; };
  const click = async (loc, label) => { const [x, y] = centre(await box(loc)); await glide(x, y); await page.waitForTimeout(120); await page.mouse.down(); await page.waitForTimeout(60); await page.mouse.up(); await page.waitForTimeout(250); if (label) console.log(`${secs()}s  click ${label}`); };
  const drag = async (from, to, label) => { const [ax, ay] = centre(await box(from)); await glide(ax, ay); await page.waitForTimeout(140); await page.mouse.down(); await page.waitForTimeout(80);
    const tb = await box(to), [bx, by] = [tb.x + tb.width / 2, tb.y + Math.min(tb.height / 2, 60)]; await page.mouse.move(ax + 10, ay + 6, { steps: 4 }); await page.mouse.move(bx, by, { steps: 18 }); mx = bx; my = by;
    await page.waitForTimeout(160); await page.mouse.up(); await page.waitForTimeout(450); console.log(`${secs()}s  drag ${label}`); };
  const button = (name) => fr.getByRole('button', { name, exact: true });
  const card = (k) => fr.locator(`button.ecard[data-card="${k}"]`), strip = (k) => fr.locator(`[data-drop="${k}"]`);
  const pinsNow = () => wild(() => window.wild.board().pins);
  const pinCard = async (k, where) => { await drag(card(k), strip(where), `card ${k} to ${where}`); const p = await pinsNow(); const [t, s] = where.split(':'); if (!p[k] || p[k].theory !== t || p[k].strip !== s) problems.push(`card ${k} did not pin on ${where}`); };

  // (backlog plan 8.1 and 12, 14 Dec 2026) a click on the board ends the cards' arrival; the instruction pages are marked read above, so their first page offers "Skip the instructions"
  if ((await step()) === 'arriving') { await page.waitForTimeout(1500); await glide(W / 2, H / 3); await page.mouse.down(); await page.mouse.up(); console.log(`${secs()}s  click the board, to end the arrival`); }
  { const sk = fr.locator('[data-instruct="skip"]'); try { await sk.waitFor({ state: 'visible', timeout: 30000 }); await click(sk, 'Skip the instructions'); } catch (e) { problems.push('no "Skip the instructions" on the first page'); } }
  await until(() => window.wild.ready && !document.body.dataset.instruct, 'the board to be ready after the instructions');
  console.log(`${secs()}s  ready; first action allowed at ${(await wild(() => window.wild.counts.firstAction))} s after the page started`);
  await page.waitForTimeout(600); await shot('the-room');
  // a look at a card's sentence under the pointer
  const c2 = centre(await box(card(2))); await glide(c2[0], c2[1]); await page.waitForTimeout(500); await shot('a-card-under-the-pointer');
  // the sample pins (the try-again path puts card 7 on the pipe's "Fits" first)
  await pinCard(1, 'hunter:not'); await pinCard(2, 'hunter:fits'); await shot('two-cards-pinned');
  await pinCard(3, 'hunter:not'); await pinCard(7, AGAIN ? 'pipe:fits' : 'pipe:not');
  // one drag shown half-way: the strips glow yellow while a card is held
  { const [ax, ay] = centre(await box(card(5))), tb = await box(strip('weed:fits')); await glide(ax, ay); await page.mouse.down(); await page.mouse.move(ax + 10, ay - 6, { steps: 4 }); await page.mouse.move((ax + tb.x + tb.width / 2) / 2, (ay + tb.y + 40) / 2, { steps: 12 });
    await page.waitForTimeout(250); await shot('holding-a-card'); await page.mouse.move(tb.x + tb.width / 2, tb.y + 40, { steps: 12 }); await page.waitForTimeout(150); await page.mouse.up(); await page.waitForTimeout(450); console.log(`${secs()}s  drag card 5 to weed:fits`); }
  for (const k of [6, 8, 9, 10]) await pinCard(k, 'weed:fits');
  await shot('nine-cards-pinned');
  // weigh
  await click(button('Weigh the theories'), 'Weigh the theories');
  if (AGAIN) { await until(() => window.wild.step === 'ask', 'Florence to ask'); await shot('florence-asks-once'); console.log(`        Florence: ${await wild(() => window.wild.florence())}`);
    await click(button('Move it'), 'Move it'); await pinCard(7, 'pipe:not'); await shot('card-7-moved');
    await click(button('Weigh the theories'), 'Weigh the theories'); }
  await page.waitForTimeout(1200); await shot('weighing');
  await until(() => window.wild.step === 'stamp', 'the weighing to end'); await page.waitForTimeout(500); await shot('weighed');
  console.log(`        Florence: ${await wild(() => window.wild.florence())}`);
  { const c = await wild(() => window.wild.check()); for (const t of Object.keys(c.nets)) if (c.nets[t] !== Math.round(c.shown[t]) || c.steps[t] !== Math.abs(c.nets[t])) problems.push(`after weighing, ${t}: board ${c.nets[t]}, height ${c.shown[t]}, markers ${c.steps[t]}`);
    const said = await wild(() => window.wild.florence()); if (!said.includes(c.words.split('.')[0])) problems.push('Florence does not say what the board shows'); }
  // (backlog plan 12.3) the board's words are held with "Next" before Florence asks for the stamp
  await click(fr.locator('[data-instruct="hold"]'), 'Next, after the board\'s words'); await page.waitForTimeout(800); await shot('florence-asks-for-the-stamp'); console.log(`        Florence: ${await wild(() => window.wild.florence())}`);
  // one machine answer not to trust, and the card that shows why (if the child's own record has no reason for the pike, another slip)
  const tries = [['pike', [3]], ['report', [3, 5, 6, 8, 9, 10]], ['tracker', [5]], ['buoy', [8, 6]], ['meadow', [9]]]; let stamped = false;
  for (const [slip, ks] of tries) {
    await drag(fr.locator('.tool.stamp'), fr.locator(`[data-slip="${slip}"]`), `the stamp to ${slip}`); await page.waitForTimeout(300);
    if ((await step()) !== 'reason') { console.log(`        Florence: ${await wild(() => window.wild.florence())}`); continue; }
    await shot('stamped');
    for (const k of ks) { if (!(await wild((c) => !!window.wild.board().pins[c], k))) continue; await click(card(k), `card ${k} as the reason`); await page.waitForTimeout(500);
      if ((await step()) === 'reason') { console.log(`        Florence: ${await wild(() => window.wild.florence())}`); await page.waitForTimeout(700); continue; } stamped = true; break; }
    if (stamped) { await shot('the-reason'); break; } }
  if (!stamped) problems.push('no slip could be stamped with a reason');
  // the detective's pin
  await drag(fr.locator('.tool.pin'), fr.locator('.theory[data-theory="weed"] .tcard'), 'the pin to the carpet weed theory'); await shot('pinned-the-theory');
  // the case report (../../game/PART-2-PLAN.md section 5): one slip by two clicks, one by a drag; with --again the unknown slip is first put on another line and sent back
  await click(button('Write the case report'), 'Write the case report'); await until(() => window.wild.step === 'report', 'the case report'); await page.waitForTimeout(900); await shot('the-case-report');
  { const slip = (k) => fr.locator(`.rslip[data-slip-row="${k}"]`).first(), row = (k) => fr.locator(`.rplace[data-row="${k}"]`); if (AGAIN) { await click(slip('unknown'), 'the unknown slip'); await click(row('worked'), 'the middle line'); await page.waitForTimeout(1100); await shot('the-slip-is-sent-back'); console.log(`        Florence: ${await wild(() => window.wild.florence())}`); }
    await click(slip('seen'), 'the seen slip'); await click(row('seen'), 'the first line'); await page.waitForTimeout(700); await drag(slip('worked'), row('worked'), 'the worked-out slip to the middle line'); await page.waitForTimeout(700); await click(slip('unknown'), 'the unknown slip'); await click(row('unknown'), 'the last line'); }
  await until(() => window.wild.step === 'ready', 'the report to be done'); await page.waitForTimeout(700); await shot('the-report-is-folded'); console.log(`        Florence: ${await wild(() => window.wild.florence())}`); if ((await wild(() => window.wild.report.sentBack)) !== (AGAIN ? 1 : 0)) problems.push('the count of slips sent back is wrong');
  // present
  await click(button('Present the case'), 'Present the case'); await page.waitForTimeout(1500); await shot('the-camera-turns');
  await until(() => window.wild.step === 'result' && window.wild.ranger() !== '', 'the case to be read', 20000); await page.waitForTimeout(1200); await shot('the-case');
  console.log(`        Florence: ${await wild(() => window.wild.florence())}`); console.log(`        Ranger: ${(await wild(() => window.wild.ranger())).replace(/\s+/g, ' ')}`);
  const tall = await wild(() => window.wild.people()); console.log(`        people, pixels tall: ${Object.entries(tall).map(([k, v]) => `${k} ${v.tall}`).join(', ')}`);
  const hasNext = await button(NEXT).count(), hasMap = await button('Go to the reserve map').count();
  console.log(`        the last button says "${hasNext ? NEXT : hasMap ? 'Go to the reserve map' : '?'}" (expected "${NEXT}", from ?next=)`); if (!hasNext) problems.push('the last button does not carry ?next=');
  await click(button(NEXT), NEXT); await page.waitForTimeout(600); await shot('after-the-last-button');
  const msgs = await page.evaluate(() => window.msgs); console.log(`        frame messages: ${JSON.stringify(msgs)}`);
  if (!msgs.some((m) => m.wildlife === 'end' && m.part === '5-the-case-board')) problems.push('no end message'); if (!msgs.some((m) => m.wildlife === 'next' && m.part === '5-the-case-board')) problems.push('no next message');
  const rec = await wild(() => window.wild.record()); console.log(`        record: ${rec}`);
  const counts = await wild(() => window.wild.counts); console.log(`        counts: presses that only move on ${counts.moveOn}, decisions ${counts.decisions}, longest wait ${counts.longestWait} s, first action ${counts.firstAction} s`);
  console.log(`        decisions: ${(await wild(() => window.wild.decisions)).join('; ')}`);
  console.log(`        a careful play of this path took ${secs()} s with the script's own pauses`);
  // the contact sheet
  const cols = 4, tw = 400, th = Math.round(tw * H / W), rows = Math.ceil(shots.length / cols);
  const imgs = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(out, f)).toString('base64')}"><figcaption>${f.replace('.jpg', '')}</figcaption></figure>`).join('');
  const sheet = await browser.newPage({ viewport: { width: cols * (tw + 12) + 12, height: rows * (th + 34) + 12 } });
  await sheet.setContent(`<style>body{margin:0;padding:6px;background:#2b2b2b;display:grid;grid-template-columns:repeat(${cols},${tw}px);gap:12px;font:600 13px system-ui;color:#eee}figure{margin:0}img{width:${tw}px;height:${th}px;display:block}figcaption{padding:3px 0}</style>${imgs}`);
  await sheet.waitForTimeout(300); const sf = path.join(out, `${tag}sheet.jpg`); await sheet.screenshot({ path: sf, type: 'jpeg', quality: 82, fullPage: true });
  if (!tag && !OUTN) fs.copyFileSync(sf, path.join(here, 'pictures', 'sheet.jpg'));
  console.log(`sheet: ${sf}`);
} catch (e) { problems.push(`stopped: ${e.message.split('\n')[0]}`); }
finally { await browser.close(); srv.close(); }
console.log(errors.length ? `PAGE ERRORS: ${errors.join(' / ')}` : 'no page errors');
console.log(problems.length ? `PROBLEMS: ${problems.join(' / ')}` : 'no problems');
