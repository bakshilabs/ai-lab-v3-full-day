// "The Quiet River" played carelessly with a real mouse: only pointer moves, presses and releases, each move in at least 12 steps, and every
// position found from what is drawn (the box of a button on the page, or a thing in the scene projected to the screen).
//   node mouse.mjs                     plays at 1280x720 and at 1024x768; pictures at each press and release in pictures/mouse/
// Careless play: ten empty clicks on the map and during the ride, a double click on the travel button, a press on a notebook released
// somewhere else, a click on a notebook in the scene, a half-done click on a photograph target (pressed, dragged off, released), a double
// click on a target, a second click on a target already found, a second click on the dragonfly, clicks on the people and the water, and
// "Look again" in the middle. It prints what each action did, every page error, the record and the counts. Port 8821, own server.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PORT = 8821, LEVEL = '/concepts/wildlife-detective/levels/0-the-quiet-river/index.html';
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); }
  r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const dir = path.join(here, 'pictures', 'mouse'); fs.mkdirSync(dir, { recursive: true }); for (const f of fs.readdirSync(dir)) if (f.endsWith('.jpg')) fs.unlinkSync(path.join(dir, f));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const failed = [];
try {
  for (const [W, H] of [[1280, 720], [1024, 768]]) {
    const tag = `${W}x${H}`, page = await browser.newPage({ viewport: { width: W, height: H } }); page.setDefaultTimeout(90000);
    const errors = []; page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
    let n = 0; const snap = async (what) => { await page.screenshot({ path: path.join(dir, `${tag}-${String(++n).padStart(2, '0')}-${what}.jpg`), type: 'jpeg', quality: 80 }); };
    const state = () => page.evaluate(() => ({ step: window.wild.step, found: window.wild.found, counts: { ...window.wild.counts } }));
    const stepIs = (s) => page.waitForFunction((s) => window.wild && window.wild.step === s && window.wild.ready, s, { timeout: 90000 });
    const say = async (what) => { const s = await state(); console.log(`${tag} | ${what} -> step ${s.step}, found [${s.found}], moveOn ${s.counts.moveOn}, decisions ${s.counts.decisions}`); };
    const mouse = page.mouse;
    // one click: move there in steps, press (picture), release (picture)
    const click = async (x, y, what) => { await mouse.move(x, y, { steps: 12 }); await page.waitForTimeout(120); await mouse.down(); await snap(`${what}-press`); await page.waitForTimeout(90); await mouse.up(); await page.waitForTimeout(250); await snap(`${what}-release`); await say(what); };
    const dbl = async (x, y, what) => { await mouse.move(x, y, { steps: 12 }); await mouse.down(); await mouse.up(); await page.waitForTimeout(60); await mouse.down(); await mouse.up(); await page.waitForTimeout(300); await snap(`${what}-double`); await say(what + ' (double click)'); };
    const boxOf = async (loc) => { const b = await loc.boundingBox(); if (!b) throw new Error('not drawn: ' + loc); return [b.x + b.width / 2, b.y + b.height / 2]; };
    const button = (words) => page.getByRole('button', { name: words, exact: true });
    const scene = (name) => page.evaluate((nm) => window.wild.where(nm), name);

    await page.goto(`http://localhost:${PORT}${LEVEL}?fx=on`); await page.evaluate(() => { try { localStorage.removeItem('wildlife.v1'); } catch (e) { /* none */ } }); await page.reload();
    await stepIs('map'); await page.waitForTimeout(600);
    // ten empty clicks: five on the map, five during the ride
    for (const [fx, fy] of [[0.1, 0.1], [0.5, 0.3], [0.9, 0.5], [0.3, 0.6], [0.7, 0.15]]) { await mouse.move(W * fx, H * fy, { steps: 10 }); await mouse.down(); await mouse.up(); }
    await say('five empty clicks on the map'); if ((await state()).step !== 'map') failed.push(`${tag}: an empty click on the map moved the level on`);
    await dbl(...await boxOf(button('Travel to Riverbend Reserve')), 'travel');
    if ((await state()).counts.moveOn !== 1) failed.push(`${tag}: the double click on "Travel" counted twice`);
    await page.waitForTimeout(4000);
    for (const [fx, fy] of [[0.2, 0.3], [0.5, 0.5], [0.8, 0.4], [0.4, 0.2], [0.6, 0.65]]) { await mouse.move(W * fx, H * fy, { steps: 10 }); await mouse.down(); await mouse.up(); await page.waitForTimeout(200); }
    await say('five empty clicks during the ride'); await snap('ride-after-clicks');
    await stepIs('colour'); await page.waitForTimeout(500);
    // a press on the coral name released on the water: nothing should be chosen
    const coral = await boxOf(page.getByText('Coral', { exact: true }));
    await mouse.move(...coral, { steps: 12 }); await mouse.down(); await snap('coral-press'); await mouse.move(W * 0.85, H * 0.6, { steps: 12 }); await mouse.up(); await page.waitForTimeout(300); await snap('coral-released-elsewhere');
    await say('pressed Coral and released it on the water'); if ((await state()).step !== 'colour') failed.push(`${tag}: a press dragged off a notebook chose it`);
    // click the ranger (she waves), then the sky blue notebook itself in the scene
    const rg = await scene('ranger'); if (rg) await click(rg[0], rg[1], 'ranger');
    const sky = await scene('sky'); await mouse.move(sky[0], sky[1], { steps: 12 }); await page.waitForTimeout(300); await snap('sky-hover'); await click(sky[0], sky[1], 'sky-notebook');
    if ((await page.evaluate(() => window.wild.colour)) !== 'sky') failed.push(`${tag}: clicking the sky blue notebook in the scene did not choose sky blue`);
    await stepIs('find'); await page.waitForTimeout(600);
    // the photograph: a half-done click, a double click, a repeat, the dragonfly twice, then the rest
    const target = (words) => boxOf(button(words));
    const kf = await target('The kingfisher'); await mouse.move(...kf, { steps: 12 }); await mouse.down(); await snap('kingfisher-press'); await mouse.move(kf[0] - 160, kf[1] - 80, { steps: 12 }); await mouse.up(); await page.waitForTimeout(300); await snap('kingfisher-dragged-off');
    await say('pressed the kingfisher and dragged off'); if ((await state()).found.length) failed.push(`${tag}: a press dragged off a target counted it`);
    await dbl(...await target('The otter'), 'otter'); if ((await state()).found.filter((k) => k === 'otter').length !== 1) failed.push(`${tag}: the double click on the otter counted it more than once`);
    await click(...await target('The otter'), 'otter-again');
    await click(...await target('The dragonfly'), 'dragonfly'); await page.waitForTimeout(900); await click(...await target('The dragonfly'), 'dragonfly-again');
    const an = await scene('angler'); if (an) await click(an[0], an[1], 'angler');
    const wa = await scene('water'); if (wa) await click(wa[0], wa[1], 'water');
    await click(...await target('The kingfisher'), 'kingfisher'); await click(...await target('The heron'), 'heron'); await click(...await target('The rings of the fish'), 'fish');
    await stepIs('result'); await button('Look again').waitFor(); await page.waitForTimeout(500); await snap('result');
    await click(...await boxOf(button('Look again')), 'look-again'); if ((await state()).step !== 'find') failed.push(`${tag}: "Look again" did not go back to the photograph`);
    for (const k of ['The heron', 'The rings of the fish', 'The otter', 'The kingfisher']) { const p = await target(k); await mouse.move(...p, { steps: 10 }); await mouse.down(); await mouse.up(); await page.waitForTimeout(150); }
    await stepIs('result'); await button('Go to the reserve map').waitFor(); await page.waitForTimeout(500);
    await dbl(...await boxOf(button('Go to the reserve map')), 'go-on');
    const end = await page.evaluate(() => ({ step: window.wild.step, record: window.wild.record(), counts: window.wild.counts }));
    console.log(`${tag} | end: step ${end.step}, record ${end.record}, counts ${JSON.stringify(end.counts)}`);
    if (end.counts.moveOn !== 2) failed.push(`${tag}: moveOn is ${end.counts.moveOn}, not 2`);
    console.log(`${tag} | page errors: ${errors.length ? errors.join(' || ') : 'none'}`); if (errors.length) failed.push(`${tag}: page errors`);
    await page.close();
  }
} catch (e) { failed.push('STOPPED: ' + e.message.split('\n')[0]); }
finally { console.log(failed.length ? 'FAILED:\n  ' + failed.join('\n  ') : 'every mouse check passed'); await browser.close(); srv.close(); }
