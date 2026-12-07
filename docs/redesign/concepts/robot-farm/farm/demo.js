// The postcards of the shared farm. Each one shows how a level uses the farm: make the scene for the level's time with farmScene, build the
// farm into it with buildFarm, give it a camera with farmCamera, and stand the people, robots and animals where the brief puts them.
// The table, the book, the ladder and the crates here are stand-ins for what each level builds itself; they are not part of the farm.
// demo.html?shot=opening (table, weeds, doctor, water, harvest, supper). It sets window.ready when the picture is drawn, window.sizes
// (how many pixels tall or wide each named figure is, beside what the brief asks), and window.fps after five seconds.
import { setPlace, says } from '../../level-kit/shell.js';
import { setScene, start, QS, renderer, cam } from '../../level-kit/stage.js';
import { THREE, mat, box, cyl, ball, group, sign, hash } from './mats.js';
import { farmScene, farmCamera, buildFarm, truck, crate } from './farm.js';
import { WEED_PATCH } from './layout.js';
import { DATA } from './brain.js';
import { robot } from './robots.js';
import { person, dog, hen, goat, cat, duck, bees, swallow, geese, basket, mug } from './folk.js';
import { tomato, apple, plant, leaf, ball as rubberBall, pumpkin } from './produce.js';
import { robotEye } from './eye.js';
import { alive } from './alive.js';

const LEVEL = { opening: 'The opening', table: 'Training Table', weeds: 'Weed Hunt', doctor: 'Crop Doctor', water: 'Water Predictor', harvest: 'New Season Harvest', 'harvest-close': 'New Season Harvest', supper: 'Harvest Supper' };
// Florence's first words in each brief (placeholders)
const SAY = {
  opening: 'This is Nell, the farmer, and this is Pip, her new robot. Pip can pick and carry, but Pip has never seen a tomato. Click the tomato in Nell\'s basket to hold it up to Pip\'s eye.',
  table: 'Pip\'s book has eight empty pages. Each tomato you put in it becomes an example. Drag a tomato onto a heading: Ripe, Not ripe yet, or Rotten. You can also click a tomato and then click a heading.',
  weeds: 'Watch Digby\'s eye. In the mud, everything looks brown to Digby.',
  doctor: 'Fern looks at leaves and says if a plant is sick. A green lamp means Fern has seen a leaf like this. Move the magnifying glass over the leaf and look for yourself. Then choose what to do.',
  water: 'Drip has guessed which beds will need water tomorrow. Drip\'s tank has enough for four beds. Is Drip right? Click a bed to push in the soil probe.',
  harvest: 'It is autumn, and the apples are ready. Pip sorted so well in summer. Press the button to start the harvest.',
  'harvest-close': 'Pip says it is not sure about the apples in the shade. Click an apple on the tree to look at it closely.',
  supper: 'The harvest is in, and the supper is for you. This is the book you made for the robots. Click it to open it.',
};
const name = LEVEL[QS.get('shot')] ? QS.get('shot') : 'opening';
const SHOTS = {
  opening: { time: 6.5, season: 'summer', eye: [7.55, 1.15, -15.3], at: [-7, 1.75, -15.6], fov: 40, near: [0, -15] },
  table: { time: 7.5, season: 'summer', eye: [-12.5, 1.15, -18.75], at: [-12.5, 1.0, -10], fov: 42, near: [-15, -15], half: 16 },
  weeds: { time: 10, season: 'summer', eye: [-26.6, 1.05, 18.85], at: [-32.5, -0.55, 20.6], fov: 48, near: [-31, 19], half: 20 },
  doctor: { time: 12.5, season: 'summer', eye: [26.0, 1.24, -1.45], at: [26.0, 1.14, 1.5], fov: 46, near: [26, 0], half: 12 },
  water: { time: 16.5, season: 'summer', eye: [27.0, -0.8, 34.5], at: [13.0, -1.6, 17.5], fov: 52, near: [20, 25], half: 24 },
  harvest: { time: 17.5, season: 'autumn', eye: [43.4, 1.95, 19.4], at: [44.6, 1.0, 4], fov: 50, near: [44, 8], half: 22 },
  // the closer view for clicking apples: the camera stands under the tree by the truck; its eye is worked out from the tree once the farm is built
  'harvest-close': { time: 17.5, season: 'autumn', eye: [47.4, 1.5, 10.5], at: [46.3, 2.2, 8.0], fov: 46, near: [46, 7], half: 14 },
  supper: { time: 20, season: 'autumn', eye: [12.6, 3.5, -15.0], at: [3.6, 1.2, -15.0], fov: 48, near: [4, -15], half: 18 },
}[name];

setPlace({ number: 4, town: 'Robot Farm', level: LEVEL[name], label: 'This is a sample picture of the farm. Its words are placeholders.' });
says(SAY[name]);
const s = farmScene(SHOTS.time, { half: SHOTS.half || 24, centre: [SHOTS.near[0], 0, SHOTS.near[1]] });
farmCamera(s, { eye: SHOTS.eye, at: SHOTS.at, fov: SHOTS.fov, near: name === 'doctor' ? 0.02 : 0.05 });
const farm = buildFarm(s, { season: SHOTS.season, time: SHOTS.time, emblem: name === 'supper' ? 'apple' : null, near: SHOTS.near });
const Y = farm.ground, cast = [], measure = [];
const at = (x, z, dy = 0) => [x, Y(x, z) + dy, z];
const faceTo = (o, x, z) => { o.rotation.y = Math.atan2(x - o.position.x, z - o.position.z); return o; };
const faceCam = (o) => faceTo(o, SHOTS.eye[0], SHOTS.eye[2]);
const add = (o, label, need, axis = 'h') => { cast.push(o); if (label) measure.push({ label, o, need, axis }); return o; };
const W = mat('#9a7048', { tex: 'planks', rough: 0.85, bump: 1 });
function table(p, x, z, w, d, h = 0.8, m = W) { const g = group(p, x, 0, z); box(g, 0, h - 0.07, 0, w, 0.07, d, m, { tile: 1 }); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, sx * (w / 2 - 0.12), 0, sz * (d / 2 - 0.1), 0.09, h - 0.07, 0.09, m); return g; }

// ---- the opening: the farmyard at 6:30 on a summer morning ---------------------------------------------------------------------------------
if (name === 'opening') {
  const cr = crate(s.g, { at: at(4.4, -15.1), text: 'This way up' }); faceCam(cr); cr.userData.kind = 'crate'; cast.push(cr);
  const pip = add(robot(s.g, 'pip', { at: at(4.4, -15.1, 0.41), lamp: 'unsure', mood: 'wonder' }), 'Pip (at least 300)', 300); faceCam(pip);
  const nell = add(person(s.g, 'nell', { at: at(3.95, -16.3), pose: 'basket', mood: 'smile' }), 'Nell (at least 380)', 380); faceCam(nell); nell.rotation.y -= 0.35;
  nell.updateMatrixWorld(true); const hp = nell.joints.armL.hand.getWorldPosition(new THREE.Vector3()); const bk = add(basket(s.g, { at: [hp.x, hp.y - 0.3, hp.z] })); bk.rotation.y = nell.rotation.y; tomato(bk, { colour: 'red', size: 'medium', skin: 'smooth' }, { at: [0.0, 0.2, 0], scale: 1.2 });
  const bis = add(dog(s.g, { at: at(5.35, -16.95), sit: true })); faceCam(bis); add(rubberBall(s.g, { at: at(5.6, -16.6, 0.07) }));
  add(hen(s.g, { at: at(4.7, -13.4), phase: 1 })).rotation.y = 2.3; add(hen(s.g, { at: at(3.1, -13.9), colour: '#d9cbb0', phase: 2 })).rotation.y = 1.4;
  const joe = add(person(s.g, 'joe', { at: at(-6.4, -12.0), pose: 'lean', mood: 'smile' })); faceCam(joe); joe.hold(mug(null), 'R');
  for (let i = 0; i < 2; i++) add(hen(s.g, { at: at(-1.5 - i * 1.4, -12.4 + i), phase: i + 3, colour: i ? '#9a5a2e' : '#f0ede4' })).rotation.y = i * 2;
  farm.setMist(1); farm.setClock(6, 30);
  const e = robotEye(document.getElementById('view'), { robot: 'pip', corner: 'top-left' }); e.show({ id: 't', colour: 'red', size: 'medium', skin: 'smooth' }, {}, { now: true }); e.unsure(true);
}
// ---- Training Table: inside the barn at 7:30 ------------------------------------------------------------------------------------------------
if (name === 'table') {
  const T = table(s.g, -12.5, -17.0, 4.4, 1.2); farm.shafts(1); farm.setClock(7, 30);
  // on the table: the crate of tomatoes (left, which is east), the book board (middle), the belt and three crates (right, which is west)
  const cr = crate(T, { at: [1.55, 0.8, 0.05] }); cr.rotation.x = -0.25; for (let i = 0; i < 12; i++) { const k = ['red', 'red', 'green', 'half', 'brown', 'red'][i % 6]; tomato(cr, { colour: k, size: 'medium', skin: i % 5 === 4 ? 'mould' : 'smooth' }, { at: [-0.32 + (i % 4) * 0.21, 0.28, -0.18 + Math.floor(i / 4) * 0.18], scale: 1 }); }
  const bookG = group(T, 0, 0.8, 0.0); bookG.rotation.y = Math.PI; box(bookG, 0, 0, 0, 1.3, 0.04, 0.85, mat('#efe6d2', { rough: 0.9 })); for (let i = 0; i < 3; i++) { sign(bookG, ['Ripe', 'Not ripe yet', 'Rotten'][i], 0.42 - i * 0.42, 0.05, -0.3, 0.38, { size: 44, rx: -Math.PI / 2, ink: '#2b3a55' }); } for (let i = 0; i < 8; i++) box(bookG, -0.5 + (i % 4) * 0.33, 0.04, -0.06 + Math.floor(i / 4) * 0.3, 0.26, 0.01, 0.24, mat('#d9ccb0', { rough: 0.9 }), { cast: false });
  const belt = group(T, -1.4, 0.8, 0.0); box(belt, 0, 0, 0, 1.2, 0.12, 0.5, mat('#3a3a3c', { rough: 0.6 })); for (let i = 0; i < 3; i++) { const c3 = crate(s.g, { at: [-15.5 - i * 0.95, 0, -15.4], text: ['Ripe', 'Not ripe yet', 'Rotten'][i] }); faceCam(c3); } const plank = box(s.g, -15.3, 0.8, -16.4, 0.9, 0.05, 0.3, W); sign(s.g, 'Ask Grandad Joe', -15.3, 0.86, -16.24, 0.85, { size: 40, rx: -1.2, ink: '#2b3a55' });
  const stand = box(s.g, -12.4, 0, -15.75, 1.0, 0.55, 0.9, mat('#7a5a3a', { tex: 'planks', rough: 0.9 }), { tile: 1 });
  const pip = add(robot(s.g, 'pip', { at: [-12.4, 0.55, -15.75], lamp: 'sure', mood: 'happy' }), 'Pip (at least 280 from the table edge to its lamp)', 280); faceCam(pip);
  const joe = add(person(s.g, 'joe', { at: [-13.9, 0, -15.6], pose: 'hips', mood: 'smile' }), 'Grandad Joe (at least 330)', 330); faceCam(joe);
  const nell = add(person(s.g, 'nell', { at: [-7.6, 0, -16.6], pose: 'hold' })); nell.rotation.y = -1.2; crate(nell.joints.armR.hand, { at: [0.0, -0.3, 0.25] }).scale.setScalar(1 / (nell.height / 1.76));
  const bis = add(dog(s.g, { at: [-9.9, 0, -17.2] })); bis.rotation.y = -1.9;
  const mog = add(cat(s.g, { at: [-20.4, 0.95, -17.0] })); mog.rotation.y = 0.6; box(s.g, -20.4, 0, -17.0, 1.3, 0.95, 0.8, mat('#c4a462', { tex: 'straw', rough: 0.95 }), { tile: 0.6 });
  for (let i = 0; i < 3; i++) add(swallow(s.g, { at: [-18 + i * 0.6, 5.62, -19.2] }));
  add(hen(s.g, { at: [-8.4, 0, -14.4], name: 'Pepper', colour: '#5a4a3a', phase: 2 })).rotation.y = -1.6;
  const e = robotEye(document.getElementById('view'), { robot: 'pip', corner: 'top-right' }); e.show({ id: 't', colour: 'red', size: 'medium', skin: 'smooth' }, {}, { now: true });
}
// ---- Weed Hunt: Long Field at 10:00, the row view of the test --------------------------------------------------------------------------------
if (name === 'weeds') {
  const P = WEED_PATCH, rows = [DATA.weeds.tagRows, DATA.weeds.testRows];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { const zone = P.zones[c], set = r < 2 ? rows[0] : rows[1], zi = c < 3 ? 0 : c < 6 ? 1 : 2, kind = set[zi][(c % 3) + (r % 2) * 3];
    const x = P.x0 + 0.6 + c * P.dx, z = P.rows[r]; add(plant(s.g, kind, { at: at(x, z), mud: zone === 'mud', scale: 1.7, seed: r * 9 + c })); }
  pumpkin(s.g, { at: at(P.x0 + 0.6 + 9 * P.dx, P.rows[2], 0.05), size: 0.22 });
  const dig = add(robot(s.g, 'digby', { at: at(-29.2, P.rows[2]), lamp: 'unsure', mood: 'neutral' }), 'Digby (at least 300 wide)', 300, 'w'); dig.rotation.y = Math.PI / 2; dig.parts.scanner && dig.parts.scanner(true);
  const kit = add(person(s.g, 'kit', { at: at(-29.3, 21.3), pose: 'walk', mood: 'grin' }), 'Kit (at least 260)', 260); kit.pose('walk', 0.6); faceTo(kit, -27, 20.2);
  const mina = add(person(s.g, 'mina', { at: at(-30.6, 22.35), pose: 'walk', mood: 'smile' }), 'Mina (at least 260)', 260); mina.pose('walk', -0.6); faceTo(mina, -27, 20.8);
  add(dog(s.g, { at: at(-32.8, 22.0) })).rotation.y = 1.4;
  const wb = group(s.g, ...at(-35.5, 23.2), 0.6); box(wb, 0, 0.35, 0, 0.7, 0.35, 1.0, mat('#3f7d9a', { rough: 0.5, metal: 0.3 })); cyl(wb, 0, 0.2, 0.6, 0.2, 0.08, mat('#222', { rough: 0.8 }), { rz: Math.PI / 2 });
  const e = robotEye(document.getElementById('view'), { robot: 'digby', corner: 'top-left' }); e.show({ id: 'w', colour: 'brown', leaf: 'round', tone: 'brown' }, { mud: true }, { now: true }); e.unsure(true);
}
// ---- Crop Doctor: the greenhouse at 12:30, the leaf view -------------------------------------------------------------------------------------
if (name === 'doctor') {
  const st = group(s.g, 26.0, 0, -0.78); cyl(st, 0, 0, 0, 0.03, 0.98, mat('#8a6a46', { rough: 0.8 })); box(st, 0, 0, 0, 0.3, 0.04, 0.3, mat('#7a5a3a', { rough: 0.8 }));
  const lf = add(leaf(st, { at: [0, 1.06, 0], size: 0.3, state: 'blight' }), 'the leaf (at least 300 across)', 300, 'w'); lf.rotation.x = -0.35;
  const fern = add(robot(s.g, 'fern', { at: [27.15, 0, -0.1], lamp: 'sure', mood: 'wonder' }), 'Fern (face and lamp at least 220)', 220); faceTo(fern, 26.0, -0.78); fern.parts.telescope && fern.parts.telescope(0.8);
  const joe = add(person(s.g, 'joe', { at: [25.3, 0, -0.15], pose: 'lean', mood: 'flat' }), 'Grandad Joe (face at least 220)', 220); faceTo(joe, 26.0, -0.78); joe.joints.torso.rotation.x = 0.92;
  add(bees(s.g, { at: [27.2, 1.7, 2.3], r: 0.5 }));
  sign(s.g, 'Day 1', 29.4, 1.9, 3.38, 0.6, { ry: Math.PI, size: 70, ink: '#2b3a55', bg: '#f4efe4' });
  const e = robotEye(document.getElementById('view'), { robot: 'fern', corner: 'top-right' }); e.show({ id: 'l', colour: 'dotted', edge: 'rings', marks: 'spots' }, {}, { now: true });
}
// ---- Water Predictor: the terraces at 16:30 --------------------------------------------------------------------------------------------------
if (name === 'water') {
  // Drip stands near the camera beside the nearest bed (about 200 pixels tall), Nell on the left, both on the path at the foot of the terraces
  const drip = add(robot(s.g, 'drip', { at: at(24.5, 29.4), lamp: 'sure', mood: 'happy' }), 'Drip (about 200)', 200); faceCam(drip); drip.rotation.y -= 0.4; drip.parts.water && drip.parts.water(4);
  const nell = add(person(s.g, 'nell', { at: at(23.1, 32.4), pose: 'hips', mood: 'smile' }), 'Nell (at least 200)', 200); faceCam(nell); nell.rotation.y += 0.4;
  const kit = add(person(s.g, 'kit', { at: [13.6, -1.0, 22.05], pose: 'sit', mood: 'grin' })); faceCam(kit);
  const bis = add(dog(s.g, { at: at(16.2, 11.0) })); bis.lie(); bis.rotation.y = 0.5;
  const board = group(s.g, ...at(17.2, 10.4), 0.2); box(board, 0, 0, 0, 1.4, 1.0, 0.06, mat('#2c3430', { rough: 0.9 })); box(board, 0, 0, -0.05, 1.5, 1.1, 0.04, mat('#8a6a46', { rough: 0.9 })); board.rotation.x = -0.2;
  for (let b = 0; b < 6; b++) { const B = farm.beds[b], m = new THREE.Mesh(new THREE.BoxGeometry(B.w, 0.5, B.d)); m.position.set(B.x, B.y + 0.25, B.z); m.visible = false; s.g.add(m); measure.push({ label: `bed ${b + 1} (at least 300 wide)`, o: m, need: 300, axis: 'w' }); }
}
// ---- New Season Harvest: the orchard at 17:30 in autumn, the orchard view -----------------------------------------------------------------
if (name === 'harvest' || name === 'harvest-close') {
  if (name === 'harvest-close') { const t = farm.trees.reduce((a, b) => (Math.hypot(b.position.x - 53, b.position.z - 7) < Math.hypot(a.position.x - 53, a.position.z - 7) ? b : a)); const p = t.position;
    s.eye = [p.x - 1.2, p.y + 1.45, p.z + 3.8]; s.at = [p.x - 0.15, p.y + 1.95, p.z + 1.2]; SHOTS.eye = s.eye; for (const a of t.apples) measure.push({ label: 'an apple on the tree (about 48 wide)', o: a, need: 48, axis: 'w' }); measure.splice(1, measure.length - 4); }
  const tr = add(truck(s.g, { at: at(47.6, 11.6), turn: Math.PI - 0.35, crates: 10 }), 'the truck', 0); tr.tailgate.rotation.x = 1.4;
  const rosa = add(person(s.g, 'rosa', { at: at(45.4, 14.6), pose: 'lean', mood: 'smile' }), 'Rosa (at least 260)', 260); faceCam(rosa);
  pumpkin(tr, { at: [0, 2.62, 1.6], size: 0.2 });
  const pip = add(robot(s.g, 'pip', { at: at(42.9, 14.2), lamp: 'sure', mood: 'happy' }), 'Pip', 0); faceTo(pip, 42.5, 16); pip.rotation.y += 0.6;
  const joe = add(person(s.g, 'joe', { at: at(40.9, 12.2), pose: 'hold', mood: 'smile' }), 'Grandad Joe', 0); faceCam(joe);
  const cam0 = group(null); box(cam0, 0, 0, 0, 0.16, 0.1, 0.08, mat('#2a2622', { rough: 0.4 })); cyl(cam0, 0, 0.02, 0.06, 0.035, 0.06, mat('#555', { metal: 0.6, rough: 0.3 }), { rx: Math.PI / 2 }); joe.hold(cam0, 'R', [0.08, -0.12, 0.1]);
  const kit = add(person(s.g, 'kit', { at: at(45.2, 9.0), pose: 'basket', mood: 'grin' })); faceCam(kit); kit.hold(basket(null), 'L', [0, -0.18, 0.1]);
  const mina = add(person(s.g, 'mina', { at: at(42.0, 3.0), pose: 'reach', mood: 'smile' })); faceTo(mina, 40, 1.5);
  const nell = add(person(s.g, 'nell', { at: [46.0, Y(46.5, 1.5) + 1.3, 2.4], pose: 'reach', mood: 'smile' })); faceTo(nell, 46.5, 1.5);
  const lad = group(s.g, ...at(46.0, 3.0), 0); for (const sx of [-1, 1]) { const r = box(lad, sx * 0.25, 0, 0, 0.06, 2.6, 0.06, W); r.rotation.x = -0.25; } for (let i = 0; i < 7; i++) box(lad, 0, 0.3 + i * 0.34, -0.08 - i * 0.085, 0.5, 0.04, 0.05, W);
  add(goat(s.g, { at: at(36.2, 12.4) })).rotation.y = 1.9; add(dog(s.g, { at: at(44.0, 13.2) })).rotation.y = 2.4;
  add(geese(s.g, { at: [30, 26, -30] }));
  for (let i = 0; i < 9; i++) { const x = 40.5 + (hash(i, 4) - 0.5) * 7, z = 2 + hash(i, 5) * 10; apple(s.g, { colour: i % 3 ? 'red' : 'brown', size: 'medium', skin: i % 3 ? 'smooth' : 'rough' }, { at: at(x, z, 0.06), scale: 1.6, autumn: true }); }
  measure.push({ label: 'compost heap', o: farm.compost, need: 0, axis: 'h' });
}
// ---- Harvest Supper: the farmyard at 20:00 on the autumn night -------------------------------------------------------------------------------
if (name === 'supper') {
  const T = table(s.g, 5.6, -15.0, 6.4, 1.25, 0.78, mat('#8a6440', { tex: 'planks', rough: 0.8, bump: 1 })); farm.brazier(true); farm.setClock(20, 0);
  const cloth = box(T, 0, 0.78, 0, 6.6, 0.012, 0.8, mat('#efe6d6', { rough: 0.95 }), { cast: false });
  for (const sz of [-1, 1]) box(s.g, 5.6, 0, -15.0 + sz * 1.0, 6.2, 0.45, 0.32, mat('#7a5a3a', { tex: 'planks', rough: 0.85 }), { tile: 1 });
  for (let i = 0; i < 4; i++) { const x = 3.4 + i * 1.5; const pie = group(T, x - 5.6, 0.79, 0.12 * (i % 2 ? 1 : -1)); cyl(pie, 0, 0, 0, 0.17, 0.06, mat('#c88a4a', { rough: 0.7 })); cyl(pie, 0, 0.06, 0, 0.16, 0.01, mat('#d9a060', { rough: 0.6, bump: 1 })); }
  for (let i = 0; i < 3; i++) { const j = group(T, -2.4 + i * 2.0, 0.79, -0.25); cyl(j, 0, 0, 0, 0.07, 0.22, mat('#d8e2ea', { clear: true, rough: 0.1 })); }
  { const bowl = group(T, 0.3, 0.79, 0.1); cyl(bowl, 0, 0, 0, 0.2, 0.1, mat('#e9e3d6', { rough: 0.3 }), { r2: 0.26 }); for (let i = 0; i < 7; i++) tomato(bowl, { colour: 'red', size: 'medium', skin: 'smooth' }, { at: [(hash(i) - 0.5) * 0.25, 0.12, (hash(i, 2) - 0.5) * 0.25], scale: 0.9 }); }
  pumpkin(T, { at: [-1.4, 0.8, 0.2], size: 0.2 });
  const book = group(T, 2.55, 0.79, 0); box(book, 0, 0, 0, 0.62, 0.08, 0.46, mat('#2b3a55', { rough: 0.7, bump: 0.5 })); box(book, 0.02, 0.012, 0, 0.6, 0.06, 0.43, mat('#f3ede0', { rough: 0.9 })); add(book, 'the book', 0, 'w');
  // the camera looks down the table from its east end; everyone turns a little towards it, so that every face can be seen
  const sit = (who, x, z, side) => { const p = add(person(s.g, who, { at: [x, 0.0, z], pose: 'sit', mood: 'grin' }), `${who} (at least 200)`, 200); p.rotation.y = side > 0 ? Math.PI - 0.9 : 0.9; return p; };
  // warm lamplight over the table, on the faces and the food
  for (const x of [4.0, 7.2]) { const l = new THREE.PointLight('#ffb468', 9, 7, 1.4); l.position.set(x, 2.5, -15.0); s.g.add(l); }
  farm.doors.left.set(1); farm.doors.right.set(1);
  sit('joe', 8.1, -14.0, 1); sit('mina', 6.95, -14.0, 1); sit('nell', 8.3, -16.0, -1); sit('kit', 7.3, -16.0, -1); sit('rosa', 6.2, -16.0, -1);
  for (const [nm, x, z] of [['pip', 7.5, -13.0], ['fern', 5.3, -13.0], ['digby', 7.1, -17.0], ['drip', 5.1, -17.0]]) { const r = add(robot(s.g, nm, { at: [x, 0, z], lamp: 'sure', mood: 'proud', emblem: 'apple' }), `${nm} (at least 280)`, 280); faceTo(r, 5.6, -15); }
  add(dog(s.g, { at: [8.2, 0, -15.0] })).lie(); add(cat(s.g, { at: [3.6, 0.45, -14.0] }));
  add(hen(s.g, { at: [-6.6, 1.3, -11.2], name: 'Pepper', colour: '#5a4a3a' }));
}

// ---- the people's faces turn to the camera a little, every robot looks at the camera, and everything is alive ---------------------------------
for (const o of cast) if (o.userData.kind === 'robot' && o.lookAt3) o.lookAt3(...SHOTS.eye);
const toys = alive(s, { farm, things: cast });
s.tick = (t, dt) => { farm.tick(t, dt); for (const o of cast) o.tick && o.tick(t, dt); toys.tick(t); if (s.sky) s.sky.tick(t, cam.position); };
setScene(s); start();

// ---- what the picture measures, for the report ----------------------------------------------------------------------------------------
const view = document.getElementById('view');
function px(o, axis) { const b = new THREE.Box3().setFromObject(o), r = view.getBoundingClientRect(); const xs = [], ys = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const v = new THREE.Vector3(x, y, z).project(cam); xs.push((v.x + 1) / 2 * r.width); ys.push((1 - v.y) / 2 * r.height); }
  return axis === 'w' ? Math.round(Math.max(...xs) - Math.min(...xs)) : Math.round(Math.max(...ys) - Math.min(...ys)); }
let frames = 0, t0 = 0; const count = (now) => { if (!t0) t0 = now; else frames++; if (now - t0 < 5000) requestAnimationFrame(count); else window.farmFps = Math.round(frames * 1000 / (now - t0) * 10) / 10; };
setTimeout(() => { window.sizes = measure.map((m) => ({ label: m.label, px: px(m.o, m.axis), need: m.need })); const gl = renderer.getContext(), dbg = gl.getExtension('WEBGL_debug_renderer_info');
  let meshes = 0, tris = 0; s.scene.traverse((m) => { if (m.isMesh && m.visible) { meshes++; const g = m.geometry, n = g.index ? g.index.count / 3 : g.attributes.position.count / 3; tris += n * (m.isInstancedMesh ? m.count : 1); } }); window.stats = { meshes, triangles: Math.round(tris), gpu: dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'unknown' }; window.ready = true; requestAnimationFrame(count); }, 1500);
