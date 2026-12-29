// Checks the whole game in the pre-installed Chromium and saves pictures of it. Run it from this folder:
//   node check.mjs start [width] [height]     the start page as a child first sees it, and with some levels done
//   node check.mjs join [width] [height] [speed] [from]   opens level 1 from the start page, then goes through all six levels and the ending.
//   node check.mjs sandbox [width] [height] [speed]   the game inside a sandboxed frame that has no storage of its own, as it is when it is published: start, level 1, its end, and back in the town
//                                                 from (1 to 6) starts at a later level with the earlier ones remembered as done, so that a slow run can be done in parts
// "join" does NOT play the levels. In each level it jumps straight to the closing pictures with the kit's window.trial.end(), which exists for this check only,
// so the pictures prove the way from one level to the next and not the levels themselves. The machine draws in software, so the run is slow.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), root = process.env.SITE_ROOT ? path.resolve(process.env.SITE_ROOT) : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');   // docs/redesign
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const [what = 'start', width = 1440, height = 810, speed = 1, from = 1] = process.argv.slice(2), out = process.env.OUT || `pictures/${what}-${width}`; fs.mkdirSync(out, { recursive: true });
const asked = new Set(), srv = http.createServer((q, r) => { r.setHeader('access-control-allow-origin', '*'); if (q.url.startsWith('/sandbox.html')) { r.setHeader('content-type', 'text/html'); return r.end(`<!doctype html><body style="margin:0"><iframe sandbox="allow-scripts" style="border:0;width:100vw;height:100vh;display:block" src="/concepts/game/index.html?fx=on&speed=${speed}"></iframe>`); } const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); asked.add(path.relative(root, f)); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { if (process.env.SITE_ROOT && !q.url.startsWith("/api/")) console.log("MISSING FILE", q.url); r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(0);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), ctx = await b.newContext({ viewport: { width: +width, height: +height } }), p = await ctx.newPage(); p.setDefaultTimeout(300000);
// the offer of Game 0 is not part of this check, and the pressed level's page has its own check in ledger-check.mjs
await ctx.addInitScript(() => { try { if (!localStorage.getItem('explorer.v1')) localStorage.setItem('explorer.v1', '{"offered":true}'); } catch (e) { /* a frame without storage */ } });
p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CON', m.text()); });
const outside = []; p.on('request', (q) => { if (!q.url().startsWith(`http://localhost:${srv.address().port}/`) && !q.url().startsWith('data:') && !q.url().startsWith('blob:')) outside.push(q.url()); });
const url = `http://localhost:${srv.address().port}/concepts/game/index.html?fx=on&speed=${speed}`; let n = 0;
const shot = async (name, ms = 2500) => { await p.waitForTimeout(ms); await p.screenshot({ path: `${out}/${String(++n).padStart(2, '0')}-${name}.jpg`, type: 'jpeg', quality: 84, timeout: 180000 }); console.log(name); };
// pressable things move a little while they wait (owner, 7 Dec 2026), so a click waits until the button is shown and does not wait for it to stand still
const press = async (t) => { const l = p.getByRole('button', { name: t, exact: true }); await l.waitFor({ state: 'visible', timeout: 240000 }); await l.click({ force: true, timeout: 240000 }); };
// Owner, 8 Dec 2026: no drop-down list. In a level the corner holds one round map button, and one press goes back to the town (mapBack). On the map the small buttons sit in the top left corner
const mapBack = async () => { await p.locator('#play .press-corner-btn').click({ force: true }); await p.waitForFunction(() => window.game.playing < 0); };
const P2 = await import('./part2-lib.mjs'), { WORDS: SHARED } = await import('../explorer/words.js'), GO = SHARED['W-brief-go'];
const brief = async (nm) => { await p.waitForFunction(() => document.body.dataset.brief === 'on'); if (nm) await shot(nm, 2500); await press(GO); };
// the briefing card may have been opened, and already been pressed away, by the careless clicks
const card = async () => { await p.waitForTimeout(1500); const l = p.getByRole('button', { name: GO, exact: true }); console.log('the briefing card is', (await l.count()) ? 'open' : 'not open', '| playing level:', await p.evaluate(() => window.game.playing)); if (await l.count()) await l.click({ force: true }); };
const stage = async (w) => { const s = await p.evaluate(() => window.game.m.stage()); console.log(s === w ? `ok   the ending is at "${w}"` : `FAIL the ending is at "${s}" and not at "${w}"`); };
const has = (t) => p.waitForFunction((t) => [...document.querySelectorAll('button')].some((b) => b.textContent === t && !b.disabled), t);
const remember = (list) => p.evaluate((l) => localStorage.setItem('eco-town-game-1', JSON.stringify(l)), list);
if (what === 'sandbox') {
  await p.goto(`http://localhost:${srv.address().port}/sandbox.html`); const g = p.frameLocator('iframe'), gf = () => p.frames().find((x) => x.url().includes('/concepts/game/index.html'));
  await p.waitForFunction(() => true); while (!gf()) await p.waitForTimeout(500); await gf().waitForFunction(() => window.game);
  console.log('storage in the sandboxed frame:', await gf().evaluate(() => { try { localStorage.setItem('x', '1'); return 'works'; } catch (e) { return 'throws ' + e.name; } }));
  await shot('start-in-sandbox', 5000); await g.getByRole('button', { name: `${SHARED['W-sh-offer-no']} Eco Town`, exact: true }).click({ force: true }); await gf().waitForFunction(() => document.body.classList.contains('home')); await shot('start-in-sandbox-after-the-offer', 3000); await g.getByRole('button', { name: 'Start', exact: true }).click({ force: true }); await g.getByRole('button', { name: GO, exact: true }).click({ force: true });
  let f; while (!(f = p.frames().find((x) => x.url().includes('/levels/land/')))) await p.waitForTimeout(500);
  await f.waitForFunction(() => window.trial && [...document.querySelectorAll('button')].some((b) => !b.disabled)); await shot('level-1-in-sandbox', 5000);
  await f.evaluate(() => { const t = window.trial; t.S.pick = t.S.pick ?? 0; t.end(); });
  for (let k = 0; k < 6; k++) { if (await f.evaluate(() => [...document.querySelectorAll('button')].some((b) => b.textContent === 'Go on'))) break; await f.locator('#tray button.sun').click({ force: true }); await p.waitForTimeout(1500); }
  await f.getByRole('button', { name: 'Go on', exact: true }).click({ force: true }); await gf().waitForFunction(() => [...document.querySelectorAll('button')].some((b) => b.textContent === 'Carry on' && !b.disabled)); await shot('town-after-level-1-in-sandbox', 1500);
  console.log('done:', await gf().evaluate(() => [...window.game.done]));
} else {
await p.goto(url); await p.waitForFunction(() => window.game);
if (what === 'again' || what === 'careless') {
  // "again": with three levels done, the child clicks the sign of a level that is done (Land), the level opens again, and the corner button takes the child back to the town.
  // "careless": the child clicks about the town, the band and the music button without reading, presses Start twice, clicks wildly inside the level, and goes back from the corner.
  // Both use the real mouse on the page, and say what happened
  if (what === 'again') { await remember([0, 1, 2]); await p.reload(); await p.waitForFunction(() => window.game); await has('Carry on'); await shot('again-town', 3000); }
  else { await shot('careless-town', 3000); for (let k = 0; k < 14; k++) await p.mouse.click(80 + (k * 389) % 1100, 60 + (k * 211) % 620); await p.mouse.dblclick(1180, 625); await p.waitForTimeout(800);
    await card(); await p.waitForTimeout(800);
    if (await p.evaluate(() => window.game.playing) < 0) for (let k = 0; k < 2; k++) await p.locator('.home-tools button', { hasText: 'Music' }).click({ force: true }); /* the music button twice, so it ends as it began */ await p.mouse.click(700, 300); console.log('after careless clicks, playing level:', await p.evaluate(() => window.game.playing)); }
  // the sign of Land, clicked where it is drawn on the page, unless the careless clicks already opened a level
  if (await p.evaluate(() => window.game.playing) < 0) { const sign = p.locator('.plate.lv').first(); const box = await sign.boundingBox(); await p.mouse.click(box.x + box.width / 2, box.y + box.height / 2); }
  if (await p.evaluate(() => window.game.playing) < 0) { await p.waitForTimeout(800); await card(); }
  let f; while (!(f = p.frames().find((x) => x !== p.mainFrame() && x.url().includes('/levels/')))) await p.waitForTimeout(500);
  await f.waitForFunction(() => [...document.querySelectorAll('button')].some((b) => !b.disabled)); await shot(`${what}-level-open`, 4000);
  if (what === 'careless') { for (let k = 0; k < 20; k++) await p.mouse.click(60 + (k * 457) % 1180, 80 + (k * 173) % 600); await shot('careless-level-after-clicks', 2500); }
  await mapBack(); /* the round map button in the corner: one press goes back to the town */ await shot(`${what}-back-in-town`, 4000); console.log('done:', await p.evaluate(() => [...window.game.done]));
  await remember([]);
} else if (what === 'start') {
  await shot('start-nothing-done', 4000);
  await remember([0, 1, 2]); await p.reload(); await p.waitForFunction(() => window.game); await shot('start-three-done', 4000);
  // "Start a new town" is a small button on the map: it asks first, "No" keeps the town and "Yes" empties it
  await press('Start a new town'); await shot('start-new-town-question', 1500); await press('No, go back'); await has('Carry on'); console.log('after No, done:', await p.evaluate(() => [...window.game.done]));
  await press('Start a new town'); await press('Yes, play it again'); await has('Start'); console.log('after Yes, done:', await p.evaluate(() => [...window.game.done])); await shot('start-after-new-town', 3000);
  await remember([0, 1, 2, 3, 4, 5]); await p.reload(); await p.evaluate(() => { const m = JSON.parse(localStorage.getItem('ecogame.attempt.v1') || '{}'); localStorage.setItem('ecogame.attempt.v1', JSON.stringify({ ...m, n: m.n || 1, complete: true, briefed: true, stage: 'over' })); }); await p.reload(); await p.waitForFunction(() => window.game); await shot('start-all-done-choices', 4000); await press('Go to the map'); await shot('start-all-done-map', 4000);
  await press('See the finished town'); await shot('finished-town', 6000); await press('Back to Eco Town'); await shot('back-on-the-map', 3000);
  await remember([]);
} else {
  if (+from > 1) { n = (+from - 1) * 4 + 1; await remember(Array.from({ length: +from - 1 }, (_, k) => k)); await p.reload(); await p.waitForFunction(() => window.game); await has('Carry on'); await press('Carry on'); await brief(); } else { await shot('start', 4000); await press('Start'); await brief('briefing'); }
  for (let i = +from - 1; i < 6; i++) { const f = p.frames().find((x) => x !== p.mainFrame()) || (await p.waitForEvent('frameattached'));
    await f.waitForFunction(() => window.trial && window.extras && window.extras.met && [...document.querySelectorAll('button')].some((b) => !b.disabled)); await shot(`level-${i + 1}-opens`, 5000); 
    // A level's closing picture may need what the child built in the play break, and the jump skips the play break. So before the jump the check makes every part of the level's scene
    // fail quietly. The level then still reaches its end, but its closing picture is not the real one, and the log says for which level this happened
    await f.evaluate(() => { const t = window.trial, s = t.cur, soft = window.softFails = []; t.S.pick = t.S.pick ?? 0;
      for (const k of Object.keys(s)) if (typeof s[k] === 'function') { const fn = s[k]; s[k] = (...a) => { try { const r = fn(...a); return r && typeof r.catch === 'function' ? r.catch((e) => { soft.push(e.message); }) : r; } catch (e) { soft.push(e.message); return undefined; } }; }
      t.end(); });
    // a level may have more than one closing picture: press its own "next" buttons until the game's button shows
    for (let k = 0; k < 6; k++) { if (await f.evaluate(() => [...document.querySelectorAll('button')].some((b) => b.textContent === 'Go on'))) break; await f.locator('#tray button.sun').click({ force: true }); await p.waitForTimeout(1500); }
    await shot(`level-${i + 1}-end`, 6000); { const soft = await f.evaluate(() => window.softFails); if (soft.length) console.log(`level ${i + 1}: its closing picture could not be drawn without the play break, so the picture of its end is not the real one (${soft[0]})`); } console.log('done after the end:', await p.evaluate(() => [...window.game.done]));
    await f.getByRole('button', { name: 'Go on', exact: true }).click({ force: true }); await shot(`town-after-level-${i + 1}-building`, 1500);
    if (i < 5) { await has('Carry on'); await shot(`town-after-level-${i + 1}`, 1500); await press('Carry on'); } }
  await has('Next'); await shot('ending-town', 6000); await press('Next');
  // Part 2: the invitation and the creative play, in which the child places a tree and a lily and changes the colour of the home; then the debrief, the questions, the reveal, the farewell and the choices
  await stage('creative'); await has('Start creating'); await shot('ending-invitation', 3000); await press('Start creating'); await p.waitForSelector('.create-tray'); await shot('creative-opens', 3500); await P2.put(p, 'blossom', 'C3'); await P2.put(p, 'lily', 'G2'); await P2.at(p, 'place 2'); { const w = await P2.creatingWorld(p); console.log(w && w.things.length === 2 ? 'ok   a tree and a lily are kept in the creative town' : 'FAIL the creative town holds ' + JSON.stringify(w)); } await shot('creative-used', 2500); await press('I’ve finished for now');
  await p.waitForSelector('.dq-board'); await stage('debrief'); await shot('ending-debrief', 3000); console.log('records kept:', await p.evaluate(() => window.game.records.map((r) => (r ? `${r.level}: ${r.pick === null ? 'no plan' : r.plans[r.pick].name}` : 'none')).join('; ')));
  await press("Florence's three questions"); await stage('questions'); await shot('ending-question-1', 2500); await press('Skip the questions'); await p.waitForSelector('.ms-reveal'); await stage('reveal'); await shot('ending-reveal', 5000); if (await p.getByRole('button', { name: 'Go on', exact: true }).count()) { await press('Go on'); await shot('ending-reveal-fact', 5000); } await press('Keep the postcard'); await has('Back to Eco Town'); await stage('farewell'); await shot('ending-farewell', 4000);
  await press('Back to Eco Town'); await stage('over'); await shot('finished-map', 4000); await p.reload(); await p.waitForSelector('.ms-choices'); await shot('three-choices', 4000); await press('Go to the map'); await shot('town-all-done', 4000);
  await ctx.close(); const c2 = await b.newContext({ viewport: { width: +width, height: +height } }), p2 = await c2.newPage(); await p2.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('no storage'); } }); });
  p2.on('pageerror', (e) => console.log('ERR without storage', e.message)); p2.setDefaultTimeout(300000); await p2.goto(url); await p2.waitForFunction(() => window.game); await p2.getByRole('button', { name: `${SHARED['W-sh-offer-no']} Eco Town`, exact: true }).click({ force: true }); await p2.waitForFunction(() => document.body.classList.contains('home')); await p2.waitForTimeout(4000); await p2.screenshot({ path: `${out}/${String(++n).padStart(2, '0')}-start-without-storage.jpg`, type: 'jpeg', quality: 84 }); console.log('works without storage');
}
}
console.log('requests that left this folder tree:', outside.length ? outside : 'none');
console.log('files asked for:', [...asked].sort().join('\n  '));
await b.close(); srv.close();
