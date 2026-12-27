// Plays Sky Rules from start to finish on the sample path of BRIEF.md and saves a picture of every step in pictures/play/.
// The squares are painted and rubbed out with real mouse presses, moves and releases, and the knob of the gap is dragged with the mouse, as a child would.
//   node play.mjs                    the sample path, pictures in pictures/play/
//   node play.mjs --again            the same, and before keeping: "First test" shown again, "Third test" shown again, and a press on a square that cannot be painted (pictures/play-again/)
//   node play.mjs --vary             the second check: from the kept rules of the sample path, one rule at a time is changed with the mouse (other squares, the gap, the heights),
//                                    each is tested, and the numbers of each result are printed beside those of the sample rules (pictures/vary/)
//   node play.mjs --feel             the pictures of Part B of LOOK-AND-FEEL-UPGRADE.md, at a slowed speed (--speed, 0.3 unless given), in pictures/feel/
//   --size 1024x768 or --size 1280x680 changes the size of the pictures, --speed 2 plays the animations faster
//   node play.mjs --at "name::at=result&paint=4.7&gap=1&heights=1::5000" ...   single pictures, saved in pictures/check/, each with a check of the fit
// It serves docs/redesign on port 8824 and uses the pre-installed Playwright Chromium with software WebGL. It prints one line for each picture and every page error,
// and at the end the four counts and the record skyroutes.v1.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PORT = 8824;
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), opt = (name, d) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : d; }, speed = +opt('--speed', 1), single = args.includes('--at'), again = args.includes('--again'), vary = args.includes('--vary'), feel = args.includes('--feel'), [W, H] = opt('--size', '1280x720').split('x').map(Number);
const out = feel ? 'pictures/feel' : vary ? 'pictures/vary' : again ? 'pictures/play-again' : 'pictures/play';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const URL = `http://localhost:${PORT}/concepts/sky-routes/levels/3-sky-rules/index.html`; let errors = 0, n = 0;
const open = async (query) => { const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(300000); p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  await p.addInitScript(() => { try { localStorage.removeItem('skyroutes.discovery.v1'); localStorage.setItem('skyroutes.v1', JSON.stringify({ colour: 'orange', pads: [1, 3, 6] })); } catch (e) { /* no record */ } }); await p.goto(`${URL}?fx=on&${query}`); await p.waitForFunction(() => window.sky && window.sky.step, null, { timeout: 120000 }); return p; };
// what is cut or too small: any text under 14 px, anything in the band or a sign that leaves the window, and any button of the list of tests that is cut
const fitCheck = (p) => p.evaluate(() => { const bad = [], vw = innerWidth, vh = innerHeight;
  for (const el of document.querySelectorAll('.band *, .plate, .top *')) { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); if (!r.width || cs.display === 'none' || cs.visibility === 'hidden' || el.closest('.plate[style*="display: none"]')) continue;
    const own = [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()); if (own && parseFloat(cs.fontSize) < 14) bad.push(`small ${cs.fontSize}: ${el.textContent.trim().slice(0, 40)}`);
    if (own && (r.right > vw + 1 || r.bottom > vh + 1 || r.left < -1 || r.top < -1)) bad.push(`outside: ${el.textContent.trim().slice(0, 40)}`);
    if (own && el.scrollWidth > el.clientWidth + 2 && cs.overflow !== 'visible' && !el.classList.contains('chips')) bad.push(`cut: ${el.textContent.trim().slice(0, 40)}`);
    if (own) { const rg = document.createRange(); rg.selectNodeContents(el); const t = rg.getBoundingClientRect(); if (t.width && (t.left < r.left - 2 || t.right > r.right + 2)) bad.push(`words spill out: ${el.textContent.trim().slice(0, 40)}`); }
    if (own && el.scrollHeight > el.clientHeight + 2 && cs.overflow === 'hidden' && !el.classList.contains('chips')) bad.push(`cut below: ${el.textContent.trim().slice(0, 40)}`); }
  const box = document.querySelector('.chips'); if (box) { const c = box.getBoundingClientRect(); for (const q of box.querySelectorAll('.trybtn')) { const t = q.getBoundingClientRect(); if (t.bottom > c.top + 1 && t.top < c.bottom - 1 && (t.top < c.top - 3 || t.bottom > c.bottom + 1 || t.right > c.right + 1)) bad.push(`test button cut: ${q.textContent}`); } }
  const v = document.getElementById('view').getBoundingClientRect(); return { view: `${Math.round(v.width)}x${Math.round(v.height)}`, bad }; });
const save = async (p, dir, name) => { fs.mkdirSync(path.join(here, dir), { recursive: true }); const file = path.join(here, dir, `${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84, timeout: 240000 }); console.log(`${dir}/${name}.jpg`, fs.statSync(file).size, 'bytes', await p.evaluate(() => window.sky.step)); };
const summary = (t) => t && `paint ${t.rules.painted.map((c) => c.join('.')).join(',') || 'none'}, gap ${t.rules.gap}, heights ${t.rules.heights}: flown ${JSON.stringify(t.flown)}, close calls ${t.closeCalls}, on time ${t.onTime}, late [${t.late}], head-on ${t.headOn}, waves ${t.waves.join('/')} s, pins ${t.pins}, marks ${t.marks.join(' ')}`;

if (single) { for (const a of args.slice(args.indexOf('--at') + 1).filter((q) => q.includes('::'))) { const [name, query, ms = 5000] = a.split('::'); const p = await open(query); await p.waitForTimeout(+ms); await save(p, 'pictures/check', name); const f = await fitCheck(p); console.log('   fit', f.view, f.bad.length ? f.bad.join(' | ') : 'nothing cut or small'); await p.close(); } }
else {
  const p = await open(`speed=${vary ? 4 : feel ? +opt('--speed', 0.3) : speed}`), shot = async (name, ms = 1200) => { await p.waitForTimeout(ms); await save(p, out, `${String(++n).padStart(2, '0')}-${name}`); };
  const step = (name) => p.waitForFunction((q) => window.sky.step === q, name);
  const press = async (words) => { await p.click(`button:text-is("${words}")`); await p.waitForTimeout(250); };
  const spot = (i, j) => p.evaluate(([a, b]) => window.sky.cellSpot(a, b), [i, j]);
  const fit = async (label) => { const f = await fitCheck(p); console.log(`   fit ${label}`, f.view, f.bad.length ? f.bad.join(' | ') : 'nothing cut or small'); };
  // painting: a press on the first square, small moves across the others, and a release, as a child drags across the town
  const paint = async (...cells) => { const pts = []; for (const [i, j] of cells) pts.push(await spot(i, j)); await p.mouse.move(pts[0][0], pts[0][1]); await p.mouse.down();
    for (const [x, y] of pts.slice(1)) await p.mouse.move(x, y, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(350); };
  // the gap: the yellow knob is pressed and dragged along the track to the stop of that gap, then let go
  const dragGap = async (g) => { const sl = await p.locator('.slider').boundingBox(), k = await p.locator('.slider .knob').boundingBox(), to = { 1: 0.166, 5: 0.5, 20: 0.834 }[g];
    await p.mouse.move(k.x + k.width / 2, k.y + k.height / 2); await p.mouse.down(); await p.mouse.move(sl.x + sl.width * to, sl.y + sl.height / 2, { steps: 12 }); await p.mouse.up(); await p.waitForTimeout(300); };
  const heights = async (h) => { await p.click(`.pick[data-h="${h}"]`); await p.waitForTimeout(300); };
  const count = () => p.evaluate(() => document.querySelector('.rule .count span').textContent);
  // the three waves: each is held 3 seconds in for its picture, and the next is sent with its button
  const waves = async (label) => { await p.evaluate(() => window.sky.hold(3)); await press('Send the first 3 flights'); await step('test');
    for (const [w, words] of [[1, 'Send the next 3 flights'], [2, 'Send the last 2 flights'], [3, null]]) { await p.waitForFunction(() => window.sky.heldAt === 3); if (label) await shot(`${label}-wave-${w}`, 400); if (words) await press(words); }
    await p.evaluate(() => window.sky.hold(null)); await step('result'); };
  const result = async (label) => { const t = await p.evaluate(() => window.sky.test()); console.log(`   ${label}: ${summary(t)}`); return t; };
  // the waves played through without holds, pressing each next-wave button; at the first moment of each kind in want the short effects are frozen for a picture
  const playWaves = async (want) => { for (const [k, ms] of want) await p.evaluate(([a, b]) => window.sky.freezeOn(a, b), [k, ms]); await press('Send the first 3 flights'); await shot('camera-move-into-the-test', 500);
    const left = new Map(want);
    for (;;) { const st = await p.evaluate(() => ({ step: window.sky.step, frozen: window.sky.frozen, k: window.sky.frozenFor }));
      if (st.frozen) { const k = st.k;
        if (k === 'landing') {   // a landing is pictured only when its dust is in the picture and no sign lies over it; otherwise the next landing is waited for
          const d = await p.evaluate(() => { const q = window.sky.lastDust, v = document.getElementById('c').getBoundingClientRect(); if (!q) return null; const [x, y] = q, el = document.elementFromPoint(x, y); return { at: q, seen: x > v.left + 60 && x < v.right - 60 && y > v.top + 90 && y < v.bottom - 40 && el && el.tagName === 'CANVAS' }; });
          console.log('    landing dust at screen and world', JSON.stringify(d));
          if (!d || !d.seen) { await p.evaluate(([a, b]) => { window.sky.unfreeze(); window.sky.freezeOn(a, b); }, ['landing', left.get('landing')]); continue; } }
        left.delete(k); await shot(`moment-${k}`, 0); await p.evaluate(() => window.sky.unfreeze()); continue; }
      if (st.step === 'result') break;
      for (const words of ['Send the next 3 flights', 'Send the last 2 flights']) { const b = p.locator(`button:text-is("${words}")`); if (await b.count() && await b.isVisible() && await b.isEnabled()) await b.click(); }
      await p.waitForTimeout(80); } };
  if (feel) {   // Part B: each picture is taken at its moment, at a slowed speed, with the short effects frozen while the picture is taken
    { const q = await open(`speed=${+opt('--speed', 0.3)}&veil=hold`); await save(q, out, `${String(++n).padStart(2, '0')}-fade-in-held-at-sky-blue`); await q.evaluate(() => { window.sky.unveil(); });
      await q.waitForTimeout(220); await q.evaluate(() => { for (const a of document.getAnimations()) a.pause(); }); await save(q, out, `${String(++n).padStart(2, '0')}-fade-in-half-way`); await q.close(); }
    await p.waitForTimeout(4000); const [x, y] = await spot(4, 7); await p.mouse.move(x, y, { steps: 4 }); await p.evaluate(() => window.sky.freezeOn('press', 450)); await p.mouse.down();
    await p.waitForFunction(() => window.sky.frozen); await shot('press-sparks-and-glass-rising', 0); await p.evaluate(() => window.sky.unfreeze()); await p.mouse.up();
    await shot('glass-risen', 3000); await heights(2); await shot('heights-shimmer', 600); await heights(1);
    await playWaves([['close', 1100], ['dance', 600], ['area', 700], ['cut', 0], ['landing', 1200]]); await shot('result-rows-arriving', 350); await shot('result-rows-all-in', 1500);
    await press('Change my rules and test again'); await step('build'); await shot('camera-move-back-to-the-cards', 500);
    await paint([10, 3], [11, 3]); await paint([10, 7], [11, 7]); await dragGap(5); await heights(2); await shot('rules-of-the-third-test', 1500);
    await p.evaluate(() => window.sky.freezeOn('lightwave', 1300)); await playWaves([['landing', 1200], ['turned', 200]]); await p.waitForFunction(() => window.sky.frozen, null, { timeout: 600000 }); await shot('light-wave-from-the-sky-tower', 0); await p.evaluate(() => window.sky.unfreeze());
    await press('Keep these rules'); await step('end'); await shot('end-ribbons-hanging', 3000);
    console.log('moments', (await p.evaluate(() => window.sky.moments)).join(' '));
  } else if (vary) {   // the second check: other rules, played with the mouse, each compared with the kept rules of the sample path
    await paint([4, 7]); await paint([10, 3], [11, 3]); await paint([10, 7], [11, 7]); await dragGap(5); await heights(2); console.log('   ', await count()); await waves(null); const base = await result('sample rules (the third test)'); await shot('sample-rules', 800);
    const tries = [['two squares of the aeroplanes rubbed out', async () => { await paint([10, 7], [11, 7]); }],
      ['the gap set back to 1', async () => { await dragGap(1); }], ['everyone at one height', async () => { await heights(1); }],
      ['other squares: a wall of no-fly squares across the middle of the town', async () => { await paint([6, 5], [6, 6], [6, 7], [6, 8]); }]];
    // each change starts again from the sample rules: "First test" shows them, and "Change my rules and test again" brings them back to the cards
    let differ = 0; for (const [label, change] of tries) { await press('First test'); await press('Change my rules and test again'); await step('build'); await change(); console.log('   ', await count()); await waves(null); const t = await result(label);
      const same = JSON.stringify({ ...t, rules: 0, florence: 0 }) === JSON.stringify({ ...base, rules: 0, florence: 0 }); if (!same) differ++; console.log(`     ${same ? 'THE SAME as the sample rules' : 'different from the sample rules'}`); await shot(label.split(':')[0].replace(/\W+/g, '-'), 800); }
    console.log(`   ${differ} of ${tries.length} changed rules gave a different result`);
  } else {
    await shot('opening', 4000); await fit('of the opening');
    await p.evaluate(() => window.sky.hold(4)); await press('Send one sky taxi with no rules'); await p.waitForFunction(() => window.sky.heldAt === 4); await shot('one-sky-taxi-4-seconds', 400); await p.evaluate(() => window.sky.hold(null));
    await paint([4, 7]); console.log('   ', await count()); await shot('school-painted', 800);
    await waves('first-test'); await shot('result-first-test', 1500); await result('first test');
    const pin = await p.locator('.plate.pin').first().boundingBox(); await p.mouse.click(pin.x + pin.width / 2, pin.y + pin.height / 2); await shot('pin-open', 600);
    await press('Change my rules and test again'); await step('build');
    await paint([10, 3], [11, 3]); await paint([10, 7], [11, 7]); await paint([7, 6], [7, 7]); await paint([8, 6], [8, 7]); await dragGap(20); await heights(2); console.log('   ', await count()); await shot('second-rules', 800); await fit('of the build step');
    await waves('second-test'); await shot('result-second-test', 1500); await result('second test');
    await press('Change my rules and test again'); await step('build');
    await paint([7, 6], [7, 7]); await paint([8, 6], [8, 7]); await dragGap(5); console.log('   ', await count()); await shot('third-rules', 800);
    await waves('third-test'); await shot('result-third-test', 1500); await result('third test'); await fit('of the result');
    if (again) {
      await press('First test'); await shot('again-first-test-shown', 1200); await result('first test shown again');
      await press('Third test'); await shot('again-third-test-shown', 1200);
    }
    await press('Keep these rules'); await step('end'); await shot('end-start', 1500); await shot('end-later', 6000); await fit('of the end');
    if (again) { const q = await open('speed=1'); const [x, y] = await q.evaluate(() => window.sky.cellSpot(10, 5)); await q.mouse.click(x, y); await q.waitForTimeout(600); await save(q, out, `${String(++n).padStart(2, '0')}-again-square-that-cannot-be-painted`); await q.close(); }
  }
  console.log('counts', JSON.stringify(await p.evaluate(() => window.sky.counts)));
  console.log('discoveries earned:', await p.evaluate(() => Object.keys((JSON.parse(localStorage.getItem('skyroutes.discovery.v1') || '{}').got) || {}).join(', ') || 'none')); 
  console.log('record skyroutes.v1:', await p.evaluate(() => window.sky.record())); await p.close(); }
console.log(errors ? `${errors} page errors` : 'no page errors'); await browser.close(); srv.close(); process.exit(errors ? 1 : 0);
