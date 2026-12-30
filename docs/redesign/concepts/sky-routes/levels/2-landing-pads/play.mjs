// Plays Landing Pads from start to finish on the sample path of BRIEF.md and saves a picture of every step in pictures/play/.
// The pads are moved with real mouse presses, moves and releases, as a child would drag them.
//   node play.mjs                    the sample path (sites 1, 5 and 8, then 1, 6 and 3), pictures in pictures/play/
//   node play.mjs --again            the same with one more try (site 7 in place of site 6) and "Second try" shown again, pictures in pictures/play-again/
//   node play.mjs --sites 247        a second check: the pads go to these three sites, the parcels are sent once, and the result rows are printed (pictures/sites-247/)
//   node play.mjs --market           market day (Part 2, stage 3): sites 1, 3 and 6 are kept, "Plan again for market day", site 6 moved to 7, sent, shown beside the first try, and kept
//   --out <folder>                   saves the pictures of a run in another folder
//   --size 1024x768 or --size 1280x680 changes the size of the pictures, --speed 2 plays the animations faster
//   node play.mjs --at "name::at=result&pads=158::5000" ...   single pictures of later steps, saved in pictures/check/, each with a check of the fit
// It serves docs/redesign on port 8823 and uses the pre-installed Playwright Chromium with software WebGL. It prints one line for each picture and every page error,
// and at the end the four counts and the record skyroutes.v1.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const PORT = +(process.argv.includes('--port') ? process.argv[process.argv.indexOf('--port') + 1] : process.env.PORT || 8823);
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), opt = (name, d) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : d; }, speed = +opt('--speed', 1), single = args.includes('--at'), again = args.includes('--again'), sitesArg = opt('--sites', ''), [W, H] = opt('--size', '1280x720').split('x').map(Number);
const marketRun = args.includes('--market');
const out = opt('--out', '') ? opt('--out', '') : sitesArg ? `pictures/sites-${sitesArg}` : again ? 'pictures/play-again' : speed < 1 ? 'pictures/moments' : 'pictures/play';   // --speed 0.25 plays in slow motion, to catch the short moments of Part B in pictures/moments/
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const URL = `http://localhost:${PORT}/concepts/sky-routes/levels/2-landing-pads/index.html`; let errors = 0, n = 0;
const open = async (query) => { const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(300000); p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  await p.addInitScript(() => { try { localStorage.removeItem('skyroutes.discovery.v1'); localStorage.setItem('skyroutes.v1', JSON.stringify({ colour: 'orange' })); } catch (e) { /* no record */ } }); await p.goto(`${URL}?fx=on&${query}`); await p.waitForFunction(() => window.sky && window.sky.step, null, { timeout: 300000 }); return p; };
// what is cut or too small: any text under 14 px, anything in the band or a sign that leaves the window, and any button of the list of tries that is cut
const fitCheck = (p) => p.evaluate(() => { const bad = [], vw = innerWidth, vh = innerHeight;
  for (const el of document.querySelectorAll('.band *, .plate, .top *')) { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); if (!r.width || cs.display === 'none' || el.closest('.plate[style*="display: none"]')) continue;
    const own = [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()); if (own && parseFloat(cs.fontSize) < 14) bad.push(`small ${cs.fontSize}: ${el.textContent.trim().slice(0, 40)}`);
    if (own && (r.right > vw + 1 || r.bottom > vh + 1 || r.left < -1)) bad.push(`outside: ${el.textContent.trim().slice(0, 40)}`);
    if (own && el.scrollWidth > el.clientWidth + 2 && cs.overflow !== 'visible' && !el.classList.contains('chips')) bad.push(`cut: ${el.textContent.trim().slice(0, 40)}`); }
  const box = document.querySelector('.chips'); if (box) { const c = box.getBoundingClientRect(); for (const q of box.querySelectorAll('.trybtn')) { const t = q.getBoundingClientRect(); if (t.bottom > c.top + 1 && t.top < c.bottom - 1 && (t.top < c.top - 3 || t.bottom > c.bottom + 1 || t.right > c.right + 1)) bad.push(`try button cut: ${q.textContent}`); } }
  const v = document.getElementById('view').getBoundingClientRect(); return { view: `${Math.round(v.width)}x${Math.round(v.height)}`, bad }; });
// before each picture: Florence's words have finished fading in (decision 6)
const wordsReady = (p) => p.waitForFunction(() => { const b = document.getElementById('say'); return b && !b.querySelector('.ghost') && (b.textContent.trim() || !b.offsetParent) && b.getAnimations({ subtree: true }).every((a) => a.playState !== 'running'); }, null, { timeout: 20000 }).catch(() => console.log('   (words still fading)'));
const save = async (p, dir, name, noWait) => { if (!noWait) await wordsReady(p); fs.mkdirSync(path.join(here, dir), { recursive: true }); const file = path.join(here, dir, `${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84, timeout: 240000 }); console.log(`${dir}/${name}.jpg`, fs.statSync(file).size, 'bytes', await p.evaluate(() => window.sky.step)); };

if (single) { for (const a of args.slice(args.indexOf('--at') + 1).filter((q) => q.includes('::'))) { const [name, query, ms = 5000] = a.split('::'); const p = await open(query); await p.waitForTimeout(+ms); await save(p, opt('--out', 'pictures/check'), name); if (args.includes('--where')) console.log('   where', JSON.stringify(await p.evaluate(() => window.sky.where && window.sky.where()))); const f = await fitCheck(p); console.log('   fit', f.view, f.bad.length ? f.bad.join(' | ') : 'nothing cut or small'); if (args.includes('--measure')) console.log('   sizes', JSON.stringify(await p.evaluate(() => { const h = (q) => [...document.querySelectorAll(q)].map((e) => Math.round(e.getBoundingClientRect().height)); const out = [...document.querySelectorAll('.wk')].filter((w) => w.getBoundingClientRect().right > w.closest('.rrow').getBoundingClientRect().right - 6).map((w) => w.textContent); return { band: h('.band'), flo: h('.flo'), say: h('.say'), rows: h('.rrow'), side: h('.side'), btns: h('.side .btns'), tried: h('.tried'), walkOut: out }; }))); await p.close(); } }
else {
  const p = await open(`speed=${speed}${marketRun ? '&at=result&pads=136' : ''}`), shot = async (name, ms = 1200) => { await p.waitForTimeout(ms / Math.min(1, speed)); const fig = /close|lean/.test(name) ? JSON.stringify(await p.evaluate(() => window.sky.figPx())) : ''; const t = Date.now(); await save(p, out, `${String(++n).padStart(2, '0')}-${name}`); if (fig) console.log('   figures in pixels', fig, 'picture took', Date.now() - t, 'ms'); };
  const spot = (name) => p.evaluate((q) => window.sky.spot(q), name), step = (name) => p.waitForFunction((s) => window.sky.step === s, name);
  const press = (words) => p.click(`button:text-is("${words}")`);
  // a real drag: press on the pad, move in small steps, and let go over the site. `hold` takes a picture while the pad is still held
  // the camera holds still while a pad is held (the second played review); the place to let go is still looked up again on the way, as a child's eye would follow it
  const still = () => p.waitForFunction(() => window.sky.camStill(), null, { timeout: 240000 });
  const drag = async (from, to, hold) => { await still(); const [x0, y0] = await spot(from); await p.mouse.move(x0, y0); await p.mouse.down(); await p.mouse.move(x0 + 4, y0 - 4, { steps: 2 });
    let at = [x0 + 4, y0 - 4]; for (let i = 0; i < 4; i++) { const [x1, y1] = await spot(to); await p.mouse.move(x1, y1, { steps: i ? 4 : 12 }); at = [x1, y1]; await p.waitForTimeout(220 / Math.min(1, speed)); }
    if (hold) await shot(hold, 300); await p.mouse.up(); await p.waitForTimeout(400); };
  // a click on a pad's 'Send parcels here' button sends its parcels; the camera then pushes in, holds and comes back, and the next pad is sent once it is back
  const send = async (site) => { const n = +site.replace('site', '');
    for (let k = 0; k < 20; k++) { await still(); await p.waitForTimeout(600); const q = await p.evaluate((m) => window.sky.sendPx(m), n); if (!q) { await p.waitForTimeout(500); continue; } const [x, y] = q; await p.mouse.click(x, y);
      try { await p.waitForFunction((q) => window.sky.sentSites().includes(q), n, { timeout: 8000 }); return; } catch (e) { console.log(`   the click on ${site} did not send its parcels; clicking again (${k + 1})`, JSON.stringify(await p.evaluate(([cx, cy]) => { const el = document.elementFromPoint(cx, cy); return { under: el ? `${el.tagName}.${el.className}` : null, state: window.sky.state && window.sky.state() }; }, [x, y]))); } } };
  const rows = async (label) => { const r = await p.evaluate(() => [...document.querySelectorAll('.rrow')].map((q) => `${q.querySelector('b').textContent}: ${q.querySelector('p').textContent} [${q.querySelector('.mark').getAttribute('aria-label')}]`)); console.log(`   ${label}`); for (const q of r) console.log(`     ${q}`); return r; };
  const signs = () => p.evaluate(() => [...document.querySelectorAll('.plate.nb')].map((q) => q.textContent).join('; '));
  await shot('opening', 4000);
  if (marketRun) {
    await press('Keep these pads'); await step('built'); await shot('built-with-market-button', 7000); await press('Plan again for market day'); await step('send'); await shot('market-day-opens', 3500); console.log('   signs:', await signs(), '| Florence:', await p.evaluate(() => document.getElementById('say').textContent)); { const f = await fitCheck(p); console.log('   fit', f.view, f.bad.join(' | ') || 'nothing cut or small'); } console.log('   clashes', JSON.stringify(await p.evaluate(() => window.sky.clashes())));
    await drag('site6', 'site7', 'market-pad-held'); await shot('market-pad-moved', 2500); console.log('   signs:', await signs(), '| Florence:', await p.evaluate(() => document.getElementById('say').textContent));
    for (const q of ['site1', 'site7', 'site3']) await send(q); await shot('market-sending', 1500); await step('result'); await shot('market-result', 2500); await rows('market day'); console.log('   Florence:', await p.evaluate(() => document.getElementById('say').textContent)); { const f = await fitCheck(p); console.log('   fit', f.view, f.bad.join(' | ') || 'nothing cut or small'); }
    await press('First try'); await shot('ordinary-try-shown', 2500); await rows('the first try, on an ordinary day'); await press('Second try'); await shot('market-try-shown-again', 2000); await press('Keep these pads'); await step('built'); await shot('built-again', 7000);
  } else if (sitesArg) {   // the second check: other sites, one sending, and the rows printed
    const [a, b, c] = sitesArg.split('').map((d) => `site${d}`); await drag('tray0', a); await drag('tray1', b); await drag('tray2', c); console.log('   signs:', await signs()); await shot('placed', 800);
    for (const q of [a, b, c]) { await p.evaluate(() => window.sky.holdClose(true)); await send(q); await shot(`close-${q}-held`, 1300); await p.evaluate(() => window.sky.holdClose(false)); } await shot('sending', 1500); await step('result'); await shot('result', 1500); await rows(`result for sites ${sitesArg}`);
  } else {
    for (const k of ['teacher', 'ranger']) { await p.click(`.askb[data-k="${k}"]`, { force: true }); await p.waitForTimeout(1200); } await shot('two-people-heard', 300);   // pads.people
    // a press on a pad, caught at once: the swell and the ring of sparks; then the same press becomes the first drag
    { const [x0, y0] = await spot('tray0'), [x1, y1] = await spot('site1'); await p.mouse.move(x0, y0); await p.mouse.down(); await save(p, out, `${String(++n).padStart(2, '0')}-press-swell-sparks`, true);
      await p.mouse.move(x0 + 4, y0 - 4, { steps: 2 }); await p.mouse.move(x1, y1, { steps: 12 }); for (let i = 0; i < 3; i++) { await p.waitForTimeout(220 / Math.min(1, speed)); const [x2, y2] = await spot('site1'); await p.mouse.move(x2, y2, { steps: 4 }); } await p.mouse.up(); }
    await shot('first-pad-lean-walk-draws', 900); console.log('   signs:', await signs()); await drag('tray1', 'site5', 'second-pad-held'); await drag('tray2', 'site8'); console.log('   signs:', await signs()); await shot('three-placed', 800);
    await p.evaluate(() => window.sky.holdClose(true)); await send('site1'); await shot('close-landing-dust-lights-held', 1050); await p.evaluate(() => window.sky.holdClose(false));; await shot('sent-hill-top-back', 2600);
    await p.evaluate(() => window.sky.holdClose(true)); await send('site5'); await shot('close-herons-fly-up-held', 2300); await p.evaluate(() => window.sky.holdClose(false));; await shot('sent-lake-jetty-back', 3000); await p.evaluate(() => window.sky.holdClose(true)); await send('site8'); await shot('close-old-town-ears-held', 2200); await p.evaluate(() => window.sky.holdClose(false));; await shot('sent-old-town-lane', 6500);
    await step('result'); await save(p, out, `${String(++n).padStart(2, '0')}-rows-arriving`, true); await shot('result-first-try', 1500); await rows('first try');
    await press('Move the pads and try again'); await step('send');
    // a wrong drop: the pad let go where it does not fit springs back
    { const [x0, y0] = await spot('site8'), [x1, y1] = await p.evaluate(() => window.sky.spotAt(-6, 0, 40)); await p.mouse.move(x0, y0); await p.mouse.down(); await p.mouse.move(x0 + 4, y0 - 4, { steps: 2 }); await p.mouse.move(x1, y1, { steps: 10 }); await p.mouse.up(); await save(p, out, `${String(++n).padStart(2, '0')}-wrong-drop-springs-back`, true); await p.waitForTimeout(600); }
    await drag('site5', 'site6'); await drag('site8', 'site3'); console.log('   signs:', await signs()); await shot('pads-moved', 800);
    const t0 = Date.now(); await send('site1'); await p.evaluate(() => window.sky.holdClose(true)); await send('site6'); await shot('close-lakeside-again-held', 1100); await p.evaluate(() => window.sky.holdClose(false));; await send('site3'); await shot('sent-all-three-again', 1000);
    await step('result'); console.log('   the second sending took', Date.now() - t0, 'ms on this machine, with one stop for a picture'); await save(p, out, `${String(++n).padStart(2, '0')}-good-wave`, true); await shot('result-second-try', 1500); await rows('second try');
    if (again) {
      await press('Move the pads and try again'); await step('send'); await drag('site6', 'site7'); await shot('again-market-hall', 800);
      await send('site1'); await p.evaluate(() => window.sky.holdClose(true)); await send('site7'); await shot('again-close-market-hall-held', 1100); await p.evaluate(() => window.sky.holdClose(false));; await send('site3'); await step('result'); await shot('again-result-third-try', 1500); await rows('third try');
      await press('Second try'); await shot('again-second-try-shown', 2000); await rows('second try shown again');
    }
    await press('Keep these pads'); await step('built'); /* a picture takes 4 to 8 seconds here, longer than the whole 3.2-second move, so the three pictures of the move are drawn and held at fixed points of it
       with window.sky.diveAt (their names say 'held'); then the move is let go to finish, and the last picture is taken after the parcel is collected */
    await p.waitForFunction(() => window.sky.diveAt); for (const [name, k] of [['built-rise-held', 0.3], ['built-over-the-roofs-held', 0.6], ['built-dive-down-held', 0.85]]) { await p.evaluate((q) => window.sky.diveAt(q), k); await shot(name, 300); }
    await p.evaluate(() => window.sky.diveAt(null)); await shot('built-end', 8000);
  }
  console.log('counts', JSON.stringify(await p.evaluate(() => window.sky.counts)));
  console.log('discoveries earned:', await p.evaluate(() => Object.keys((JSON.parse(localStorage.getItem('skyroutes.discovery.v1') || '{}').got) || {}).join(', ') || 'none')); 
  console.log('record skyroutes.v1:', await p.evaluate(() => window.sky.record())); const f = await fitCheck(p); console.log('   fit at the end', f.view, f.bad.length ? f.bad.join(' | ') : 'nothing cut or small'); await p.close(); }
console.log(errors ? `${errors} page errors` : 'no page errors'); await browser.close(); srv.close(); process.exit(errors ? 1 : 0);
