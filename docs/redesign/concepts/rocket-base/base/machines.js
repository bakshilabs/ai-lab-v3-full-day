// Rocket Base: the machines and the instruments (DIRECTION.md section 3, "Which machines make the mistakes", and "How a warning looks").
//   tick(parent)         Tick, the countdown computer: a square console on a trolley with a large digital clock for a face, two round lamps for eyes and a
//                        paper checklist that scrolls out of its front. { root, setClock(text), eyes(state: 'idle' | 'teal' | 'puzzled' | 'off'), print(lines),
//                        follow([x, y, z] | null), poke(), tick(t, dt) }
//   compass(parent)      Compass, the navigation computer: a round unit with a ring of light and a single arrow. { root, point(angle), unsure(on), follow(pt), poke(), tick }
//                        When it is unsure its ring blinks pale blue and a question mark shows (never counted as a failure).
//   sensor(parent, n)    a sensor: a small grey box with a numbered cap and a wire.
//   gauge(parent, o)     a round gauge with a needle, a figure under it and a hatched band labelled "usual". o: name, min, max, usual [a, b], value, r (radius)
//                        { root, set(value), value, outside(), quiver(on) }. A reading outside the band is told by the needle and the figure, not by colour alone.
//   beacon(parent)       the warning beacon: red-orange with black stripes, turning slowly. { root, on(bool), tick }. Never yellow, never faster than twice a second.
//   warnSign(parent, s)  the triangle with the exclamation mark, to stand beside the thing that is unusual. { root, show(bool), tick }
//   icon(name)           a texture: 'stop' (a red octagon with a white bar), 'safe' (a teal circle with a dot), 'warn' (the triangle)
//   display(parent, o)   a digital display with figures (a clock): o: w, h, lines, colour. { root, set(lines), blinkColon(on) }
import { THREE } from '../../level-kit/stage.js';
import { mat, glow, flat, canvasTex, COL } from './mats.js';

const box = (g, x, y, z, w, h, d, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
const cyl = (g, x, y, z, r0, r1, h, m, seg = 24) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, h, seg), m); o.position.set(x, y + h / 2, z); o.castShadow = true; g.add(o); return o; };
const FONT = (px, w = 700) => `${w} ${px}px "DejaVu Sans Mono", Menlo, Consolas, monospace`;
const SANS = (px, w = 700) => `${w} ${px}px system-ui, -apple-system, "Segoe UI", sans-serif`;

// ---- icons: stopped, safe, warning (shape and colour, never colour alone) --------------------------------------------------------------------
const ICONS = {
  stop: (x, w) => { const c = w / 2, r = c - 6; x.fillStyle = '#ffffff'; x.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; x.lineTo(c + Math.cos(a) * (r + 4), c + Math.sin(a) * (r + 4)); } x.fill(); x.fillStyle = '#d23a2e'; x.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; x.lineTo(c + Math.cos(a) * r, c + Math.sin(a) * r); } x.fill(); x.fillStyle = '#ffffff'; x.fillRect(c - r * 0.6, c - r * 0.14, r * 1.2, r * 0.28); },
  safe: (x, w) => { const c = w / 2; x.fillStyle = '#ffffff'; x.beginPath(); x.arc(c, c, c - 2, 0, 7); x.fill(); x.fillStyle = '#1f9a96'; x.beginPath(); x.arc(c, c, c - 8, 0, 7); x.fill(); x.fillStyle = '#ffffff'; x.beginPath(); x.arc(c, c, (c - 8) * 0.32, 0, 7); x.fill(); },
  warn: (x, w) => { const c = w / 2; x.fillStyle = '#1d2028'; x.beginPath(); x.moveTo(c, 4); x.lineTo(w - 4, w - 10); x.lineTo(4, w - 10); x.closePath(); x.fill(); x.fillStyle = '#e8562a'; x.beginPath(); x.moveTo(c, 18); x.lineTo(w - 18, w - 18); x.lineTo(18, w - 18); x.closePath(); x.fill(); x.fillStyle = '#1d2028'; x.fillRect(c - 6, w * 0.36, 12, w * 0.3); x.fillRect(c - 6, w * 0.72, 12, 12); },
};
const iconCache = {}; export const icon = (name) => iconCache[name] || (iconCache[name] = canvasTex(128, 128, ICONS[name]));

// ---- a digital display: figures in pale teal on a dark screen ---------------------------------------------------------------------------------
export function display(parent, o = {}) { const w = o.w || 2, h = o.h || 0.6, px = 256, py = Math.round(256 * h / w); let lines = o.lines || ['']; let colon = true;
  const t = canvasTex(px * 2, py * 2, (x, W, H) => { x.fillStyle = o.bg || '#0d141c'; x.fillRect(0, 0, W, H); x.strokeStyle = 'rgba(255,255,255,0.06)'; for (let i = 0; i < H; i += 6) { x.beginPath(); x.moveTo(0, i); x.lineTo(W, i); x.stroke(); }
    const n = lines.length, fs = Math.min(H / n * 0.66, W / Math.max(...lines.map((l) => l.length || 1)) * 1.55); x.fillStyle = o.colour || '#9ff0e4'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = o.sans ? SANS(fs) : FONT(fs); lines.forEach((l, i) => x.fillText(colon ? l : l.replace(/:/g, ' '), W / 2, H * (i + 0.5) / n)); });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color('#ffffff').multiplyScalar(o.k || 1.25) })); parent.add(screen);
  const frame = box(parent, 0, 0, -0.06, w + 0.14, h + 0.14, 0.1, mat(o.frame || '#30343e', { rough: 0.5 })); frame.castShadow = false;
  const root = new THREE.Group(); parent.add(root); root.add(screen, frame);
  return { root, screen, set(l) { lines = [].concat(l); t.redraw(); }, blinkColon(on) { colon = on; t.redraw(); } }; }

// ---- Tick ----------------------------------------------------------------------------------------------------------------------------------------
export function tick(parent) { const root = new THREE.Group(); parent.add(root); const g = new THREE.Group(); root.add(g);
  const body = mat('#e8ecef', { tex: 'panel', rep: [1, 1], rough: 0.5 }), dark = mat('#3a3f4a', { rough: 0.6 }), teal = mat(COL.teal, { rough: 0.5 });
  // the trolley with four small wheels
  box(g, 0, 0.32, 0, 1.0, 0.08, 0.9, dark); for (const [x, z] of [[-0.42, -0.36], [0.42, -0.36], [-0.42, 0.36], [0.42, 0.36]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.07, 14), mat('#1d2028')); w.rotation.z = Math.PI / 2; w.position.set(x, 0.11, z); g.add(w); box(g, x, 0.22, z, 0.05, 0.16, 0.05, dark); }
  box(g, 0.45, 0.85, -0.42, 0.05, 1.05, 0.05, dark); box(g, -0.45, 0.85, -0.42, 0.05, 1.05, 0.05, dark); box(g, 0, 1.36, -0.46, 0.95, 0.05, 0.05, dark);   // the handle at the back
  // the console, the size of a tea chest
  const head = new THREE.Group(); head.position.y = 0.36; g.add(head); box(head, 0, 0.45, 0, 0.92, 0.9, 0.8, body); box(head, 0, 0.92, 0, 0.96, 0.05, 0.84, teal); box(head, 0, 0.02, 0, 0.96, 0.05, 0.84, teal);
  // the face: a large digital clock, and above it two round lamps for eyes
  const face = new THREE.Group(); face.position.set(0, 0.36, 0.405); head.add(face); const clock = display(face, { w: 0.74, h: 0.28, lines: ['16:00'] });
  const eyeMats = [0, 1].map(() => new THREE.MeshBasicMaterial({ color: new THREE.Color('#8ff0e0').multiplyScalar(1.6) }));
  const eyes = [-1, 1].map((s, i) => { const e = new THREE.Group(); e.position.set(s * 0.2, 0.66, 0.41); head.add(e); const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 24), dark); rim.rotation.x = Math.PI / 2; e.add(rim); const l = new THREE.Mesh(new THREE.CircleGeometry(0.085, 24), eyeMats[i]); l.position.z = 0.025; e.add(l); const lid = box(e, 0, 0.06, 0.03, 0.2, 0.05, 0.02, body); lid.visible = false; return { e, l, lid }; });
  // the paper checklist that scrolls out of a slot at the front
  box(head, 0, 0.12, 0.405, 0.6, 0.05, 0.02, dark); const paperT = canvasTex(256, 512, (x, W, H, rows = []) => { x.fillStyle = '#fbf8f0'; x.fillRect(0, 0, W, H); x.fillStyle = '#c8c0b0'; for (let i = 0; i < H; i += 28) x.fillRect(10, i + 24, W - 20, 1); x.fillStyle = '#2a2e36'; x.font = SANS(17, 600); rows.forEach((r, i) => x.fillText(r, 14, 20 + i * 28)); });
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 1), new THREE.MeshLambertMaterial({ map: paperT, side: THREE.DoubleSide })); paper.position.set(0, 0.12, 0.43); head.add(paper); paper.geometry.translate(0, -0.5, 0); paper.rotation.x = -0.25; paper.scale.y = 0.06;
  const hit = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.5, 1.0), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 0.75; root.add(hit);
  let state = 'teal', paperLen = 0.06, paperGoal = 0.06, followPt = null, whirr = 0; const v = new THREE.Vector3();
  const T = { root, head, clock, hit, paper, setClock(text) { clock.set(text); return T; },
    eyes(s) { state = s; return T; }, print(lines) { paperT.redraw(lines || []); paperGoal = Math.min(0.62, 0.12 + (lines || []).length * 0.05); whirr = 0.6; return T; },
    follow(pt) { followPt = pt; return T; }, poke() { paperGoal = Math.min(0.62, paperGoal + 0.05); whirr = 0.5; return 'whirr'; },
    tick(t, dt) { paperLen += (paperGoal - paperLen) * Math.min(1, dt * 3); paper.scale.y = paperLen; const c = state === 'puzzled' ? '#a8c8ff' : state === 'off' ? '#2a3038' : '#8ff0e0', k = state === 'off' ? 1 : 1.4 + Math.sin(t * 2) * 0.15;
      eyeMats.forEach((m) => m.color.set(c).multiplyScalar(k)); for (const [i, e] of eyes.entries()) { e.lid.visible = state === 'puzzled' && i === 0; e.l.scale.setScalar(state === 'puzzled' && i === 1 ? 1.25 : 1); }
      head.rotation.z = whirr > 0 ? Math.sin(t * 40) * 0.01 : 0; whirr = Math.max(0, whirr - dt);
      if (followPt) { root.getWorldPosition(v); const a = Math.atan2(followPt[0] - v.x, followPt[2] - v.z) - root.rotation.y; head.rotation.y += (Math.max(-0.35, Math.min(0.35, Math.atan2(Math.sin(a), Math.cos(a)))) - head.rotation.y) * Math.min(1, dt * 4); } } };
  return T; }

// ---- Compass ---------------------------------------------------------------------------------------------------------------------------------------
export function compass(parent) { const root = new THREE.Group(); parent.add(root); const R = 0.3;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(R, R * 1.05, 0.12, 40), mat('#dfe3ea', { rough: 0.35, metal: 0.3 })); body.rotation.x = Math.PI / 2; root.add(body); const face = new THREE.Mesh(new THREE.CircleGeometry(R * 0.86, 40), mat('#16202e', { rough: 0.2 })); face.position.z = 0.062; root.add(face);
  const ringM = new THREE.MeshBasicMaterial({ color: new THREE.Color('#7ff0e0').multiplyScalar(1.8) }); const ring = new THREE.Mesh(new THREE.TorusGeometry(R * 0.93, 0.022, 10, 48), ringM); ring.position.z = 0.065; root.add(ring);
  const arrow = new THREE.Group(); arrow.position.z = 0.07; root.add(arrow); const sh = new THREE.Shape(); sh.moveTo(0, R * 0.72); sh.lineTo(R * 0.16, 0); sh.lineTo(R * 0.06, 0); sh.lineTo(R * 0.06, -R * 0.5); sh.lineTo(-R * 0.06, -R * 0.5); sh.lineTo(-R * 0.06, 0); sh.lineTo(-R * 0.16, 0); sh.closePath();
  arrow.add(new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff').multiplyScalar(1.5) })));
  const qT = canvasTex(128, 128, (x) => { x.fillStyle = '#cfe6ff'; x.font = SANS(104, 800); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', 64, 70); });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(R * 1.1, R * 1.1), new THREE.MeshBasicMaterial({ map: qT, transparent: true, color: new THREE.Color('#ffffff').multiplyScalar(1.4) })); q.position.z = 0.075; q.visible = false; root.add(q);
  const hit = new THREE.Mesh(new THREE.BoxGeometry(R * 2.4, R * 2.4, 0.4), new THREE.MeshBasicMaterial({ visible: false })); root.add(hit);
  let goal = 0, unsure = false, spin = 0, followPt = null; const v = new THREE.Vector3();
  const C = { root, arrow, ring, hit, point(a) { goal = a; return C; }, unsure(on) { unsure = !!on; return C; }, follow(pt) { followPt = pt; return C; }, poke() { spin = 1; return 'spin'; },
    tick(t, dt) { q.visible = unsure; arrow.visible = !unsure; const blink = unsure ? (Math.sin(t * Math.PI * 2 * 1.2) > 0 ? 1.7 : 0.6) : 1.8; ringM.color.set(unsure ? '#bcd8ff' : '#7ff0e0').multiplyScalar(blink);
      let g = goal; if (followPt && !unsure) { root.getWorldPosition(v); g = Math.atan2(-(followPt[0] - v.x), followPt[1] - v.y) * 0.3; } if (spin > 0) { spin = Math.max(0, spin - dt); arrow.rotation.z = goal + (1 - spin) * Math.PI * 2; } else arrow.rotation.z += (g - arrow.rotation.z) * Math.min(1, dt * 5); } };
  return C; }

// ---- a sensor: a small grey box with a numbered cap and a wire --------------------------------------------------------------------------------------
export function sensor(parent, n = 1) { const g = new THREE.Group(); parent.add(g); box(g, 0, 0.1, 0, 0.26, 0.2, 0.2, mat('#8a909c', { rough: 0.5, metal: 0.4 }));
  const capT = canvasTex(64, 64, (x) => { x.fillStyle = '#e8ecef'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#1d2433'; x.font = SANS(44, 800); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(n), 32, 34); });
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 16), [mat('#e8ecef'), new THREE.MeshLambertMaterial({ map: capT }), mat('#e8ecef')]); cap.position.y = 0.23; g.add(cap);
  const wire = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.13, 0.08, 0), new THREE.Vector3(0.35, 0.02, 0.06), new THREE.Vector3(0.6, 0.0, 0.0)]), 12, 0.02, 6), mat('#2a2e36')); g.add(wire);
  return { root: g, cap, wire }; }

// ---- a gauge: a needle, a figure under it, and a hatched band labelled "usual" ---------------------------------------------------------------------
export function gauge(parent, o = {}) { const g = new THREE.Group(); parent.add(g); const r = o.r || 0.32, min = o.min ?? 0, max = o.max ?? 100, usual = o.usual || [40, 60], A0 = Math.PI * 1.25, A1 = -Math.PI * 0.25;
  const ang = (v) => A0 + (A1 - A0) * (Math.min(max, Math.max(min, v)) - min) / (max - min); let value = o.value ?? (usual[0] + usual[1]) / 2;
  const TALL = o.fig === 'big' ? 372 : 300;   // (Engine Fire builder, 15 Dec 2026) o.fig 'big': a taller face, so that the figure sits below the bezel and can be read
  const faceT = canvasTex(256, TALL, (x, W, H) => { const c = 128, R = 112; x.fillStyle = '#f6f3ea'; x.fillRect(0, 0, W, H); x.fillStyle = '#2a2e36'; x.beginPath(); x.arc(c, c, R + 10, 0, 7); x.fill(); x.fillStyle = '#f9f7f0'; x.beginPath(); x.arc(c, c, R, 0, 7); x.fill();
    // the band labelled "usual", hatched with fine lines, so that it can be told with the colours taken away
    const a0 = -ang(usual[0]), a1 = -ang(usual[1]); x.save(); x.beginPath(); x.arc(c, c, R - 6, a0, a1); x.arc(c, c, R - 34, a1, a0, true); x.closePath(); x.clip(); x.fillStyle = 'rgba(31,154,150,0.22)'; x.fillRect(0, 0, W, H); x.strokeStyle = 'rgba(20,100,98,0.85)'; x.lineWidth = 2.4; for (let i = -W; i < W * 2; i += 9) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i - H, H); x.stroke(); } x.restore();
    x.strokeStyle = '#2a2e36'; x.lineWidth = 2; x.beginPath(); x.arc(c, c, R - 6, a0, a1); x.stroke(); x.beginPath(); x.arc(c, c, R - 34, a0, a1); x.stroke();
    for (let i = 0; i <= 10; i++) { const a = -(A0 + (A1 - A0) * i / 10); x.lineWidth = i % 5 ? 2 : 4; x.beginPath(); x.moveTo(c + Math.cos(a) * (R - 2), c + Math.sin(a) * (R - 2)); x.lineTo(c + Math.cos(a) * (R - (i % 5 ? 14 : 22)), c + Math.sin(a) * (R - (i % 5 ? 14 : 22))); x.stroke(); }
    const am = -(ang(usual[0]) + ang(usual[1])) / 2; x.fillStyle = '#145e5c'; x.font = TALL > 300 ? SANS(27, 800) : SANS(19, 700); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('usual', c + Math.cos(am) * (R - 52), c + Math.sin(am) * (R - 52));
    x.fillStyle = '#1d2433'; x.font = SANS(26, 800); x.fillText(o.name || '', c, c + 46);
    // the figure under the gauge, in a small window
    if (TALL > 300) { x.fillStyle = '#16202e'; x.fillRect(c - 76, 274, 152, 92); x.fillStyle = '#9ff0e4'; x.font = FONT(74, 800); x.textBaseline = 'alphabetic'; x.fillText(String(Math.round(value)), c, 347); return; }
    x.fillStyle = '#16202e'; x.fillRect(c - 52, 248, 104, 44); x.fillStyle = '#9ff0e4'; x.font = FONT(34); x.fillText(String(Math.round(value)), c, 271); });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2 * TALL / 256), new THREE.MeshLambertMaterial({ map: faceT })); face.position.y = -r * (TALL / 256 - 1); g.add(face);
  const bez = new THREE.Mesh(new THREE.TorusGeometry(r * 0.96, r * 0.07, 8, 40), mat('#5a606c', { rough: 0.35, metal: 0.7 })); bez.position.z = 0.01; g.add(bez);
  const needle = new THREE.Group(); needle.position.z = 0.03; g.add(needle); const nd = new THREE.Mesh(new THREE.BoxGeometry(r * 0.06, r * 0.82, 0.01), mat('#d23a2e')); nd.position.y = r * 0.38; needle.add(nd); const hub = new THREE.Mesh(new THREE.CircleGeometry(r * 0.08, 16), mat('#1d2433')); hub.position.z = 0.012; needle.add(hub);
  const glass = new THREE.Mesh(new THREE.CircleGeometry(r * 0.95, 40), new THREE.MeshStandardMaterial({ color: '#cfe0f0', transparent: true, opacity: 0.12, roughness: 0.05, metalness: 0.2, depthWrite: false })); glass.position.z = 0.05; g.add(glass);
  const hit = new THREE.Mesh(new THREE.BoxGeometry(r * 2.2, r * 2.8, 0.2), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = -r * 0.3; g.add(hit);
  let shown = value, quiv = true, poke = 0;
  const Gg = { root: g, hit, needle, usual, get value() { return value; }, set(v) { value = v; faceT.redraw(); return Gg; }, outside() { return value < usual[0] || value > usual[1]; }, quiver(on) { quiv = on; return Gg; }, poke() { poke = 0.8; return 'quiver'; },
    tick(t, dt) { shown += (value - shown) * Math.min(1, dt * 4); const q = (quiv ? Math.sin(t * 9 + r * 50) * 0.012 : 0) + (poke > 0 ? Math.sin(poke * 30) * poke * 0.08 : 0); poke = Math.max(0, poke - dt); needle.rotation.z = ang(shown) - Math.PI / 2 + q; } };
  needle.rotation.z = ang(value) - Math.PI / 2; return Gg; }

// ---- the warning beacon: red-orange with black stripes, turning slowly -------------------------------------------------------------------------------
const stripes = canvasTex(128, 64, (x) => { x.fillStyle = '#e8562a'; x.fillRect(0, 0, 128, 64); x.fillStyle = '#1d2028'; for (let i = -64; i < 160; i += 32) { x.beginPath(); x.moveTo(i, 64); x.lineTo(i + 16, 64); x.lineTo(i + 48, 0); x.lineTo(i + 32, 0); x.fill(); } });
export function beacon(parent, s = 1) { const g = new THREE.Group(); g.scale.setScalar(s); parent.add(g); cyl(g, 0, 0, 0, 0.16, 0.16, 0.06, mat('#30343e'), 20);
  const domeM = new THREE.MeshBasicMaterial({ map: stripes, color: new THREE.Color('#ffffff').multiplyScalar(0.9) }); const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.2, 24, 1), domeM); dome.position.y = 0.16; g.add(dome);
  const top = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#e8562a' })); top.position.y = 0.26; g.add(top);
  const beam = new THREE.Group(); beam.position.y = 0.16; g.add(beam); const bm = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff6a3a').multiplyScalar(1.2), transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.6, 20, 1, true), bm); cone.rotation.z = Math.PI / 2; cone.position.x = 0.8; beam.add(cone); const light = new THREE.PointLight('#ff6a3a', 0, 8, 1.6); light.position.y = 0.16; g.add(light);
  let on = false; const B = { root: g, on(v) { on = !!v; return B; }, isOn: () => on,
    // a slow turn: once every 2.4 seconds, so that nothing flashes faster than twice a second
    tick(t) { const a = t * Math.PI * 2 / 2.4; beam.rotation.y = a; dome.rotation.y = a; bm.opacity = on ? 0.32 : 0; domeM.color.set('#ffffff').multiplyScalar(on ? 1.9 + Math.max(0, Math.cos(a)) * 0.6 : 0.85); light.intensity = on ? 2.2 + Math.cos(a) : 0; } };
  return B; }

// ---- the triangle with the exclamation mark, beside the thing that is unusual ------------------------------------------------------------------------
export function warnSign(parent, s = 0.36) { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ map: icon('warn'), transparent: true, color: new THREE.Color('#ffffff').multiplyScalar(1.15), depthWrite: false })); parent.add(m); m.visible = false;
  return { root: m, show(v) { m.visible = !!v; return this; }, tick(t) { if (m.visible) m.scale.setScalar(1 + Math.max(0, Math.sin(t * Math.PI * 2 / 1.2)) * 0.08); } }; }
// a flat sign with an icon on it, for a console lamp or a result
export function iconSign(parent, name, s = 0.3) { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ map: icon(name), transparent: true, depthWrite: false })); parent.add(m); return m; }
