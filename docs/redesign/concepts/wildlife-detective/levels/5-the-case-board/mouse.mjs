// Plays the whole of The Case Board with real pointer events only (the pointer travels in at least ten steps; every press is a down, a move and
// an up), at 1280 by 720 and again at 1024 by 768. Every kind of drag in the level is made at both sizes: a card on to each of the six strips,
// a pinned card back to the tray, a pinned card from one strip to another, the stamp on to a slip, the pin on to a theory card, and the placed pin
// on to another theory; and the same things by two clicks. It also answers Florence's one question with "No", chooses a reason that does not
// hold and then one that does, lifts a stamp off, weighs again after moving a card (and checks that the words, the markers and the heights agree),
// presents the case with the pin on a theory that is not the highest, moves the pin and presents again. Then it plays once carelessly at
// 1280 by 720: drops in empty places, drops on the wrong things, quick short moves, double clicks, clicks on the people and the room.
// A picture is saved at every press and every release, into pictures/mouse/. An action that does not do what it should is counted as failed.
//   node mouse.mjs [--only 1280x720|1024x768|careless]
// It serves docs/redesign on port 8826 and stops the server at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PORT = 8826, BASE = `http://localhost:${PORT}`, LEVEL = '/concepts/wildlife-detective/levels/5-the-case-board/index.html';
const args = process.argv.slice(2), only = (() => { const i = args.indexOf('--only'); return i >= 0 ? args[i + 1] : null; })();
const srv = http.createServer((rq, r) => { const f = path.join(root, decodeURIComponent(rq.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const out = path.join(here, 'pictures', 'mouse'); fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--use-gl=angle', '--ignore-gpu-blocklist'] });
const report = [];

async function run(W, H, careless) {
  const name = careless ? 'careless' : `${W}x${H}`, errors = [], failed = [], small = []; let actions = 0, pic = 0;
  for (const f of fs.readdirSync(out)) if (f.startsWith(`${name}-`)) fs.unlinkSync(path.join(out, f));
  const page = await browser.newPage({ viewport: { width: W, height: H } }); page.setDefaultTimeout(60000);
  page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
  await page.goto(`${BASE}${LEVEL}?plain`); await page.evaluate(() => { try { localStorage.removeItem('wildlife.v1'); } catch (e) { /* none */ } });
  await page.goto(`${BASE}${LEVEL}?fx=on&ready`); await page.waitForFunction(() => window.wild && window.wild.ready, null, { timeout: 90000 }); await page.waitForTimeout(800);
  const wild = (fn, a) => page.evaluate(fn, a), step = () => wild(() => window.wild.step);
  const snap = async (what) => { pic++; await page.screenshot({ path: path.join(out, `${name}-${String(pic).padStart(3, '0')}-${what}.jpg`), type: 'jpeg', quality: 70 }); };
  const box = async (sel) => { const b = await page.locator(sel).first().boundingBox(); if (!b) throw new Error(`${sel} not on screen`); return b; };
  const mid = (b, dy) => [b.x + b.width / 2, b.y + (dy == null ? b.height / 2 : Math.min(dy, b.height / 2))];
  const glide = (x, y, steps = 12) => page.mouse.move(x, y, { steps: Math.max(10, steps) });
  const down = async (what) => { await page.mouse.down(); await page.waitForTimeout(70); await snap(`press-${what}`); };
  const up = async (what) => { await page.mouse.up(); await page.waitForTimeout(380); await snap(`release-${what}`); };
  // one action: do it, then check what should now be true; a failure is counted and the run goes on
  const act = async (what, fn, ok) => { actions++; try { await fn(); await page.waitForTimeout(250); if (ok && !(await ok())) failed.push(what); } catch (e) { failed.push(`${what} (${e.message.split('\n')[0]})`); } };
  const drag = async (from, to, what, dy = 50) => { const a = mid(await box(from)); await glide(a[0], a[1]); await page.waitForTimeout(120); await down(what);
    await page.mouse.move(a[0] + 9, a[1] + 5, { steps: 3 }); const t = mid(await box(to), dy); await glide(t[0], t[1], 16); await page.waitForTimeout(140); await up(what); };
  const tap = async (sel, what) => { const a = mid(await box(sel)); await glide(a[0], a[1]); await page.waitForTimeout(110); await down(what); await page.mouse.move(a[0] + 1, a[1], { steps: 1 }); await up(what); };
  const tapAt = async (x, y, what) => { await glide(x, y); await page.waitForTimeout(90); await down(what); await up(what); };
  const btn = (label) => `#tray button:has-text("${label}"), .tray button:has-text("${label}"), button:has-text("${label}")`;
  const pinOf = (k) => wild((n) => window.wild.board().pins[n] || null, k);
  const isPin = (k, where) => async () => { const p = await pinOf(k); if (where === 'tray') return !p; const [t, s] = where.split(':'); return p && p.theory === t && p.strip === s; };
  const card = (k) => `button.ecard[data-card="${k}"]`, strip = (k) => `[data-drop="${k}"]`;
  const agree = async (when) => { const c = await wild(() => window.wild.check()); for (const t of Object.keys(c.nets)) if (c.nets[t] !== Math.round(c.shown[t]) || c.steps[t] !== Math.abs(c.nets[t])) failed.push(`${when}: ${t} board ${c.nets[t]}, height ${c.shown[t]}, markers ${c.steps[t]}`);
    const said = await wild(() => window.wild.florence()); if (!said.includes(c.words.split('.')[0])) failed.push(`${when}: Florence's words do not match the board`); };
  const tallEnough = async (when, min) => { const p = await wild(() => window.wild.people()); for (const [k, v] of Object.entries(p)) if (v.x > 0 && v.x < W && v.tall < min) small.push(`${when}: ${k} ${v.tall} px`); };
  const waitStep = async (s, ms = 12000) => { const end = Date.now() + ms; while (Date.now() < end) { if ((await step()) === s) return true; await page.waitForTimeout(120); } return false; };

  if (!careless) {
    await tallEnough('at the board', 170);
    // every strip, by dragging
    await act('card 1 on hunter Fits', () => drag(card(1), strip('hunter:fits'), 'card1-hunter-fits'), isPin(1, 'hunter:fits'));
    await act('card 2 on hunter Does not fit', () => drag(card(2), strip('hunter:not'), 'card2-hunter-not'), isPin(2, 'hunter:not'));
    await act('card 3 on pipe Fits', () => drag(card(3), strip('pipe:fits'), 'card3-pipe-fits'), isPin(3, 'pipe:fits'));
    await act('card 4 on pipe Does not fit', () => drag(card(4), strip('pipe:not'), 'card4-pipe-not'), isPin(4, 'pipe:not'));
    await act('card 5 on weed Fits', () => drag(card(5), strip('weed:fits'), 'card5-weed-fits'), isPin(5, 'weed:fits'));
    await act('card 6 on weed Does not fit', () => drag(card(6), strip('weed:not'), 'card6-weed-not'), isPin(6, 'weed:not'));
    // by two clicks
    await act('card 7 on weed Fits by two clicks', async () => { await tap(card(7), 'card7-take'); await tap(strip('weed:fits'), 'weed-fits-strip'); }, isPin(7, 'weed:fits'));
    // a pinned card back to the tray, and pinned again
    await act('card 4 back to the tray', () => drag(card(4), strip('tray'), 'card4-tray', 30), isPin(4, 'tray'));
    await act('card 4 on pipe Does not fit again', () => drag(card(4), strip('pipe:not'), 'card4-pipe-not-again'), isPin(4, 'pipe:not'));
    // a pinned card from one strip to another
    await act('card 6 from weed Does not fit to weed Fits', () => drag(card(6), strip('weed:fits'), 'card6-move'), isPin(6, 'weed:fits'));
    await act('card 8 on weed Fits', () => drag(card(8), strip('weed:fits'), 'card8-weed-fits'), isPin(8, 'weed:fits'));
    // a pinned card back to the tray by two clicks
    await act('card 8 to the tray by two clicks', async () => { await tap(card(8), 'card8-take'); await tap(strip('tray'), 'tray'); }, isPin(8, 'tray'));
    await act('card 8 on weed Fits again', () => drag(card(8), strip('weed:fits'), 'card8-again'), isPin(8, 'weed:fits'));
    // weigh: card 1 on the hunter's "Fits" makes Florence ask once; the answer is "No"
    await act('Weigh the theories', () => tap(btn('Weigh the theories'), 'weigh'), async () => (await step()) === 'ask');
    await act('No, leave it there', () => tap(btn('No, leave it there'), 'no-leave-it'), () => waitStep('stamp'));
    await page.waitForTimeout(400); await snap('weighed'); await agree('after weighing');
    // move a card after weighing and weigh again: the words, the markers and the heights must agree again
    await act('card 2 from hunter Does not fit to hunter Fits after weighing', () => drag(card(2), strip('hunter:fits'), 'card2-after'), isPin(2, 'hunter:fits'));
    await act('Weigh again', () => tap(btn('Weigh again'), 'weigh-again'), () => waitStep('stamp'));
    await page.waitForTimeout(400); await agree('after weighing again');
    // the stamp: a slip by dragging, a wrong reason, a right reason; lift it off; another slip by two clicks
    await act('the stamp on the Tracker slip', () => drag('.tool.stamp', '[data-slip="tracker"]', 'stamp-tracker', 30), async () => (await step()) === 'reason');
    await act('a reason that does not hold', () => tap(card(1), 'reason-wrong'), async () => (await step()) === 'reason' && /does not tell us/.test(await wild(() => window.wild.florence())));
    await page.waitForTimeout(900);
    await act('card 5 as the reason', () => tap(card(5), 'reason-5'), async () => (await wild(() => window.wild.board().stamps.tracker?.reason)) === 5);
    await act('lift the stamp off', () => tap('[data-slip="tracker"] .lift', 'lift-off'), async () => !(await wild(() => window.wild.board().stamps.tracker)));
    await act('the stamp on the pike slip by two clicks', async () => { await tap('.tool.stamp', 'stamp-take'); await tap('[data-slip="pike"]', 'pike-slip'); }, async () => (await step()) === 'reason');
    await act('card 3 as the reason', () => tap(card(3), 'reason-3'), async () => (await wild(() => window.wild.board().stamps.pike?.reason)) === 3);
    // the pin: by two clicks on the hunter theory, which is not the highest
    await act('the pin on the hunter theory by two clicks', async () => { await tap('.tool.pin', 'pin-take'); await tap('.theory[data-theory="hunter"] .tcard', 'hunter-card'); }, async () => (await wild(() => window.wild.board().pinTheory)) === 'hunter');
    await act('Present the case', () => tap(btn('Present the case'), 'present'), () => waitStep('result'));
    await page.waitForTimeout(1800); await snap('case-with-the-pin-on-a-lower-theory'); await tallEnough('presenting', 220);
    await act('Move my pin', () => tap(btn('Move my pin'), 'move-my-pin'), async () => { await page.waitForTimeout(1200); return ['ready', 'choose'].includes(await step()); });
    await act('the placed pin dragged to the carpet weed theory', () => drag('.dpin', '.theory[data-theory="weed"] .tcard', 'pin-to-weed', 30), async () => (await wild(() => window.wild.board().pinTheory)) === 'weed');
    await act('Present the case again', () => tap(btn('Present the case'), 'present-again'), () => waitStep('result'));
    await page.waitForTimeout(1500); await snap('case-again');
    await act('Back to the board', () => tap(btn('Back to the board'), 'back'), async () => { await page.waitForTimeout(1200); return (await step()) === 'ready'; });
    await act('Present the case a third time', () => tap(btn('Present the case'), 'present-third'), () => waitStep('result'));
    await page.waitForTimeout(1500);
    await act('Go to the reserve map', () => tap(btn('Go to the reserve map'), 'map'), async () => JSON.parse(await wild(() => window.wild.record())).board?.presented === true);
  } else {
    // careless: drops in empty places and on the wrong things, quick short moves, double clicks, clicks on the people and the room
    const room = async () => { await tapAt(W * 0.05, H * 0.45, 'person-left'); await tapAt(W * 0.96, H * 0.5, 'person-right'); await tapAt(W * 0.5, 30, 'ceiling'); };
    await act('clicks on the people and the room', room, async () => (await step()) === 'pin');
    await act('a card dropped in an empty place goes back', async () => { const a = mid(await box(card(1))); await glide(a[0], a[1]); await down('card1-careless'); await glide(W * 0.5, 40); await up('card1-nowhere'); }, isPin(1, 'tray'));
    await act('a card dropped on a slip goes back', () => drag(card(2), '[data-slip="pike"]', 'card2-on-slip'), isPin(2, 'tray'));
    await act('a double click on a card does not break anything', async () => { const a = mid(await box(card(3))); await glide(a[0], a[1]); await page.mouse.dblclick(a[0], a[1]); await page.waitForTimeout(300); await snap('dblclick'); await page.mouse.click(W * 0.5, 40); }, async () => ['pin'].includes(await step()));
    // quick short moves: ten steps only, dropped a little off the strip's middle
    for (const [k, where] of [[1, 'hunter:not'], [2, 'hunter:fits'], [3, 'hunter:not'], [5, 'weed:fits'], [6, 'weed:fits'], [9, 'weed:fits']]) await act(`card ${k} quickly on ${where}`, async () => { const a = mid(await box(card(k))); await glide(a[0], a[1], 10); await down(`quick-${k}`); const t = await box(strip(where)); await glide(t.x + t.width * 0.8, t.y + t.height * 0.85, 10); await up(`quick-${k}`); }, isPin(k, where));
    await act('Weigh the theories', () => tap(btn('Weigh the theories'), 'weigh'), () => waitStep('stamp'));
    await act('the stamp dropped on a theory card goes back', () => drag('.tool.stamp', '.theory[data-theory="pipe"] .tcard', 'stamp-on-theory', 30), async () => (await step()) === 'stamp');
    await act('the stamp dropped in the room goes back', async () => { const a = mid(await box('.tool.stamp')); await glide(a[0], a[1]); await down('stamp-careless'); await glide(W * 0.03, H * 0.3); await up('stamp-nowhere'); }, async () => (await step()) === 'stamp');
    await act('the stamp on the meadow slip', () => drag('.tool.stamp', '[data-slip="meadow"]', 'stamp-meadow', 30), async () => ['reason', 'stamp', 'choose'].includes(await step()));
    if ((await step()) === 'reason') await act('card 9 as the reason', () => tap(card(9), 'reason-9'), async () => (await step()) === 'choose');
    await act('the pin dropped in an empty place goes back', async () => { const a = mid(await box('.tool.pin')); await glide(a[0], a[1]); await down('pin-careless'); await glide(W * 0.97, H * 0.62); await up('pin-nowhere'); }, async () => (await step()) === 'choose');
    await act('the pin on the carpet weed theory', () => drag('.tool.pin', '.theory[data-theory="weed"] .tcard', 'pin-weed', 30), async () => (await step()) === 'ready');
    await act('Present the case, pressed twice quickly', async () => { const a = mid(await box(btn('Present the case'))); await glide(a[0], a[1]); await page.mouse.dblclick(a[0], a[1]); }, () => waitStep('result'));
    await page.waitForTimeout(1500); await snap('careless-case');
    await act('Go to the reserve map', () => tap(btn('Go to the reserve map'), 'map'), async () => JSON.parse(await wild(() => window.wild.record())).board?.presented === true);
  }
  const counts = await wild(() => window.wild.counts);
  await page.close();
  report.push({ name, actions, failed, errors, small, counts, pictures: pic });
}

try {
  if (!only || only === '1280x720') await run(1280, 720, false);
  if (!only || only === '1024x768') await run(1024, 768, false);
  if (!only || only === 'careless') await run(1280, 720, true);
} finally { await browser.close(); srv.close(); }
for (const r of report) {
  console.log(`${r.name}: ${r.actions} actions, ${r.failed.length} failed, ${r.pictures} pictures; counts ${JSON.stringify(r.counts)}`);
  for (const f of r.failed) console.log(`   FAILED: ${f}`); for (const s of r.small) console.log(`   TOO SMALL: ${s}`); for (const e of r.errors) console.log(`   PAGE ERROR: ${e}`);
  console.log(r.failed.length * 5 > r.actions ? '   more than one action in five failed: the level is not finished' : '   no more than one action in five failed');
}
