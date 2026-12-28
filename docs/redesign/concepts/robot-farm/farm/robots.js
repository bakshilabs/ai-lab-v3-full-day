// The four farm robots (DIRECTION.md section 4): white enamel bodies with one trim colour each, a screen for a face with two big eyes and a
// mouth, one lamp, and the team's emblem on the side. They are eager and a little clumsy, never frightening.
//
//   robot(parent, name, { at: [x, y, z], turn, emblem })   name is 'pip', 'digby', 'fern' or 'drip'; emblem is 'apple', 'bee', 'raindrop',
//     'leaf' or null. It gives a group with:
//       lamp(state)      'sure' (a steady green lamp), 'unsure' (a slowly blinking pale blue lamp and a question mark on the face) or 'off'
//       face(mood)       'happy', 'neutral', 'wonder' (round eyes), 'oops' (a wobbly mouth), 'proud' (closed happy eyes), 'sleep'
//       look(dx, dy)     the eyes look across the screen, each from -1 to 1;  lookAt3(x, y, z): the eyes and head turn towards a point
//       emblem(name)     puts the team's badge on the side
//       wave(), nod(), hop(), whirr(sec)   small moves that can be awaited;  tick(t, dt)
//       height           how tall it is, to the top of the lamp;  parts: the named joints of the robot (below)
//   pip     parts.arm { sh, el, wr, grip } (one long arm), parts.lens (the round camera eye, which can turn)
//   digby   parts.scanner(on) lights the scanner underneath, parts.claw { arm, fingers }
//   fern    parts.telescope(k) slides the magnifying lens out, from 0 (in) to 1 (out); parts.lensAt() is where the lens is in the world
//   drip    parts.water(n) shows n of the four bands of water in the clear tank (it can be a fraction), parts.trunk (the hose's joints), parts.spray(on)
//   o.trim: another trim colour (My Robot Farm paints the robot with it); without it the robot has its own colour
//   TRIM: the trim colour of each robot;  EMBLEMS: the names of the four badges
import { THREE, mat, box, cyl, ball, rbox, group, canvasTex, hash } from './mats.js';
export const TRIM = { pip: '#f2604f', digby: '#13a294', fern: '#8a5ad6', drip: '#3f9fe6' };
export const EMBLEMS = ['apple', 'bee', 'raindrop', 'leaf'];
const ENAMEL = mat('#f6f3ec', { clear: true, rough: 0.28 }), RUBBER = mat('#2a2b30', { rough: 0.7 }), STEEL = mat('#b9c2c9', { rough: 0.25, metal: 0.8 }), DARK = mat('#30343c', { rough: 0.4, metal: 0.3 });

// ---- the badge of the team: a round enamel badge with a picture -------------------------------------------------------------------------
const EMB = {};
export function emblemTex(name) { if (EMB[name]) return EMB[name]; return (EMB[name] = canvasTex(256, 256, (x) => {
  x.fillStyle = '#2b3a55'; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); x.fillStyle = '#f7f1e3'; x.beginPath(); x.arc(128, 128, 108, 0, 7); x.fill();
  x.lineWidth = 8; x.strokeStyle = '#2b3a55'; x.lineJoin = 'round';
  if (name === 'apple') { x.fillStyle = '#d6372d'; x.beginPath(); x.moveTo(128, 92); x.bezierCurveTo(70, 60, 48, 120, 72, 166); x.bezierCurveTo(90, 200, 116, 196, 128, 186); x.bezierCurveTo(140, 196, 166, 200, 184, 166); x.bezierCurveTo(208, 120, 186, 60, 128, 92); x.fill(); x.stroke();
    x.fillStyle = '#3f8a3a'; x.beginPath(); x.ellipse(150, 70, 24, 11, -0.6, 0, 7); x.fill(); x.stroke(); x.beginPath(); x.moveTo(128, 92); x.lineTo(124, 58); x.stroke(); x.fillStyle = 'rgba(255,255,255,0.6)'; x.beginPath(); x.ellipse(92, 120, 9, 18, 0.3, 0, 7); x.fill(); }
  if (name === 'bee') { x.fillStyle = '#d9a03a'; x.beginPath(); x.ellipse(128, 138, 58, 44, 0, 0, 7); x.fill(); x.fillStyle = '#2b3a55'; x.fillRect(110, 96, 14, 86); x.fillRect(140, 96, 14, 86); x.beginPath(); x.ellipse(128, 138, 58, 44, 0, 0, 7); x.stroke();
    x.fillStyle = 'rgba(200,230,250,0.9)'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(128 + s * 26, 82, 22, 30, s * 0.5, 0, 7); x.fill(); x.stroke(); } x.fillStyle = '#2b3a55'; x.beginPath(); x.arc(76, 132, 16, 0, 7); x.fill(); }
  if (name === 'raindrop') { x.fillStyle = '#3f9fe6'; x.beginPath(); x.moveTo(128, 44); x.bezierCurveTo(150, 90, 186, 120, 186, 158); x.arc(128, 158, 58, 0, Math.PI); x.bezierCurveTo(70, 120, 106, 90, 128, 44); x.fill(); x.stroke(); x.fillStyle = 'rgba(255,255,255,0.7)'; x.beginPath(); x.ellipse(104, 160, 10, 22, 0.2, 0, 7); x.fill(); }
  if (name === 'leaf') { x.fillStyle = '#4fa04a'; x.beginPath(); x.moveTo(70, 190); x.bezierCurveTo(60, 110, 120, 56, 196, 56); x.bezierCurveTo(200, 140, 150, 196, 70, 190); x.fill(); x.stroke(); x.beginPath(); x.moveTo(70, 190); x.lineTo(176, 76); x.stroke(); for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(96 + i * 20, 162 - i * 22); x.lineTo(84 + i * 22, 132 - i * 24); x.stroke(); } }
}, { clamp: true })); }

// ---- the screen face --------------------------------------------------------------------------------------------------------------------
function screen(parent, w, h, x, y, z, trim) {
  const c = document.createElement('canvas'); c.width = 320; c.height = Math.round(320 * h / w); const ctx = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.12, 1.12, 1.12) })); m.position.set(x, y, z); parent.add(m);
  // a glass rim round the screen
  const st = { dx: 0, dy: 0, mood: 'happy', q: false, qk: 0, blink: 0, drawn: '' };   // qk: how far the "not sure" drawing has come in, 0 to 1 (backlog 1.2)
  function draw() { const q = st.qk, key = `${st.dx.toFixed(2)}${st.dy.toFixed(2)}${st.mood}${q.toFixed(2)}${st.blink.toFixed(1)}`; if (key === st.drawn) return; st.drawn = key; const W = c.width, H = c.height;
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#16304a'); g.addColorStop(1, '#0b1a2b'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(120,200,255,0.05)'; for (let yy = 0; yy < H; yy += 6) ctx.fillRect(0, yy, W, 2);
    const ex = W * 0.27, ey = H * 0.44, er = Math.min(W * 0.13, H * 0.3), col = '#dff7ff', ink = '#0b1a2b';
    ctx.shadowColor = '#7fdcff'; ctx.shadowBlur = 14;
    for (const s of [-1, 1]) { const cx = W / 2 + s * ex + (s > 0 ? -W * 0.03 * q : 0), cy = ey;
      ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = er * 0.32; ctx.lineCap = 'round';
      if (st.mood === 'proud' || st.mood === 'sleep') { ctx.beginPath(); if (st.mood === 'proud') ctx.arc(cx, cy + er * 0.3, er * 0.75, Math.PI * 1.15, Math.PI * 1.85); else { ctx.moveTo(cx - er * 0.7, cy); ctx.lineTo(cx + er * 0.7, cy); } ctx.stroke(); continue; }
      const open = Math.max(0.08, 1 - st.blink), ry = er * (st.mood === 'wonder' ? 1.12 : 1) * open, rx = er * (st.mood === 'wonder' ? 1.0 : 0.86);
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 7); ctx.fill();
      if (open > 0.3) { ctx.shadowBlur = 0; ctx.fillStyle = ink; ctx.beginPath(); ctx.ellipse(cx + st.dx * rx * 0.38, cy + st.dy * ry * 0.35, rx * 0.5, ry * 0.56, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(cx + st.dx * rx * 0.38 + rx * 0.2, cy + st.dy * ry * 0.35 - ry * 0.22, rx * 0.15, 0, 7); ctx.fill(); ctx.shadowBlur = 14; }
      if (q > 0.01 && s < 0) { ctx.globalAlpha = q; ctx.beginPath(); ctx.moveTo(cx - er * 0.9, cy - er * 1.45); ctx.lineTo(cx + er * 0.7, cy - er * 1.7); ctx.stroke(); ctx.globalAlpha = 1; } }
    // the mouth
    ctx.strokeStyle = col; ctx.lineWidth = er * 0.26; ctx.beginPath(); const my = H * 0.8, mw = W * 0.14;
    if (st.mood === 'oops') { ctx.moveTo(W / 2 - mw, my); for (let i = 1; i <= 4; i++) ctx.lineTo(W / 2 - mw + i * mw / 2, my + (i % 2 ? -er * 0.18 : er * 0.12)); }
    else if (st.mood === 'wonder' || q > 0.5) { ctx.ellipse(W / 2, my, er * 0.22, er * 0.26, 0, 0, 7); }
    else if (st.mood === 'neutral' || st.mood === 'sleep') { ctx.moveTo(W / 2 - mw * 0.7, my); ctx.lineTo(W / 2 + mw * 0.7, my); }
    else { ctx.arc(W / 2, my - er * 0.75, er * 0.85, Math.PI * 0.25, Math.PI * 0.75); }
    ctx.stroke();
    if (q > 0.01) { ctx.globalAlpha = q; ctx.shadowColor = '#bfe4ff'; ctx.fillStyle = '#bfe4ff'; ctx.font = `900 ${Math.round(H * 0.5)}px Bricolage Grotesque, Arial, sans-serif`; ctx.textAlign = 'center'; ctx.fillText('?', W * 0.9, H * 0.48); ctx.globalAlpha = 1; }
    ctx.shadowBlur = 0; tex.needsUpdate = true; }
  draw(); return { mesh: m, st, draw };
}
// the one lamp on the robot's head: a steady green lamp, or a slowly blinking pale blue one
function lampOn(parent, x, y, z, r = 0.05) { const g = group(parent, x, y, z); cyl(g, 0, 0, 0, r * 1.15, r * 0.5, STEEL); const bulbM = new THREE.MeshStandardMaterial({ color: '#cfd6d8', roughness: 0.15, emissive: '#000000', transparent: true, opacity: 0.95 }); const bulb = ball(g, 0, r * 0.5, 0, r, bulbM, { seg: 20, seg2: 12, sy: 1.1 });
  const lightG = new THREE.PointLight('#5dff9a', 0, 1.2, 2); lightG.position.y = r; g.add(lightG); let state = 'off';
  // k dims the glow (Crop Doctor's end halves it, proud plan D1); it is 1 everywhere else
  return { g, k: 1, set(s) { state = s; }, tick(t) { const on = state === 'sure' ? 1 : state === 'unsure' ? 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 3.2)) : 0; const col = state === 'sure' ? '#39e07a' : '#a8d8ff';
    bulbM.emissive.set(col).multiplyScalar(on * 2.6 * this.k); bulbM.color.set(state === 'off' ? '#cfd6d8' : col); lightG.color.set(col); lightG.intensity = on * 0.5 * this.k; }, get state() { return state; } }; }
const wheel = (p, x, y, z, r, w, trim) => { const g = group(p, x, y, z); cyl(g, 0, -w / 2, 0, r, w, RUBBER, { rz: Math.PI / 2, seg: 20 }).position.set(0, 0, 0); const hub = cyl(g, 0, 0, 0, r * 0.55, w + 0.01, mat(trim, { rough: 0.35 }), { rz: Math.PI / 2, seg: 16 }); hub.position.set(0, 0, 0); return g; };
function badge(p, name, x, y, z, r, ry) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 32), new THREE.MeshStandardMaterial({ map: emblemTex(name || 'apple'), roughness: 0.25, envMapIntensity: 1.2 })); m.position.set(x, y, z); m.rotation.y = ry; m.visible = !!name; p.add(m); return m; }

export function robot(parent, name = 'pip', o = {}) {
  const trim = o.trim || TRIM[name], T = mat(trim, { clear: true, rough: 0.3 }), root = group(parent, ...(o.at || [0, 0, 0]), o.turn || 0); root.name = name; root.userData.kind = 'robot'; root.userData.robot = name;
  const body = group(root); const parts = {}; let face, lamp, head, badges = [], height = 1;
  if (name === 'pip') {
    wheel(body, 0, 0.1, 0.2, 0.1, 0.07, trim); for (const s of [-1, 1]) wheel(body, s * 0.22, 0.1, -0.16, 0.1, 0.07, trim);
    rbox(body, 0, 0.1, 0, 0.5, 0.12, 0.52, 0.04, T); rbox(body, 0, 0.2, 0, 0.44, 0.4, 0.4, 0.07, ENAMEL); box(body, 0, 0.3, 0, 0.452, 0.06, 0.412, T, { cast: false });
    badges.push(badge(body, o.emblem, -0.222, 0.47, 0, 0.09, -Math.PI / 2), badge(body, o.emblem, 0.222, 0.47, 0, 0.09, Math.PI / 2));
    cyl(body, 0, 0.6, 0, 0.07, 0.08, STEEL);
    head = group(body, 0, 0.66, 0); rbox(head, 0, 0, 0, 0.52, 0.36, 0.34, 0.08, ENAMEL); for (const s of [-1, 1]) cyl(head, s * 0.27, 0.18, 0, 0.07, 0.04, T, { rz: Math.PI / 2 });
    rbox(head, 0, 0.04, 0.12, 0.44, 0.28, 0.1, 0.04, mat('#1a2230', { rough: 0.2 })); face = screen(head, 0.4, 0.24, 0, 0.18, 0.172, trim);
    lamp = lampOn(head, -0.08, 0.36, 0, 0.05);
    // the round camera eye on top of the head, which turns when Pip looks at something closely
    const lens = group(head, 0.14, 0.36, 0.05); cyl(lens, 0, 0, 0, 0.075, 0.07, T); const barrel = group(lens, 0, 0.08, 0.02); cyl(barrel, 0, 0, 0, 0.06, 0.1, DARK, { rx: Math.PI / 2 }).position.set(0, 0, 0.05);
    const glass = ball(barrel, 0, 0, 0.1, 0.045, mat('#13202e', { rough: 0.05, metal: 0.2, env: 2 }), { sz: 0.45 }); const ring = cyl(barrel, 0, 0, 0.08, 0.064, 0.02, T, { rx: Math.PI / 2 }); parts.lens = barrel; parts.lensRing = ring;
    // one long arm on the right side
    const sh = group(body, 0.25, 0.52, 0.02); ball(sh, 0, 0, 0, 0.06, T); const el = group(sh, 0, -0.34, 0); cyl(sh, 0, -0.34, 0, 0.04, 0.34, ENAMEL); ball(el, 0, 0, 0, 0.052, T);
    const wr = group(el, 0, -0.32, 0); cyl(el, 0, -0.32, 0, 0.036, 0.32, ENAMEL); ball(wr, 0, 0, 0, 0.045, STEEL); const grip = group(wr, 0, -0.04, 0); for (const s of [-1, 1]) { const f = group(grip, s * 0.035, 0, 0); box(f, 0, -0.1, 0, 0.022, 0.1, 0.05, T); box(f, -s * 0.012, -0.1, 0, 0.022, 0.03, 0.05, T); }
    parts.arm = { sh, el, wr, grip }; sh.rotation.set(-0.5, 0, 0.25); el.rotation.set(-1.25, 0, 0); wr.rotation.set(-0.2, 0, 0);
    height = 0.66 + 0.36 + 0.1;
  }
  if (name === 'digby') {
    for (const s of [-1, 1]) { rbox(body, s * 0.42, 0.06, 0, 0.16, 0.16, 0.86, 0.04, T); for (const z of [-0.3, 0, 0.3]) wheel(body, s * 0.53, 0.11, z, 0.11, 0.07, trim);
      rbox(body, s * 0.38, 0.2, 0, 0.12, 0.34, 0.42, 0.04, ENAMEL); }
    rbox(body, 0, 0.5, 0, 0.96, 0.2, 0.64, 0.06, ENAMEL); box(body, 0, 0.56, 0, 0.972, 0.05, 0.652, T, { cast: false });
    badges.push(badge(body, o.emblem, -0.487, 0.6, -0.1, 0.08, -Math.PI / 2), badge(body, o.emblem, 0.487, 0.6, -0.1, 0.08, Math.PI / 2));
    head = group(body, 0, 0.64, 0.24); rbox(head, 0, 0, 0, 0.5, 0.3, 0.26, 0.07, ENAMEL); rbox(head, 0, 0.03, 0.1, 0.42, 0.24, 0.08, 0.03, mat('#1a2230', { rough: 0.2 })); face = screen(head, 0.38, 0.2, 0, 0.15, 0.142, trim);
    lamp = lampOn(head, 0, 0.3, -0.02, 0.045);
    // the scanner underneath: a bar that glows teal and shines a thin sheet of light onto the row
    const scanM = new THREE.MeshStandardMaterial({ color: '#0d3b3a', emissive: '#29e3cf', emissiveIntensity: 0, roughness: 0.3 }); box(body, 0, 0.46, 0.05, 0.6, 0.04, 0.12, scanM, { cast: false });
    const beamM = new THREE.MeshBasicMaterial({ color: '#4cf2df', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }); const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.42, 0.46, 4, 1, true), beamM); beam.rotation.y = Math.PI / 4; beam.scale.set(1, 1, 0.25); beam.position.set(0, 0.23, 0.05); body.add(beam);
    parts.scanner = (on) => { scanM.emissiveIntensity = on ? 2.4 : 0; beamM.opacity = on ? 0.18 : 0; };
    const arm = group(body, 0, 0.42, 0.3); cyl(arm, 0, -0.16, 0, 0.025, 0.16, STEEL); const fingers = group(arm, 0, -0.17, 0); for (const s of [-1, 1]) { const f = group(fingers, s * 0.03, 0, 0); box(f, 0, -0.08, 0, 0.02, 0.08, 0.04, T); } parts.claw = { arm, fingers };
    height = 0.64 + 0.3 + 0.08;
  }
  if (name === 'fern') {
    cyl(body, 0, 0.04, 0, 0.26, 0.12, T, { seg: 28 }); for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; wheel(body, Math.cos(a) * 0.17, 0.05, Math.sin(a) * 0.17, 0.05, 0.04, trim); }
    cyl(body, 0, 0.16, 0, 0.2, 0.06, ENAMEL, { r2: 0.12, seg: 24 }); cyl(body, 0, 0.2, 0, 0.045, 0.95, ENAMEL); for (const y of [0.45, 0.78]) cyl(body, 0, y, 0, 0.06, 0.04, T);
    rbox(body, 0, 0.44, 0.0, 0.24, 0.3, 0.2, 0.05, ENAMEL); badges.push(badge(body, o.emblem, 0, 0.6, 0.102, 0.07, 0));
    head = group(body, 0, 1.12, 0); rbox(head, 0, 0, 0, 0.4, 0.3, 0.28, 0.08, ENAMEL); rbox(head, 0, 0.03, 0.1, 0.34, 0.24, 0.1, 0.03, mat('#1a2230', { rough: 0.2 })); face = screen(head, 0.31, 0.2, 0, 0.15, 0.152, trim);
    lamp = lampOn(head, 0, 0.3, -0.02, 0.045); for (const s of [-1, 1]) cyl(head, s * 0.21, 0.15, 0, 0.05, 0.03, T, { rz: Math.PI / 2 });
    // the magnifying lens: it telescopes out from the side of the head and stops in front of one eye
    const tele = group(head, -0.21, 0.22, 0.05); const segs = []; for (let i = 0; i < 3; i++) { const sg = group(tele, 0, 0, 0); cyl(sg, 0, 0, 0, 0.03 - i * 0.006, 0.2, i ? ENAMEL : T, { rx: Math.PI / 2 }).position.set(0, 0, 0.1); segs.push(sg); }
    const lensG = group(tele, 0, 0, 0); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.018, 10, 32), T); lensG.add(ring); const gl = new THREE.Mesh(new THREE.CircleGeometry(0.095, 32), new THREE.MeshPhysicalMaterial({ color: '#e8f6ff', roughness: 0.02, transparent: true, opacity: 0.22, envMapIntensity: 2, clearcoat: 1 })); lensG.add(gl);
    parts.telescope = (k) => { segs.forEach((sg, i) => { sg.position.z = k * (i + 1) * 0.12; }); lensG.position.set(0.1 + k * 0.02, -0.06, 0.24 + k * 0.38); lensG.rotation.set(0, 0, 0); };
    parts.telescope(o.telescope ?? 0); parts.lensG = lensG; parts.lensAt = () => { lensG.updateMatrixWorld(); return lensG.getWorldPosition(new THREE.Vector3()); };
    height = 1.12 + 0.3 + 0.1;
  }
  if (name === 'drip') {
    rbox(body, 0, 0.1, 0, 0.66, 0.14, 0.66, 0.05, T); for (const sx of [-1, 1]) for (const sz of [-1, 1]) wheel(body, sx * 0.34, 0.1, sz * 0.22, 0.1, 0.07, trim);
    cyl(body, 0, 0.24, 0, 0.34, 0.06, ENAMEL, { seg: 32 }); const tank = cyl(body, 0, 0.3, 0, 0.32, 0.56, new THREE.MeshPhysicalMaterial({ color: '#dff2ff', roughness: 0.04, transparent: true, opacity: 0.28, clearcoat: 1, envMapIntensity: 1.8, depthWrite: false }), { seg: 32, cast: false });
    const water = cyl(body, 0, 0.3, 0, 0.29, 0.5, new THREE.MeshStandardMaterial({ color: '#2f8fe0', roughness: 0.15, transparent: true, opacity: 0.85, emissive: '#0e4a8a', emissiveIntensity: 0.25 }), { seg: 32, cast: false });
    for (let i = 1; i <= 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.322, 0.006, 6, 40), mat('#ffffff', { rough: 0.3 })); r.rotation.x = Math.PI / 2; r.position.y = 0.3 + i * 0.125; body.add(r); }
    cyl(body, 0, 0.86, 0, 0.34, 0.06, ENAMEL, { seg: 32 }); box(body, 0, 0.9, 0, 0.7, 0.03, 0.7, T, { cast: false }).scale.set(0.97, 1, 0.97);
    badges.push(badge(body, o.emblem, 0, 0.18, 0.331, 0.06, 0));
    parts.water = (n) => { const k = Math.max(0.001, Math.min(4, n)) / 4; water.scale.y = k; water.position.y = 0.3 + 0.25 * k; };
    parts.water(o.water ?? 4);
    head = group(body, 0, 0.92, 0); rbox(head, 0, 0, 0, 0.46, 0.32, 0.32, 0.08, ENAMEL); rbox(head, 0, 0.04, 0.11, 0.38, 0.24, 0.1, 0.03, mat('#1a2230', { rough: 0.2 })); face = screen(head, 0.34, 0.2, 0, 0.16, 0.162, trim);
    lamp = lampOn(head, 0, 0.32, -0.02, 0.045);
    // the hose, like an elephant's trunk: a chain of joints from under the face, ending in a blue nozzle
    const trunk = []; let p = group(head, 0, 0.0, 0.14); p.rotation.x = 0.5; for (let i = 0; i < 8; i++) { cyl(p, 0, -0.08, 0, 0.04 - i * 0.002, 0.08, i % 2 ? T : ENAMEL, { seg: 12 }); trunk.push(p); p = group(p, 0, -0.08, 0); p.rotation.x = -0.12; }
    cyl(p, 0, -0.06, 0, 0.05, 0.06, T, { r2: 0.03 }); parts.trunk = trunk; parts.nozzle = p;
    const sprayM = new THREE.MeshBasicMaterial({ color: '#bfe6ff', transparent: true, opacity: 0, depthWrite: false }); const spray = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.5, 12, 1, true), sprayM); spray.position.y = -0.3; spray.rotation.x = Math.PI; p.add(spray); parts.spray = (on) => { sprayM.opacity = on ? 0.45 : 0; };
    height = 0.92 + 0.32 + 0.09;
  }
  // ---- moves ---------------------------------------------------------------------------------------------------------------------------
  const moves = []; const add = (sec, fn) => new Promise((res) => moves.push({ t0: null, sec, fn, res }));
  let blinkAt = 2 + hash(name.length) * 2, lookT = { dx: 0, dy: 0 }, lookGoal = { dx: 0, dy: 0 }, lookOn = false;
  // backlog 1.2: the lamp's light changes at once, but the face follows a new lamp state only after the last one has been held for 0.5 s,
  // and the "not sure" drawing then eases in or out over 0.25 s (face.st.qk), so a quick run of lamp changes never makes the face snap
  let qWant = false, qSince = 1e9, qInit = true;
  root.lamp = (s) => { lamp.set(s); qWant = s === 'unsure'; if (qInit) { qInit = false; face.st.q = qWant; face.st.qk = qWant ? 1 : 0; face.draw(); } return root; };
  root.lampDim = (k) => { lamp.k = k; return root; };
  root.face = (m) => { face.st.mood = m; face.draw(); return root; };
  root.look = (dx, dy) => { if (!lookOn) lookT = { dx: face.st.dx, dy: face.st.dy }; lookGoal = { dx, dy }; lookOn = true; return root; };
  root.lookNow = () => ({ dx: face.st.dx, dy: face.st.dy, goal: { ...lookGoal }, qk: face.st.qk });   // for the twitch check (backlog 1.4)
  root.lookAt3 = (x, y, z) => { const h = head.getWorldPosition(new THREE.Vector3()), loc = root.worldToLocal(new THREE.Vector3(x, y, z)), hl = root.worldToLocal(h); const d = loc.sub(hl); if (d.z < 0.15) return root;   // backlog 1.1: a point behind the robot is ignored, so the look never flips from one side to the other
    root.look(Math.max(-1, Math.min(1, Math.atan2(d.x, d.z) * 1.4)), Math.max(-1, Math.min(1, -Math.atan2(d.y, Math.hypot(d.x, d.z)) * 1.6))); return root; };
  root.emblem = (n) => { badges.forEach((b) => { b.visible = !!n; if (n) b.material.map = emblemTex(n); b.material.needsUpdate = true; }); return root; };
  root.wave = (sec = 1.2) => { if (name === 'pip') { const sh = parts.arm.sh, r0 = sh.rotation.clone(), e0 = parts.arm.el.rotation.x; return add(sec, (k) => { const on = Math.sin(Math.min(1, k * 3, (1 - k) * 3) * Math.PI / 2); sh.rotation.x = r0.x * (1 - on) + (-2.8) * on; sh.rotation.z = r0.z + Math.sin(k * Math.PI * 6) * 0.3 * on; parts.arm.el.rotation.x = e0 * (1 - on) - 0.3 * on; if (k >= 1) { sh.rotation.copy(r0); parts.arm.el.rotation.x = e0; } }); }
    return add(sec, (k) => { head.rotation.z = Math.sin(k * Math.PI * 4) * 0.15 * Math.sin(k * Math.PI); }); };
  root.nod = (sec = 0.6) => add(sec, (k) => { head.rotation.x = Math.sin(k * Math.PI * 2) * 0.16; });
  let hopY = 0; root.hop = (sec = 0.5) => add(sec, (k) => { hopY = Math.sin(k * Math.PI) * 0.08; });
  root.whirr = (sec = 0.6) => add(sec, (k) => { body.rotation.z = Math.sin(k * Math.PI * 10) * 0.02 * Math.sin(k * Math.PI); });
  root.tick = (t, dt = 0.016) => { lamp.tick(t); body.position.y = hopY + Math.sin(t * 2.2 + name.length) * 0.006;
    // eyes ease towards where they look; when nothing holds them they drift a little
    // backlog 1.1: the look may move towards its goal by no more than 2.5 units a second, so a jump becomes a glide
    if (lookOn) { const st = 2.5 * dt; lookT.dx += Math.max(-st, Math.min(st, lookGoal.dx - lookT.dx)); lookT.dy += Math.max(-st, Math.min(st, lookGoal.dy - lookT.dy)); }
    qSince += dt; if (qWant !== face.st.q && qSince >= 0.5) { face.st.q = qWant; qSince = 0; }
    { const goal = face.st.q ? 1 : 0, st = dt / 0.25; face.st.qk += Math.max(-st, Math.min(st, goal - face.st.qk)); }
    const tx = lookOn ? lookT.dx : Math.sin(t * 0.4 + name.length) * 0.3, ty = lookOn ? lookT.dy : Math.sin(t * 0.27) * 0.15; face.st.dx += (tx - face.st.dx) * Math.min(1, dt * 8); face.st.dy += (ty - face.st.dy) * Math.min(1, dt * 8);
    head.rotation.y += ((lookOn ? lookT.dx * 0.25 : 0) - head.rotation.y) * Math.min(1, dt * 4);
    face.st.blink = t > blinkAt ? Math.max(0, 1 - Math.abs(t - blinkAt - 0.08) / 0.08) : 0; if (t > blinkAt + 0.2) blinkAt = t + 2.5 + hash(t) * 3;
    face.draw(); for (const m of [...moves]) { if (m.t0 === null) m.t0 = t; const k = Math.min(1, (t - m.t0) / m.sec); m.fn(k); if (k >= 1) { moves.splice(moves.indexOf(m), 1); m.res(); } } };
  Object.assign(root, { parts, height, head, body, faceState: face.st, trim });
  root.lamp(o.lamp || 'sure'); root.face(o.mood || 'happy'); return root;
}
