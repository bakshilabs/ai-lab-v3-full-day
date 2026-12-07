// Plays The Whole Picture only with real pointer events (moves, presses and releases at places on the screen; no clicks on elements by script),
// once carefully at 1280 by 720, once carefully at 1024 by 768, and once carelessly at 1280 by 720. It saves a picture at every press and release
// in pictures/mouse/, makes a contact sheet of each pass there (sheet-<pass>.jpg), and prints page errors, the record and the four counts of each pass.
// node mouse.mjs [careful|small|careless] (all three when none is named). It serves docs/redesign on port 8825 and stops the server at the end.
import fs from 'fs'; import path from 'path';
import { here, BASE, LEVEL, serve, launch, args, player, sheet } from './drive.mjs';
const out = path.join(here, 'pictures', 'mouse'); fs.mkdirSync(out, { recursive: true });
const PASSES = { careful: [1280, 720], small: [1024, 768], careless: [1280, 720] }, want = args.filter((a) => PASSES[a]);
const srv = await serve(), browser = await launch();
try {
  for (const pass of (want.length ? want : Object.keys(PASSES))) {
    for (const f of fs.readdirSync(out)) if (f.startsWith(`${pass}-`)) fs.unlinkSync(path.join(out, f));
    const [W, H] = PASSES[pass], page = await browser.newPage({ viewport: { width: W, height: H } }); page.setDefaultTimeout(120000);
    const errors = [], shots = []; let n = 0;
    page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
    const snap = async (what) => { const f = `${pass}-${String(++n).padStart(3, '0')}-${what}.jpg`; await page.screenshot({ path: path.join(out, f), type: 'jpeg', quality: 70 }); shots.push(f); };
    await page.goto(`${BASE}${LEVEL}?fx=on&ready&speed=2`); await page.evaluate(() => { try { localStorage.removeItem('wildlife.v1'); } catch (e) { /* none */ } });
    await page.goto(`${BASE}${LEVEL}?fx=on&ready&speed=2`);
    const P = player(page, snap), t0 = Date.now();
    const at = (x, z, y) => P.world(x, z, y), tag = (k) => page.locator(`.ptag[data-patch="${k}"]`);
    await P.ready('platform');
    const d = await page.evaluate(() => window.wild.debug().drone);
    if (pass === 'careless') { await P.clickAt([W * 0.85, H * 0.3], 'sky'); await P.clickAt([W * 0.5, H - 60], 'band'); }
    await P.clickAt(await at(d[0], d[2], d[1] + 0.1), 'drone');
    if (pass === 'careless') { await page.waitForTimeout(800); await P.clickAt([W * 0.5, H * 0.4], 'during-rise'); }
    await P.ready('layers');
    const sw = page.locator('.lay');
    if (pass === 'careless') { await P.click(sw.nth(3), 'air-first'); await P.click(sw.nth(3), 'air-off'); await P.click(sw.nth(3), 'air-on'); await P.click(sw.nth(1), 'ripple'); await P.click(sw.nth(0), 'cameras'); await P.click(sw.nth(2), 'water'); }
    else for (let i = 0; i < 4; i++) await P.click(sw.nth(i), `switch-${i}`);
    await P.ready('patches');
    if (pass === 'careless') {   // the wood and the meadow first, straight on to the pool, the wrong name, then the right one
      await P.click(tag('wood'), 'wood'); await P.ready('low'); await P.click(P.button('Back up'), 'back'); await P.ready('patches');
      await P.click(tag('meadow'), 'meadow'); await P.ready('low'); await P.click(P.button('Back up'), 'back'); await P.ready('patches');
      await P.click(tag('pool'), 'pool'); await P.ready('low'); await P.click(P.button('Meadow grass'), 'wrong-label'); await P.ready();
      await P.click(P.button('Reeds'), 'wrong-label-2'); await P.ready(); await P.click(P.button('Carpet weed on water'), 'label'); await P.ready();
    } else {
      await P.click(tag('pipe'), 'pipe'); await P.ready('low'); await P.click(P.button('Back up'), 'back'); await P.ready('patches');
      await P.click(tag('pool'), 'pool'); await P.ready('low'); await P.click(P.button('Carpet weed on water'), 'label'); await P.ready();
    }
    await P.click(P.button('Back up'), 'back'); await P.ready('ring');
    if (pass === 'careless') {
      // dropped on the band: the ring goes back to its plate; then placed with two clicks; moved with two clicks on the grip; resized with two clicks on the handle
      await P.drag(await P.centre(page.locator('.ringplate')), [W * 0.4, H - 80], 'ring-dropped-on-band'); await P.ready('ring');
      await P.clickAt(await P.centre(page.locator('.ringplate')), 'plate-click'); await P.clickAt(await at(30, -30), 'land-click'); await P.ready();
      await P.clickAt(await P.svgCentre('#ringsvg .grip'), 'grip-click'); await P.clickAt(await at(0, 15), 'grip-land'); await P.ready();   // the ring's centre goes where the second click lands
      await P.clickAt(await P.svgCentre('#ringsvg .handle'), 'handle-click'); { const r = await P.ring(); await P.clickAt(await at(r.x - 13, r.z + 12), 'handle-land'); } await P.ready();
      const lit = await page.evaluate(() => Object.values(window.wild.threads).filter(Boolean).length);
      if (lit < 4) await P.sizeRingTo(18, 'ring-size');
    } else {
      await P.drag(await P.centre(page.locator('.ringplate')), await at(13.2, -21.2), 'ring-on'); await P.ready();
      await P.moveRingTo(0, 15, 'ring-move'); await P.sizeRingTo(17.5, 'ring-size');
    }
    await P.ready('dates');
    const dates = page.locator('.datep');
    if (pass === 'careless') { for (const i of [2, 0, 2, 1, 0]) await P.click(dates.nth(i), `date-${i}`); }
    else for (let i = 0; i < 3; i++) await P.click(dates.nth(i), `date-${i}`);
    await P.ready('arrow');
    if (pass === 'careless') { await P.click(page.locator('.arrowp[data-dir="west"]'), 'arrow-west'); await P.ready('result'); await P.click(page.locator('.arrowp[data-dir="downstream"]'), 'arrow-down'); await P.ready('result'); }
    else { await P.click(page.locator('.arrowp[data-dir="downstream"]'), 'arrow'); await P.ready('result'); }
    await P.click(P.button('Go to the reserve map'), 'map'); await page.waitForTimeout(400);
    const rec = await page.evaluate(() => ({ step: window.wild.step, counts: window.wild.counts, record: JSON.parse(window.wild.record() || '{}').picture }));
    console.log(`PASS ${pass} ${W}x${H}: step at the end ${rec.step}, ${Math.round((Date.now() - t0) / 1000)} s at speed 2`);
    console.log('  COUNTS', JSON.stringify(rec.counts)); console.log('  RECORD', JSON.stringify(rec.record));
    console.log('  PAGE ERRORS', errors.length ? errors.join(' | ') : 'none', '; PRESSES THAT FAILED', P.fails, ';', shots.length, 'pictures');
    await page.close(); await sheet(browser, 'mouse', shots, path.join(out, `sheet-${pass}.jpg`), 6);
  }
} finally { await browser.close(); srv.close(); }
