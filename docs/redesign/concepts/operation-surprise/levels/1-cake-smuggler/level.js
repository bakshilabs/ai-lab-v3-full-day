// Operation Surprise, level 1: Cake Smuggler (BRIEF.md). Part one: choose a way in, looking at what the machines on each way would record.
// Part two: the way itself (routes.js). Part three: the arrival in the Sun Room, the evidence, the clue cards, trying again and keeping a cake.
//   ?at= told-1 told-2 choose choose-again kitchen-told kitchen kitchen-beep kitchen-frosty kitchen-ladle garden-told-1 garden-told-2 garden-lawn
//        garden-pond garden-greenhouse tubes-told-1 tubes-told-2 tubes tubes-paused arrival result card keep end
import { S, s, house, folk, vision, dev, box, hat, view, THREE, W, AT, NEXT_WORDS, says, setTray, btn, el, track, clearLayer, scr, pagePt, put, hideAll, speak, hush, devAt,
  cakeTop, drawCake, snd, holdSay, setFloor, cut, camOf, tickers, lines, layer, rec, saveCake, setHat, onCardHooks, go, CARDS, SPEED } from './core.js';
import { kitchen, garden, tubes, TUBE_CAM } from './routes.js';
import { cakeSVG } from './props.js';
import { CAMERAS, DEVICES, NOT_CONNECTED } from '../../house/layout.js';
import { cakeRun } from '../../house/nook.js';
import { DISCOVERIES } from '../../house/discoveries.js';
import { glass, found } from '../../../discovery/discovery.js';
import { pages, point, ghost } from '../../../instruct/instruct.js';
import { showTitle } from '../../../pressable/pressable.js';
import { tw, wait, glide, ease } from '../../../level-kit/stage.js';
import { MARK } from '../../../level-kit/shell.js';
import { chime, jingle } from '../../../level-kit/sound.js';
import { heldBreath, bright } from '../../house/tune.js';
import { felt, seen } from './feel.js';

const PART = '1-cake-smuggler';
const P = (opts) => ({ say: says, tray: (els) => setTray(els), button: btn, ...opts });
const COUNTS = { moveOn: 0, nexts: 0, decisions: 0, firstAction: null };
const T0 = performance.now();
document.addEventListener('pointerdown', () => { if (COUNTS.firstAction == null) COUNTS.firstAction = Math.round(performance.now() - T0) / 1000; }, true);
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-instruct="next"], [data-instruct="last"]'); if (b) COUNTS.nexts++; }, true);
const decide = () => { COUNTS.decisions++; };
window.surprise = { get step() { return S.part; }, record: () => JSON.parse(JSON.stringify(rec)), counts: COUNTS, get clues() { return [...S.clues]; }, get flowers() { return 10 - S.lost; }, get choices() { return S.choices; }, get feel() { return { felt: [...felt], flowers: seen.flowers, last: seen.last }; } };

// ---- the three ways and the nine devices of part one -----------------------------------------------------------------------------------------
const ROUTES = ['kitchen', 'garden', 'tubes'];
const SIGN = { kitchen: 'Through the kitchen', garden: 'Round the garden', tubes: 'Down the parcel tubes' };
const SAYS = { kitchen: 'Kitchen. Easy on the cake. Lots of eyes.', garden: 'Garden. Hardly any eyes. Hold on to your hat.', tubes: 'Tubes. Nobody looks inside. Let us hope that is enough.' };
const FLO = { kitchen: 'The kitchen was kind to the cake. Each machine that helped also kept something.', garden: 'The garden kept almost nothing. The cake paid for it.', tubes: 'Nobody looked inside the box. Nook still learned where it came from and where it went.' };
const ON_WAY = { beep: 'kitchen', blink: 'kitchen', frosty: 'kitchen', ladle: 'kitchen', gateSensor: 'garden', squint: 'garden', munch: 'garden', tubeMouth: 'tubes', scanGates: 'tubes' };
const PAT = { kitchen: { c: '#ff7a68', d: '0.1 15', w: 8 }, garden: { c: '#3fa9f5', d: '15 10', w: 6 }, tubes: { c: '#9a6cf2', d: '0.1 12 18 12', w: 7 } };
// the signposts stand on the open lawn in the near foreground, below the van, where nothing in the house is hidden by them: places on the picture
// (shares of its width and height, at the foot of the post). Each way's line starts at the foot of its post.
const SIGN_PX = { tubes: [0.33, 0.95], kitchen: [0.52, 0.97], garden: [0.71, 0.95] };
const signFoot = (r) => [view.clientWidth * SIGN_PX[r][0], view.clientHeight * SIGN_PX[r][1]];
const LINE = {
  kitchen: [[34.6, 9.3, 0.4], [37.6, 12.0, 0.4], [36.2, 16.0, 0.4], [33.1, 18.0, 0.4], [31.0, 20.4, 0.4], [28.0, 22.0, 0.4], [25.2, 24.6, 0.4], [24.0, 27.0, 0.4]],
  garden: [[43.5, 9.4, 0.15], [43.6, 16.2, 0.15], [48.0, 23.0, 0.15], [50.6, 29.0, 0.15], [43.3, 29.0, 0.15], [45.2, 35.0, 0.15], [41.0, 34.0, 0.15], [34.4, 31.0, 0.15]],
  tubes: [[35.2, 9.9, 0.9], [35.2, 10.6, -0.45], [33.5, 15.0, -0.45], [31.5, 19.5, -0.45], [28.2, 22.5, -0.45], [24.5, 24.5, -0.45], [23.0, 26.2, -0.45], [23.0, 26.3, 0.9]],
};
const told = { one: false, kitchen: false, garden: false, tubes: false };
const opened = new Set(rec.looked || []);
let thisVisit = new Set();
const lastRun = (r) => { const list = rec.runs.filter((x) => x.route === r); return list[list.length - 1] || null; };
const routesTried = () => ROUTES.filter((r) => lastRun(r));

// a polyline of world points as a path on the layer, drawn up to the share f of its length
function pathOf(pts, f = 1, first = null) { const q = [...(first ? [first] : []), ...pts.map((p) => scr(W(...p))).filter(Boolean)]; if (q.length < 2) return ''; let L = 0; const seg = []; for (let i = 1; i < q.length; i++) { const d = Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]); seg.push(d); L += d; }
  let want = L * f, out = `M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}`; for (let i = 1; i < q.length && want > 0; i++) { const k = Math.min(1, want / seg[i - 1]); out += ` L${(q[i - 1][0] + (q[i][0] - q[i - 1][0]) * k).toFixed(1)} ${(q[i - 1][1] + (q[i][1] - q[i - 1][1]) * k).toFixed(1)}`; want -= seg[i - 1]; } return out; }
const svgLine = (r, d) => { const p = PAT[r]; return `<path d="${d}" fill="none" stroke="#1f2a44" stroke-opacity=".75" stroke-width="${p.w + 4}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${p.d}"/><path d="${d}" fill="none" stroke="${p.c}" stroke-width="${p.w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${p.d}"/>`; };

// ============================================================================================================================================
// Part one: choose a way
// ============================================================================================================================================
let partTick = null; tickers.push((t, d) => { if (partTick) partTick(t, d); });
async function partOne(o = {}) {
  S.gen++; const my = S.gen; S.part = 'choose'; S.route = ''; S.paused = false; partTick = null; clearLayer(); hush(); hideAll(); cakeTop.classList.add('hide'); hat.close(); setTray([]); says([]); setFloor(''); view.classList.remove('cs-resulting');
  S.clues = []; setHat(); thisVisit = new Set(); S.visits++;
  for (const g of Object.values((await import('./routes.js')).PROPS)) if (g) g.visible = false;
  if (house.tubes) house.tubes.visible = true; if (house.van) house.van.visible = true; (house.sprinklers || []).forEach((p) => (p.visible = true)); (house.stones || []).forEach((p) => (p.visible = true));
  if (dev.munch && dev.munch.root) dev.munch.root.position.copy(W(48, 16, 0));
  house.open('cutaway', 0); cut(CAMERAS.cake);
  const juno = put('juno', 33.6, 4.4, 'hold', 'smile'); put('teddy', 32.3, 4.0, 'stand', 'grin'); put('granny', 36.0, 14.4, 'stand', 'smile', [33, 12]);
  folk.juno.root.add(box.root); box.root.position.set(0, 0.62, 0.34); box.root.rotation.set(0, 0, 0); box.root.scale.setScalar(1); drawCake();
  const second = routesTried().length > 0 && (S.visits > 1 || AT === 'choose-again');
  // the signposts, each with the small card of its newest run once that way has been tried
  const signs = {}, runCards = {}; for (const r of ROUTES) { const b = el('button', 'cs-sign', `<span class="board">${SIGN[r]}</span><span class="post"></span>`); b.type = 'button'; b.dataset.cs = `sign-${r}`; layer.append(b);
    b.onclick = () => choose(r); signs[r] = b;
    const run = lastRun(r); if (run) { const c = runCard(run); c.onclick = () => review(run); layer.append(c); runCards[r] = c; } }
  const placeSigns = () => { for (const r of ROUTES) { const [x, y] = signFoot(r); signs[r].style.left = `${x}px`; signs[r].style.top = `${y}px`; if (runCards[r]) { runCards[r].style.left = `${x}px`; runCards[r].style.top = `${y - 118}px`; } } };
  // the rings on the nine devices, shown while Sensor Vision is on; they are kept at least 62 pixels apart
  const rings = {}; for (const id of Object.keys(ON_WAY)) { const b = el('button', 'cs-ring'); b.type = 'button'; b.dataset.cs = `ring-${id}`; b.setAttribute('aria-label', DEVICES[id].name); b.dataset.instructTry = ''; layer.append(b);
    if (opened.has(id)) b.classList.add('done'); b.onclick = () => openCard(id); rings[id] = b; }
  const ringPts = () => { const pts = {}; for (const id of Object.keys(rings)) { const p = devAt(id)(); pts[id] = p ? scr(id === 'scanGates' ? W(33.5, 15, 0.35) : id === 'tubeMouth' ? W(35.2, 9.9, 1.0) : p) : null; }
    const ids = Object.keys(pts).filter((k) => pts[k]); for (let it = 0; it < 6; it++) for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) { const a = pts[ids[i]], b = pts[ids[j]], dx = b[0] - a[0], dy = b[1] - a[1], dd = Math.hypot(dx, dy) || 1; if (dd < 64) { const push = (64 - dd) / 2, ux = dx / dd, uy = dy / dd; a[0] -= ux * push; a[1] -= uy * push; b[0] += ux * push; b[1] += uy * push; } }
    return pts; };
  // the garden's dangers say their names under the pointer while Sensor Vision is off
  const dname = el('div', 'cs-dname cs-tell'); dname.hidden = true; layer.append(dname);
  const dangers = [['Sprinklers', () => W(45, 12.5, 0.3)], ['Sprinklers', () => W(50, 13.5, 0.3)], ['Stepping stones', () => W(45.5, 28.8, 0.1)], ['Robot mower', devAt('munch')]].map(([name, at]) => {
    const z = el('div', 'cs-danger'); z.dataset.instructFree = ''; track(z, at); z.onpointerenter = () => { dname.textContent = name; dname.hidden = false; }; z.onpointerleave = () => { dname.hidden = true; };
    z.onpointermove = (e) => { const r = view.getBoundingClientRect(); dname.style.left = `${e.clientX - r.left}px`; dname.style.top = `${e.clientY - r.top}px`; }; return z; });
  let drawK = -1, pagesOn = !!o.pages;
  const vanP = W(33.2, 5.4, 0); const order = Object.keys(ON_WAY).sort((a, b) => devAt(a)().distanceTo(vanP) - devAt(b)().distanceTo(vanP));
  partTick = (t, d) => {
    const pts = ringPts(); for (const [id, b] of Object.entries(rings)) { const q = pts[id]; const was = b.hidden; b.hidden = !vision.awake(id) || !q; if (was && !b.hidden && vision.on) vision.pop(b); if (q) { b.style.left = `${q[0]}px`; b.style.top = `${q[1]}px`; } }
    for (const z of dangers) z.style.visibility = vision.on ? 'hidden' : 'visible'; if (vision.on) dname.hidden = true;
    placeSigns();
    let html = ''; if (drawK >= 0) { drawK = (drawK + d / 2.2) % 3; ROUTES.forEach((r, i) => { const f = drawK >= i + 1 ? 1 : drawK < i ? 0 : drawK - i; if (f > 0) html += svgLine(r, pathOf(LINE[r], f, signFoot(r))); }); } else for (const r of ROUTES) html += svgLine(r, pathOf(LINE[r], 1, signFoot(r)));
    lines.innerHTML = html;
    // the next press: on a second visit the first way not yet tried; else the ringed device nearest the van not yet opened, until three are open
    let next = null; if (!pagesOn) { if (second) { const r = ROUTES.find((x) => !lastRun(x)); if (r) next = signs[r]; } else if (thisVisit.size + 0 < 3 && vision.on) { const id = order.find((x) => !opened.has(x) && !thisVisit.has(x)); if (id) next = rings[id]; } }
    for (const b of [...Object.values(signs), ...Object.values(rings)]) b.classList.toggle('next', b === next);
  };
  function openCard(id) { if (S.part !== 'choose') return; vision.card(id); snd('deviceTick'); decide(); const fresh = !thisVisit.has(id); thisVisit.add(id); opened.add(id); rings[id].classList.add('done');
    rec.looked = [...opened]; saveCake();
    if (fresh) { const ways = new Set([...opened].map((x) => ON_WAY[x])); if (opened.size >= 3 && ways.size >= 2) found(DISCOVERIES, 'cake.eyes', { at: (() => { const q = rings[id].getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; })() }); } }
  async function choose(r) { if (S.part !== 'choose') return; S.part = 'going'; decide(); vision.close(); hush(); partTick = null; lines.innerHTML = ''; clearLayer(); speak('juno', SAYS[r], 2800); snd('pat'); heldBreath();
    const to = r === 'kitchen' ? CAMERAS.kitchen : r === 'garden' ? (await import('./routes.js')).GARDEN_CAM : TUBE_CAM; await glide({ eye: to.eye, at: to.at, fov: to.fov }, 3); if (my !== S.gen) return;
    hush(); const first = !told[r]; told[r] = true; await (r === 'kitchen' ? kitchen : r === 'garden' ? garden : tubes)({ pages: first }); await arrival(r); }
  window.surprise.partOne = { signs, rings, openCard, choose };
  // the opening of the level: Juno's question, and the first run of instruction pages
  if (o.pages) {
    const q = speak('juno', 'Three ways in. Which one has the fewest eyes?', 0);
    await pages([
      { say: ['Turn on Sensor Vision and click the things with rings. Each one will tell you what it would record about a cake box.'],
        show: () => { for (const b of Object.values(signs)) b.dataset.pressOwn = ''; },
        tryIt: { ready: () => vision.on && thisVisit.size > 0, showMe: async () => { await ghost([{ at: vision.button, press: true, then: () => vision.set(true) }, { at: () => rings.frosty, press: true, then: () => { vision.card('frosty'); } }]); await wait(3); vision.close(); } } },
      { say: ['Then click a signpost to choose a way.'], show: () => { drawK = 0; point(Object.values(signs)); }, hide: () => { drawK = -1; point(null); } },
    ], P({ seen: 'opsurprise.cake.told' }));
    q.remove(); if (my !== S.gen) return; for (const b of Object.values(signs)) delete b.dataset.pressOwn; told.one = true;
  }
  pagesOn = false;
  if (second) holdSay('The ways you have tried keep their cards. You can compare them.');
  else if (!o.pages) says(['Then click a signpost to choose a way.']);   // Florence's box is never empty (handover pass)
  window.surprise.partOne = { signs, rings, openCard, choose };
}
function runCard(run) { const c = el('button', 'cs-run'); c.type = 'button'; c.dataset.cs = `run-${run.route}`; c.setAttribute('aria-label', SIGN[run.route]);
  c.innerHTML = `<span class="n">${FLOWER}${run.flowers}</span><span class="n">${EYE}${run.clues.length}</span>`; return c; }
const FLOWER = '<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><g fill="#ff6fae" stroke="#fff" stroke-width="1">' + [0, 72, 144, 216, 288].map((a) => `<circle cx="${11 + Math.sin(a * Math.PI / 180) * 5}" cy="${11 - Math.cos(a * Math.PI / 180) * 5}" r="4"/>`).join('') + '</g><circle cx="11" cy="11" r="3" fill="#ffd84a"/></svg>';
const EYE = '<svg width="24" height="18" viewBox="0 0 30 20" aria-hidden="true"><path d="M2 10 Q15 -2 28 10 Q15 22 2 10Z" fill="#fff" stroke="#8a2f60" stroke-width="2"/><circle cx="15" cy="10" r="4.5" fill="#8a2f60"/></svg>';

// ============================================================================================================================================
// Part three: the arrival and the result
// ============================================================================================================================================
// PROUD-PLAN item 3a: from the west end of the Sun Room, so that the old cold cabinet and Juno's and Teddy's faces are in the picture, clear of the table
// (17 Dec 2026: aimed nearer the cabinet and widened, so that both faces stand left of the clue cards; pictures/r1-work/cam2/F.jpg)
const SUN_CAM = camOf(19.7, 31.0, 1.55, 21.6, 28.7, 1.0, 50);
async function arrival(route, o = {}) {
  S.gen++; const my = S.gen; S.part = 'arrival'; partTick = null; setFloor(''); clearLayer(); hush(); hideAll(); setTray([]); cakeTop.classList.add('hide'); vision.close(); setTimeout(() => hat.close(), 2600 / SPEED);
  const routesMod = await import('./routes.js'); for (const g of Object.values(routesMod.PROPS)) if (g) g.visible = false; if (house.tubes) house.tubes.visible = true; if (house.van) house.van.visible = false;
  house.open('none', 0); cut(SUN_CAM);
  const juno = put('juno', route === 'garden' ? 33.4 : 24.2, route === 'garden' ? 31.0 : 26.6, 'tiptoe', 'smile'); folk.juno.root.add(box.root); box.root.position.set(0, 0.62, 0.34); box.root.rotation.set(0, 0, 0); box.root.scale.setScalar(1); box.setFlowers(10 - S.lost);
  const teddy = put('teddy', 22.3, 29.7, 'stand', 'grin', [21, 28.2]);
  if (route === 'garden') { if (house.gardenDoor) try { house.gardenDoor(1); } catch (e) { /* the door */ } } else if (house.slideBookcase) house.slideBookcase(1, 1.2);
  const cab = el('div', 'cs-label cs-tell', NOT_CONNECTED); cab.hidden = true; track(cab, () => W(21, 28.2, 2.9)); partTick = () => { cab.hidden = !vision.on || S.part !== 'arrival'; };
  view.classList.remove('cs-resulting');
  const a = juno.root.position.clone(), b = W(23.5, 29.9); juno.face(Math.atan2(b.x - a.x, b.z - a.z)); snd('tiptoe');
  await tw(o.instant ? 0.01 : 2.2, (q) => { juno.root.position.lerpVectors(a, b, ease(q)); }); if (my !== S.gen) return;
  juno.face(Math.atan2(s.eye[0] - juno.root.position.x, s.eye[2] - juno.root.position.z)); juno.pose('up');
  const cd = house.cabinetDoor; snd('latch'); if (cd) await tw(o.instant ? 0.01 : 0.9, (q) => { cd.rotation.y = -q * 1.7; }); teddy.pose('point');
  if (my !== S.gen) return;
  const run = cakeRun(route, S.choices);
  if (run.flowers !== 10 - S.lost || run.clues.length !== S.clues.length) console.warn('cake smuggler: the live count and nook.js differ', run, S.lost, S.clues);
  const entry = { route, flowers: run.flowers, clues: run.clues, choices: JSON.parse(JSON.stringify(S.choices)) };
  if (!o.review) { rec.runs.push(entry); if (!rec.first) rec.first = { route, flowers: run.flowers, clues: [...run.clues] }; saveCake(); }
  await result(entry, o);
}
let flipped = false;
async function result(run, o = {}) {
  // PROUD-PLAN item 3a: Sensor Vision is switched off for the result and the end, so that the room has its own morning light
  if (vision.on) vision.set(false);
  const my = S.gen; S.part = 'result'; S.lastResult = run; flipped = false; view.classList.add('cs-resulting'); S.clues = [...run.clues]; S.lost = 10 - run.flowers; setHat();
  const dl = (sec) => (o.instant ? Promise.resolve() : wait(sec));
  // evidence first: the way on a small drawing of the house, what was chosen on it, and the cake
  const ev = el('div', 'cs-evidence'); layer.append(ev);
  const map = el('div', 'cs-ev', houseMap(run.route)); ev.append(map); await dl(0.5);
  const ch = el('div', 'cs-ev', `<div class="chips">${choicesOf(run).join('')}</div>`); ev.append(ch); await dl(0.5);
  const cake = el('div', 'cs-ev plain', cakeSVG(run.flowers, true)); cake.querySelector('svg').setAttribute('height', '190'); cake.querySelector('svg').setAttribute('width', '166'); ev.append(cake); await dl(0.6); if (my !== S.gen) return;
  // the clue cards slide out in a row under the hat
  const row = el('div', 'cs-clues'); layer.append(row);
  const cards = run.clues.map((id, i) => { const c = clueCard(id, run); row.append(c); return c; });
  for (const c of cards) { c.classList.add('in'); snd('clueRun'); await dl(0.25); }
  if (my !== S.gen) return;
  // then the two sentences, and then their marks
  const fl = run.flowers, nc = run.clues.length, mCake = fl >= 8 ? 'g' : fl >= 5 ? 'f' : 'p', mClue = nc <= 1 ? 'g' : nc <= 3 ? 'f' : 'p';
  const sent = el('div', 'cs-sent'); sent.innerHTML = `<p class="cs-tell"><span>The cake has ${fl} of 10 sugar flowers in place.</span><i class="cs-mark ${mCake}" hidden>${MARK[mCake]}</i></p><p class="cs-tell"><span>Nook collected ${nc} ${nc === 1 ? 'clue' : 'clues'} on this way.</span><i class="cs-mark ${mClue}" hidden>${MARK[mClue]}</i></p>`;
  ev.append(sent); await dl(0.7); for (const m of sent.querySelectorAll('.cs-mark')) m.hidden = false; if (mCake === 'g' && mClue === 'g') { chime(); if (!o.review) bright(); }
  holdSay(FLO[run.route]);
  // discoveries: two ways that differ in how many clues they gave (game/PART-2-PLAN.md, section 3: the numbers can then be compared); a careful way
  const ways = routesTried(); const cakeEl = cake.getBoundingClientRect();
  if (new Set(ways.map((r) => lastRun(r).clues.length)).size >= 2 && !o.review) found(DISCOVERIES, 'cake.ways', { at: [cakeEl.left + cakeEl.width / 2, cakeEl.top + cakeEl.height / 2] });
  if (nc <= 1 && fl >= 7 && !o.review) { const r = (cards[0] || hat.el).getBoundingClientRect(); found(DISCOVERIES, 'cake.careful', { at: [r.left + r.width / 2, r.top + r.height / 2] }); }
  // trying again, and keeping
  const again = btn('Try another way', '', () => { decide(); partOne({}); }); again.dataset.cs = 'again';
  const keepB = btn('Keep this cake', 'sun', () => { COUNTS.moveOn++; keep(run); }); keepB.dataset.cs = 'keep';
  setTray([again, keepB]);
  const mark = () => { const two = routesTried().length >= 2; if (cards.length && !flipped) { cards[0].classList.add('next'); again.classList.remove('next'); keepB.dataset.pressOwn = ''; } else { cards.forEach((c) => c.classList.remove('next')); delete keepB.dataset.pressOwn; again.classList.toggle('next', !two); if (!two) keepB.dataset.pressOwn = ''; } };
  cards.forEach((c) => c.addEventListener('click', () => { flipped = true; mark(); })); mark();
  if (AT === 'card' && cards[0]) cards[0].click();
}
function clueCard(id, run) { const c = CARDS[id] || {}, tubes = run.route === 'tubes' && id === 'bakery-label', dev0 = tubes ? 'The parcel tubes' : c.device, txt = tubes ? 'The parcel came from Honeycrumb Bakery.' : c.text;
  const b = el('button', 'cs-clue'); b.type = 'button'; b.dataset.cs = `clue-${id}`;
  const front = `<div class="face"><div class="head"><i>${EYE}</i><span>${dev0}</span></div><div>${txt}</div></div>`, back = `<div class="face"><div class="head"><i>${HAND}</i><span>${dev0}</span></div>${backOf(id, run)}</div>`;
  b.innerHTML = front; let isBack = false; b.onclick = () => { isBack = !isBack; b.classList.remove('flip'); void b.offsetWidth; b.classList.add('flip'); snd('page'); setTimeout(() => { b.innerHTML = isBack ? back : front; b.classList.toggle('back', isBack); }, 170); }; return b; }
const HAND = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3 v9 M9 12 v-3 a1.5 1.5 0 0 1 3 0 v3 M12 10 a1.5 1.5 0 0 1 3 0 v2 M15 11 a1.5 1.5 0 0 1 3 0 v4 c0 4-2.5 6-6 6 s-6-2-7-5 l-1.5-3 a1.5 1.5 0 0 1 2.6-1.4 L7 13 V3 a1 1 0 0 1 2 0" fill="#fff" stroke="#1f2a44" stroke-width="1.6" stroke-linejoin="round"/></svg>';
// the back of a card: the choice that made it. Only Frosty's sentence is written; the others show the words of the choice itself (NEW-WORDS.md)
function backOf(id, run) {
  const q = (w) => `<div>“${w}”</div>`;
  switch (id) {
    case 'bakery-label': return q(run.route === 'tubes' ? 'Scan it and take the fast track' : 'Read the label');
    case 'cake-seen': case 'candles-seen': return '<div>You let Frosty look inside. Frosty only needed to keep the box cold.</div>';
    case 'box-opened': return q('Let Ladle unpack it');
    case 'patio-box': return q('Across the patio');
    case 'cold-fragile': return q('Scan it and ride the lift');
    case 'tube-destination': return '<div>The tubes have to know where to send the pod. That one cannot be avoided on this way.</div>';
    case 'box-seen': return `<svg width="120" height="56" viewBox="0 0 120 56" aria-hidden="true"><path d="M14 6 L64 50 L4 50 Z" fill="#9feff4" opacity=".6"/><rect x="4" y="2" width="20" height="12" rx="3" fill="#f4ead2" stroke="#1f2a44"/><ellipse cx="34" cy="48" rx="22" ry="6" fill="#ffdf3d" stroke="#1f2a44"/><rect x="70" y="20" width="22" height="26" rx="2" fill="#fff" stroke="#1f2a44"/></svg>`;
    case 'joined-bakery-room': return `<svg width="120" height="56" viewBox="0 0 120 56" aria-hidden="true"><rect x="6" y="8" width="44" height="40" rx="5" fill="#ffe3ef" stroke="#8a2f60"/><rect x="70" y="8" width="44" height="40" rx="5" fill="#ffe3ef" stroke="#8a2f60"/><path d="M52 28 h16 M62 22 l6 6 -6 6" stroke="#1f2a44" stroke-width="3" fill="none"/></svg>`;
    default: return '';
  }
}
// the small drawing of the house with the way taken, in that way's own pattern
function houseMap(route) { const X = (e) => (e - 10) * 3.6, Y = (sv) => (sv - 2) * 3.6, rect = (e0, e1, s0, s1, f, st = '#9aa3b5') => `<rect x="${X(e0)}" y="${Y(s0)}" width="${X(e1) - X(e0)}" height="${Y(s1) - Y(s0)}" fill="${f}" stroke="${st}" stroke-width="1.2"/>`;
  const p = PAT[route], pts = LINE[route].map(([e, sv]) => `${X(e).toFixed(1)},${Y(sv).toFixed(1)}`).join(' ');
  return `<svg width="190" height="160" viewBox="0 0 160 136" aria-hidden="true"><rect x="0" y="0" width="160" height="136" rx="8" fill="#d6ecc4"/>${rect(42, 52, 9.3, 23, '#b9e09a', 'none')}${rect(40, 50, 24, 32, '#9fd0f2', '#6aa8cc')}${rect(46, 52, 32, 38, '#e6f6ee', '#8ab0a0')}${rect(34, 40, 27, 33, '#e8dcc8')}
${rect(11.7, 42.3, 8.7, 27.3, '#fbf6ea', '#6b7385')}${rect(32, 42, 9, 18, '#e6efd9')}${rect(28, 34, 18, 27, '#f6e6d4')}${rect(18, 28, 18, 27, '#e8ddd0')}${rect(18, 34, 27, 35, '#fff6dc', '#6b7385')}${rect(31, 37, 1, 7.5, '#f4f0e6', '#6b7385')}
<polyline points="${pts}" fill="none" stroke="#1f2a44" stroke-opacity=".7" stroke-width="${p.w / 2 + 2.5}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${p.d.split(' ').map((v) => (+v / 2.4).toFixed(2)).join(' ')}"/><polyline points="${pts}" fill="none" stroke="${p.c}" stroke-width="${p.w / 2}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${p.d.split(' ').map((v) => (+v / 2.4).toFixed(2)).join(' ')}"/></svg>`; }
// what was chosen on the way, as small pictures with the words of the choices
const pic = (svg, words = '') => `<span class="chip">${svg}${words ? `<span>${words}</span>` : ''}</span>`;
const DROP = '<svg width="16" height="20" viewBox="0 0 16 20" aria-hidden="true"><path d="M8 1 C3 8 2 11 2 13 a6 6 0 0 0 12 0 c0-2-1-5-6-12Z" fill="#4fb3ff" stroke="#1f2a44" stroke-width="1.2"/></svg>';
const STEP = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><ellipse cx="6" cy="11" rx="3.4" ry="5" fill="#1f2a44"/><ellipse cx="13" cy="6" rx="3" ry="4.4" fill="#1f2a44"/></svg>';
const LEV = (loop) => `<svg width="22" height="22" viewBox="0 0 44 44" aria-hidden="true"><rect x="6" y="34" width="32" height="6" rx="3" fill="#1f2a44"/><path d="M22 36 L${loop ? 32 : 12} 10" stroke="#1f2a44" stroke-width="5" stroke-linecap="round"/><circle cx="${loop ? 32 : 12}" cy="9" r="6" fill="#c43a5a"/></svg>`;
const DEVPIC = (c) => `<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="3" width="16" height="14" rx="4" fill="${c}" stroke="#1f2a44" stroke-width="1.2"/><circle cx="7.5" cy="10" r="1.8" fill="#13202e"/><circle cx="12.5" cy="10" r="1.8" fill="#13202e"/></svg>`;
function choicesOf(run) { const c = run.choices || {}, out = [];
  if (run.route === 'kitchen') { out.push(pic(DEVPIC('#c8743e'), c.beep === 'read' ? 'Read the label' : 'Just count it')); out.push(pic(EYE, '') + (c.seen ? pic(STEP, '') : ''));
    out.push(pic(DEVPIC('#eef0ea'), c.frosty === 'look' ? 'Yes, and have a look inside' : c.frosty === 'cold' ? 'Keep it cold, but do not look' : 'No, thank you'));
    out.push(pic(DEVPIC('#c8743e'), c.ladle === 'unpack' ? 'Let Ladle unpack it' : c.ladle === 'job' ? 'Give Ladle another job' : '') + (c.ladle === 'slip' ? pic(STEP + STEP, '') : '')); }
  else if (run.route === 'garden') { out.push(pic(DROP.repeat(Math.max(1, (c.sprinklers || []).reduce((a, b) => a + b, 0))), '')); if (c.munch) out.push(pic(DEVPIC('#3f8a5a'), ''));
    out.push(pic(STEP, c.way === 'patio' ? 'Across the patio' : 'Over the stepping stones')); if (c.splashes) out.push(pic(DROP.repeat(c.splashes), '')); }
  else { out.push(pic(DEVPIC('#2f6f7a'), c.scan1 ? 'Scan it and take the fast track' : 'No scan, take the slow track')); out.push(pic((c.loops || [0, 0, 0]).map((l) => LEV(!!l)).join(''), ''));
    out.push(pic(DEVPIC('#2f6f7a'), c.scan2 ? 'Scan it and ride the lift' : 'No scan, go round')); }
  return out; }

// a run seen again from its card by the signpost
async function review(run) { decide(); S.gen++; S.choices = run.choices; S.clues = [...run.clues]; S.lost = 10 - run.flowers; await arrival(run.route, { review: true }); }

// ============================================================================================================================================
// Keeping a cake, and the end of the level
// ============================================================================================================================================
async function keep(run) {
  const tried = routesTried(); clearLayer(); setTray([]); hat.close();
  if (tried.length >= 2) {
    S.part = 'keep'; holdSay('The ways you have tried keep their cards. You can compare them.');
    const row = el('div', ''); row.style.cssText = 'position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);display:flex;gap:22px;z-index:6;';
    layer.append(row); const pickP = new Promise((res) => { for (const r of tried) { const c = runCard(lastRun(r)); c.classList.add('pick'); c.style.position = 'relative'; c.style.transform = 'none'; c.style.fontSize = '22px';
      c.insertAdjacentHTML('afterbegin', `<span style="display:inline-block;width:46px">${svgMini(r)}</span>`); c.onclick = () => { decide(); res(lastRun(r)); }; row.append(c); } });
    run = await pickP; row.remove(); says([]);
  }
  S.part = 'keeping'; rec.kept = { route: run.route, flowers: run.flowers, clues: [...run.clues] }; saveCake(); S.clues = [...run.clues]; setHat(true); box.setFlowers(run.flowers);
  // Juno puts that cake in the cabinet and shuts the door
  const juno = folk.juno, cabP = W(21.1, 28.6, 1.0), wp = new THREE.Vector3(); box.root.getWorldPosition(wp); house.root.attach(box.root);
  juno.pose('hold'); await tw(1.2, (q) => { box.root.position.lerpVectors(house.root.worldToLocal(wp.clone()), house.root.worldToLocal(cabP.clone()), ease(q)); });
  const cd = house.cabinetDoor; if (cd) await tw(0.8, (q) => { cd.rotation.y = -(1 - q) * 1.7; }); snd('latch'); box.root.visible = false;
  S.part = 'end'; says(['The cake is in. One line of Juno\'s list is done.']); jingle();
  const list = el('div', 'cs-list', LIST); layer.append(list);
  if (parent !== window) parent.postMessage({ operationSurprise: 'end', part: PART }, '*');
  const last = btn(NEXT_WORDS || 'Play again', 'sun', () => { COUNTS.moveOn++; if (parent !== window && NEXT_WORDS) parent.postMessage({ operationSurprise: 'next', part: PART }, '*'); else { const u = new URL(location.href); u.searchParams.delete('at'); location.href = u.href; } });
  last.dataset.cs = 'last'; setTray([last]);
}
const svgMini = (r) => `<svg width="46" height="22" viewBox="0 0 46 22" aria-hidden="true"><path d="M3 11 H43" stroke="${PAT[r].c}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${PAT[r].d.split(' ').map((v) => (+v / 2).toFixed(1)).join(' ')}"/></svg>`;
// Juno's list: five lines drawn as small pictures (the words of the lines are not written yet; NEW-WORDS.md), the first ticked
// PROUD-PLAN round 2, item 5: the same five labels as Juno's list on the house map (game/game.js, LIST_WORDS); the 18:00 clock picture is dropped
const LIST_LABELS = ['The cake', 'The guests', 'The decorations', 'A polite welcome', 'The last half hour'];
const LIST = `<svg width="380" height="330" viewBox="0 0 380 330" aria-hidden="true"><rect x="10" y="10" width="360" height="310" rx="6" fill="#fffdf4" stroke="#c9bba6" stroke-width="3"/><rect x="160" y="2" width="60" height="18" rx="4" fill="#ff9cc6" opacity=".8"/>
${[0, 1, 2, 3, 4].map((i) => `<line x1="34" y1="${80 + i * 52}" x2="346" y2="${80 + i * 52}" stroke="#d8e4f2" stroke-width="2"/><rect x="34" y="${42 + i * 52}" width="30" height="30" rx="6" fill="#fff" stroke="#1f2a44" stroke-width="2.5"/>`).join('')}
<path d="M38 58 l8 9 l16 -20" stroke="#2f8a4a" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<g transform="translate(84 40)"><rect x="0" y="8" width="34" height="24" rx="3" fill="#fbfaf6" stroke="#1f2a44" stroke-width="2"/><rect x="6" y="16" width="22" height="10" rx="3" fill="#ffd6e4"/><circle cx="11" cy="15" r="3" fill="#ff6fae"/><circle cx="18" cy="15" r="3" fill="#ffd84a"/><circle cx="25" cy="15" r="3" fill="#9a6cf2"/></g>
<g transform="translate(84 94)"><rect x="0" y="4" width="40" height="24" rx="4" fill="#9feff4" stroke="#1f2a44" stroke-width="2"/><circle cx="12" cy="16" r="5" fill="#1f2a44"/><path d="M22 12 h12 M22 20 h9" stroke="#1f2a44" stroke-width="2.5"/></g>
<g transform="translate(84 146)"><circle cx="10" cy="16" r="9" fill="none" stroke="#1f2a44" stroke-width="3"/><circle cx="28" cy="16" r="9" fill="none" stroke="#1f2a44" stroke-width="3"/><circle cx="46" cy="16" r="9" fill="none" stroke="#1f2a44" stroke-width="3"/></g>
<g transform="translate(84 198)"><path d="M16 2 C8 14 6 18 6 22 a10 10 0 0 0 20 0 c0-4-2-8-10-20Z" fill="#4fb3ff" stroke="#1f2a44" stroke-width="2"/><path d="M34 26 h22" stroke="#1f2a44" stroke-width="3"/></g>
${LIST_LABELS.map((w, i) => `<text x="${i === 4 ? 84 : 176}" y="${66 + i * 52}" font-size="19" font-weight="700" fill="#1f2a44">${w}</text>`).join('')}</svg>`;

// ============================================================================================================================================
// The start, and ?at=
// ============================================================================================================================================
glass(DISCOVERIES, { slip: 'top' });
go();
showTitle(view, 'Operation Surprise', 'Cake Smuggler', 3000);
const sample = { kitchen: { beep: 'read', seen: true, frosty: 'look', ladle: 'unpack' } };
async function jump(at) {
  const R = await import('./routes.js');
  const route = at.split('-')[0];
  if (at === 'told-1' || at === 'told-2') { const p = partOne({ pages: true }); if (at === 'told-2') { await wait(0.4); vision.set(true); await wait(0.3); window.surprise.partOne.openCard('frosty'); await wait(0.4); const n = document.querySelector('[data-instruct="next"]'); if (n) n.click(); } return p; }
  if (at === 'choose') return partOne({});
  if (at === 'result-same' || at === 'result-differ') { rec.runs.push({ route: 'kitchen', flowers: 10, clues: at === 'result-same' ? ['door-card'] : ['bakery-label', 'box-seen', 'cake-seen'], choices: {} }, { route: 'garden', flowers: 8, clues: ['door-card'], choices: {} }); return result(rec.runs[1]); }
  if (at === 'choose-again') { rec.runs.push({ route: 'kitchen', flowers: 10, clues: ['bakery-label', 'box-seen', 'cake-seen', 'candles-seen', 'box-opened'], choices: sample.kitchen }); return partOne({}); }
  if (['kitchen', 'garden', 'tubes'].includes(route)) { const pagesOn = /told/.test(at); if (pagesOn) told[route] = true; const fn = R[route];
    const p = fn({ pages: pagesOn, at }); if (at === 'garden-told-2' || at === 'tubes-told-2') { await wait(0.5); if (route === 'garden') { /* walk a step by holding */ const c = document.getElementById('c'), r = c.getBoundingClientRect(); c.dispatchEvent(new PointerEvent('pointerdown', { button: 0, clientX: r.left + 300, clientY: r.top + 300, bubbles: true })); await wait(1.0); window.dispatchEvent(new PointerEvent('pointerup', { button: 0 })); }
      else document.querySelector('[data-cs="lever-1"]').click(); await wait(0.4); const n = document.querySelector('[data-instruct="next"]'); if (n) n.click(); }
    await p; return arrival(route); }
  const k = { route: 'kitchen', flowers: 10, clues: ['bakery-label', 'box-seen', 'cake-seen', 'candles-seen', 'box-opened'], choices: sample.kitchen };
  S.choices = k.choices; S.clues = [...k.clues]; S.lost = 0;
  if (at === 'arrival') return arrival('kitchen');
  if (at === 'result' || at === 'card') return arrival('kitchen', { instant: true });
  if (at === 'keep' || at === 'end') { rec.runs.push({ route: 'garden', flowers: 7, clues: [], choices: { sprinklers: [1, 0], munch: 0, way: 'stones', splashes: 1, doors: [1, 0] } }); await arrival('kitchen', { instant: true });
    document.querySelector('[data-cs="keep"]').click(); if (at === 'end') { await wait(0.3); const c = document.querySelector('.cs-run.pick'); if (c) c.click(); } }
}
if (AT) jump(AT); else partOne({ pages: true });
