// The five machines of Smart Port (DIRECTION.md section 3, "The five machines"). All five have a screen for a face with two big eyes and a
// mouth, one signal flag on a short staff, and the child's house flag painted on the side once the opening is done. Their eyes follow the
// pointer whenever they are not working. None is frightening and none is clever-looking: they are keen, literal and proud of their own job.
// The screen face is drawn as the Robot Farm robots' faces are (robot-farm/farm/robots.js), in a canvas in the browser.
//
//   agent(parent, name, o)   name is 'atlas', 'beacon', 'lofty', 'tally' or 'rumble'. o: at [x, y, z], turn, flag (the house flag, or null)
//     gives a group with:
//       face(mood)        'happy', 'neutral', 'wonder' (round eyes), 'oops' (a wobbly mouth), 'proud' (closed happy eyes), 'busy' (eyes down)
//       ask(on)           the signal flag goes up (blue and white) and a question mark shows on the face; ask(false) lowers it again
//       look(dx, dy)      the eyes look across the screen, each from -1 to 1;  lookAt3(x, y, z): the eyes and head turn towards a point
//       setFlag(kind)     paints the child's house flag on its side ('stripes', 'cross', 'diamond', 'squares' or null)
//       wave(), nod(), hop()   small moves that can be awaited;  tick(t, dt)
//       height            how tall it is;  parts: atlas { arms (nine hands that each hold a job tag), reels, lamp }, beacon { lamp(k) },
//                         lofty { arms }, tally {}, rumble { pole (the barrier pole arm, pole.rotation.z lifts it) }
//       hooks             the world points where job tags hang on it (three for each agent, nine for Atlas's hands)
//   TRIM: the trim colour of each machine;  tagMesh(parent, o): a wooden job tag (o.pic: a small picture, no words) on a yellow plate is the
//     level's to add, so this gives only the wooden tag
import { THREE, mat, box, cyl, ball, rbox, group, canvasTex, hash } from './mats.js';
import { flagTex } from './boxes.js';
export const TRIM = { atlas: '#d9b15a', beacon: '#1fa39a', lofty: '#ec6a52', tally: '#7f5ac2', rumble: '#ec7a2c' };
const ENAMEL = mat('#f6f3ec', { clear: true, rough: 0.26 }), RUBBER = mat('#2a2b30', { rough: 0.7 }), STEEL = mat('#b9c2c9', { rough: 0.25, metal: 0.8 }), DARK = mat('#30343c', { rough: 0.4, metal: 0.3 });
const BRASS = mat('#c99a48', { rough: 0.28, metal: 0.9 });

// ---- the screen face --------------------------------------------------------------------------------------------------------------------
function screen(parent, w, h, x, y, z) {
  const c = document.createElement('canvas'); c.width = 320; c.height = Math.round(320 * h / w); const ctx = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.15, 1.15, 1.15) })); m.position.set(x, y, z); parent.add(m);
  const rim = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.06, h + 0.06), mat('#1b2433', { rough: 0.15, metal: 0.4 })); rim.position.set(x, y, z - 0.004); parent.add(rim);
  const st = { dx: 0, dy: 0, mood: 'happy', qk: 0, blink: 0, drawn: '' };
  function draw() { const q = st.qk, key = `${st.dx.toFixed(2)}${st.dy.toFixed(2)}${st.mood}${q.toFixed(2)}${st.blink.toFixed(1)}`; if (key === st.drawn) return; st.drawn = key; const W = c.width, H = c.height;
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#163650'); g.addColorStop(1, '#0b1a2b'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(120,200,255,0.05)'; for (let yy = 0; yy < H; yy += 6) ctx.fillRect(0, yy, W, 2);
    const ex = W * 0.25, ey = H * 0.44, er = Math.min(W * 0.14, H * 0.3), col = '#dff7ff', ink = '#0b1a2b'; ctx.shadowColor = '#7fdcff'; ctx.shadowBlur = 14;
    for (const s of [-1, 1]) { const cx = W / 2 + s * ex, cy = ey; ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = er * 0.32; ctx.lineCap = 'round';
      if (st.mood === 'proud') { ctx.beginPath(); ctx.arc(cx, cy + er * 0.3, er * 0.75, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); continue; }
      const open = Math.max(0.08, 1 - st.blink), ry = er * (st.mood === 'wonder' ? 1.12 : 1) * open * (st.mood === 'busy' ? 0.6 : 1), rx = er * (st.mood === 'wonder' ? 1.0 : 0.86);
      ctx.beginPath(); ctx.ellipse(cx, cy + (st.mood === 'busy' ? er * 0.3 : 0), rx, ry, 0, 0, 7); ctx.fill();
      if (open > 0.3) { ctx.shadowBlur = 0; ctx.fillStyle = ink; const dy = st.mood === 'busy' ? 0.8 : st.dy; ctx.beginPath(); ctx.ellipse(cx + st.dx * rx * 0.38, cy + dy * ry * 0.35 + (st.mood === 'busy' ? er * 0.3 : 0), rx * 0.5, ry * 0.56, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(cx + st.dx * rx * 0.38 + rx * 0.2, cy + dy * ry * 0.35 - ry * 0.22, rx * 0.15, 0, 7); ctx.fill(); ctx.shadowBlur = 14; }
      if (q > 0.01 && s < 0) { ctx.globalAlpha = q; ctx.beginPath(); ctx.moveTo(cx - er * 0.9, cy - er * 1.45); ctx.lineTo(cx + er * 0.7, cy - er * 1.7); ctx.stroke(); ctx.globalAlpha = 1; } }
    ctx.strokeStyle = col; ctx.lineWidth = er * 0.26; ctx.beginPath(); const my = H * 0.8, mw = W * 0.13;
    if (st.mood === 'oops') { ctx.moveTo(W / 2 - mw, my); for (let i = 1; i <= 4; i++) ctx.lineTo(W / 2 - mw + i * mw / 2, my + (i % 2 ? -er * 0.18 : er * 0.12)); }
    else if (st.mood === 'wonder' || q > 0.5) { ctx.ellipse(W / 2, my, er * 0.22, er * 0.26, 0, 0, 7); }
    else if (st.mood === 'neutral' || st.mood === 'busy') { ctx.moveTo(W / 2 - mw * 0.7, my); ctx.lineTo(W / 2 + mw * 0.7, my); }
    else { ctx.arc(W / 2, my - er * 0.75, er * 0.85, Math.PI * 0.25, Math.PI * 0.75); }
    ctx.stroke();
    if (q > 0.01) { ctx.globalAlpha = q; ctx.shadowColor = '#bfe4ff'; ctx.fillStyle = '#bfe4ff'; ctx.font = `900 ${Math.round(H * 0.5)}px Bricolage Grotesque, Arial, sans-serif`; ctx.textAlign = 'center'; ctx.fillText('?', W * 0.9, H * 0.48); ctx.globalAlpha = 1; }
    ctx.shadowBlur = 0; tex.needsUpdate = true; }
  draw(); return { mesh: m, st, draw };
}
// the signal flag on its short staff: down, it lies furled against the staff; up, a blue-and-white flag flies at the top
const SIG = canvasTex(128, 96, (x, w, h) => { x.fillStyle = '#f7f4ee'; x.fillRect(0, 0, w, h); x.fillStyle = '#2f6fd0'; x.beginPath(); x.moveTo(0, 0); x.lineTo(w, 0); x.lineTo(0, h); x.closePath(); x.fill(); x.strokeStyle = 'rgba(0,0,0,0.15)'; x.lineWidth = 3; x.strokeRect(1, 1, w - 2, h - 2); }, { clamp: true });
function signalFlag(parent, x, y, z, len = 0.9) { const g = group(parent, x, y, z); cyl(g, 0, 0, 0, 0.025, len, STEEL); ball(g, 0, len + 0.03, 0, 0.045, BRASS, { cast: false });
  const fl = group(g, 0, 0, 0); const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.34, 8, 2), new THREE.MeshStandardMaterial({ map: SIG, side: THREE.DoubleSide, roughness: 0.8 })); cloth.position.set(0.25, 0, 0); cloth.castShadow = true; fl.add(cloth);
  const furl = cyl(g, 0.0, 0.08, 0.04, 0.045, 0.3, mat('#d8dde6', { rough: 0.8 }), { cast: false });
  let up = 0, target = 0; const base = cloth.geometry.attributes.position.array.slice();
  return { g, set(on) { target = on ? 1 : 0; }, tick(t, dt) { up += (target - up) * Math.min(1, dt * 5); fl.position.y = 0.1 + up * (len - 0.28); fl.visible = up > 0.05; cloth.scale.set(up, 1, 1); furl.visible = up < 0.5;
    const p = cloth.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const X = base[i * 3]; p.setZ(i, Math.sin(t * 6 + X * 9) * 0.04 * (X + 0.23)); } p.needsUpdate = true; } };
}
// a painted house flag on a side of the machine
function sideFlag(parent, x, y, z, w, ry = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 2 / 3), new THREE.MeshStandardMaterial({ map: flagTex('stripes'), roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 })); m.position.set(x, y, z); m.rotation.y = ry; m.visible = false; parent.add(m); return m; }
// a hook for a job tag, and where it is in the world
function hook(parent, x, y, z) { const g = group(parent, x, y, z); cyl(g, 0, -0.02, 0.0, 0.018, 0.05, BRASS, { rx: Math.PI / 2, cast: false }); box(g, 0, -0.08, 0.04, 0.02, 0.08, 0.02, BRASS, { cast: false }); return g; }
// a wooden job tag: a label of pale wood with a small burnt-in picture and a string loop (the level adds its words and its yellow plate)
const TAGPIC = {}; const tagTex = (pic = 'box') => TAGPIC[pic] || (TAGPIC[pic] = canvasTex(256, 112, (x, w, h) => { x.fillStyle = '#d9b48a'; x.fillRect(0, 0, w, h); for (let k = 0; k < 30; k++) { x.strokeStyle = `rgba(120,80,40,${0.1 + Math.random() * 0.15})`; x.lineWidth = 1 + Math.random() * 2; x.beginPath(); const y = Math.random() * h; x.moveTo(0, y); x.bezierCurveTo(w / 3, y + 4, w * 2 / 3, y - 4, w, y + 2); x.stroke(); }
  x.strokeStyle = '#6a4424'; x.lineWidth = 6; x.strokeRect(5, 5, w - 10, h - 10); x.fillStyle = '#6a4424'; x.beginPath(); x.arc(28, h / 2, 9, 0, 7); x.fill(); }, { clamp: true }));
export function tagMesh(parent, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0]), o.turn || 0); g.userData.kind = 'tag'; const t = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.22, 0.03), [mat('#c99f74', { rough: 0.8 }), mat('#c99f74', { rough: 0.8 }), mat('#c99f74', { rough: 0.8 }), mat('#c99f74', { rough: 0.8 }), new THREE.MeshStandardMaterial({ map: tagTex(o.pic), roughness: 0.85 }), new THREE.MeshStandardMaterial({ map: tagTex(o.pic), roughness: 0.85 })]); t.position.y = -0.16; t.castShadow = true; g.add(t);
  const s = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.006, 4, 12), mat('#e9e2d2', { rough: 0.9 })); s.position.y = -0.04; g.add(s); g.tick = (tt) => { g.rotation.z = Math.sin(tt * 1.3 + g.position.x * 3) * 0.04; }; return g; }

// ---- the machines --------------------------------------------------------------------------------------------------------------------------
export function agent(parent, name = 'atlas', o = {}) {
  const root = group(parent, ...(o.at || [0, 0, 0]), o.turn || 0); root.name = name[0].toUpperCase() + name.slice(1); root.userData.kind = 'agent'; root.userData.who = name;
  const trim = mat(TRIM[name], { clear: true, rough: 0.3 }), body = group(root), head = group(body), parts = {}, flags = [], hooksAt = []; let scr, sig, height = 1.8;
  if (name === 'atlas') {
    // a wide cabinet of grey-green enamel on small wheels, brass corners, two tape reels for cheeks, nine little arms each holding a job tag, one lamp on top
    const GG = mat('#8fa89a', { clear: true, rough: 0.3 }), GD = mat('#6f8a7c', { clear: true, rough: 0.35 });
    for (const sx of [-0.62, 0.62]) for (const sz of [-0.32, 0.32]) { cyl(body, sx, 0.12, sz, 0.12, 0.1, RUBBER, { rx: Math.PI / 2, seg: 14 }); }
    box(body, 0, 0.2, 0, 1.6, 1.3, 0.9, GG); box(body, 0, 1.46, 0, 1.66, 0.08, 0.96, GD);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (const y of [0.2, 1.42]) box(body, sx * 0.79, y, sz * 0.44, 0.1, 0.1, 0.1, BRASS, { cast: false });
    head.position.set(0, 1.54, 0); box(head, 0, 0, 0, 1.2, 0.72, 0.6, GG); for (const sx of [-1, 1]) for (const y of [0, 0.66]) box(head, sx * 0.58, y, 0.27, 0.08, 0.08, 0.08, BRASS, { cast: false });
    scr = screen(head, 0.72, 0.48, 0, 0.36, 0.305);
    const reels = []; for (const sx of [-1, 1]) { const r = group(head, sx * 0.48, 0.36, 0.31); cyl(r, 0, 0, 0, 0.13, 0.04, mat('#3a3d44', { rough: 0.4, metal: 0.5 }), { rx: Math.PI / 2, seg: 20 }); cyl(r, 0, 0.0, 0.0, 0.1, 0.05, mat('#7a5a3a', { rough: 0.5 }), { rx: Math.PI / 2, seg: 20 }); for (let k = 0; k < 3; k++) box(r, 0, 0, 0.03, 0.02, 0.2, 0.01, BRASS, { cast: false }).rotation.z = k * Math.PI / 3; reels.push(r); } parts.reels = reels;
    // a panel of dials and a little drawer on the cabinet's front
    for (let i = 0; i < 4; i++) cyl(body, -0.5 + i * 0.33, 1.15, 0.46, 0.07, 0.02, mat('#f4efe2', { rough: 0.4 }), { rx: Math.PI / 2, cast: false });
    box(body, 0, 0.45, 0.455, 0.9, 0.3, 0.02, GD, { cast: false }); box(body, 0, 0.58, 0.47, 0.2, 0.04, 0.03, BRASS, { cast: false });
    // nine arms in three rows of three on the front edge, each a jointed rod with a little hand
    const arms = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++) { const side = i - 1, a = group(body, side * 0.68, 0.62 + r * 0.3, 0.2 - Math.abs(side) * 0.05); a.rotation.y = side * 0.8; const up = group(a); box(up, 0, -0.02, 0.0, 0.05, 0.05, 0.36, STEEL).position.z = 0.2; const hand = group(up, 0, 0, 0.4); box(hand, 0, -0.04, 0, 0.08, 0.08, 0.06, BRASS); arms.push({ a, up, hand }); hooksAt.push(hand); }
    // only the outer two columns stand out sideways like a hedgehog's spines; the middle column folds forwards
    parts.arms = arms; const lampM = new THREE.MeshStandardMaterial({ color: '#fff2da', emissive: '#ffc887', emissiveIntensity: 0.4, roughness: 0.2 }); const lp = group(head, 0, 0.72, 0); cyl(lp, 0, 0, 0, 0.1, 0.08, BRASS); ball(lp, 0, 0.16, 0, 0.12, lampM, { sy: 1.1, cast: false });
    const beam = new THREE.SpotLight('#ffe2b0', 0, 40, 0.28, 0.5, 1.2); beam.position.set(0, 0.16, 0); lp.add(beam); const tgt = new THREE.Object3D(); tgt.position.set(0, -1, 6); lp.add(tgt); beam.target = tgt;
    parts.lamp = { g: lp, beam, target: tgt, set: (k) => { lampM.emissiveIntensity = 0.3 + 3 * k; beam.intensity = 40 * k; } };
    sig = signalFlag(body, 0.82, 1.5, -0.4, 1.0); flags.push(sideFlag(body, 0.81, 0.85, 0, 0.42, Math.PI / 2), sideFlag(body, -0.81, 0.85, 0, 0.42, -Math.PI / 2)); height = 2.5;
    root.userData.trimMat = trim;
  }
  if (name === 'beacon') {
    // a slim white robot with a round lamp for a head and sea-green trim, and no arms
    box(body, 0, 0, 0, 0.6, 0.12, 0.5, trim); rbox(body, 0, 0.1, 0, 0.5, 1.1, 0.42, 0.12, ENAMEL); box(body, 0, 0.62, 0.215, 0.38, 0.06, 0.02, trim, { cast: false }); box(body, 0, 0.3, 0.215, 0.38, 0.06, 0.02, trim, { cast: false });
    cyl(body, 0, 1.2, 0, 0.09, 0.14, STEEL); head.position.set(0, 1.34, 0); rbox(head, 0, 0, 0, 0.62, 0.48, 0.42, 0.1, ENAMEL); scr = screen(head, 0.48, 0.34, 0, 0.24, 0.215);
    cyl(head, 0, 0.48, 0, 0.2, 0.06, trim); const lampM = new THREE.MeshStandardMaterial({ color: '#f2fbff', emissive: '#bfeaff', emissiveIntensity: 1.2, roughness: 0.1, transparent: true, opacity: 0.95 }); const lb = ball(head, 0, 0.72, 0, 0.22, lampM, { seg: 24, cast: false }); cyl(head, 0, 0.92, 0, 0.12, 0.05, trim);
    const pl = new THREE.PointLight('#cdeeff', 0, 8, 1.6); pl.position.set(0, 0.72, 0); head.add(pl); parts.lamp = (k) => { lampM.emissiveIntensity = 0.6 + 3.2 * k; pl.intensity = 6 * k; };
    sig = signalFlag(body, 0.3, 0.9, -0.12, 0.85); flags.push(sideFlag(body, 0.252, 0.75, 0, 0.26, Math.PI / 2), sideFlag(body, -0.252, 0.75, 0, 0.26, -Math.PI / 2)); height = 2.3;
    for (let i = 0; i < 3; i++) hooksAt.push(hook(body, -0.14 + i * 0.14, 0.95, 0.22));
  }
  if (name === 'lofty') {
    // tall and thin with long arms and coral-red trim; it rides in a crane cab, and stands on two long legs when it is out of it
    for (const sx of [-1, 1]) { box(body, sx * 0.14, 0, 0.04, 0.2, 0.1, 0.34, trim); box(body, sx * 0.14, 0.08, 0, 0.12, 0.9, 0.14, STEEL); }
    rbox(body, 0, 0.95, 0, 0.5, 0.82, 0.36, 0.1, ENAMEL); box(body, 0, 1.4, 0.185, 0.36, 0.08, 0.02, trim, { cast: false });
    cyl(body, 0, 1.76, 0, 0.06, 0.2, STEEL); head.position.set(0, 1.94, 0); rbox(head, 0, 0, 0, 0.52, 0.44, 0.36, 0.1, ENAMEL); scr = screen(head, 0.42, 0.3, 0, 0.22, 0.185); box(head, 0, 0.44, 0, 0.3, 0.06, 0.2, trim);
    const arms = []; for (const sx of [-1, 1]) { const sh = group(body, sx * 0.3, 1.66, 0); ball(sh, 0, 0, 0, 0.08, trim, { cast: false }); box(sh, 0, -0.62, 0, 0.08, 0.62, 0.08, STEEL); const el = group(sh, 0, -0.62, 0); ball(el, 0, 0, 0, 0.06, trim, { cast: false }); box(el, 0, -0.58, 0, 0.07, 0.58, 0.07, STEEL); const hd = group(el, 0, -0.6, 0); box(hd, 0, -0.08, 0, 0.12, 0.1, 0.1, trim); sh.rotation.z = sx * 0.12; arms.push({ sh, el, hand: hd }); } parts.arms = arms;
    sig = signalFlag(body, 0.0, 1.6, -0.22, 0.95); flags.push(sideFlag(body, 0.252, 1.15, 0, 0.24, Math.PI / 2), sideFlag(body, -0.252, 1.15, 0, 0.24, -Math.PI / 2)); height = 2.45;
    for (let i = 0; i < 3; i++) hooksAt.push(hook(body, -0.14 + i * 0.14, 1.3, 0.19));
  }
  if (name === 'tally') {
    // square and sturdy with violet trim; it rides a straddle carrier, and stands on four short legs when it is off it
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { box(body, sx * 0.3, 0, sz * 0.22, 0.2, 0.36, 0.2, STEEL); box(body, sx * 0.3, 0, sz * 0.22 + 0.04, 0.24, 0.1, 0.3, trim); }
    rbox(body, 0, 0.34, 0, 0.9, 0.8, 0.7, 0.12, ENAMEL); box(body, 0, 0.34, 0, 0.92, 0.12, 0.72, trim); box(body, 0, 0.92, 0.355, 0.6, 0.06, 0.02, trim, { cast: false });
    head.position.set(0, 1.16, 0); rbox(head, 0, 0, 0, 0.82, 0.56, 0.6, 0.1, ENAMEL); scr = screen(head, 0.6, 0.4, 0, 0.28, 0.305); box(head, 0, 0.56, 0, 0.4, 0.06, 0.3, trim);
    for (const sx of [-1, 1]) { const a = group(body, sx * 0.5, 0.95, 0.05); box(a, 0, -0.4, 0, 0.12, 0.42, 0.12, STEEL); box(a, 0, -0.52, 0, 0.18, 0.14, 0.16, trim); a.rotation.z = sx * 0.1; }
    sig = signalFlag(body, 0.38, 1.12, -0.28, 0.85); flags.push(sideFlag(body, 0.452, 0.72, 0, 0.32, Math.PI / 2), sideFlag(body, -0.452, 0.72, 0, 0.32, -Math.PI / 2)); height = 1.9;
    for (let i = 0; i < 3; i++) hooksAt.push(hook(body, -0.2 + i * 0.2, 0.86, 0.36));
  }
  if (name === 'rumble') {
    // a low, wide robot on six wheels with orange trim and a barrier pole for one arm
    for (const x of [-0.5, 0, 0.5]) for (const sd of [-1, 1]) { cyl(body, x, 0.2, sd * 0.48, 0.2, 0.16, RUBBER, { rx: Math.PI / 2, seg: 16 }); cyl(body, x, 0.2, sd * 0.56, 0.08, 0.02, trim, { rx: Math.PI / 2, cast: false }); }
    rbox(body, 0, 0.22, 0, 1.4, 0.62, 0.86, 0.14, ENAMEL); box(body, 0, 0.5, 0, 1.42, 0.1, 0.88, trim);
    head.position.set(0, 0.86, 0.06); rbox(head, 0, 0, 0, 0.82, 0.54, 0.5, 0.12, ENAMEL); scr = screen(head, 0.6, 0.38, 0, 0.27, 0.255); box(head, 0, 0.54, 0, 0.5, 0.05, 0.3, trim);
    // the barrier pole: striped orange and white, on a shoulder at the left, lying along the body until it is lifted
    const pole = group(body, -0.72, 0.72, 0.2); cyl(pole, 0, 0, 0, 0.1, 0.1, trim, { rx: Math.PI / 2 }); const P = group(pole); for (let i = 0; i < 6; i++) box(P, 0.14 + i * 0.26, -0.04, 0, 0.26, 0.08, 0.08, i % 2 ? mat('#f4f2ec', { rough: 0.4 }) : trim); pole.rotation.z = Math.PI - 0.1; parts.pole = pole;
    sig = signalFlag(body, 0.55, 0.84, -0.3, 0.8); flags.push(sideFlag(body, 0.0, 0.36, 0.436, 0.36, 0), sideFlag(body, 0.0, 0.36, -0.436, 0.36, Math.PI)); height = 1.45;
    for (let i = 0; i < 3; i++) hooksAt.push(hook(body, 0.2 + i * 0.16, 0.66, 0.44));
  }
  // ---- what every machine can do -------------------------------------------------------------------------------------------------------
  let asking = false; const moves = []; const add = (sec, fn) => new Promise((res) => moves.push({ t0: null, sec, fn, res }));
  root.face = (m) => { scr.st.mood = m || 'happy'; scr.draw(); return root; };
  root.ask = (on = true) => { asking = !!on; sig.set(asking); return root; };
  const want = { dx: 0, dy: 0 }; root.look = (dx, dy) => { want.dx = Math.max(-1, Math.min(1, dx)); want.dy = Math.max(-1, Math.min(1, dy)); return root; };
  root.lookAt3 = (x, y, z) => { const h = head.getWorldPosition(new THREE.Vector3()), loc = root.worldToLocal(new THREE.Vector3(x, y, z)), hl = root.worldToLocal(h); const d = loc.sub(hl); if (d.z < 0.15) return root; root.look(Math.atan2(d.x, d.z) * 1.2, -Math.atan2(d.y, Math.hypot(d.x, d.z)) * 1.6); head.userData.yaw = Math.max(-0.4, Math.min(0.4, Math.atan2(d.x, d.z) * 0.5)); return root; };
  root.setFlag = (k) => { for (const f of flags) { f.visible = !!k; if (k) { f.material.map = flagTex(k); f.material.needsUpdate = true; } } root.userData.flag = k; return root; };
  root.wave = (sec = 1.2) => add(sec, (k) => { body.rotation.z = Math.sin(k * Math.PI * 4) * 0.06 * Math.sin(k * Math.PI); head.rotation.z = Math.sin(k * Math.PI * 4) * 0.12 * Math.sin(k * Math.PI); });
  root.nod = (sec = 0.6) => add(sec, (k) => { head.rotation.x = Math.sin(k * Math.PI * 2) * 0.14; });
  let hopY = 0; root.hop = (sec = 0.5) => add(sec, (k) => { hopY = Math.sin(k * Math.PI) * 0.1; });
  let blinkAt = 1 + hash(name.length) * 2;
  root.tick = (t, dt = 0.016) => { sig.tick(t, dt);
    scr.st.dx += (want.dx - scr.st.dx) * Math.min(1, dt * 8); scr.st.dy += (want.dy - scr.st.dy) * Math.min(1, dt * 8); scr.st.qk += ((asking ? 1 : 0) - scr.st.qk) * Math.min(1, dt * 5);
    const b = t > blinkAt ? Math.min(1, (t - blinkAt) / 0.08) : 0; scr.st.blink = b > 0 && b < 1 ? Math.sin(b * Math.PI) : 0; if (t > blinkAt + 0.1) blinkAt = t + 2.2 + hash(t) * 3;
    scr.draw(); head.rotation.y += ((head.userData.yaw || 0) - head.rotation.y) * Math.min(1, dt * 4); body.position.y = hopY + Math.sin(t * 1.8 + name.length) * 0.006;
    if (parts.reels) parts.reels.forEach((r, i) => { r.rotation.z += dt * (i ? -1 : 1) * (1.2 + (root.userData.busy || 0) * 6); });
    for (const m of [...moves]) { if (m.t0 === null) m.t0 = t; const k = Math.min(1, (t - m.t0) / m.sec); m.fn(k); if (k >= 1) { moves.splice(moves.indexOf(m), 1); m.res(); } } };
  if (o.flag) root.setFlag(o.flag);
  root.face(o.mood || 'happy'); if (o.ask) root.ask(true);
  Object.assign(root, { parts, height, hooks: hooksAt, head, screen: scr.mesh });
  return root;
}
