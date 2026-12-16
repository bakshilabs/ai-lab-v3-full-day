// The people and the animals of the farm (DIRECTION.md section 4). Every person has a face that can be read from close by, with eyes that
// blink, brows, a nose and a mouth that changes, and arms and legs on joints, so that a level can make them lean in, point, laugh, wince and
// cheer. Every animal has a few moves of its own. They are built of blocks, larger and finer than in the other games, because the cameras
// of Robot Farm stand close.
//
//   person(parent, who, { at: [x, y, z], turn, pose })   who is 'nell', 'joe', 'kit', 'mina' or 'rosa' (or an object of looks)
//     gives a group with: joints (head, neck, torso, hips, armL/R { sh, el, hand }, legL/R { hip, knee }), face(mood), pose(name, k),
//     lookAt(x, y, z) (the head turns towards a point, within its limits), look(null) (back to straight ahead), wave(seconds), tip(seconds),
//     tick(t, dt) (breathing, blinking and the moves under way), height, hold(object, hand) (puts a thing in a hand)
//     moods: 'smile', 'grin', 'open' (laughing or calling), 'o' (surprise), 'flat', 'wince'
//     poses: 'stand', 'wave', 'point', 'cheer', 'hips' (hands on hips), 'lean' (leaning on a wall, mug in hand), 'basket', 'hold' (both hands
//            forward), 'sit', 'walk' (with k the step from -1 to 1), 'cover' (hands over the eyes), 'reach'
//   dog(parent, o), hen(parent, o), goat(parent, o), cat(parent, o), duck(parent, o), bees(parent, o), swallow(parent, o), geese(parent, o)
//     each gives a group with tick(t, dt) and its own moves: dog.wag(), dog.bark(), dog.sit(true|false), hen.peck(), hen.flap(), goat.bleat(),
//     goat.chew(), cat.wake(), duck.dive()
//   PEOPLE: the looks of the five people of the story
import { THREE, mat, box, cyl, ball, group, hash, canvasTex } from './mats.js';

const SK = ['#f2c7a0', '#d39a6c', '#9a643f', '#6e432a', '#f6d8bd'];
export const PEOPLE = {
  // Nell the farmer: green overalls, a straw-coloured hat, rolled sleeves, auburn hair in a tail
  nell: { h: 1.74, skin: SK[0], hair: '#9a4a26', hairStyle: 'tail', shirt: '#e9e0cf', sleeves: 'rolled', over: '#3f7d4f', legs: '#3f7d4f', boots: '#5a3a24', hat: 'straw', brow: '#7a3a1e', cheeks: '#e9927a', freckles: true },
  // Grandad Joe: a flat cap, a brown waistcoat, reading glasses on a cord, a white moustache
  joe: { h: 1.7, skin: SK[4], hair: '#d9d6cf', hairStyle: 'short', shirt: '#dfe6ea', sleeves: 'long', vest: '#7a4f2c', legs: '#4a4d58', boots: '#3d2b20', hat: 'cap', capColour: '#6e675c', brow: '#e9e6df', glasses: true, tache: '#ecebe6', cheeks: '#e7a08e', stoop: 0.08 },
  // Kit, aged 10: a striped top, shorts and trainers, dark curly hair
  kit: { h: 1.4, child: true, skin: SK[2], hair: '#231610', hairStyle: 'curls', shirt: '#2f8f9a', stripe: '#e8f1ef', sleeves: 'short', legs: '#3c4a6e', shorts: true, boots: '#e9ecef', sole: '#c0473a', brow: '#1a100a', cheeks: '#b5694f' },
  // Mina, aged 7: a rust-red pinafore over a lilac top, two plaits
  mina: { h: 1.18, child: true, skin: SK[1], hair: '#3a2416', hairStyle: 'plaits', shirt: '#b9a2dd', sleeves: 'short', dress: '#c4553b', legs: '#6b4f8f', boots: '#8a3d2c', brow: '#2a1a10', cheeks: '#e08670' },
  // Rosa the truck driver: a navy work jacket with orange bands, a bun
  rosa: { h: 1.69, skin: SK[3], hair: '#1b120c', hairStyle: 'bun', shirt: '#26355a', sleeves: 'long', band: '#e8782f', legs: '#2c2f3a', boots: '#2a2220', brow: '#140c08', cheeks: '#a85a40' },
};

const D = (h) => mat(h, { rough: 0.78 }), SKINM = (h) => mat(h, { rough: 0.62, env: 0.5 }), INK = mat('#22180f', { rough: 0.5 }), WHITE = mat('#fbf8f2', { rough: 0.35 });
const PUP = mat('#1e140e', { rough: 0.2, env: 1.4 });

export function person(parent, who = 'nell', o = {}) {
  const L = typeof who === 'string' ? PEOPLE[who] : who, k = L.h / (L.child ? 1.67 : 1.76), kid = !!L.child;
  const root = group(parent, ...(o.at || [0, 0, 0]), o.turn || 0); root.name = typeof who === 'string' ? who : 'person'; root.userData.kind = 'person'; root.userData.who = root.name;
  const body = group(root); body.scale.setScalar(k);
  // proportions in the body's own units (an adult of 1.75); children have larger heads and shorter legs
  const hipY = kid ? 0.74 : 0.86, thigh = kid ? 0.36 : 0.42, shin = hipY - thigh - 0.08, torsoH = kid ? 0.46 : 0.5, headH = kid ? 0.38 : 0.31, headW = kid ? 0.34 : 0.28;
  const J = {};
  const hips = J.hips = group(body, 0, hipY, 0);
  const legsM = D(L.legs), bootM = D(L.boots);
  for (const s of [-1, 1]) { const hp = group(hips, s * 0.1, 0, 0), kn = group(hp, 0, -thigh, 0);
    box(hp, 0, -thigh, 0, 0.15, thigh, 0.17, L.shorts ? legsM : legsM);
    if (L.shorts) { box(kn, 0, -shin, 0, 0.12, shin + 0.02, 0.13, SKINM(L.skin)); } else box(kn, 0, -shin, 0, 0.14, shin + 0.02, 0.16, legsM);
    box(kn, 0, -shin - 0.08, 0.04, 0.16, 0.1, 0.27, bootM); if (L.sole) box(kn, 0, -shin - 0.085, 0.04, 0.165, 0.03, 0.275, D(L.sole));
    J[s < 0 ? 'legL' : 'legR'] = { hip: hp, knee: kn }; }
  const torso = J.torso = group(hips, 0, 0.02, 0); if (L.stoop) torso.rotation.x = L.stoop;
  const shirtM = D(L.shirt);
  box(torso, 0, -0.06, 0, 0.36, 0.12, 0.22, L.dress ? D(L.dress) : L.over ? D(L.over) : legsM);   // the waist
  box(torso, 0, 0.04, 0, 0.38, torsoH, 0.23, shirtM);
  if (L.stripe) for (let i = 0; i < 4; i++) box(torso, 0, 0.1 + i * 0.09, 0, 0.385, 0.035, 0.235, D(L.stripe), { cast: false });
  if (L.over) { box(torso, 0, 0.02, 0.005, 0.385, 0.22, 0.235, D(L.over)); box(torso, 0, 0.22, 0.11, 0.24, 0.2, 0.02, D(L.over)); for (const s of [-1, 1]) box(torso, s * 0.11, 0.24, 0, 0.05, 0.304, 0.248, D(L.over), { cast: false });
    box(torso, 0, 0.27, 0.122, 0.12, 0.07, 0.01, D('#2f6a40'), { cast: false }); for (const s of [-1, 1]) box(torso, s * 0.11, 0.4, 0.122, 0.04, 0.04, 0.012, mat('#c9c2b3', { rough: 0.3, metal: 0.6 }), { cast: false }); }
  if (L.vest) { box(torso, 0, 0.0, 0.005, 0.39, torsoH - 0.06, 0.235, D(L.vest)); box(torso, 0, 0.34, 0.118, 0.08, 0.12, 0.01, shirtM, { cast: false }); for (let i = 0; i < 3; i++) box(torso, 0.025, 0.08 + i * 0.09, 0.121, 0.025, 0.025, 0.01, mat('#d8c9a8', { rough: 0.3, metal: 0.5 }), { cast: false });
    box(torso, -0.11, 0.2, 0.12, 0.08, 0.012, 0.01, mat('#8c7a5a', { rough: 0.3, metal: 0.6 }), { cast: false }); }
  if (L.dress) { box(torso, 0, -0.16, 0, 0.42, 0.26, 0.27, D(L.dress)); box(torso, 0, 0.1, 0.006, 0.34, 0.2, 0.235, D(L.dress)); for (const s of [-1, 1]) box(torso, s * 0.11, 0.24, 0.006, 0.05, 0.24, 0.235, D(L.dress), { cast: false }); box(torso, 0, 0.0, 0.122, 0.12, 0.104, 0.01, D('#e9d9c4'), { cast: false }); }
  if (L.band) { box(torso, 0, 0.02, 0, 0.39, 0.05, 0.235, D(L.band), { cast: false }); box(torso, 0, 0.36, 0.1, 0.24, 0.07, 0.05, shirtM); }
  // the arms: shoulder, elbow and hand on joints
  const armY = torsoH + 0.0;
  for (const s of [-1, 1]) { const sh = group(torso, s * (0.19 + 0.06), armY, 0), el = group(sh, 0, -0.27, 0), hand = group(el, 0, -0.25, 0);
    const sleeveM = L.sleeves === 'long' ? shirtM : shirtM; box(sh, 0, -0.29, 0, 0.12, 0.31, 0.13, sleeveM);
    if (L.band) box(sh, 0, -0.27, 0, 0.125, 0.04, 0.135, D(L.band), { cast: false });
    if (L.sleeves === 'long') box(el, 0, -0.25, 0, 0.11, 0.27, 0.12, sleeveM); else { if (L.sleeves === 'rolled') box(el, 0, -0.06, 0, 0.125, 0.07, 0.135, shirtM); box(el, 0, -0.25, 0, 0.1, 0.27, 0.11, SKINM(L.skin)); }
    box(hand, 0, -0.1, 0.005, 0.1, 0.11, 0.08, SKINM(L.skin)); box(hand, s * -0.045, -0.06, 0.035, 0.03, 0.06, 0.04, SKINM(L.skin), { cast: false });
    J[s < 0 ? 'armL' : 'armR'] = { sh, el, hand }; }
  // the head
  const neck = J.neck = group(torso, 0, torsoH + 0.04, 0); box(neck, 0, -0.04, 0, 0.11, 0.08, 0.11, SKINM(L.skin));
  const head = J.head = group(neck, 0, 0.03, 0.01); const skinM = SKINM(L.skin), hW = headW, hD = headW * 0.96, F = hD / 2;
  box(head, 0, 0, 0, hW, headH, hD, skinM);
  for (const s of [-1, 1]) box(head, s * (hW / 2 + 0.012), headH * 0.42, -0.01, 0.026, headH * 0.22, 0.06, skinM, { cast: false });   // ears
  // eyes: whites, pupils with a glint, and lids that close for a blink
  const eyeY = headH * 0.52, eyeX = hW * 0.21, ew = kid ? 0.064 : 0.054, eh = kid ? 0.07 : 0.058; const eyes = [], lids = [];
  for (const s of [-1, 1]) { const e = group(head, s * eyeX, eyeY, F); box(e, 0, -eh / 2, 0.002, ew, eh, 0.01, WHITE, { cast: false }); const pu = group(e, 0, 0, 0.008); box(pu, 0, -eh * 0.36, 0, ew * 0.58, eh * 0.72, 0.01, PUP, { cast: false }); box(pu, ew * 0.12, eh * 0.06, 0.006, ew * 0.18, ew * 0.18, 0.004, mat('#ffffff', { flat: true }), { cast: false });
    const lid = box(e, 0, -eh / 2 - 0.002, 0.014, ew + 0.012, eh + 0.012, 0.01, skinM, { cast: false }); lid.scale.y = 0.01; lid.position.y = eh / 2; eyes.push(pu); lids.push(lid); }
  const brows = []; for (const s of [-1, 1]) { const b = group(head, s * eyeX, eyeY + eh * 0.95, F + 0.008); box(b, 0, -0.008, 0, ew * 1.35, L.tache ? 0.03 : 0.018, 0.012, D(L.brow), { cast: false }); brows.push(b); }
  box(head, 0, headH * 0.3, F + 0.012, 0.045, 0.06, 0.03, mat(new THREE.Color(L.skin).multiplyScalar(0.93).getStyle(), { rough: 0.6 }), { cast: false });   // nose
  for (const s of [-1, 1]) box(head, s * hW * 0.3, headH * 0.28, F + 0.002, 0.045, 0.03, 0.008, mat(L.cheeks || '#e89a86', { rough: 0.7 }), { cast: false });   // cheeks
  if (L.freckles) for (let i = 0; i < 6; i++) box(head, (i % 3 - 1) * 0.018 + (i < 3 ? -0.05 : 0.05), headH * 0.36 + (i % 2) * 0.012, F + 0.004, 0.008, 0.008, 0.004, mat('#b56a44', { rough: 0.7 }), { cast: false });
  // the mouth: one shape for each mood
  const mouthY = headH * 0.16, MOUTH = mat('#7a2c2a', { rough: 0.5 }), TEETH = mat('#fbf6ee', { rough: 0.4 }), mouths = {};
  const mg = (name) => { const g = group(head, 0, mouthY, F + 0.004); g.visible = false; mouths[name] = g; return g; };
  { const g = mg('smile'); box(g, 0, 0, 0, 0.07, 0.016, 0.01, MOUTH, { cast: false }); for (const s of [-1, 1]) box(g, s * 0.04, 0.008, 0, 0.018, 0.016, 0.01, MOUTH, { cast: false }); }
  { const g = mg('grin'); box(g, 0, -0.012, 0, 0.09, 0.035, 0.01, MOUTH, { cast: false }); box(g, 0, -0.001, 0.004, 0.08, 0.012, 0.01, TEETH, { cast: false }); for (const s of [-1, 1]) box(g, s * 0.048, 0.006, 0, 0.016, 0.02, 0.01, MOUTH, { cast: false }); }
  { const g = mg('open'); box(g, 0, -0.03, 0, 0.07, 0.055, 0.01, MOUTH, { cast: false }); box(g, 0, 0.012, 0.004, 0.06, 0.012, 0.01, TEETH, { cast: false }); box(g, 0, -0.03, 0.004, 0.04, 0.016, 0.01, mat('#c4565a', { rough: 0.5 }), { cast: false }); }
  { const g = mg('o'); box(g, 0, -0.022, 0, 0.034, 0.042, 0.01, MOUTH, { cast: false }); }
  { const g = mg('flat'); box(g, 0, 0, 0, 0.06, 0.014, 0.01, MOUTH, { cast: false }); }
  { const g = mg('wince'); box(g, 0, -0.008, 0, 0.08, 0.02, 0.01, MOUTH, { cast: false }); box(g, 0, -0.006, 0.004, 0.07, 0.008, 0.01, TEETH, { cast: false }); for (const s of [-1, 1]) box(g, s * 0.045, -0.016, 0, 0.016, 0.016, 0.01, MOUTH, { cast: false }); }
  if (L.tache) { box(head, 0, mouthY + 0.024, F + 0.012, 0.11, 0.03, 0.022, D(L.tache), { cast: false }); for (const s of [-1, 1]) box(head, s * 0.05, mouthY + 0.008, F + 0.012, 0.03, 0.03, 0.02, D(L.tache), { cast: false }); }
  // hair
  const hairM = D(L.hair), top = headH;
  if (L.hairStyle === 'short') { box(head, 0, top - 0.04, -0.01, hW + 0.02, 0.07, hD + 0.02, hairM); for (const s of [-1, 1]) box(head, s * (hW / 2 + 0.006), top * 0.45, -0.03, 0.02, top * 0.4, hD * 0.7, hairM, { cast: false }); box(head, 0, top * 0.3, -hD / 2 - 0.008, hW + 0.01, top * 0.6, 0.03, hairM, { cast: false }); }
  if (L.hairStyle === 'tail') { box(head, 0, top - 0.06, -0.008, hW + 0.03, 0.1, hD + 0.03, hairM); box(head, 0, top * 0.15, -hD / 2 - 0.012, hW + 0.02, top * 0.8, 0.04, hairM); for (const s of [-1, 1]) box(head, s * (hW / 2 + 0.01), top * 0.38, -0.02, 0.025, top * 0.55, hD * 0.75, hairM, { cast: false });
    const tl = group(head, 0, top * 0.62, -hD / 2 - 0.02); tl.rotation.x = 0.35; box(tl, 0, -0.3, -0.03, 0.08, 0.3, 0.07, hairM); box(tl, 0, -0.02, -0.01, 0.05, 0.04, 0.05, D('#3f7d4f'), { cast: false }); J.tail = tl;
    box(head, 0.05, top - 0.03, F - 0.01, 0.16, 0.05, 0.04, hairM, { cast: false }); }
  if (L.hairStyle === 'curls') { for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, rr = 0.15; box(head, Math.cos(a) * rr * 0.9, top - 0.02 + (i % 3) * 0.015, Math.sin(a) * rr * 0.85 - 0.015, 0.11, 0.09, 0.11, hairM); } box(head, 0, top - 0.01, -0.01, hW + 0.03, 0.09, hD + 0.028, hairM); box(head, 0, top * 0.3, -hD / 2 - 0.015, hW + 0.02, top * 0.7, 0.05, hairM); for (const s of [-1, 1]) box(head, s * (hW / 2 + 0.012), top * 0.55, -0.02, 0.035, top * 0.4, hD * 0.75, hairM, { cast: false }); }
  if (L.hairStyle === 'plaits') { box(head, 0, top - 0.05, -0.01, hW + 0.03, 0.1, hD + 0.03, hairM); box(head, 0, top * 0.25, -hD / 2 - 0.012, hW + 0.02, top * 0.75, 0.04, hairM); for (const s of [-1, 1]) { box(head, s * (hW / 2 + 0.01), top * 0.45, -0.02, 0.028, top * 0.5, hD * 0.8, hairM, { cast: false });
      const p = group(head, s * (hW / 2 + 0.02), top * 0.25, -0.02); p.rotation.z = s * 0.12; for (let i = 0; i < 4; i++) box(p, 0, -i * 0.07 - 0.06, 0, 0.06 - i * 0.004, 0.065, 0.06, hairM); box(p, 0, -0.34, 0, 0.05, 0.03, 0.05, D('#7a4fbf'), { cast: false }); }
    box(head, -0.04, top - 0.02, F - 0.005, 0.2, 0.06, 0.04, hairM, { cast: false }); }
  if (L.hairStyle === 'bun') { box(head, 0, top - 0.05, -0.01, hW + 0.03, 0.1, hD + 0.03, hairM); box(head, 0, top * 0.2, -hD / 2 - 0.012, hW + 0.02, top * 0.8, 0.04, hairM); for (const s of [-1, 1]) box(head, s * (hW / 2 + 0.01), top * 0.45, -0.02, 0.025, top * 0.5, hD * 0.8, hairM, { cast: false }); box(head, 0, top + 0.02, -0.08, 0.13, 0.1, 0.12, hairM); }
  if (L.hat === 'straw') { const STRAW = mat('#c9a865', { rough: 0.9, tex: 'straw', bump: 0.6 }); const h = group(head, 0, top - 0.02, 0); box(h, 0, 0, 0, 0.62, 0.025, 0.6, STRAW); box(h, 0, 0.02, 0, hW + 0.04, 0.11, hD + 0.04, STRAW); box(h, 0, 0.03, 0, hW + 0.05, 0.035, hD + 0.05, D('#8a4b2b'), { cast: false }); J.hat = h; }
  if (L.hat === 'cap') { const CAP = mat(L.capColour, { rough: 0.95, tex: 'straw', bump: 0.25 }); const h = group(head, 0, top - 0.035, 0); box(h, 0, 0, -0.01, hW + 0.05, 0.075, hD + 0.05, CAP); box(h, 0, 0.0, F + 0.04, hW + 0.02, 0.022, 0.1, CAP); box(h, 0, 0.055, -0.01, hW + 0.02, 0.02, hD + 0.02, CAP, { cast: false }); J.hat = h; }
  if (L.glasses) { const FR = mat('#3a2a22', { rough: 0.3, metal: 0.4 }), GL = mat('#dfeef5', { rough: 0.05, op: 0.22, env: 1.6 }); const g = group(head, 0, eyeY, F + 0.026);
    for (const s of [-1, 1]) { const x0 = s * eyeX; box(g, x0, -0.045, 0, 0.085, 0.01, 0.01, FR, { cast: false }); box(g, x0, 0.035, 0, 0.085, 0.01, 0.01, FR, { cast: false }); box(g, x0 - 0.042, -0.045, 0, 0.01, 0.09, 0.01, FR, { cast: false }); box(g, x0 + 0.042, -0.045, 0, 0.01, 0.09, 0.01, FR, { cast: false }); box(g, x0, -0.04, -0.004, 0.078, 0.078, 0.004, GL, { cast: false }); }
    box(g, 0, 0.0, 0, 0.04, 0.01, 0.01, FR, { cast: false }); for (const s of [-1, 1]) box(g, s * (hW / 2 + 0.005), 0.0, -hD / 2, 0.008, 0.008, hD, FR, { cast: false }); J.glasses = g;
    const cord = group(head, 0, eyeY - 0.03, 0); for (const s of [-1, 1]) box(cord, s * (hW / 2 + 0.006), -0.22, 0.0, 0.006, 0.22, 0.006, FR, { cast: false }); }

  // ---- moves -------------------------------------------------------------------------------------------------------------------------
  let mood = 'smile'; const face = (m) => { mood = m || 'smile'; for (const [n, g] of Object.entries(mouths)) g.visible = n === mood; const up = mood === 'o' || mood === 'open' ? 0.025 : mood === 'wince' ? -0.012 : 0; brows.forEach((b, i) => { b.position.y = eyeY + eh * 0.95 + up; b.rotation.z = mood === 'wince' ? (i ? 0.25 : -0.25) : 0; }); return root; };
  face(o.mood || 'smile');
  const A = (arm, x, z, el, y = 0) => { arm.sh.rotation.set(x, y, z); arm.el.rotation.set(el, 0, 0); };
  function pose(name = 'stand', s = 0) {
    for (const leg of [J.legL, J.legR]) { leg.hip.rotation.set(0, 0, 0); leg.knee.rotation.set(0, 0, 0); } hips.position.y = hipY; hips.rotation.set(0, 0, 0); torso.rotation.set(L.stoop || 0, 0, 0);
    A(J.armL, 0.05, 0.08, -0.12); A(J.armR, 0.05, -0.08, -0.12);
    if (name === 'wave') { A(J.armR, 0, -2.6, -0.5); }
    if (name === 'point') { A(J.armR, -1.45, -0.15, -0.05); }
    if (name === 'cheer') { A(J.armL, 0, 2.55, -0.25); A(J.armR, 0, -2.55, -0.25); }
    if (name === 'hips') { A(J.armL, 0.1, 0.7, -1.6, -0.4); A(J.armR, 0.1, -0.7, -1.6, 0.4); }
    if (name === 'lean') { torso.rotation.z = 0.06; hips.rotation.z = -0.05; A(J.armL, -0.1, 0.25, -0.3); A(J.armR, -0.35, -0.2, -1.7); J.legL.hip.rotation.set(0.15, 0, -0.08); J.legR.hip.rotation.set(-0.05, 0, 0.12); J.legL.knee.rotation.x = 0.05; }
    if (name === 'basket') { A(J.armL, -0.3, 0.32, -1.2, 0.3); A(J.armR, 0.05, -0.1, -0.2); }
    if (name === 'hold') { A(J.armL, -0.85, 0.12, -0.55); A(J.armR, -0.85, -0.12, -0.55); }
    if (name === 'reach') { A(J.armR, -1.2, -0.2, -0.3); A(J.armL, -0.3, 0.15, -0.6); torso.rotation.x = (L.stoop || 0) + 0.2; }
    if (name === 'cover') { A(J.armL, -2.2, 0.35, -1.9); A(J.armR, -2.2, -0.35, -1.9); }
    if (name === 'walk') { const a = s * 0.45; J.legL.hip.rotation.x = a; J.legR.hip.rotation.x = -a; J.legL.knee.rotation.x = Math.max(0, -a) * 1.2; J.legR.knee.rotation.x = Math.max(0, a) * 1.2; A(J.armL, -a * 0.8, 0.08, -0.25); A(J.armR, a * 0.8, -0.08, -0.25); }
    if (name === 'sit') { hips.position.y = hipY - (thigh + 0.0) * 0.98 + 0.06; for (const leg of [J.legL, J.legR]) { leg.hip.rotation.x = -Math.PI / 2; leg.knee.rotation.x = Math.PI / 2; } A(J.armL, -0.55, 0.12, -0.9); A(J.armR, -0.55, -0.12, -0.9); }
    root.userData.pose = name; return root; }
  pose(o.pose || 'stand');
  // where the head looks, the moves in progress, breathing and blinking
  const look = { yaw: 0, pitch: 0, ty: 0, tp: 0, on: false }, wp = new THREE.Vector3(), hp = new THREE.Vector3();
  root.lookAt3 = (x, y, z) => { head.updateMatrixWorld(); head.getWorldPosition(hp); wp.set(x, y, z); const loc = root.worldToLocal(wp.clone()), hl = root.worldToLocal(hp.clone()); const d = loc.sub(hl);
    look.ty = Math.max(-1.0, Math.min(1.0, Math.atan2(d.x, d.z))); look.tp = Math.max(-0.45, Math.min(0.4, -Math.atan2(d.y, Math.hypot(d.x, d.z)))); look.on = true; return root; };
  root.look = (v) => { if (!v) { look.on = false; look.ty = 0; look.tp = 0; } return root; };
  root.eyes = (dx, dy) => { eyes.forEach((p) => { p.position.x = Math.max(-1, Math.min(1, dx)) * ew * 0.22; p.position.y = Math.max(-1, Math.min(1, dy)) * eh * 0.16; }); return root; };
  const moves = []; const add = (sec, fn) => new Promise((res) => moves.push({ t0: null, sec, fn, res }));
  root.wave = (sec = 1.4) => { const sh = J.armR.sh, el = J.armR.el, r0 = sh.rotation.clone(), e0 = el.rotation.x; return add(sec, (k) => { const on = Math.sin(Math.min(1, k * 3, (1 - k) * 3) * Math.PI / 2); sh.rotation.z = r0.z + (-2.6 - r0.z) * on; sh.rotation.x = r0.x * (1 - on); el.rotation.x = e0 + (-0.5 - e0) * on; el.rotation.z = on * Math.sin(k * Math.PI * 8) * 0.35; if (k >= 1) { sh.rotation.copy(r0); el.rotation.set(e0, 0, 0); } }); };
  root.tip = (sec = 1.2) => { const h = J.hat; if (!h) return root.wave(sec); const y0 = h.position.y; return add(sec, (k) => { const on = Math.sin(k * Math.PI); h.position.y = y0 + on * 0.08; h.rotation.x = -on * 0.4; }); };
  root.nod = (sec = 0.7) => add(sec, (k) => { look.extra = Math.sin(k * Math.PI * 2) * 0.18; if (k >= 1) look.extra = 0; });
  root.hop = (sec = 0.5) => add(sec, (k) => { body.position.y = Math.sin(k * Math.PI) * 0.12; });
  let blinkAt = 1 + hash(L.h * 7) * 3, tLast = 0;
  root.tick = (t, dt = 0.016) => { tLast = t;
    // breathing
    torso.scale.y = 1 + Math.sin(t * 1.6 + L.h * 5) * 0.006; neck.position.y = torsoH + 0.04 + Math.sin(t * 1.6 + L.h * 5) * 0.002;
    // blinking
    const bl = t > blinkAt ? Math.min(1, (t - blinkAt) / 0.07) : 0, open = bl > 0 ? (bl < 1 ? bl : Math.max(0, 1 - (t - blinkAt - 0.07) / 0.08)) : 0; lids.forEach((l) => { l.scale.y = Math.max(0.01, open); l.position.y = eh / 2 - open * eh / 2; }); if (t > blinkAt + 0.2) blinkAt = t + 2 + hash(t) * 3.5;
    // the head eases towards where it looks
    const ty = look.on ? look.ty : Math.sin(t * 0.3 + L.h * 9) * 0.05, tp = look.on ? look.tp : 0; look.yaw += (ty - look.yaw) * Math.min(1, dt * 6); look.pitch += (tp - look.pitch) * Math.min(1, dt * 6);
    head.rotation.set(look.pitch + (look.extra || 0), look.yaw * 0.75, 0); neck.rotation.y = look.yaw * 0.25; root.eyes(look.on ? look.yaw * 1.2 : 0, look.on ? -look.pitch * 2 : 0);
    for (const m of [...moves]) { if (m.t0 === null) m.t0 = t; const k = Math.min(1, (t - m.t0) / m.sec); m.fn(k); if (k >= 1) { moves.splice(moves.indexOf(m), 1); m.res(); } } };
  root.hold = (obj, side = 'R', at = [0, -0.12, 0.06]) => { const h = (side === 'L' ? J.armL : J.armR).hand; h.add(obj); obj.position.set(...at); obj.scale.divideScalar(k); return obj; };
  Object.assign(root, { joints: J, face, pose, height: L.h, looks: L, mood: () => mood, headTop: () => { head.updateMatrixWorld(); return head.localToWorld(new THREE.Vector3(0, headH + 0.05, 0)); } });
  return root;
}

// ---- things people carry ---------------------------------------------------------------------------------------------------------------
export function basket(parent, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0])); const W = mat('#a8743e', { tex: 'straw', bump: 0.8, rough: 0.9 }); box(g, 0, 0, 0, 0.42, 0.18, 0.28, W); box(g, 0, 0.16, 0, 0.44, 0.03, 0.3, mat('#8a5a2c', { rough: 0.9 }));
  const hd = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.014, 6, 20, Math.PI), mat('#8a5a2c', { rough: 0.9 })); hd.position.y = 0.18; g.add(hd); return g; }
export function mug(parent, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0])); cyl(g, 0, 0, 0, 0.045, 0.1, mat('#e9e3d6', { rough: 0.3 })); const h = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.008, 6, 12), mat('#e9e3d6', { rough: 0.3 })); h.position.set(0.05, 0.05, 0); g.add(h); cyl(g, 0, 0.098, 0, 0.04, 0.004, mat('#5a3a22', { rough: 0.2 }), { cast: false }); return g; }

// ---- the animals ------------------------------------------------------------------------------------------------------------------------
function mover(g) { const moves = []; g.add2 = (sec, fn) => new Promise((res) => moves.push({ t0: null, sec, fn, res })); g.runMoves = (t) => { for (const m of [...moves]) { if (m.t0 === null) m.t0 = t; const k = Math.min(1, (t - m.t0) / m.sec); m.fn(k); if (k >= 1) { moves.splice(moves.indexOf(m), 1); m.res(); } } }; return g; }
const eye = (p, x, y, z, r = 0.025) => { box(p, x, y, z, r, r, 0.01, PUP, { cast: false }); box(p, x + r * 0.2, y + r * 0.55, z + 0.004, r * 0.3, r * 0.3, 0.004, mat('#ffffff', { flat: true }), { cast: false }); };
// Biscuit the sheepdog: black and white, one ear up and one flopped
// backlog 1.3 (12 Dec 2026): faces that shared a depth with their neighbour and flickered were moved 4 mm out: the blaze, the chest's sides, the
// paw soles and the tail's tip here, Nell's overall straps, the front of Kit's curls and Mina's collar in person(); the sitting tail's wag is limited
export function dog(parent, o = {}) { const g = mover(group(parent, ...(o.at || [0, 0, 0]), o.turn || 0)); g.name = 'Biscuit'; g.userData.kind = 'dog'; const B = mat('#1d1a1c', { rough: 0.85 }), W = mat('#f2efe8', { rough: 0.85 }), PINK = mat('#d9707a', { rough: 0.6 });
  const body = group(g, 0, 0, 0); const sitG = group(body, 0, 0, 0);
  box(sitG, 0, 0.32, -0.05, 0.3, 0.28, 0.62, B); box(sitG, 0, 0.3, 0.12, 0.248, 0.22, 0.2, W); box(sitG, 0, 0.6, 0.14, 0.04, 0, 0.0, W);
  const legs = []; for (const [x, z] of [[-0.1, 0.16], [0.1, 0.16], [-0.1, -0.26], [0.1, -0.26]]) { const L = group(sitG, x, 0.36, z); box(L, 0, -0.36, 0, 0.09, 0.36, 0.1, z > 0 ? W : B); box(L, 0, -0.364, 0.02, 0.1, 0.06, 0.13, W); legs.push(L); }
  const head = group(sitG, 0, 0.56, 0.22); box(head, 0, -0.06, 0, 0.24, 0.22, 0.22, B); box(head, 0, -0.08, 0.13, 0.12, 0.11, 0.14, W); box(head, 0, -0.03, 0.084, 0.05, 0.18, 0.06, W, { cast: false });   /* backlog 1.3: the blaze stands 4 mm proud of the head's front, which it shared */ box(head, 0, -0.0, 0.2, 0.05, 0.04, 0.03, mat('#111', { rough: 0.3 }), { cast: false });
  const jaw = group(head, 0, -0.09, 0.1); box(jaw, 0, -0.03, 0.02, 0.1, 0.03, 0.12, W); const tongue = box(jaw, 0, -0.04, 0.06, 0.05, 0.02, 0.07, PINK, { cast: false }); tongue.visible = false;
  eye(head, -0.06, 0.04, 0.112, 0.035); eye(head, 0.06, 0.04, 0.112, 0.035);
  const earL = group(head, -0.08, 0.15, 0); box(earL, 0, 0, 0, 0.06, 0.1, 0.04, B); const earR = group(head, 0.08, 0.14, 0); earR.rotation.z = -1.0; box(earR, 0, 0, 0, 0.06, 0.1, 0.04, B);
  const tail = group(sitG, 0, 0.4, -0.36); box(tail, 0, -0.02, -0.15, 0.07, 0.07, 0.3, B); box(tail, 0, -0.024, -0.33, 0.078, 0.078, 0.07, W);
  let sitting = !!o.sit; g.sit = (on = true) => { sitting = on; sitG.rotation.x = on ? -0.55 : 0; sitG.position.y = on ? 0.02 : 0; sitG.position.z = on ? -0.05 : 0; legs[0].rotation.x = on ? 0.55 : 0; legs[1].rotation.x = on ? 0.55 : 0; legs[2].rotation.x = on ? -1.0 : 0; legs[3].rotation.x = on ? -1.0 : 0; head.rotation.x = on ? 0.55 : 0; tail.rotation.x = on ? 0.6 : 0.4; return g; }; g.sit(sitting);
  g.lie = () => { sitG.position.y = -0.2; legs.forEach((L, i) => { L.rotation.x = i < 2 ? -1.35 : 1.35; }); tongue.visible = true; jaw.rotation.x = 0.25; return g; };
  let wagK = 0.4; g.wag = (sec = 1.2) => g.add2(sec, (k) => { wagK = 0.4 + Math.sin(k * Math.PI) * 1.6; });
  g.bark = () => g.add2(0.35, (k) => { jaw.rotation.x = Math.sin(k * Math.PI) * 0.5; head.rotation.x = (sitting ? 0.55 : 0) - Math.sin(k * Math.PI) * 0.15; });
  g.pant = (on = true) => { tongue.visible = on; jaw.rotation.x = on ? 0.2 : 0; };
  g.head = head; g.tick = (t) => { tail.rotation.y = Math.sin(t * 9) * wagK * 0.5; head.rotation.z = Math.sin(t * 0.7) * 0.05; g.runMoves(t); }; return g; }
// a hen: Pepper is speckled, the others are brown or white
export function hen(parent, o = {}) { const g = mover(group(parent, ...(o.at || [0, 0, 0]), o.turn || 0)); g.userData.kind = 'hen'; g.name = o.name || 'hen'; const col = o.colour || '#9a5a2e';
  const B = o.speckled ? mat('#3b3530', { rough: 0.9, tex: 'gravel', bump: 0.4 }) : mat(col, { rough: 0.9, tex: 'leaves', bump: 0.3 }), RED = mat('#c8312a', { rough: 0.6 }), BEAK = mat('#d38a36', { rough: 0.5 }), LEG = mat('#c47a3a', { rough: 0.6 });
  const body = group(g, 0, 0.14, 0); box(body, 0, 0, -0.02, 0.18, 0.17, 0.26, B); box(body, 0, 0.05, -0.17, 0.12, 0.17, 0.08, B); box(body, 0, -0.02, 0.06, 0.16, 0.12, 0.14, B);
  for (const s of [-1, 1]) box(body, s * 0.095, 0.02, -0.03, 0.02, 0.1, 0.16, mat(new THREE.Color(o.speckled ? '#2a2420' : col).multiplyScalar(0.75).getStyle(), { rough: 0.9 }), { cast: false });
  const head = group(body, 0, 0.12, 0.12); box(head, 0, 0, 0, 0.09, 0.1, 0.09, B); box(head, 0, 0.1, 0.0, 0.02, 0.05, 0.08, RED); box(head, 0, -0.06, 0.05, 0.02, 0.05, 0.02, RED); box(head, 0, 0.01, 0.06, 0.03, 0.025, 0.05, BEAK);
  eye(head, -0.046, 0.04, 0.01, 0.018); eye(head, 0.046, 0.04, 0.01, 0.018); head.children.slice(-4).forEach((m) => { m.rotation.y = 0; });
  for (const s of [-1, 1]) box(g, s * 0.04, 0, 0, 0.02, 0.1, 0.02, LEG);
  const wings = body.children.slice(3, 5);
  g.peck = () => g.add2(0.5, (k) => { head.rotation.x = Math.sin(k * Math.PI) * 0.9; head.position.y = 0.12 - Math.sin(k * Math.PI) * 0.05; });
  g.flap = () => g.add2(0.6, (k) => { const a = Math.sin(k * Math.PI * 6) * 0.8 * Math.sin(k * Math.PI); wings.forEach((w, i) => { w.rotation.z = (i ? -1 : 1) * a; }); body.position.y = 0.14 + Math.sin(k * Math.PI) * 0.12; });
  g.tick = (t) => { const p = (t * 0.6 + (o.phase || 0)) % 3; if (p < 0.3) head.rotation.x = Math.sin(p / 0.3 * Math.PI) * 0.8; body.rotation.z = Math.sin(t * 4 + (o.phase || 0)) * 0.02; g.runMoves(t); }; return g; }
// Clover the goat: cream with brown patches, short horns and a beard
export function goat(parent, o = {}) { const g = mover(group(parent, ...(o.at || [0, 0, 0]), o.turn || 0)); g.name = 'Clover'; g.userData.kind = 'goat'; const W = mat('#eee6d6', { rough: 0.9 }), BR = mat('#8a5a36', { rough: 0.9 }), H = mat('#b9ab92', { rough: 0.6 });
  box(g, 0, 0.42, 0, 0.32, 0.3, 0.7, W); box(g, 0.08, 0.5, -0.1, 0.18, 0.2, 0.3, BR, { cast: false }); for (const [x, z] of [[-0.11, 0.24], [0.11, 0.24], [-0.11, -0.26], [0.11, -0.26]]) { box(g, x, 0, z, 0.08, 0.44, 0.08, W); box(g, x, 0, z, 0.085, 0.06, 0.09, mat('#3a2a20', { rough: 0.6 })); }
  const head = group(g, 0, 0.66, 0.36); box(head, 0, 0, 0.02, 0.18, 0.2, 0.2, W); box(head, 0, -0.04, 0.15, 0.13, 0.12, 0.14, W); box(head, 0, -0.12, 0.17, 0.04, 0.09, 0.04, mat('#d8cdb8', { rough: 0.9 })); box(head, 0, -0.03, 0.22, 0.06, 0.03, 0.02, mat('#7a5a4a', { rough: 0.5 }), { cast: false });
  for (const s of [-1, 1]) { const hn = box(head, s * 0.05, 0.18, -0.02, 0.035, 0.12, 0.035, H); hn.rotation.x = -0.5; const e = box(head, s * 0.12, 0.08, -0.0, 0.12, 0.04, 0.06, W); e.rotation.z = s * -0.3; eye(head, s * 0.091, 0.06, 0.06, 0.032); }
  const jaw = group(head, 0, -0.1, 0.16); box(jaw, 0, -0.02, 0, 0.1, 0.03, 0.1, W);
  const tail = box(g, 0, 0.56, -0.38, 0.06, 0.12, 0.06, W);
  g.bleat = () => g.add2(0.6, (k) => { jaw.rotation.x = Math.sin(k * Math.PI * 3) * 0.3 * Math.sin(k * Math.PI); head.rotation.x = -Math.sin(k * Math.PI) * 0.3; });
  g.chew = (sec = 2) => g.add2(sec, (k) => { jaw.rotation.x = Math.abs(Math.sin(k * Math.PI * 8)) * 0.18; });
  g.head = head; g.tick = (t) => { tail.rotation.x = Math.sin(t * 6) * 0.2; head.rotation.y = Math.sin(t * 0.5) * 0.15; g.runMoves(t); }; return g; }
// Mog the barn cat: ginger, usually asleep curled up
export function cat(parent, o = {}) { const g = mover(group(parent, ...(o.at || [0, 0, 0]), o.turn || 0)); g.name = 'Mog'; g.userData.kind = 'cat'; const G = mat('#d9853b', { rough: 0.9 }), S = mat('#a85a22', { rough: 0.9 }), W = mat('#f3e6d4', { rough: 0.9 });
  box(g, 0, 0, 0, 0.34, 0.14, 0.26, G); for (let i = 0; i < 3; i++) box(g, -0.1 + i * 0.09, 0.13, 0, 0.03, 0.012, 0.25, S, { cast: false });
  const head = group(g, 0.17, 0.02, 0.06); box(head, 0, 0, 0, 0.14, 0.12, 0.13, G); box(head, 0.06, -0.01, 0.02, 0.04, 0.05, 0.08, W, { cast: false }); for (const s of [-1, 1]) { const e = box(head, -0.01, 0.12, s * 0.04, 0.04, 0.05, 0.03, G); e.rotation.x = s * 0.2; }
  const lids = []; for (const s of [-1, 1]) { const l = box(head, 0.071, 0.04, s * 0.03, 0.005, 0.008, 0.035, mat('#3a2410', { rough: 0.5 }), { cast: false }); lids.push(l); }
  const openEye = []; for (const s of [-1, 1]) { const e = box(head, 0.071, 0.03, s * 0.03, 0.006, 0.03, 0.03, mat('#7ab04a', { rough: 0.3 }), { cast: false }); e.visible = false; openEye.push(e); }
  const tail = group(g, -0.16, 0.02, 0); box(tail, 0.12, 0, 0.12, 0.3, 0.05, 0.05, G).rotation.y = 0.8;
  g.wake = (sec = 2) => g.add2(sec, (k) => { const on = k > 0.1 && k < 0.85; openEye[1].visible = on; lids[1].visible = !on; head.rotation.z = Math.sin(k * Math.PI) * 0.15; });
  g.tick = (t) => { g.scale.y = 1 + Math.sin(t * 1.3) * 0.03; tail.rotation.y = Math.sin(t * 0.8) * 0.15; g.runMoves(t); }; return g; }
// a duck on the pond
export function duck(parent, o = {}) { const g = mover(group(parent, ...(o.at || [0, 0, 0]), o.turn || 0)); g.userData.kind = 'duck'; const W = mat(o.colour || '#f5f2ea', { rough: 0.8 }), BILL = mat('#d9712f', { rough: 0.5 });
  box(g, 0, 0, 0, 0.18, 0.12, 0.3, W); box(g, 0, 0.08, -0.14, 0.12, 0.08, 0.06, W); const head = group(g, 0, 0.12, 0.12); box(head, 0, 0, 0, 0.1, 0.12, 0.1, o.drake ? mat('#2a6a4a', { rough: 0.3 }) : W); box(head, 0, 0.02, 0.08, 0.06, 0.025, 0.08, BILL); eye(head, -0.051, 0.07, 0.02, 0.016); eye(head, 0.051, 0.07, 0.02, 0.016);
  g.dive = () => g.add2(1.2, (k) => { g.rotation.x = Math.sin(k * Math.PI) * 1.3; });
  g.tick = (t) => { g.position.y = (o.at ? o.at[1] : 0) + Math.sin(t * 2 + (o.phase || 0)) * 0.012; g.runMoves(t); }; return g; }
// a little cloud of bees (dull amber and black, never the button yellow)
export function bees(parent, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0])); g.userData.kind = 'bees'; const A = mat('#c28a2c', { rough: 0.5 }), K = mat('#1e1712', { rough: 0.5 }), WG = mat('#e8f2f8', { rough: 0.1, op: 0.55 }); const list = [];
  for (let i = 0; i < (o.n || 6); i++) { const b = group(g); box(b, 0, 0, 0, 0.03, 0.03, 0.05, A, { cast: false }); box(b, 0, 0, -0.005, 0.032, 0.032, 0.012, K, { cast: false }); box(b, 0, 0.022, 0, 0.05, 0.004, 0.02, WG, { cast: false }); list.push(b); }
  let swirl = 1; g.swirl = () => { swirl = 3; }; g.tick = (t, dt = 0.016) => { swirl += (1 - swirl) * Math.min(1, dt * 0.8); list.forEach((b, i) => { const a = t * (1.4 + i * 0.13) * swirl + i * 2.1, r = (o.r || 0.5) * (0.6 + 0.4 * Math.sin(t * 0.7 + i)); b.position.set(Math.cos(a) * r, Math.sin(t * 2.3 + i) * 0.2 * swirl, Math.sin(a) * r); b.rotation.y = -a; }); }; return g; }
// a swallow on a beam, or flying
export function swallow(parent, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0]), o.turn || 0); g.userData.kind = 'swallow'; const N = mat('#1f2b55', { rough: 0.4 }), W = mat('#f3ede4', { rough: 0.8 }), R = mat('#b8402c', { rough: 0.6 });
  box(g, 0, 0, 0, 0.06, 0.06, 0.14, N); box(g, 0, -0.025, 0.01, 0.05, 0.02, 0.1, W, { cast: false }); box(g, 0, 0.01, 0.07, 0.045, 0.04, 0.04, N); box(g, 0, -0.005, 0.088, 0.035, 0.02, 0.01, R, { cast: false }); for (const s of [-1, 1]) box(g, s * 0.015, 0.0, -0.12, 0.01, 0.01, 0.12, N).rotation.y = s * 0.2;
  const wings = []; for (const s of [-1, 1]) { const w = group(g, s * 0.03, 0.02, 0); box(w, s * (o.fly ? 0.1 : 0.0), 0, o.fly ? 0 : -0.04, o.fly ? 0.2 : 0.02, 0.01, o.fly ? 0.06 : 0.14, N); wings.push(w); }
  g.tick = (t) => { if (o.fly) wings.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * Math.sin(t * 16) * 0.5; }); }; return g; }
// geese flying in a V, far up
export function geese(parent, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0]), o.turn || 0); g.userData.kind = 'geese'; const G = mat('#5d5750', { rough: 0.8, env: 0.3 }), list = [];
  for (let i = 0; i < 7; i++) { const s = i % 2 ? 1 : -1, n = Math.ceil(i / 2), b = group(g, s * n * 2.2, 0, -n * 1.8); box(b, 0, 0, 0, 0.4, 0.3, 1.1, G, { cast: false }); box(b, 0, 0.15, 0.7, 0.14, 0.14, 0.5, mat('#26221f', { rough: 0.8 }), { cast: false }); const w = []; for (const q of [-1, 1]) { const wg = group(b, q * 0.2, 0.1, 0); box(wg, q * 0.6, 0, 0, 1.2, 0.06, 0.5, G, { cast: false }); w.push(wg); } list.push({ b, w, p: i * 0.7 }); }
  g.tick = (t) => { list.forEach(({ w, p }) => w.forEach((wg, q) => { wg.rotation.z = (q ? 1 : -1) * Math.sin(t * 3 + p) * 0.4; })); }; return g; }
