// Tip, the festival's guide machine, and the Tip posts (DIRECTION.md section 4, "The machines", and section 3, "How the child sees Tip's thinking").
// Tip is the size of a child (1.42 units): a round cream-white body with coral trim on one ball wheel, a screen for a face with two big eyes and a mouth,
// three signpost arms on its head, five glass jars on its chest with the kinds' picture signs under them, the festival's emblem below them, and a horn
// (the megaphone) that folds out of its back. It is eager and friendly, and its eyes follow the pointer when it is not working.
//   tipBot(parent, { emblem })  gives back { root, hit, jars, setJars(j, bounce), jarTop(kind) -> Vector3, jarHit(kind), ring(kind, on), point(angles | target),
//                                 spin(), sing(), megaphone(open 0..1), eyes(dx, dy), mood('happy' | 'plain' | 'think'), emblem(name), roll(x, z), tick(t, dt) }
//   tipPost(parent)             a plain copy of Tip's three signpost arms on a pole: { root, point(angles | target), tick }
// The jars hold marbles as the record says: the number of marbles drawn in each jar always equals the number given to setJars().
import { THREE, M, G, box, cyl, ball, group, T, hash, woodMat } from './mats.js';
import { KINDS, KIND, EMBLEM_COLOUR } from './layout.js';
import { SIGN, EMBLEM, drawPath } from './signs.js';

const CREAMW = '#f7f1e4', CORAL = '#f0705a';
const signTex = new Map();
const kindTex = (kind) => { if (!signTex.has(kind)) signTex.set(kind, T((x, w, h) => { x.fillStyle = '#fbf6ec'; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, 14); x.fill(); drawPath(x, SIGN[KIND[kind].sign], 14, 14, w - 28, KIND[kind].colour); }, 96, 96)); return signTex.get(kind); };
const embTex = new Map();
export const emblemTex = (name, bg = '#fbf6ec', ring = '#f0705a') => { const k = name + bg + ring; if (!embTex.has(k)) embTex.set(k, T((x, w, h) => { x.fillStyle = ring; x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 2, 0, 7); x.fill(); x.fillStyle = bg; x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 12, 0, 7); x.fill(); drawPath(x, EMBLEM[name], w * 0.2, h * 0.2, w * 0.6, EMBLEM_COLOUR[name]); }, 128, 128)); return embTex.get(k); };
const plainDisc = () => T((x, w, h) => { x.fillStyle = '#f0705a'; x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 2, 0, 7); x.fill(); x.fillStyle = '#fbf6ec'; x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 12, 0, 7); x.fill(); }, 128, 128);
const eyeTex = (kind) => T((x, w, h) => { x.fillStyle = '#9ff6ec'; if (kind === 'happy') { x.strokeStyle = '#9ff6ec'; x.lineWidth = 14; x.lineCap = 'round'; x.beginPath(); x.arc(w / 2, h * 0.62, w * 0.3, Math.PI * 1.1, Math.PI * 1.9); x.stroke(); } else { x.beginPath(); x.roundRect(w * 0.18, h * 0.12, w * 0.64, h * 0.76, 26); x.fill(); x.fillStyle = '#ffffff'; x.beginPath(); x.arc(w * 0.62, h * 0.32, w * 0.12, 0, 7); x.fill(); } }, 64, 80);
const mouthTex = (kind) => T((x, w, h) => { x.strokeStyle = '#9ff6ec'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); if (kind === 'sing') { x.fillStyle = '#9ff6ec'; x.ellipse(w / 2, h / 2, 16, 14, 0, 0, 7); x.fill(); } else if (kind === 'plain') { x.moveTo(w * 0.3, h / 2); x.lineTo(w * 0.7, h / 2); x.stroke(); } else { x.arc(w / 2, h * 0.15, w * 0.3, Math.PI * 0.2, Math.PI * 0.8); x.stroke(); } }, 96, 48);

// one signpost arm: a pale board with a pointed end, painted coral, teal or violet
function arm(parent, colour, len) { const g = group(parent); const b = box(g, len / 2, 0, 0, len, 0.13, 0.04, woodMat('#e8d2a8')); const tip = new THREE.Mesh(new THREE.CylinderGeometry(0, 0.1, 0.14, 3), woodMat('#e8d2a8')); tip.rotation.z = -Math.PI / 2; tip.rotation.y = Math.PI / 2; tip.position.set(len + 0.05, 0, 0); tip.scale.set(1, 1, 0.3); g.add(tip); box(g, len * 0.55, 0, 0.022, len * 0.7, 0.05, 0.01, colour, { shadow: false }); box(g, len * 0.55, 0, -0.022, len * 0.7, 0.05, 0.01, colour, { shadow: false }); return g; }
function arms(parent, y, len = 0.5) { const pole = group(parent, 0, y, 0); cyl(pole, 0, 0.36, 0, 0.03, 0.03, 0.72, '#8a6a4a', 6); const A = ['#f0705a', '#14a3a0', '#7b52c9'].map((c, i) => { const p = group(pole, 0, 0.28 + i * 0.18, 0); arm(p, c, len); return p; }); ball(pole, 0, 0.78, 0, 0.06, CORAL, 8); return { pole, A }; }

export function tipBot(parent, o = {}) {
  const root = group(parent), body = group(root);
  // the ball wheel with its coral trim
  const wheel = ball(body, 0, 0.2, 0, 0.2, M('#e9e3d6'), 16); const trim = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.03, 8, 24), M(CORAL)); trim.position.set(0, 0.2, 0); trim.rotation.y = Math.PI / 2; body.add(trim);
  // the round body
  const shell = ball(body, 0, 0.72, 0, 0.5, M(CREAMW), 24); shell.scale.set(1.0, 0.86, 0.78);
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.035, 8, 32), M(CORAL)); belt.rotation.x = Math.PI / 2; belt.scale.set(1, 0.78, 1); belt.position.y = 0.5; body.add(belt);
  // the jar shelf on the chest: a cream panel, five glass tubes, and each kind's picture sign under its jar
  const shelf = group(body, 0, 0.5, 0.36); box(shelf, 0, 0.33, -0.02, 0.98, 0.82, 0.1, M('#fbf6ec')); box(shelf, 0, -0.06, 0.04, 0.98, 0.06, 0.1, M(CORAL));
  const JW = 0.15, JH = 0.6, glass = new THREE.MeshLambertMaterial({ color: '#dff4f4', transparent: true, opacity: 0.32, depthWrite: false, emissive: new THREE.Color('#bfe8ea'), emissiveIntensity: 0.15 });
  const jars = {}, marbleGeo = new THREE.SphereGeometry(0.036, 10, 8);
  KINDS.forEach((kind, i) => { const x = (i - 2) * 0.19, jg = group(shelf, x, 0.04, 0.08);
    const tube = cyl(jg, 0, JH / 2, 0, JW / 2, JW / 2, JH, glass, 16, { shadow: false, open: true }); tube.renderOrder = 2;
    cyl(jg, 0, 0.012, 0, JW / 2 + 0.008, JW / 2 + 0.008, 0.024, M('#c9b48a'), 16); const rim = cyl(jg, 0, JH, 0, JW / 2 + 0.012, JW / 2 + 0.012, 0.03, M('#c9b48a'), 16);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.13), new THREE.MeshLambertMaterial({ map: kindTex(kind) })); sign.position.set(0, -0.12, 0.03); jg.add(sign);
    const ringM = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.012, 6, 28), G('#3fe0d0', 1.8)); ringM.position.set(0, JH / 2, 0.09); ringM.scale.set(1, 3.0, 1); ringM.visible = false; jg.add(ringM);
    const hit = new THREE.Mesh(new THREE.BoxGeometry(0.18, JH + 0.2, 0.2), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = JH / 2 - 0.05; jg.add(hit);
    jars[kind] = { g: jg, tube, rim, sign, ring: ringM, hit, marbles: [], n: 0, bounce: 0 }; hit.userData.jar = kind; });
  const marbleMat = (kind) => M(KIND[kind].colour, { emissive: [KIND[kind].colour, 0.25] });
  // the place of the k-th marble in a jar: two staggered columns, so that 9 marbles fill a jar to the brim
  const slot = (k) => new THREE.Vector3((k % 2 ? 0.026 : -0.026), 0.05 + k * 0.058, (k % 2 ? 0.012 : -0.012));
  function setJar(kind, n) { const J = jars[kind]; n = Math.max(0, Math.min(10, n | 0)); while (J.marbles.length < n) { const m = new THREE.Mesh(marbleGeo, marbleMat(kind)); m.position.copy(slot(J.marbles.length)); m.castShadow = false; J.g.add(m); J.marbles.push(m); } while (J.marbles.length > n) J.g.remove(J.marbles.pop()); J.n = n; }
  // the emblem below the jars; plain cream until the child chooses one
  const embMat = new THREE.MeshLambertMaterial({ map: o.emblem ? emblemTex(o.emblem) : plainDisc() }); const emb = new THREE.Mesh(new THREE.CircleGeometry(0.15, 32), embMat); emb.position.set(0, 0.28, 0.4); body.add(emb);
  // the neck and the screen head
  cyl(body, 0, 1.1, 0, 0.08, 0.1, 0.16, '#d6cfc0', 8);
  const headG = group(body, 0, 1.17, 0); box(headG, 0, 0.2, 0, 0.66, 0.42, 0.34, M(CREAMW)); box(headG, 0, 0.2, 0.17, 0.56, 0.32, 0.02, M('#1e2a3a')); for (const s of [-1, 1]) box(headG, s * 0.35, 0.2, 0, 0.06, 0.18, 0.18, M(CORAL));
  const eyeOpen = eyeTex('open'), eyeHappy = eyeTex('happy'), eyeMats = [0, 1].map(() => new THREE.MeshBasicMaterial({ map: eyeOpen, transparent: true, color: new THREE.Color(1.5, 1.5, 1.5) }));
  const eyes = [-1, 1].map((s, i) => { const e = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.14), eyeMats[i]); e.position.set(s * 0.12, 0.24, 0.182); headG.add(e); return e; });
  const mouthT = { smile: mouthTex('smile'), plain: mouthTex('plain'), sing: mouthTex('sing') }, mouthMat = new THREE.MeshBasicMaterial({ map: mouthT.smile, transparent: true, color: new THREE.Color(1.5, 1.5, 1.5) });
  const mouth = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.08), mouthMat); mouth.position.set(0, 0.1, 0.182); headG.add(mouth);
  // three signpost arms on the head
  const sp = arms(headG, 0.4, 0.42);
  // the megaphone: a coral horn folded flat against the back; open(1) swings it up over Tip's head
  const megaG = group(body, 0, 0.95, -0.34); const horn = group(megaG, 0, 0, 0); const hornM = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.06, 0.5, 16, 1, true), M(CORAL, { side: true })); hornM.position.y = 0.25; horn.add(hornM); const bell = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.025, 6, 20), M('#fbf6ec')); bell.rotation.x = Math.PI / 2; bell.position.y = 0.5; horn.add(bell); cyl(horn, 0, -0.04, 0, 0.07, 0.07, 0.1, '#2a2f3c', 8);
  horn.rotation.x = -Math.PI * 0.94;
  const hit = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.9, 0.95), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 0.95; root.add(hit);
  const me = { root, body, head: headG, hit, jars, name: 'Tip' }; hit.userData.who = me;
  let spinT = 0, singT = 0, megaWant = 0, mega = 0, eyeWant = [0, 0], eye = [0, 0], blinkT = 2 + Math.random() * 3, moodNow = 'happy', armWant = [0.4, -0.3, 1.1], armNow = [0.4, -0.3, 1.1], roll = null;
  me.setJars = (j, bounce = false) => { for (const k of KINDS) { const before = jars[k].n; setJar(k, j[k] || 0); if (bounce && before !== jars[k].n) jars[k].bounce = 0.4; } return me; };
  me.count = () => Object.fromEntries(KINDS.map((k) => [k, jars[k].n]));
  me.jarTop = (kind) => jars[kind].g.localToWorld(slot(Math.min(9, jars[kind].n)).clone());
  me.jarHit = (kind) => jars[kind].hit;
  me.ring = (kind, on = true) => { if (kind === 'all') { for (const k of KINDS) jars[k].ring.visible = on; } else jars[kind].ring.visible = on; return me; };
  me.emblem = (name) => { embMat.map = name ? emblemTex(name) : plainDisc(); embMat.needsUpdate = true; return me; };
  // point: three angles in radians for the three arms (0 is to Tip's right, turning anticlockwise seen from above), or a world target [x, z] for all three
  me.point = (p) => { if (Array.isArray(p) && p.length === 2) { const v = new THREE.Vector3(); sp.pole.getWorldPosition(v); const a = Math.atan2(-(p[1] - v.z), p[0] - v.x) - root.rotation.y; armWant = [a, a, a]; } else armWant = p.slice(); return me; };
  me.spin = () => { spinT = 0.9; singT = 0.9; return me; }; me.sing = (s = 0.9) => { singT = s; return me; };
  me.megaphone = (k) => { megaWant = k; return me; };
  me.eyes = (dx, dy) => { eyeWant = [Math.max(-1, Math.min(1, dx)), Math.max(-1, Math.min(1, dy))]; return me; };
  me.mood = (m) => { moodNow = m; return me; };
  me.at = (x, y, z) => { root.position.set(x, y, z); return me; }; me.face = (a) => { root.rotation.y = a; return me; };
  me.roll = (x, z, speed = 1.4) => { roll = { x, z, speed }; return me; };
  me.poke = () => me.spin();
  me.tick = (t, dt) => {
    if (roll) { const dx = roll.x - root.position.x, dz = roll.z - root.position.z, d = Math.hypot(dx, dz), st = roll.speed * dt; if (d <= st) { root.position.x = roll.x; root.position.z = roll.z; roll = null; } else { root.position.x += dx / d * st; root.position.z += dz / d * st; wheel.rotation.x += st / 0.2; } }
    body.position.y = Math.sin(t * 2.1) * 0.012; body.rotation.z = Math.sin(t * 1.3) * 0.012;
    if (spinT > 0) { spinT -= dt; sp.pole.rotation.y = (1 - spinT / 0.9) * Math.PI * 2; } else sp.pole.rotation.y = 0;
    for (let i = 0; i < 3; i++) { let d = armWant[i] - armNow[i]; d = Math.atan2(Math.sin(d), Math.cos(d)); armNow[i] += d * Math.min(1, dt * 5); sp.A[i].rotation.y = armNow[i] + Math.sin(t * 1.1 + i) * 0.03; }
    mega += (megaWant - mega) * Math.min(1, dt * 4); horn.rotation.x = -Math.PI * 0.94 + mega * Math.PI * 0.72; megaG.position.y = 0.95 + mega * 0.25;
    eye[0] += (eyeWant[0] - eye[0]) * Math.min(1, dt * 8); eye[1] += (eyeWant[1] - eye[1]) * Math.min(1, dt * 8);
    blinkT -= dt; const blink = blinkT < 0.12 ? 0.15 : 1; if (blinkT < 0) blinkT = 2.5 + Math.random() * 3;
    eyes.forEach((e, i) => { e.position.x = (i ? 0.12 : -0.12) + eye[0] * 0.04; e.position.y = 0.24 + eye[1] * 0.025; e.scale.y = blink; eyeMats[i].map = moodNow === 'happy' && singT <= 0 ? eyeOpen : moodNow === 'joy' ? eyeHappy : eyeOpen; });
    if (singT > 0) { singT -= dt; mouthMat.map = mouthT.sing; mouth.scale.y = 0.8 + Math.abs(Math.sin(t * 18)) * 0.6; } else { mouthMat.map = moodNow === 'plain' || moodNow === 'think' ? mouthT.plain : mouthT.smile; mouth.scale.y = 1; }
    for (const k of KINDS) { const J = jars[k]; if (J.bounce > 0) { J.bounce -= dt; J.g.position.y = 0.04 + Math.sin(J.bounce / 0.4 * Math.PI) * 0.04; } else J.g.position.y = 0.04; if (J.ring.visible) J.ring.material.color.setScalar(1.2 + 0.5 * Math.sin(t * 4)).multiply(new THREE.Color('#3fe0d0')); } };
  me.setJars(o.jars || {});
  return me; }

// the Tip posts: plain copies of Tip's signpost arms on poles at the path junctions
export function tipPost(parent) { const root = group(parent); cyl(root, 0, 1.2, 0, 0.07, 0.09, 2.4, woodMat('#b08a5a'), 8); box(root, 0, 0.06, 0, 0.36, 0.12, 0.36, '#8a6a4a'); const sp = arms(root, 2.0, 0.7);
  let want = [0.4, 2.3, -1.6], now = want.slice(); const me = { root, hit: null, name: 'a Tip post' };
  me.point = (p) => { if (Array.isArray(p) && p.length === 2) { const v = new THREE.Vector3(); root.getWorldPosition(v); const a = Math.atan2(-(p[1] - v.z), p[0] - v.x); want = [a, a, a]; } else want = p.slice(); return me; };
  me.wiggle = () => { now = now.map((a, i) => a + (i % 2 ? 0.5 : -0.5)); return me; }; me.poke = me.wiggle;
  me.tick = (t, dt) => { for (let i = 0; i < 3; i++) { let d = want[i] - now[i]; d = Math.atan2(Math.sin(d), Math.cos(d)); now[i] += d * Math.min(1, dt * 4); sp.A[i].rotation.y = now[i]; } };
  const hit = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.9, 1.6), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 1.45; root.add(hit); me.hit = hit; hit.userData.who = me;
  return me; }
