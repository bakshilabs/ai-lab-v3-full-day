// The people of the house and Turbo the tortoise (DIRECTION.md section 4, "The people, by name and role", and "The animal").
// Every person has a face, arms and legs, looks at what is happening and reacts: tiptoeing, freezing, blushing, giggling, a hand over a mouth.
//   const folk = buildFolk(parent, { colour })       every person, hidden until a level places them
//   const juno = folk.juno; juno.show().atPlan(27, 8, 0).face('camera').pose('clip').expr('grin').look([x, y, z])
// A person's parts: root (the group), head, arms (shoulder pivots), legs (hip pivots), props (things they carry).
// Poses: stand, wave, lips (finger to lips), mouth (both hands over the mouth), clip (holding the clipboard), hold (holding a box in front),
//   up (arms up), out (arms out to the sides), knit, hips, salute, sit, chin (sitting, chin on the banister), tiptoe, run, point.
// Faces: smile, grin, o (surprised), shh, giggle, worried, sleep, blush, laugh.
import { THREE, M, C, texMat, glowMat } from './mats.js';
import { PEOPLE, PARTY, H, wx, wz } from './layout.js';
import { bl, ball, cyl, grp } from './parts.js';

const SKIN = { a: '#f2cba4', b: '#d39a6a', c: '#a06a44', d: '#6e462c', e: '#f6d9bc' };
// how each person looks (DIRECTION.md section 4). top/legs/shoes are colours; hair is a style and a colour
export const LOOKS = {
  juno:   { skin: SKIN.b, hair: ['ponytail', '#3a2416'], top: 'stripes', topC: '#f5f1e8', stripe: '#e0503a', legs: '#11857f', bib: '#11857f', shoes: '#f2f2ee', prop: 'clipboard' },
  teddy:  { skin: SKIN.b, hair: ['messy', '#3a2416'], top: '#d8362e', legs: '#2f4f8a', shoes: '#3a6ad0', rocket: true },
  granny: { skin: SKIN.e, hair: ['bun', '#e6e6ea'], top: '#f2e6d6', cardigan: '#4f8a52', legs: '#6a5a8a', shoes: '#7a4a3a', glasses: true, skirt: '#6a5a8a' },
  dad:    { skin: SKIN.b, hair: ['short', '#2a1c12'], beard: '#2a1c12', top: '#f0f0ea', jacket: '#2f5fa8', legs: '#3a4050', shoes: '#3a2a1c', watch: true },
  mum:    { skin: SKIN.b, hair: ['long', '#4a2a18'], top: '#b0507a', legs: '#2a3048', shoes: '#2a2a30' },
  ravi:   { skin: SKIN.c, hair: ['short', '#1a1410'], top: '#8a3a4a', legs: '#4a4a5a', shoes: '#2a2a30', moustache: '#1a1410' },
  mabel:  { skin: SKIN.a, hair: ['curly', '#f0eef2'], top: '#9a82c8', coat: '#9a82c8', legs: '#4a4060', shoes: '#4a3030', prop: 'stick', glasses: true },
  pia:    { skin: SKIN.c, hair: ['pigtails', '#2a1a10'], top: '#f07aa8', legs: '#3a4a8a', shoes: '#f2f2ee' },
  leo:    { skin: SKIN.c, hair: ['messy', '#2a1a10'], top: '#4fb06a', legs: '#3a3a4a', shoes: '#e0503a' },
  okoro:  { skin: SKIN.d, hair: ['crop', '#1a1410'], top: '#f0ece2', jacket: '#7a8a9a', legs: '#3a3a44', shoes: '#2a1c14', prop: 'ladder', glasses: false, beard: '#e8e4dc', short: true },
  dot:    { skin: SKIN.a, hair: ['bob', '#c8642e'], top: '#2a7a8a', apron: '#fbfbf8', legs: '#2a3040', shoes: '#f2f2ee', scarf: '#fbfbf8' },
};
const INK = '#1d2238';

function person(parent, id) {
  const spec = PEOPLE[id], L = LOOKS[id], h = spec.h, kid = !!spec.kid, root = grp(parent), body = grp(root); root.visible = false;
  const head = kid ? 0.29 : 0.22, hs = h * head, torso = h * (kid ? 0.28 : 0.31), legs = h - hs - torso - h * 0.02, w = h * (kid ? 0.27 : 0.25), d = h * 0.15;
  const mTop = L.top === 'stripes' ? new THREE.MeshLambertMaterial({ map: stripeTex(L.topC, L.stripe) }) : M(L.top);
  // legs, from hip pivots, so that a person can walk, tiptoe or sit
  const legL = [], legW = w * 0.42;
  for (const sd of [-1, 1]) { const hip = grp(body, sd * w * 0.24, legs, 0); bl(hip, 0, -legs, 0, legW, legs, d * 0.9, L.legs); bl(hip, 0, -legs, d * 0.12, legW * 1.06, h * 0.045, d * 1.25, L.shoes); legL.push(hip); }
  // the body: a top, and over it a jacket, a cardigan, a coat, dungarees or an apron
  const chest = grp(body, 0, legs, 0); bl(chest, 0, 0, 0, w, torso, d, mTop);
  if (L.jacket) { bl(chest, -w * 0.3, 0, 0, w * 0.42, torso * 1.02, d * 1.08, L.jacket); bl(chest, w * 0.3, 0, 0, w * 0.42, torso * 1.02, d * 1.08, L.jacket); bl(chest, 0, 0, -d * 0.06, w * 1.02, torso * 1.02, d * 0.95, L.jacket); }
  if (L.cardigan) { for (const sd of [-1, 1]) bl(chest, sd * w * 0.32, -torso * 0.55, 0, w * 0.4, torso * 1.56, d * 1.1, L.cardigan); bl(chest, 0, -torso * 0.55, -d * 0.06, w * 1.04, torso * 1.56, d, L.cardigan); }
  if (L.coat) { bl(chest, 0, -torso * 0.6, 0, w * 1.08, torso * 1.62, d * 1.1, L.coat); for (let i = 0; i < 3; i++) bl(chest, 0, torso * 0.2 - i * torso * 0.35, d * 0.56, w * 0.06, w * 0.06, 0.02, '#f2e6c8', { shadow: false }); }
  if (L.skirt) bl(body, 0, legs * 0.45, 0, w * 1.02, legs * 0.56, d * 1.04, L.skirt);
  if (L.bib) { bl(chest, 0, 0, d * 0.02, w * 0.62, torso * 0.62, d * 1.04, L.bib); for (const sd of [-1, 1]) bl(chest, sd * w * 0.24, torso * 0.6, d * 0.02, w * 0.1, torso * 0.42, d * 1.06, L.bib); bl(body, 0, legs * 0.62, 0, w * 1.02, legs * 0.4, d * 1.02, L.bib); for (const sd of [-1, 1]) bl(chest, sd * w * 0.24, torso * 0.52, d * 0.53, w * 0.07, w * 0.07, 0.02, C.brass, { shadow: false }); }
  if (L.apron) { bl(chest, 0, -torso * 0.7, d * 0.05, w * 0.84, torso * 1.5, d * 1.04, L.apron); bl(chest, 0, -torso * 0.05, d * 0.05, w * 1.04, torso * 0.08, d * 1.1, L.apron); }
  if (L.rocket) { bl(chest, 0, torso * 0.3, d * 0.51, w * 0.16, torso * 0.42, 0.02, '#f2f2ee', { shadow: false }); bl(chest, 0, torso * 0.66, d * 0.51, w * 0.08, torso * 0.12, 0.02, '#f2f2ee', { shadow: false }); for (const sd of [-1, 1]) bl(chest, sd * w * 0.11, torso * 0.3, d * 0.51, w * 0.07, torso * 0.12, 0.022, '#ffb04a', { shadow: false }); bl(chest, 0, torso * 0.2, d * 0.51, w * 0.07, torso * 0.12, 0.024, '#ff7a3a', { shadow: false }); }
  // arms, from shoulder pivots; a hand at the end of each
  const arms = [], armLen = h * (kid ? 0.33 : 0.35), aw = w * 0.3, sleeve = L.jacket || L.cardigan || L.coat || (L.top === 'stripes' ? null : L.top);
  for (const sd of [-1, 1]) { const sh = grp(chest, sd * (w / 2 + aw * 0.5), torso * 0.94, 0); bl(sh, 0, -armLen, 0, aw, armLen, aw, sleeve ? M(sleeve) : mTop); const hand = grp(sh, 0, -armLen, 0); bl(hand, 0, -aw * 0.95, 0, aw * 1.05, aw * 1.0, aw * 1.05, L.skin); sh.hand = hand; arms.push(sh); }
  if (L.watch) { bl(arms[0], 0, -armLen * 0.95, 0, aw * 1.12, aw * 0.4, aw * 1.12, '#2a2a30', { shadow: false }); bl(arms[0], 0, -armLen * 0.95 + aw * 0.08, aw * 0.57, aw * 0.6, aw * 0.26, 0.01, glowMat('#8fe0f0', 1.2), { shadow: false }); }
  // the head, on a neck pivot so that it can turn to look; the face is on its front (+z)
  const neck = grp(chest, 0, torso, 0); bl(neck, 0, 0, 0, w * 0.3, h * 0.025, d * 0.6, L.skin); const hd = grp(neck, 0, h * 0.022, 0); const face = buildHead(hd, hs, L, id);
  // things a person carries
  const props = {};
  if (L.prop === 'clipboard') { const cb = grp(arms[1].hand, 0, -aw * 0.6, aw * 0.8); cb.rotation.x = -0.4; bl(cb, 0, 0, 0, h * 0.16, h * 0.2, 0.03, '#a0703e'); bl(cb, 0, h * 0.015, 0.02, h * 0.13, h * 0.16, 0.01, '#fbf8f0', { shadow: false }); bl(cb, 0, h * 0.18, 0.025, h * 0.06, h * 0.025, 0.02, '#c0c4c8', { shadow: false }); for (let i = 0; i < 4; i++) bl(cb, -h * 0.01, h * 0.04 + i * h * 0.032, 0.026, h * 0.09, h * 0.006, 0.005, '#5a6a8a', { shadow: false }); props.clipboard = cb; }
  if (L.prop === 'stick') { const st = grp(arms[1].hand, 0, -aw * 0.6, 0); bl(st, 0, -h * 0.4, 0, aw * 0.3, h * 0.46, aw * 0.3, '#7a4a2a'); props.stick = st; }
  if (L.prop === 'ladder') { const ld = grp(arms[0], 0, -armLen * 0.4, -d * 0.2); ld.rotation.x = 0.1; for (const sd of [-1, 1]) bl(ld, sd * 0.25, -0.4, -0.2, 0.06, 2.6, 0.06, '#b8bcc0'); for (let i = 0; i < 7; i++) bl(ld, 0, -0.3 + i * 0.36, -0.2, 0.5, 0.05, 0.05, '#b8bcc0'); ld.visible = false; props.ladder = ld; }
  // a paper party hat in the child's colour, worn at the party
  const ph = grp(hd, 0, hs * 1.08, 0); const cone = new THREE.Mesh(new THREE.ConeGeometry(hs * 0.32, hs * 0.75, 18), M(PARTY.teal, { raw: true })); cone.position.y = hs * 0.37; cone.castShadow = true; ph.add(cone); ball(ph, 0, hs * 0.76, 0, hs * 0.08, '#fdf6ea', { seg: 10 }); ph.visible = false; props.hat = ph;

  const p = { id, name: spec.name, h, root, body, head: hd, neck, chest, arms, legs: legL, face, props, kid, hs, mug: face, poseName: 'stand', exprName: 'smile', looking: null, t0: Math.random() * 10 };
  p.show = (on = true) => { root.visible = on; return p; };
  p.at = (x, y, z) => { root.position.set(x, y, z); return p; };
  p.atPlan = (e, s, floor = 0, dy = 0) => { root.position.set(wx(e), (floor === 1 ? H.f1 : H.f0) + dy, wz(s)); return p; };
  // face: an angle (0 faces north, towards the front of the house), or a world point [x, y, z] to turn towards
  p.face = (a) => { if (Array.isArray(a)) a = Math.atan2(a[0] - root.position.x, a[2] - root.position.z); root.rotation.y = a; return p; };
  p.look = (pt) => { p.looking = pt; return p; };
  p.pose = (name) => { p.poseName = name; setPose(p, name); return p; };
  p.expr = (name) => { p.exprName = name; face.set(name); return p; };
  p.hat = (on, colour) => { props.hat.visible = on; if (colour) props.hat.children[0].material = M(colour, { raw: true }); return p; };
  p.bigHead = (k) => { hd.scale.setScalar(k); return p; };
  p.headTop = () => { const v = new THREE.Vector3(0, hs * 1.08 * hd.scale.y, 0); hd.localToWorld(v); return v; };
  p.feet = () => { const v = new THREE.Vector3(); root.getWorldPosition(v); return v; };
  p.facePoint = () => { const v = new THREE.Vector3(0, hs * 0.5, hs * 0.5); hd.localToWorld(v); return v; };
  p.pose('stand'); p.expr('smile');
  return p;
}

// stripes for Juno's top: drawn once, with the two colours given
const STR = {}; function stripeTex(a, b) { const k = a + b; if (STR[k]) return STR[k]; const c = document.createElement('canvas'); c.width = 8; c.height = 64; const x = c.getContext('2d'); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? b : a; x.fillRect(0, i * 8, 8, 8); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; return (STR[k] = t); }

// The head: hair, eyes with whites and pupils that move to look, brows, a nose, cheeks, and mouths for each face
function buildHead(hd, hs, L, id) {
  const skin = M(L.skin), D = hs, f = D * 0.47, hair = M(L.hair[1]), dk = M(INK), white = M('#ffffff');
  bl(hd, 0, 0, 0, D, D * 1.02, D * 0.94, skin);
  for (const sd of [-1, 1]) bl(hd, sd * D * 0.52, D * 0.38, 0, D * 0.08, D * 0.2, D * 0.16, skin);   // ears
  // hair styles
  const [style] = L.hair, top = (hh = 0.22, back = 0.55) => { bl(hd, 0, D * (1.02 - hh * 0.5), -D * 0.02, D * 1.06, D * hh, D * 1.0, hair); bl(hd, 0, D * (1.02 - back), -D * 0.44, D * 1.06, D * back, D * 0.14, hair); };
  if (style === 'short' || style === 'crop') { top(style === 'crop' ? 0.12 : 0.2, 0.45); if (style === 'short') bl(hd, D * 0.2, D * 0.92, D * 0.4, D * 0.6, D * 0.12, D * 0.14, hair); }
  else if (style === 'messy') { top(0.24, 0.5); for (let i = 0; i < 5; i++) bl(hd, -D * 0.4 + i * D * 0.2, D * 1.08, D * 0.1 - (i % 2) * D * 0.2, D * 0.2, D * 0.12, D * 0.3, hair); bl(hd, -D * 0.12, D * 0.82, D * 0.43, D * 0.6, D * 0.18, D * 0.12, hair); }
  else if (style === 'ponytail') { top(0.22, 0.6); bl(hd, 0, D * 0.82, D * 0.43, D * 0.9, D * 0.16, D * 0.1, hair); const pt = grp(hd, 0, D * 0.8, -D * 0.55); bl(pt, 0, -D * 0.55, 0, D * 0.22, D * 0.62, D * 0.22, hair); bl(pt, 0, -D * 0.02, 0, D * 0.26, D * 0.1, D * 0.26, PARTY.coral); }
  else if (style === 'bun') { top(0.2, 0.5); ball(hd, 0, D * 1.12, -D * 0.22, D * 0.24, hair, { seg: 12 }); bl(hd, 0, D * 0.84, D * 0.42, D * 0.9, D * 0.12, D * 0.1, hair); }
  else if (style === 'long') { top(0.22, 0.95); for (const sd of [-1, 1]) bl(hd, sd * D * 0.5, D * -0.1, 0, D * 0.14, D * 0.95, D * 0.8, hair); bl(hd, 0, D * 0.84, D * 0.43, D * 0.9, D * 0.16, D * 0.1, hair); }
  else if (style === 'bob') { top(0.22, 0.7); for (const sd of [-1, 1]) bl(hd, sd * D * 0.5, D * 0.2, 0, D * 0.14, D * 0.7, D * 0.8, hair); bl(hd, 0, D * 0.8, D * 0.43, D * 0.9, D * 0.2, D * 0.1, hair); }
  else if (style === 'curly') { for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; ball(hd, Math.cos(a) * D * 0.42, D * 0.98 + (i % 2) * D * 0.05, Math.sin(a) * D * 0.38 - D * 0.05, D * 0.2, hair, { seg: 10 }); } ball(hd, 0, D * 1.1, -D * 0.05, D * 0.3, hair, { seg: 12 }); }
  else if (style === 'pigtails') { top(0.22, 0.55); bl(hd, 0, D * 0.82, D * 0.43, D * 0.9, D * 0.16, D * 0.1, hair); for (const sd of [-1, 1]) { ball(hd, sd * D * 0.62, D * 0.62, -D * 0.05, D * 0.2, hair, { seg: 10 }); bl(hd, sd * D * 0.54, D * 0.72, -D * 0.05, D * 0.1, D * 0.08, D * 0.1, '#f2f2ee'); } }
  if (L.scarf) { bl(hd, 0, D * 0.8, -D * 0.03, D * 1.1, D * 0.3, D * 1.02, L.scarf); bl(hd, 0, D * 0.7, -D * 0.52, D * 0.3, D * 0.3, D * 0.14, L.scarf); }
  // the eyes: whites with dark pupils that can slide to look, and lids that can close
  const eyes = []; for (const sd of [-1, 1]) { const e = grp(hd, sd * D * 0.21, D * 0.5, f); bl(e, 0, -D * 0.11, 0, D * 0.2, D * 0.22, D * 0.03, white, { shadow: false }); const pu = bl(e, 0, -D * 0.075, D * 0.02, D * 0.115, D * 0.15, D * 0.03, dk, { shadow: false }); bl(pu, 0.18, 0.15, 0.6, 0.3, 0.25, 0.5, white, { shadow: false }); e.pupil = pu; e.pu0 = pu.position.clone(); eyes.push(e); }
  const brows = []; for (const sd of [-1, 1]) brows.push(bl(hd, sd * D * 0.21, D * 0.66, f + D * 0.01, D * 0.22, D * 0.045, D * 0.03, L.hair[1] === '#e6e6ea' || L.hair[1] === '#f0eef2' ? '#b8b4bc' : L.hair[1], { shadow: false }));
  bl(hd, 0, D * 0.3, f + D * 0.015, D * 0.1, D * 0.12, D * 0.07, M(L.skin), { shadow: false });   // nose
  const cheeks = []; for (const sd of [-1, 1]) cheeks.push(bl(hd, sd * D * 0.32, D * 0.22, f + D * 0.005, D * 0.14, D * 0.08, D * 0.02, M('#f3a08c'), { shadow: false }));
  if (L.glasses) for (const sd of [-1, 1]) { const g = grp(hd, sd * D * 0.21, D * 0.39, f + D * 0.04); for (const [x, y, w2, h2] of [[0, 0.15, 0.3, 0.035], [0, -0.13, 0.3, 0.035], [-0.15, 0, 0.035, 0.3], [0.15, 0, 0.035, 0.3]]) bl(g, x * D, y * D, 0, w2 * D, h2 * D, D * 0.02, '#8a6a3a', { shadow: false }); }
  if (L.beard) { bl(hd, 0, -D * 0.04, D * 0.02, D * 1.02, D * 0.26, D * 0.94, L.beard); for (const sd of [-1, 1]) bl(hd, sd * D * 0.42, D * 0.1, D * 0.02, D * 0.16, D * 0.3, D * 0.9, L.beard); }
  if (L.moustache) bl(hd, 0, D * 0.19, f + D * 0.02, D * 0.34, D * 0.06, D * 0.03, L.moustache, { shadow: false });
  // the mouths, one for each face; only one shows
  const mouth = grp(hd, 0, D * 0.13, f + D * 0.012), red = M('#9a2a36'), pink = M('#e86a7a'), m = {};
  const mk = (name, parts) => { const g = grp(mouth); for (const [x, y, w2, h2, mat] of parts) bl(g, x * D, y * D, 0, w2 * D, h2 * D, D * 0.025, mat || red, { shadow: false }); g.visible = false; m[name] = g; };
  mk('smile', [[0, 0, 0.24, 0.05], [-0.14, 0.03, 0.06, 0.05], [0.14, 0.03, 0.06, 0.05]]);
  mk('grin', [[0, -0.04, 0.32, 0.12], [0, 0.03, 0.26, 0.04, white], [0, -0.04, 0.16, 0.04, pink]]);
  mk('laugh', [[0, -0.07, 0.3, 0.18], [0, 0.04, 0.24, 0.04, white], [0, -0.09, 0.16, 0.06, pink]]);
  mk('o', [[0, -0.05, 0.13, 0.15], [0, -0.07, 0.07, 0.06, pink]]);
  mk('worried', [[0, 0.02, 0.2, 0.045], [-0.12, -0.02, 0.06, 0.045], [0.12, -0.02, 0.06, 0.045]]);
  mk('flat', [[0, 0, 0.2, 0.04]]);
  m.shh = m.o; m.giggle = m.grin; m.blush = m.smile; m.sleep = m.flat;
  const face = { eyes, brows, cheeks, mouth: m, name: 'smile' };
  face.set = (name) => { face.name = name; for (const g of new Set(Object.values(m))) g.visible = false; (m[name] || m.smile).visible = true;
    const shut = name === 'sleep', squint = name === 'giggle' || name === 'laugh'; for (const e of eyes) e.scale.y = shut ? 0.12 : squint ? 0.45 : 1;
    for (const c of cheeks) { if (!c.userData.s0) c.userData.s0 = c.scale.clone(); c.scale.copy(c.userData.s0).multiply(new THREE.Vector3(name === 'blush' ? 1.5 : 1, name === 'blush' ? 1.6 : 1, 1)); c.material = M(name === 'blush' ? '#f2697a' : '#f3a08c'); }
    brows.forEach((b, i) => { b.rotation.z = name === 'worried' ? (i ? -0.35 : 0.35) : name === 'o' ? 0 : (i ? 0.08 : -0.08); b.position.y = D * (name === 'o' ? 0.7 : 0.66); }); };
  face.blink = (k) => { if (face.name === 'sleep' || face.name === 'giggle' || face.name === 'laugh') return; for (const e of eyes) e.scale.y = 1 - k * 0.88; };
  face.lookAt = (dx, dy) => { for (const e of eyes) e.pupil.position.set(e.pu0.x + dx * D * 0.045, e.pu0.y + dy * D * 0.035, e.pu0.z); };
  return face;
}

// The poses: shoulder and hip angles, set at once (a level tweens between them if it wants)
function setPose(p, name) {
  const [L, R] = p.arms, [lL, lR] = p.legs, h = p.h; for (const a of p.arms) { a.rotation.set(0, 0, 0); a.hand.rotation.set(0, 0, 0); } for (const l of p.legs) l.rotation.set(0, 0, 0); p.body.position.set(0, 0, 0); p.body.rotation.set(0, 0, 0); p.chest.rotation.set(0, 0, 0);
  const A = (arm, x, z, y = 0) => arm.rotation.set(x, y, z);
  if (p.props.ladder) p.props.ladder.visible = name === 'ladder';
  switch (name) {
    case 'wave': A(R, 0, 2.6); A(L, 0, -0.08); break;
    case 'lips': A(R, -2.2, 0.55); A(L, 0, -0.06); break;
    case 'mouth': A(R, -2.3, 0.62); A(L, -2.3, -0.62); break;
    case 'clip': A(R, -1.1, 0.25); A(L, -0.5, -0.12); break;
    case 'hold': A(R, -1.05, 0.22); A(L, -1.05, -0.22); break;
    case 'up': A(R, 0, 2.7); A(L, 0, -2.7); break;
    case 'out': A(R, 0, 1.45); A(L, 0, -1.45); break;
    case 'knit': A(R, -0.9, 0.35); A(L, -0.9, -0.35); break;
    case 'hips': A(R, 0, 0.55, 0.0); A(L, 0, -0.55); R.hand.rotation.z = -1.6; L.hand.rotation.z = 1.6; break;
    case 'salute': A(R, -1.6, 1.6, -0.6); A(L, 0, -0.06); break;
    case 'point': A(R, -1.5, 0.1); A(L, 0, -0.06); break;
    case 'ladder': A(R, -0.6, 0.15); A(L, -0.2, -0.1); break;
    case 'tiptoe': A(R, -0.3, 0.55); A(L, -0.3, -0.55); p.body.position.y = h * 0.025; lL.rotation.x = -0.25; lR.rotation.x = 0.2; break;
    case 'run': A(R, -0.9, 0.1); A(L, 0.7, -0.1); lL.rotation.x = -0.6; lR.rotation.x = 0.5; break;
    case 'sit': case 'chin': { const legs = h * (p.kid ? 0.41 : 0.47); p.body.position.y = -legs * 0.5; for (const l of p.legs) l.rotation.x = -1.45; if (name === 'chin') { A(R, -1.5, 0.3); A(L, -1.5, -0.3); p.chest.rotation.x = 0.25; } else { A(R, -0.35, 0.15); A(L, -0.35, -0.15); } break; }
    default: A(R, 0, 0.07); A(L, 0, -0.07);
  }
}

// Turbo the tortoise: a domed shell of blocks with a pattern, a head that can go in and out, and four slow legs
function tortoise(parent) {
  const root = grp(parent), sh = grp(root, 0, 0.18, 0); root.visible = false;
  for (const [w, h, y] of [[0.9, 0.16, 0], [0.76, 0.14, 0.16], [0.54, 0.12, 0.3]]) bl(sh, 0, y, 0, w, h, w * 1.15, '#7a6a3a');
  for (const [x, z] of [[-0.22, -0.25], [0.22, -0.25], [-0.22, 0.25], [0.22, 0.25], [0, 0]]) bl(sh, x, 0.42, z, 0.18, 0.02, 0.2, '#b8a05a', { shadow: false });
  const legs = []; for (const [x, z] of [[-0.36, -0.34], [0.36, -0.34], [-0.36, 0.34], [0.36, 0.34]]) legs.push(bl(root, x, 0, z, 0.16, 0.2, 0.16, '#8a9a5a'));
  const head = grp(root, 0, 0.22, 0.52); bl(head, 0, 0, 0, 0.22, 0.2, 0.3, '#8a9a5a'); for (const sd of [-1, 1]) bl(head, sd * 0.1, 0.1, 0.1, 0.03, 0.05, 0.05, INK, { shadow: false });
  const hat = grp(sh, 0, 0.44, 0); const cone = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.32, 14), M(PARTY.teal, { raw: true })); cone.position.y = 0.16; hat.add(cone); hat.visible = false;
  const t = { id: 'turbo', name: 'Turbo', root, head, legs, hatG: hat, h: 0.62 };
  t.show = (on = true) => { root.visible = on; return t; }; t.atPlan = (e, s, floor = 0) => { root.position.set(wx(e), floor ? H.f1 : 0.02, wz(s)); return t; }; t.at = (x, y, z) => { root.position.set(x, y, z); return t; };
  t.face = (a) => { root.rotation.y = a; return t; }; t.hide = (k) => { head.position.z = 0.52 - k * 0.32; return t; }; t.hat = (on, c) => { hat.visible = on; if (c) cone.material = M(c, { raw: true }); return t; };
  return t;
}

export function buildFolk(parent, o = {}) {
  const g = grp(parent), folk = { group: g, all: [] };
  for (const id of Object.keys(PEOPLE)) { folk[id] = person(g, id); folk.all.push(folk[id]); }
  folk.turbo = tortoise(g);
  if (o.colour) for (const p of folk.all) p.props.hat.children[0].material = M(PARTY[o.colour] || o.colour, { raw: true });
  // every picture: blinking, breathing, and heads that turn towards what they look at
  const tmp = new THREE.Vector3(), tq = new THREE.Quaternion();
  folk.tick = (t, dt) => { for (const p of folk.all) { if (!p.root.visible) continue; const k = (t + p.t0) % 4.2; p.mug.blink(k < 0.12 ? Math.sin(k / 0.12 * Math.PI) : 0);
      p.chest.scale.y = 1 + Math.sin((t + p.t0) * 1.6) * 0.008;
      if (p.looking) { const pt = p.looking.isVector3 ? p.looking : tmp.set(...p.looking); const v = p.neck.worldToLocal(pt.clone()); const yaw = Math.max(-0.9, Math.min(0.9, Math.atan2(v.x, v.z))), pitch = Math.max(-0.45, Math.min(0.45, -Math.atan2(v.y - p.hs * 0.5, Math.hypot(v.x, v.z))));
        p.head.rotation.y += (yaw - p.head.rotation.y) * Math.min(1, dt * 6); p.head.rotation.x += (pitch - p.head.rotation.x) * Math.min(1, dt * 6); p.mug.lookAt(Math.max(-1, Math.min(1, yaw * 2)), Math.max(-1, Math.min(1, -pitch * 2))); }
      else { p.head.rotation.y *= 0.92; p.head.rotation.x *= 0.92; p.mug.lookAt(0, 0); } } };
  return folk;
}

// A small drawn face for the said slip (DIRECTION.md section 11): skin, hair and two eyes, as SVG, 32 pixels across
export function faceSVG(id, size = 32) { const L = LOOKS[id]; if (!L) return ''; const hair = L.hair[1];
  return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="17" r="12" fill="${L.skin}"/><path d="M4 15 Q6 3 16 3 Q26 3 28 15 Q24 8 16 9 Q8 8 4 15z" fill="${hair}"/>${L.beard ? `<path d="M6 19 Q16 32 26 19 Q22 26 16 26 Q10 26 6 19z" fill="${L.beard}"/>` : ''}<circle cx="12" cy="17" r="1.8" fill="${INK}"/><circle cx="20" cy="17" r="1.8" fill="${INK}"/><path d="M12 22 Q16 25 20 22" stroke="#9a2a36" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`; }
