// Future Factory: the Glowbug, and the printed clip as a solid of 40 layers (DIRECTION.md section 4, "The Glowbug"; levels/2-print-it-layer-by-layer/BRIEF.md).
//   lamp(parent, { colour, emblem, size })   one Glowbug, lying with its back up and its lens towards +x. on(k) lights it, follow() once in every picture while it is lit, size is its length
//   part(kind, pose)     plain data that Node can read: { n: 40, h, size: [x, y, z], layers: [[{ a, b, on }]], shape, firstOver, thin }. Built so far: the Hook in its three poses.
//                        A layer of the flat and end poses is a list of strips across x, from a to b, as deep as the part; on is false where nothing holds the strip up. In the side pose every layer is the whole shape
//   layered(parent, P, o)  the same part drawn as layers: set(n) shows n layers. Used by the Design Desk and by Stacker
//   pegClip(parent)      the Peg, only as far as the picture of the snap needs it: a bar and two prongs built of layers, one of which can break
// The faults, the harmless marks, the Ring, the Double Ring and the rest of the Peg belong to the work after the first judgment (BUILDER-RULES.md section 9).
import { THREE, COL, pbr, lum, own, glass, rbox, cyl, ball, ring, puck, tube, grp, add, rboxGeo, UNIT, clamp } from './mats.js';
import { glow } from './fx.js';
export const SHELLS = { teal: '#1c9a92', pink: '#ec5f9c', white: '#f0f1ee', leaf: '#4fa04a', blue: '#2c4fa8', red: '#d9502f' };
export const LIGHTS = { teal: '#8ffff0', pink: '#ff9cc8', white: '#fff4ec', leaf: '#b6ffae', blue: '#a9c4ff', red: '#ffb09a' };

// ---- the emblems, as flat shapes one unit across ------------------------------------------------------------------------------------------------
const S = () => new THREE.Shape(), round = (x, y, r, s = S()) => { s.absellipse(x, y, Array.isArray(r) ? r[0] : r, Array.isArray(r) ? r[1] : r, 0, Math.PI * 2, false, 0); return s; };
export const EMBLEMS = { paw: () => [round(0, -0.16, [0.27, 0.22]), round(-0.33, 0.1, [0.1, 0.14]), round(-0.12, 0.3, [0.105, 0.15]), round(0.12, 0.3, [0.105, 0.15]), round(0.33, 0.1, [0.1, 0.14])],
  star: () => { const s = S(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.2 : 0.48; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); return [s]; } };

// ---- the lamp ------------------------------------------------------------------------------------------------------------------------------------------
export function lamp(parent, o = {}) { const g = grp(parent), b = grp(g), size = o.size ?? 0.26, name = o.colour || 'teal', col = SHELLS[name], li = LIGHTS[name]; b.scale.setScalar(size); const shell = own(pbr(col, { rough: 0.24, clear: 1, clearRough: 0.08 })); shell.emissive = new THREE.Color(col); shell.emissiveIntensity = 0; const dark = pbr('#2b3238', { rough: 0.5, clear: 0.4 }), seam = pbr('#20262b', { rough: 0.7 });
  // the back of the beetle: a dome longer than it is wide, cut flat underneath, with a thin seam down the middle and a rim
  const dome = add(b, new THREE.SphereGeometry(0.5, 56, 28, 0, Math.PI * 2, 0, Math.PI / 2), shell, -0.04, 0, 0); dome.scale.set(0.92, 0.66, 0.7); const under = puck(b, -0.04, -0.03, 0, 0.5, 0.07, dark, 'y', 0.03); under.scale.set(0.9, 1, 0.68); const rim = ring(b, -0.04, 0.005, 0, 0.492, 0.016, shell, 'y', 72); rim.scale.set(0.92, 0.7, 1);
  const s1 = ring(b, -0.04, 0, 0, 0.5, 0.0075, seam, 'z', 64, false, Math.PI); s1.scale.set(0.921, 0.662, 1);   // the seam over the back
  const neck = ring(b, 0.16, 0, 0, 0.352, 0.007, seam, 'x', 40, false, Math.PI); neck.scale.set(0.9, 0.848, 1);   // where the head begins
  // the clear lens under the front of the dome, the light inside it and the two clips that hold it
  const lens = add(b, new THREE.SphereGeometry(0.25, 40, 24), glass('#f4fbff', 0.34), 0.33, 0.06, 0); lens.scale.set(0.72, 0.8, 1); lens.castShadow = false; const core = own(lum(li, 1)); const bulb = ball(b, 0.33, 0.06, 0, 0.13, core, false, 24); bulb.scale.set(0.8, 0.9, 1.15); ring(b, 0.3, 0.05, 0, 0.235, 0.022, pbr('#f3f5f5', { rough: 0.3, clear: 0.6 }), 'x', 48);
  const clips = [-1, 1].map((s) => { const c = grp(b, 0.36, 0.06, s * 0.235); rbox(c, 0, 0, 0, 0.1, 0.075, 0.035, dark, 0.012); rbox(c, 0.045, 0, -s * 0.02, 0.022, 0.075, 0.05, dark, 0.008); return c; });
  // six short feet, so that it is a beetle and not a stone
  for (const s of [-1, 1]) for (const x of [-0.28, -0.05, 0.16]) { const f = rbox(b, x, -0.045, s * 0.335, 0.075, 0.05, 0.12, dark, 0.02); f.rotation.y = s * (x < -0.2 ? 0.45 : x > 0.1 ? -0.45 : 0); }
  // the emblem, pressed into the back: a pale inlay with a dark edge, set on the dome where the camera sees it
  const inlay = own(pbr('#fffaf4', { rough: 0.35, clear: 0.6 })); inlay.emissive = new THREE.Color(li); inlay.emissiveIntensity = 0; const back = (x, z) => 0.33 * Math.sqrt(Math.max(0, 1 - ((x + 0.04) / 0.46) ** 2 - (z / 0.35) ** 2)), press = (bevel, lift) => { const q = new THREE.ExtrudeGeometry((EMBLEMS[o.emblem] || EMBLEMS.star)(), { depth: 0.012, bevelEnabled: true, bevelSize: bevel, bevelThickness: 0.006, bevelSegments: 2, curveSegments: 24, steps: 1 }), P = q.attributes.position; for (let i = 0; i < P.count; i++) { const x = -0.13 + P.getY(i) * 0.36, z = P.getX(i) * 0.36; P.setXYZ(i, x, back(x, z) + P.getZ(i) + lift, z); } q.computeVertexNormals(); return q; }; add(b, press(0.05, -0.008), seam); add(b, press(0.004, 0.002), inlay);
  // the switch on the belly
  puck(b, -0.1, -0.075, 0, 0.09, 0.03, pbr('#f3f5f5', { rough: 0.35 }), 'y', 0.012);
  const gl = o.quiet ? null : glow(b, { colour: li, at: [0.36, 0.05, 0], size: 2.0, power: 0.85, light: (o.light ?? 1.6), reach: 4.5, halo: o.halo ?? 0.035, core: 0.12, shadow: !!o.shadow });
  const L = { g, body: b, dome, lens, clips, colour: name, lit: 0, on(k) { L.lit = k; core.color.set(li).multiplyScalar(0.5 + k * 3.2); shell.emissiveIntensity = k * 0.16; inlay.emissiveIntensity = k * 0.55; if (gl) gl.set(k); return L; }, follow() { if (gl) gl.follow(); }, end() { if (gl) gl.end(); g.removeFromParent(); } }; return L.on(o.on ?? 0); }

// ---- the Hook, as a drawing seen from the side: x from 0 to 1.1 along the base, y from 0 to 1 up, 0.3 deep --------------------------------------------------
// A base plate, a post at the back, an arch over the top, and a tip that comes down again. The tip ends at y = 0.5, so with the base on the bed the first thing that has nothing under it is in layer 21
export const HOOK = { W: 1.1, H: 1, T: 0.3, base: 0.12, post: 0.2, cx: 0.47, cy: 0.53, R: 0.47, r: 0.27, tipX: [0.74, 0.94], tipY: 0.5 };
export function inHook(x, y) { const k = HOOK; if (x < 0 || x > k.W || y < 0 || y > k.H) return false; if (y < k.base) return true; if (x < k.post && y <= k.cy) return true; if (y >= k.cy) { const d = Math.hypot(x - k.cx, y - k.cy); return d <= k.R && d >= k.r; } return y >= k.tipY && x >= k.tipX[0] && x <= k.tipX[1]; }
export const POSES = ['flat', 'side', 'end'], LAYERS = 40;
const parts = new Map();
export function part(kind = 'hook', pose = 'flat') { const key = kind + pose; if (parts.has(key)) return parts.get(key); if (kind !== 'hook') throw new Error(`the ${kind} is not built yet`); const K = HOOK, up = pose === 'flat' ? K.H : pose === 'end' ? K.W : K.T, across = pose === 'end' ? K.H : K.W, h = up / LAYERS, layers = [], N = 440, dx = across / N;
  if (pose === 'side') for (let i = 0; i < LAYERS; i++) layers.push([{ whole: true, on: true, a: 0, b: across }]);
  else { let below = null; const reach = Math.max(1, Math.round(h * 1.05 / dx));   // plastic may stand out over the layer under it by about its own height
    for (let i = 0; i < LAYERS; i++) { const y = (i + 0.5) * h, here = new Uint8Array(N); for (let j = 0; j < N; j++) { const x = (j + 0.5) * dx; if (pose === 'flat' ? inHook(x, y) : inHook(y, K.H - x)) { let on = below === null; if (!on) for (let q = -reach; q <= reach && !on; q++) if (below[j + q] === 2) on = true; here[j] = on ? 2 : 1; } }
      const row = []; for (let j = 0; j < N; j++) if (here[j] && (j === 0 || here[j - 1] !== here[j])) { let e = j; while (e < N && here[e] === here[j]) e++; if (e - j > 3) row.push({ a: j * dx, b: e * dx, on: here[j] === 2 }); } layers.push(row); below = here; } }
  const over = layers.findIndex((r) => r.some((s) => !s.on)), P = { kind, pose, n: LAYERS, h, size: [across, up, pose === 'side' ? K.H : K.T], layers, firstOver: over < 0 ? 0 : over + 1, bed: pose === 'side' ? 0 : K.T }; parts.set(key, P); return P; }
// the outline of the shape, for the side pose, and for the smooth body on the desk: [x, y] points round it
export function outline(n = 26) { const K = HOOK, p = [[0, 0], [K.W, 0], [K.W, K.base], [K.post, K.base], [K.post, K.cy]]; for (let i = 1; i < n; i++) { const a = Math.PI - i / n * Math.PI; p.push([K.cx + Math.cos(a) * K.r, K.cy + Math.sin(a) * K.r]); } p.push([K.tipX[0], K.cy], [K.tipX[0], K.tipY], [K.tipX[1], K.tipY], [K.tipX[1], K.cy]); for (let i = 1; i < n; i++) { const a = i / n * Math.PI; p.push([K.cx + Math.cos(a) * K.R, K.cy + Math.sin(a) * K.R]); } p.push([0, K.cy]); return p; }
export const shape = () => { const s = new THREE.Shape(); outline().forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x, y)); s.closePath(); return s; };
// The place of the drawing's (x, y, depth z) in a pose, with the part's middle over the origin and its lowest face at y = 0
export function posed(pose, x, y, z = 0) { const K = HOOK; if (pose === 'flat') return [x - K.W / 2, y, z]; if (pose === 'end') return [K.H / 2 - y, x, z]; return [x - K.W / 2, z + K.T / 2, K.H / 2 - y]; }
// how the drawing is turned in each pose, for the part on the desk while it tips (the same three places as posed() gives)
export const TURN = { flat: new THREE.Matrix4().identity(), side: new THREE.Matrix4().makeRotationX(-Math.PI / 2), end: new THREE.Matrix4().makeRotationZ(Math.PI / 2) };

// ---- a part drawn as its layers ------------------------------------------------------------------------------------------------------------------------------------
// o: mat (the material of the layers), ghost (a second material for the strips that nothing holds up; leave it out to draw them like the others, null to leave them out). The part stands on y = 0, its middle over the origin
export function layered(parent, P, o = {}) { const g = grp(parent), M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3(), W = P.size[0], D = P.size[2]; const make = (list, mat) => { if (!list.length || !mat) return null; const m = new THREE.InstancedMesh(P.pose === 'side' ? sideSlice(P) : UNIT, mat, list.length); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; const upTo = new Array(P.n + 1).fill(0); list.forEach((t, i) => { if (P.pose === 'side') M4.makeTranslation(0, t.i * P.h, 0); else M4.compose(v.set((t.a + t.b) / 2 - W / 2, (t.i + 0.47) * P.h, 0), q, s.set(t.b - t.a, P.h * 0.93, D)); m.setMatrixAt(i, M4); for (let k = t.i + 1; k <= P.n; k++) upTo[k] = i + 1; }); g.add(m); m.count = 0; return { m, upTo }; };
  const all = P.layers.flatMap((r, i) => r.map((t) => ({ ...t, i }))), two = o.ghost !== undefined, A = make(two ? all.filter((t) => t.on) : all, o.mat), B = two ? make(all.filter((t) => !t.on), o.ghost) : null; const me = { g, solid: A && A.m, over: B && B.m, set(n) { const k = clamp(Math.ceil(n - 1e-6), 0, P.n); for (const X of [A, B]) if (X) { X.m.count = X.upTo[k]; X.m.visible = X.m.count > 0; } return me; } }; return me.set(0); }
let SIDE = null; export function sideSlice(P) { if (SIDE) return SIDE; const b = P.h * 0.2, geo = new THREE.ExtrudeGeometry(shape(), { depth: P.h * 0.93 - b * 2, bevelEnabled: true, bevelSize: b, bevelOffset: -b, bevelThickness: b, bevelSegments: 2, curveSegments: 8 }); geo.translate(-HOOK.W / 2, -HOOK.H / 2, b); geo.rotateX(-Math.PI / 2); SIDE = geo; return geo; }   // the drawing laid flat, its underside at y = 0

// ---- the Peg, for the picture of a snap ------------------------------------------------------------------------------------------------------------------------------------
// Printed on its end, so its layers lie across its two prongs. The prong at +x can break at layer brk. All in its own space: 0.62 tall, the bar at the bottom
export function pegClip(parent, { brk = 15, colour = COL.part } = {}) { const g = grp(parent), m = pbr(colour, { rough: 0.36, clear: 0.55 }), H = 0.62, h = H / LAYERS, geo = rboxGeo(0.075, h * 0.93, 0.13, h * 0.2), bar = rboxGeo(0.34, h * 0.93, 0.15, h * 0.2), low = grp(g), top = grp(g); low.userData.keep = true; const put = (to, gg, x, i) => add(to, gg, m, x, (i + 0.5) * h, 0);
  for (let i = 0; i < LAYERS; i++) { if (i < 8) put(low, bar, 0, i); else { put(low, geo, -0.1325, i); put(i >= brk ? top : low, geo, 0.1325, i); } } return { g, low, top, at: [0.1325, brk * h, 0], h }; }
