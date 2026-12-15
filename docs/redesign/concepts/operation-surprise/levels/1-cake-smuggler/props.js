// Cake Smuggler's own things in the picture, added to the shared house without changing it: the cake box, the kitchen's floor tiles and Blink's
// sweeping cone, the garden's sprinklers, stepping stones and greenhouse doors, and the flattened network of parcel tubes seen like an ant farm.
// Places are plan units [east, south, height] as in ../../house/layout.js; P() turns them into world points.
import { THREE, M, C, glassMat, flat, airMat } from '../../house/mats.js';
import { bl, cyl, ball, grp, P, canvasTex } from '../../house/parts.js';

export const W = (e, s, y = 0) => P(e, s, y);

// ---- the cake box: a white box with a window in its front, a small pink cake inside with ten sugar flowers on top -------------------------------
// setFlowers(n) leaves n flowers on the cake and lays the others at the bottom of the window
export function cakeBox(parent, k = 1) {
  const g = grp(parent), body = M('#fbfaf6');
  bl(g, 0, 0, 0, 0.5 * k, 0.5 * k, 0.5 * k, body); bl(g, 0, 0.5 * k, 0, 0.54 * k, 0.05 * k, 0.54 * k, '#f2eee4');
  const win = new THREE.Mesh(new THREE.PlaneGeometry(0.34 * k, 0.3 * k), glassMat('#e8f6ff', 0.35)); win.position.set(0, 0.24 * k, 0.252 * k); g.add(win);
  bl(g, 0, 0.42 * k, 0.255 * k, 0.44 * k, 0.025 * k, 0.01 * k, '#ff7aa8', { shadow: false });   // a ribbon
  const cake = grp(g, 0, 0.06 * k, 0.05 * k); cyl(cake, 0, 0, 0, 0.16 * k, 0.16 * k, '#ffd6e4'); cyl(cake, 0, 0.16 * k, 0, 0.165 * k, 0.03 * k, '#fff4f8');
  const cols = ['#ff6fae', '#ffd84a', '#9a6cf2', '#5cbd46', '#4fb3ff'], flowers = [];
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, f = ball(cake, Math.sin(a) * 0.11 * k, 0.2 * k, Math.cos(a) * 0.11 * k, 0.025 * k, cols[i % 5], { seg: 8, shadow: false }); f.userData.home = f.position.clone(); flowers.push(f); }
  const api = { root: g, cake, flowers, setFlowers(n) { flowers.forEach((f, i) => { if (i < n) f.position.copy(f.userData.home); else f.position.set((i - 7) * 0.05 * k, -0.04 * k, 0.12 * k); }); return api; } };
  return api;
}

// a flat drawing of the cake box for the page (the top left, and the result): ten flowers in a row of the window, the fallen ones at the bottom
export function cakeSVG(n, big = false) {
  const w = big ? 220 : 96, h = big ? 250 : 112, cols = ['#ff6fae', '#ffd84a', '#9a6cf2', '#5cbd46', '#4fb3ff'];
  let fl = '';
  for (let i = 0; i < 10; i++) { if (i < n) { const x = 34 + (i % 5) * 13, y = 50 + Math.floor(i / 5) * 9; fl += `<g transform="translate(${x} ${y})"><circle r="5" fill="${cols[i % 5]}" stroke="#fff" stroke-width="1.4"/><circle r="1.8" fill="#fff"/></g>`; }
    else { const j = i - n, x = 30 + j * 10, y = 90; fl += `<g transform="translate(${x} ${y}) rotate(${j * 37})"><circle r="4.4" fill="${cols[i % 5]}" opacity=".85" stroke="#fff" stroke-width="1.2"/></g>`; } }
  return `<svg viewBox="0 0 120 140" width="${w}" height="${h}" aria-hidden="true"><rect x="8" y="10" width="104" height="122" rx="6" fill="#fbfaf6" stroke="#cfc6b4" stroke-width="2"/>
<rect x="4" y="6" width="112" height="12" rx="4" fill="#f2eee4" stroke="#cfc6b4" stroke-width="2"/><rect x="20" y="30" width="80" height="70" rx="6" fill="#e8f6ff" stroke="#b9d4e4" stroke-width="2"/>
<rect x="28" y="56" width="64" height="30" rx="6" fill="#ffd6e4"/><rect x="26" y="52" width="68" height="8" rx="4" fill="#fff4f8"/>${fl}<rect x="8" y="112" width="104" height="6" fill="#ff7aa8"/></svg>`;
}

// ---- the kitchen: six pale floor tiles, and Blink's cone (only seen with Sensor Vision on) -------------------------------------------------------
export function kitchenTiles(parent, pts) {
  const mat = new THREE.MeshLambertMaterial({ color: '#f3ead6' });
  return pts.map(([e, s]) => { const t = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.03, 0.9), mat); t.position.copy(W(e, s, 0.315)); t.receiveShadow = true; parent.add(t); return t; });
}
export function blinkCone(parent) {
  const cone = new THREE.Mesh(new THREE.ConeGeometry(1.1, 3.4, 28, 1, true), airMat('#9feff4', 0.22)); cone.renderOrder = 4; parent.add(cone);
  const spot = new THREE.Mesh(new THREE.CircleGeometry(0.75, 28), flat('#9feff4', 0.35)); spot.rotation.x = -Math.PI / 2; spot.renderOrder = 4; parent.add(spot);
  // aim(from, to): the cone stands with its tip at from and its open end round to
  const up = new THREE.Vector3(0, 1, 0);
  return { cone, spot, aim(from, to) { const d = to.clone().sub(from), L = d.length(); cone.scale.set(1, L / 3.4, 1); cone.position.copy(from).add(d.clone().multiplyScalar(0.5)); cone.quaternion.setFromUnitVectors(up, d.normalize().negate()); spot.position.set(to.x, 0.34, to.z); },
    set(v) { cone.visible = spot.visible = v; } };
}

// ---- the garden: a sprinkler with an arc of water and a small rainbow, a stepping stone, a sliding glass door ------------------------------------------
export function sprinkler(parent, e, s, side = 1) {
  const g = grp(parent); g.position.copy(W(e, s, 0)); cyl(g, 0, 0, 0, 0.05, 0.16, '#4a5a6a'); const head = grp(g, 0, 0.16, 0); bl(head, 0, 0, 0, 0.06, 0.06, 0.16, C.brass);
  // the water: a fan of fine drops across the path, drawn as a thin open arc with a little mist, and a small rainbow in it
  const water = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.022, 6, 40, Math.PI), airMat('#cfeaff', 0.6)); head.add(water);
  const mist = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.07, 8, 40, Math.PI), airMat('#e8f6ff', 0.14)); head.add(mist);
  const bow = new THREE.Group(); head.add(bow);
  ['#ff6f6f', '#ffd84a', '#5cbd46', '#4fb3ff', '#9a6cf2'].forEach((c, i) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.36 - i * 0.016, 0.008, 4, 30, Math.PI), airMat(c, 0.32)); bow.add(r); });
  return { root: g, head, water, mist, bow, set(wet, sweep) { water.visible = mist.visible = bow.visible = wet; head.rotation.y = side * (sweep - 0.5) * 1.6; } };
}
export function stone(parent, e, s) { const st = cyl(parent, 0, 0, 0, 0.42, 0.16, '#b8b0a2'); st.position.copy(W(e, s, 0.02)); st.userData.home = st.position.clone(); return st; }
export function slidingDoor(parent, e, s, along = 'z') {
  const g = grp(parent); g.position.copy(W(e, s, 0.4)); const fr = M('#f2f2ee'), gl = glassMat('#e6f6ee', 0.3);
  // the frame stands still; the pane slides
  bl(g, 0, 2.2, 0, 0.12, 0.12, 1.7, fr); for (const sd of [-1, 1]) bl(g, 0, 0, sd * 0.85, 0.12, 2.3, 0.1, fr);
  const pane = grp(g); bl(pane, 0, 0, 0, 0.05, 2.15, 1.5, gl, { shadow: false }); bl(pane, 0, 0, 0.72, 0.08, 2.15, 0.07, fr); bl(pane, 0, 0, -0.72, 0.08, 2.15, 0.07, fr); bl(pane, 0.04, 1.0, 0.55, 0.05, 0.2, 0.05, C.copper);
  return { root: g, pane, set(k) { pane.position.z = -k * 1.45; } };   // k 0 shut, 1 open
}

// ---- the parcel tubes, flattened into one upright plane just behind the front wall, with a cut face of earth behind them -------------------------------
// Each piece is a list of [east, height] points; the plane is at south sP. Glass tube with brass rings at the joints.
export function tubeNet(parent, sP, pieces) {
  const g = grp(parent), glass = glassMat('#cdeef4', 0.3), rim = M(C.brass), out = {};
  for (const [name, pts] of Object.entries(pieces)) {
    const curve = new THREE.CatmullRomCurve3(pts.map(([e, y]) => W(e, sP, y)), false, 'centripetal', 0.2);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(24, pts.length * 18), 0.4, 16, false), glass); tube.renderOrder = 3; g.add(tube);
    const edge = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(24, pts.length * 18), 0.42, 16, false), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.16, side: THREE.BackSide, depthWrite: false })); g.add(edge);
    out[name] = { curve, tube, edge, len: curve.getLength() };
  }
  return { root: g, pieces: out };
}
// the cut face of the earth behind the tubes: layers of soil with small stones, from the floor slab down
export function soilFace(parent, sP, e0, e1, y0, y1) {
  const tex = canvasTex(1024, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8a6a4a'); gr.addColorStop(0.35, '#755638'); gr.addColorStop(1, '#4e3826'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 520; i++) { const x = (Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * w, y = (Math.sin(i * 78.233) * 12543.21 % 1 + 1) % 1 * h, r = 2 + (i % 7); c.fillStyle = ['#a08a70', '#6a5038', '#b8a488', '#5a4430'][i % 4]; c.beginPath(); c.ellipse(x, y, r * 1.4, r, (i % 5) * 0.6, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(40,26,14,.35)'; c.lineWidth = 3; for (let k = 1; k < 4; k++) { c.beginPath(); for (let x = 0; x <= w; x += 32) c.lineTo(x, h * k / 4 + Math.sin(x * 0.013 + k) * 8); c.stroke(); } });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(e1 - e0, y1 - y0), new THREE.MeshLambertMaterial({ map: tex })); m.position.copy(W((e0 + e1) / 2, sP + 1.2, (y0 + y1) / 2)); parent.add(m); m.receiveShadow = true; return m;
}
// the pod: a clear capsule with brass ends and the cake box inside
export function pod(parent) {
  const g = grp(parent), shell = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.65, 8, 20), glassMat('#eaf8ff', 0.3)); shell.rotation.z = Math.PI / 2; shell.renderOrder = 5; g.add(shell);
  for (const sd of [-1, 1]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.045, 8, 24), M(C.brass)); r.rotation.y = Math.PI / 2; r.position.x = sd * 0.34; g.add(r); }
  const box = cakeBox(g, 0.85); box.root.position.set(0, -0.22, 0);
  return { root: g, box };
}
// a hatch at the end of a tube: a brass lid on the floor
export function hatch(parent, e, sP, y) { const g = grp(parent); g.position.copy(W(e, sP, y)); const lid = cyl(g, 0, 0, 0, 0.55, 0.08, C.brass); return { root: g, lid }; }
