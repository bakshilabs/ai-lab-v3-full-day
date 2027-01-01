// Cake Smuggler, part two: the three ways in (BRIEF.md, "Part two"). Each way returns when Juno, or the pod, has arrived.
//   kitchen(o)  clicking tiles in time, and answering the machines that offer help
//   garden(o)   holding the mouse button to walk past sprinklers, Munch, the stepping stones and the greenhouse doors
//   tubes(o)    setting junction levers and scan gates ahead of a pod that travels by itself, with Pause
// o.pages: run the route's instruction pages first; o.at: open at one step (for ?at=).
import { CAMERAS } from '../../house/layout.js';
import { pages, point, ghost } from '../../../instruct/instruct.js';
import { tw, wait, ease } from '../../../level-kit/stage.js';
import { S, s, house, folk, vision, dev, box, view, THREE, W, says, setTray, btn, el, track, untrack, clearLayer, scr, put, hideAll, speak, hush, devAt, machineHead,
  drawCake, cakeTop, loseFlower, snd, addClue, paleCard, holdSay, setFloor, cut, camOf, tickers, lines, layer, SPEED } from './core.js';
import { ambience } from '../../house/house-sound.js';
import { seeFlower, safely, clearFlowers, tread, watched, musicBack } from './feel.js';
import { kitchenTiles, blinkCone, sprinkler, stone, slidingDoor, tubeNet, soilFace, pod, hatch } from './props.js';

const P = (opts) => ({ say: says, tray: (els) => setTray(els), button: btn, ...opts });
const near = (a, b, r) => Math.abs(a - b) < r;
let tick = null; tickers.push((t, d) => { if (tick) tick(t, d); });
function begin(route) { S.gen++; tick = null; S.route = route; S.part = route; S.clues = []; S.lost = 0; S.mins = 0; S.paused = false; clearLayer(); hush(); hideAll(); vision.close(); clearFlowers(); musicBack();
  for (const g of Object.values(PROPS)) if (g) g.visible = false; if (house.tubes) house.tubes.visible = true; if (house.van) house.van.visible = true;
  (house.sprinklers || []).forEach((p) => (p.visible = true)); (house.stones || []).forEach((p) => (p.visible = true)); folk.juno.root.add(box.root); box.root.position.set(0, 0.62, 0.34); box.root.rotation.set(0, 0, 0); box.root.scale.setScalar(1); box.root.visible = true;
  cakeTop.classList.remove('hide'); drawCake(); setFloor(FLOOR[route]); says([FLOOR[route]]); }
// Florence's box falls back to the route's first instruction sentence whenever nothing else is said, so that it is never empty
const FLOOR = { kitchen: 'Click the floor tile with the ring, and Juno will tiptoe one tile. The machines in the kitchen will offer to help as she passes.',
  garden: 'Hold the mouse button down to walk. Let go to stop.', tubes: 'The pod travels by itself. Click a lever to change which way its junction sends the pod.' };
export const PROPS = { kitchen: null, garden: null, tubes: null };
const group = (name) => { if (!PROPS[name]) { PROPS[name] = new THREE.Group(); house.root.add(PROPS[name]); } PROPS[name].visible = true; return PROPS[name]; };

// ============================================================================================================================================
// Route A: through the kitchen
// ============================================================================================================================================
// tiles 5 and 6 stand where the kitchen camera can see them: the pantry door itself is beside the camera, out of the picture, and a tile nearer
// to it fell under the Sensor Vision button's words or below the picture, where it could not be pressed (handover pass, 15 December 2026)
export const TILES = [[39.25, 11.35], [38.45, 12.55], [37.65, 13.75], [36.95, 15.25], [36.35, 14.55], [35.75, 15.0]];
const JSTART = [39.95, 10.35];
let kitProps = null;
function kitchenProps() { if (kitProps) { PROPS.kitchen.visible = true; return kitProps; } const g = group('kitchen');
  kitProps = { tiles: kitchenTiles(g, TILES), cone: blinkCone(g) };
  // Beep stands at the bay door at the far right of this view (BRIEF: "The bay door is at the far right"); the house has it by the hall door (QUESTIONS.md)
  const b = dev.beep; if (b && b.root) { const to = W(40.85, 9.2, 1.9), dlt = to.clone().sub(b.root.position); b.root.position.add(dlt); if (b.sense) b.sense.position.add(dlt); if (b.anchor) b.anchor.add(dlt); if (b.ringHome) b.ringHome.add(dlt); }
  return kitProps; }

export async function kitchen(o = {}) {
  begin('kitchen'); const my = S.gen, K = kitchenProps(); house.open('none', 0); cut(CAMERAS.kitchen); if (house.van) house.van.visible = false;
  const C = S.choices = { beep: null, seen: false, frosty: null, ladle: null };
  const k = { at: 0, moving: false, lock: false, pagesOn: !!o.pages, ladleJob: false, told2: false, frostyNo: false, done: null };
  const granny = put('granny', 39.35, 16.35, 'hold', 'smile'); const juno = put('juno', ...JSTART, 'hold', 'smile');
  ambience('kitchen');
  const tile = el('button', 'cs-tile'); tile.type = 'button'; tile.setAttribute('aria-label', 'Floor tile'); tile.dataset.cs = 'tile';
  const tilePos = () => (k.at < 6 ? W(...TILES[k.at], 0.33) : null); track(tile, tilePos);
  const bowl = el('button', 'cs-ring'); bowl.type = 'button'; bowl.dataset.cs = 'bowl'; bowl.hidden = true; const bowlAt = () => W(39.0, 16.9, 1.45); track(bowl, bowlAt);
  const bowlWords = el('div', 'cs-label cs-tell', 'Give Ladle another job'); bowlWords.hidden = true; track(bowlWords, bowlAt, 0, 34);
  // the next tile shows its ring unless a machine's chips are open (at Ladle, tile 6 stays: slipping past is one of the choices); during the page only tile 1
  const showTile = () => { const free = !k.lock || k.at === 5; tile.hidden = !(free && k.at < 6) || k.moving || (k.pagesOn && k.at >= 1); tile.classList.toggle('next', !k.lock); };
  const stepTo = async (n) => { k.moving = true; showTile(); juno.pose('tiptoe'); snd('tiptoe'); const a = juno.root.position.clone(), b = W(...TILES[n - 1]);
    await tw(1, (q) => { const e = ease(q); juno.root.position.lerpVectors(a, b, e); juno.root.position.y = a.y + Math.sin(q * Math.PI) * 0.06; }); if (my !== S.gen) return;
    juno.pose('hold'); k.at = n; k.moving = false; if (n === 4 && !C.seen && !k.pagesOn) safely('blink', 'puff'); S.mins = n * 8 / 6; drawCake(); arrive(n); };
  const ask = (chips) => { k.lock = true; showTile(); setTray(chips.map(([label, fn]) => { const b = btn(label, 'sun', () => { setTray([]); fn(); }); b.dataset.cs = 'chip'; return b; })); };
  const free = () => { k.lock = false; showTile(); if (!k.told2 && k.at === 1) { k.told2 = true; holdSay('Blink looks along the worktop and back. With Sensor Vision on you can see where it is looking.'); } };
  const beepAsk = () => { speak('beep', 'A parcel! Shall I read the label?', 3600, machineHead('beep', 0.4)); snd('deviceTick');
    ask([['Read the label', async () => { C.beep = 'read'; await addClue('bakery-label', devAt('beep')()); free(); }], ['Just count it', async () => { C.beep = 'count'; await paleCard('count-only', devAt('beep')()); free(); }]]); };
  const frostyAsk = async () => { const fr = dev.frosty.fr; snd('fridge'); tw(0.6, (q) => { fr.door.rotation.y = -q * 0.5; });
    speak('frosty', 'That feels cold! It should be in here. Shall I take it?', 4200, machineHead('frosty', 2.0));
    ask([['Yes, and have a look inside', async () => { C.frosty = 'look'; await addClue('cake-seen', devAt('frosty')()); await addClue('candles-seen', devAt('frosty')()); close(); }],
      ['Keep it cold, but do not look', async () => { C.frosty = 'cold'; await tw(0.5, (q) => { fr.drawer.position.z = 0.55 + q * 0.5; }); await wait(2); await tw(0.5, (q) => { fr.drawer.position.z = 1.05 - q * 0.5; }); paleCard('cold-moment', devAt('frosty')()); close(); }],
      ['No, thank you', () => { C.frosty = 'no'; k.frostyNo = true; close(); }]]);
    const close = () => { tw(0.6, (q) => { fr.door.rotation.y = -(1 - q) * 0.5; }); free(); }; };
  const ladleAsk = () => { speak('ladle', 'Shopping! I will unpack it.', 3600, machineHead('ladle', 0.2)); snd('motor');
    bowl.hidden = false; bowlWords.hidden = false; k.lock = true; showTile();
    const unpack = async () => { C.ladle = 'unpack'; bowl.hidden = bowlWords.hidden = true; setTray([]); k.ladleBusy = 'reach'; await tw(1.2, () => {}); box.root.position.y = 0.66; await wait(0.6); box.root.position.y = 0.62; k.ladleBusy = null; await addClue('box-opened', devAt('ladle')()); k.lock = false; showTile(); tile.classList.add('next'); };
    const b1 = btn('Let Ladle unpack it', 'sun', unpack); b1.dataset.cs = 'chip'; b1.dataset.pressOwn = ''; setTray([b1]);
    bowl.onclick = () => { C.ladle = 'job'; k.ladleJob = true; bowl.hidden = bowlWords.hidden = true; setTray([]); granny.pose('up'); snd('clink'); setTimeout(() => granny.pose('hold'), 1500 / SPEED); k.lock = false; showTile(); tile.classList.add('next'); };
    k.unpack = unpack; };
  const arrive = (n) => { if (n === 1 && !k.pagesOn) beepAsk(); else if (n === 4) frostyAsk(); else if (n === 5) ladleAsk(); else if (n === 6) finish(); else { showTile(); checkSeen(); } };
  const stirring = () => k.ladleJob || (S.T % 8) < 4;
  tile.onclick = async () => { if (k.moving || k.at >= 6) return; if (k.at === 5 && C.ladle == null) { if (stirring()) { C.ladle = 'slip'; bowl.hidden = bowlWords.hidden = true; setTray([]); snd('shh'); } else { await k.unpack(); return; } }
    if (k.lock && k.at !== 5) return; stepTo(k.at + 1); };
  const finish = async () => { tile.hidden = true; if (k.frostyNo) { loseFlower(seeFlower); } snd('latch'); const y0 = juno.root.position.y; await tw(1, (q) => { juno.root.position.lerpVectors(W(...TILES[5]), W(33.1, 18.6), q); juno.root.position.y = y0; }); juno.root.visible = false; if (k.done) k.done(); };
  // Blink's cone runs on a six-second sweep: over tile 2 for three seconds, then over tile 3
  const coneTile = () => ((S.T % 6) < 3 ? 2 : 3);
  const caught = async () => { if (C.seen) return; C.seen = true; juno.expr('o'); speak('juno', 'eep', 1600); snd('eyelid'); const bk = dev.blink.cam; if (bk) { tw(0.3, (q) => { bk.lid.scale.y = 1 + Math.sin(q * Math.PI) * 4; }); } await addClue('box-seen', devAt('blink')()); juno.expr('smile'); };
  const checkSeen = () => { if (!k.moving && (k.at === 2 || k.at === 3) && coneTile() === k.at && !k.pagesOn) caught(); };
  tick = (t, d) => { const ct = coneTile(), tp = W(...TILES[ct - 1], 0.3), bp = devAt('blink')(); K.cone.aim(bp, tp); K.cone.set(vision.awake('blink'));
    if (k.at < 6) { tread(k.pagesOn || k.at < 1 && !k.moving ? null : k.moving); watched(!k.pagesOn && k.at > 0 && Math.abs(ct - k.at) <= 1); } else musicBack();
    const bk = dev.blink.cam; if (bk) { const want = ct === 2 ? 0.25 : -0.2; bk.root.rotation.y += (-Math.PI / 2 + want - bk.root.rotation.y) * Math.min(1, d * 4); }
    checkSeen();
    // Ladle: stirring Granny Wren's bowl for four seconds, free for four, on its ceiling rail
    const la = dev.ladle.la; if (la) { const st = stirring() && k.ladleBusy !== 'reach', goal = st ? -3.0 : (k.at >= 4 ? -2.2 : -1.0); la.cart.position.z += (goal - la.cart.position.z) * Math.min(1, d * 2.5); la.shoulder.rotation.y = st ? Math.sin(S.T * 6) * 0.6 : la.shoulder.rotation.y * 0.9; la.elbow.rotation.x = st ? 0.9 + Math.sin(S.T * 6) * 0.15 : (k.ladleBusy === 'reach' ? 0.3 : 0.7); } };
  showTile();
  const done = new Promise((r) => { k.done = r; });
  if (o.at) { const n = { 'kitchen-beep': 1, 'kitchen-frosty': 4, 'kitchen-ladle': 5 }[o.at] || 0; if (n) { k.pagesOn = false; if (n > 1) { C.beep = 'read'; S.clues.push('bakery-label'); } juno.root.position.copy(W(...TILES[n - 1])); k.at = n; S.mins = n * 8 / 6; drawCake(); arrive(n); } }
  if (o.pages) {
    await pages([{ say: ['Click the floor tile with the ring, and Juno will tiptoe one tile. The machines in the kitchen will offer to help as she passes.'],
      show: () => { tile.dataset.instructTry = ''; },
      tryIt: { ready: () => k.at >= 1 && !k.moving, showMe: () => ghost([{ at: tile, press: true, then: async () => { juno.pose('tiptoe'); await wait(0.5); juno.pose('hold'); } }]) } }],
    P({ seen: 'opsurprise.cake.kitchen' }));
    if (my !== S.gen) return; k.pagesOn = false; delete tile.dataset.instructTry; showTile(); if (k.at === 1) beepAsk();
  }
  window.surprise.kitchen = { get tile() { return k.at; }, get lock() { return k.lock; }, coneOn: (n) => coneTile() === n, stirring, get moving() { return k.moving; } };
  await done;
}

// ============================================================================================================================================
// Route B: round the garden
// ============================================================================================================================================
const G = {
  lawn: { a: [43.6, 7.3], b: [43.6, 16.2], cam: camOf(50.6, 11.75, 1.35, 43.6, 11.75, 1.0, 36) },
  pond: { a: [50.7, 29.0], b: [43.3, 29.0], cam: camOf(47.0, 35.9, 1.35, 47.0, 29.0, 1.0, 36) },
  patio: { a: [41.1, 30.2], b: [34.8, 30.2], cam: camOf(37.95, 37.0, 1.35, 37.95, 30.2, 1.2, 36) },
  green: { a: [53.3, 35.0], b: [45.1, 35.0], cam: camOf(49.2, 41.6, 1.35, 49.2, 35.0, 1.0, 36) },
};
export const GARDEN_CAM = G.lawn.cam;
const SPR = [10.9, 12.45], MUNCH_S = 14.0, TURBO_S = 15.1, GATE_S = 9.4, STONES = [49.0, 47.8, 46.6, 45.4, 44.2], DOORS = [52.0, 46.0], FORK = 49.95;
const len = (sc) => Math.hypot(sc.b[0] - sc.a[0], sc.b[1] - sc.a[1]);
const TOTAL = len(G.lawn) + len(G.pond) + len(G.green);
let garProps = null;
function gardenProps() { if (garProps) { PROPS.garden.visible = true; return garProps; } const g = group('garden');
  garProps = { spr: SPR.map((sv) => sprinkler(g, 43.95, sv, 1)), stones: STONES.map((e) => stone(g, e, 29.0)), doors: DOORS.map((e) => slidingDoor(g, e, 35.0)) };
  for (const sp of garProps.spr) sp.root.rotation.y = -Math.PI / 2; return garProps; }

export async function garden(o = {}) {
  begin('garden'); const my = S.gen, Gp = gardenProps(); house.open('none', 0); if (house.van) house.van.visible = false;
  (house.sprinklers || []).forEach((p) => (p.visible = false)); (house.stones || []).forEach((p) => (p.visible = false));
  const C = S.choices = { sprinklers: [0, 0], munch: 0, way: null, splashes: 0, doors: [0, 0] };
  const juno = put('juno', ...G.lawn.a, 'hold', 'smile'); const turbo = folk.turbo; turbo.show().atPlan(43.75, TURBO_S, 0, 0).face(Math.PI / 2);
  const g = { scene: 'lawn', u: 0, walking: false, click: false, downAt: 0, held: 0, fence: !!o.pages, fork: false, gate: false, done: null, past: 0, side: 0, swerve: 0, munchStop: 0, splashT: 0, doorHold: [0, 0], crossed: {} };
  const sc = () => G[g.scene], dir = () => { const c = sc(); return [(c.b[0] - c.a[0]) / len(c), (c.b[1] - c.a[1]) / len(c)]; };
  const at = () => { const c = sc(), [dx, dz] = dir(); return [c.a[0] + dx * g.u, c.a[1] + dz * g.u]; };
  const setScene = (name, u = 0) => { g.scene = name; g.u = u; cut(sc().cam); const [e0, s0] = at(); juno.atPlan(e0, s0, 0, 0); const [dx, dz] = dir(); const w = W(e0 + dx, s0 + dz); juno.face(Math.atan2(w.x - juno.root.position.x, w.z - juno.root.position.z));
    // PROUD-PLAN round 2, item 6: on the lawn Juno's head turns three-quarters towards the camera, so that her eyes and mouth show
    juno.look(name === 'lawn' ? new THREE.Vector3(...s.eye) : null); };
  setScene('lawn', 0);
  // the dangers' names under the pointer are for part one; here the things themselves can be seen
  const arms = el('div', ''); arms.style.position = 'absolute';
  const armA = el('button', 'cs-arm', 'Across the patio'), armB = el('button', 'cs-arm', 'Over the stepping stones'); armA.dataset.cs = 'arm-patio'; armB.dataset.cs = 'arm-stones';
  armA.hidden = armB.hidden = true; track(armA, () => W(FORK - 0.3, 29.0, 1.95)); track(armB, () => W(FORK - 0.3, 29.0, 1.35));
  armA.onclick = () => { C.way = 'patio'; armA.hidden = armB.hidden = true; g.fork = false; snd('pat'); setScene('patio', 0); };
  armB.onclick = () => { C.way = 'stones'; armA.hidden = armB.hidden = true; g.fork = false; snd('pat'); };
  // holding the mouse button walks; a short click walks until the next click
  const cv = document.getElementById('c');
  const down = (e) => { if (e.button !== 0 || g.fork) return; if (g.click) { g.click = false; g.walking = false; return; } g.walking = true; g.downAt = performance.now(); };
  const up = () => { if (!g.walking || g.click) return; if (performance.now() - g.downAt < 250) g.click = true; else g.walking = false; };
  cv.addEventListener('pointerdown', down); window.addEventListener('pointerup', up);
  const cleanup = () => { cv.removeEventListener('pointerdown', down); window.removeEventListener('pointerup', up); };
  const SPEEDW = 1.25;
  const total = () => ({ lawn: 0, pond: len(G.lawn), patio: len(G.lawn), green: len(G.lawn) + len(G.pond) }[g.scene] + g.u);
  const sprWet = (i) => ((S.T + i * 1.1) % 4) < 2, sprSweep = (i) => (((S.T + i * 1.1) % 4) / 2);
  const munchE = () => { const p = (S.T % 7) / 3.5, tri = p < 1 ? p : 2 - p; return 42.5 + tri * 3.2; };
  const lined = (i) => ((S.T + (i === 3 ? 2.5 : 0)) % 5) < 2;
  const doorK = (i) => { if (g.doorHold[i] > 0) return 1; const p = (S.T + i * 2.5) % 5; return p < 0.4 ? p / 0.4 : p < 2.6 ? 1 : p < 3 ? (3 - p) / 0.4 : 0; };
  const mun = dev.munch && dev.munch.root;
  tick = (t, d) => {
    for (let i = 0; i < 2; i++) Gp.spr[i].set(g.scene === 'lawn' && sprWet(i), sprSweep(i));
    if (mun) { if (g.scene === 'lawn') { if (g.munchStop > 0) g.munchStop -= d; else mun.position.copy(W(munchE(), MUNCH_S, 0)); mun.rotation.y = Math.PI / 2; } }
    Gp.stones.forEach((st, i) => { if (i === 1 || i === 3) { const p = (S.T + (i === 3 ? 2.5 : 0)) % 5; st.position.z = st.userData.home.z + (p < 2 ? 0 : Math.sin(Math.PI * (p - 2) / 3) * 0.95); } });
    for (let i = 0; i < 2; i++) { g.doorHold[i] = Math.max(0, g.doorHold[i] - d); Gp.doors[i].set(doorK(i)); }
    if (g.swerve > 0) g.swerve -= d;
    tread(g.fence ? null : g.walking && !g.fork);
    if (g.fork) return;
    const lim = g.fence ? Math.abs(GATE_S - 0.45 - G.lawn.a[1]) : len(sc());
    if (g.walking && d > 0) { const before = g.u; g.u = Math.min(lim, g.u + SPEEDW * d); if (!g.fence) g.past += g.u - before; else g.held += g.u - before; juno.pose('tiptoe'); }
    else juno.pose('hold');
    const [e0, s0] = at(); let side = 0;
    if (g.scene === 'lawn') { if (Math.abs(s0 - TURBO_S) < 0.6) side = Math.cos((s0 - TURBO_S) / 0.6 * Math.PI / 2) * 0.55; if (g.swerve > 0) side += Math.sin(g.swerve * Math.PI) * 0.4; }
    juno.root.position.copy(W(e0 + side, s0, 0)); juno.root.position.y += g.walking ? Math.abs(Math.sin(S.T * 9)) * 0.05 : 0;
    S.mins = total() / TOTAL * 14; drawCake();
    if (g.scene === 'lawn') {
      if (!g.gate && s0 > GATE_S) { g.gate = true; paleCard('gate-moved', devAt('gateSensor')()); if (house.sideGate) tw(0.6, (q) => { house.sideGate.rotation.y = 0.9 + q * 0.8; }); }
      SPR.forEach((sv, i) => { if (!C.sprinklers[i] && sprWet(i) && Math.abs(s0 - sv) < 0.45) { C.sprinklers[i] = 1; snd('patter'); loseFlower(seeFlower); juno.expr('o'); setTimeout(() => juno.expr('smile'), 900 / SPEED); } });
      SPR.forEach((sv, i) => { if (!C.sprinklers[i] && s0 > sv + 0.45) safely(`sprinkler-${i}`); }); if (!C.munch && s0 > MUNCH_S + 0.55) safely('munch');
      if (!C.munch && mun && Math.abs(s0 - MUNCH_S) < 0.55 && Math.abs(munchE() - 43.6) < 0.75) { C.munch = 1; g.swerve = 1; g.munchStop = 1.2; snd('motor'); loseFlower(seeFlower); }
      if (g.u >= len(G.lawn) - 0.01) { g.walking = g.click ? g.walking : false; setScene('pond', 0); }
    } else if (g.scene === 'pond') {
      if (!C.way && e0 <= FORK + 0.02) { g.fork = true; g.walking = false; g.click = false; juno.pose('hold'); armA.hidden = armB.hidden = false; return; }
      if (C.way === 'stones') [1, 3].forEach((i) => { const se = STONES[i]; if (!g.crossed[i] && e0 <= se) { g.crossed[i] = true; if (!lined(i) && C.splashes < 2) { C.splashes += 1; snd('patter'); loseFlower(seeFlower); juno.expr('o'); setTimeout(() => juno.expr('smile'), 900 / SPEED); } else if (lined(i)) safely(`stone-${i}`); } });
      if (g.u >= len(G.pond) - 0.01) setScene('green', 0);
    } else if (g.scene === 'patio') {
      if (!g.crossed.squint && e0 <= 38.3) { g.crossed.squint = true; addClue('patio-box', devAt('squint')()); }
      if (g.u >= len(G.patio) - 0.01) setScene('green', 0);
    } else if (g.scene === 'green') {
      DOORS.forEach((de, i) => { if (!C.doors[i] && Math.abs(e0 - de) < 0.35 && doorK(i) < 0.5) { C.doors[i] = 1; g.doorHold[i] = 0.9; snd('snap'); loseFlower(seeFlower); } else if (!C.doors[i] && e0 < de - 0.35) safely(`door-${i}`); });
      if (g.u >= len(G.green) - 0.01 && g.done) { const f = g.done; g.done = null; g.walking = false; musicBack(); f(); }
    }
  };
  const done = new Promise((r) => { g.done = r; });
  if (o.at === 'garden-lawn') { g.fence = false; g.u = 3.0; }
  if (o.at === 'garden-pond') { g.fence = false; setScene('pond', len(G.pond) * 0 + (50.7 - FORK) - 0.01); }
  if (o.at === 'garden-greenhouse') { g.fence = false; C.way = 'stones'; setScene('green', 2.2); }
  if (o.pages) {
    await pages([
      { say: ['Hold the mouse button down to walk. Let go to stop.'], tryIt: { ready: () => g.held >= 0.5, showMe: () => ghost([{ at: { x: view.getBoundingClientRect().left + view.clientWidth * 0.55, y: view.getBoundingClientRect().top + view.clientHeight * 0.6 }, hold: 1000,
        then: async () => { const u0 = g.u; await tw(0.8, (q) => { g.u = u0 + q * 0.9; }); await tw(0.8, (q) => { g.u = u0 + 0.9 - q * 0.9; }); } }]) } },
      { say: ['If you would rather, click once to walk and click again to stop.'] },
    ], P({ seen: 'opsurprise.cake.garden' }));
    if (my !== S.gen) { cleanup(); return; } g.fence = false;
  } else g.fence = false;
  window.surprise.garden = { get scene() { return g.scene; }, get u() { return g.u; }, get fork() { return g.fork; }, sprWet, lined, doorK, munchE, get walking() { return g.walking; }, at, len: () => len(sc()) };
  await done; cleanup(); if (mun) mun.position.copy(W(48, 16, 0));
}

// ============================================================================================================================================
// Route C: down the parcel tubes
// ============================================================================================================================================
const SP = 10.45;
const NET = {
  drop: [[35.3, 0.9], [35.3, 0.1], [35.25, -0.5], [34.8, -0.8]],
  fast: [[34.8, -0.8], [34.3, -0.8], [34.0, -1.25], [33.4, -1.25], [32.3, -1.25]],
  slow: [[34.8, -0.8], [34.45, -1.5], [33.6, -2.35], [32.8, -2.05], [32.3, -1.25]],
  j1loop: [[32.3, -1.25], [31.85, -0.55], [32.05, 0.1], [32.6, 0.12], [32.85, -0.5], [32.65, -1.05], [32.3, -1.25]],
  j1on: [[32.3, -1.25], [31.4, -1.25], [30.6, -1.25]],
  lift: [[30.6, -1.25], [30.15, -1.25], [29.95, -0.95], [29.95, -0.75], [29.55, -0.6], [28.2, -0.6]],
  round: [[30.6, -1.25], [30.2, -2.0], [29.3, -2.6], [28.55, -2.15], [28.3, -1.4], [28.2, -0.6]],
  r2: [[28.2, -0.6], [27.6, -0.6], [27.0, -0.6]],
  j2loop: [[27.0, -0.6], [27.65, -1.25], [27.15, -2.1], [26.4, -1.5], [26.6, -0.85], [27.0, -0.6]],
  j2on: [[27.0, -0.6], [25.8, -0.6], [24.6, -0.6]],
  j3loop: [[24.6, -0.6], [25.25, -1.25], [24.75, -2.1], [24.0, -1.5], [24.2, -0.85], [24.6, -0.6]],
  j3on: [[24.6, -0.6], [23.4, -0.6], [22.75, -0.3], [22.6, 0.3], [22.6, 0.9]],
};
const LEVER_Y = 2.0, JUN = [[32.3, -1.25], [27.0, -0.6], [24.6, -0.6]], GATES = [[34.8, -0.8], [30.6, -1.25]];
export const TUBE_CAM = camOf(29.2, -5.6, -0.45, 29.2, SP, -0.65, 30);
let tubeProps = null;
function tubesProps() { if (tubeProps) { PROPS.tubes.visible = true; return tubeProps; } const g = group('tubes');
  const net = tubeNet(g, SP, NET); soilFace(g, SP, 17.0, 41.0, -6.0, 0.05); const pd = pod(g); pd.root.scale.setScalar(1.25);
  const gates = GATES.map(([e, y]) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.09, 10, 28), new THREE.MeshLambertMaterial({ color: '#2f6f7a', emissive: '#9feff4', emissiveIntensity: 0.35 })); r.position.copy(W(e, SP, y)); r.rotation.y = Math.PI / 2; g.add(r); return r; });
  const hatches = [hatch(g, 32.35, SP, 0.28), hatch(g, 22.6, SP, 0.92)];
  tubeProps = { net, pd, gates, hatches }; return tubeProps; }

export async function tubes(o = {}) {
  begin('tubes'); const my = S.gen, T = tubesProps(); house.open('tubes', 0); cut(TUBE_CAM); if (house.van) house.van.visible = false; if (house.tubes) house.tubes.visible = false;
  const C = S.choices = { scan1: null, scan2: null, loops: [0, 0, 0] };
  const t = { sent: false, cur: null, el: 0, total: 0, done: null, levers: [false, false, false], gatePast: [false, false], junPast: [false, false, false], clicked1: 0, pagesOn: !!o.pages, hit: false };
  // the box rides in the pod
  T.pd.box.root.visible = false; T.pd.root.add(box.root); box.root.position.set(0, -0.18, 0); box.root.rotation.set(0, 0, 0); box.root.scale.setScalar(0.66);
  const juno = put('juno', 34.4, SP - 0.7, 'stand', 'smile'), teddy = put('teddy', 35.4, SP - 0.7, 'stand', 'grin');
  // the levers, each in the room above its junction, joined to it by a drawn line
  const lv = JUN.map(([e], i) => { const b = el('button', 'cs-lever', `<svg viewBox="0 0 44 44" aria-hidden="true"><rect x="6" y="34" width="32" height="6" rx="3" fill="#1f2a44"/><path d="M22 36 L12 10" stroke="#1f2a44" stroke-width="5" stroke-linecap="round"/><circle cx="12" cy="9" r="6" fill="#c43a5a" stroke="#1f2a44" stroke-width="2.5"/></svg>`);
    b.type = 'button'; b.dataset.cs = `lever-${i + 1}`; b.setAttribute('aria-label', 'Lever'); b.dataset.instructTry = ''; track(b, () => W(e, SP - 0.2, LEVER_Y)); b.onclick = () => flip(i); return b; });
  const line = (i) => { const a = scr(W(JUN[i][0], SP - 0.2, LEVER_Y)), b = scr(W(JUN[i][0], SP, JUN[i][1])); return a && b ? `<line x1="${a[0]}" y1="${a[1] + 34}" x2="${b[0]}" y2="${b[1]}" stroke="#fff" stroke-width="6" opacity=".7"/><line x1="${a[0]}" y1="${a[1] + 34}" x2="${b[0]}" y2="${b[1]}" stroke="#1f2a44" stroke-width="3" stroke-dasharray="7 5"/><circle cx="${b[0]}" cy="${b[1]}" r="8" fill="#fff" stroke="#1f2a44" stroke-width="3"/>` : ''; };
  // the order of the pieces, decided as the pod leaves each one, from the choices as they stand then
  const DUR = { drop: 6, fast: 2, slow: 12, j1loop: 8, j1on: 6, lift: 4, round: 10, r2: 3, j2loop: 8, j2on: 5, j3loop: 8, j3on: 6 };
  const next = (cur) => ({ drop: () => (C.scan1 ? 'fast' : 'slow'), fast: () => (t.levers[0] ? 'j1loop' : 'j1on'), slow: () => (t.levers[0] ? 'j1loop' : 'j1on'), j1loop: () => 'j1on', j1on: () => (C.scan2 ? 'lift' : 'round'),
    lift: () => 'r2', round: () => 'r2', r2: () => (t.levers[1] ? 'j2loop' : 'j2on'), j2loop: () => 'j2on', j2on: () => (t.levers[2] ? 'j3loop' : 'j3on'), j3loop: () => 'j3on', j3on: () => null }[cur])();
  const BEFORE = [['fast', 'slow'], ['r2'], ['j2on']];
  const etaJ = (i) => (t.sent && BEFORE[i].includes(t.cur) ? DUR[t.cur] - t.el : 99);
  const lockedLever = (i) => S.paused || t.junPast[i] || etaJ(i) < 1;
  const flip = (i) => { if (lockedLever(i)) return; t.levers[i] = !t.levers[i]; lv[i].classList.toggle('loop', t.levers[i]); snd('snap'); if (i === 0) t.clicked1++; showJunction(i); };
  // a junction's tube turns as its lever is clicked: the way it will send the pod is the clear bright one, the other is dim
  const showJunction = (i) => { const on = T.net.pieces[['j1on', 'j2on', 'j3on'][i]], lp = T.net.pieces[['j1loop', 'j2loop', 'j3loop'][i]];
    for (const [pc, lit] of [[on, !t.levers[i]], [lp, t.levers[i]]]) { pc.tube.material = pc.tube.material.clone(); pc.tube.material.opacity = lit ? 0.42 : 0.1; pc.edge.visible = lit; } };
  const pauseB = btn('Pause', 'sun', () => { if (!t.sent) return; S.paused = !S.paused; pauseB.textContent = S.paused ? 'Carry on' : 'Pause'; for (const c of document.querySelectorAll('#tray [data-cs="chip"]')) c.disabled = S.paused; });
  pauseB.dataset.cs = 'pause'; pauseB.dataset.pressOwn = '';
  const gateChips = (gi) => { const [ya, na] = gi === 0 ? ['Scan it and take the fast track', 'No scan, take the slow track'] : ['Scan it and ride the lift', 'No scan, go round'];
    const pick = (v) => { if (S.paused || t.gatePast[gi]) return; if (gi === 0) C.scan1 = v; else C.scan2 = v; snd('tick'); drawChips(); };
    const a = btn(ya, 'sun', () => pick(true)), b = btn(na, 'sun', () => pick(false)); a.dataset.cs = 'chip'; b.dataset.cs = 'chip'; const v = gi === 0 ? C.scan1 : C.scan2; if (v === true) a.classList.add('on'); if (v === false) b.classList.add('on');
    a.disabled = b.disabled = S.paused; setTray([a, b, pauseB]); };
  const drawChips = () => { if (!t.gatePast[0]) gateChips(0); else if (!t.gatePast[1]) gateChips(1); else setTray([pauseB]); };
  const enter = (name) => { t.cur = name; t.el = 0; t.hit = false; if (!name) return;
    if (name === 'fast' || name === 'slow') { t.gatePast[0] = true; if (C.scan1) addClue('bakery-label', W(34.8, SP, -0.8), { device: 'The parcel tubes', text: 'The parcel came from Honeycrumb Bakery.' }); drawChips(); }
    if (name === 'lift' || name === 'round') { t.gatePast[1] = true; if (C.scan2) addClue('cold-fragile', W(30.6, SP, -1.25)); drawChips(); }
    const j = { j1loop: 0, j1on: 0, j2loop: 1, j2on: 1, j3loop: 2, j3on: 2 }[name]; if (j !== undefined) { t.junPast[j] = true; if (/loop/.test(name)) C.loops[j] = 1; } };
  const startPod = () => { t.sent = true; if (C.scan1 == null) C.scan1 = null; drawChips(); snd('whoosh'); enter('drop');
    // the parcel is weighed in the tube mouth, and the tubes record where it is sent
    addClue('tube-destination', W(35.3, SP, 0.9)).then(() => { if (my === S.gen) holdSay('The tubes have to know where to send the pod. That one cannot be avoided on this way.'); }); };
  for (let i = 0; i < 3; i++) showJunction(i);
  tick = (tt, d) => {
    let html = ''; for (let i = 0; i < 3; i++) html += line(i); lines.innerHTML = html;
    const ahead = t.sent ? t.junPast.indexOf(false) : -1, gateOpen = t.sent && (!t.gatePast[0] && C.scan1 == null || (t.gatePast[0] && !t.gatePast[1] && C.scan2 == null));
    lv.forEach((b, i) => { b.disabled = !t.pagesOn && lockedLever(i); b.classList.toggle('next', !S.paused && !gateOpen && i === ahead && !lockedLever(i)); });
    let pos;
    if (!t.sent) pos = W(35.3, SP, 0.9);
    else if (!t.cur) { pos = W(22.6, SP, 0.9); if (t.done) { const f = t.done; t.done = null; f(); } }
    else { t.el += d; t.total += d; S.mins = t.total * 5 / 60; drawCake();
      if (/loop/.test(t.cur) && !t.hit && t.el > DUR[t.cur] * 0.5) { t.hit = true; loseFlower(() => seeFlower({ pod: T.pd.root })); snd('snap'); }
      if (t.cur === 'fast' && !t.hit && t.el > 0.9) { t.hit = true; loseFlower(() => seeFlower({ pod: T.pd.root })); }
      if (t.el >= DUR[t.cur]) { const n = next(t.cur); if (t.cur === 'drop' && C.scan1 == null) C.scan1 = false; if (t.cur === 'j1on' && C.scan2 == null) C.scan2 = false; enter(n ? next(t.cur) : null); }
      if (t.cur) { let u = Math.min(1, t.el / DUR[t.cur]); if (t.cur === 'j1loop') u = u < 0.4 ? u : u < 0.6 ? 0.4 : u; pos = T.net.pieces[t.cur].curve.getPointAt(u); } else pos = W(22.6, SP, 0.9); }
    T.pd.root.position.copy(pos); tread(!t.sent || !t.cur ? null : !S.paused);
    // Juno and Teddy keep level with the pod in the rooms above
    if (t.sent) { const pe = pos.x + 27; for (const [p, off] of [[juno, 0.45], [teddy, 1.3]]) { const w = W(Math.max(22.3, Math.min(35.8, pe + off)), SP - 0.7, 0.3), dx = w.x - p.root.position.x; p.root.position.x += dx * Math.min(1, d * 3);
      if (Math.abs(dx) > 0.05) { p.pose('run'); p.face(dx < 0 ? -Math.PI / 2 : Math.PI / 2); } else { p.pose('stand'); p.face(0); } } }
  };
  const done = new Promise((r) => { t.done = r; });
  window.surprise.tubes = { get piece() { return t.sent ? t.cur || 'end' : 'mouth'; }, get levers() { return [...t.levers]; }, get sent() { return t.sent; }, etaJ, lockedLever, get paused() { return S.paused; } };
  if (o.pages) {
    await pages([
      { say: ['The pod travels by itself. Click a lever to change which way its junction sends the pod.'], tryIt: { ready: () => t.clicked1 > 0, showMe: () => ghost([{ at: lv[0], press: true, then: () => flip(0) }, { at: lv[0], press: true, then: () => flip(0) }]) } },
      { say: ['At a scan gate, you choose before the pod arrives. Press “Pause” to stop the pod, so that you have time to read.'],
        show: () => { setTimeout(() => document.getElementById('tray').prepend(pauseB), 0); const g1 =() => { const q = scr(W(34.8, SP, -0.8)); if (!q) return null; const r = view.getBoundingClientRect(); return { x: r.left + q[0], y: r.top + q[1], r: 48 }; }; setTimeout(() => point([g1, pauseB]), 40); },
        hide: () => point(null) },
    ], P({ seen: 'opsurprise.cake.tubes', last: 'Send the pod' }));
    if (my !== S.gen) return;
  }
  t.pagesOn = false; lv.forEach((b) => delete b.dataset.instructTry);
  if (o.at === 'tubes' || o.at === 'tubes-paused') { C.scan1 = true; t.levers[0] = true; lv[0].classList.add('loop'); showJunction(0); }
  startPod();
  if (o.at === 'tubes' || o.at === 'tubes-paused') { enter('fast'); t.el = 1.6; t.total = 7.6; if (o.at === 'tubes-paused') pauseB.click(); }
  await done;
  // Nook joins two clues: two cards slide together on the shelf
  if (S.clues.includes('bakery-label') && S.clues.includes('tube-destination')) { await joinCards(); await addClue('joined-bakery-room', null); }
  setTray([]); lines.innerHTML = ''; T.pd.root.remove(box.root);
}
async function joinCards() { const host = view, a = el('div', 'os-card'), b = el('div', 'os-card'); a.style.cssText = b.style.cssText = 'width:150px;top:140px;transition:transform .9s ease;';
  a.innerHTML = `<div class="os-card-head"><span>The parcel tubes</span></div><div>The parcel came from Honeycrumb Bakery.</div>`; b.innerHTML = `<div class="os-card-head"><span>The parcel tubes</span></div><div>A parcel was sent to the library hatch.</div>`;
  a.style.right = '330px'; b.style.right = '14px'; host.append(a, b); await wait(0.3); a.style.transform = 'translateX(150px)'; b.style.transform = 'translateX(-150px)'; snd('clink'); await wait(1.1); a.remove(); b.remove(); }
