// Level 2 of Robot Farm: Weed Hunt. Built from BRIEF.md in this folder, on the shared farm (../../farm/) and the level kit. Every word on the
// screen is a placeholder taken from the brief; where the brief gives a pattern rather than every sentence, the sentences are made from that
// pattern and listed in QUESTIONS.md. The child tags plants in the two nearest rows of Long Field with "Keep" and "Pull", Digby learns from those
// tags (every answer comes from farm/brain.js), works the two far rows, and the field shows what happened. Everything is a click; nothing is dragged.
//
// The two cameras: the scanner view looks straight down on the patch, and is worked out from the size of the picture every frame so that the
// rows always sit in the same place between the margins kept for Digby, the robot's eye and the labels; the row view stands low at the side of
// the row, in front of Digby, and travels with it. The stage's own camera is not used (the scene gives its own camera function).
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import * as stage from '../../../level-kit/stage.js';
import { THREE, setScene, start, hitBox, QS, SPEED, cam, view, canvas, tw, ease } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { mat, box, cyl, ball, group, hash, canvasTex } from '../../farm/mats.js';
import { farmScene, buildFarm } from '../../farm/farm.js';
import { WEED_PATCH } from '../../farm/layout.js';
import { DATA, weedPlant, digby as digbyDecides } from '../../farm/brain.js';
import { robot } from '../../farm/robots.js';
import { person, dog } from '../../farm/folk.js';
import { plant } from '../../farm/produce.js';
import { robotEye, matchCard } from '../../farm/eye.js';
import { alive } from '../../farm/alive.js';
import { sound, ambience } from '../../farm/farm-sound.js';
import { get, put, first as writeFirst } from '../../farm/record.js';
import { pages, point } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { DISCOVERIES, INSTRUCT_WORDS } from '../../farm/discoveries.js';
// the engagement round (docs/redesign/engagement/BUILD-PLAN.md, RF-4 and RF-5)
import { reduced, unitFor } from '../../../engage/base.js';
import { makeBursts } from '../../../engage/burst.js';
import { pull } from '../../../engage/hand.js';
import { sfx as eSfx } from '../../../engage/sound.js';
import { heldBreath, bright, mood, mark } from '../../farm/engage.js';

const PART = '2-weed-hunt', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 4, town: 'Robot Farm', level: 'Weed Hunt', label: '' });   // (round 2) nothing may say "trial" or "placeholder"
$('view').insertAdjacentHTML('beforeend', '<div id="hud"></div>');
const hud = $('hud');

// ---- the words of the brief ------------------------------------------------------------------------------------------------------------------
const W = {
  open: 'Digby must pull up the weeds and keep the crops. Digby learns from plants you tag. You have 12 tags. Click a plant in the two nearest rows, then choose Keep or Pull.',
  canSend: 'You can send Digby now, or tag more plants first. Digby will work in the mud and in the shade too.',
  send3: 'Send Digby down the third row', send4: 'Send Digby down the fourth row',
  watch: "Watch Digby's eye. In the mud, everything looks brown to Digby.",
  pumpkinPulled: (k) => `Do not worry. Mina can plant it again. ${k}`,
  inspect: 'Click a plant with a red ring to see why.',
  change: 'Change the tags', finish: 'Finish', playAgain: 'Play again',
  putBack: 'Kit and Mina have put the plants back. This time Digby will go twice as fast.',
  keep: 'Keep', pull: 'Pull', changeTag: 'Change the tag', takeAway: 'Take the tag away',
  sure: 'Are you sure? It is your choice.',
  mina: "That is my pumpkin for the autumn fair. There is only one. Please tell Digby to keep it!",
  tagsLeft: (n) => `Tags left: ${n} of 12`,
  // made from the brief's patterns (QUESTIONS.md)
  miss: 'Click a plant in a yellow ring to tag it.',
  full: 'You have used all 12 tags. Click a tagged plant to change its tag or take it away.',
  stakes: (r) => [`Crops pulled by mistake: ${r.cropsPulled}`, `Weeds left behind: ${r.weedsLeft}`, `Digby asked Kit about: ${r.asked}`],
  marks: ['Crops kept safe', 'Weeds cleared'],
  endGood: 'Long Field is clear. Digby can work in mud and shade because your tags came from mud and shade.',
  endClear: 'Long Field is clear.',
  giant: 'Look, one giant weed is left! Can you pull it out?',   // the words of request W-RF-1 (docs/redesign/engagement/WORDS-WRITTEN.md), said by Kit
  endSome: 'Digby has finished. Some plants still fooled it. You can come back and change the tags at any time.',
  tryName: (i) => `Try ${i + 1}`,
  // (proud plan H2) the three place labels shown while the pointer rests on a plant; empty until the writer's words arrive (game/NEW-WORDS.md),
  // and an empty label shows nothing
  place: { shade: 'In the oak’s shade', mud: 'In the wet mud', sun: 'In the hot sun' },
  // backlog plan of 12 December 2026, section 4 (the words are WORDS-BACKLOG.md, items 14 to 31 and 101)
  B: {
    p1: 'Digby rolls along a row. For each plant, Digby either leaves it or pulls it up.',
    p2: 'You tell Digby what to do by tagging plants. A green tag means “Keep it”, and a brown tag means “Pull it up”.',
    p3: 'This round window shows a plant as Digby sees it, in big squares of colour. Digby compares every new plant with the plants you tagged.',
    p3last: 'Start tagging',
    places: { shade: 'The oak’s shade', mud: 'The wet mud', sun: 'The hot sun' },
    keep: 'Keep it', pull: 'Pull it up',
    line: { Keep: 'Digby will leave plants that look like this one.', Pull: 'Digby will pull up plants that look like this one.' },
    eye: 'What Digby sees',
    count: (n) => (n === 1 ? '1 of the 6 plants in the sun is tagged.' : `${n} of the 6 plants in the sun are tagged.`),
    send: 'Send Digby',
    open1: (r) => `Digby got ${r} of 18 plants right. Some of the others need a second look.`,
    second: (n) => (n === 0 ? 'No plants need a second look.' : n === 1 ? '1 plant needs a second look.' : `${n} plants need a second look.`),
    cardMud: (plant, closest, tag) => `Digby saw this ${plant} as a brown and green mosaic, because of the mud. The closest plant you tagged is ${closest}, tagged “${tag}”, so Digby pulled it up.`,
    cardShade: (plant, closest, tag) => `This ${plant} is in the oak’s shade, so Digby saw it as dark. The closest plant you tagged is ${closest}, tagged “${tag}”, so Digby left it.`,
    cardPumpkin: (closest, tag) => `This is Mina’s pumpkin seedling. The closest plant you tagged is ${closest}, tagged “${tag}”, so Digby pulled it up.`,
    cardAsk: (plant) => `Two of your tagged plants looked equally like this ${plant}, and they had different tags, so Digby asked Kit.`,
    stage2: (n) => `Now click plants in the wet mud and in the oak’s shade, and tag them too. You have ${n} tags left.`,
    compare: (a, b) => `The first time, Digby got ${a} of 18 plants right. This time, Digby got ${b} of 18 plants right.`,
    all2: 'Digby got all 18 plants right. Nothing needs a second look.',
    some2: 'Some plants still need a second look. Click one, or change the tags and send Digby again.',
    all1: 'Digby got all 18 plants right on the first try. You can still click any plant to see what Digby saw.',
    lamp: 'Digby’s lamp is green when it is sure and blinking blue when it is not.',
    start1: 'Click a plant in the hot sun, then choose “Keep it” or “Pull it up”.',   // WORDS-BACKLOG.md, added 14 December, item 2
  },
};
const ART = { carrot: 'a carrot', lettuce: 'a lettuce', kale: 'kale', thistle: 'a thistle', dock: 'a dock', bindweed: 'bindweed', pumpkin: "Mina's pumpkin" };
const NAME = { carrot: 'carrot', lettuce: 'lettuce', kale: 'kale', thistle: 'thistle', dock: 'dock', bindweed: 'bindweed', pumpkin: 'pumpkin seedling' };
// Kit's words as the pointer comes over a plant (the brief's four examples, and the same pattern for the other plants)
function kitSays(c) { const k = c.kind, mud = c.zone === 'mud', crop = c.thing.crop;
  if (k === 'bindweed') return mud ? 'Under that mud is bindweed. It strangles the crops.' : 'That is bindweed. It strangles the crops.';
  if (!crop) return mud ? `Under that mud is ${ART[k]}, a weed.` : `That is ${ART[k]}, a weed.`;
  return mud ? `Under that mud is ${ART[k]}.` : `That is ${ART[k]}. Keep it!`; }
// the sentence of the match card: why Digby saw this plant as it did
function whyWords(c, d, book) {
  const cl = d.closest, k = c.kind, tone = cl ? cl.tone : '', ck = cl ? NAME[cl.kind] : '', role = !cl ? '' : (cl.label === 'Keep') === !!cl.crop ? (cl.crop ? 'a crop' : 'a weed') : `which you tagged ${cl.label}`;
  const closest = cl ? `the closest tagged plant was the ${tone} ${ck}, ${role}.` : 'Digby had no tagged plant like it.';
  if (c.zone === 'mud') return `This is ${ART[k]} covered in mud. To Digby it looked brown, and ${closest}${book.some((t) => t.plant.zone === 'mud') ? '' : ' None of your tagged plants was muddy.'}`;
  if (c.zone === 'shade') { const fl = c.thing.flower !== 'none' ? `, where Digby cannot see its ${c.thing.flower} flower.` : ', where it looks dark to Digby.';
    return `This ${NAME[k]} is in deep shade${fl} ${cap(closest)}${book.some((t) => t.plant.zone === 'shade') ? '' : ' None of your tagged plants was in the shade.'}`; }
  return `This is ${ART[k]} in the sun. ${cap(closest)}`; }
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const plural = (n, one, many) => `${n === 0 ? 'no' : n} ${n === 1 ? one : many}`;
function countWords(r) { let s = `Digby got ${r.right} of 18 plants right. It pulled ${plural(r.cropsPulled, 'crop', 'crops')} by mistake and left ${plural(r.weedsLeft, 'weed', 'weeds')} behind.`;
  if (r.asked) s += ` It asked Kit about ${plural(r.asked, 'plant', 'plants')}.`; if (r.pumpkin === 'pulled') s += " It also pulled Mina's pumpkin."; return s; }
function pumpkinWhy(d) { const cl = d.closest; if (!cl) return 'Digby was not sure what it was.'; if (!cl.crop) return `Digby thought it was ${ART[cl.kind]}.`; return `It looked most like the ${NAME[cl.kind]} you tagged Pull.`; }

// ---- the counts of the lessons -------------------------------------------------------------------------------------------------------------------
const C = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null }, decisionLog = [];
const T0 = performance.now(); const now = () => (performance.now() - T0) / 1000 * SPEED;
const decided = (what) => { C.decisions++; decisionLog.push(what); };
let liveOn = false, deadFrom = 0;
function live(on) { if (on === liveOn) return; liveOn = on; if (!on) { deadFrom = now(); return; }
  if (C.firstAction === null) C.firstAction = +now().toFixed(1); else C.longestWait = Math.max(C.longestWait, +(now() - deadFrom).toFixed(1)); }

// ---- the farm at 10:00 after a shower ------------------------------------------------------------------------------------------------------------
const P = WEED_PATCH, ROWZ = { 1: P.rows[3], 2: P.rows[2], 3: P.rows[1], 4: P.rows[0] }, COLX = (c) => P.x0 + (c + 0.5) * P.dx, PUMPX = -23.9;
const ZTOP = P.rows[0] - P.dz / 2, XW = P.x0;   // the north edge of the fourth row and the west edge of the patch
const s = farmScene(10, { half: 16, centre: [-30, 0, 19.6] }); s.still = true;
const farm = buildFarm(s, { season: 'summer', time: 10, near: [-30, 19.5] });
const Y = farm.ground; farm.setClock(10, 0);
const LIFT = 0.2, GY = (x, z) => Y(x, z) + LIFT;   // the top of the patch's own ground
const sunDir = s.sun.position.clone().sub(s.sun.target.position).normalize();

// the patch's own ground, laid just over the farm's soil: furrowed earth drying in the sun, wet shining mud in the dip, and the same earth in
// the oak's shade (the shade itself comes from the canopy below, so that it darkens the plants as well as the ground)
// (proud plan H2) the sun's third is dry, warm, lighter earth with clear furrows; the shade and the mud lie on the same damp earth, and the mud
// itself is a glossy dark sheet with a soft, uneven edge laid over the middle third, so that no zone meets the next along a straight hard line
{ const sun = mat('#80593a', { tex: 'soil', rough: 0.93, bump: 3.4, env: 0.8 }), mud = mat('#3b2716', { tex: 'earth', rough: 0.22, bump: 1.4, env: 1.9 }), wet = mat('#4a3220', { tex: 'soil', rough: 0.5, bump: 2, env: 1.4 });
  // one slab per zone, tilted to follow the fall of the ground, standing 0.2 above it so that it clears the farm's flat soil strips everywhere
  const z0 = ZTOP - 1.4, z1 = 24.2, zc = (z0 + z1) / 2;
  const tiltAt = (x) => { const g = group(s.g, x, GY(x, zc), zc); g.rotation.x = Math.atan2(GY(x, z0) - GY(x, z1), z1 - z0); return g; };
  const third = (x0, x1, m) => { const g = tiltAt((x0 + x1) / 2); box(g, 0, -0.1, 0, x1 - x0, 0.1, z1 - z0, m, { tile: 0.9, cast: false }); };
  third(XW - 2.6, XW + 7.2, wet); third(XW + 7.2, -21.6, sun);
  // the mud sheet: opaque over the middle third and 0.25 beyond it, then ragged and soft for 0.6 more into the shade and the sun
  const MW = 3.6 + 2 * 0.85, MD = z1 - 0.9 - (ZTOP - 0.7), mzc = (z1 - 0.9 + ZTOP - 0.7) / 2;
  const alpha = canvasTex(256, 256, (x) => { x.fillStyle = '#000'; x.fillRect(0, 0, 256, 256); x.filter = 'blur(5px)'; x.fillStyle = '#fff';
    const px = (u) => u / MW * 256, inner = px(0.6), pz = 0.6 / MD * 256; x.beginPath();
    for (let i = 0; i <= 40; i++) { const v = i / 40 * 256, r = inner + (Math.sin(i * 0.9) * 0.5 + hash(i, 61) - 0.5) * px(0.5); x.lineTo(r, v); }
    for (let i = 40; i >= 0; i--) { const v = i / 40 * 256, r = 256 - inner - (Math.sin(i * 1.3 + 2) * 0.5 + hash(i, 62) - 0.5) * px(0.5); x.lineTo(r, v); }
    x.closePath(); x.fill();
    // a few splashes of mud thrown out beyond the edge
    for (let i = 0; i < 26; i++) { const side = i % 2, cx = side ? 256 - hash(i, 63) * inner * 1.1 : hash(i, 63) * inner * 1.1, cy = pz + hash(i, 64) * (256 - 2 * pz), r = 3 + hash(i, 65) * 7; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); }
    x.filter = 'none'; }, { clamp: true, data: true });
  const mm = mud.clone(); mm.transparent = true; mm.alphaMap = alpha; mm.depthWrite = false; mm.polygonOffset = true; mm.polygonOffsetFactor = -2; mm.polygonOffsetUnits = -2;
  { const g = tiltAt(XW + 5.4), m = new THREE.Mesh(new THREE.PlaneGeometry(MW, MD), mm); m.rotation.x = -Math.PI / 2; m.position.set(0, 0.004, mzc - zc); m.receiveShadow = true; g.add(m);
    const uv = m.geometry.attributes.uv; mm.map = mud.map ? mud.map.clone() : null; if (mm.map) { mm.map.repeat.set(MW / 0.9, MD / 0.9); mm.map.needsUpdate = true; }
    if (mud.bumpMap) { mm.bumpMap = mud.bumpMap.clone(); mm.bumpMap.repeat.set(MW / 0.9, MD / 0.9); mm.bumpMap.needsUpdate = true; } void uv; }
  // shining puddles between the muddy plants (six, each reflecting the sky)
  for (const [x, z, sx, sz] of [[-31.2, 19.45, 0.42, 0.16], [-29.6, 18.42, 0.36, 0.14], [-28.8, 20.48, 0.5, 0.17], [-30.4, 21.3, 0.34, 0.12], [-32.05, 20.45, 0.3, 0.12], [-29.0, 22.15, 0.4, 0.14]]) { const p = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshPhysicalMaterial({ color: '#7b97ad', roughness: 0.03, envMapIntensity: 2.4, clearcoat: 1 })); p.rotation.x = -Math.PI / 2; p.scale.set(sx, sz, 1); p.position.set(x, GY(x, z) + 0.006, z); p.userData.kind = 'puddle'; s.g.add(p); farm.puddles.push(p); } }

// the oak's deep, dappled shade over the west third: an unseen canopy that only casts a shadow, so that the plants are darkened too
// (proud plan H2) the crown's edge is ragged, not a straight line, and the whole crown sways 0.3 units to and fro over 6 seconds as the leaves
// move, so that the spots of sun in it drift; a soft cool blue-green wash lies on the ground in the shade
const SHADE = { m: null, x0: 0 };
{ const w = 9.6, d = 7.2, right = XW + 3.6, cx = right + 0.5 - w / 2, cz = 19.6, gy = GY(cx, cz), edge = (right - (cx - w / 2)) / w * 256;
  const crown = (x, holes) => { x.beginPath(); x.moveTo(0, 0);
    for (let i = 0; i <= 48; i++) { const v = i / 48 * 256, r = edge + (Math.sin(i * 0.7) * 0.6 + Math.sin(i * 1.9 + 1) * 0.4 + (hash(i, 31) - 0.5)) * 14; x.lineTo(r, v); }
    x.lineTo(0, 256); x.closePath(); x.fill();
    if (holes) { x.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 46; i++) { const hx = hash(i, 21) * (edge - 8), hy = hash(i, 22) * 256, r = 3 + hash(i, 23) * 7; x.beginPath(); x.arc(hx, hy, r, 0, 7); x.fill(); } x.globalCompositeOperation = 'source-over'; } };
  const tex = canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.fillStyle = '#000'; crown(x, true); }, { clamp: true });
  const H = 5;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide }));
  m.rotation.x = -Math.PI / 2; m.position.set(cx + sunDir.x / sunDir.y * H, gy + H, cz + sunDir.z / sunDir.y * H); m.castShadow = true; m.receiveShadow = false;
  m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5, side: THREE.DoubleSide }); s.g.add(m); SHADE.m = m; SHADE.x0 = m.position.x;
  // the cool wash, soft at its edge, following the crown's ragged outline on the ground
  const wash = canvasTex(256, 256, (x) => { x.fillStyle = '#000'; x.fillRect(0, 0, 256, 256); x.filter = 'blur(9px)'; x.fillStyle = '#fff'; crown(x, false); x.filter = 'none'; }, { clamp: true, data: true });
  const wm = new THREE.MeshBasicMaterial({ color: '#1d4a4e', transparent: true, opacity: +(QS.get('wash') || 0.2),   /* (round 2, item 2) 0.3 -> 0.2, the shade a little lighter */ alphaMap: wash, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  const z0 = ZTOP - 1.4, z1 = 24.2, g = group(s.g, cx, GY(cx, cz), cz); g.rotation.x = Math.atan2(GY(cx, z0) - GY(cx, z1), z1 - z0);
  const wp = new THREE.Mesh(new THREE.PlaneGeometry(w, d), wm); wp.rotation.x = -Math.PI / 2; wp.position.y = 0.008; g.add(wp); }

// ---- the plants: 36 in four rows, and Mina's pumpkin ------------------------------------------------------------------------------------------
// Rows are numbered from the nearest: 1 and 2 are tagged by the child, 3 and 4 are worked by Digby. Within each zone (shade, mud, sun) the first
// three plants of the brief's list stand in the nearer row of the pair and the other three in the farther row (farm/QUESTIONS.md, choice 5).
const KIND = (row, c) => { const set = row <= 2 ? DATA.weeds.tagRows : DATA.weeds.testRows, zi = Math.floor(c / 3), j = c % 3; return set[zi][(row === 1 || row === 3) ? j : 3 + j]; };
// the plates are a calm flat yellow (they can be clicked), with no glow, so that the plant on each reads clearly
const SCALE = 2.15, YEL = new THREE.MeshStandardMaterial({ color: '#e3bd3f', roughness: 0.95, envMapIntensity: 0.2 });
// pressable and clutter change (7 Dec 2026): 24 filled plates made the two rows one yellow floor that hid the plants and soil, so the plates are now
// not drawn (they still mark where each plant's place is, for placing the buttons) and farm/click.js puts a thin pulsing yellow ring round each plant
const PLATE = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false });
const plateGeo = (() => { const sh = new THREE.Shape(), w = 0.47, h = 0.43, r = 0.12; sh.moveTo(-w + r, -h); sh.lineTo(w - r, -h); sh.quadraticCurveTo(w, -h, w, -h + r); sh.lineTo(w, h - r); sh.quadraticCurveTo(w, h, w - r, h); sh.lineTo(-w + r, h); sh.quadraticCurveTo(-w, h, -w, h - r); sh.lineTo(-w, -h + r); sh.quadraticCurveTo(-w, -h, -w + r, -h);
  const g = new THREE.ExtrudeGeometry(sh, { depth: 0.035, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.01, bevelSegments: 2 }); g.rotateX(-Math.PI / 2); return g; })();
const cells = [], byKey = new Map();
// (backlog plan 4.3 and 4.5) the level is played in two stages: in stage one only the six sunny plants of the tagging rows and Mina's pumpkin take
// a press, and the plants in the mud and the shade are dimmed a little; in stage two (after the first result) every plant of the tagging rows does
let stageN = 1;
const open = (c) => stageN === 2 || c.zone === 'sun' || c.kind === 'pumpkin';
const DIMS = new Map();
function dim(c, on) { c.root.traverse((m) => { if (!m.isMesh || !m.material || !m.material.color) return;
  if (on) { if (!m.userData.undim) m.userData.undim = m.material; const key = m.material.uuid; if (!DIMS.has(key)) { const d = m.material.clone(); d.color = m.material.color.clone().multiplyScalar(0.62); DIMS.set(key, d); } m.material = DIMS.get(key); }
  else if (m.userData.undim) { m.material = m.userData.undim; delete m.userData.undim; } }); }
function stageLook() { for (const c of cells) if (c.taggable && c.kind !== 'pumpkin') dim(c, !open(c)); }
// (proud plan H2) mud splashed over the lower two thirds of a plant in the mud, so that it looks brown to the child as well as to Digby
const MUDC = new THREE.Color('#4a301a'), MUDS = new Map();
function splashMud(root) { root.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(root), cut = bb.min.y + (bb.max.y - bb.min.y) * 2 / 3, c = new THREE.Vector3();
  root.traverse((m) => { if (!m.isMesh || !m.material || !m.material.color) return; new THREE.Box3().setFromObject(m).getCenter(c); if (c.y > cut) return;
    const key = m.material.uuid; if (!MUDS.has(key)) { const mm = m.material.clone(); mm.color = MUDC.clone(); mm.roughness = Math.min(mm.roughness ?? 1, 0.45); MUDS.set(key, mm); } m.material = MUDS.get(key); });
  // (backlog plan 4.6) the mud must be plain at the plant's size: the lower two thirds are fully dark brown (above), three or four dark splashes
  // lie on the upper leaves, and a brown puddle lies on the soil under the plant
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), lo = bb.min.clone().applyMatrix4(inv), hi = bb.max.clone().applyMatrix4(inv), seed = Math.round((root.position.x * 7 + root.position.z * 13) * 10);
  const n = 3 + (Math.abs(seed) % 2); for (let i = 0; i < n; i++) { const u = hash(seed + i, 71), v = hash(seed + i, 72), w = hash(seed + i, 73);
    ball(root, lo.x + (hi.x - lo.x) * (0.2 + 0.6 * u), cut - root.position.y + (bb.max.y - cut) * (0.25 + 0.6 * v), lo.z + (hi.z - lo.z) * (0.2 + 0.6 * w), 0.045 + 0.03 * hash(seed + i, 74), MUDSPOT, { sy: 0.55 }); }
  const p = new THREE.Mesh(new THREE.CircleGeometry(0.36, 24), MUDPOOL); p.rotation.x = -Math.PI / 2; p.scale.set(1, 0.75, 1); p.position.set(root.position.x, root.position.y + 0.035, root.position.z); s.g.add(p); }   // on the ground, so that it stays when the plant is pulled up
const MUDSPOT = mat('#3a2412', { rough: 0.35 }), MUDPOOL = new THREE.MeshPhysicalMaterial({ color: '#4a2f18', roughness: 0.12, clearcoat: 1, envMapIntensity: 1.6 });
function makeCell(o) {
  o.key = `${o.row}:${o.col}`; o.thing = weedPlant(o.kind, o.zone, `${o.kind}-${o.zone}-${o.key}`); o.taggable = o.row <= 2 || o.kind === 'pumpkin';
  o.gy = GY(o.x, o.z); o.root = group(s.g, o.x, o.gy, o.z); o.plant = plant(o.root, o.kind, { at: [0, 0.02, 0], mud: o.zone === 'mud', scale: o.kind === 'pumpkin' ? 2.4 : SCALE, seed: o.row * 13 + o.col * 3 + 1 });
  if (o.zone === 'mud') splashMud(o.root);
  // a ball of earth and roots that shows when the plant is lifted out
  o.roots = ball(o.root, 0, -0.02, 0, 0.09, mat('#5a3a22', { tex: 'earth', rough: 1, bump: 2 }), { sy: 0.7 }); o.roots.visible = false;
  // the hole the plant leaves
  o.hole = new THREE.Mesh(new THREE.CircleGeometry(0.17, 20), mat('#24170c', { rough: 1 })); o.hole.rotation.x = -Math.PI / 2; o.hole.position.set(o.x, o.gy + 0.04, o.z); o.hole.visible = false; s.g.add(o.hole);
  if (o.taggable) { o.plate = new THREE.Mesh(plateGeo, PLATE); o.plate.position.set(o.x, o.gy + 0.012, o.z); o.plate.receiveShadow = true; s.g.add(o.plate);
    o.hit = hitBox(s, s.g, o.x, o.gy - 0.05, o.z, 1.12, 0.75, 0.97, () => mode === 'tag' && !busy && open(o), () => clickPlant(o)); }
  o.home = { y: 0, rx: 0, rz: 0, x: o.x, z: o.z }; cells.push(o); byKey.set(o.key, o); return o; }
for (const row of [1, 2, 3, 4]) for (let c = 0; c < 9; c++) makeCell({ row, col: c, kind: KIND(row, c), zone: P.zones[c], x: COLX(c), z: ROWZ[row] });
const pump = makeCell({ row: 3, col: 9, kind: 'pumpkin', zone: 'sun', x: PUMPX, z: ROWZ[3] });
const TAGGABLE = cells.filter((c) => c.taggable), TEST = cells.filter((c) => (c.row === 3 || c.row === 4) && c.kind !== 'pumpkin');
// Mina's hand-painted sign on a stick beside her pumpkin
{ const t = canvasTex(256, 96, (x) => { x.fillStyle = '#efe3c8'; x.fillRect(0, 0, 256, 96); x.strokeStyle = '#8a5d35'; x.lineWidth = 8; x.strokeRect(4, 4, 248, 88); x.fillStyle = '#b3243a'; x.font = '800 34px Bricolage Grotesque, Georgia, serif'; x.textAlign = 'center'; x.fillText("Mina's", 128, 42); x.fillStyle = '#2b5a8a'; x.fillText('pumpkin', 128, 78); });
  // on the west side of the pumpkin, so that Mina, kneeling on its east side at the end, never hides it
  const g = group(s.g, PUMPX - 0.5, GY(PUMPX - 0.5, ROWZ[3] - 0.45), ROWZ[3] - 0.45); box(g, 0, 0, 0, 0.04, 0.5, 0.04, mat('#8a6440', { rough: 0.9 })); const m = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.21), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 })); m.position.set(0, 0.5, 0.03); m.rotation.x = -0.9; g.add(m); g.userData.kind = 'sign'; pump.sign = g; }
// the small sticks round the pumpkin, at the end, if it was kept
const sticks = group(s.g, PUMPX, pump.gy, ROWZ[3]); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; box(sticks, Math.cos(a) * 0.38, 0, Math.sin(a) * 0.38, 0.03, 0.26, 0.03, mat('#9a7048', { rough: 0.9 })); } sticks.visible = false;

// ---- tags, rings and flags -------------------------------------------------------------------------------------------------------------------------
const GREEN = mat('#2f9a55', { rough: 0.45 }), PURPLE = mat('#7b3fb5', { rough: 0.45 }), WHITE = mat('#f4f1ea', { rough: 0.5 }), STICK = mat('#c9a77a', { rough: 0.8 });
// (backlog plan 4.2) a green stake means "Keep it" and a brown stake means "Pull it up", as the instruction pages show them
const BROWN = mat('#7a4a24', { rough: 0.6 });
function makeTag(c, label) { const g = group(s.g, c.x + 0.43, c.gy, c.z + 0.31); cyl(g, 0, 0, 0, 0.022, 0.34, label === 'Keep' ? GREEN : BROWN); const face = group(g, 0, 0.36, 0); face.rotation.x = -1.0;
  if (label === 'Keep') { cyl(face, 0, -0.012, 0, 0.15, 0.024, WHITE, { seg: 24 }); cyl(face, 0, -0.008, 0, 0.125, 0.028, GREEN, { seg: 24 }); }
  else { box(face, 0, -0.012, 0, 0.28, 0.024, 0.28, WHITE); box(face, 0, -0.008, 0, 0.23, 0.028, 0.23, BROWN); }
  g.userData.kind = 'sign'; return g; }
const RED = new THREE.MeshBasicMaterial({ color: '#d8343a' }), RING = new THREE.TorusGeometry(0.52, 0.028, 8, 48);
function makeRing(c) { const g = group(s.g, c.x + 0.12, c.gy + 0.06, c.z); const r = new THREE.Mesh(RING, RED); r.rotation.x = -Math.PI / 2; g.add(r);
  // the small cross, a different shape from a tick, at the ring's top right
  const x = group(g, 0.42, 0.02, -0.4); for (const a of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.02, 0.05), RED); b.rotation.y = a * Math.PI / 4; x.add(b); } return g; }
const FLAGM = mat('#a8d8ff', { rough: 0.5 });
function makeFlag(c) { const g = group(s.g, c.x - 0.36, c.gy, c.z + 0.3); cyl(g, 0, 0, 0, 0.014, 0.5, WHITE); const f = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.5, 0), new THREE.Vector3(0.24, 0.42, 0), new THREE.Vector3(0, 0.34, 0)]), new THREE.MeshStandardMaterial({ color: '#a8d8ff', side: THREE.DoubleSide, roughness: 0.6, emissive: '#5f8fbf', emissiveIntensity: 0.2 })); f.geometry.computeVertexNormals(); g.add(f); g.rotation.y = -0.6; return g; }
// the white ring round the plant that is being tagged
const pickRing = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.035, 8, 48), new THREE.MeshBasicMaterial({ color: '#ffffff' })); pickRing.rotation.x = -Math.PI / 2; pickRing.visible = false; s.g.add(pickRing);

// ---- Digby, Kit, Mina, Biscuit and the wheelbarrow ------------------------------------------------------------------------------------------------
const dig = robot(s.g, 'digby', { lamp: 'sure', mood: 'happy' }); dig.rotation.y = Math.PI / 2;
const kit = person(s.g, 'kit', { pose: 'stand', mood: 'grin' }), mina = person(s.g, 'mina', { pose: 'stand', mood: 'smile' });
const bis = dog(s.g, { at: [-33.6, GY(-33.6, 23.4), 23.4] });
const barrow = group(s.g, -24.2, GY(-24.2, 23.5), 23.5, 0.3); { const B = mat('#3f7d9a', { rough: 0.45, metal: 0.3 }); box(barrow, 0, 0.32, 0, 0.66, 0.3, 0.92, B); box(barrow, 0, 0.36, 0, 0.58, 0.28, 0.84, mat('#2a3c48', { rough: 0.6 })); cyl(barrow, 0, 0.12, 0.52, 0.14, 0.07, mat('#222', { rough: 0.8 }), { rz: Math.PI / 2 }); for (const sx of [-1, 1]) box(barrow, sx * 0.22, 0.38, -0.7, 0.04, 0.04, 0.6, mat('#8a6440', { rough: 0.8 })); } barrow.userData.kind = 'crate';
// the little cart of pulled weeds that Digby pulls out of the field at the end
const cart = group(s.g, 0, 0, 0); { const B = mat('#b08452', { tex: 'planks', rough: 0.85 }); box(cart, 0, 0.14, 0, 0.62, 0.26, 0.5, B); for (const sz of [-1, 1]) cyl(cart, sz * 0.33, 0.1, 0, 0.1, 0.05, mat('#2a2b30', { rough: 0.8 }), { rz: Math.PI / 2 }); box(cart, 0.45, 0.2, 0, 0.3, 0.03, 0.03, mat('#888', { metal: 0.6 })); for (let i = 0; i < 5; i++) plant(cart, ['thistle', 'dock', 'bindweed', 'thistle', 'bindweed'][i], { at: [-0.18 + (i % 3) * 0.17, 0.3, -0.12 + Math.floor(i / 3) * 0.22], scale: 1.1, seed: 90 + i }); } cart.visible = false; cart.userData.kind = 'crate';

// ---- the robot's eye and the match card ---------------------------------------------------------------------------------------------------------------
const eye = robotEye(view, { robot: 'digby', corner: 'bottom-right', title: W.B.eye });
const card = matchCard(view, { robot: 'digby' });
// In the tagging step the robot's eye sits in Florence's band, beside the tag counter, so that nothing covers the field; in the row view it
// sits at the top right of the picture.
function eyeCorner(where) { const band = document.querySelector('.band');
  // (small points, 14 Dec 2026) in the band the caption "What Digby sees" keeps at least 10 pixels clear of the bottom of the screen: the window stands 2 pixels
  // higher, and the caption sits 2 pixels under the window (it was 6) with its line 21 pixels high (it was 25; the words stay 20 pixels). The window stays at full size.
  const name = eye.el.querySelector('.rf-name'), inBand = where === 'band' && !!band;
  if (name) Object.assign(name.style, inBand ? { marginTop: '2px', lineHeight: '21px' } : { marginTop: '', lineHeight: '' });
  // (backlog plan 4.3) in the band the window is at full size, at the band's right end, from the start of the level
  if (inBand) { if (eye.el.parentNode !== band) band.append(eye.el); Object.assign(eye.el.style, { top: '2px', bottom: 'auto', left: 'auto', right: '16px', transform: 'none', transformOrigin: 'right center', display: '' }); return; }
  if (eye.el.parentNode !== view) view.append(eye.el);
  Object.assign(eye.el.style, { transform: '', transformOrigin: '' }, where === 'top' ? { top: '64px', bottom: 'auto', right: '16px' } : { top: 'auto', bottom: '16px', right: '16px' }); }
const condOf = (c) => ({ mud: c.zone === 'mud', shade: c.zone === 'shade' });

// ---- the cameras -------------------------------------------------------------------------------------------------------------------------------------
// The scanner view: straight down, worked out from the picture's size so that the four rows of nine plants sit between a margin on the left (for
// Digby and the first button), a column on the right (for Mina's pumpkin above and the robot's eye below), a strip at the top (for the pills) and a
// strip at the bottom (for the tops of Kit's and Mina's heads, their bubbles, the Keep and Pull buttons and the stakes).
// (Replaced on the director's word: the tagging view is now a tilted daylight view from the south, about 50 degrees down, so that the field
// has depth, the plants stand up as plants, the shade and the mud read as places, and Kit and Mina stand at the near edge of the rows.)
// layout() works out, for the picture's size, how far back the camera must stand for the whole width (Digby's margin, the nine columns and
// Mina's pumpkin) to fit, and gives screen places of points on the field (sx) for the buttons and bubbles.
const PITCH = 40 * Math.PI / 180, TFOV = 40, AIM = [-30.45, 0, 20.15]; let LAY = null;
// (round 2, item 2) the plan's 44 more pixels left Digby 28 pixels outside the left edge; tuned within the plan's rule to 80, where the whole of
// Digby is 19 pixels inside the edge and Mina is still 137 pixels tall (measure())
const DIG_MARGIN = QS.has('digm') ? +QS.get('digm') : 80;
const tcam = new THREE.PerspectiveCamera(TFOV, 1, 0.05, 900), tv = new THREE.Vector3();
function tiltPose(dist) { const gy = GY(AIM[0], AIM[2]); return { eye: [AIM[0], gy + dist * Math.sin(PITCH), AIM[2] + dist * Math.cos(PITCH)], at: [AIM[0], gy, AIM[2]], fov: TFOV }; }
function layout() { const w = view.clientWidth || 1280, h = view.clientHeight || 524; if (LAY && LAY.w === w && LAY.h === h) return LAY;
  const pts = [[XW - 1.35, ROWZ[3]], [XW, ROWZ[1] + 0.45], [COLX(8) + 0.5, ROWZ[1] + 0.45], [PUMPX + 0.75, ROWZ[3]]];
  let dist = 5; for (; dist < 16; dist += 0.05) { const p = tiltPose(dist); tcam.aspect = w / h; tcam.fov = p.fov; tcam.position.set(...p.eye); tcam.lookAt(...p.at); tcam.updateMatrixWorld(); tcam.updateProjectionMatrix();
    // (round 2, item 2) the margin kept for Digby (the first point) is 44 pixels wider, so that the whole of Digby stands inside the left edge
    if (pts.every(([x, z], i) => { tv.set(x, GY(x, z), z).project(tcam); const sx = (tv.x + 1) / 2 * w; return sx > 10 + (i === 0 ? DIG_MARGIN : 0) && sx < w - 10; })) break; }
  const pose = tiltPose(dist); tcam.position.set(...pose.eye); tcam.lookAt(...pose.at); tcam.updateMatrixWorld(); tcam.updateProjectionMatrix();
  const sx = (x, y, z) => { tv.set(x, y, z).project(tcam); return [(tv.x + 1) / 2 * w, (1 - tv.y) / 2 * h]; };
  LAY = { w, h, dist, pose, sx, at: (x, z) => sx(x, GY(x, z), z) }; return LAY; }
function scanPose() { return layout().pose; }
// the row view: low at the side of the row, a little ahead of Digby, looking back at it, with east on the right
function rowPose() { const dx = dig.position.x, rz = dig.position.z, gy = GY(dx, rz); return { eye: [dx + 1.3, gy + 0.86, rz + 2.25], at: [dx - 0.3, gy + 0.62, rz - 0.3], fov: 47 }; }
// the end: the east end of the field, Digby rolling out with its cart, Mina by her pumpkin
const ENDX0 = -25.3, ENDZ = 19.45;
// (backlog plan 4.4) the first sight of a result: the muddy end of the test rows, where the pulled crops lie
function mudPose() { const x = COLX(4), z = (ROWZ[3] + ROWZ[4]) / 2, gy = GY(x, z), d = 5.2; return { eye: [x + 0.6, gy + d * Math.sin(PITCH), z + d * Math.cos(PITCH)], at: [x, gy, z], fov: 42 }; }
function endPose() { const gy = GY(-24.4, 19.5); return { eye: [-22.2, gy + 0.95, 21.55], at: [-24.4, gy + 0.62, 19.15], fov: 48 }; }
let camFn = scanPose, camFrom = null, camK = 1;
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
function camTo(fn, sec) { const cur = camNow(); camFrom = cur; camFn = fn; camK = 0; return tw(sec, (k) => { camK = ease(k); }); }
function camNow() { const b = camFn(); if (!camFrom || camK >= 1) return b; return { eye: mix(camFrom.eye, b.eye, camK), at: mix(camFrom.at, b.at, camK), fov: camFrom.fov + (b.fov - camFrom.fov) * camK }; }
// from straight above the field reads dark, because the sky light falls on the plants' sides; a soft fill from the sky comes in as the
// camera rises, so that the plants and plates read clearly (the oak's shade and the mud still stay darker than the sun)
const fill = new THREE.HemisphereLight('#fff3d6', '#b89a72', 0); s.g.add(fill);
const FILL = +QS.get('fill') || 1.9;   // (round 2, item 2) the level's soft sky light, raised until a carrot's leaves in the shade are plainly green
s.camera = (c) => { const v = camNow(); const high = Math.min(1, Math.max(0, (v.eye[1] - v.at[1] - 1.5) / 3)); fill.intensity = FILL * high; if (farm.oak) farm.oak.visible = v.eye[1] - v.at[1] < 9; c.fov = v.fov; c.near = 0.05; c.far = 900; c.position.set(...v.eye); c.lookAt(...v.at); };

// ---- where the people stand ---------------------------------------------------------------------------------------------------------------------------
// In the scanner view only the tops of Kit's and Mina's heads show, at the bottom edge, with their long shadows reaching up across the rows.
// In the tilted view Kit and Mina stand at the near edge of the rows, turned three-quarters towards us so that their faces show.
// (proud plan H1) side by side at the near edge, close to the middle, turned to the field and looking back over a shoulder at the child
// (proud plan, round 2, item 2) 1.3 units apart and equally far from the middle of the picture: m is the world x at the middle of the picture's
// width at the near edge, which is the camera's own x (the tagging camera looks straight north), and z stays 22.7
const KID_M = AIM[0], KID_HALF = +QS.get('kidhalf') || 0.65;
const KIT_HOME = new THREE.Vector3(KID_M - KID_HALF, 0, 22.7), MINA_HOME = new THREE.Vector3(KID_M + KID_HALF, 0, 22.7);
// bare earth under them: every cane and vine of the nearest row of beans (the farm's, at z 22.6) within 1.0 unit in x of either child is hidden,
// in this level only
{ const HIDE = +QS.get('vinex') || 1.0, v = new THREE.Vector3(), beans = []; s.scene.updateMatrixWorld(true);
  s.scene.traverse((o) => { if (o.userData && o.userData.kind === 'plant' && o.userData.plant === 'bean') { o.getWorldPosition(v); beans.push([o, v.x, v.z]); } });
  const near = beans.reduce((b, q) => (b === null || Math.abs(q[2] - KIT_HOME.z) < Math.abs(b - KIT_HOME.z) ? q[2] : b), null);
  const gone = beans.filter(([o, x, z]) => Math.abs(z - near) < 0.3 && (Math.abs(x - KIT_HOME.x) <= HIDE || Math.abs(x - MINA_HOME.x) <= HIDE)).map(([o, x, z]) => { o.visible = false; return [x, z]; });
  // the farm merges its still parts into a few meshes (farm/mats.js, merge), so a bean's own group is empty by now: its triangles in the merged
  // meshes are folded to nothing here instead, in this level only (farm/ is not changed). A triangle is folded when all three of its corners lie
  // within a bean's own small box: 0.55 either side in x, 0.45 in z, from just under the ground to 2.2 above it
  const hidden = {}; const w = new THREE.Vector3();
  if (gone.length) s.scene.traverse((m) => { if (!m.isMesh || m.name !== 'farm-still' || !m.geometry.attributes.position) return; const pa = m.geometry.attributes.position, a = pa.array; let n = 0;
    const inside = (k) => { w.set(a[k], a[k + 1], a[k + 2]).applyMatrix4(m.matrixWorld); const dy = w.y - farm.ground(w.x, w.z); return dy > -0.1 && dy < 2.2 && gone.some(([bx, bz]) => Math.abs(w.x - bx) < 0.55 && Math.abs(w.z - bz) < 0.45); };
    for (let t = 0; t + 8 < a.length; t += 9) if (inside(t) && inside(t + 3) && inside(t + 6)) { for (const k of [3, 6]) { a[t + k] = a[t]; a[t + k + 1] = a[t + 1]; a[t + k + 2] = a[t + 2]; } n++; }
    if (n) { pa.needsUpdate = true; m.geometry.computeBoundingSphere(); const c = m.material && m.material.color ? '#' + m.material.color.getHexString() : '?'; hidden[c] = (hidden[c] || 0) + n; } });
  window.__vines = { gone, hidden }; }
// in the result they stand at the same two places
const KIT_RES = KIT_HOME, MINA_RES = MINA_HOME;
const KID_TURN = 2.0;   // Kit turns this far (radians) from the child towards the field, Mina the same the other way
function kidsToEdge(res = mode === 'result') { kit.position.copy(res ? KIT_RES : KIT_HOME); mina.position.copy(res ? MINA_RES : MINA_HOME); kit.rotation.y = KID_TURN; mina.rotation.y = -KID_TURN;
  const e = layout().pose.eye;
  for (const p of [kit, mina]) { p.position.y = GY(p.position.x, p.position.z); p.pose('stand'); p.look(null); p.updateMatrixWorld(true); p.lookAt3(e[0], e[1], e[2]); } }
const kidSpot = { kit: null, mina: null };

// ---- the state of the level -----------------------------------------------------------------------------------------------------------------------------
let mode = 'tag', busy = false, flow = 0, chosen = null, fast = false, runs = 0;
const tags = new Map();   // key "row:col" -> 'Keep' | 'Pull'
const tries = [];          // every test run: { tags, res }
let shown = -1, firstRes = null;
const tagList = (map = tags) => [...map].map(([k, label]) => ({ plant: byKey.get(k).thing, label, key: k }));
// the result of a run, as one object: every sentence, stake, ring and mark is made from it
function outcome(map) { const book = tagList(map), out = new Map();
  for (const c of [...TEST, pump]) out.set(c.key, digbyDecides(c.thing, book));
  const t = TEST.map((c) => ({ c, d: out.get(c.key) })), pd = out.get(pump.key);
  const res = { right: t.filter((x) => x.d.right === true).length, cropsPulled: t.filter((x) => x.d.act === 'pull' && x.c.thing.crop).length, weedsLeft: t.filter((x) => x.d.act === 'keep' && !x.c.thing.crop).length, asked: t.filter((x) => x.d.act === 'ask').length, pumpkin: pd.act === 'pull' ? 'pulled' : 'kept' };
  return { res, out, book }; }
const markOf = (n) => (n === 0 ? 'g' : n <= 2 ? 'f' : 'p');

// ---- the band ---------------------------------------------------------------------------------------------------------------------------------------------
const counter = document.createElement('div'); counter.className = 'count'; counter.dataset.told = 'picture';
const sayNow = (ps) => { says(ps); };
// (backlog plan 4.3) the count is a plain line of words in the field, not in the band: in stage one it counts the six sunny plants of the tagging
// rows, in stage two the tags left; the band's tray stays empty, and Digby's window stands at the band's right end
const SUN6 = () => cells.filter((c) => c.row <= 2 && c.zone === 'sun' && c.kind !== 'pumpkin');
const sunTagged = () => SUN6().filter((c) => tags.has(c.key)).length;
const stage2Tagged = new Set();
function tagTray() { counter.textContent = stageN === 1 ? W.B.count(sunTagged()) : W.tagsLeft(12 - tags.size); if (counter.parentNode !== hud) hud.append(counter); counter.style.display = mode === 'tag' ? '' : 'none'; setTray([]); }

// ---- things over the picture: bubbles, buttons, stakes ---------------------------------------------------------------------------------------------
const hudEl = (cls, html = '') => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; hud.append(e); return e; };
let bubble = null, bubbleFor = null;
function showBubble(who, text, side = who === 'mina' ? 'right' : 'left') {   /* side: where the tail is */ hideBubble(); const p = who === 'mina' ? mina : kit, l = LAY || layout(); const v = projectTo(p.headTop ? p.headTop() : p.position);
  bubble = hudEl(`bub ${who}`); bubble.textContent = text; bubbleFor = text; const bw = Math.min(440, l.w * 0.4);
  // the bubble sits beside the speaker's face, level with it, with its tail pointing at the face
  const fv = projectTo(p.headTop().clone().add(new THREE.Vector3(0, -0.12, 0))); bubble.style.maxWidth = `${bw}px`;
  const bwReal = Math.min(bw, bubble.offsetWidth || bw), bh = bubble.offsetHeight || 40;
  const left = side === 'right' ? Math.max(8, fv[0] - 40 - bwReal) : Math.min(l.w - bwReal - 8, fv[0] + 40);
  bubble.style.left = `${Math.round(left)}px`; bubble.style.top = `${Math.round(Math.max(8, Math.min(l.h - bh - 6, fv[1] - bh / 2)))}px`; bubble.dataset.side = side; }
function hideBubble() { if (bubble) bubble.remove(); bubble = null; bubbleFor = null; }
const v3 = new THREE.Vector3();
function projectTo(p) { v3.copy(p).project(cam); return [(v3.x + 1) / 2 * view.clientWidth, (1 - v3.y) / 2 * view.clientHeight]; }

// the two tags as pictures (backlog plan 4.2): a green stake with a plant standing beside it, and a brown stake with a plant lying on the soil
const tagSvg = (k) => (k === 'Keep'
  ? '<svg viewBox="0 0 48 40"><rect x="0" y="33" width="48" height="7" rx="2" fill="#7a5532"/><rect x="8" y="6" width="6" height="28" rx="1" fill="#2f9a55" stroke="#1f2a44" stroke-width="2"/><circle cx="11" cy="7" r="6" fill="#2f9a55" stroke="#1f2a44" stroke-width="2"/><path d="M33 33 V18" stroke="#2c6b2c" stroke-width="3"/><ellipse cx="28" cy="18" rx="6" ry="4" fill="#4caf50" stroke="#1f2a44" stroke-width="1.5"/><ellipse cx="38" cy="15" rx="6" ry="4" fill="#4caf50" stroke="#1f2a44" stroke-width="1.5"/><ellipse cx="33" cy="10" rx="4" ry="5" fill="#5cc160" stroke="#1f2a44" stroke-width="1.5"/></svg>'
  : '<svg viewBox="0 0 48 40"><rect x="0" y="33" width="48" height="7" rx="2" fill="#7a5532"/><rect x="8" y="6" width="6" height="28" rx="1" fill="#7a4a24" stroke="#1f2a44" stroke-width="2"/><rect x="5" y="2" width="12" height="10" rx="1" fill="#7a4a24" stroke="#1f2a44" stroke-width="2"/><path d="M22 31 H40" stroke="#2c6b2c" stroke-width="3"/><ellipse cx="42" cy="28" rx="5" ry="4" fill="#4caf50" stroke="#1f2a44" stroke-width="1.5"/><ellipse cx="36" cy="26" rx="5" ry="3.5" fill="#4caf50" stroke="#1f2a44" stroke-width="1.5"/><circle cx="22" cy="31" r="3" fill="#5a3a22"/></svg>');
let chooser = null, sendBtn = null, send4Btn = null;
function closeChooser() { if (chooser) chooser.remove(); chooser = null; chosen = null; pickRing.visible = false; }
function openChooser(c) { closeChooser(); hideBubble(); chosen = c; pickRing.position.set(c.x, c.gy + 0.07, c.z); pickRing.visible = true;
  // (backlog plan 4.3) two large buttons, each with its picture and its words, and under them one line that says what Digby will do with plants
  // that look like this one; the line follows the button under the pointer, or the tag the plant already has. A tagged plant shows the same two
  // buttons (its own tag marked) and "Take the tag away": that is the undo.
  const has = tags.get(c.key); chooser = hudEl('choose big'); const row = document.createElement('div'); row.className = 'crow'; chooser.append(row);
  const line = document.createElement('p'); line.className = 'cline'; line.dataset.told = 'picture'; chooser.append(line);
  const lineFor = (k) => { line.textContent = k ? W.B.line[k] : ''; line.style.visibility = k ? '' : 'hidden'; };
  const mk = (html, fn, role, k) => { const b = btn('', 'sun wh-nonext', fn); b.innerHTML = html; b.dataset.role = role; if (k) { b.addEventListener('pointerenter', () => lineFor(k)); b.addEventListener('pointerleave', () => lineFor(has)); } row.append(b); return b; };
  const kb = mk(`${tagSvg('Keep')}<span>${W.B.keep}</span>`, () => (has === 'Keep' ? closeChooser() : setTag(c, 'Keep')), 'keep', 'Keep'), pb = mk(`${tagSvg('Pull')}<span>${W.B.pull}</span>`, () => (has === 'Pull' ? closeChooser() : setTag(c, 'Pull')), 'pull', 'Pull');
  if (has) { (has === 'Keep' ? kb : pb).classList.add('on'); const aw = btn(W.takeAway, 'wh-nonext away', () => setTag(c, null)); aw.dataset.role = 'takeAway'; row.append(aw); }
  lineFor(has); placeChooser(); }
// the buttons sit in the strip under the rows, below the chosen plant's column, so that they never cover a plant, a tag or the pumpkin
function placeChooser() { if (!chooser || !chosen) return; const l = LAY || layout(), cw = chooser.offsetWidth || 250, ch = chooser.offsetHeight || 56;
  const x = l.at(chosen.x, ROWZ[1] + P.dz / 2)[0], top = l.at(chosen.x, ROWZ[1] + P.dz / 2)[1] + 6, maxRight = l.w - 8;
  let left = Math.round(x - cw / 2); left = Math.max(8, Math.min(maxRight - cw, left));
  // Mina's pumpkin stands beyond the rows at the east end: its buttons go just under it, between it and the second row's last plant
  if (chosen.kind === 'pumpkin') { chooser.style.flexDirection = 'column'; const pv = l.at(PUMPX, ROWZ[3] + P.dz / 2); chooser.style.left = `${Math.round(Math.min(l.w - 8 - Math.max(cw, 130), pv[0] - 65))}px`; chooser.style.top = `${Math.round(pv[1] + 4)}px`; return; }
  chooser.style.left = `${left}px`; chooser.style.top = `${Math.round(Math.min(top, l.h - ch - 6))}px`; }

// ---- tagging ------------------------------------------------------------------------------------------------------------------------------------------------
function clickPlant(c) { if (mode !== 'tag' || busy || !open(c)) return; card.hide();
  if (!tags.has(c.key) && tags.size >= 12) { sayNow([W.full]); beep(300, 0.12); return; }
  if (chosen === c) { closeChooser(); return; }
  beep(560 + 20 * tags.size, 0.07); sound('rustle', { gain: 0.5 }); wobble(c); openChooser(c); if (c.kind === 'pumpkin') minaLine(); }
let tagN = 0;
function setTag(c, label) { if (mode !== 'tag' || busy || chosen !== c) return; const before = tags.get(c.key) || null; closeChooser();
  if (c.tagObj) { s.g.remove(c.tagObj); c.tagObj = null; }
  if (label) { tags.set(c.key, label); c.tagObj = makeTag(c, label); const t = c.tagObj; tw(0.35, (k) => { t.position.y = c.gy + (1 - k) * 0.6; t.scale.setScalar(0.4 + 0.6 * ease(k)); }); tagN++; beep(520 + tagN * 40, 0.08); sound('knock', { gain: 0.6 }); }
  else { tags.delete(c.key); beep(360, 0.08); }
  decided(`${c.key} ${before || '-'} -> ${label || '-'}`);
  // Digby rolls to the row in its margin, looks along it, and the robot's eye shows the plant as Digby sees it
  digLook(c); if (label) { eye.el.style.display = ''; eye.unsure(false); eye.show(c.thing, condOf(c)); }
  if (label && stageN === 2 && c.zone !== 'sun') stage2Tagged.add(c.key);
  if (label && (label === 'Keep') !== !!c.thing.crop) showBubble('kit', W.sure); else hideBubble();
  // (backlog plan 4.3) "Send Digby" shows from the first tag; it has the turning outline once four of the six sunny plants are tagged (stage one)
  tagTray(); if (tags.size >= 1) { if (!sendBtn) showSend(); } else { if (sendBtn) { sendBtn.remove(); sendBtn = null; } }
  setTimeout(() => { if (bubbleFor === W.sure) hideBubble(); }, 2600); }
// a plant sways (seen from the side) and turns a little on its stem (seen from above), so that it answers in both views
function wobble(c) { c.plant.userData.wob = 1.2; if (!c.pulled) c.twist = 1; }
let digTarget = null;
// in the tilted view the near rows' margin falls outside the picture, so Digby rolls along its margin only as far as the third row and turns to look
function digLook(c) { const z = c.row === 1 || c.row === 2 ? ROWZ[3] + 0.35 : ROWZ[3]; digTarget = { z, look: [c.x, c.gy + 0.2, c.z] }; dig.parts.scanner(true); sound('digby', { gain: 0.6 }); setTimeout(() => dig.parts.scanner(false), 900); }
let minaSaid = false;
function minaLine() { hideBubble(); showBubble('mina', W.mina); minaSaid = true; mina.face('open'); setTimeout(() => mina.face('smile'), 1600); }
function showSend() { sendBtn = btn(W.B.send, 'sun sendBtn', () => sendDigby(3)); sendBtn.dataset.role = 'send3'; hud.append(sendBtn); sendBtn.style.width = '150px'; sendSpot = null; placeSend(); }
// The two send buttons each keep one place, worked out once when the button appears (and again if the window changes size): the first place
// in their list where the button covers none of Digby, Kit, Mina or a yellow plate. The first button tries the left end of the third row,
// beside Digby, then the bottom left corner; the second tries the bottom right, then the bottom left.
let sendSpot = null, send4Spot = null, spotW = 0;
const sb = new THREE.Box3(), sv = new THREE.Vector3();
function screenBoxOf(o) { sb.setFromObject(o); if (sb.isEmpty()) return null; let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const x of [sb.min.x, sb.max.x]) for (const y of [sb.min.y, sb.max.y]) for (const z of [sb.min.z, sb.max.z]) { const [px, py] = projectTo(sv.set(x, y, z)); x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py); }
  return [x0, y0, x1, y1]; }
function freeSpot(el, spots, withPlates) { const vr = view.getBoundingClientRect(), bodies = [dig, kit, mina].filter((o) => o.visible).map(screenBoxOf);
  if (withPlates) for (const c of TAGGABLE) if (c.plate.visible) bodies.push(screenBoxOf(c.plate));
  for (const sp of spots) { const s2 = typeof sp === 'function' ? sp() : sp; Object.assign(el.style, { left: 'auto', right: 'auto', top: 'auto', bottom: 'auto' }, s2); const r = el.getBoundingClientRect(), b = [r.left - vr.left - 6, r.top - vr.top - 6, r.right - vr.left + 6, r.bottom - vr.top + 6];
    if (b[1] >= 64 && !bodies.some((q) => q && q[0] < b[2] && q[2] > b[0] && q[1] < b[3] && q[3] > b[1])) return s2; }
  const last = spots[spots.length - 1]; return typeof last === 'function' ? last() : last; }
function placeSend() { const w = view.clientWidth + view.clientHeight * 10000; if (w !== spotW) { spotW = w; sendSpot = send4Spot = null; }
  if (sendBtn) { if (!sendSpot) { const l = LAY || layout(); sendSpot = freeSpot(sendBtn, [() => ({ left: '8px', top: `${Math.max(74, Math.round(l.at(XW, ROWZ[4] - 1.2)[1] - sendBtn.offsetHeight / 2))}px` }), () => { const d = screenBoxOf(dig); return { left: '8px', top: `${Math.round(Math.max(74, d ? d[3] + 8 : 74))}px` }; }, { left: '8px', bottom: '8px' }], true); }
    Object.assign(sendBtn.style, { left: 'auto', right: 'auto', top: 'auto', bottom: 'auto' }, sendSpot); }
  // the count of tagged plants never lies under "Send Digby": when the button stands at the bottom left, the count moves to its right
  { const vr = view.getBoundingClientRect(), sb = sendBtn && sendBtn.isConnected ? sendBtn.getBoundingClientRect() : null, cb = counter.getBoundingClientRect();
    const hit = sb && sb.width && cb.width && sb.bottom > cb.top - 4 && sb.top < cb.bottom + 4; const want = hit ? `${Math.round(sb.right - vr.left + 14)}px` : '16px'; if (counter.style.left !== want) counter.style.left = want; }
  if (send4Btn && camK >= 1) { if (!send4Spot) send4Spot = freeSpot(send4Btn, [{ right: '16px', bottom: '16px' }, { left: '16px', bottom: '16px' }, { right: '16px', bottom: '96px' }], false);
    Object.assign(send4Btn.style, { left: 'auto', right: 'auto', top: 'auto', bottom: 'auto' }, send4Spot); } }

// ---- the test ------------------------------------------------------------------------------------------------------------------------------------------------
let cur = null;   // the run under way: { tags, o (outcome), fast }
async function sendDigby(row) {
  if (row === 3) { if (mode !== 'tag' || busy || tags.size < 1) return; closeChooser(); hideBubble(); card.hide(); if (sendBtn) { sendBtn.remove(); sendBtn = null; }
    const me = ++flow; mode = 'run'; busy = true; live(false); farmStep('row3'); counter.style.display = 'none'; point(null); for (const pl of placeEls) pl.style.display = 'none'; fast = runs > 0; mood(null); heldBreath(); mark('run'); cur = { tags: new Map(tags), o: outcome(tags), fast }; resetField();
    sayNow([W.watch, ...(fast ? ['This time Digby goes twice as fast.'] : [])]); setTray([]); eye.el.style.display = ''; eyeCorner('top'); eye.clear();
    // the camera drops to the row view in two seconds while Digby moves to the start of the third row and Kit and Mina come to walk beside it
    for (const c of TAGGABLE) c.plate.visible = false;
    dig.position.set(XW - 0.9, GY(XW - 0.9, ROWZ[3]), ROWZ[3]); digTarget = null;
    const kFrom = kit.position.clone(), mFrom = mina.position.clone(); walkers = true;
    const drop = camTo(rowPose, 2);
    tw(2, (k) => { const kk = ease(k); kit.position.lerpVectors(kFrom, kidAt('kit'), kk); mina.position.lerpVectors(mFrom, kidAt('mina'), kk); });
    await new Promise((r) => setTimeout(r, 800 / SPEED)); if (me !== flow) return;
    await workRow(3, me); if (me !== flow) return;
    // after the third row: Digby goes round to the start of the fourth row, and the second button waits at the bottom right
    await digbyTo(XW - 0.9, ROWZ[4], 0.7 * K()); if (me !== flow) return;
    // (backlog plan 4.3) Digby works both test rows with one press: it goes straight on to the fourth row
    farmStep('row4'); await workRow(4, me); if (me !== flow) return; await showResult(me, true); return; }
  if (row === 4) { if (mode !== 'mid' || busy) return; const me = ++flow; busy = true; mode = 'run'; live(false); if (send4Btn) { send4Btn.remove(); send4Btn = null; }
    await workRow(4, me); if (me !== flow) return; await showResult(me, true); }
}
const K = () => (cur && cur.fast ? 0.5 : 1);
let walkers = false;
function kidAt(who) { const dx = dig.position.x, rz = dig.position.z; return who === 'kit' ? new THREE.Vector3(dx + 0.95, GY(dx + 0.95, rz - 0.55), rz - 0.55) : new THREE.Vector3(dx - 1.05, GY(dx - 1.05, rz + 0.52), rz + 0.52); }
async function digbyTo(x, z, sec) { const x0 = dig.position.x, z0 = dig.position.z; await tw(sec, (k) => { const e = ease(k); dig.position.set(x0 + (x - x0) * e, 0, z0 + (z - z0) * e); dig.position.y = GY(dig.position.x, dig.position.z); }); }
const react = { kit: null, mina: null };
function kidsReact(good) { const t = now() + 1.1 * K(); if (good) { react.kit = { pose: 'cheer', mood: 'open', until: t }; react.mina = { pose: 'cheer', mood: 'grin', until: t }; [523, 659, 784].forEach((f, i) => setTimeout(() => beep(f, 0.09), i * 110)); }
  else { react.kit = { pose: 'cheer', mood: 'o', until: t }; react.mina = { pose: 'cover', mood: 'wince', until: t }; [440, 330].forEach((f, i) => setTimeout(() => beep(f, 0.14, 'sine'), i * 170)); } }
async function workRow(row, me) {
  const list = cells.filter((c) => c.row === row && c.kind !== 'pumpkin').sort((a, b) => a.col - b.col); if (row === 3) list.push(pump);
  for (const c of list) { if (me !== flow) return;
    const d = cur.o.out.get(c.key), x = c.x - 0.32; await digbyTo(x, ROWZ[row], (c.kind === 'pumpkin' ? 0.4 : 0.2) * K()); if (me !== flow) return;
    dig.parts.scanner(true); eye.unsure(false); eye.show(c.thing, condOf(c), { now: true }); dig.lamp(d.sure ? 'sure' : 'unsure'); dig.face(d.sure ? 'happy' : 'wonder');
    await tw(0.13 * K(), () => {}); if (me !== flow) return;
    if (d.act === 'pull') { if (c.kind === 'pumpkin') { await pullPumpkin(c, d, me); } else { sound('splash', { gain: 0.35 }); if (c.thing.crop) { sound('bonk'); kidsReact(false); dig.face('oops'); } else kidsReact(true); await pullOut(c, 0.26 * K()); } }
    else if (d.act === 'ask') { eye.unsure(true); sound('hm'); c.flag = makeFlag(c); const f = c.flag; await tw(0.22 * K(), (k) => f.scale.setScalar(Math.max(0.01, ease(k)))); }
    else { sound('digby', { gain: 0.35 }); await tw(0.08 * K(), () => {}); }
    dig.parts.scanner(false); }
  dig.lamp('sure'); dig.face('happy'); }
// lifts a plant out, roots and all, and lays it on its side beside its hole.
// (RF-4) a weed fights: its stalk stretches to 115 per cent with a creak, and it comes free with a pop and a small burst of soil from the hole. A crop comes out with half of
// that movement, and with no creak and no soil. The first run gives the stretch 0.2 seconds of its own; the second run is as quick as it was, so there the stretch is part of sec
const bursts = makeBursts(THREE, s.scene), soilAt = (x, y, z, size) => { const at = new THREE.Vector3(x, y, z); mark('soil', { size }); bursts.burst('soil', at, { size, unit: unitFor(cam, at, view, { person: 1.2 }) }); };
function pullOut(c, sec) { c.pulled = true; const r = c.root, gy = c.gy, weed = !c.thing.crop, quick = !!(cur && cur.fast), tug = weed ? (quick ? sec * 0.35 : 0.2) : quick ? sec * 0.2 : 0.1, all = quick ? sec : sec + tug, most = weed ? 0.15 : 0.075; let free = false;
  if (weed) { mark('tug'); eSfx('creak', { gain: 0.8 }); }
  // the plant is laid down on its side towards the east, along its row, so that it never lies across the row beyond or over the corner label
  return tw(all, (q) => { const at = q * all; if (at < tug && q < 1) { r.scale.y = reduced() ? 1 : 1 + most * ease(at / tug); return; }
    if (!free) { free = true; c.hole.visible = true; c.roots.visible = true; if (weed) { eSfx('pop'); soilAt(c.x, gy + 0.06, c.z, 's'); } else if (c.kind !== 'pumpkin') sound('pop'); }
    const k = Math.min(1, (at - tug) / (all - tug)), up = Math.sin(Math.min(1, k * 1.6) * Math.PI / 2), lay = Math.max(0, (k - 0.45) / 0.55); r.scale.y = 1 + (r.scale.y - 1) * (k >= 1 ? 0 : 0.6); r.position.set(c.x + LAYX * ease(lay), gy + up * 0.42 * (1 - lay) + 0.05 * lay, c.z); r.rotation.set(0, 0, -1.45 * ease(lay)); }); }
const LAYX = 0.3;
const layDown = (c) => { c.root.position.set(c.x + LAYX, c.gy + 0.05, c.z); c.root.rotation.set(0, 0, -1.45); };
async function pullPumpkin(c, d, me) {
  sayNow([W.watch]); await pullOut(c, 0.45 * K()); sound('pop', { gain: 0.6 }); if (me !== flow) return;
  // Mina runs in with a gasp and holds her pumpkin in both hands
  react.mina = { pose: 'walk', mood: 'o', until: now() + 3 }; mina.face('o'); sound('hm', { gain: 0.6 });
  const from = mina.position.clone(), to = new THREE.Vector3(c.x - 0.25, GY(c.x - 0.25, c.z + 0.55), c.z + 0.55); walkers = false;
  await tw(0.5 * K(), (k) => { mina.position.lerpVectors(from, to, ease(k)); mina.pose('walk', Math.sin(k * 14)); mina.rotation.y = Math.atan2(c.x - mina.position.x, c.z - mina.position.z); }); if (me !== flow) return;
  mina.pose('hold'); minaHolds = c; react.mina = { pose: 'hold', mood: 'o', until: now() + 99 };
  sayNow([W.pumpkinPulled(pumpkinWhy(d))]); await tw(1.0 * K(), () => {}); if (me !== flow) return;
  minaHolds = null; layDown(c); react.mina = null; mina.face('smile'); walkers = true; sayNow([W.watch]); }
let minaHolds = null;

// ---- the result ----------------------------------------------------------------------------------------------------------------------------------------
let stakesEl = null, marksEl = null, triesEl = null;
function clearMarks() { for (const c of cells) { if (c.ring) { s.g.remove(c.ring); c.ring = null; } if (c.flag) { s.g.remove(c.flag); c.flag = null; } if (c.why) { c.why.mesh.parent.remove(c.why.mesh); s.picks.splice(s.picks.indexOf(c.why), 1); c.why = null; } if (c.whyPlate) { s.g.remove(c.whyPlate); c.whyPlate = null; } }
  if (stakesEl) stakesEl.remove(); if (marksEl) marksEl.remove(); stakesEl = marksEl = null; point(null); if (lookLine) lookLine.style.display = 'none'; if (firstRing) firstRing.style.display = 'none'; }
function resetField() { clearMarks(); for (const c of cells) { c.pulled = false; c.hole.visible = false; c.roots.visible = false; c.root.position.set(c.x, c.gy, c.z); c.root.rotation.set(0, 0, 0); c.root.scale.y = 1; } minaHolds = null; }
// shows a run's outcome on the field at once (for an earlier try, ?at=, and after the rise)
function lay(o) { for (const c of [...TEST, pump]) { const d = o.out.get(c.key); if (!d) continue; if (d.act === 'pull') { c.pulled = true; c.hole.visible = true; c.roots.visible = true; layDown(c); } else { c.pulled = false; c.hole.visible = false; c.roots.visible = false; c.root.position.set(c.x, c.gy, c.z); c.root.rotation.set(0, 0, 0); } if (d.act === 'ask' && !c.flag) c.flag = makeFlag(c); } }
function showTags(map) { for (const c of TAGGABLE) { if (c.tagObj) { s.g.remove(c.tagObj); c.tagObj = null; } const l = map.get(c.key); if (l) c.tagObj = makeTag(c, l); } }
async function showResult(me, fresh) {
  // Digby's eye stays in sight while the camera rises, because Florence's words still speak of it; it goes when her new sentence comes
  mode = 'result'; busy = true; farmStep('result');
  // the camera rises to the scanner view; Kit and Mina go back to the edge of the field
  const kFrom = kit.position.clone(), mFrom = mina.position.clone(); walkers = false; react.kit = react.mina = null; kit.pose('stand'); mina.pose('stand');
  const kTo = KIT_RES.clone(), mTo = MINA_RES.clone();
  dig.position.set(XW - 0.9, GY(XW - 0.9, ROWZ[3]), ROWZ[3]);
  // repair, 8 Dec (proud test, round 1): wait for Kit and Mina's walk as well as the camera before they are set at the edge of the field
  if (fresh) { const walk = tw(2, (k) => { kit.position.lerpVectors(kFrom, kTo, ease(k)); mina.position.lerpVectors(mFrom, mTo, ease(k)); kit.position.y = GY(kit.position.x, kit.position.z); mina.position.y = GY(mina.position.x, mina.position.z); });
    lay(cur.o); await Promise.all([camTo(mudPose, 2), walk]); if (me !== flow) return;
    eye.clear(); eye.el.style.display = 'none'; sayNow([firstWords(cur.o.res)]); await tw(2.4, () => {}); if (me !== flow) return;
    await camTo(scanPose, 1.6); if (me !== flow) return; }
  else { camFn = scanPose; camK = 1; kidsToEdge(); }
  kidsToEdge();
  const { res, out, book } = cur.o;
  if (fresh) { runs++; tries.push({ tags: new Map(cur.tags), o: cur.o }); shown = tries.length - 1; if (!firstRes) { firstRes = { right: res.right, cropsPulled: res.cropsPulled, weedsLeft: res.weedsLeft, asked: res.asked }; writeFirst('weeds', firstRes); } save(); }
  // the evidence: rings round what Digby got wrong (each can be clicked), the flags where it asked
  lay(cur.o);
  // (backlog plan 4.4) a teal dashed ring (rule F3) round each plant that Digby treated wrongly or asked about, and no red; each can be pressed
  looks.clear(); seenWrong.clear();
  for (const c of [...TEST, pump]) { const d = out.get(c.key); const wrong = d.act === 'pull' ? !!c.thing.crop : d.act === 'keep' ? !c.thing.crop : d.act === 'ask';
    if (wrong) { looks.add(c); c.whyPlate = new THREE.Mesh(plateGeo, PLATE); c.whyPlate.scale.set(1.05, 1, 1.12); c.whyPlate.position.set(c.x + 0.12, c.gy + 0.012, c.z); s.g.add(c.whyPlate);
      // a flat box, so that in the tilted view the box of a nearer plant never stands up over the one behind it
      c.why = hitBox(s, s.g, c.x + 0.12, c.gy - 0.05, c.z, 1.12, 0.22, 0.98, () => mode === 'result' && !busy, () => inspect(c)); } }
  live(true); busy = false;
  // then the counts on three stakes, then Florence's sentence from the same counts, and the two marks last
  const st = W.stakes(res); stakesEl = hudEl('stakesRow'); stakesEl.style.cssText = 'display:flex;gap:14px;align-items:flex-end;';
  st.forEach((t, i) => { const e = document.createElement('div'); e.className = 'stake'; e.dataset.n = [res.cropsPulled, res.weedsLeft, res.asked][i]; e.style.animationDelay = `${i * 0.25 / SPEED}s`; e.innerHTML = `<b>${t}</b><i></i>`; stakesEl.append(e); toys.label(e); });
  placeStakes(); sound('knock', { gain: 0.5 });
  // a fresh result comes in stake by stake; an earlier try shown again comes at once
  if (fresh) { await tw(0.9 * K(), () => {}); if (me !== flow) return; }
  eye.clear(); eye.el.style.display = 'none'; sayNow([resultWords(res)]); ringsNow();
  if (fresh) { await tw(0.9 * K(), () => {}); if (me !== flow) return; }
  marksEl = hudEl('marks'); [[W.marks[0], markOf(res.cropsPulled)], [W.marks[1], markOf(res.weedsLeft)]].forEach(([t, m], i) => { const e = document.createElement('div'); e.className = 'markrow'; e.style.animationDelay = `${i * 0.2 / SPEED}s`; e.innerHTML = `<span>${t}</span><i class="mark ${m}">${{ g: '✓', f: '–', p: '✕' }[m]}</i>`; marksEl.append(e); toys.label(e); });
  placeStakes(); if (res.cropsPulled === 0 && res.weedsLeft === 0) { chime(); if (fresh) bright(); } else beep(520, 0.1);
  sayNow([resultWords(res)]); resultTray(); discoverAfterRun(res, fresh); }
// Florence's words for a result (WORDS-BACKLOG items 21, 29, 30 and 31)
function firstWords(r) { return r.right === 18 ? W.B.all1 : W.B.open1(r.right); }
function resultWords(r) { if (shown === 0 || tries.length < 2) return firstWords(r); return r.right === 18 ? W.B.all2 : W.B.some2; }
// the plants that need a second look, their rings and the line that counts them; the first has the turning outline until a card has been opened
const looks = new Set(), seenWrong = new Set();
let lookLine = null, firstRing = null;
const pagePt = (c) => { const r = canvas.getBoundingClientRect(), [x, y] = projectTo(new THREE.Vector3(c.x + 0.12, c.gy + 0.1, c.z)); return [r.left + x, r.top + y]; };
function ringsNow() { const list = [...looks]; point(list.length ? list.map((c) => () => { const [x, y] = pagePt(c), L = LAY || layout(), rr = Math.max(26, L.at(c.x + 0.55, c.z)[0] - L.at(c.x - 0.55, c.z)[0]) / 2; return { x, y, r: rr }; }) : null);
  if (!lookLine) { lookLine = hudEl('lookline'); lookLine.dataset.told = 'picture'; }
  lookLine.textContent = W.B.second([...looks].filter((c) => !seenWrong.has(c.key)).length); lookLine.style.display = mode === 'result' ? '' : 'none';
  const first = list.find((c) => !seenWrong.has(c.key));
  if (!seenWrong.size && first && mode === 'result') { if (!firstRing) { firstRing = hudEl('firstring'); firstRing.dataset.pressOwn = ''; firstRing.dataset.press = 'next'; firstRing.setAttribute('role', 'button'); firstRing.addEventListener('click', (e) => { e.stopPropagation(); if (firstRing && firstRing.cell) inspect(firstRing.cell); }); }
    firstRing.cell = first; firstRing.style.display = ''; }
  else if (firstRing) firstRing.style.display = 'none'; }
function placeFirstRing() { if (!firstRing || firstRing.style.display === 'none' || !firstRing.cell) return; const c = firstRing.cell, L = LAY || layout(), [x, y] = projectTo(new THREE.Vector3(c.x + 0.12, c.gy + 0.1, c.z)), d = Math.max(52, L.at(c.x + 0.55, c.z)[0] - L.at(c.x - 0.55, c.z)[0]);
  Object.assign(firstRing.style, { left: `${Math.round(x - d / 2)}px`, top: `${Math.round(y - d / 2)}px`, width: `${Math.round(d)}px`, height: `${Math.round(d)}px` }); }
// the discoveries of a run (backlog plan 8): "test" when its result is on the screen, "improve" when a later run pulls up fewer crops than the first,
// or when the first run pulls up none
function discoverAfterRun(r, fresh) { if (!fresh) return; const t = tries[tries.length - 1];
  if (tries.length > 1) { const sh = [...t.tags.keys()].map((k) => byKey.get(k)).find((c) => c && c.zone === 'shade'); if (sh) found(DISCOVERIES, 'weeds.shade', { at: pagePt(sh) }); }
  const first = tries[0].o.res; if ((tries.length > 1 && r.cropsPulled < first.cropsPulled) || (tries.length === 1 && r.cropsPulled === 0)) { const m = byKey.get('3:4'); found(DISCOVERIES, 'weeds.mud', { at: pagePt(m) }); } }
function placeStakes() { const l = LAY || layout(); if (stakesEl) { stakesEl.style.left = `${Math.round(l.w * 0.2 + 70)}px`; stakesEl.style.bottom = '6px'; }
  if (marksEl) { marksEl.style.right = '12px'; marksEl.style.bottom = '8px'; }
  // (proud plan H1) the counts sit to the left of Kit along the bottom when they fit there, otherwise 12 pixels above the children's heads
  if (stakesEl) { const kx = kit.position.x - 0.45, [kl] = l.at(kx, kit.position.z), sw = stakesEl.getBoundingClientRect().width;
    if (kl - sw - 12 >= 8) stakesEl.style.left = `${Math.round(kl - sw - 12)}px`;
    else { const top = Math.min(...[kit, mina].map((p) => l.sx(p.position.x, p.position.y + p.height + 0.05, p.position.z)[1])); stakesEl.style.left = `${Math.round(l.at((kit.position.x + mina.position.x) / 2, kit.position.z)[0] - sw / 2)}px`; stakesEl.style.bottom = `${Math.round(l.h - top + 12)}px`; } }
  // keep the stakes clear of the marks: if they would meet, the stakes move left
  if (stakesEl && marksEl) { const a = stakesEl.getBoundingClientRect(), b = marksEl.getBoundingClientRect(); if (a.right > b.left - 10) stakesEl.style.left = `${Math.max(8, Math.round(parseFloat(stakesEl.style.left) - (a.right - b.left + 10)))}px`; } }
// The earlier tries sit in Florence's band, in a row above "Change the tags" and "Finish", so that they never cover a plant. The band holds
// the three most recent tries (and the one on show, if it is older).
function resultTray() { const ch = btn(W.change, 'sun', changeTags); ch.dataset.role = 'change'; const fi = btn(W.finish, 'sun', finish); fi.dataset.role = 'finish'; drawTries();
  // (backlog plan 4.5) from the second result on, one line compares the two runs beside the small pictures of the tries
  let cmp = null; if (tries.length > 1 && shown > 0) { cmp = document.createElement('div'); cmp.className = 'cmpline'; cmp.dataset.told = ''; cmp.textContent = W.B.compare(tries[0].o.res.right, tries[shown].o.res.right); }
  // (repair, 14 Dec 2026) the line stands in one row with the small pictures of the tries, and the two buttons in the row under them, so that the band
  // holds both rows without anything cut off or touching its edge
  let top = triesEl; if (cmp && triesEl) { top = document.createElement('div'); top.className = 'cmprow'; top.append(triesEl, cmp); } else if (cmp) top = cmp;
  setTray([...(top ? [top] : []), ch, fi]); resultNext(); }
// the next press of a result: the first ringed plant until a card has been opened, then "Change the tags"; "Finish" stays still while any plant
// needs a second look, and is the next press when none does
function resultNext() { const ch = document.querySelector('[data-role="change"]'), fi = document.querySelector('[data-role="finish"]'); if (!ch || !fi) return;
  const any = looks.size > 0; ch.classList.toggle('wh-nonext', !any || !seenWrong.size); fi.classList.toggle('wh-nonext', any); }
// the match card's sentence (WORDS-BACKLOG items 23 to 26; any other case keeps the sentence of the earlier build)
const TAGW = { Keep: W.B.keep, Pull: W.B.pull };
function cardWords(c, d, book) { const cl = d.closest, k = c.kind;
  if (d.act === 'ask') return W.B.cardAsk(NAME[k]);
  if (cl && c.kind === 'pumpkin' && d.act === 'pull') return W.B.cardPumpkin(ART[cl.kind], TAGW[cl.label]);
  if (cl && c.zone === 'mud' && c.thing.crop && d.act === 'pull') return W.B.cardMud(NAME[k], ART[cl.kind], TAGW[cl.label]);
  if (cl && c.zone === 'shade' && !c.thing.crop && d.act === 'keep') return W.B.cardShade(NAME[k], ART[cl.kind], TAGW[cl.label]);
  return whyWords(c, d, book); }
function drawTries() { if (triesEl) triesEl.remove(); triesEl = null; if (tries.length < 2) return; triesEl = document.createElement('div'); triesEl.className = 'tries';
  const keep = new Set([tries.length - 1, tries.length - 2, tries.length - 3, shown]); if (keep.size > 3) keep.delete(tries.length - 3);
  tries.forEach((t, i) => { if (!keep.has(i)) return; const b = btn('', `sun try${i === shown ? ' on' : ''}`, () => showTry(i)); b.dataset.role = `try${i}`; b.setAttribute('aria-pressed', String(i === shown)); const cv = document.createElement('canvas'); cv.width = 72; cv.height = 18; miniRows(cv.getContext('2d'), t.o); b.append(cv, document.createTextNode(W.tryName(i))); triesEl.append(b); }); }
// a small picture of the two test rows: a square for each plant, green where Digby was right, red where it was wrong, pale blue where it asked
function miniRows(x, o) { for (const row of [4, 3]) for (let c = 0; c < 9; c++) { const cell = byKey.get(`${row}:${c}`), d = o.out.get(cell.key); x.fillStyle = d.act === 'ask' ? '#a8d8ff' : d.right ? '#2f9a55' : '#d8343a'; x.fillRect(c * 8, (row === 4 ? 0 : 9), 7, 8); } }
function showTry(i) { if (mode !== 'result' || busy || i === shown) return; card.hide(); beep(600, 0.07); shown = i; const t = tries[i]; cur = { tags: new Map(t.tags), o: t.o, fast: true };
  tags.clear(); for (const [k, v] of t.tags) tags.set(k, v); showTags(tags); resetField(); const me = ++flow; showResult(me, false); save(); }
function inspect(c) { if (mode !== 'result' || busy) return; const d = cur.o.out.get(c.key); beep(700, 0.06); sound('click', { gain: 0.5 });
  const firstLook = !seenWrong.size; seenWrong.add(c.key); if (firstLook) found(DISCOVERIES, 'weeds.why', { at: pagePt(c) }); ringsNow(); resultNext();
  const cl = d.closest; card.show({ seen: c.thing, cond: condOf(c), closest: cl, closestCond: cl ? condOf({ zone: cl.zone }) : {}, words: cardWords(c, d, cur.o.book) }); card.el.dataset.for = c.key; farm_.card = card.el.querySelector('p').textContent; placeCard(c); }
// the match card stands above the stakes and the marks, on the other side of the picture from the plant that was clicked, so that it never
// covers the plant, the counts or the marks, and is never cut off by the bottom of the picture
function placeCard(c) { const el = card.el, l = LAY || layout(), vr = view.getBoundingClientRect(), px = projectTo(new THREE.Vector3(c.x, c.gy, c.z))[0];
  let top = vr.bottom; for (const e of [stakesEl, marksEl]) if (e) top = Math.min(top, e.getBoundingClientRect().top);
  Object.assign(el.style, { transform: 'none', top: 'auto', bottom: `${Math.round(vr.bottom - top + 10)}px` });
  if (px > l.w / 2) Object.assign(el.style, { left: '16px', right: 'auto' }); else Object.assign(el.style, { left: 'auto', right: '16px' }); }

// ---- trying again and finishing ----------------------------------------------------------------------------------------------------------------------------
async function changeTags() { if (mode !== 'result' || busy) return; card.hide(); const me = ++flow; busy = true; mode = 'replant'; live(false); beep(520, 0.08); setTray([]); if (triesEl) { triesEl.remove(); triesEl = null; }
  clearMarks(); farmStep('replant'); sayNow([W.putBack]);
  // Kit and Mina put every pulled plant back into its hole, in two seconds
  const pulled = [...TEST, pump].filter((c) => c.pulled); kit.pose('reach'); mina.pose('reach'); kit.face('grin'); mina.face('grin');
  await tw(2, (k) => { for (const c of pulled) { const e = ease(k); c.root.position.set(c.x + LAYX * (1 - e), c.gy + 0.05 * (1 - e) + Math.sin(e * Math.PI) * 0.25, c.z); c.root.rotation.set(0, 0, -1.45 * (1 - e)); } }); if (me !== flow) return;
  resetField(); kidsToEdge(false); showTags(tags); for (const c of TAGGABLE) c.plate.visible = true; eyeCorner('band'); eye.clear();
  // (backlog plan 4.5) stage two: the plants in the mud and the shade of the tagging rows take a press now; the plants that needed a second look
  // keep their teal rings in the test rows, so that the child can see where the mistakes lay
  stageN = 2; stageLook(); mode = 'tag'; busy = false; tagTray(); if (tags.size >= 1) showSend(); sayNow([W.B.stage2(12 - tags.size)]);
  const keepRings = [...looks]; point(keepRings.length ? keepRings.map((c) => () => { const [x, y] = pagePt(c), L = LAY || layout(), rr = Math.max(26, L.at(c.x + 0.55, c.z)[0] - L.at(c.x - 0.55, c.z)[0]) / 2; return { x, y, r: rr }; }) : null);
  live(true); farmStep('tag'); }
// (backlog plan 4.6) the record keeps the first run's tags and the plants it treated wrongly, for the questions at the supper
function firstOf() { const t = tries[0]; if (!t) return {}; const firstTags = [...t.tags].map(([k, label]) => { const [row, col] = k.split(':').map(Number); return { row, col, label }; });
  const firstWrong = [...TEST, pump].map((c) => ({ c, d: t.o.out.get(c.key) })).filter(({ c, d }) => d && (d.act === 'pull' ? !!c.thing.crop : d.act === 'keep' ? !c.thing.crop : false)).map(({ c, d }) => ({ row: c.row, col: c.col, did: d.act }));
  return { firstTags, firstWrong }; }
function save() { const t = tries[shown]; if (!t) return; const r = t.o.res; put('weeds', { ...firstOf(), tags: [...t.tags].map(([k, label]) => { const [row, col] = k.split(':').map(Number); return { row, col, label }; }), pumpkin: r.pumpkin, first: firstRes, last: { right: r.right, cropsPulled: r.cropsPulled, weedsLeft: r.weedsLeft, asked: r.asked }, tries: tries.length }); }
let endCounted = false;
// the game is told that the level has ended before the giant weed stands there, so that a child who leaves for the map during it loses nothing
function tellEnd() { if (!endCounted) { endCounted = true; try { if (FRAMED) window.parent.postMessage({ robotFarm: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ } } }
// ---- (RF-5) the last weed is the child's own ---------------------------------------------------------------------------------------------------------------
// After "Finish", one weed three times the usual size stands at the east edge of the field, and it is the next press. Dragging it upwards stretches it until it comes out; a plain
// click does the same; after 8 seconds without a press Digby rolls up and pulls it. It is no plant of the field: it is not counted, and the record was written before it stood there
const GIANT_AT = [-24.55, 20.75], giantG = group(s.g, GIANT_AT[0], GY(...GIANT_AT), GIANT_AT[1]); giantG.visible = false; let giant = null;
function giantBuild() { const k = SCALE * 3, root = group(giantG, 0, 0, 0); plant(root, 'thistle', { at: [0, 0.02, 0], scale: k, seed: 4 }); const roots = ball(root, 0, -0.06, 0, 0.26, mat('#5a3a22', { tex: 'earth', rough: 1, bump: 2 }), { sy: 0.7 }); roots.visible = false;
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.42, 26), mat('#24170c', { rough: 1 })); hole.rotation.x = -Math.PI / 2; hole.position.y = 0.045; hole.visible = false; giantG.add(hole); return { root, roots, hole, tall: 0.37 * k }; }
function giantPose() { const gy = GY(...GIANT_AT); return { eye: [-23.0, gy + 1.5, 26.3], at: [-24.75, gy + 0.95, 20.4], fov: 42 }; }
// the weed's place on the page, in pixels: its foot and its top as it stands
const giantXY = (up) => { const r = canvas.getBoundingClientRect(), [x, y] = projectTo(new THREE.Vector3(GIANT_AT[0], giantG.position.y + up, GIANT_AT[1])); return [r.left + x, r.top + y]; };
async function giantWeed(me) { const G = giant || (giant = giantBuild()); giantG.visible = true; kit.pose('stand'); kit.rotation.y = 0.45;
  const kx = kit.position.x; tw(1, (q) => { kit.position.x = kx - 0.55 * ease(q); });   // a step to the side, so that the weed's leaves do not hide Kit
  await camTo(giantPose, 1.4); if (me !== flow) return; kit.pose('point'); kit.face('open'); kit.lookAt3(GIANT_AT[0], giantG.position.y + 1, GIANT_AT[1]); showBubble('kit', W.giant, 'right');   /* on the far side from the weed, so that it covers neither the weed nor the turning outline */ sound('hm', { gain: 0.5 });
  // the turning outline lies round the weed, and a press anywhere inside it takes hold of the weed
  const ring = hudEl('firstring giant'); ring.dataset.pressOwn = ''; ring.dataset.press = 'next'; ring.setAttribute('role', 'button'); ring.setAttribute('aria-label', W.giant); giant.ring = ring; let k = 0, creaked = false, last = performance.now(), digs = false;
  const place = () => { const r = canvas.getBoundingClientRect(), a = giantXY(0), b = giantXY(G.tall * (1 + 0.3 * k)), w = (a[1] - giantXY(G.tall)[1]) * 0.78; Object.assign(ring.style, { left: `${Math.round(a[0] - r.left - w / 2)}px`, top: `${Math.round(b[1] - r.top - 10)}px`, width: `${Math.round(w)}px`, height: `${Math.round(a[1] - b[1] + 24)}px` }); }; place();
  const draw = (q, sh = [0, 0]) => { const calm = reduced(); G.root.scale.y = 1 + (calm ? 0.1 : 0.3) * q; G.root.scale.x = G.root.scale.z = 1 - 0.1 * q; G.root.position.x = sh[0] * 0.006; G.root.rotation.z = sh[1] * 0.01; place(); };
  await new Promise((done) => { const P = pull({ view, hit: (e) => { const b = ring.getBoundingClientRect(); return e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom; }, from: () => giantXY(0.5), to: () => { const q = giantXY(0.5); return [q[0], q[1] - 150]; }, autoSec: 0.5, sound: false,
      onHint: (h) => draw(h * 3), onProgress: (q, { held, shake }) => { k = q; if (held) last = performance.now(); if (q > 0.12 && !creaked) { creaked = true; eSfx('creak'); } draw(q, shake); if (held) kit.face('o'); }, onDone: () => { clearInterval(watch); done(); } }); giant.pull = P;
    const watch = setInterval(async () => { if (me !== flow) { clearInterval(watch); P.stop(); done(); return; } if (digs || performance.now() - last < 8000 / SPEED) return; digs = true; mark('digby-pulls');
      const x0 = dig.position.x, z0 = dig.position.z, x1 = GIANT_AT[0] - 0.85, z1 = GIANT_AT[1] - 0.15; sound('digby'); await tw(0.9, (q) => { const e = ease(q), x = x0 + (x1 - x0) * e, z = z0 + (z1 - z0) * e; dig.position.set(x, GY(x, z), z); }); dig.parts.scanner(true); P.auto(); }, 100);
    ring.addEventListener('pointerdown', () => { last = performance.now(); }); });
  ring.remove(); giant.ring = null; if (me !== flow) return; hideBubble(); mark('giant-out'); eSfx('pop'); G.hole.visible = G.roots.visible = true; soilAt(GIANT_AT[0], giantG.position.y + 0.12, GIANT_AT[1] + 0.3, 'm'); dig.parts.scanner(false);
  // it comes free and falls on its side; Kit sits down backwards with the surprise of it, and gets up again
  const z0 = kit.position.z, x0 = kit.position.x, y0 = kit.position.y; kit.face('o'); const falls = (async () => { await tw(0.25, (q) => { kit.position.set(x0 - 0.22 * ease(q), y0, z0); if (q > 0.5) kit.pose('sit'); }); sound('knock', { gain: 0.5 }); kit.face('grin'); await tw(0.9, () => {}); kit.pose('cheer'); await tw(0.5, (q) => kit.position.set(x0 - 0.22 + (kx - x0 + 0.22) * ease(q), y0, z0)); })();
  await tw(0.7, (q) => { const up = Math.sin(Math.min(1, q * 2) * Math.PI / 2), lay = Math.max(0, (q - 0.4) / 0.6); G.root.scale.set(1, 1 + 0.2 * (1 - Math.min(1, q * 4)), 1); G.root.position.set(0.5 * ease(lay), up * 0.5 * (1 - lay) + 0.25 * lay, 0); G.root.rotation.z = -1.4 * ease(lay); }); await falls;
  await tw(0.3, () => {}); kit.look && kit.look(null); mark('giant-over'); }
async function finish() { if (mode !== 'result' || busy) return; C.moveOn++; card.hide(); const me = ++flow; busy = true; mode = 'end'; farmStep('end'); save(); setTray([]); if (triesEl) { triesEl.remove(); triesEl = null; } clearMarks(); live(false);
  const t = tries[shown], r = t.o.res;
  // the row view at the east end: Digby rolls out of the field with its cart of weeds, Kit pats its lid, Mina kneels by her pumpkin
  for (const c of [...TEST, pump]) if (c.pulled && !c.thing.crop) c.root.visible = false; // the weeds are in the cart
  for (const c of [...TEST, pump]) if (c.pulled && (c.thing.crop)) { c.root.position.set(c.x, c.gy, c.z); c.root.rotation.set(0, 0, 0); c.hole.visible = false; c.roots.visible = false; }
  sticks.visible = r.pumpkin === 'kept'; eye.el.style.display = 'none';
  // Digby and its cart on the path between the rows, Kit beside it on the far side, Mina kneeling by her pumpkin, Bis beyond her
  dig.position.set(ENDX0, GY(ENDX0, ENDZ), ENDZ); dig.rotation.y = Math.PI / 2; cart.visible = true; walkers = false;
  kit.position.set(-25.75, GY(-25.75, ENDZ + 0.7), ENDZ + 0.7); kit.rotation.y = 1.15; kit.pose('reach'); kit.face('grin');
  mina.position.set(PUMPX + 0.6, GY(PUMPX + 0.6, ROWZ[3] + 0.05) - 0.3, ROWZ[3] + 0.05); mina.rotation.y = -0.75; mina.pose('reach'); mina.face(r.pumpkin === 'kept' ? 'grin' : 'smile');
  bis.position.set(-22.4, GY(-22.4, 18.35), 18.35); bis.rotation.y = -0.5;
  tellEnd(); if (AT !== 'end') { await giantWeed(me); if (me !== flow) return; }
  kit.pose('reach'); kit.face('grin');
  await camTo(endPose, 1.6); if (me !== flow) return; giantG.visible = false;
  const good = r.cropsPulled === 0 && r.weedsLeft === 0, mudTag = t.o.book.some((x) => x.plant.zone === 'mud'), shadeTag = t.o.book.some((x) => x.plant.zone === 'shade');
  sayNow([good ? (mudTag && shadeTag ? W.endGood : W.endClear) : W.endSome]);
  const tray = []; if (FRAMED && NEXT) { const n = btn(NEXT, 'sun', () => { C.moveOn++; try { window.parent.postMessage({ robotFarm: 'next', part: PART }, '*'); } catch (e) { /* fine */ } }); n.dataset.role = 'next'; tray.push(n); }
  else { const pa = btn(W.playAgain, 'sun', () => { C.moveOn++; location.reload(); }); pa.dataset.role = 'again'; tray.push(pa); }
  setTray(tray); jingle(); live(true); busy = false;
  // Digby rolls on out of the field, Kit pats its lid on the way
  dig.wave(); sound('digby'); await tw(3.2, (k) => { const x = ENDX0 + 0.6 * ease(k); dig.position.set(x, GY(x, ENDZ), ENDZ); }); }

// ---- the frame -------------------------------------------------------------------------------------------------------------------------------------------------
let lastHover = null, placeEl = null;
// (backlog plan 4.3) the names of the three places, over the ground between the tagging rows and the test rows, in white words with a dark edge
const placeEls = ['shade', 'mud', 'sun'].map((z, i) => { const e = hudEl('placename'); e.dataset.told = 'picture'; e.textContent = W.B.places[z]; e.dataset.col = String(1 + 3 * i); return e; });
function placeNames() { const on = mode === 'tag' && !busy; for (const e of placeEls) { e.style.display = on ? '' : 'none'; if (!on) continue; const x = COLX(+e.dataset.col), z = (ROWZ[2] + ROWZ[3]) / 2, [px, py] = projectTo(new THREE.Vector3(x, GY(x, z), z)); e.style.left = `${Math.round(px)}px`; e.style.top = `${Math.round(py)}px`; } }
s.tick = (t, dt) => { farm.tick(t, dt); if (SHADE.m) SHADE.m.position.x = SHADE.x0 + 0.15 * Math.sin(t * Math.PI * 2 / 6); if (s.sky) s.sky.tick(t, cam.position); dig.tick(t, dt); bursts.tick(dt); kit.tick(t, dt); mina.tick(t, dt); bis.tick(t, dt); toys.tick(t);
  for (const c of cells) if (c.twist) { if (c.pulled || minaHolds === c) { c.twist = 0; continue; } c.twist *= 0.94; c.root.rotation.y = Math.sin(t * 13) * 0.32 * c.twist; if (c.twist < 0.01) { c.twist = 0; c.root.rotation.y = 0; } }
  // at the near edge, Kit and Mina look up at us, so that their faces show from the tilted view
  if ((mode === 'tag' || mode === 'result') && !busy) for (const p of [kit, mina]) p.lookAt3(cam.position.x, cam.position.y, cam.position.z);
  // the cart follows Digby
  if (cart.visible) { cart.position.set(dig.position.x - 0.95, GY(dig.position.x - 0.95, dig.position.z), dig.position.z); }
  // Digby in its margin moves to the row of the plant just tagged and looks along it
  if (mode === 'tag' && digTarget) { const z = dig.position.z + (digTarget.z - dig.position.z) * Math.min(1, dt * 4); dig.position.set(XW - 0.9, GY(XW - 0.9, z), z); dig.userData.busy = true; dig.lookAt3(...digTarget.look); }
  else dig.userData.busy = mode === 'run';
  // Kit and Mina walk beside Digby during the run, and react to what it does
  if (walkers && mode === 'run') { for (const [p, who] of [[kit, 'kit'], [mina, 'mina']]) { const to = kidAt(who), moving = p.position.distanceTo(to) > 0.02; p.position.lerp(to, Math.min(1, dt * 5)); p.rotation.y = who === 'kit' ? -0.9 : 2.0;
      const r = react[who]; if (r && now() < r.until) { p.pose(r.pose); p.face(r.mood); } else { react[who] = null; p.pose('walk', moving ? Math.sin(t * 9 + (who === 'kit' ? 0 : 1.5)) : 0); p.face(who === 'kit' ? 'grin' : 'smile'); }
      p.lookAt3(dig.position.x, dig.position.y + 0.5, dig.position.z); } }
  if (minaHolds) { mina.updateMatrixWorld(true); const a = mina.joints.armL.hand.getWorldPosition(new THREE.Vector3()), b = mina.joints.armR.hand.getWorldPosition(new THREE.Vector3()); minaHolds.root.position.copy(a.add(b).multiplyScalar(0.5)); minaHolds.root.position.y += 0.02; minaHolds.root.rotation.set(0, 0, 0); }
  // the hovered plant: Kit says what it is (Mina, for her pumpkin), the plant sways and its plate lifts a little
  const h = stage.hover, c = h ? cells.find((x) => x.hit === h) : null;
  if (c !== lastHover) { if (lastHover && lastHover.plate) lastHover.plate.position.y = lastHover.gy + 0.012; lastHover = c;
    // (backlog plan 4.3) Digby's window shows the plant under the pointer
    if (c && mode === 'tag' && !busy) { eye.unsure(false); eye.show(c.thing, condOf(c), { now: true }); }
    if (c && mode === 'tag' && !chosen) { c.plate.position.y = c.gy + 0.04; wobble(c); sound('rustle', { gain: 0.3 }); if (c.kind === 'pumpkin') minaLine(); else { showBubble('kit', kitSays(c)); kit.face('open'); setTimeout(() => kit.face('grin'), 900); } } }
  // (proud plan H2) while the pointer rests on a plant, a short label 10 pixels above its ring names its place; with no words yet, nothing shows
  { const words = c && mode === 'tag' && c.zone ? W.place[c.zone] : '';
    if (!words) { if (placeEl) placeEl.style.display = 'none'; }
    else { if (!placeEl) { placeEl = document.createElement('div'); placeEl.style.cssText = 'position:absolute;pointer-events:none;z-index:6;max-width:170px;text-align:center;color:#fff;font:800 16px/1.15 var(--ui-display);text-shadow:0 2px 0 rgba(20,28,48,.85),0 0 3px rgba(20,28,48,.7);transform:translate(-50%,-100%);'; view.append(placeEl); }
      placeEl.textContent = words; placeEl.style.display = ''; const [px, py] = projectTo(new THREE.Vector3(c.x, c.gy, c.z - 0.47)); placeEl.style.left = `${Math.round(px)}px`; placeEl.style.top = `${Math.round(py - 10)}px`; } }
  // the first time the pointer comes near the empty column, Mina asks for her pumpkin
  if (mode === 'tag' && !minaSaid && ptr && LAY && ptr.x > LAY.at(-24.6, ROWZ[3])[0] && ptr.y < LAY.at(-24.6, ROWZ[1] + 0.5)[1]) minaLine();
  if (chooser) placeChooser(); placeSend(); placeNames();
  if (sendBtn) sendBtn.classList.toggle('wh-nonext', stageN === 1 && sunTagged() < 4);
  placeFirstRing(); if (lookLine) lookLine.style.display = mode === 'result' && !busy ? '' : 'none';
};
let ptr = null;
let swayed = null;
canvas.addEventListener('pointermove', (e) => { const r = canvas.getBoundingClientRect(); ptr = { x: e.clientX - r.left, y: e.clientY - r.top };
  // a plant of the test rows sways when the pointer comes over it, with a soft rustle (it is alive, not a target)
  if (mode === 'tag' || mode === 'result') { let best = null, bd = 42; for (const c of TEST) { const v = projectTo(new THREE.Vector3(c.x, c.gy + 0.15, c.z)), d = Math.hypot(v[0] - ptr.x, v[1] - ptr.y); if (d < bd) { bd = d; best = c; } }
    if (best && best !== swayed) { wobble(best); sound('rustle', { gain: 0.2 }); } swayed = best; }
  // Kit and Mina look up and wave when the pointer comes near their heads
  if (mode === 'tag' || mode === 'result') for (const p of [kit, mina]) { const v = projectTo(p.headTop()); if (Math.hypot(v[0] - ptr.x, v[1] - ptr.y) < 110 && !p.userData.waved) { p.userData.waved = true; p.lookAt3(cam.position.x, cam.position.y, cam.position.z); p.wave(); sound('hm', { gain: 0.3 }); setTimeout(() => { p.userData.waved = false; p.look(null); }, 2200); } } });
// a click that misses everything in the tagging step gets a kind word from Florence
canvas.addEventListener('click', () => { if (mode === 'tag' && !busy && !stage.hover && !chooser) { sayNow([W.miss]); } if (mode === 'tag' && !stage.hover && chooser) closeChooser(); if (mode === 'result' && !stage.hover) card.hide(); });
addEventListener('resize', () => { layout(); placeStakes(); });

// everything the child sees answers the mouse
const toys = alive(s, { farm, things: [dig, kit, mina, bis, barrow, cart, pump.sign, ...cells.map((c) => c.plant)], holding: () => false });
toys.label(counter); toys.label($('flo'));

// ---- window.farm, for the play scripts -----------------------------------------------------------------------------------------------------------------
let stepName = 'tag';
function farmStep(n) { stepName = n; farm_.step = n; }
const rectOf = (el) => { const r = el.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2), Math.round(r.width), Math.round(r.height)]; };
const farm_ = window.farm = {
  step: 'tag', counts: C, decisions: decisionLog, card: '',
  record: () => { try { return localStorage.getItem('robotfarm.v1') || ''; } catch (e) { return ''; } },
  say: () => $('say').innerText.replace(/\s+/g, ' ').trim(),
  shown: () => { const t = tries[shown]; return t ? { ...t.o.res, tags: t.tags.size } : null; },
  stakes: () => [...document.querySelectorAll('.stake')].map((e) => +e.dataset.n),
  marks: () => [...document.querySelectorAll('.markrow .mark')].map((e) => e.className.split(' ').pop()),
  tags: () => [...tags].map(([k, l]) => `${k}=${l}`),
  // the screen positions of every target, for mouse.mjs only (the script still presses with the real mouse)
  targets: () => { const r = canvas.getBoundingClientRect(), out = {}; const at = (x, y, z) => { v3.set(x, y, z).project(cam); return [Math.round(r.left + (v3.x + 1) / 2 * r.width), Math.round(r.top + (1 - v3.y) / 2 * r.height)]; };
    for (const c of cells) { if (c.hit && c.hit.can()) out[`plant:${c.key}`] = at(c.x, c.gy + 0.05, c.z); if (c.why && c.why.can()) out[`why:${c.key}`] = at(c.x + 0.12, c.gy + 0.05, c.z); }
    for (const b of document.querySelectorAll('button[data-role]')) if (b.offsetParent || b.getClientRects().length) out[b.dataset.role] = rectOf(b);
    if (giant && giant.ring) { out.giant = rectOf(giant.ring); }
    for (const p of [['kit', kit], ['mina', mina]]) out[`head:${p[0]}`] = at(...p[1].headTop().toArray());
    // things that are only alive (they answer the pointer but are not targets): Digby, Bis, the barrow, the pumpkin's sign, the test rows' plants
    const ctr = (o) => { const bx = new THREE.Box3().setFromObject(o), c = bx.getCenter(new THREE.Vector3()); return at(c.x, c.y, c.z); };
    for (const [k, o] of [['digby', dig], ['bis', bis], ['barrow', barrow], ['sign', pump.sign]]) if (o && o.visible !== false) out[`alive:${k}`] = ctr(o);
    for (const c of cells) if (c.row >= 3 && c.kind !== 'pumpkin') out[`alive:plant:${c.key}`] = at(c.x, c.gy + 0.15, c.z);
    for (const e of document.querySelectorAll('.stake, .markrow, .count, .flo')) out[`label:${e.className}:${[...e.parentNode.children].indexOf(e)}`] = rectOf(e);
    return out; },
  // the sizes the brief asks for, measured on the picture: Digby's width, Kit's and Mina's heights
  measure: () => { const r = canvas.getBoundingClientRect(), px = (o, axis) => { const b = new THREE.Box3().setFromObject(o), xs = [], ys = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { v3.set(x, y, z).project(cam); xs.push((v3.x + 1) / 2 * r.width); ys.push((1 - v3.y) / 2 * r.height); } return axis === 'w' ? Math.round(Math.max(...xs) - Math.min(...xs)) : Math.round(Math.max(...ys) - Math.min(...ys)); };
    // the narrowest plate on the picture: the second row's, the farther of the two tagging rows
    const pw = (row) => { const a = projectTo(new THREE.Vector3(COLX(4) - 0.47, GY(COLX(4), ROWZ[row]), ROWZ[row])), b = projectTo(new THREE.Vector3(COLX(4) + 0.47, GY(COLX(4), ROWZ[row]), ROWZ[row])); return Math.round(b[0] - a[0]); };
    const cellPx = { near: pw(1), far: pw(2) }; return { digbyWide: px(dig, 'w'), kitTall: px(kit, 'h'), minaTall: px(mina, 'h'), cell: cellPx }; },
  busy: () => busy, mode: () => mode,
};

// ---- start ----------------------------------------------------------------------------------------------------------------------------------------------------
setScene(s); start(); glass(DISCOVERIES, { slip: 'top' }); layout(); kidsToEdge(); eyeCorner('band'); dig.position.set(XW - 0.9, GY(XW - 0.9, ROWZ[3]), ROWZ[3]); tagTray(); ambience(10);
requestAnimationFrame(() => requestAnimationFrame(() => $('fade').classList.add('gone')));
const SUNNY = [['1:6', 'Keep'], ['1:7', 'Keep'], ['1:8', 'Keep'], ['2:6', 'Pull'], ['2:7', 'Pull'], ['2:8', 'Pull']];
function readyTags(list) { tags.clear(); for (const [k, v] of list) tags.set(k, v); showTags(tags); }
if (AT === 'row3') { readyTags(SUNNY); sendDigby(3); }
else if (AT === 'row4' || AT === 'result') { readyTags(SUNNY); cur = { tags: new Map(tags), o: outcome(tags), fast: false }; mode = 'run'; for (const c of TAGGABLE) c.plate.visible = false;
  if (AT === 'result') { const me = ++flow; showResult(me, true); }
  else { lay({ out: new Map([...cur.o.out].filter(([k]) => k.startsWith('3:'))) }); dig.position.set(XW - 0.9, GY(XW - 0.9, ROWZ[4]), ROWZ[4]); eyeCorner('top'); camFn = rowPose; camK = 1; walkers = true; kit.position.copy(kidAt('kit')); mina.position.copy(kidAt('mina')); mode = 'mid';
    sayNow([W.watch]); setTray([]); send4Btn = btn(W.send4, 'sun sendBtn send4', () => sendDigby(4)); send4Btn.dataset.role = 'send4'; send4Spot = null; hud.append(send4Btn); farmStep('row4'); live(true); } }
else if (AT === 'end' || AT === 'giant') { const rd = get('weeds'); readyTags(rd.tags.map((t) => [`${t.row}:${t.col}`, t.label])); cur = { tags: new Map(tags), o: outcome(tags), fast: false }; for (const c of TAGGABLE) c.plate.visible = false; tries.push({ tags: new Map(tags), o: cur.o }); shown = 0; firstRes = rd.first; mode = 'result'; finish(); }
else { stageLook(); tagTray(); farmStep('tag');
  (async () => { if (!QS.has('notold')) await introPages(); sayNow([W.B.lamp, W.B.start1]); live(true); })(); }
// (backlog plan 4.2) the instruction run of three pages before the field: what Digby does (Digby leaves one plant and pulls up another, in a loop),
// what a tag is (the two tags as pictures), and what Digby's eye is (point() rings the window)
async function introPages() { const demo = { on: false };
  const carrot = byKey.get('3:6'), thistle = byKey.get('4:6'), home = () => dig.position.set(XW - 0.9, GY(XW - 0.9, ROWZ[3]), ROWZ[3]);
  const tidy = () => { for (const c of [carrot, thistle]) { c.pulled = false; c.hole.visible = false; c.roots.visible = false; c.root.position.set(c.x, c.gy, c.z); c.root.rotation.set(0, 0, 0); } home(); dig.lamp('sure'); dig.parts.scanner(false); dig.userData.busy = false; };
  const loop = async () => { if (demo.on) return; demo.on = true; dig.userData.busy = true;
    while (demo.on) { await digbyTo(carrot.x - 0.32, ROWZ[3], 1.0); if (!demo.on) break; dig.parts.scanner(true); dig.lookAt3(carrot.x, carrot.gy + 0.2, carrot.z); sound('digby', { gain: 0.4 }); await tw(0.9, () => {}); if (!demo.on) break; dig.parts.scanner(false);
      await digbyTo(thistle.x - 0.32, ROWZ[4], 0.7); if (!demo.on) break; dig.parts.scanner(true); await tw(0.4, () => {}); if (!demo.on) break; await pullOut(thistle, 0.5); dig.parts.scanner(false); if (!demo.on) break;
      await tw(1.4, () => {}); if (!demo.on) break; await digbyTo(XW - 0.9, ROWZ[3], 1.0); if (!demo.on) break; tidy(); dig.userData.busy = true; await tw(0.6, () => {}); }
    tidy(); };
  const stop = () => { demo.on = false; tidy(); };
  const pics = document.createElement('div'); pics.className = 'tagpics'; pics.dataset.told = ''; pics.innerHTML = `<figure>${tagSvg('Keep')}<figcaption>${W.B.keep}</figcaption></figure><figure>${tagSvg('Pull')}<figcaption>${W.B.pull}</figcaption></figure>`;
  busy = true; const res = await pages([
    { say: [W.B.p1], show: () => { loop(); }, hide: stop },
    { say: [W.B.p2], show: () => { $('tray').prepend(pics); }, hide: () => { pics.remove(); } },
    { say: [W.B.p3], show: () => { eye.show(byKey.get('2:7').thing, condOf(byKey.get('2:7')), { now: true }); point(eye.el); }, hide: () => { point(null); eye.clear(); } },
  ], { say: sayNow, tray: setTray, button: btn, last: W.B.p3last, seen: 'robotfarm.weeds.told', words: INSTRUCT_WORDS });
  stop(); point(null); busy = false; tagTray(); return res; }
