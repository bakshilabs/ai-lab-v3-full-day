// The people of the festival (DIRECTION.md section 4, "The people, by name and role"): block people with large faces, arms and legs, who look at
// what is happening and react. A grown-up is about 2.05 units tall. Every face can show the four feelings of the game, and a few more for the story:
//   'grin' (a wide open smile), 'smile', 'flat' (a straight mouth), 'yawn' (eyes shut, mouth open wide), and 'oh' (surprised), 'sheepish', 'talk'.
// The face is painted on the front of the head, so that it can be read at 44 pixels.
//   person(parent, look)   one person. look: k (height, 1 is a grown-up), skin, hair, style ('short', 'long', 'bun', 'curly', 'plaits', 'streak', 'bald'),
//                          hairTint (a streak colour), shirt, legs, shoes, vest ('crew'), cardigan, jacket ('silver'), stripes (black and white), dungarees,
//                          cap, glasses, headset, beard, band (wristband colour, or false), feel
//   It gives back { root, body, head, hit, feel(f), pose(name), look([x,y,z] | null), face(angle), at(x,y,z), wave(s), clap(s), cheer(s), bounce(on),
//                   rub(s), walk(points, speed, loop), stop(), band(colour), hold(object, hand), tick(t, dt), poke(), name }
//   NAMED: the looks of Marlo, Pia, Ines, Tariq, Wren, Bo, Luna Loop and the four Brass Badgers;  named(parent, name) makes one
//   visitor(parent, i)  a festival visitor with a wristband, looking different for each i;  dog(parent) is Crumbs
import { THREE, M, G, box, cyl, ball, group, hash, T, SKINS, HAIRS, INK } from './mats.js';

// ---- the faces ------------------------------------------------------------------------------------------------------------------------------------
const FACES = new Map();
function faceTex(skin, feel, o = {}) { const key = `${skin}|${feel}|${o.glasses ? 1 : 0}|${o.beard || ''}|${o.lash ? 1 : 0}`; if (FACES.has(key)) return FACES.get(key);
  const t = T((x, w, h) => { x.fillStyle = skin; x.fillRect(0, 0, w, h);
    const ink = '#1d2233', R = (a, b, c, d, col = ink) => { x.fillStyle = col; x.fillRect(a, b, c, d); };
    const eyeY = 52, eL = 34, eR = 94, shut = feel === 'yawn', happy = feel === 'grin';
    // cheeks
    if (feel === 'grin' || feel === 'smile' || feel === 'sheepish') { x.fillStyle = 'rgba(236,110,110,0.42)'; x.beginPath(); x.ellipse(24, 82, 13, 8, 0, 0, 7); x.ellipse(104, 82, 13, 8, 0, 0, 7); x.fill(); }
    // eyes: tall dark blocks with a white glint; happy eyes are upturned arcs; shut eyes are lines
    for (const ex of [eL, eR]) {
      if (shut) { R(ex - 12, eyeY + 4, 24, 5); }
      else if (happy) { x.strokeStyle = ink; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.arc(ex, eyeY + 8, 10, Math.PI * 1.1, Math.PI * 1.9); x.stroke(); }
      else { R(ex - 8, eyeY - 12, 16, 22); R(ex - 3, eyeY - 9, 6, 6, '#ffffff'); if (o.lash) { R(ex - 11, eyeY - 14, 4, 4); } } }
    // brows
    const browUp = feel === 'oh' ? -10 : feel === 'sheepish' ? -4 : 0, tilt = feel === 'flat' ? 2 : 0;
    x.fillStyle = 'rgba(40,28,20,0.85)'; for (const [ex, s] of [[eL, -1], [eR, 1]]) { x.save(); x.translate(ex, eyeY - 22 + browUp); x.rotate(s * (feel === 'sheepish' ? -0.25 : tilt * 0.06)); x.fillRect(-12, -3, 24, 6); x.restore(); }
    // nose
    R(60, 70, 8, 10, 'rgba(120,60,40,0.22)');
    // mouth
    const my = 98; x.fillStyle = ink; x.strokeStyle = ink; x.lineCap = 'round';
    if (feel === 'grin') { x.beginPath(); x.moveTo(36, my - 8); x.quadraticCurveTo(64, my + 32, 92, my - 8); x.closePath(); x.fill(); x.fillStyle = '#ffffff'; x.fillRect(44, my - 7, 40, 7); x.fillStyle = '#e0626a'; x.beginPath(); x.ellipse(64, my + 9, 12, 5, 0, 0, 7); x.fill(); }
    else if (feel === 'smile' || feel === 'sheepish') { x.lineWidth = 7; x.beginPath(); x.moveTo(feel === 'sheepish' ? 46 : 42, my - 4); x.quadraticCurveTo(64, my + (feel === 'sheepish' ? 8 : 14), 86, my - (feel === 'sheepish' ? 8 : 4)); x.stroke(); }
    else if (feel === 'flat') { x.lineWidth = 7; x.beginPath(); x.moveTo(46, my + 2); x.lineTo(82, my + 2); x.stroke(); }
    else if (feel === 'yawn') { x.beginPath(); x.ellipse(64, my + 4, 14, 19, 0, 0, 7); x.fill(); x.fillStyle = '#c4505a'; x.beginPath(); x.ellipse(64, my + 14, 9, 6, 0, 0, 7); x.fill(); }
    else if (feel === 'oh') { x.beginPath(); x.ellipse(64, my + 2, 9, 11, 0, 0, 7); x.fill(); }
    else if (feel === 'talk') { x.beginPath(); x.ellipse(64, my, 15, 8, 0, 0, 7); x.fill(); }
    if (o.glasses) { x.strokeStyle = '#2a2a33'; x.lineWidth = 4; for (const ex of [eL, eR]) { x.strokeRect(ex - 15, eyeY - 16, 30, 28); } x.beginPath(); x.moveTo(eL + 15, eyeY - 4); x.lineTo(eR - 15, eyeY - 4); x.stroke(); }
    if (o.beard) { x.fillStyle = o.beard; x.fillRect(14, 104, 100, 24); x.fillRect(8, 80, 14, 40); x.fillRect(106, 80, 14, 40); if (feel !== 'flat') { x.fillStyle = ink; } }
  }, 128, 128);
  FACES.set(key, t); return t; }

export const FEELS = ['grin', 'smile', 'flat', 'yawn'];
const stripeMat = (() => { let m = null; return () => m || (m = new THREE.MeshLambertMaterial({ map: T((x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#f4f0e8' : '#1e1e26'; x.fillRect(0, i * h / 8, w, h / 8 + 1); } }, 32, 64) })); })();
const silverMat = (() => { let m = null; return () => m || (m = new THREE.MeshLambertMaterial({ color: '#d8dde6', emissive: new THREE.Color('#8890a8'), emissiveIntensity: 0.35 })); })();

export function person(parent, o = {}) {
  const k = o.k || 1, root = group(parent); const body = group(root); body.scale.setScalar(k);
  const skin = o.skin || SKINS[0], hair = o.hair || HAIRS[0], shirt = o.shirt || '#3f78b5', legsC = o.legs || '#2b3a55', shoes = o.shoes || '#2a2a33';
  // legs turn at the hip
  const leg = (s) => { const g = group(body, s * 0.15, 0.82, 0); box(g, 0, -0.38, 0, 0.25, 0.78, 0.27, o.dungarees || legsC); box(g, 0, -0.77, 0.06, 0.27, 0.12, 0.38, shoes); return g; };
  const L = leg(-1), R = leg(1);
  const torso = group(body, 0, 0.82, 0);
  const tMat = o.stripes ? stripeMat() : o.jacket === 'silver' ? silverMat() : M(o.cardigan || shirt);
  box(torso, 0, 0.35, 0, 0.62, 0.72, 0.36, tMat);
  if (o.cardigan) { box(torso, 0, 0.42, 0.185, 0.16, 0.56, 0.02, shirt); for (const y of [0.6, 0.42, 0.24]) box(torso, -0.11, y, 0.19, 0.05, 0.05, 0.02, '#e8dcc8'); }
  if (o.jacket === 'silver') { box(torso, 0, 0.42, 0.186, 0.14, 0.58, 0.02, '#262a3a'); }
  if (o.dungarees) { box(torso, 0, 0.18, 0.186, 0.44, 0.38, 0.02, o.dungarees); for (const s of [-1, 1]) box(torso, s * 0.17, 0.5, 0.188, 0.08, 0.4, 0.02, o.dungarees); }
  if (o.vest === 'crew') { box(torso, 0, 0.33, 0, 0.66, 0.66, 0.4, '#f0705a'); box(torso, 0, 0.4, 0.205, 0.66, 0.09, 0.01, '#fbf6ec'); box(torso, 0, 0.4, -0.205, 0.66, 0.09, 0.01, '#fbf6ec'); box(torso, 0, 0.6, 0.205, 0.16, 0.2, 0.01, shirt); }
  box(torso, 0, 0.75, 0, 0.18, 0.08, 0.18, skin);
  const arm = (s) => { const g = group(torso, s * 0.4, 0.66, 0); const sleeve = o.stripes ? stripeMat() : o.jacket === 'silver' ? silverMat() : M(o.cardigan || (o.vest === 'crew' ? shirt : shirt)); box(g, 0, -0.29, 0, 0.18, 0.6, 0.21, sleeve); const hand = box(g, 0, -0.66, 0, 0.19, 0.16, 0.2, skin); const holdAt = group(g, 0, -0.7, 0.05); return { g, hand, holdAt }; };
  const LA = arm(-1), RA = arm(1);
  // the wristband: a small screen on the left wrist that glows in the colour of what Tip is suggesting
  let bandMesh = null; if (o.band !== false) { bandMesh = box(LA.g, 0, -0.54, 0, 0.22, 0.08, 0.24, G(o.band || '#9fe8e0', 1.4), { shadow: false }); }
  // the head; its face looks along +z
  const head = group(torso, 0, 0.8, 0); const HW = 0.58, HH = 0.54, HD = 0.5;
  box(head, 0, HH / 2, 0, HW, HH, HD, skin);
  const faceMat = new THREE.MeshLambertMaterial({ map: faceTex(skin, o.feel || 'smile', o) }); const face = new THREE.Mesh(new THREE.PlaneGeometry(HW * 0.98, HH * 0.98), faceMat); face.position.set(0, HH / 2, HD / 2 + 0.003); head.add(face);
  // hair
  const st = o.style || 'short';
  if (st !== 'bald') { box(head, 0, HH + 0.05, -0.01, HW + 0.04, 0.12, HD + 0.03, hair); box(head, 0, HH * 0.58, -HD / 2 - 0.02, HW + 0.04, HH * 0.8, 0.06, hair); for (const s of [-1, 1]) box(head, s * (HW / 2 + 0.02), HH * 0.66, -0.04, 0.04, HH * 0.5, HD - 0.04, hair); box(head, 0, HH - 0.02, HD / 2 - 0.02, HW + 0.02, 0.07, 0.06, hair); }
  else box(head, 0, HH + 0.02, -0.02, HW - 0.06, 0.04, HD - 0.08, hair);
  if (st === 'long' || st === 'streak') { box(head, 0, HH * 0.25, -HD / 2 - 0.03, HW + 0.06, HH * 0.9, 0.1, hair); for (const s of [-1, 1]) box(head, s * (HW / 2 + 0.03), HH * 0.3, -0.06, 0.06, HH * 0.8, HD * 0.7, hair); }
  if (st === 'streak') box(head, 0.12, HH + 0.06, 0.02, 0.14, 0.13, HD + 0.05, o.hairTint || '#14a3a0');
  if (st === 'bun') { box(head, 0, HH + 0.14, -0.14, 0.24, 0.2, 0.22, hair); }
  if (st === 'curly') for (const [x, z] of [[-0.2, 0.12], [0.2, 0.12], [0, -0.1], [-0.24, -0.16], [0.24, -0.16], [0, 0.15]]) box(head, x, HH + 0.08, z, 0.2, 0.15, 0.2, hair);
  if (st === 'plaits') for (const s of [-1, 1]) { box(head, s * 0.33, HH * 0.1, -0.06, 0.1, 0.42, 0.1, hair); box(head, s * 0.33, -0.15, -0.06, 0.12, 0.06, 0.12, '#f0705a'); }
  if (o.cap) { box(head, 0, HH + 0.1, -0.01, HW + 0.06, 0.14, HD + 0.05, o.cap); box(head, 0, HH + 0.05, HD / 2 + 0.11, HW * 0.75, 0.04, 0.22, o.cap); }
  if (o.headset) { box(head, 0, HH + 0.13, 0, 0.06, 0.05, HD + 0.08, '#2a2f3c'); for (const s of [-1, 1]) box(head, s * (HW / 2 + 0.05), HH * 0.52, 0, 0.06, 0.18, 0.16, '#2a2f3c'); box(head, -HW / 2 - 0.04, HH * 0.3, 0.16, 0.03, 0.03, 0.2, '#2a2f3c'); }
  // an unseen box round the whole person, for the pointer
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.9 * k, 2.1 * k, 0.7 * k), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 1.05 * k; root.add(hit);
  const me = { root, body, torso, head, face, hit, L, R, LA, RA, name: o.name || '', k, look0: o };
  hit.userData.who = me;
  // ---- moving ----
  let feelNow = o.feel || 'smile', posed = 'stand', lookAt = null, waveT = 0, clapT = 0, cheerT = 0, rubT = 0, bouncing = false, pokeT = 0, walker = null, phase = hash(k * 13, skin.length) * 6, talkT = 0;
  const holdArm = (A, x, z = 0) => { A.g.rotation.x = x; A.g.rotation.z = z; };
  me.feel = (f) => { if (!f || f === feelNow) return me; feelNow = f; faceMat.map = faceTex(skin, f, o); faceMat.needsUpdate = true; return me; };
  me.feeling = () => feelNow;
  me.pose = (p) => { posed = p; return me; };
  me.look = (p) => { lookAt = p ? new THREE.Vector3(...p) : null; return me; };
  me.face = (a) => { root.rotation.y = a; return me; };
  me.at = (x, y, z) => { root.position.set(x, y, z); return me; };
  me.wave = (s = 2) => { waveT = s; return me; }; me.clap = (s = 2) => { clapT = s; return me; }; me.cheer = (s = 2) => { cheerT = s; return me; }; me.rub = (s = 3) => { rubT = s; return me; };
  me.talk = (s = 1.5) => { talkT = s; return me; };
  me.bounce = (on = true) => { bouncing = on; return me; };
  me.band = (c) => { if (bandMesh) bandMesh.material = G(c, 1.5); return me; };
  me.hold = (obj, hand = 'R') => { (hand === 'L' ? LA : RA).holdAt.add(obj); return obj; };
  me.poke = () => { pokeT = 1.2; me.wave(1.2); return me; };
  me.walk = (pts, speed = 1.1, loop = false) => { walker = { pts: pts.map(([x, z]) => new THREE.Vector2(x, z)), i: 0, speed, loop }; root.position.x = pts[0][0]; root.position.z = pts[0][1]; return me; };
  me.stop = () => { walker = null; return me; };
  me.walking = () => !!walker;
  const v = new THREE.Vector3(), q = new THREE.Vector3();
  me.tick = (t, dt) => { const tt = t + phase; let swing = 0;
    if (walker) { const p = walker.pts[walker.i + 1]; if (!p) { if (walker.loop) { walker.pts.reverse(); walker.i = 0; } else walker = null; }
      else { const dx = p.x - root.position.x, dz = p.y - root.position.z, d = Math.hypot(dx, dz), st = walker.speed * dt; if (d <= st) { root.position.x = p.x; root.position.z = p.y; walker.i++; } else { root.position.x += dx / d * st; root.position.z += dz / d * st; const want = Math.atan2(dx, dz); let da = want - root.rotation.y; da = Math.atan2(Math.sin(da), Math.cos(da)); root.rotation.y += da * Math.min(1, dt * 8); } swing = Math.sin(tt * 7.5 * walker.speed); } }
    // legs and arms
    if (posed === 'sit') { L.rotation.x = R.rotation.x = -1.45; body.position.y = -0.42 * k; } else { L.rotation.x = swing * 0.55; R.rotation.x = -swing * 0.55; body.position.y = bouncing ? Math.abs(Math.sin(tt * 6)) * 0.12 * k : Math.sin(tt * 1.7) * 0.008; }
    let la = swing * 0.45, ra = -swing * 0.45, lz = 0.05, rz = -0.05;
    if (posed === 'hold') { ra = -1.1; } if (posed === 'holdBoth') { la = ra = -1.05; lz = 0.2; rz = -0.2; } if (posed === 'point') { ra = -1.45; rz = -0.25; } if (posed === 'stick') { ra = -0.35; rz = -0.12; } if (posed === 'hips') { lz = 0.55; rz = -0.55; la = ra = -0.2; } if (posed === 'up') { la = ra = -2.9; }
    if (posed === 'clipboard') { la = -1.0; lz = 0.25; } if (posed === 'radio') { la = -2.4; lz = 0.35; }
    if (waveT > 0) { waveT -= dt; ra = -2.7; rz = -0.3 + Math.sin(tt * 12) * 0.35; }
    if (clapT > 0) { clapT -= dt; la = ra = -1.25; const c = Math.abs(Math.sin(tt * 11)); lz = 0.55 - c * 0.5; rz = -0.55 + c * 0.5; }
    if (cheerT > 0) { cheerT -= dt; la = ra = 0; lz = 3.28 + Math.sin(tt * 9) * 0.08; rz = -lz; /* (the review's repair) straight up beside the head, never over the face */ body.position.y = Math.abs(Math.sin(tt * 7)) * 0.16 * k; }
    if (rubT > 0) { rubT -= dt; ra = -0.3; rz = 0.1; L.rotation.x = -0.6 + Math.sin(tt * 8) * 0.1; }
    holdArm(LA, la, lz); holdArm(RA, ra, rz);
    // the head turns towards what the person is looking at, within a comfortable range, and breathes a little
    if (lookAt) { head.getWorldPosition(v); q.copy(lookAt).sub(v); const yaw = Math.atan2(q.x, q.z) - root.getWorldQuaternion(new THREE.Quaternion()).y * 0 - root.rotation.y; let a = Math.atan2(Math.sin(yaw), Math.cos(yaw)); a = Math.max(-1.0, Math.min(1.0, a)); head.rotation.y += (a - head.rotation.y) * Math.min(1, dt * 6); const pitch = -Math.atan2(q.y, Math.hypot(q.x, q.z)); head.rotation.x += (Math.max(-0.4, Math.min(0.35, pitch)) - head.rotation.x) * Math.min(1, dt * 6); }
    else { head.rotation.y *= 1 - Math.min(1, dt * 4); head.rotation.x *= 1 - Math.min(1, dt * 4); }
    if (pokeT > 0) { pokeT -= dt; head.rotation.z = Math.sin(pokeT * 9) * 0.08; } else head.rotation.z = 0;
    if (talkT > 0) { talkT -= dt; const open = Math.sin(tt * 14) > 0; const want = open ? 'talk' : feelNow; faceMat.map = faceTex(skin, want, o); }
    else if (faceMat.map !== faceTex(skin, feelNow, o)) faceMat.map = faceTex(skin, feelNow, o);
  };
  if (o.pose) me.pose(o.pose);
  return me; }

// ---- the named people -----------------------------------------------------------------------------------------------------------------------------
export const NAMED = {
  marlo: { name: 'Marlo', k: 1.02, skin: SKINS[2], hair: HAIRS[0], style: 'curly', shirt: '#2f5fb8', legs: '#33384a', shoes: '#3a2a20', vest: 'crew', headset: true, band: false, pose: 'clipboard' },
  pia: { name: 'Pia', k: 0.97, skin: SKINS[4], hair: HAIRS[3], style: 'long', shirt: '#2f5fb8', legs: '#2b3a55', shoes: '#2a2a33', vest: 'crew', band: false, lash: true },
  ines: { name: 'Ines', k: 0.93, skin: SKINS[1], hair: HAIRS[6], style: 'bun', shirt: '#f4e6d0', cardigan: '#7b52c9', legs: '#4a4a58', shoes: '#5a3a2a', glasses: true, pose: 'stick', lash: true },
  tariq: { name: 'Tariq', k: 0.72, skin: SKINS[3], hair: HAIRS[4], style: 'short', shirt: '#4fae3e', legs: '#1f2a44', shoes: '#f4f4f4' },
  wren: { name: 'Wren', k: 0.68, skin: SKINS[0], hair: HAIRS[5], style: 'plaits', shirt: '#f6ecd6', dungarees: '#2f5fb8', legs: '#2f5fb8', shoes: '#7a3a2a', lash: true },
  bo: { name: 'Bo', k: 0.56, skin: SKINS[0], hair: HAIRS[5], style: 'short', shirt: '#14a3a0', legs: '#f0705a', shoes: '#2a2a33', cap: '#f0705a' },
  luna: { name: 'Luna Loop', k: 0.99, skin: SKINS[5], hair: HAIRS[4], style: 'streak', hairTint: '#14a3a0', shirt: '#262a3a', jacket: 'silver', legs: '#262a3a', shoes: '#d8dde6', band: false, lash: true },
  badger1: { name: 'a Brass Badger', k: 1.0, skin: SKINS[1], hair: HAIRS[0], style: 'short', stripes: true, legs: '#1e1e26', shoes: '#1e1e26', band: false },
  badger2: { name: 'a Brass Badger', k: 0.97, skin: SKINS[3], hair: HAIRS[4], style: 'bun', stripes: true, legs: '#1e1e26', shoes: '#1e1e26', band: false },
  badger3: { name: 'a Brass Badger', k: 1.03, skin: SKINS[0], hair: HAIRS[2], style: 'curly', stripes: true, legs: '#1e1e26', shoes: '#1e1e26', band: false, beard: '#8a5a2e' },
  badger4: { name: 'a Brass Badger', k: 0.95, skin: SKINS[2], hair: HAIRS[1], style: 'long', stripes: true, legs: '#1e1e26', shoes: '#1e1e26', band: false },
};
export function named(parent, n, extra = {}) { const p = person(parent, { ...NAMED[n], ...extra }); p.id = n;
  if (n === 'marlo') { const cb = group(null); box(cb, 0, -0.1, 0.12, 0.42, 0.56, 0.04, '#8a5a32'); box(cb, 0, -0.08, 0.145, 0.36, 0.46, 0.01, '#fbf8f0'); box(cb, 0, 0.17, 0.15, 0.14, 0.06, 0.03, '#9aa2b0'); cb.rotation.x = -0.4; p.clipboard = p.hold(cb, 'L'); }
  if (n === 'pia') { const r = group(p.torso, 0.24, 0.66, 0.12); box(r, 0, 0.08, 0, 0.12, 0.22, 0.08, '#2a2f3c'); box(r, 0.03, 0.26, 0, 0.02, 0.16, 0.02, '#2a2f3c'); p.radio = r; const torch = box(p.torso, -0.32, 0.02, 0.14, 0.08, 0.2, 0.08, '#3a3f4c'); p.torch = torch; }
  if (n === 'ines') { const s = group(null); cyl(s, 0, -0.5, 0.0, 0.03, 0.03, 1.1, '#6b4a2a', 6); box(s, 0, 0.04, 0.06, 0.06, 0.06, 0.18, '#6b4a2a'); p.stick = p.hold(s, 'R'); }
  if (n === 'tariq') { const b = group(null); ball(b, 0, -0.12, 0.12, 0.2, M('#fbf8f0'), 10); ball(b, 0.08, -0.06, 0.27, 0.06, M('#1e1e26'), 6); p.ball = p.hold(b, 'L'); }
  if (n === 'bo') { const tok = group(null); cyl(tok, 0, -0.04, 0.06, 0.09, 0.09, 0.03, G('#c8a07a', 1.0), 12).rotation.x = Math.PI / 2; p.token = p.hold(tok, 'R'); }
  return p; }
// a festival visitor. Visitors are of every age, and each wears a wristband
const OUTFITS = ['#3f78b5', '#c8743f', '#4fae3e', '#7b52c9', '#14a3a0', '#d8483a', '#5a6a8a', '#e8dcc8', '#a2553a', '#2f5fb8', '#f0705a', '#8fb0d8'];
export function visitor(parent, i, extra = {}) { const r = (n) => hash(i * 7.3 + n, n * 3.1); const kid = r(1) < 0.3;
  return person(parent, { k: kid ? 0.58 + r(2) * 0.16 : 0.9 + r(2) * 0.14, skin: SKINS[Math.floor(r(3) * SKINS.length)], hair: HAIRS[Math.floor(r(4) * (HAIRS.length - (kid ? 1 : 0)))], style: ['short', 'long', 'bun', 'curly', 'plaits', 'short', 'long'][Math.floor(r(5) * 7)],
    shirt: OUTFITS[Math.floor(r(6) * OUTFITS.length)], legs: ['#2b3a55', '#4a4a58', '#33384a', '#6a4a3a', '#3a5a4a'][Math.floor(r(7) * 5)], cap: r(8) < 0.2 ? OUTFITS[Math.floor(r(9) * OUTFITS.length)] : null, glasses: r(10) < 0.15, feel: 'smile', ...extra }); }

// ---- Crumbs, the crew's small dog, in a crew vest of his own ----------------------------------------------------------------------------------------
export function dog(parent) { const root = group(parent), body = group(root), fur = '#c98a52', dark = '#7a4a2a';
  box(body, 0, 0.36, 0, 0.34, 0.28, 0.62, fur); box(body, 0, 0.38, 0.02, 0.36, 0.2, 0.4, '#f0705a'); box(body, 0, 0.47, 0.02, 0.37, 0.04, 0.4, '#fbf6ec');
  const head = group(body, 0, 0.56, 0.34); box(head, 0, 0.06, 0, 0.3, 0.28, 0.28, fur); box(head, 0, 0.0, 0.18, 0.18, 0.14, 0.14, '#e8c09a'); box(head, 0, 0.04, 0.26, 0.07, 0.06, 0.03, INK);
  for (const s of [-1, 1]) { box(head, s * 0.08, 0.12, 0.145, 0.05, 0.06, 0.01, INK); box(head, s * 0.16, 0.2, -0.04, 0.07, 0.16, 0.1, dark); }
  const legs = []; for (const [x, z] of [[-0.11, 0.22], [0.11, 0.22], [-0.11, -0.22], [0.11, -0.22]]) { const l = group(body, x, 0.26, z); box(l, 0, -0.12, 0, 0.09, 0.26, 0.09, fur); legs.push(l); }
  const tail = group(body, 0, 0.44, -0.3); box(tail, 0, 0.08, -0.04, 0.06, 0.2, 0.06, fur);
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 0.9), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 0.4; root.add(hit);
  let wagT = 0, spinT = 0, sitting = true; const me = { root, head, hit, name: 'Crumbs' }; hit.userData.who = me;
  me.wag = (s = 1.5) => { wagT = s; return me; }; me.spin = () => { spinT = 0.7; wagT = 1.5; return me; }; me.sit = (on = true) => { sitting = on; return me; };
  me.at = (x, y, z) => { root.position.set(x, y, z); return me; }; me.face = (a) => { root.rotation.y = a; return me; }; me.poke = () => me.spin();
  me.tick = (t, dt) => { tail.rotation.z = Math.sin(t * (wagT > 0 ? 22 : 4)) * (wagT > 0 ? 0.7 : 0.25); if (wagT > 0) wagT -= dt;
    if (spinT > 0) { spinT -= dt; body.rotation.y = (1 - spinT / 0.7) * Math.PI * 2; } else body.rotation.y = 0;
    if (sitting) { legs[2].rotation.x = legs[3].rotation.x = -1.0; body.rotation.x = -0.28; body.position.y = -0.06; } else { legs.forEach((l) => (l.rotation.x = 0)); body.rotation.x = 0; body.position.y = 0; }
    head.rotation.z = Math.sin(t * 0.9) * 0.06; };
  return me; }
