// The hand, in the three forms the first step needs (DIRECTION.md, section 3): a person's own hand, the Helper Hand of white moulded plastic, and the hand of light on the Signal Wall.
// They are one right hand with the same joints, so that when they move together they are plainly in the same pose.
// The hand is 1 unit long from the wrist (0, 0, 0) to the tip of the middle finger. Its fingers point along +y, its palm faces +z and its thumb is at +x.
//   hand(parent, { kind: 'skin' | 'plastic' | 'light', scale, joints, skin })  gives { root, turnIt, set({ curl, turn, spread }), tick(t), ... }
//     curl: 0 is open and 1 is closed;  turn: 0 to 1 is the wrist's turn, 100 degrees;  spread: how far apart the fingers are
//     lay: 1 is a hand at rest on a cushion, with the fingers laid back flat (the wrist that lowers it belongs to the person)
//     outline: a colour. The hand is then only a solid thin line round its shape: what a person really did, which is a fact and so is never dashed. show (0 to 1) brings it out of the dark glass
//   lightMat({ colour, k, edge, body }) the see-through light a hand of light is made of: bright where it curves away, with slow lines of the wall in it
import { THREE, V, part, group, rbox, ball, rod, ring, pill, mat, COL } from './mats.js';
export const TURN = 100 * Math.PI / 180;
const FINGERS = [[0.155, 0.41, 0.046], [0.052, 0.465, 0.049], [-0.052, 0.43, 0.047], [-0.15, 0.33, 0.041]];   // [across, length, thickness], from the first finger to the little one

export function lightMat({ colour = COL.sky, k = 1.5, edge = 2.2, body = 0.16 } = {}) { const u = { time: { value: 0 }, col: { value: new THREE.Color(colour) }, k: { value: k }, edge: { value: edge }, body: { value: body }, shake: { value: 0 }, show: { value: 1 } };
  const m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, depthFunc: THREE.LessEqualDepth, blending: THREE.AdditiveBlending, toneMapped: false,
    vertexShader: 'uniform float time, shake; varying vec3 vN, vP, vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); w.x += shake * 0.010 * sin(w.y * 90.0 + time * 61.0) * step(0.55, fract(w.y * 9.0 + time * 3.1)); vW = w.xyz; vec4 v = viewMatrix * w; vP = -v.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * v; }',
    fragmentShader: `uniform vec3 col; uniform float time, k, edge, body, shake, show; varying vec3 vN, vP, vW; void main() { float f = 1.0 - abs(dot(normalize(vN), normalize(vP))); float rim = pow(f, edge), line = 0.80 + 0.20 * sin(vW.y * 240.0 - time * 5.0), sweep = 0.35 * exp(-pow((fract(vW.y * 0.9 - time * 0.16) - 0.5) * 9.0, 2.0));
      float dim = 1.0 - shake * 0.35 * step(0.7, fract(sin(floor(time * 23.0) * 12.9898) * 43758.5453)); vec3 c = mix(col, vec3(0.86, 0.97, 1.0), rim * 0.55) * (body + rim * 1.25 + sweep * 0.4) * line * dim * k * show; gl_FragColor = vec4(c, 1.0); }` }); m.userData.u = u; return m; }
const depthOnly = new THREE.MeshBasicMaterial({ colorWrite: false }), depthOver = new THREE.MeshBasicMaterial({ colorWrite: false, transparent: true });
// the line is the back of the same shape drawn a little larger behind it, so it runs only round the outside, unbroken
export function lineMat({ colour = '#ffe8c8', glass = '#1c2b47', k = 0.45, wide = 0.0055 } = {}) { const u = { col: { value: new THREE.Color(colour) }, glass: { value: new THREE.Color(glass) }, k: { value: k }, wide: { value: wide }, time: { value: 0 }, show: { value: 1 } }; const m = new THREE.ShaderMaterial({ uniforms: u, side: THREE.BackSide, transparent: true, depthWrite: true, toneMapped: false,
    vertexShader: 'uniform float wide; void main() { vec4 v = modelViewMatrix * vec4(position, 1.0); v.xyz += normalize(normalMatrix * normal) * wide; gl_Position = projectionMatrix * v; }', fragmentShader: 'uniform vec3 col, glass; uniform float k, show; void main() { gl_FragColor = vec4(mix(glass, col, k * show), 1.0); }' }); m.userData.u = u; return m; }

export function hand(parent, o = {}) { const kind = o.kind || 'skin', root = group(parent), turnIt = group(root); root.scale.setScalar(o.scale ?? 1); const light = kind === 'light', plastic = kind === 'plastic', lm = light ? o.mat || (o.outline ? lineMat({ colour: o.outline }) : lightMat(o)) : null, over = o.outline ? 2 : 0;
  const shell = light ? lm : plastic ? mat('plastic') : mat('skin', { c: o.skin || '#e6b48e' }), joint = plastic ? mat('plastic', { c: o.joints || COL.coral }) : shell, tip = plastic ? mat('rubber') : shell, dark = mat('matt', { c: '#4d5360' });
  // a thing made of light is drawn twice: once to say what is in front, and once for its light, so that no joint shows through another
  const add = (g, geo, m, at, x = {}) => { if (light) { const d = part(g, geo, over ? depthOver : depthOnly, at, { ...x, shadow: false, order: 6 + over }); d.receiveShadow = false; } const q = part(g, geo, m, at, { ...x, shadow: !light, order: light ? 7 + over : 0 }); if (light) q.receiveShadow = false; return q; };
  // the palm
  const palm = group(turnIt); add(palm, rbox(0.43, 0.44, plastic ? 0.15 : 0.14, plastic ? 0.05 : 0.066, 5), shell, [0, 0.285, 0]);
  if (!plastic) { add(palm, ball(1, 28), shell, [0.12, 0.19, 0.045], { scale: [0.115, 0.16, 0.075] }); add(palm, ball(1, 28), shell, [-0.13, 0.19, 0.035], { scale: [0.085, 0.17, 0.065] }); add(palm, rbox(0.3, 0.2, 0.125, 0.06, 4), shell, [0, 0.04, 0]); }
  if (plastic) { // the seam where the two halves of the shell meet, a rubber palm pad, screw heads, and the wrist ring with Jot's ring of eight lights
    add(palm, rbox(0.436, 0.446, 0.008, 0.004, 2), dark, [0, 0.285, 0.004], { shadow: false }); add(palm, rbox(0.27, 0.24, 0.03, 0.015, 3), tip, [0, 0.285, 0.068]); add(palm, rbox(0.25, 0.02, 0.156, 0.006, 2), dark, [0, 0.42, 0], { shadow: false });
    for (const x of [-0.165, 0.165]) for (const y of [0.13, 0.45]) { const s = add(palm, rod(0.017, 0.017, 0.01, 16), mat('brass'), [x, y, -0.074]); s.rotation.x = Math.PI / 2; }
    add(root, rod(0.15, 0.17, 0.13, 36), joint, [0, 0, 0]); add(root, rod(0.185, 0.185, 0.075, 40), shell, [0, -0.075, 0]); const face = group(root, [0, -0.075, 0.175]); add(face, rod(0.098, 0.098, 0.04, 36), mat('matt', { c: '#263141' }), [0, 0, 0], { rot: [Math.PI / 2, 0, 0] }); const rim = add(face, ring(0.1, 0.012, 40), shell, [0, 0, 0.018]); rim.castShadow = false;
    o.lamps = Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, q = part(face, ball(0.0145, 12), new THREE.MeshBasicMaterial({ toneMapped: false }), [Math.cos(a) * 0.063, Math.sin(a) * 0.063, 0.024], { shadow: false }); return q; }); }
  // the fingers: three parts each, with a round joint between them
  const F = FINGERS.map(([x, L, r], i) => { const base = group(palm, [x, 0.5 - Math.abs(x + 0.05) * 0.12, 0]), parts = [L * 0.44, L * 0.31, L * 0.25], seg = []; let g = base; parts.forEach((l, k) => { const q = group(g, [0, k ? parts[k - 1] : 0, 0]), rr = r * (1 - k * 0.09); add(q, ball(rr * (plastic ? 1.06 : 1), 24), joint, [0, 0, 0]); add(q, plastic ? rbox(rr * 1.9, l * 0.82, rr * 1.85, rr * 0.62, 4) : pill(rr, Math.max(0.01, l - rr * 0.7)), k === 2 && plastic ? tip : shell, [0, l * 0.5, 0]);
      if (kind === 'skin' && k === 2) { add(q, rbox(rr * 1.15, l * 0.5, 0.012, 0.006, 3), mat('glaze', { c: '#f3c7ae' }), [0, l * 0.68, -rr * 0.93], { rot: [0.12, 0, 0], shadow: false }); } seg.push(q); g = q; }); return { base, seg, i }; });
  const tb = group(palm, [0.185, 0.17, 0.035], [0, 0, -0.85]), t1 = group(tb), t2 = group(t1, [0, 0.19, 0]); add(t1, ball(0.06, 24), joint, [0, 0, 0]); add(t1, plastic ? rbox(0.108, 0.165, 0.106, 0.036, 4) : pill(0.056, 0.13), shell, [0, 0.095, 0]); add(t2, ball(0.054, 24), joint, [0, 0, 0]); add(t2, plastic ? rbox(0.098, 0.15, 0.096, 0.034, 4) : pill(0.05, 0.1), tip, [0, 0.08, 0]);
  if (kind === 'skin') add(t2, rbox(0.055, 0.06, 0.012, 0.006, 3), mat('glaze', { c: '#f3c7ae' }), [0, 0.12, -0.047], { shadow: false });
  const H = { root, turnIt, palm, kind, curl: 0.2, turn: 0, spread: 0.5, lay: 0, mat: lm, uniforms: lm && lm.userData.u,
    set({ curl = H.curl, turn = H.turn, spread = H.spread, lay = 0 } = {}) { H.curl = curl; H.turn = turn; H.spread = spread; H.lay = lay; turnIt.rotation.y = turn * TURN; for (const f of F) { const lag = 1 - f.i * 0.03, c = Math.max(0, Math.min(1, curl * lag + f.i * 0.02)); f.base.rotation.z = -(FINGERS[f.i][0]) * (0.25 + spread * 0.9) * (1 - c); f.seg[0].rotation.x = c * 1.45 - lay * 0.72; f.seg[1].rotation.x = c * 1.65; f.seg[2].rotation.x = c * 1.1; }
      tb.rotation.set(curl * 0.75, 0, -0.85 + curl * 0.55); t1.rotation.x = curl * 0.35; t2.rotation.set(curl * 0.7, 0, curl * 0.35); return H; },
    // Jot's ring breathes: teal, one light after another
    tick(t) { if (o.lamps) o.lamps.forEach((l, i) => { const k = 0.9 + 1.1 * Math.max(0, Math.sin(t * 1.4 - i * 0.55)); l.material.color.set('#2fd0c0').multiplyScalar(k); }); if (lm) lm.userData.u.time.value = t; return H; } };
  return H.set(); }
