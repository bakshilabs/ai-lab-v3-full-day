// Plays the closing of Sky Routes on the sample path of BRIEF.md and saves a picture of every step in pictures/play/.
//   node play.mjs                         the sample path with ?record=sample, then one picture of the rule book with ?record=poor
//   node play.mjs --compare               the same screens with the two check records side by side, saved in pictures/compare/
//   node play.mjs --seg                   the two pieces the joined game opens (seg=debrief and seg=farewell), and their messages
//   node play.mjs --frame                 the last screen inside a frame: checks the last button and the messages to the joined game
//   node play.mjs --at "name::query::ms"  single pictures (name :: the page's query :: how long to wait), saved in pictures/check/
//   node play.mjs --feel                  the pictures for the checklist of Part B (LOOK-AND-FEEL-UPGRADE.md), saved in pictures/feel/
//   --size 1024x768 changes the size of the pictures, --speed 3 plays the animations faster, --port changes the port (8827)
// It serves docs/redesign and uses the pre-installed Playwright Chromium with software WebGL. It prints one line for each picture, a line on
// fit for each picture (the smallest text on show, and whether the rule book or anything in the band is cut), every page error, the four counts and the record.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const args = process.argv.slice(2), opt = (name, d) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : d; }, PORT = +opt('--port', 8827), speed = +opt('--speed', 1), [W, H] = opt('--size', '1280x720').split('x').map(Number);
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const URL = `http://localhost:${PORT}/concepts/sky-routes/levels/6-closing/index.html`; let errors = 0, n = 0;
const open = async (query) => { const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(240000); p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  await p.addInitScript(() => { try { localStorage.removeItem('skyroutes.v1'); } catch (e) { /* no record */ } }); const t0 = Date.now(); await p.goto(`${URL}?fx=on&${/(^|&)speed=/.test(query) ? '' : `speed=${speed}&`}${query}`); await p.waitForFunction(() => window.ready && window.sky && window.sky.step, null, { timeout: 300000 }); p.t0 = Date.now() - t0; return p; };
// the smallest text on show, whether the rule book is inside the picture, and whether anything in the band or over the picture is cut
const fitOf = (p) => p.evaluate(() => { const view = document.getElementById('view').getBoundingClientRect(), app = document.querySelector('.app').getBoundingClientRect(); let small = 99, smallText = '', cut = [];
  for (const el of document.querySelectorAll('.app *')) { if (el.closest('[hidden]') || el.closest('svg')) continue; const own = [...el.childNodes].some((t) => t.nodeType === 3 && t.textContent.trim()); if (!own) continue; const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none' || el.offsetParent === null && cs.position !== 'fixed') continue;
    const fs = parseFloat(cs.fontSize); if (fs < small) { small = fs; smallText = el.textContent.trim().slice(0, 40); }
    if (el.scrollWidth > el.clientWidth + 2 && cs.overflow !== 'visible') cut.push(el.textContent.trim().slice(0, 30));
    const r = el.getBoundingClientRect(); if (r.bottom > app.bottom + 1 || r.right > app.right + 1 || r.left < app.left - 1) cut.push('outside: ' + el.textContent.trim().slice(0, 30)); }
  const book = document.querySelector('.book'), br = book && book.getBoundingClientRect();
  return { smallest: small, smallText, cut, book: book ? { top: Math.round(br.top - view.top), bottom: Math.round(br.bottom - view.top), view: Math.round(view.height), inside: br.top >= view.top - 1 && br.bottom <= view.bottom + 1, k: getComputedStyle(book).getPropertyValue('--k'), width: Math.round(br.width), lineSize: parseFloat(getComputedStyle(book.querySelector('ol li')).fontSize) } : null }; });
const save = async (p, dir, name) => { fs.mkdirSync(path.join(here, dir), { recursive: true }); const file = path.join(here, dir, `${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84, timeout: 180000 });
  const f = await fitOf(p); console.log(`${dir}/${name}.jpg`, fs.statSync(file).size, 'bytes', await p.evaluate(() => window.sky.step), '| smallest text', f.smallest, `"${f.smallText}"`, f.cut.length ? `| CUT ${JSON.stringify(f.cut)}` : '| nothing cut', f.book ? `| book ${JSON.stringify(f.book)}` : ''); };
const press = (p, words) => p.click(`button:text-is("${words}")`, { force: true });
const ring = (p, k) => p.click(`.ring[data-k="${k}"]`, { force: true });
async function drag(p, card, box) { const a = await p.locator(`.wcard[data-card="${card}"]`).boundingBox(), b = await p.locator(`.dbox[data-box="${box}"]`).boundingBox();
  await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down(); await p.mouse.move(a.x + a.width / 2 + 10, a.y + a.height / 2 + 10, { steps: 2 }); await p.mouse.move(b.x + b.width / 2, b.y + b.height * 0.6, { steps: 10 }); await p.mouse.up(); }
// Florence's three questions, answered as she is looking for (the third button, the middle card, the first button)
async function questions(p) { await press(p, "Florence's three questions"); for (const [k, i] of [[1, 2], [2, 1], [3, 0]]) { await p.waitForFunction((q) => window.sky.step === `q${q}`, k); await p.waitForTimeout(900); await p.locator('.dq-ans').nth(i).click({ force: true }); await p.waitForTimeout(1500); await press(p, k < 3 ? 'Next question' : 'Go on'); } }

if (args.includes('--seg')) {
  // one piece of the closing inside a frame, as the joined game opens it, and the message it ends with: debrief ends with "asked", farewell with "next"
  for (const seg of ['debrief', 'farewell']) { const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(240000); p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); });
    await p.goto(`http://localhost:${PORT}/concepts/sky-routes/levels/6-closing/BRIEF.md`).catch(() => {}); await p.setContent(`<body style="margin:0"><iframe style="border:0;width:${W}px;height:${H}px" src="${URL}?fx=on&speed=${speed}&record=sample&next=${encodeURIComponent('Back to the town map')}&seg=${seg}"></iframe><script>window.msgs=[];addEventListener('message',(e)=>msgs.push(e.data&&e.data.skyRoutes));</script></body>`);
    let g = null; for (let i = 0; i < 600 && !(g && await g.evaluate(() => window.ready && window.sky && window.sky.step).catch(() => false)); i++) { await p.waitForTimeout(500); g = p.frames().find((x) => x.url().includes('6-closing/index.html')); }
    const go = (w) => g.click(`button:text-is("${w}")`, { force: true }), at = (s) => g.waitForFunction((q) => window.sky.step === q, s); fs.mkdirSync(path.join(here, 'pictures/check'), { recursive: true }); const pic = (name) => p.screenshot({ path: path.join(here, 'pictures/check', `seg-${name}.jpg`), type: 'jpeg', quality: 84, timeout: 180000 });
    if (seg === 'debrief') { console.log('the debrief piece begins at', await g.evaluate(() => window.sky.step)); await g.evaluate(() => 0); await go('Next'); await at('who'); for (const [c, b] of [[1, 'people'], [2, 'people'], [3, 'people'], [4, 'autopilot'], [5, 'autopilot']]) { await g.click(`.wcard[data-card="${c}"]`, { force: true }); await g.click(`.dbox[data-box="${b}"]`, { force: true }); await p.waitForTimeout(900); }
      await g.waitForSelector('button:text-is("Next")'); await go('Next'); await at('debrief'); await go("Florence's three questions"); await at('q1'); await go('Skip the questions'); await at('asked'); await p.waitForTimeout(1200); await pic('debrief-end'); await go('Go on'); }
    else { await g.waitForSelector('.ring[data-k="drone"]'); await p.waitForTimeout(1500); await pic('farewell'); await g.click('.ring[data-k="drone"]', { force: true }); await at('end'); await p.waitForTimeout(1000); await pic('farewell-end'); await go('Back to the town map'); }
    await p.waitForTimeout(800); const got = (await p.evaluate(() => window.msgs)).filter(Boolean), last = seg === 'debrief' ? 'asked' : 'next'; console.log(`messages of ${seg}: ${got.join(', ')}`, got.includes(last) ? '' : `WRONG: no "${last}"`); await p.close(); }
} else if (args.includes('--at')) {
  for (const a of args.slice(args.indexOf('--at') + 1).filter((q) => q.includes('::'))) { const [name, query, ms = 5000] = a.split('::'); const p = await open(query); await p.waitForTimeout(+ms); await save(p, 'pictures/check', name); await p.close(); }
} else if (args.includes('--frame')) {
  // the last screen inside a frame, as the joined game shows it: the last button must be the joined game's own, never "Play again",
  // and the messages "end" and "next" must reach the page around it
  const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(240000); p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); });
  await p.goto(`http://localhost:${PORT}/concepts/sky-routes/levels/6-closing/BRIEF.md`).catch(() => {});
  await p.setContent(`<body style="margin:0"><iframe id="f" style="border:0;width:${W}px;height:${H}px" src="${URL}?fx=on&speed=${speed}&record=sample&at=farewell&next=${encodeURIComponent('Go to Robot Farm')}"></iframe><script>window.msgs=[];addEventListener('message',(e)=>msgs.push(e.data));</script></body>`);
  const f = p.frameLocator('#f'), fr = () => p.frames().find((x) => x.url().includes('6-closing/index.html'));
  await p.waitForFunction(() => true); for (let i = 0; i < 600 && !(fr() && await fr().evaluate(() => window.ready && window.sky && window.sky.step === 'farewell').catch(() => false)); i++) await p.waitForTimeout(500);
  await p.waitForTimeout(4000); await f.locator('.ring[data-k="drone"]').click({ force: true }); await p.waitForTimeout(1500);
  const labels = await f.locator('.tray button').allTextContents(); console.log('buttons in the frame:', JSON.stringify(labels), labels.includes('Play again') ? 'WRONG: "Play again" shows' : '("Play again" does not show)');
  await p.waitForTimeout(8000); console.log('messages after the drone has gone:', JSON.stringify(await p.evaluate(() => window.msgs)));
  await f.locator('button', { hasText: 'Go to Robot Farm' }).click({ force: true }); await p.waitForTimeout(800); console.log('messages after the last button:', JSON.stringify(await p.evaluate(() => window.msgs)));
  fs.mkdirSync(path.join(here, 'pictures/check'), { recursive: true }); await p.screenshot({ path: path.join(here, 'pictures/check/frame-end.jpg'), type: 'jpeg', quality: 84, timeout: 180000 }); console.log('pictures/check/frame-end.jpg');
} else if (args.includes('--feel')) {
  // one picture or more for each line of Part B's checklist; the pictures are taken as fast as the software renderer allows, so a moment can be late
  // the page's own animations (sparks, the book's cover and lines) are held at a chosen moment for the picture, then let go again, because the software renderer is too slow to catch them
  const p = await open('record=sample'), now = (name) => save(p, 'pictures/feel', name), held = async (name, ms) => { await p.evaluate((m) => { for (const a of document.getAnimations()) { const tg = a.effect.target, quick = !!a.effect.pseudoElement || (tg && tg.classList && (tg.classList.contains('spark') || tg.classList.contains('dust'))); if (!quick && (a.playState !== 'running' || a.effect.getComputedTiming().iterations === Infinity)) continue; a.pause(); a.currentTime = Math.min(m, (a.effect.getComputedTiming().endTime || m)); } }, ms); await now(name); await p.evaluate(() => { for (const a of document.getAnimations()) if (a.playState === 'paused') a.play(); }); }, at = async (name, ms) => { await p.waitForTimeout(ms); await now(name); };
  // for these pictures only, sparks and rings of dust stay on the page 15 seconds longer (the software renderer can take several seconds to save a picture), so that a held picture can show them
  await p.evaluate(() => { const r = Element.prototype.remove; Element.prototype.remove = function () { if (this.classList && (this.classList.contains('spark') || this.classList.contains('dust'))) { setTimeout(() => r.call(this), 15000); return; } return r.call(this); }; });
  await now('01-first-picture-from-sky-blue');
  await at('02-night', 3500); await at('03-night-later', 900); await at('04-night-later', 900);
  await p.hover('.ring[data-k="zone"]', { force: true }); await at('05-ring-hover', 300);
  await ring(p, 'pad'); await p.waitForFunction(() => document.querySelector('.spark')); await held('06-ring-press-sparks', 150); await at('07-sign-open', 900);
  await ring(p, 'flight'); await at('08-flight-sign', 900);
  await press(p, 'Open my rule book'); await held('09-book-cover-opening', 330); await held('10-book-lines-writing', 1150); await at('11-book-open', 2600);
  await press(p, 'Next'); await held('12-book-closing', 170); await at('13-cards', 1600);
  { const a = await p.locator('.wcard[data-card="1"]').boundingBox(), b = await p.locator('.dbox[data-box="people"]').boundingBox();
    await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down(); await p.mouse.move(a.x + a.width / 2 + 10, a.y + a.height / 2 - 10, { steps: 2 }); await p.mouse.move(b.x + b.width / 2, b.y + b.height * 0.6, { steps: 8 });
    await now('14-drag-over-box'); await p.mouse.up(); await p.waitForFunction(() => document.querySelector('.wcard.land')); await held('15-drop-dust', 140); await p.waitForTimeout(600); }
  { const a = await p.locator('.wcard[data-card="2"]').boundingBox(); await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down(); await p.mouse.move(a.x + a.width / 2 + 20, a.y - 40, { steps: 3 }); await p.mouse.move(W / 2, 120, { steps: 6 });
    await now('16-drag-away-from-boxes'); await p.mouse.up(); await now('17-wrong-drop-springs-back'); await p.waitForTimeout(700); }
  await drag(p, 4, 'people'); await at('18-card-4-sliding', 900); await p.waitForFunction(() => document.querySelector('.wcard[data-slid]')); await held('18b-card-4-lands-with-dust', 140);   await drag(p, 2, 'people'); await p.waitForTimeout(500); await drag(p, 3, 'people'); await p.waitForTimeout(500); await p.evaluate(() => { window.sky.freezeWave = 0.3; }); await drag(p, 5, 'autopilot');
  await p.waitForSelector('button:text-is("Next")'); await at('19-wave-of-light', 400); await p.evaluate(() => { window.sky.freezeWave = 0.62; }); await at('20-wave-later', 300); await p.evaluate(() => { window.sky.freezeWave = null; window.sky.hideWave(); }); await p.waitForSelector('button:text-is("Next")'); await at('21-all-placed', 800);
  await press(p, 'Next');
  await p.waitForFunction(() => document.querySelector('.ring[data-k="drone"]')); await at('23-hill', 1200);
  await p.hover('.ring[data-k="drone"]', { force: true }); await at('24-drone-hover', 500);
  await ring(p, 'drone'); await p.waitForFunction(() => document.querySelector('.spark')); await held('25-drone-press-sparks', 150); await at('26-drone-going', 2500);
  await p.waitForFunction(() => window.sky.step === 'end', null, { timeout: 120000 }); await now('27-drone-is-a-star'); await at('28-farm-lights-answer', 2200);
  console.log('counts', JSON.stringify(await p.evaluate(() => window.sky.counts))); await p.close();
  // the glide to the hill lasts 2.5 seconds, which the software renderer cannot catch half-way, so it is played once more at a sixteenth of its speed (?speed is for checking only)
  { const q = await open('record=sample&at=farewell&speed=0.06'); await q.waitForFunction(() => window.sky.step === 'farewell'); await q.waitForTimeout(3000); await save(q, 'pictures/feel', '22-glide-half-way'); await q.close(); }
} else if (args.includes('--compare')) {
  // the same screens for the two check records, so that the differences can be seen side by side
  for (const rec of ['sample', 'poor']) {
    const p = await open(`record=${rec}`), shot = async (name, ms = 1500) => { await p.waitForTimeout(ms); await save(p, 'pictures/compare', `${rec}-${name}`); };
    await shot('1-night', 4000);
    for (const k of ['pad', 'zone', 'flight', 'depot', 'hospital']) { if (await p.locator(`.ring[data-k="${k}"]`).count()) { await ring(p, k); await shot(`2-sign-${k}`, 1200); } else console.log(`${rec}: no ${k} ring, as the brief says`); }
    await p.close(); { const g = await open(`record=${rec}&at=debrief`); await g.waitForTimeout(3200); await save(g, 'pictures/compare', `${rec}-3-book`); await g.close(); }
    const q = await open(`record=${rec}&at=farewell`); await q.waitForFunction(() => document.querySelector('.ring[data-k="drone"]')); await q.waitForTimeout(1500); await save(q, 'pictures/compare', `${rec}-4-hill`); await q.close();
  }
} else {
  const p = await open('record=sample'), shot = async (name, ms = 1500) => { await p.waitForTimeout(ms); await save(p, 'pictures/play', `${String(++n).padStart(2, '0')}-${name}`); };
  const firstAction = 0;
  await shot('night', 4000);
  await ring(p, 'pad'); await shot('pad-ring-sign', 1200);
  await ring(p, 'flight'); await shot('first-flight-sign', 1200);
  await press(p, 'Next'); await shot('cards', 1500);
  await drag(p, 1, 'people'); await p.waitForTimeout(600);
  await drag(p, 4, 'people'); await p.waitForTimeout(500); await shot('card-4-in-people', 100); await p.waitForTimeout(2400 / speed); await shot('card-4-slid-across', 300);
  await drag(p, 2, 'people'); await p.waitForTimeout(500); await drag(p, 3, 'people'); await p.waitForTimeout(500); await drag(p, 5, 'autopilot');
  await p.waitForSelector('button:text-is("Next")'); await shot('all-five-placed', 1200);
  await press(p, 'Next'); await shot('rule-book', 3200);
  await questions(p); await p.waitForFunction(() => document.querySelector('.ring[data-k="drone"]')); await shot('hill', 1500);
  await ring(p, 'drone'); await shot('drone-at-2-seconds', 2000 / speed - 400 > 0 ? 2000 / speed - 400 : 100);
  await p.waitForFunction(() => window.sky.step === 'end', null, { timeout: 120000 }); await shot('end', 1500);
  console.log('counts', JSON.stringify({ ...(await p.evaluate(() => window.sky.counts)), firstAction }), `(the page was ready ${(p.t0 / 1000).toFixed(1)} s after it was opened on this machine)`);
  console.log('record written:', await p.evaluate(() => localStorage.getItem('skyroutes.v1'))); await p.close();
  const q = await open('record=poor&at=debrief'); await q.waitForTimeout(3000); await save(q, 'pictures/play', `${String(++n).padStart(2, '0')}-poor-rule-book`); await q.close();
}
console.log(errors ? `${errors} page errors` : 'no page errors'); await browser.close(); srv.close(); process.exit(errors ? 1 : 0);
