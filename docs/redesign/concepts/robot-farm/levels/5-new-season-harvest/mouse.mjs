// The mouse test of BUILDER-RULES.md: plays carefully, then carelessly, presses every target in its dead middle (this level has no drags; the
// camera's frame follows the pointer and a click takes the picture), hovers over things that are only alive, and repeats the careful play at
// 1024 by 768 and 1280 by 680. Pictures go to pictures/mouse/ with a contact sheet at pictures/mouse/sheet.jpg.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node mouse.mjs
import path from 'path'; import { open, here } from './common.mjs';
const R = await open('mouse'); const results = []; const ok = (good, what) => { results.push(`${good ? 'ok  ' : 'FAIL'} ${what}`); };
const targets = (p) => p.evaluate(() => window.farm.targets());
// presses a target from window.farm.targets in its dead middle with the real mouse, after checking that nothing covers that point
async function hit(p, role, why = role) { let t = await targets(p); for (let k = 0; k < 15 && !t[role]; k++) { await p.waitForTimeout(200); t = await targets(p); } const q = t[role]; if (!q) { ok(false, `${why}: no target ${role}`); return false; }
  const [x, y] = q; const cover = await p.evaluate(([x, y, role]) => { const e = document.elementFromPoint(x, y); if (!e) return 'nothing'; const b = e.closest('[data-role]'); if (b) return b.dataset.role === role ? '' : `covered by ${b.dataset.role}`; return e.id === 'c' || e.closest('#hud') || e.tagName === 'CANVAS' ? (role.startsWith('photo:') || role.startsWith('alive:') ? '' : `covered by ${e.className || e.tagName}`) : `covered by ${e.className || e.tagName}`; }, [x, y, role]);
  if (cover) { ok(false, `${why}: ${role} is ${cover}`); return false; } await R.clickAt(p, x, y); return true; }
const waitStep = (p, n, ms = 60000) => R.step(p, n, ms);
const shown = (p) => p.evaluate(() => window.farm.shown());

async function careful(w, h, tag) { const p = await R.page(w, h); const t0 = Date.now();
  try {
    await p.waitForTimeout(1200); await hit(p, 'run', `${tag} start`); await waitStep(p, 'result'); await p.waitForTimeout(1500); await R.shot(p, `${tag}-wrong`, `${tag}: first result`);
    const s1 = await shown(p); ok(s1.right === 6 && s1.thrown === 4 && s1.left === 2, `${tag} first run gives 6, 4 and 2 (${JSON.stringify(s1)})`);
    const boards = await p.evaluate(() => window.farm.boards()); ok(boards.join('|') === 'Good apples picked: 3|Good apples thrown away: 4|Ripe apples left behind: 2', `${tag} the boards match the counts (${boards.join('; ')})`);
    for (const id of ['r6', 'r4', 'r8']) { await hit(p, `ring:${id}`, `${tag} ring ${id}`); await p.waitForTimeout(600); const c = await p.evaluate(() => window.farm.card()); ok(c.length > 40, `${tag} card ${id} opens`); await R.clickAt(p, Math.round(w * 0.5), Math.round(h * 0.62)); await p.waitForTimeout(300); }
    await p.waitForTimeout(3500); await R.shot(p, `${tag}-ideas`, `${tag}: the ideas`);
    await hit(p, 'idea:crate', `${tag} crate`); await p.waitForTimeout(1300); await hit(p, 'run', `${tag} next row`); await waitStep(p, 'ideas'); await p.waitForTimeout(800); const s2 = await shown(p); ok(s2.right === 6, `${tag} crate gives 6 of 12`);
    await hit(p, 'idea:rule', `${tag} rule`); await p.waitForTimeout(1300); await hit(p, 'run', `${tag} next row`); await waitStep(p, 'ideas'); await p.waitForTimeout(800); const s3 = await shown(p); ok(s3.rottenSent === 2 && s3.right === 6, `${tag} rule sends 2 rotten apples`);
    await R.shot(p, `${tag}-rule`, `${tag}: after the rule`);
    await hit(p, 'idea:camera', `${tag} camera`); await waitStep(p, 'camera'); await p.waitForTimeout(500); const m = await p.evaluate(() => window.farm.measure()); ok(Math.min(...m.apples) >= 48, `${tag} every apple in the photo view is at least 48 pixels (${Math.min(...m.apples)})`);
    for (const id of ['russet1', 'red-shade1', 'greening1']) { await hit(p, `photo:${id}`, `${tag} photo ${id}`); await p.waitForTimeout(500); if (id === 'russet1') await R.shot(p, `${tag}-photo`, `${tag}: a photograph`); await hit(p, 'label:Ripe', `${tag} label`); await p.waitForTimeout(700); }
    const ph = await p.evaluate(() => window.farm.photos()); ok(ph.join(',') === 'russet1=Ripe,red-shade1=Ripe,greening1=Ripe', `${tag} the photographs are the ones clicked (${ph.join(', ')})`);
    await hit(p, 'run', `${tag} run`); await waitStep(p, 'result'); await p.waitForTimeout(1600); const s4 = await shown(p); ok(s4.right === 12 && s4.crates === 10 && s4.mark === 'g', `${tag} three kinds give 12 of 12 and ten crates`);
    const say = await p.evaluate(() => window.farm.say()); ok(say.startsWith('Pip got 12 of 12'), `${tag} Florence's words fit the result`); await R.shot(p, `${tag}-result`, `${tag}: 12 of 12`);
    await hit(p, 'send', `${tag} send`); await waitStep(p, 'end'); await R.shot(p, `${tag}-end`, `${tag}: the end`); ok(await p.evaluate(() => !!document.querySelector('[data-role="again"]')), `${tag} Play again is offered`);
    const c = await p.evaluate(() => window.farm.counts); ok(c.decisions >= 8 && c.longestWait <= 11.2 && c.firstAction <= 5, `${tag} counts ${JSON.stringify(c)}`);
  } catch (e) { ok(false, `${tag} stopped: ${e.message.split('\n')[0]}`); await R.shot(p, `${tag}-stopped`, 'where it stopped'); }
  results.push(`     ${tag} careful play took ${((Date.now() - t0) / 1000).toFixed(0)} seconds`); await p.close(); }

async function careless() { const p = await R.page(1280, 720); const tag = 'careless';
  try {
    // clicks everywhere before starting, then the start button twice
    for (const [x, y] of [[640, 300], [200, 400], [1100, 200], [640, 650]]) await R.clickAt(p, x, y);
    await hit(p, 'run', 'careless start'); await R.clickAt(p, 126, 477); for (const [x, y] of [[640, 260], [300, 300], [900, 400], [640, 650]]) { await R.clickAt(p, x, y); await p.waitForTimeout(200); }
    await waitStep(p, 'result'); await p.waitForTimeout(1200); const s1 = await shown(p); ok(s1 && s1.right === 6, 'careless clicks during the run change nothing');
    // a card, then the same card again, then an idea straight away while the card is open (the plates hide while the card is open)
    await hit(p, 'ring:r6'); await p.waitForTimeout(300); await R.clickAt(p, 1000, 400); await hit(p, 'ring:r6'); await p.waitForTimeout(300);
    const t = await targets(p); ok(!t['idea:crate'], 'the idea plates hide while a card is open');
    await R.clickAt(p, 640, 450); await p.waitForTimeout(2500);
    // the rule twice quickly
    await hit(p, 'idea:rule'); await R.clickAt(p, 640, 450); await p.waitForTimeout(1200); { const q = (await targets(p)).run; await hit(p, 'run'); await R.clickAt(p, q[0], q[1]); } await waitStep(p, 'ideas'); const s2 = await shown(p); ok(s2.rottenSent === 2, 'the rule works after careless clicks');
    // the camera: misses, a wrong label, all six photographs and a seventh try, a page taken out
    await hit(p, 'idea:camera'); await waitStep(p, 'camera'); await R.clickAt(p, 300, 470); ok((await p.evaluate(() => window.farm.say())).startsWith('Move the frame'), 'a miss gets a kind word');
    await hit(p, 'photo:russet1'); await hit(p, 'label:Rotten'); await p.waitForTimeout(500); await R.shot(p, 'careless-hm', 'A russet labelled rotten: Grandad Joe says Hm');
    for (const id of ['russet2', 'red1', 'windfall1', 'unripe1', 'red-shade2']) { await hit(p, `photo:${id}`); await p.waitForTimeout(300); await hit(p, 'label:Ripe'); await p.waitForTimeout(400); }
    const t6 = await targets(p); ok(!Object.keys(t6).some((k) => k.startsWith('photo:')) || (await p.evaluate(() => window.farm.photos().length)) === 6, 'six photographs at most');
    await R.clickAt(p, 893, 193); ok((await p.evaluate(() => window.farm.photos().length)) === 6, 'a seventh photograph is not taken');
    await hit(p, 'page0'); await p.waitForTimeout(200); await hit(p, 'takeout'); ok((await p.evaluate(() => window.farm.photos().length)) === 5, 'a page can be taken out');
    await hit(p, 'run'); await waitStep(p, 'result'); const s3 = await shown(p); ok(!!s3, `a careless camera run gives a result (${JSON.stringify(s3)})`); await R.shot(p, 'careless-result', 'The result of careless photographs');
    const say = await p.evaluate(() => window.farm.say()); ok(say.includes(`${s3.right} of 12`), 'Florence\'s count matches the result');
    // an earlier try, shown again, then the truck sent with it on show
    const tt = await targets(p); const tries = Object.keys(tt).filter((k) => k.startsWith('try')); ok(tries.length >= 3, `the tries are listed (${tries.length})`);
    await hit(p, 'try0'); await p.waitForTimeout(800); const s4 = await shown(p); ok(s4.right === 6, 'the first try can be shown again');
    { const q = (await targets(p)).send; await hit(p, 'send'); await R.clickAt(p, q[0], q[1]); } await waitStep(p, 'end'); await R.shot(p, 'careless-end', 'The truck sent with the first try on show');
    const rec = JSON.parse(await p.evaluate(() => window.farm.record())).harvest; ok(rec.last.right === 6 && rec.crates === 3, `the record keeps the result on show (${JSON.stringify(rec.last)}, crates ${rec.crates})`);
  } catch (e) { ok(false, `careless stopped: ${e.message.split('\n')[0]}`); await R.shot(p, 'careless-stopped', 'where it stopped'); }
  await p.close(); }

async function hovers() { const p = await R.page(1280, 720); let n = 0; const seen = [];
  try { await p.waitForTimeout(1500);
    const hov = async () => { const t = await targets(p); for (const [k, q] of Object.entries(t)) if (k.startsWith('alive:') || k.startsWith('label:')) { await R.move(p, q[0], q[1]); await p.waitForTimeout(450); n++; seen.push(k); } };
    await hov(); await R.shot(p, 'hover-row', 'Hovering in the row view');
    await p.goto(p.url().replace(/index\.html.*/, 'index.html?fx=on&at=ideas')); await p.waitForTimeout(5000); await hov(); await R.shot(p, 'hover-orchard', 'Hovering in the orchard view');
  } catch (e) { ok(false, `hovering stopped: ${e.message.split('\n')[0]}`); }
  ok(n >= 10, `hovered over ${n} things that are only alive or plain labels: ${seen.join(', ')}`); await p.close(); }

await careful(1280, 720, 'careful');
await careless();
await hovers();
await careful(1024, 768, 'small');
await careful(1280, 680, 'short');
console.log(results.join('\n')); console.log('errors:', R.errors.length ? R.errors.join(' | ') : 'none');
console.log('sheet', await R.sheet('sheet.jpg', 4, path.join(here, 'pictures', 'mouse', 'sheet.jpg'))); await R.close();
