// The opening's own things in the picture, added to the shared house without changing it: Granny Wren's basket with the four rolls of bunting on
// yellow plates (on a small stool beside the bench, so that the rolls are side by side for the camera), the bunting that runs out across her lap,
// the two bicycles, Teddy's balloons, the walkie-talkie, and the Honeycrumb Bakery in Eco Town with its baker. No words are drawn on any of them.
import { THREE, M, C, glassMat, glowMat } from '../../house/mats.js';
import { bl, cyl, ball, grp } from '../../house/parts.js';
import { PARTY } from '../../house/layout.js';

export const COLOURS = ['coral', 'teal', 'violet', 'green'];
const YELLOW = '#ffdf3d', WOOD = '#a0703e', WOOD_DARK = '#7a5230', WICKER = '#c89a5a', WICKER_DARK = '#9a6e3a';

// a flag of bunting: a small triangle hanging point down, in a colour, with a lighter edge
const TRI = (() => { const s = new THREE.Shape(); s.moveTo(-0.09, 0); s.lineTo(0.09, 0); s.lineTo(0, -0.16); s.closePath(); return new THREE.ShapeGeometry(s); })();
function flagMat(hex) { const m = new THREE.MeshLambertMaterial({ color: hex, side: THREE.DoubleSide, emissive: hex, emissiveIntensity: 0.08 }); return m; }

// ---- the basket of rolls ------------------------------------------------------------------------------------------------------------------------
// at: the world point of the stool's foot (x, z), the stool's top at y. The rolls stand in a row along x, each on its own yellow plate.
export function basket(parent, x, z, y = 0.32) {
  const g = grp(parent, x, y, z), stoolH = 0.6;
  // the stool: a round seat on three legs
  for (const a of [0, 2.1, 4.2]) bl(g, Math.cos(a) * 0.22, 0, Math.sin(a) * 0.12, 0.07, stoolH, 0.07, WOOD_DARK);
  cyl(g, 0, stoolH, 0, 0.5, 0.07, WOOD, { seg: 28 }).scale.z = 0.5;
  // the basket: a long wicker tray with a rim and a handle over it
  const b = grp(g, 0, stoolH + 0.07, 0); bl(b, 0, 0, 0, 1.06, 0.08, 0.36, WICKER_DARK);
  for (let i = 0; i < 4; i++) bl(b, 0, 0.08 + i * 0.045, 0.17, 1.06, 0.04, 0.03, i % 2 ? WICKER : WICKER_DARK);
  for (let i = 0; i < 4; i++) bl(b, 0, 0.08 + i * 0.045, -0.17, 1.06, 0.04, 0.03, i % 2 ? WICKER_DARK : WICKER);
  for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) bl(b, sx * 0.52, 0.08 + i * 0.045, 0, 0.03, 0.04, 0.36, i % 2 ? WICKER : WICKER_DARK);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.025, 6, 24, Math.PI), M(WICKER_DARK)); handle.position.set(0, 0.24, -0.12); handle.scale.y = 0.55; handle.castShadow = true; b.add(handle);
  const rolls = COLOURS.map((key, i) => {
    const r = grp(b, -0.4 + i * 0.27, 0.08, 0.02), hex = PARTY[key];
    const plate = cyl(r, 0, 0, 0, 0.125, 0.035, M(YELLOW, { raw: true }), { seg: 28 });
    const roll = grp(r, 0, 0.035, 0); cyl(roll, 0, 0, 0, 0.085, 0.24, M(hex, { raw: true }), { seg: 20 }); cyl(roll, 0, 0.24, 0, 0.04, 0.012, '#f4ead2', { seg: 14 });
    // the end of the string with two flags hanging over the front of the basket
    for (let k = 0; k < 2; k++) { const f = new THREE.Mesh(TRI, flagMat(hex)); f.position.set(-0.03 + k * 0.08, 0.12 - k * 0.05, 0.095); f.rotation.z = (k ? -0.25 : 0.2); f.scale.setScalar(0.7); roll.add(f); }
    return { key, hex, g: r, plate, roll, lift: 0 }; });
  return { root: g, b, rolls, top: stoolH + 0.07 + y };
}

// ---- a string of bunting between two world points, with n flags; set(k) shows the share k of it (it runs out from a) -----------------------------
export function bunting(parent, a, b, hex, n = 11, sag = 0.18) {
  const g = grp(parent), flags = [], A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
  const at = (t) => { const p = A.clone().lerp(B, t); p.y -= Math.sin(t * Math.PI) * sag; return p; };
  const pts = []; for (let i = 0; i <= 24; i++) pts.push(at(i / 24));
  const string = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.006, 4, false), M('#f4ead2')); g.add(string);
  const mat = flagMat(hex), dir = B.clone().sub(A).setY(0).normalize(), ry = Math.atan2(dir.x, dir.z) - Math.PI / 2;
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, f = new THREE.Mesh(TRI, mat); f.position.copy(at(t)); f.rotation.y = ry; f.userData.t = t; f.castShadow = true; g.add(f); flags.push(f); }
  const api = { root: g, flags, string,
    set(k) { string.scale.set(1, 1, 1); string.visible = k > 0.02; flags.forEach((f) => { f.visible = f.userData.t <= k + 0.001; }); return api; },
    colour(h) { mat.color.set(h); mat.emissive.set(h); return api; } };
  return api.set(1);
}

// ---- a bicycle, facing +z, wheels 0.66 across ------------------------------------------------------------------------------------------------
export function bicycle(parent, hex = '#2f5fa8') {
  const g = grp(parent), frame = M(hex), tyre = M('#24262c'), steel = M('#c0c4c8');
  const wheels = [];
  for (const z of [-0.55, 0.55]) { const w = grp(g, 0, 0.36, z); const t = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.035, 8, 28), tyre); t.rotation.y = Math.PI / 2; t.castShadow = true; w.add(t);
    for (let i = 0; i < 4; i++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.62, 0.01), steel); sp.rotation.x = i * Math.PI / 4; w.add(sp); } wheels.push(w); }
  const bar = (y0, z0, y1, z1, th = 0.045) => { const len = Math.hypot(y1 - y0, z1 - z0), m = new THREE.Mesh(new THREE.BoxGeometry(th, len, th), frame); m.position.set(0, (y0 + y1) / 2, (z0 + z1) / 2); m.rotation.x = Math.atan2(z1 - z0, y1 - y0); m.castShadow = true; g.add(m); return m; };
  bar(0.36, -0.55, 0.82, -0.12); bar(0.82, -0.12, 0.86, 0.42); bar(0.36, 0.55, 0.86, 0.42); bar(0.36, -0.55, 0.42, 0.05); bar(0.42, 0.05, 0.82, -0.12);
  bl(g, 0, 0.84, -0.18, 0.14, 0.05, 0.26, '#2a2a30');                               // the saddle
  bl(g, 0, 0.96, 0.44, 0.5, 0.035, 0.035, '#2a2a30');                                // the handlebars
  bl(g, 0, 0.86, 0.48, 0.035, 0.12, 0.035, steel);
  const bell = cyl(g, 0.18, 0.98, 0.44, 0.03, 0.03, C.brass, { seg: 10 });
  return { root: g, wheels, bell, roll(d) { for (const w of wheels) w.rotation.x -= d / 0.33; } };
}

// ---- a bunch of balloons on strings, held at the hand; colour(hex) changes them ------------------------------------------------------------------
export function balloons(parent, hex, n = 5) {
  const g = grp(parent), mat = new THREE.MeshLambertMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.12 }), spots = [], strings = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r = i ? 0.17 : 0, x = Math.cos(a) * r, z = Math.sin(a) * r * 0.7, y = 0.9 + (i % 2) * 0.12 + (i ? 0 : 0.2);
    const bal = ball(g, x, y, z, 0.15, mat, { seg: 18 }); bal.scale.y = 1.18; spots.push(ball(bal, 0.05, 0.06, 0.12, 0.03, '#ffffff', { seg: 8, shadow: false }));
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1, 4), M('#f4f0e8')); const top = new THREE.Vector3(x, y - 0.17, z), len = top.length(); s.scale.y = len; s.position.copy(top.clone().multiplyScalar(0.5));
    s.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), top.clone().normalize()); g.add(s); strings.push(s); }
  return { root: g, colour(h) { mat.color.set(h); mat.emissive.set(h); } };
}

// ---- the walkie-talkie Juno hands over: a small box with a stub of an aerial and a speaker grille (not connected to anything) --------------------
export function walkie(parent) {
  const g = grp(parent); bl(g, 0, 0, 0, 0.12, 0.2, 0.06, '#f08a3a'); bl(g, 0, 0.04, 0.031, 0.09, 0.08, 0.005, '#2a3048', { shadow: false });
  cyl(g, 0.035, 0.2, 0, 0.012, 0.12, '#2a2a30', { seg: 8 }); ball(g, 0.035, 0.33, 0, 0.018, '#2a2a30', { seg: 8 });
  return { root: g };
}

// ---- the Honeycrumb Bakery in Eco Town: a cream shop with a pink and white awning, a honeycomb drawn over the door, a window of cakes, and the
// baker in a white apron and tall white hat at the door, who waves as the van goes by. It faces +x (the road) unless turned.
export function bakery(parent, x, z, ry = 0) {
  const g = grp(parent, x, 0, z, ry), k = 1.6;
  bl(g, 0, 0, 0, 5 * k, 3.6 * k, 4.4 * k, '#f6efe2'); bl(g, 0, 3.6 * k, 0, 5.4 * k, 0.5 * k, 4.8 * k, '#c86a8a'); bl(g, 0, 4.1 * k, 0, 4.2 * k, 0.6 * k, 3.6 * k, '#b05878');
  // the awning over the front (the +x side): pink and white stripes
  for (let i = 0; i < 8; i++) { const st = bl(g, 2.5 * k + 0.5, 2.6 * k, -1.75 * k + i * 0.5 * k, 1.1, 0.12, 0.5 * k, i % 2 ? '#ffffff' : '#ff86b0'); st.rotation.z = -0.35; }
  // the honeycomb over the door: six-sided cells drawn on a board
  const hex6 = new THREE.CylinderGeometry(0.28, 0.28, 0.06, 6), honey = M('#f2c35a', { raw: true });
  for (const [a, b] of [[0, 0], [0.5, 0.29], [-0.5, 0.29], [0, 0.58], [0.5, -0.29], [-0.5, -0.29], [0, -0.58]]) { const c = new THREE.Mesh(hex6, honey); c.rotation.z = Math.PI / 2; c.position.set(2.5 * k + 0.04, 3.25 * k + a * 0.7, b * 1.2); g.add(c); }
  // the window of cakes and the door
  bl(g, 2.5 * k + 0.02, 0.9, -1.2 * k, 0.04, 1.5 * k, 1.8 * k, glassMat('#e6f4f8', 0.5), { shadow: false });
  for (let i = 0; i < 4; i++) { cyl(g, 2.5 * k - 0.3, 1.2 + (i % 2) * 0.9, -1.9 * k + i * 0.45 * k, 0.3, 0.35, ['#ffd6e4', '#f2c35a', '#ffffff', '#c86a8a'][i], { seg: 14 }); }
  bl(g, 2.5 * k + 0.02, 0, 1.0 * k, 0.06, 2.6 * k, 1.3 * k, '#c86a8a');
  bl(g, 2.5 * k + 0.05, 1.3 * k, 1.0 * k + 0.4, 0.06, 0.12, 0.12, C.brass);
  // the baker, a little larger than life so that the wave can be seen from the van: white apron and tall hat, one arm that waves
  const baker = grp(g, 2.5 * k + 0.9, 0, 0.2 * k, Math.PI / 2), s = 1.5, skin = '#d39a6a';
  for (const sd of [-1, 1]) bl(baker, sd * 0.13 * s, 0, 0, 0.18 * s, 0.8 * s, 0.22 * s, '#3a4050');
  bl(baker, 0, 0.8 * s, 0, 0.56 * s, 0.75 * s, 0.32 * s, '#fbfbf8'); bl(baker, 0, 0.95 * s, 0.17 * s, 0.42 * s, 0.55 * s, 0.02, '#f0b0c8', { shadow: false });
  bl(baker, 0, 1.6 * s, 0, 0.36 * s, 0.38 * s, 0.34 * s, skin); bl(baker, 0, 1.98 * s, 0, 0.4 * s, 0.42 * s, 0.38 * s, '#ffffff'); bl(baker, 0, 1.96 * s, 0, 0.44 * s, 0.08 * s, 0.42 * s, '#f2eee4');
  for (const sd of [-1, 1]) ball(baker, sd * 0.08 * s, 1.78 * s, 0.17 * s, 0.03 * s, '#1d2238', { seg: 8, shadow: false });
  const armL = grp(baker, -0.34 * s, 1.5 * s, 0); bl(armL, 0, -0.6 * s, 0, 0.14 * s, 0.6 * s, 0.14 * s, '#fbfbf8');
  const armR = grp(baker, 0.34 * s, 1.5 * s, 0); bl(armR, 0, -0.6 * s, 0, 0.14 * s, 0.6 * s, 0.14 * s, '#fbfbf8'); bl(armR, 0, -0.75 * s, 0, 0.16 * s, 0.16 * s, 0.16 * s, skin);
  // a warm light in the shop
  bl(g, 0, 3.4 * k, 0, 3 * k, 0.05, 3 * k, glowMat('#ffe2b0', 1.1), { shadow: false });
  return { root: g, baker, wave(t, on) { armR.rotation.z = on ? 2.4 + Math.sin(t * 9) * 0.45 : 0.08; armL.rotation.z = -0.08; } };
}
