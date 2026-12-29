// The five scenes of shoot.html (PART-2-PLAN.md, section 7): the postcard, the cover, the fact's picture, the badge and the invitation to the
// Surprise Party Studio, which is the studio's own room with a full party in it. The figures of the Sun
// Room view and the five boxes of the party cloth are copied from levels/5-surprise-countdown/level.js (SUNSET, sunCloth), which does not export them.
import '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, QS, fit } from '../../../level-kit/stage.js';
import { buildHouse } from '../../house/house.js';
import { buildFolk } from '../../house/folk.js';
import { CAMERAS, HOURS, PARTY, toWorld } from '../../house/layout.js';
import { cakeBox } from '../../levels/1-cake-smuggler/props.js';
import { makeStudio, sampleWorld, confetti } from '../../levels/7-party-studio/core.js';

const V = (a) => new THREE.Vector3(...a), W = (e, s, y = 0) => V(toWorld(e, s, y)), TEAL = PARTY.teal, mat = (c) => new THREE.MeshLambertMaterial({ color: c });
const box = (g, w, h, d, x, y, z, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof c === 'string' ? mat(c) : c); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
let s;

function postcard() {
  s = newScene(60); const house = buildHouse(s, { hour: HOURS.party, open: 'whole', colour: 'teal' }), folk = buildFolk(house.root, { colour: 'teal' });
  const eye = W(25.0, 25.4, 1.5), at = W(25.45, 33.0, 2.4); Object.assign(s, { eye: eye.toArray(), at: at.toArray(), fov: +(QS.get('fov') || 42), still: true, minAspect: 1 });
  house.slideBookcase(1, 0); if (house.van) house.van.visible = false;
  house.dress({ bunting: true, balloons: true, plates: true, lanterns: true, cake: 10, candles: true });
  // the chairs are away, the bunting hangs a little higher, the cake is at the table's east end, and the cloth hangs to the floor (level 5)
  const tb = house.things.partyTable; for (const c of tb.children) if (c.isGroup) c.visible = false;
  const [bunting, balloons, , lanterns] = house.party.children; bunting.position.y = 0.9; lanterns.position.set(1.75, 1.1, -3.4);   // the row of lanterns hangs behind the people, in the night windows, so that at least four are in the picture and none crosses a face
  const a = W(21.5, 32.4), b = W(31.5, 32.4), hide = (QS.get('hide') || '').split(',').filter(Boolean).map(Number); balloons.children.forEach((q, i) => { q.visible = !(q.position.x > a.x && q.position.x < b.x && q.position.z > a.z) && !hide.includes(i); });
  const cakeY = house.cake.root.position.y, c = W(28.0, 31.0); house.cake.root.position.set(c.x, cakeY, c.z);
  const cloth = new THREE.Group(), white = mat('#fbf6ec'), band = mat(TEAL), add = (e0, e1, s0, s1, y0, y1, m) => { const p = W(e0, s0, y0), q = W(e1, s1, y1); box(cloth, Math.abs(q.x - p.x), y1 - y0, Math.abs(q.z - p.z), (p.x + q.x) / 2, (y0 + y1) / 2, (p.z + q.z) / 2, m).castShadow = false; };
  add(22.1, 29.9, 30.0, 30.05, 0.04, 1.13, white); add(22.1, 22.15, 30.0, 32.0, 0.04, 1.13, white); add(29.85, 29.9, 30.0, 32.0, 0.04, 1.13, white); add(22.1, 29.9, 29.98, 30.0, 0.66, 0.8, band); cloth.position.y = cakeY - 1.13; house.root.add(cloth);
  for (const l of house.lanternLights) l.intensity = 3; const lamp = new THREE.PointLight('#ffb070', 3.2, 16, 1); lamp.position.copy(W(25, 29.6, 2.8)); s.scene.add(lamp);
  const put = (id, e, sv, dy, pose) => { const p = folk[id]; p.root.scale.setScalar(1.12); p.bigHead(1.7); p.show().atPlan(e, sv, 0, dy); p.face(Math.atan2(eye.x - p.root.position.x, eye.z - p.root.position.z)); p.look(eye); p.pose(pose).expr('laugh').hat(true, TEAL); };
  put('pia', 22.9, 33.0, 0.14, 'out'); put('teddy', 24.3, 33.0, 0.48, 'up'); put('juno', 25.7, 33.0, 0, 'out'); put('leo', 27.1, 33.0, 0.14, 'wave');   // Pia and Leo stand a little higher than in the level, so that their whole faces show
  put('granny', 22.2, 33.9, 0.95, 'up'); put('ravi', 23.6, 33.9, 0.95, 'up'); put('mabel', 25.0, 33.9, 0.95, 'up'); put('okoro', 26.4, 33.9, 0.95, 'up');
  s.tick = (t, dt) => { house.tick(t, dt); folk.tick(t, dt); };
}

function cover() {
  const M = CAMERAS.map, k = 0.86; s = newScene(60); const house = buildHouse(s, { hour: HOURS.map, open: M.open, colour: 'teal' }), folk = buildFolk(house.root, { colour: 'teal' });
  Object.assign(s, { eye: M.eye.map((v, i) => M.at[i] + (v - M.at[i]) * k), at: [M.at[0], M.at[1] + 0.5, M.at[2]], fov: M.fov, still: true, minAspect: 1.7 }); if (s.scene.fog) s.scene.fog.density *= 0.4;
  house.dress({ bunting: true, balloons: false, plates: false, lanterns: false, cake: null, candles: false }); if (house.van) house.van.visible = false;
  const put = (id, e, sv, pose, expr) => folk[id].show().atPlan(e, sv, 0).face(Math.PI * 0.75).pose(pose).expr(expr); put('juno', 28.6, 7.2, 'clip', 'smile'); put('teddy', 45.5, 13.5, 'stand', 'grin'); put('granny', 37.5, 14.5, 'hold', 'smile');
  house.lookAt = folk.juno.root.position.clone().add(new THREE.Vector3(0, 1.4, 0)); s.tick = (t, dt) => { house.tick(t, dt); folk.tick(t, dt); };
}

// a plain table of one colour in soft warm light, for the fact and the badge
function table(colour, o) { s = newScene(6, { haze: 0, sun: o.sun, sunPower: o.sunPower, lightPower: o.lightPower, sunColour: '#fff0d8', skyLight: '#ffffff', groundLight: '#fff2dc', skies: [[colour, colour, colour], [colour, colour, colour], [colour, colour, colour]] });
  s.scene.background = new THREE.Color(colour); const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshBasicMaterial({ color: colour, toneMapped: false })); ground.rotation.x = -Math.PI / 2; s.g.add(ground);
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ color: '#8a6a4a', opacity: o.shade })); shade.rotation.x = -Math.PI / 2; shade.position.y = 0.002; shade.receiveShadow = true; s.g.add(shade); Object.assign(s, { still: true, minAspect: 1, bloom: 0, ao: 0 }); }

function fact() {
  table('#fbf6ec', { sun: [-7, 13, 12], sunPower: 1.7, lightPower: 1.9, shade: 0.28 }); Object.assign(s, { eye: [0.55, 2.7, 9.2], at: [0.55, 1.25, 0], fov: 27 });
  const LW = 3.2, LH = 2.4, lean = -12 * Math.PI / 180;
  // the card behind: cream with a dashed edge, the map pin on its pale ring, three short bars of writing
  const back = new THREE.Group(); back.position.set(1.3, 0.5, -0.42); back.rotation.x = lean; s.g.add(back); box(back, LW, LH, 0.06, 0, LH / 2, 0, '#fdf6ea');
  const dash = (g, x0, y0, x1, y1, c, w, z, n) => { const L = Math.hypot(x1 - x0, y1 - y0), r = Math.atan2(y1 - y0, x1 - x0); for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, m = box(g, L / n * 0.6, w, 0.012, x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, z, c); m.rotation.z = r; m.castShadow = false; } };
  const q = 0.09, X = LW / 2 - q, T = LH - q; dash(back, -X, T, X, T, '#c9a77a', 0.035, 0.036, 19); dash(back, X, q, X, T, '#c9a77a', 0.035, 0.036, 14); dash(back, -X, q, X, q, '#c9a77a', 0.035, 0.036, 19); dash(back, -X, q, -X, T, '#c9a77a', 0.035, 0.036, 14);
  const px = 1.06, py = 1.12, ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 10, 40), mat('#e9c9bd')); ring.position.set(px, py, 0.04); ring.scale.y = 0.5; back.add(ring);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.012, 0.5, 12), mat('#4a3a40')); stem.position.set(px, py + 0.25, 0.08); back.add(stem); const ball = new THREE.Mesh(new THREE.SphereGeometry(0.25, 32, 24), mat('#c43a5a')); ball.position.set(px, py + 0.65, 0.1); ball.castShadow = true; back.add(ball);
  [[0.72, 0.78], [0.56, 0.58], [0.66, 0.38]].forEach(([w, y]) => { box(back, w, 0.09, 0.012, px - 0.36 + w / 2, y, 0.036, '#a9a7a4').castShadow = false; });
  // the photograph: a white card with a picture of flat blocks, the cake of the party and two balloons
  const photo = new THREE.Group(); photo.rotation.x = lean; s.g.add(photo); box(photo, LW, LH, 0.06, 0, LH / 2, 0, '#ffffff'); const flat = (w, h, x, y, z, c) => { box(photo, w, h, 0.02, x, y, z, c).castShadow = false; };
  flat(2.86, 1.98, 0, 1.24, 0.034, '#8fcbf0'); flat(2.86, 0.5, 0, 0.5, 0.04, '#86c95f');
  const cake = new THREE.Group(); cake.position.set(0, 0.5, 0.05); photo.add(cake); const tier = (w, h, y, c) => box(cake, w, h, 0.1, 0, y + h / 2, 0.05, c); tier(1.1, 0.42, 0, '#fbf0dc'); tier(0.82, 0.36, 0.42, '#f6c9d4'); tier(0.56, 0.32, 0.78, '#fbf0dc');
  for (let i = 0; i < 7; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), mat(['#ff7ab0', '#ffffff', '#ffb0d0'][i % 3])); f.position.set(-0.42 + i * 0.14, 0.42, 0.11); cake.add(f); }
  for (const [x, c] of [[-1.0, TEAL], [1.0, '#fdf2e2']]) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.27, 32, 24), mat(c)); b.scale.set(1, 1.18, 0.3); b.position.set(x, 1.72, 0.09); photo.add(b); box(photo, 0.02, 0.62, 0.01, x, 1.1, 0.06, '#f2f2ee').castShadow = false; }
  // the thin dashed line from the pin to the photograph's corner, in front of both cards
  back.updateMatrixWorld(true); photo.updateMatrixWorld(true); const A = back.localToWorld(new THREE.Vector3(px, py + 0.02, 0.16)), B = photo.localToWorld(new THREE.Vector3(LW / 2 - 0.02, LH - 0.02, 0.05)), n = 6;
  for (let i = 0; i < n; i++) { const p = A.clone().lerp(B, (i + 0.2) / n), r = A.clone().lerp(B, (i + 0.8) / n), m = box(s.g, 0.035, 0.035, p.distanceTo(r), 0, 0, 0, '#c43a5a'); m.position.copy(p.clone().add(r).multiplyScalar(0.5)); m.lookAt(r); m.castShadow = false; }
}

function badge() {
  table('#fffdf6', { sun: [-6, 12, 9], sunPower: 1.7, lightPower: 1.8, shade: 0.22 }); const b = cakeBox(s.g, 1), g = b.root, top = 0.55, w = 0.12, H2 = 0.271;
  // the cross of two teal bands and the bow of two teal blocks: the shared box has only a thin pink strip
  const teal = mat(TEAL), dark = mat('#13857b'); box(g, w, 0.012, 0.552, 0, top + 0.006, 0, teal); box(g, 0.552, 0.013, w, 0, top + 0.006, 0, teal);
  for (const sd of [-1, 1]) { box(g, w, 0.056, 0.01, 0, 0.522, sd * (H2 + 0.004), teal); box(g, w, 0.5, 0.01, 0, 0.25, sd * 0.256, teal); box(g, 0.01, 0.056, w, sd * (H2 + 0.004), 0.522, 0, teal); box(g, 0.01, 0.5, w, sd * 0.256, 0.25, 0, teal);
    const m = box(g, 0.17, 0.1, 0.1, sd * 0.1, top + 0.075, 0, teal); m.rotation.z = sd * 0.32; }
  box(g, 0.07, 0.08, 0.11, 0, top + 0.055, 0, dark);
  Object.assign(s, { eye: [-1.35, 1.35, 3.1], at: [0, 0.31, 0], fov: +(QS.get('fov') || 17) });
}

function invite() { const r = makeStudio('teal'); s = r.s; s.minAspect = 1; s.fov = +(QS.get('fov') || 46); r.write(sampleWorld()); s.after = () => confetti(Object.values(r.w.colours).map((c) => PARTY[c]), 3, 0.28); }

({ postcard, cover, fact, badge, invite })[QS.get('shot')]();
let n = 0; const tick = s.tick; s.tick = (t, dt) => { if (tick) tick(t, dt); fit(); n++; if (n === 4 && s.after) s.after(); if (n === 8) window.shotReady = true; };
setScene(s); start();
