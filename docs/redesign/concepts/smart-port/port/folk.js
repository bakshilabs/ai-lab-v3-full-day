// The people and the animals of Smart Port (DIRECTION.md section 4, "The people, by name and role" and "The animals"). The person builder is
// the one made for Robot Farm (robot-farm/farm/folk.js), copied here and given the port's people, a long coat, a knitted hat, a hood and a
// peaked cap; Robot Farm's file is not changed. Every person has a face that can be read from close by, with eyes that blink, brows, a nose
// and a mouth that changes, and arms and legs on joints, so that a level can make them lean in, point, laugh, wince and cheer.
//
//   person(parent, who, { at: [x, y, z], turn, pose })   who is 'marla', 'finn', 'jonah', 'priya', 'asha', 'bo' or 'tam' (or an object of looks)
//     gives a group with: joints (head, neck, torso, hips, armL/R { sh, el, hand }, legL/R { hip, knee }), face(mood), pose(name, k),
//     lookAt(x, y, z) (the head turns towards a point, within its limits), look(null) (back to straight ahead), wave(seconds), tip(seconds),
//     tick(t, dt) (breathing, blinking and the moves under way), height, hold(object, hand) (puts a thing in a hand)
//     moods: 'smile', 'grin', 'open' (laughing or calling), 'o' (surprise), 'flat', 'wince'
//     poses: 'stand', 'wave', 'point', 'cheer', 'hips' (hands on hips), 'lean' (leaning on a wall, mug in hand), 'basket', 'hold' (both hands
//            forward), 'sit', 'walk' (with k the step from -1 to 1), 'cover' (hands over the eyes), 'reach'
//   cat(parent, o) (Anchor), seal(parent, o) (Salty), gull(parent, o) (Chip and the other gulls), crab(parent, o), fish(parent, o),
//   cormorant(parent, o): each gives a group with tick(t, dt) and its own moves: cat.wake(), seal.dive(), gull.flap(), crab.scuttle(),
//     fish.jump(), cormorant.dry() (the wings open)
//   mug(parent, o), lantern(parent, o) (Finn's, with a light that can be lit), oilcan(parent, o), flask(parent, o), spyglassProp(parent, o)
//   PEOPLE: the looks of the seven people of the story
import { THREE, mat, box, cyl, ball, group, hash, canvasTex } from './mats.js';

const SK = ['#f2c7a0', '#d39a6c', '#9a643f', '#6e432a', '#f6d8bd'];
export const PEOPLE = {
  // Marla, the harbour master: a navy coat to the knee with brass buttons, a white peaked cap, grey hair in a short bob
  marla: { h: 1.72, skin: SK[4], hair: '#b9b4ad', hairStyle: 'short', shirt: '#22315a', sleeves: 'long', coat: '#22315a', buttons: true, legs: '#2a3048', boots: '#1f1b1d', hat: 'peak', capColour: '#f4f2ec', brow: '#8f8a84', cheeks: '#e7a08e' },
  // Finn, aged 9: a red waterproof with its hood down, dark blue trousers, green wellingtons, sandy hair
  finn: { h: 1.36, child: true, skin: SK[0], hair: '#c08a4a', hairStyle: 'curls', shirt: '#d8402f', sleeves: 'long', hood: '#d8402f', legs: '#2d3a64', boots: '#3f8a4f', brow: '#8a5a2a', cheeks: '#ec9a84', freckles: true },
  // Jonah, the crane engineer: an orange jacket with white bands, a blue knitted hat, a short beard
  jonah: { h: 1.78, skin: SK[3], hair: '#1b120c', hairStyle: 'short', shirt: '#ec7a2c', sleeves: 'long', band: '#f4f2ec', legs: '#34405a', boots: '#3a2a20', hat: 'beanie', capColour: '#2f5f9a', brow: '#140c08', cheeks: '#a85a40', beard: '#1b120c' },
  // Priya, who drives the electric lorry: a teal work jacket with peach bands, hair in a bun
  priya: { h: 1.66, skin: SK[2], hair: '#1b120c', hairStyle: 'bun', shirt: '#1f7f86', sleeves: 'long', band: '#ffb38a', legs: '#2c2f3a', boots: '#2a2220', brow: '#140c08', cheeks: '#b5694f' },
  // Asha, the hospital's courier: a white jacket with a blue cross badge, a blue cap
  asha: { h: 1.68, skin: SK[1], hair: '#2a1a10', hairStyle: 'tail', shirt: '#f2f4f6', sleeves: 'long', badge: '#2f6fd0', legs: '#2f4f8f', boots: '#2a2220', hat: 'cap', capColour: '#2f6fd0', brow: '#2a1a10', cheeks: '#d88a70' },
  // Captain Bo of Kittiwake: a dark blue reefer coat, a white captain's cap with a black peak, a grey beard
  bo: { h: 1.75, skin: SK[0], hair: '#8a8580', hairStyle: 'short', shirt: '#1d2a4a', sleeves: 'long', coat: '#1d2a4a', buttons: true, legs: '#1d2a4a', boots: '#1a1a1a', hat: 'peak', capColour: '#f4f2ec', brow: '#6f6a66', cheeks: '#e9927a', beard: '#a9a49e' },
  // Old Tam, who fishes from the breakwater: a cream fisherman's jumper, yellow-free oilskin trousers in peach, a red knitted hat, a white moustache
  tam: { h: 1.68, skin: SK[4], hair: '#e6e2da', hairStyle: 'short', shirt: '#ece2cc', sleeves: 'long', legs: '#e9a27a', boots: '#2f3a4a', hat: 'beanie', capColour: '#c8463a', brow: '#e9e6df', tache: '#ecebe6', cheeks: '#e7a08e', stoop: 0.1 },
};

const D = (h) => mat(h, { rough: 0.78 }), SKINM = (h) => mat(h, { rough: 0.62, env: 0.5 }), INK = mat('#22180f', { rough: 0.5 }), WHITE = mat('#fbf8f2', { rough: 0.35 });
const PUP = mat('#1e140e', { rough: 0.2, env: 1.4 });

export function person(parent, who = 'marla', o = {}) {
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
  // a long coat: its skirt hangs from the hips to the knee, with a collar, a belt line and two rows of brass buttons
  if (L.coat) { const CM = D(L.coat); box(hips, 0, -0.4, 0, 0.42, 0.42, 0.27, CM); box(torso, 0, 0.4, 0.0, 0.42, 0.12, 0.26, CM); box(torso, 0, -0.04, 0.0, 0.395, 0.04, 0.24, D(new THREE.Color(L.coat).multiplyScalar(0.7).getStyle()), { cast: false });
    if (L.buttons) { const BR = mat('#d9b15a', { rough: 0.25, metal: 0.85 }); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) box(torso, s * 0.06, 0.06 + i * 0.12, 0.118, 0.03, 0.03, 0.012, BR, { cast: false }); } }
  if (L.badge) { box(torso, 0.09, 0.32, 0.118, 0.08, 0.08, 0.008, WHITE, { cast: false }); box(torso, 0.09, 0.335, 0.123, 0.06, 0.018, 0.006, D(L.badge), { cast: false }); box(torso, 0.09, 0.311, 0.123, 0.018, 0.06, 0.006, D(L.badge), { cast: false }); }
  if (L.hood) { box(torso, 0, torsoH - 0.02, -0.1, 0.34, 0.14, 0.12, D(L.hood)); box(torso, 0, -0.02, 0.118, 0.012, torsoH - 0.06, 0.008, mat('#ece8e0', { rough: 0.4 }), { cast: false }); }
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
  // a peaked cap (the harbour master's and the captain's): a white crown, a dark band and a shiny black peak
  if (L.hat === 'peak') { const CR = mat(L.capColour, { rough: 0.6 }), BK = mat('#15161c', { rough: 0.22, env: 1.2 }); const h = group(head, 0, top - 0.03, 0); box(h, 0, 0.0, -0.005, hW + 0.05, 0.06, hD + 0.05, BK); box(h, 0, 0.055, -0.01, hW + 0.1, 0.06, hD + 0.1, CR); box(h, 0, 0.0, F + 0.05, hW + 0.02, 0.018, 0.11, BK); box(h, 0, 0.028, F + 0.03, 0.06, 0.03, 0.01, mat('#d9b15a', { rough: 0.25, metal: 0.85 }), { cast: false }); J.hat = h; }
  // a knitted hat with a turned-up edge
  if (L.hat === 'beanie') { const KN = mat(L.capColour, { rough: 0.95, tex: 'straw', bump: 0.35 }); const h = group(head, 0, top - 0.06, 0); box(h, 0, 0, -0.005, hW + 0.04, 0.07, hD + 0.04, KN); box(h, 0, 0.06, -0.005, hW + 0.01, 0.08, hD + 0.01, KN); box(h, 0, 0.13, -0.005, hW - 0.06, 0.03, hD - 0.06, KN); J.hat = h; }
  if (L.beard) { const BD = D(L.beard); box(head, 0, -0.02, F - 0.02, hW + 0.01, headH * 0.32, 0.06, BD); for (const s of [-1, 1]) box(head, s * (hW / 2 - 0.01), headH * 0.1, F - 0.05, 0.03, headH * 0.3, 0.08, BD, { cast: false }); box(head, 0, mouthY + 0.026, F + 0.012, 0.1, 0.024, 0.02, BD, { cast: false }); }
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

// Finn's lantern: a brass frame round warm glass, with a light that a level can light (on(k), 0 to 1); its glow carries in the fog
export function lantern(parent, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0])); g.userData.kind = 'lantern'; const BR = mat('#b98a3e', { rough: 0.3, metal: 0.85 });
  const glassM = new THREE.MeshStandardMaterial({ color: '#ffe2b0', roughness: 0.1, emissive: '#ffb45a', emissiveIntensity: 2.2, transparent: true, opacity: 0.92 });
  box(g, 0, 0, 0, 0.16, 0.025, 0.16, BR); box(g, 0, 0.025, 0, 0.12, 0.16, 0.12, glassM, { cast: false }); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, sx * 0.065, 0.025, sz * 0.065, 0.016, 0.16, 0.016, BR);
  box(g, 0, 0.185, 0, 0.16, 0.025, 0.16, BR); cyl(g, 0, 0.21, 0, 0.05, 0.05, BR, { r2: 0.02 }); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.008, 6, 16), BR); ring.position.y = 0.3; g.add(ring);
  const light = new THREE.PointLight('#ffb468', 2.2, 8, 1.8); light.position.y = 0.1; light.castShadow = false; g.add(light);
  g.on = (k = 1) => { light.intensity = 2.2 * k; glassM.emissiveIntensity = 0.2 + 1.6 * k; return g; }; g.light = light;
  g.tick = (t) => { light.intensity *= 1; glassM.emissiveIntensity += (Math.sin(t * 13) * 0.04); }; return g; }
// Jonah's oil can
export function oilcan(parent, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0])); const M = mat('#d9653a', { rough: 0.4, metal: 0.5 }); cyl(g, 0, 0, 0, 0.07, 0.1, M, { r2: 0.05 }); cyl(g, 0, 0.1, 0, 0.012, 0.16, mat('#b9c2c9', { rough: 0.3, metal: 0.8 }), { rz: -0.6 }); return g; }
// Priya's flask
export function flask(parent, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0])); cyl(g, 0, 0, 0, 0.04, 0.22, mat('#3f7fa8', { rough: 0.35, metal: 0.5 })); cyl(g, 0, 0.22, 0, 0.045, 0.05, mat('#2a2b30', { rough: 0.6 })); return g; }
// a small brass telescope, held by Captain Bo and by Finn in the tower
export function spyglassProp(parent, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0])); const BR = mat('#c79a48', { rough: 0.25, metal: 0.9 }); cyl(g, 0, 0, 0, 0.03, 0.26, BR, { rx: Math.PI / 2 }); cyl(g, 0, 0, 0.18, 0.024, 0.18, BR, { rx: Math.PI / 2 }); return g; }

// ---- the animals ------------------------------------------------------------------------------------------------------------------------
function mover(g) { const moves = []; g.add2 = (sec, fn) => new Promise((res) => moves.push({ t0: null, sec, fn, res })); g.runMoves = (t) => { for (const m of [...moves]) { if (m.t0 === null) m.t0 = t; const k = Math.min(1, (t - m.t0) / m.sec); m.fn(k); if (k >= 1) { moves.splice(moves.indexOf(m), 1); m.res(); } } }; return g; }
const eye = (p, x, y, z, r = 0.025) => { box(p, x, y, z, r, r, 0.01, PUP, { cast: false }); box(p, x + r * 0.2, y + r * 0.55, z + 0.004, r * 0.3, r * 0.3, 0.004, mat('#ffffff', { flat: true }), { cast: false }); };
// Anchor, the port cat: grey with a white bib, curled asleep on something warm
export function cat(parent, o = {}) { const g = mover(group(parent, ...(o.at || [0, 0, 0]), o.turn || 0)); g.name = 'Anchor'; g.userData.kind = 'cat'; const G = mat('#7d828c', { rough: 0.9 }), S = mat('#5f636c', { rough: 0.9 }), W = mat('#f3f0ea', { rough: 0.9 });
  box(g, 0, 0, 0, 0.34, 0.14, 0.26, G); for (let i = 0; i < 3; i++) box(g, -0.1 + i * 0.09, 0.13, 0, 0.03, 0.012, 0.25, S, { cast: false }); box(g, 0.12, 0.0, 0.0, 0.08, 0.1, 0.2, W, { cast: false });
  const head = group(g, 0.17, 0.02, 0.06); box(head, 0, 0, 0, 0.14, 0.12, 0.13, G); box(head, 0.06, -0.01, 0.02, 0.04, 0.05, 0.08, W, { cast: false }); for (const s of [-1, 1]) { const e = box(head, -0.01, 0.12, s * 0.04, 0.04, 0.05, 0.03, G); e.rotation.x = s * 0.2; }
  const lids = []; for (const s of [-1, 1]) { const l = box(head, 0.071, 0.04, s * 0.03, 0.005, 0.008, 0.035, mat('#2a2a30', { rough: 0.5 }), { cast: false }); lids.push(l); }
  const openEye = []; for (const s of [-1, 1]) { const e = box(head, 0.071, 0.03, s * 0.03, 0.006, 0.03, 0.03, mat('#9fc24a', { rough: 0.3 }), { cast: false }); e.visible = false; openEye.push(e); }
  const tail = group(g, -0.16, 0.02, 0); box(tail, 0.12, 0, 0.12, 0.3, 0.05, 0.05, G).rotation.y = 0.8;
  g.wake = (sec = 2) => g.add2(sec, (k) => { const on = k > 0.1 && k < 0.85; openEye[1].visible = on; lids[1].visible = !on; head.rotation.z = Math.sin(k * Math.PI) * 0.15; });
  g.tick = (t) => { g.scale.y = 1 + Math.sin(t * 1.3) * 0.03; tail.rotation.y = Math.sin(t * 0.8) * 0.15; g.runMoves(t); }; return g; }
// Salty, the harbour seal: a sleek grey head and shoulders above the water, with whiskers; dive() sinks and comes up again
export function seal(parent, o = {}) { const g = mover(group(parent, ...(o.at || [0, 0, 0]), o.turn || 0)); g.name = 'Salty'; g.userData.kind = 'seal'; const S = mat('#6f747a', { rough: 0.35, env: 1.2 }), DK = mat('#4a4e55', { rough: 0.35 });
  const b = group(g); ball(b, 0, -0.1, 0, 0.34, S, { sx: 0.9, sy: 1.1, sz: 0.9 }); const head = group(b, 0, 0.32, 0.05); ball(head, 0, 0, 0, 0.2, S, { sz: 1.15 }); ball(head, 0, -0.04, 0.18, 0.1, DK, { sy: 0.8 });
  for (const s of [-1, 1]) { eye(head, s * 0.09, 0.05, 0.17, 0.05); for (let i = 0; i < 3; i++) box(head, s * 0.12, -0.05 + i * 0.02, 0.22, 0.12, 0.005, 0.005, mat('#e9e6df', { rough: 0.4 }), { cast: false }).rotation.z = s * (0.1 - i * 0.1); }
  for (let i = 0; i < 6; i++) box(head, (hash(i) - 0.5) * 0.24, 0.1 + hash(i, 2) * 0.06, 0.12 + hash(i, 4) * 0.06, 0.03, 0.03, 0.01, DK, { cast: false });
  g.dive = (sec = 2.2) => g.add2(sec, (k) => { b.position.y = k < 0.4 ? -k / 0.4 * 0.9 : k > 0.7 ? -0.9 * (1 - (k - 0.7) / 0.3) : -0.9; });
  g.tick = (t) => { b.position.y += (Math.sin(t * 1.1) * 0.04 - (b.userData.bob || 0)); b.userData.bob = Math.sin(t * 1.1) * 0.04; head.rotation.y = Math.sin(t * 0.4) * 0.3; g.runMoves(t); }; return g; }
// a gull: white with grey wings, an orange-peach beak (never yellow) and pink feet; Chip is the bold one (o.name 'Chip'); fly(true) spreads the wings
export function gull(parent, o = {}) { const g = mover(group(parent, ...(o.at || [0, 0, 0]), o.turn || 0)); g.name = o.name || 'gull'; g.userData.kind = 'gull'; const s = o.scale || 1; g.scale.setScalar(s);
  const W = mat('#fbfaf6', { rough: 0.7 }), G = mat('#a9b2bd', { rough: 0.7 }), K = mat('#2a2d33', { rough: 0.6 }), BK = mat('#f08a3a', { rough: 0.5 }), FT = mat('#e9a08e', { rough: 0.6 });
  box(g, 0, 0.12, 0, 0.32, 0.14, 0.14, W); box(g, -0.2, 0.15, 0, 0.12, 0.06, 0.12, K); const wings = []; for (const sd of [-1, 1]) { const w = group(g, 0, 0.2, sd * 0.07); box(w, -0.04, 0, sd * 0.02, 0.3, 0.03, 0.07, G); box(w, -0.18, 0, sd * 0.02, 0.06, 0.03, 0.07, K, { cast: false }); wings.push(w); }
  const head = group(g, 0.17, 0.24, 0); box(head, 0, 0, 0, 0.12, 0.11, 0.1, W); box(head, 0.1, -0.02, 0, 0.09, 0.025, 0.03, BK); for (const sd of [-1, 1]) eye(head, 0.04, 0.02, sd * 0.051, 0.02); for (const sd of [-1, 1]) box(g, 0.02, 0, sd * 0.04, 0.02, 0.07, 0.02, FT);
  g.flap = (sec = 0.9) => g.add2(sec, (k) => { wings.forEach((w, i) => { w.rotation.x = (i ? -1 : 1) * Math.sin(k * Math.PI * 6) * 0.9 * Math.sin(k * Math.PI); }); g.position.y += 0; head.rotation.z = Math.sin(k * Math.PI) * 0.4; });
  g.fly = (on) => { wings.forEach((w, i) => { w.rotation.x = on ? (i ? -1 : 1) * 0.15 : 0; w.scale.set(on ? 1.6 : 1, 1, on ? 3.2 : 1); }); return g; };
  g.tick = (t) => { head.rotation.y = Math.sin(t * 0.7 + s * 9 + g.position.x) * 0.4; g.runMoves(t); }; if (o.fly) g.fly(true); return g; }
// a shore crab: coral-red with two claws; scuttle() runs sideways and back
export function crab(parent, o = {}) { const g = mover(group(parent, ...(o.at || [0, 0, 0]), o.turn || 0)); g.userData.kind = 'crab'; const R = mat('#d9573e', { rough: 0.55 }), RD = mat('#a83c2c', { rough: 0.55 });
  const b = group(g); box(b, 0, 0.03, 0, 0.18, 0.05, 0.13, R); for (const sd of [-1, 1]) { box(b, 0.11, 0.04, sd * 0.06, 0.08, 0.04, 0.04, RD); for (let i = 0; i < 3; i++) box(b, -0.03 + i * 0.04, 0.0, sd * 0.09, 0.015, 0.03, 0.06, RD, { cast: false }); eye(b, 0.07, 0.09, sd * 0.03, 0.018); }
  g.scuttle = (sec = 1) => g.add2(sec, (k) => { b.position.z = Math.sin(k * Math.PI) * 0.3; b.position.y = Math.abs(Math.sin(k * Math.PI * 8)) * 0.01; });
  g.tick = (t) => g.runMoves(t); return g; }
// a small silver fish that jumps out of the water and back
export function fish(parent, o = {}) { const g = mover(group(parent, ...(o.at || [0, 0, 0]), o.turn || 0)); g.userData.kind = 'fish'; const S = mat('#c9d4dc', { rough: 0.2, metal: 0.6, env: 1.4 }); const b = group(g); b.visible = false; box(b, 0, 0, 0, 0.22, 0.07, 0.04, S); box(b, -0.14, 0, 0, 0.06, 0.08, 0.02, S);
  g.jump = (sec = 0.9) => { b.visible = true; return g.add2(sec, (k) => { b.position.set(k * 0.6 - 0.3, Math.sin(k * Math.PI) * 0.5 - 0.05, 0); b.rotation.z = (0.5 - k) * 2.2; if (k >= 1) b.visible = false; }); };
  g.tick = (t) => g.runMoves(t); return g; }
// a cormorant: dark with a pale throat, standing on a buoy; dry() opens its wings to dry them
export function cormorant(parent, o = {}) { const g = mover(group(parent, ...(o.at || [0, 0, 0]), o.turn || 0)); g.userData.kind = 'cormorant'; const K = mat('#232a2f', { rough: 0.45, env: 1.1 }), P = mat('#d9c9a8', { rough: 0.7 }), BK = mat('#6a5a4a', { rough: 0.5 });
  box(g, 0, 0.1, 0, 0.16, 0.36, 0.14, K); const head = group(g, 0.02, 0.5, 0); box(head, 0, 0, 0, 0.08, 0.12, 0.08, K); box(head, 0.02, -0.03, 0, 0.05, 0.04, 0.081, P, { cast: false }); box(head, 0.09, 0, 0, 0.1, 0.02, 0.025, BK); eye(head, 0.03, 0.03, 0.041, 0.016);
  const wings = []; for (const sd of [-1, 1]) { const w = group(g, 0, 0.38, sd * 0.07); box(w, 0, -0.14, sd * 0.02, 0.1, 0.28, 0.03, K); wings.push(w); }
  g.dry = (open = true) => { wings.forEach((w, i) => { w.rotation.x = (i ? -1 : 1) * (open ? 1.3 : 0); }); return g; };
  g.tick = (t) => { head.rotation.y = Math.sin(t * 0.5) * 0.5; g.runMoves(t); }; if (o.dry) g.dry(true); return g; }
