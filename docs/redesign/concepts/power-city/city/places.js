// The buildings of Power City in sandstone, copper and glass (DIRECTION.md section 4, "The landmarks" and "The look").
// buildPlaces(parent, o) builds every landmark into a group of its own (so that a level can find, hide or copy one) and gives back
// { groups, clock, beacon, watchRoom, jarHall, lamps, pools, trees, signs, glassRain }. It is called by city.js; a level does not call it.
import { THREE } from '../../level-kit/stage.js';
import { U, Blocks, M, G, childGlow, dotTexture, AMBER } from './mats.js';
import { PLACES, inPlot, toWorld, ridgeStep, TURBINES, CAMERAS, SQ, D } from './layout.js';

const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const STONE = ['#d9b27a', '#dcb886', '#cfa66e', '#e0bd8a', '#d4ab74'], VERDI = '#5fa79a', COPPER = '#c8743f', DARKC = '#7a4428', IRON = '#1d2230';
const roofCol = (i) => (hash(i, 7) > 0.35 ? VERDI : COPPER);

// one sandstone building: a plinth, the walls with windows, a cornice and a stepped copper roof
export function building(b, x, z, w, d, h, o = {}) {
  const i = o.i ?? Math.floor(hash(x, z) * 100), st = o.stone || STONE[i % STONE.length], dist = o.dist || 'workshops';
  b.box('stone', x, z, w + 0.24, d + 0.24, 0, 0.6, '#b8925e', { dist });
  b.box('stone', x, z, w, d, 0, h, st, { dist, win: o.win ?? 1, flood: o.flood || 0 });
  b.box('stone', x, z, w + 0.5, d + 0.5, h, 0.42, '#ead0a2', { dist });
  const rc = o.roofColour || roofCol(i), steps = o.steps ?? 2; let y = h + 0.42;
  if (o.roof === 'pitched') { const along = w >= d; const L = along ? w : d, S = (along ? d : w) / 2 + 0.3, t = 0.35, ang = 0.55;
    for (const s of [-1, 1]) { const g = new THREE.BoxGeometry(along ? L + 0.4 : S * 1.16, t, along ? S * 1.16 : L + 0.4); if (along) g.rotateX(s * ang); else g.rotateZ(-s * ang); g.translate(x + (along ? 0 : s * S * 0.5), y + Math.sin(ang) * S * 0.5, z + (along ? s * S * 0.5 : 0)); b.geo('copper', g, rc); }
    { const tri = new THREE.Shape(); const hw = (along ? d : w) / 2; tri.moveTo(-hw, 0); tri.lineTo(hw, 0); tri.lineTo(0, Math.tan(ang) * hw * 0.98); tri.lineTo(-hw, 0); const pg = new THREE.ExtrudeGeometry(tri, { depth: (along ? w : d) - 0.1, bevelEnabled: false }); pg.translate(0, 0, -((along ? w : d) - 0.1) / 2); if (along) pg.rotateY(Math.PI / 2); pg.translate(x, y, z); b.geo('stone', pg, st, { dist }); }
  } else for (let k = 0; k < steps; k++) { const s = 1 - (k + 1) * 0.2; b.box('copper', x, z, w * s + 0.4, d * s + 0.4, y, 0.9, rc); y += 0.9; }
  // a door on the front, with a warm fanlight
  if (o.door) { const [dx, dz, rot] = o.door; b.box('plain', x + dx, z + dz, 1.2, 0.2, 0.6, 2.0, '#3a2a20', { rot }); b.box('glow', x + dx, z + dz, 1.0, 0.24, 2.6, 0.45, AMBER, { dist, k: 2, rot }); }
  return y;
}
// a tree in blocks: a trunk and three leafy cubes in different greens
const LEAVES = ['#4f8a3a', '#5f9c44', '#3f7a34', '#6aa84a', '#4a8a50'];
export function tree(b, x, z, s = 1, y = 0, i = 0) { b.box('plain', x, z, 0.36 * s, 0.36 * s, y, 1.6 * s, '#6a4a30'); const c = LEAVES[i % LEAVES.length];
  b.box('plain', x, z, 2.4 * s, 2.2 * s, y + 1.4 * s, 1.6 * s, c); b.box('plain', x + 0.2 * s, z - 0.1 * s, 1.7 * s, 1.7 * s, y + 2.8 * s, 1.1 * s, LEAVES[(i + 1) % LEAVES.length]); b.box('plain', x - 0.5 * s, z + 0.4 * s, 1.1 * s, 1.0 * s, y + 2.1 * s, 0.9 * s, LEAVES[(i + 2) % LEAVES.length]); }
// a street lamp of black iron with an amber lantern
export function lamp(b, x, z, dist, y = 0) { b.box('plain', x, z, 0.34, 0.34, y, 0.3, IRON); b.box('plain', x, z, 0.14, 0.14, y, 4.0, IRON); b.box('plain', x, z, 0.5, 0.5, y + 4.0, 0.12, IRON); b.box('glow', x, z, 0.4, 0.4, y + 4.12, 0.55, '#ffc98a', { dist, lamp: 1, k: 3.2 }); b.box('plain', x, z, 0.56, 0.56, y + 4.67, 0.16, IRON); }

export function buildPlaces(parent, o = {}) {
  const groups = {}, lamps = [], trees = [], signs = [];
  const grp = (name) => { const g = new THREE.Group(); g.name = name; parent.add(g); groups[name] = g; return g; };
  const near = (x, z, r = 5) => Object.values(CAMERAS).some((c) => Math.hypot(c.eye[0] - x, c.eye[2] - z) < r && c.eye[1] < 8);
  const used = new Set(), mark = (P) => { for (let c = P.cols[0]; c <= P.cols[1]; c++) for (let r = P.rows[0]; r <= P.rows[1]; r++) used.add(c + ',' + r); };
  for (const k of Object.keys(PLACES)) if (PLACES[k].cols) mark(PLACES[k]);
  for (let c = 7; c <= 27; c++) used.add(c + ',14'); for (let r = 3; r <= 20; r++) used.add('14,' + r); for (let c = 15; c <= 27; c++) used.add(c + ',3'); for (let r = 3; r <= 20; r++) used.add('7,' + r);
  for (let c = 4; c <= 13; c++) used.add(c + ',12'); used.add('13,13'); used.add('17,9'); used.add('17,10'); for (let c = 15; c <= 21; c++) used.add(c + ',8'); used.add('21,15'); used.add('21,16'); used.add('6,15');

  // ---- the Grid Hall -------------------------------------------------------------------------------------------------------------------
  const GH = PLACES.gridHall, gh = grp('gridHall'); let b = new Blocks();
  b.box('stone', GH.x, GH.z, 12.6, 12.6, 0, 0.8, '#b8925e', { dist: 'gridHall' });
  b.box('stone', GH.x, GH.z, 12, 12, 0, 22, '#dcb886', { dist: 'gridHall', win: 3, flood: 1 });
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.box('stone', GH.x + sx * 6, GH.z + sz * 6, 1.4, 1.4, 0, 23.2, '#e6c896', { dist: 'gridHall', flood: 1 });
  for (const y of [8, 15.6]) b.box('stone', GH.x, GH.z, 12.4, 12.4, y, 0.36, '#ecd4a8', { dist: 'gridHall' });
  b.box('copper', GH.x, GH.z, 12.8, 12.8, 22, 1.2, VERDI); b.box('copper', GH.x, GH.z, 11.2, 11.2, 23.2, 1.2, VERDI); b.box('stone', GH.x, GH.z, 10.4, 10.4, 24.4, 1.0, '#e6c896', { dist: 'gridHall' });
  // the great door and its arch
  b.box('plain', GH.x, GH.z2 + 0.05, 3.2, 0.2, 0.8, 4.6, '#4a2c1c'); b.box('glow', GH.x, GH.z2 + 0.12, 2.6, 0.1, 4.6, 0.6, AMBER, { dist: 'gridHall', k: 2.2 }); b.box('stone', GH.x, GH.z2 + 0.2, 4.4, 0.4, 5.4, 0.7, '#ecd4a8', { dist: 'gridHall' });
  // the balcony at height 12, facing south over the canal, with a copper rail
  b.box('stone', GH.x, GH.z2 + 1.4, 11, 2.8, 11.6, 0.4, '#e6c896', { dist: 'gridHall' }); for (let k = 0; k < 4; k++) b.box('stone', GH.x - 4.5 + k * 3, GH.z2 + 1.8, 0.4, 0.4, 10.4, 1.2, '#cfa66e');
  for (let k = 0; k <= 22; k++) b.box('copper', GH.x - 5.4 + k * (10.8 / 22), GH.z2 + 2.7, 0.08, 0.08, 12, 1.1, COPPER); b.box('copper', GH.x, GH.z2 + 2.7, 11, 0.16, 13.1, 0.12, COPPER);
  for (const s of [-1, 1]) for (let k = 0; k <= 5; k++) b.box('copper', GH.x + s * 5.45, GH.z2 + 0.2 + k * 0.5, 0.08, 0.08, 12, 1.1, COPPER), b.box('copper', GH.x + s * 5.45, GH.z2 + 1.4, 0.12, 2.8, 13.1, 0.12, COPPER);
  b.box('plain', GH.x, GH.z2 + 0.08, 4, 0.12, 12, 2.8, '#2a1e18'); b.box('glow', GH.x, GH.z2 + 0.12, 3.4, 0.1, 12.2, 2.4, AMBER, { dist: 'gridHall', k: 1.4 });   // the balcony's doors, lit within
  // the clock's dark face on the south wall, over the doors and under the balcony, so that the square sees it at a child's eye height (QUESTIONS.md)
  b.box('plain', GH.x, GH.z2 + 0.15, 7.6, 0.3, 7.2, 3.4, '#1a1e2c'); b.box('copper', GH.x, GH.z2 + 0.2, 8.0, 0.3, 6.9, 0.3, COPPER); b.box('copper', GH.x, GH.z2 + 0.2, 8.0, 0.3, 10.6, 0.3, COPPER);
  // the Watch Room at the top: glass to east and west, a stone wall to the north, and glass above a low wall to the south
  const WF = 25.4, WT = 30.2, wx1 = GH.x - 5, wx2 = GH.x + 5, wz1 = GH.z - 5, wz2 = GH.z + 5;
  b.box('stone', GH.x, wz1 + 0.25, 10, 0.5, WF, WT - WF, '#e2c28e', { dist: 'gridHall' });
  b.box('stone', GH.x, wz2 - 0.25, 10, 0.5, WF, 1.1, '#e2c28e', { dist: 'gridHall' });
  // (the bars between the panes of the east and west glass are slim, so that the city beyond reads through them; the corners stay thick)
  for (const xx of [wx1, wx2]) { for (let k = 0; k <= 5; k++) { const corner = k === 0 || k === 5; b.box('copper', xx, wz1 + k * 2, corner ? 0.24 : 0.09, corner ? 0.24 : 0.09, WF, WT - WF, COPPER); } b.box('copper', xx, GH.z, 0.12, 10, 28.6, 0.07, COPPER); b.box('copper', xx, GH.z, 0.3, 10, WF, 0.14, DARKC); }   // the east and west glass goes down to the floor
  for (let k = 0; k <= 5; k++) b.box('copper', wx1 + k * 2, wz2, 0.24, 0.24, WF, WT - WF, COPPER);
  b.box('plain', GH.x, GH.z, 10, 10, WF - 0.2, 0.2, '#8a6648');                                   // the floor of boards
  b.box('copper', GH.x, GH.z, 11.2, 11.2, WT, 0.45, VERDI); for (let k = -2; k <= 2; k++) b.box('copper', GH.x + k * 2, GH.z, 0.22, 10, WT - 0.3, 0.3, DARKC);   // the roof and its beams
  // the flat roof: a rail round its edge and the beacon on its east side
  for (let k = 0; k <= 22; k++) for (const [ax, az, al] of [[wx1 - 0.5, wz1 - 0.5, 1], [wx1 - 0.5, wz2 + 0.5, 1], [wx1 - 0.5, wz1 - 0.5, 0], [wx2 + 0.5, wz1 - 0.5, 0]]) b.box('copper', ax + (al ? k * 11 / 22 : 0), az + (al ? 0 : k * 11 / 22), 0.07, 0.07, WT + 0.45, 1.05, COPPER);
  for (const [ax, az, w, d] of [[GH.x, wz1 - 0.5, 11.1, 0.12], [GH.x, wz2 + 0.5, 11.1, 0.12], [wx1 - 0.5, GH.z, 0.12, 11.1], [wx2 + 0.5, GH.z, 0.12, 11.1]]) b.box('copper', ax, az, w, d, WT + 1.45, 0.1, COPPER);
  const BX = GH.x + 2.6, BZ = GH.z + 0.5; b.box('copper', BX, BZ, 1.8, 1.8, WT + 0.45, 0.5, DARKC); b.box('copper', BX, BZ, 1.2, 1.2, WT + 0.95, 1.0, COPPER); b.box('copper', BX, BZ, 1.6, 1.6, WT + 1.95, 0.2, DARKC);
  b.flush(gh);
  // the glass of the Watch Room, which carries the rain in the storm
  const glassRain = { k: 0 }, rainU = { uTime: U.uTime, uRain: { value: 0 }, uFlash: U.uFlash, uTint: { value: new THREE.Color('#9fd0dc') } };
  const rainMat = new THREE.ShaderMaterial({ uniforms: rainU, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vU; varying vec3 vW; void main() { vU = uv; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }',
    fragmentShader: `uniform float uTime; uniform float uRain; uniform float uFlash; uniform vec3 uTint; varying vec2 vU; varying vec3 vW;
      float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main() { vec2 p = vec2(vW.x + vW.z, vW.y); float a = 0.06; vec2 c = vec2(floor(p.x * 9.0), 0.0); float r = h(c); float y = fract(p.y * 0.25 + uTime * (0.25 + r * 0.5) + r * 7.0);
        float streak = smoothstep(0.035, 0.0, abs(fract(p.x * 9.0) - 0.5) - 0.02) * smoothstep(0.0, 0.08, y) * smoothstep(0.35, 0.1, y) * step(0.72, r);
        vec2 dc = floor(p * 14.0); float dot1 = step(0.965, h(dc + floor(uTime * 0.7))) * smoothstep(0.42, 0.2, length(fract(p * 14.0) - 0.5));
        a += uRain * (streak * 0.55 + dot1 * 0.45); gl_FragColor = vec4(uTint * (0.7 + 1.2 * uFlash) + vec3(0.3) * (streak + dot1) * uRain, a); }` });
  for (const [x, z, ry, w] of [[wx1, GH.z, Math.PI / 2, 10], [wx2, GH.z, Math.PI / 2, 10]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, WT - WF - 0.5), rainMat); p.position.set(x, (WF + WT) / 2 + 0.25, z); p.rotation.y = ry; gh.add(p); }
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(10, WT - WF - 1.1), rainMat); p.position.set(GH.x, (WF + 1.1 + WT) / 2, wz2); gh.add(p); }
  glassRain.set = (k) => { rainU.uRain.value = k; };
  // a warm lamp hanging in the Watch Room
  const hang = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.7), G(AMBER, 2.4)); hang.position.set(GH.x, WT - 1.0, GH.z); gh.add(hang); const cord = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.6, 0.05), M(IRON)); cord.position.set(GH.x, WT - 0.5, GH.z); gh.add(cord);
  // the beacon: an orb in the child's colour, with a halo and a soft beam upwards
  const beacon = new THREE.Group(); beacon.position.set(BX, WT + 2.15, BZ); gh.add(beacon);
  const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.75, 2), childGlow(2.4)); orb.position.y = 0.6; beacon.add(orb);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTexture(), color: U.uChild.value.clone(), transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending })); halo.scale.set(3.2, 3.2, 1); halo.position.y = 0.6; beacon.add(halo);
  const beamMat = new THREE.ShaderMaterial({ uniforms: { uCol: { value: U.uChild.value }, uK: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 uCol; uniform float uK; varying vec2 vU; void main() { float a = (1.0 - vU.y) * (1.0 - vU.y) * 0.4 * uK; gl_FragColor = vec4(uCol * a, a); }' });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 0.45, 40, 20, 1, true), beamMat); beam.position.y = 20.6; beacon.add(beam);
  beacon.userData = { orb, halo, beam, beamMat };
  // the digital clock: figures drawn on a small canvas, in warm white, never yellow
  const ccv = document.createElement('canvas'); ccv.width = 256; ccv.height = 96; const cx = ccv.getContext('2d'); const ctex = new THREE.CanvasTexture(ccv); ctex.colorSpace = THREE.SRGBColorSpace;
  const cmat = new THREE.MeshBasicMaterial({ map: ctex, color: new THREE.Color('#ffffff').multiplyScalar(2.2), transparent: true });
  const cmesh = new THREE.Mesh(new THREE.PlaneGeometry(7, 2.6), cmat); cmesh.position.set(GH.x, 8.9, GH.z2 + 0.32); gh.add(cmesh);
  const seg = { a: [0, 1], b: [1, 2], c: [2, 3], d: [3, 4], e: [4, 5], f: [5, 0], g: [6, 6] }, DIG = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
  const drawDigit = (d, x0) => { const W = 34, H = 64, T = 8, on = DIG[d]; const bars = { a: [x0 + T, 12, W - 2 * T, T], b: [x0 + W - T, 12 + T, T, H / 2 - T * 1.5], c: [x0 + W - T, 12 + H / 2 + T / 2, T, H / 2 - T * 1.5], d: [x0 + T, 12 + H - T, W - 2 * T, T], e: [x0, 12 + H / 2 + T / 2, T, H / 2 - T * 1.5], f: [x0, 12 + T, T, H / 2 - T * 1.5], g: [x0 + T, 12 + H / 2 - T / 2, W - 2 * T, T] };
    // (proud plan item 2) every lit segment of every digit is drawn at the same brightness, and a segment that is off is not drawn at all
    cx.fillStyle = '#fff3e0'; for (const [k, r] of Object.entries(bars)) if (on.includes(k)) cx.fillRect(...r); };
  // (a time a moment before midnight or not yet known must not stop the clock: the minutes wrap round and a missing time is skipped)
  const clock = { mesh: cmesh, set(h, m = 0) { const hh = Math.floor(((h % 24) + 24) % 24), mm = ((Math.floor(m) % 60) + 60) % 60; if (!Number.isFinite(hh) || !Number.isFinite(mm)) return; cx.clearRect(0, 0, 256, 96); const ds = [Math.floor(hh / 10), hh % 10, Math.floor(mm / 10), mm % 10];
    [22, 62, 136, 176].forEach((x0, i) => { if (i === 0 && ds[0] === 0) return; drawDigit(ds[i], x0); }); cx.fillStyle = '#fff3e0'; cx.fillRect(112, 32, 9, 9); cx.fillRect(112, 58, 9, 9); ctex.needsUpdate = true; } };

  // ---- the Jar Hall ----------------------------------------------------------------------------------------------------------------------
  const JH = PLACES.jarHall, jh = grp('jarHall'); b = new Blocks(); const JT = 14;
  b.box('stone', JH.x, JH.z1 + 0.35, JH.w, 0.7, 0, JT, '#d9b27a', { dist: 'jarHall', win: 0, flood: 0.6 });
  for (const xx of [JH.x1 + 0.35, JH.x2 - 0.35]) b.box('stone', xx, JH.z, 0.7, JH.d, 0, JT, '#d9b27a', { dist: 'jarHall', flood: 0.6 });
  // the roof: stone at the back under the copper steps, and a long glass skylight along the front, right over the jars, so that the jars
  // can also be read from above (from the Watch Room's east window and from the roof of the Grid Hall; QUESTIONS.md)
  { const zb = JH.z2 - 3.6, z0 = JH.z1 - 0.3; b.box('stone', JH.x, (z0 + zb) / 2, JH.w + 0.6, zb - z0, JT, 0.5, '#ecd4a8', { dist: 'jarHall' });
    b.box('stone', JH.x, JH.z2, JH.w + 0.6, 0.6, JT, 0.5, '#ecd4a8', { dist: 'jarHall' }); for (const xx of [JH.x1, JH.x2]) b.box('stone', xx, JH.z2 - 1.8, 0.6, 3.6, JT, 0.5, '#ecd4a8', { dist: 'jarHall' });
    for (let k = 1; k < 10; k++) b.box('copper', JH.x1 + k * JH.w / 10, JH.z2 - 1.8, 0.14, 3.6, JT + 0.36, 0.14, COPPER);
    b.box('glass', JH.x, JH.z2 - 1.8, JH.w - 0.6, 3.2, JT + 0.3, 0.08, '#bfe8ee'); }
  b.box('copper', JH.x, JH.z - 1.5, JH.w - 1, JH.d - 3.6, JT + 0.5, 1.2, VERDI); b.box('copper', JH.x, JH.z - 1.5, JH.w - 4, JH.d - 6, JT + 1.7, 0.9, VERDI);
  // the glass front: copper frames between the jars and across
  const gz = JH.z2 - 0.1; for (let k = 0; k <= 10; k++) b.box('copper', JH.x1 + 0.7 + k * (JH.w - 1.4) / 10, gz, 0.26, 0.3, 0, JT, COPPER);
  for (const y of [0.4, 9.6, 12.2]) b.box('copper', JH.x, gz, JH.w, 0.3, y - 0.15, 0.3, COPPER); b.box('stone', JH.x, gz, JH.w, 0.5, 0, 0.5, '#cfa66e', { dist: 'jarHall' });
  b.box('glass', JH.x, gz + 0.05, JH.w - 1.4, 0.06, 0.5, JT - 0.5, '#bfe8ee');
  // inside: a floor of pale stone, arches along the back wall, beams, and lamps
  b.box('plain', JH.x, JH.z, JH.w - 1.4, JH.d - 0.8, 0, 0.06, '#e8dcc6');
  for (let k = 0; k < 5; k++) { const ax = JH.x1 + 2.4 + k * 3.3; b.box('stone', ax, JH.z1 + 0.75, 2.2, 0.1, 1.2, 6.5, '#c49a62', { dist: 'jarHall' }); b.box('glow', ax, JH.z1 + 0.82, 1.6, 0.05, 5.6, 1.3, AMBER, { dist: 'jarHall', k: 1.1, lamp: 1 }); }
  for (let k = 0; k < 6; k++) b.box('copper', JH.x1 + 1.5 + k * 3.0, JH.z, 0.3, JH.d - 1.4, JT - 0.6, 0.5, DARKC);
  b.flush(jh);
  const shafts = new THREE.Group(); jh.add(shafts); shafts.visible = false;
  const shaftMat = new THREE.ShaderMaterial({ uniforms: { uK: { value: 0 }, uTime: U.uTime }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform float uK; uniform float uTime; varying vec2 vU; void main() { float a = smoothstep(0.0, 0.3, vU.x) * smoothstep(1.0, 0.6, vU.x) * smoothstep(0.0, 0.25, vU.y) * smoothstep(1.0, 0.7, vU.y); a *= 0.16 * uK * (0.85 + 0.15 * sin(uTime * 0.6 + vU.x * 3.0)); gl_FragColor = vec4(vec3(1.0, 0.86, 0.62) * a, a); }' });
  const jarHall = { group: jh, shafts, glassZ: gz, floorY: 0.06, height: JT, setShafts(k, dir) { shaftMat.uniforms.uK.value = k; shafts.visible = k > 0.01; if (dir && !shafts.children.length) {
    // long thin slabs of light from the glass wall towards the back, along the sun's direction
    for (let k2 = 0; k2 < 9; k2++) { const x0 = JH.x1 + 2 + k2 * 1.9, len = 15; const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, len), shaftMat); const from = new THREE.Vector3(x0, 9 + (k2 % 3), gz), to = from.clone().addScaledVector(new THREE.Vector3(-dir.x, -dir.y, -dir.z).normalize(), len);
      m.position.copy(from).lerp(to, 0.5); m.lookAt(to); m.rotateX(Math.PI / 2); m.rotateY(k2 * 0.35); shafts.add(m); } } } };

  // ---- the canal, the bridge, Canal Square and the quays ------------------------------------------------------------------------------
  const sq = grp('canalSquare'); b = new Blocks(); const CS = PLACES.canalSquare;
  // the Copper Bridge: a low arch with copper rails and four lamps
  b.box('stone', 0, 0, 6.4, 5.6, -0.6, 0.95, '#cfa66e'); b.box('stone', 0, 0, 6, 4.2, -1.6, 1.0, '#b8925e');
  for (const s of [-1, 1]) { for (let k = 0; k <= 12; k++) b.box('copper', s * 2.95, -2.8 + k * (5.6 / 12), 0.07, 0.07, 0.35, 1.05, COPPER); b.box('copper', s * 2.95, 0, 0.14, 5.7, 1.4, 0.12, COPPER); for (const z of [-2.6, 2.6]) lamp(b, s * 3.1, z, 'square', 0.35); }
  // the fountain in the middle of the square
  // (it stands to the east of the middle, so that the square's middle stays open to the canal and the Grid Hall)
  const FX = 16.6, FZ = 4.8;
  b.box('stone', FX, FZ, 4.6, 4.6, 0, 0.6, '#cfa66e'); b.box('plain', FX, FZ, 3.9, 3.9, 0.3, 0.32, '#244a58'); b.box('stone', FX, FZ, 0.9, 0.9, 0.3, 1.6, '#e0bd8a'); b.box('stone', FX, FZ, 1.8, 1.8, 1.9, 0.25, '#e0bd8a');
  // benches, the square's lamps, and the trees in tubs (the trees are groups of their own, so that they can shiver)
  for (const [x, z, r] of [[6.5, 5, 0], [17.5, 5, 0], [6.5, 13, 0], [17.5, 13.4, 0]]) { b.box('plain', x, z, 2.4, 0.7, 0.45, 0.14, '#8a5a34', { rot: r }); b.box('plain', x, z - 0.3, 2.4, 0.12, 0.6, 0.55, '#8a5a34', { rot: r }); for (const s of [-1, 1]) b.box('plain', x + s * 1.0, z, 0.12, 0.6, 0, 0.45, IRON, { rot: r }); }
  for (const [x, z] of [[4, 4], [20, 4], [4, 14.4], [9.5, 3.8], [14.5, 3.8], [20.4, 10]]) if (!near(x, z, 3)) { lamp(b, x, z, 'square'); lamps.push([x, z, 'square']); }
  b.flush(sq);
  for (const [x, z] of [[4.4, 9], [4.2, 14.4], [20.6, 14.2]]) { const g = new THREE.Group(); g.position.set(x, 0, z); sq.add(g); const tb = new Blocks(); tb.box('stone', 0, 0, 1.5, 1.5, 0, 0.9, '#c8743f'); tb.box('plain', 0, 0, 1.3, 1.3, 0.9, 0.1, '#4a3424'); tree(tb, 0, 0, 0.85, 0.9, Math.floor(x)); tb.flush(g); trees.push(g); }
  // the fountain's water: jets that rise and fall
  const jets = new THREE.Group(); jets.position.set(FX, 2.15, FZ); sq.add(jets); const jetMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#cfeeff').multiplyScalar(0.9), transparent: true, opacity: 0.45, depthWrite: false });
  const drops = []; for (let i = 0; i < 60; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.22, 0.1), jetMat); jets.add(m); drops.push({ m, a: i / 60 * Math.PI * 2 * 5, s: (i % 12) / 12 }); }
  const fountain = { tick(t) { for (const d of drops) { const f = (t * 0.55 + d.s) % 1, r = f * 1.35, y = 1.8 * 4 * f * (1 - f); d.m.position.set(Math.cos(d.a) * r, y, Math.sin(d.a) * r); } } };
  // the quays: stone edges, bollards, lamps and trees along both banks, and two small moored boats
  const qy = grp('quays'); b = new Blocks();
  for (const s of [-1, 1]) { b.box('stone', -3, s * 2.4, 120, 0.8, 0, 0.18, '#e2c896'); for (let x = -60; x <= 56; x += 5) if (Math.abs(x) > 4) b.box('plain', x, s * 2.5, 0.3, 0.3, 0, 0.5, IRON); }
  for (let x = -58; x <= 54; x += 10) { if (Math.abs(x) < 6 || (x > 20 && x < 40)) continue; for (const s of [-1, 1]) { const z = s * 2.6; if (near(x, z)) continue; lamp(b, x + (s > 0 ? 5 : 0), z, x < -6 ? 'homes' : 'square'); lamps.push([x + (s > 0 ? 5 : 0), z, x < -6 ? 'homes' : 'square']); } }
  for (const [x, c] of [[-34, '#2a7f86'], [44, '#b8653a']]) { b.box('plain', x, 0.6, 4.4, 1.4, -0.75, 0.5, c); b.box('plain', x, 0.6, 3.6, 1.2, -0.25, 0.2, '#efe4cc'); b.box('plain', x - 0.6, 0.6, 1.2, 0.9, -0.05, 0.7, '#efe4cc'); }
  for (let x = -60; x <= -8; x += 7) tree(b, x, 7.6, 0.9, 0, x);
  for (let x = -60; x <= -8; x += 9) { b.box('plain', x + 3.5, 5.2, 2.2, 0.6, 0.45, 0.12, '#8a5a34'); }
  b.flush(qy);

  // ---- the Big Wheel's ground, the glasshouses, the stadium, the depot, the water tower, the hospital and the Old Engine's house --------
  const gl = grp('glasshouses'); b = new Blocks(); const GL = PLACES.glasshouses, pink = '#ff6fb0';
  for (let k = 0; k < 3; k++) { const z = GL.z1 + 2.1 + k * 4.0, x1 = GL.x1 + 1, x2 = GL.x2 - 2, L = x2 - x1, cx = (x1 + x2) / 2;
    b.box('stone', cx, z, L, 3.6, 0, 0.6, '#cfa66e', { dist: 'glasshouses' }); b.box('glass', cx, z, L, 3.4, 0.6, 3.0, '#f6d6e6');
    for (const s of [-1, 1]) { const g = new THREE.BoxGeometry(L, 0.08, 2.1); g.rotateX(s * 0.72); g.translate(cx, 4.35, z + s * 0.82); b.geo('glass', g, '#f6d6e6'); }
    for (let r = 0; r <= Math.round(L / 2); r++) { const xx = x1 + r * (L / Math.round(L / 2)); b.box('copper', xx, z, 0.14, 3.5, 0.6, 3.1, COPPER); for (const s of [-1, 1]) b.tilted('copper', xx, z + s * 0.82, 0.14, 2.2, 4.35, 0.14, s * 0.72, COPPER); }
    b.box('copper', cx, z, L, 0.18, 5.05, 0.18, COPPER);
    for (const s of [-1, 1]) for (let r = 0; r < L / 1.2 - 1; r++) b.box('plain', x1 + 1 + r * 1.2, z + s * 0.8, 0.9, 0.7, 0.6, 0.5 + hash(r, k) * 0.5, ['#4f9a3a', '#6aaa44', '#3f8a44'][r % 3]);
    for (let r = 0; r < L / 2.4; r++) b.box('glow', x1 + 1.2 + r * 2.4, z, 0.5, 2.6, 3.3, 0.16, pink, { dist: 'glasshouses', k: 2.6 });
    b.box('glow', cx, z, L - 0.6, 3.0, 0.9, 2.4, pink, { dist: 'glasshouses', k: 0.16 }); }
  b.flush(gl);
  // the pink haze inside the glasshouses at night: additive, and never anywhere else
  const pinkHaze = new THREE.Mesh(new THREE.BoxGeometry(GL.w - 3, 4.2, GL.d - 1.6), new THREE.MeshBasicMaterial({ color: new THREE.Color(pink).multiplyScalar(0.12), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); pinkHaze.position.set(GL.x - 0.5, 2.6, GL.z); gl.add(pinkHaze);

  const sd = grp('stadium'); b = new Blocks(); const SD = PLACES.stadium;
  b.box('plain', SD.x, SD.z, SD.w - 8, SD.d - 7, 0, 0.12, '#5fae4a'); for (let k = 0; k < 6; k++) b.box('plain', SD.x - (SD.w - 8) / 2 + 1.33 + k * 2.66, SD.z, 1.33, SD.d - 7, 0.12, 0.02, '#6abb52');
  b.box('plain', SD.x, SD.z, 0.12, SD.d - 7.4, 0.14, 0.02, '#f4f1e6'); for (const s of [-1, 1]) b.box('plain', SD.x + s * (SD.w / 2 - 4.6), SD.z, 0.4, 2.6, 0.12, 1.6, '#f4f1e6');
  for (const [cx2, cz, w, d, along] of [[SD.x, SD.z1 + 1.8, SD.w, 3.6, 1], [SD.x, SD.z2 - 1.8, SD.w, 3.6, 1], [SD.x1 + 2, SD.z, 4, SD.d - 7.2, 0], [SD.x2 - 2, SD.z, 4, SD.d - 7.2, 0]]) {
    for (let k = 0; k < 4; k++) { const f = (k + 1) / 4; const off = (1 - f) * (along ? d : w) * 0.5; b.box('stone', cx2 + (along ? 0 : (cx2 < SD.x ? -off : off)), cz + (along ? (cz < SD.z ? -off : off) : 0), along ? w : w * f, along ? d * f : d, 0, 2 + k * 2, ['#d9b27a', '#e0bd8a'][k % 2], { dist: 'stadium' });
      b.box('plain', cx2 + (along ? 0 : (cx2 < SD.x ? -off : off) - (cx2 < SD.x ? -1 : 1) * (w * f) * 0.5), cz + (along ? (cz < SD.z ? -off : off) - (cz < SD.z ? -1 : 1) * (d * f) * 0.5 : 0), along ? w - 0.4 : 0.3, along ? 0.3 : d - 0.4, 2 + k * 2, 0.4, ['#3f78b5', '#d8483a', '#2e9b5a', '#efe4cc'][k]); } }
  const mastHeads = []; for (const [mx, mz] of [[SD.x1 + 0.8, SD.z1 + 0.8], [SD.x2 - 0.8, SD.z1 + 0.8], [SD.x1 + 0.8, SD.z2 - 0.8], [SD.x2 - 0.8, SD.z2 - 0.8]]) { b.box('plain', mx, mz, 0.6, 0.6, 0, 16, '#4a5568'); b.box('plain', mx, mz, 2.6, 0.6, 16, 1.6, '#2a3040', { rot: Math.atan2(SD.x - mx, SD.z - mz) }); b.box('glow', mx + Math.sign(SD.x - mx) * 0.2, mz + Math.sign(SD.z - mz) * 0.2, 2.3, 0.4, 16.2, 1.2, '#f2f6ff', { dist: 'stadium', k: 4.0, rot: Math.atan2(SD.x - mx, SD.z - mz) }); mastHeads.push([mx, mz]); }
  b.flush(sd);
  // the floodlights' beams: wide soft cones from each mast to the pitch, shown when the stadium is lit
  const beamsF = new THREE.Group(); sd.add(beamsF); const fMat = new THREE.ShaderMaterial({ uniforms: { uK: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'uniform float uK; varying vec2 vU; void main() { float a = 0.09 * uK * vU.y * vU.y; gl_FragColor = vec4(vec3(0.95, 0.97, 1.0) * a, a); }' });
  for (const [mx, mz] of mastHeads) { const to = new THREE.Vector3(SD.x + (mx - SD.x) * 0.15, 0, SD.z + (mz - SD.z) * 0.15), from = new THREE.Vector3(mx, 16.8, mz), len = from.distanceTo(to); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 7, len, 16, 1, true), fMat); c.position.copy(from).lerp(to, 0.5); c.lookAt(to); c.rotateX(-Math.PI / 2); beamsF.add(c); }

  const dp = grp('tramDepot'); b = new Blocks(); const DP = PLACES.tramDepot;
  b.box('stone', DP.x, DP.z, DP.w, DP.d, 0, 6, '#d4ab74', { dist: 'trams', win: 0, flood: 0.3 }); b.box('stone', DP.x, DP.z, DP.w + 0.5, DP.d + 0.5, 6, 0.4, '#ead0a2', { dist: 'trams' });
  for (let k = 0; k < 3; k++) { const ax = DP.x1 + 2 + k * 4; b.box('plain', ax, DP.z1 - 0.02, 3.2, 0.1, 0, 4.2, '#1a1e2a'); b.box('glow', ax, DP.z1 - 0.06, 3.0, 0.05, 0.2, 0.25, '#bff0ff', { dist: 'trams', k: 1.2, child: 1 }); b.box('stone', ax, DP.z1 - 0.1, 3.8, 0.3, 4.2, 0.6, '#ead0a2', { dist: 'trams' }); }
  for (let k = 0; k < 4; k++) b.box('copper', DP.x, DP.z1 + 1.5 + k * 3, DP.w + 0.6, 2.8, 6.4, 1.2 - Math.abs(k - 1.5) * 0.2, k % 2 ? VERDI : COPPER);
  b.flush(dp);
  const wt = grp('waterTower'); b = new Blocks(); const WT2 = PLACES.waterTower;
  for (const [sx, sz] of [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]]) b.box('stone', WT2.x + sx, WT2.z + sz, 0.8, 0.8, 0, 11, '#d4ab74', { dist: 'water' }); b.box('stone', WT2.x, WT2.z, 4.4, 4.4, 5, 0.5, '#d4ab74', { dist: 'water' });
  b.geo('copper', new THREE.CylinderGeometry(3, 3, 6, 18).translate(WT2.x, 14, WT2.z), VERDI); b.geo('copper', new THREE.ConeGeometry(3.4, 1.8, 18).translate(WT2.x, 17.9, WT2.z), COPPER); for (const y of [11.3, 16.7]) b.geo('copper', new THREE.CylinderGeometry(3.15, 3.15, 0.3, 18).translate(WT2.x, y, WT2.z), DARKC);
  b.box('glow', WT2.x, WT2.z, 0.3, 6.1, 13, 0.4, AMBER, { dist: 'water', k: 2, lamp: 1 }); building(b, WT2.x + 3.6, WT2.z + 4, 4, 3.4, 3.4, { dist: 'water', roof: 'pitched', door: [0, 1.75, 0] });
  b.flush(wt);
  const hp = grp('hospital'); b = new Blocks(); const HP = PLACES.hospital;
  b.box('stone', HP.x, HP.z, HP.w, HP.d, 0, 15, '#f2efe6', { dist: 'hospital', win: 1, flood: 0.4 }); b.box('stone', HP.x, HP.z, HP.w + 0.5, HP.d + 0.5, 15, 0.45, '#ffffff', { dist: 'hospital' });
  b.box('plain', HP.x, HP.z, HP.w - 2, HP.d - 2, 15.45, 0.5, '#6aa84a'); for (let k = 0; k < 4; k++) tree(b, HP.x - 3.5 + k * 2.4, HP.z - 1 + (k % 2) * 2, 0.5, 15.95, k);
  b.box('plain', HP.x, HP.z2 + 1.4, 5.4, 2.8, 3.2, 0.3, '#f2efe6'); for (const s of [-1, 1]) b.box('plain', HP.x + s * 2.5, HP.z2 + 2.6, 0.24, 0.24, 0, 3.2, '#c8ccd4'); b.box('plain', HP.x, HP.z2 + 0.05, 2.4, 0.1, 0.6, 2.4, '#3a4a58'); b.box('glow', HP.x, HP.z2 + 0.1, 2.0, 0.05, 0.8, 1.8, '#e9f1ff', { dist: 'hospital', k: 1.6 });
  // the hospital's own small battery, which always glows
  b.box('stone', HP.x2 + 1.2, HP.z2 - 1.6, 1.6, 1.4, 0, 1.6, '#d8dde6', { dist: 'hospital' }); b.box('glow', HP.x2 + 1.2, HP.z2 - 0.86, 1.1, 0.06, 0.3, 1.0, '#ffffff', { k: 1, child: 1 });
  b.flush(hp);
  // the white sign, drawn in white light
  { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; const x = cv.getContext('2d'); x.fillStyle = '#eef4ff'; x.fillRect(0, 0, 512, 128); x.fillStyle = '#2f8a8a'; x.fillRect(28, 34, 60, 60); x.fillStyle = '#eef4ff'; x.fillRect(50, 42, 16, 44); x.fillRect(36, 56, 44, 16); x.fillStyle = '#20343a'; x.font = '700 64px system-ui, sans-serif'; x.fillText('Hospital', 116, 86);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.6), new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color('#ffffff').multiplyScalar(1.5) })); m.position.set(HP.x, 12.6, HP.z2 + 0.08); hp.add(m); }
  const eh = grp('engineHouse'); b = new Blocks(); const EH = PLACES.engineHouse, BRICK = '#5e3a30';
  building(b, EH.x + 1, EH.z + 1, 9, 8, 7, { dist: 'workshops', win: 2, roof: 'pitched', roofColour: '#3c3a40', stone: BRICK });
  b.box('stone', EH.x - 2.5, EH.z - 2, 1.8, 1.8, 0, 16, '#6a4034', { dist: 'workshops' }); b.box('plain', EH.x - 2.5, EH.z - 2, 2.1, 2.1, 15, 1.0, '#2a2226'); b.box('plain', EH.x + 4.5, EH.z + 5.2, 3, 2.4, 0, 1.2, '#2a2a30'); b.box('plain', EH.x + 4.5, EH.z + 5.2, 2.2, 1.6, 1.2, 0.6, '#1e1e24');
  b.flush(eh);
  const engineTop = [EH.x - 2.5, 16.2, EH.z - 2];

  // ---- Lantern Street: the school, the tall apartment house, the bakery and the corner house; the homes of the Lantern Quarter -------------
  const ls = grp('lanternStreet'); b = new Blocks(); const SC = PLACES.school, TH = PLACES.tallHouse, BK = PLACES.bakery, CH = PLACES.cornerHouse;
  // the school: two floors of tall windows, a bell in a little copper turret, a gate and railings on the street
  building(b, SC.x, SC.z - 0.4, SC.w - 0.4, SC.d - 1.2, 7, { dist: 'school', win: 2, roof: 'pitched', roofColour: COPPER, stone: '#e0b07a', flood: 0.3, door: [-3.4, (SC.d - 1.2) / 2 + 0.05, 0] });
  b.box('stone', SC.x + 2, SC.z - 0.4, 2, 2, 9.4, 2.2, '#e8c896', { dist: 'school' }); b.box('copper', SC.x + 2, SC.z - 0.4, 2.6, 2.6, 11.6, 0.4, COPPER); b.box('copper', SC.x + 2, SC.z - 0.4, 1.6, 1.6, 12, 0.8, VERDI);
  const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.5, 0.8, 12), M('#c9a052')); bell.position.set(SC.x + 2, 10.4, SC.z - 0.4); ls.add(bell);
  for (let k = 0; k < 24; k++) if (Math.abs(k - 6) > 1) b.box('plain', SC.x1 + 0.4 + k * 0.48, SC.z2 - 0.1, 0.08, 0.08, 0, 1.3, IRON); b.box('plain', SC.x, SC.z2 - 0.1, SC.w - 0.6, 0.1, 1.2, 0.1, IRON);
  for (const s of [-1, 1]) b.box('stone', SC.x1 + 3.4 + s * 1.1, SC.z2 - 0.1, 0.4, 0.4, 0, 1.8, '#cfa66e', { dist: 'school' });
  b.box('plain', SC.x - 3, SC.z1 - 3.5, 3, 0.2, 0, 2.4, '#d8483a'); b.box('plain', SC.x + 2, SC.z1 - 4, 0.2, 0.2, 0, 2.6, IRON); b.box('plain', SC.x + 2, SC.z1 - 4, 2.4, 0.2, 2.5, 0.2, IRON);   // the playground behind
  // the tall apartment house: four floors, twelve windows and four balconies on the street
  building(b, TH.x, TH.z - 0.6, TH.w - 0.3, TH.d - 1.2, 12, { dist: 'homes', win: 1, steps: 2, roofColour: VERDI, stone: '#dcb886', door: [-1.9, (TH.d - 1.2) / 2 + 0.05, 0] });
  for (let f = 1; f < 4; f++) { b.box('stone', TH.x + 0.2, TH.z2 - 0.85, 3.6, 1.1, f * 3 + 0.1, 0.18, '#ead0a2', { dist: 'homes' }); for (let k = 0; k <= 9; k++) b.box('plain', TH.x - 1.6 + k * 0.4, TH.z2 - 0.32, 0.06, 0.06, f * 3 + 0.28, 0.9, IRON); b.box('plain', TH.x + 0.2, TH.z2 - 0.32, 3.6, 0.08, f * 3 + 1.18, 0.08, IRON);
    b.box('plain', TH.x + 1.2, TH.z2 - 0.6, 0.4, 0.4, f * 3 + 0.28, 0.4, '#c8643f'); b.box('plain', TH.x + 1.2, TH.z2 - 0.6, 0.6, 0.6, f * 3 + 0.68, 0.4, '#4f9a3a'); }
  b.box('stone', TH.x + 0.2, TH.z2 - 0.85, 3.6, 1.1, 0.6, 0.18, '#ead0a2', { dist: 'homes' });
  // the bakery: Jonas's oven window at street level, an awning, and two floors of homes above
  building(b, BK.x, BK.z - 0.6, BK.w - 0.3, BK.d - 1.2, 9, { dist: 'homes', win: 1, steps: 2, roofColour: COPPER, stone: '#e2be8c' });
  b.box('plain', BK.x, BK.z2 - 1.15, BK.w - 0.4, 0.2, 0.6, 2.4, '#4a2c1c'); b.box('glow', BK.x - 0.8, BK.z2 - 1.02, 3.0, 0.08, 0.9, 1.8, '#ff9a4a', { dist: 'bakery', k: 2.4 }); b.box('glow', BK.x + 1.9, BK.z2 - 1.02, 1.0, 0.08, 0.7, 2.0, AMBER, { dist: 'bakery', k: 1.4 });
  for (let k = 0; k < 6; k++) b.tilted('plain', BK.x - 2.5 + k * 1.0, BK.z2 - 0.35, 1.0, 1.6, 3.3, 0.08, 0.4, k % 2 ? '#efe4cc' : '#2a7f86');
  // the corner house
  building(b, CH.x, CH.z - 0.6, CH.w - 0.3, CH.d - 1.2, 9, { dist: 'homes', win: 1, steps: 2, door: [1.5, (CH.d - 1.2) / 2 + 0.05, 0] });
  // the tram stop in front of the tall house: a shelter with a copper roof and a digital clock
  const TS = PLACES.tramStop; b.box('plain', TS.x, TS.z - 0.2, 4.2, 1.4, 2.6, 0.18, '#2a7f86'); b.box('copper', TS.x, TS.z - 0.2, 4.4, 1.6, 2.78, 0.12, COPPER); for (const s of [-1, 1]) b.box('plain', TS.x + s * 1.95, TS.z - 0.7, 0.12, 0.12, 0, 2.6, IRON); b.box('glass', TS.x, TS.z - 0.85, 4.0, 0.06, 0.4, 2.0, '#bfe8ee');
  b.box('plain', TS.x, TS.z - 0.6, 2.4, 0.4, 0.5, 0.12, '#8a5a34'); b.box('plain', TS.x + 2.6, TS.z - 0.3, 0.14, 0.14, 0, 3.4, IRON); b.box('plain', TS.x + 2.6, TS.z - 0.3, 1.5, 0.3, 3.0, 0.8, '#1a1e2c');
  // lamps on both pavements, and the beads' brackets on the walls (the line itself is drawn in city.js)
  for (let x = -44; x <= -12; x += 8) for (const z of [15.6, 20.6]) { if (near(x, z) || (z < 16 && Math.abs(x - TS.x) < 3) || (o.nearKerbLamps === false && z > 20)) continue; lamp(b, x, z, 'homes'); lamps.push([x, z, 'homes']); }
  b.flush(ls);
  // the stop's clock, which a level can set
  const stopClock = { cv: document.createElement('canvas') }; stopClock.cv.width = 128; stopClock.cv.height = 64; { const t = new THREE.CanvasTexture(stopClock.cv); t.colorSpace = THREE.SRGBColorSpace; stopClock.tex = t;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.62), new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color('#ffffff').multiplyScalar(1.8) })); m.position.set(TS.x + 2.6, 3.4, TS.z - 0.08); ls.add(m);
    stopClock.set = (h, mm = 0) => { const x = stopClock.cv.getContext('2d'); x.fillStyle = '#10141e'; x.fillRect(0, 0, 128, 64); x.fillStyle = '#fff3e0'; x.font = '700 40px ui-monospace, monospace'; x.textAlign = 'center'; x.fillText(`${Math.floor(h)}:${String(Math.floor(mm)).padStart(2, '0')}`, 64, 47); t.needsUpdate = true; }; }
  // the Lantern Quarter: the homes on the south side of the street (a group of their own, which level 1 leaves out), and the courts behind
  const south = grp('lanternSouth'); b = new Blocks(); for (let k = 0; k < 4; k++) building(b, -30 + k * 6, 24.3, 5.7, 5.2, [9, 12, 9, 12][k], { dist: 'homes', win: 1, i: k + 3, door: [0, -2.65, 0] }); b.flush(south);
  const lq = grp('lanternQuarter'); b = new Blocks();
  for (const [x, z, w, d, h] of [[-27, 31.6, 11.6, 5.4, 12], [-15, 31.6, 11.6, 5.4, 9], [-27, 41.6, 11.6, 5.2, 9], [-15, 41.6, 11.6, 5.2, 12]]) building(b, x, z, w, d, h, { dist: 'homes', win: 1 });
  for (const [x, z] of [[-30, 36.6], [-24, 36.8], [-18, 36.4], [-12, 36.7]]) tree(b, x, z, 0.9, 0, Math.floor(x));
  b.flush(lq);

  // ---- Neon Row: shops with bright signs on both sides of Power Road (no pink, no yellow) ------------------------------------------------
  const nr = grp('neonRow'); b = new Blocks(); const NEON = ['#ff5a4a', '#ff9a3a', '#4a7bff', '#3fd36a', '#f2f6ff', '#ff7a2a', '#36c8d8', '#e85a3a'];
  for (const [side, P] of [[-1, PLACES.neonRowWest], [1, PLACES.neonRowEast]]) for (let k = 0; k < 4; k++) {
    const z = P.z1 + 3 + k * 6, x = P.x + side * 0.4, front = -side, fx = x + front * 2.55, h = 6 + (k % 2) * 1.5;
    building(b, x, z, 5.2, 5.6, h, { dist: 'shops', win: 1, steps: 1, i: k * 3 + side + 2 });
    b.box('plain', fx, z, 0.12, 4.6, 0.6, 2.6, '#1a2030'); b.box('glow', fx + front * 0.04, z, 0.08, 4.2, 0.8, 2.1, k % 2 ? '#ffd2a0' : '#ffe2c4', { dist: 'shops', k: 1.5 });
    const c = NEON[(k * 2 + (side > 0 ? 1 : 0)) % NEON.length]; b.box('plain', fx + front * 0.25, z, 0.3, 4.2, 3.3, 1.1, '#1a1e2c');
    const sg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.8, 3.8), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(2.6) })); sg.position.set(fx + front * 0.42, 3.85, z); nr.add(sg); signs.push({ mesh: sg, colour: c, i: k * 2 + (side > 0 ? 1 : 0) });
    for (let a = 0; a < 5; a++) b.tilted('plain', fx + front * 0.6, z - 2 + a * 1.0, 1.0, 1.2, 2.9, 0.08, 0.5, a % 2 ? '#efe4cc' : c === '#f2f6ff' ? '#2a7f86' : '#24365e', { rot: front * Math.PI / 2 }); }
  for (let z = 22; z <= 54; z += 8) for (const x of [-2.6, 2.6]) { if (near(x, z)) continue; lamp(b, x, z, 'shops'); lamps.push([x, z, 'shops']); }
  for (let x = 4; x <= 76; x += 9) for (const z of [15.6, 20.6]) { if (near(x, z) || (x > 6 && x < 21 && z < 16)) continue; lamp(b, x, z, 'trams'); lamps.push([x, z, 'trams']); }
  b.flush(nr);

  // ---- Windy Ridge, the weather mast, Kit's hut and the sun terraces --------------------------------------------------------------------
  const rd = grp('windyRidge'); b = new Blocks();
  for (let c = 2; c <= 5; c++) for (let r = 5; r <= 15; r++) { if (!inPlot(c, r)) continue; const [x, z] = toWorld(c, r), h = ridgeStep(c), jag = (hash(c, r) - 0.5) * 1.2;
    if (c === 5 && r === 15) continue; b.box('stone', x, z, 6.02 + jag * 0.4, 6.02, 0, h - 0.5, ['#b8996c', '#c4a274', '#ad8f64'][(c + r) % 3], { dist: 'ridge' }); b.box('plain', x, z, 6.04 + jag * 0.4, 6.04, h - 0.5, 0.55, ['#7cae54', '#6aa448', '#86b85c'][(c * 3 + r) % 3]);
    if (hash(c, r * 3) > 0.62) { const tx = x + (hash(c, r) - 0.5) * 3, tz = z + (hash(r, c) - 0.5) * 3; if (c !== 4 || Math.abs(tz - 6) > 6) tree(b, tx, tz, 0.7, h, c + r); }
    if (hash(c * 5, r) > 0.4) b.box('plain', x + (hash(c, r * 7) - 0.5) * 4, z + (hash(c * 7, r) - 0.5) * 4, 0.8, 0.8, h, 0.4 + hash(c, r) * 0.4, '#a89474'); }
  // Kit's hut and the weather mast on the middle step
  const MX = PLACES.weatherMast.x, MZ = PLACES.weatherMast.z; building(b, MX + 2.4, MZ + 2.2, 3.2, 2.6, 2.6, { dist: 'ridge', roof: 'pitched', roofColour: '#c8643f', stone: '#c49a62', i: 1 });
  b.box('plain', MX + 2.4, MZ + 3.55, 1.0, 0.1, 8, 1.8, '#ff7a24'); b.box('glow', MX + 1.4, MZ + 3.55, 0.6, 0.06, 9.2, 0.6, AMBER, { dist: 'ridge', k: 1.8, lamp: 1 });
  b.box('plain', MX, MZ, 0.3, 0.3, 8, 14, '#d8dde6'); for (const y of [14, 18.5]) b.box('plain', MX, MZ, 2.6, 0.14, 8 + y - 8, 0.12, '#d8dde6'); b.box('glow', MX, MZ, 0.3, 0.3, 22, 0.3, '#ff5a4a', { k: 2.4, lamp: 1 });
  b.box('plain', MX + 7, MZ - 2, 0.2, 0.2, 8, 3.2, '#8a6a4a');   // the post at the far end of the mast's line, where the sky cards hang
  b.flush(rd);
  const mastTop = new THREE.Group(); mastTop.position.set(MX, 21.6, MZ); rd.add(mastTop); const cups = new THREE.Group(); mastTop.add(cups); for (let k = 0; k < 3; k++) { const a = k * Math.PI * 2 / 3; const arm = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.06, 0.06), M('#d8dde6')); arm.position.set(Math.cos(a) * 0.6, 0, Math.sin(a) * 0.6); arm.rotation.y = -a; cups.add(arm); const cup = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), M('#e0503a')); cup.position.set(Math.cos(a) * 1.2, 0, Math.sin(a) * 1.2); cups.add(cup); }
  const vane = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.5, 0.06), M('#c8743f')); vane.position.set(0, -2.6, 0); mastTop.add(vane);
  // the line from the mast to the post, on which level 2 hangs the sky cards
  const mastLine = { from: [MX, 19.5, MZ], to: [MX + 7, 11.2, MZ - 2] };
  { const a = new THREE.Vector3(...mastLine.from), c = new THREE.Vector3(...mastLine.to), m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, a.distanceTo(c)), M('#3a2a20')); m.position.copy(a).lerp(c, 0.5); m.lookAt(c); rd.add(m); }
  const st = grp('sunTerraces'); b = new Blocks(); const STP = PLACES.sunTerraces;
  for (let c = STP.cols[0]; c <= STP.cols[1]; c++) for (let r = STP.rows[0]; r <= STP.rows[1]; r++) { const [x, z] = toWorld(c, r), h = r >= 17 ? 2 : r === 16 ? 4 : 6; b.box('stone', x, z, 6.02, 6.02, 0, h, '#c4a274', { dist: 'terraces' }); b.box('plain', x, z, 6.04, 6.04, h - 0.1, 0.12, '#9a8a6a');
    for (let row = 0; row < 2; row++) for (let k = 0; k < 2; k++) { const px = x - 1.5 + k * 3, pz = z - 1.4 + row * 2.9; b.tilted('panel', px, pz, 2.7, 2.0, h + 0.75, 0.12, 0.5, '#24346a', { dist: 'terraces' }); b.box('plain', px, pz - 0.55, 0.12, 0.12, h, 1.1, '#8a8a96'); b.box('plain', px, pz + 0.55, 0.12, 0.12, h, 0.5, '#8a8a96'); } }
  b.flush(st);

  // ---- the rest of the plot: blocks of homes and workshops, small parks and trees --------------------------------------------------------
  const fl = grp('town'); b = new Blocks(); let n = 0;
  for (let c = 0; c < 28; c++) for (let r = 0; r < 22; r++) { if (!inPlot(c, r) || used.has(c + ',' + r) || (c <= 5 && r >= 4 && r <= 15)) continue; const [x, z] = toWorld(c, r), hv = hash(c * 1.7, r * 2.3), edge = ((c + 0.5 - 14) / 14) ** 2 + ((r + 0.5 - 11) / 10.5) ** 2;
    // the meadow around Kit's platform at the foot of the ridge stays open, so that nothing stands between the level 2 camera and the terraces
    if (Math.hypot(x - CAMERAS.ridge.eye[0], z - CAMERAS.ridge.eye[2]) < 16) continue;
    if (edge > 0.78 || hv < 0.24) { for (let k = 0; k < 2; k++) { const tx = x + (hash(c, r + k) - 0.5) * 4, tz = z + (hash(c + k, r) - 0.5) * 4; tree(b, tx, tz, 0.8 + hash(c * k, r) * 0.5, 0, n++); } if (hash(r, c) > 0.6) b.box('plain', x + 1, z + 1.5, 2, 0.6, 0.4, 0.12, '#8a5a34'); continue; }
    if (hv < 0.36) { building(b, x, z, 5.2, 4.4, 4 + Math.floor(hash(c, r) * 2) * 1.5, { dist: 'workshops', win: 2, roof: 'pitched', i: n++ }); continue; }
    const h = [9, 9, 12, 12, 15][Math.floor(hash(r * 3, c) * 5)]; building(b, x, z, 5.6, 5.6, h, { dist: 'workshops', win: 1, i: n++, steps: 1 + Math.floor(hash(c, r * 5) * 2) }); }
  b.flush(fl);

  // ---- pools of lamplight on the ground, one for each lamp: additive, warm, and only after dark ---------------------------------------------
  const PN = lamps.length, pg = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), poolGeo = new THREE.InstancedBufferGeometry().copy(pg); poolGeo.instanceCount = PN;
  const iPos = new Float32Array(PN * 4); lamps.forEach(([x, z, d], i) => { iPos.set([x, z, D[d] ?? 0, 0.7 + hash(x, z) * 0.6], i * 4); }); poolGeo.setAttribute('iP', new THREE.InstancedBufferAttribute(iPos, 4));
  const poolMat = new THREE.ShaderMaterial({ uniforms: { uLit: U.uLit, uLampK: U.uLampK, uWet: U.uWet, map: { value: dotTexture() } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec4 iP; uniform float uLit[${U.uLit.value.length}]; uniform float uLampK; uniform float uWet; varying vec2 vU; varying float vK;
      void main() { vU = uv; float lit = 1.0; for (int i = 0; i < ${U.uLit.value.length}; i++) { if (abs(float(i) - iP.z) < 0.5) lit = uLit[i]; } vK = lit * uLampK * iP.w; vec3 p = position * (9.0 + uWet * 5.0); p.x += iP.x; p.z += iP.y; p.y = 0.04; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,
    fragmentShader: 'uniform sampler2D map; varying vec2 vU; varying float vK; void main() { float a = texture2D(map, vU).r; gl_FragColor = vec4(vec3(1.0, 0.62, 0.3) * a * vK * 0.55, 1.0); }' });
  const pools = new THREE.Mesh(poolGeo, poolMat); pools.frustumCulled = false; parent.add(pools);

  return { groups, clock, stopClock, beacon, jarHall, lamps, pools, trees, signs, glassRain, fountain, cups, vane, mastLine, engineTop, bell, pinkHaze, floods: { mat: fMat, group: beamsF } };
}
