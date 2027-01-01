// The corner park of Game 0: one place, seen from its gate at the children's height, on a hot summer morning in Eco Town (docs/redesign/PART-2-SHARED-PLAN.md, section 7.1).
//   const k = buildPark(s)   puts everything into the scene s of the kit. Places are in metres: x to the right, z towards the gate. AT holds every place that the scenes use
//   k.time(share)            10:30 at 0 and 12:00 at 1: the gate's sign, the sun and the tree's real shadow move together
//   k.patch                  the blue patch: the tree's shadow at 12:00, worked out from the same blocks and the same sun as the real shadow, so that the two fit
import { THREE, B, group, texBox, tileMat, M, hash } from '../level-kit/blocks.js';
import { cottage } from '../kit-v2.js';
import { beep } from '../level-kit/sound.js';
import { makeAlive, sway, hop } from './alive.js';
import { person, LOOKS } from './people.js';
import { sfx } from '../engage/sound.js';
import { reduced } from '../engage/base.js';

export const VIEW = { eye: [0, 1.9, 15], at: [0, 0.75, 0], fov: 34 };
export const AT = { tree: [-6.2, -0.4], florence: [-3.0, 7.3], cart: [-0.9, 7.0], bench: [1.4, 0.6], shade: [-3.0, 0.45], sun: [1.3, 2.7], gate: [1.35, 4.8], swing: [5.2, -3.4], swingBench: [-0.4, -0.7], swingRoom: [2.9, 2.7], bed: [4.0, 5.1], pond: [9.4, -1.5], kids: [1.25, -1.1], granTree: [-4.4, -0.9] };
// how far a shadow falls for each metre of height, along x and z: at 10:30 and at 12:00
const SHADOW = [[0.25, -0.85], [0.7, -0.2]];
const NOON = 2;   // how much the light behind the child gains by midday, so that the houses are as bright at 12:00 as at 10:30
const thud = () => { beep(150, 0.12); beep(95, 0.2, 'sine', 0.12); };

export function buildPark(s) {
  const g = s.g, A = makeAlive(s, { busy: () => k.quiet }), G = '#79c05a';
  const fill = new THREE.DirectionalLight('#fff4e0', 0.95); fill.position.set(3, 7, 30); s.scene.add(fill);   // light from the open sky behind the child, without a shadow, so that faces stay clear at midday
  // ---- the ground, the path inside the gate, the pavement ------------------------------------------------------------------------------------------
  texBox(g, 0, -3, 60, 18, -0.3, 0.3, tileMat('grass', G), 1.6, 1.6); texBox(g, 0, 7.0, 60, 2.3, -0.3, 0.3, tileMat('pave', '#ecdcb8'), 1.6, 1.6); texBox(g, 0, 12, 60, 7.7, -0.34, 0.3, tileMat('pave', '#c9ced6'), 2.4, 2.4);
  B(g, 0, 5.85, 60, 0.16, 0, 0.07, '#f6ecd2'); B(g, 0, 8.18, 60, 0.16, 0, 0.07, '#f6ecd2'); B(g, 0, -30, 160, 40, -0.32, 0.3, '#86c768');
  for (let i = 0; i < 46; i++) { const x = hash(i, 1) * 22 - 11, z = hash(i, 2) * 13 - 8; if (Math.abs(x - 9.4) < 3.2 && Math.abs(z + 1.5) < 3.4) continue; const c = ['#ffffff', '#ffd9ea', '#fff2b8'][i % 3], t = group(g, x, 0, z); B(t, 0, 0, 0.05, 0.05, 0, 0.12, '#4c9a45', { shadow: false }); B(t, 0, 0, 0.13, 0.13, 0.12, 0.07, c, { shadow: false }); }
  // ---- the gate: two posts, the open gate, the fence, and the digital sign on the right post ----------------------------------------------------------
  const wood = '#8a5a36'; for (const sx of [-1, 1]) { const p = group(g, sx * 4.35, 0, 8.5); B(p, 0, 0, 0.42, 0.42, 0, 2.05, wood); B(p, 0, 0, 0.56, 0.56, 2.05, 0.14, '#a9744a'); for (let i = 1; i < 8; i++) B(p, sx * i * 0.42, 0, 0.16, 0.1, 0, 1.0, '#fbf7ea'); B(p, sx * 1.7, 0, 3.2, 0.08, 0.68, 0.12, '#fbf7ea'); }
  const board = document.createElement('canvas'); board.width = 512; board.height = 384; const bx = board.getContext('2d'), btex = new THREE.CanvasTexture(board); btex.colorSpace = THREE.SRGBColorSpace; btex.anisotropy = 8;
  const sg = group(g, 3.62, 1.62, 8.86); sg.rotation.y = -0.34; B(sg, 0, 0, 1.36, 0.16, 0, 1.04, '#2b3a55'); const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.24, 0.93), new THREE.MeshBasicMaterial({ map: btex, fog: false })); scr.position.set(0, 0.52, 0.09); sg.add(scr);
  let shownTime = ''; const sign = (min) => { const m = Math.round(min), t = `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; if (t === shownTime) return; shownTime = t; bx.fillStyle = '#101a2c'; bx.fillRect(0, 0, 512, 384); bx.textAlign = 'center'; bx.textBaseline = 'middle'; bx.fillStyle = '#bff3ff'; bx.font = '800 176px Bricolage, sans-serif'; bx.fillText(t, 256, 118); bx.fillStyle = '#ffb27a'; bx.font = '800 164px Bricolage, sans-serif'; bx.fillText('29°', 268, 284); btex.needsUpdate = true; };
  // ---- the big tree. TREE lists the blocks that throw the shadow, so that the blue patch is worked out from the very same blocks: [x, z, width, depth, y, height] ---------
  const [tx, tz] = AT.tree, TREE = [[0, 0, 0.95, 0.95, 0, 2.5], [0, 0, 4.4, 3.7, 2.3, 2.0], [0.2, -0.1, 3.2, 2.7, 4.3, 1.1], [-1.5, 0.5, 2.3, 2.3, 2.0, 1.7], [1.5, 0.35, 2.1, 2.3, 2.7, 1.9]];
  const tree = group(g, tx, 0, tz); TREE.forEach(([x, z, w, d, y, h], i) => texBox(tree, x, z, w, d, y, h, i ? tileMat('leaf', ['', '#5fae4c', '#74bf57', '#56a448', '#6ab552'][i]) : tileMat('bark', '#8d6140'), 1.5, 1.5)); B(tree, 0, 0, 1.5, 1.5, 0, 0.12, '#6fa84e');
  A.add(tree, () => sway(tree, 'z', 0.012, 3, 1.4), () => beep(330, 0.12, 'sine'));
  // ---- the pond, with two ducks and reeds --------------------------------------------------------------------------------------------------------------
  const [px, pz] = AT.pond, pond = group(g, px, 0, pz); B(pond, 0, 0, 5.8, 6.2, 0, 0.05, '#e2d3ab', { shadow: false }); B(pond, 0, 0, 5.2, 5.6, 0.03, 0.04, '#4fb3d9', { shadow: false }); const ripples = [0, 1, 2].map((i) => B(pond, -1.4 + i * 1.3, -1 + i * 0.9, 0.9, 0.09, 0.07, 0.012, '#c8ecf8', { shadow: false }));
  for (let i = 0; i < 9; i++) B(pond, 1.7 + hash(i, 5) * 0.9, -2 + hash(i, 6) * 1.3, 0.07, 0.07, 0, 0.7 + hash(i, 7) * 0.5, '#4f9a4a');
  const ducks = [[-0.6, 0.6, 0.5], [0.7, -0.7, -0.8]].map(([x, z, r], i) => { const d = group(pond, x, 0.06, z); d.rotation.y = r; B(d, 0, 0, 0.32, 0.5, 0, 0.2, '#fdfaf0'); B(d, 0, 0.22, 0.2, 0.2, 0.16, 0.24, i ? '#2f7d4c' : '#fdfaf0'); B(d, 0, 0.36, 0.12, 0.12, 0.24, 0.06, '#e58a2e'); const tail = d.userData.tail = group(d, 0, 0.12, -0.24); B(tail, 0, -0.09, 0.16, 0.18, 0, 0.09, '#fdfaf0'); A.add(d, () => hop(d, 0.25), () => beep(420, 0.07, 'triangle')); return d; }); A.add(pond, () => (t) => { ripples.forEach((r, i) => { r.scale.x = 1 + Math.sin(t * 6 + i) * 0.5; }); return t < 1.2; }, () => beep(700, 0.08, 'sine'));
  // ---- the town behind: a hedge and stepped roofs ---------------------------------------------------------------------------------------------------------
  texBox(g, 0, -10.5, 60, 1.1, 0, 1.05, tileMat('leaf', '#5fa24f'), 1.2, 1.2);
  const roofs = ['#d2553a', '#3f78b5', '#2e9b5a', '#c98a3a', '#8a5fc2', '#d2553a', '#2f9c9c'], walls = ['#fbf1dc', '#ffe3c7', '#e9f0f4', '#fff7e6'];
  for (let i = 0; i < 9; i++) { const z = -16 - (i % 3) * 3.4, x = -22 + i * 5.6 + (i % 2) * 0.8, c = cottage(g, x, 0, z, { s: 4.4 + hash(i, 3) * 0.8, tall: 3.0 + hash(i, 4) * 1.4, roof: roofs[i % 7], wall: walls[i % 4], garden: false, solar: i % 2 === 0 }); A.add(c, () => hop(c, 0.22), () => beep(520 + i * 40, 0.08)); }
  for (const [x, z, h] of [[-13, -12.4, 1.2], [13.5, -12.6, 1.4], [3.2, -12.5, 0.9]]) { const t = group(g, x, 0, z); B(t, 0, 0, 0.4, 0.4, 0, 1.4 * h, '#8d6140'); texBox(t, 0, 0, 2.2 * h, 2 * h, 1.2 * h, 1.9 * h, tileMat('leaf', '#5fae4c'), 1.4, 1.4); A.add(t, () => sway(t, 'z', 0.04), () => beep(300, 0.1, 'sine')); }
  const clouds = [[-16, 11, -50, 1.5], [9, 13, -52, 1.2], [24, 10, -48, 1.4]].map(([x, y, z, q]) => { const c = group(g, x, y, z); c.scale.setScalar(q); for (const [a, b, w, h] of [[0, 0, 6, 1.6], [-1, 1, 3.4, 1.5], [2, 0.6, 2.6, 1.2]]) B(c, a, 0, w, 1.8, b, h, '#ffffff', { unlit: true, raw: true, shadow: false }); A.add(c, () => hop(c, 0.6, 0.9), () => beep(240, 0.14, 'sine')); return c; });

  // ---- the three things, and the hand cart that they wait on --------------------------------------------------------------------------------------------------
  const cart = group(g, AT.cart[0], 0, AT.cart[1]); B(cart, 0, 0, 1.9, 0.85, 0.42, 0.12, '#b8864a'); for (const z of [-0.4, 0.4]) B(cart, 0, z, 1.9, 0.07, 0.54, 0.14, '#9a6a36'); for (const sx of [-0.6, 0.6]) for (const z of [-0.46, 0.46]) B(cart, sx, z, 0.42, 0.09, 0, 0.42, '#3a3f4c'); B(cart, -1.25, 0, 0.7, 0.08, 0.5, 0.08, '#7a4a2a'); A.add(cart, () => sway(cart, 'z', 0.03), thud);
  const bench = group(g), W = '#c98a4a'; for (const z of [-0.16, 0.06, 0.28]) B(bench, 0, z, 1.9, 0.18, 0.44, 0.08, W); for (const y of [0.66, 0.88]) B(bench, 0, -0.32, 1.9, 0.08, y, 0.16, W); for (const sx of [-0.78, 0.78]) { B(bench, sx, 0.06, 0.12, 0.6, 0, 0.44, '#2f6f6a'); B(bench, sx, -0.36, 0.12, 0.08, 0.4, 0.66, '#2f6f6a'); B(bench, sx, 0.02, 0.1, 0.5, 0.7, 0.07, '#2f6f6a'); }
  const swing = group(g), red = '#d8503c'; for (const sx of [-1.05, 1.05]) for (const q of [-1, 1]) { const l = B(swing, sx, q * 0.42, 0.13, 0.13, 0, 2.3, red); l.rotation.x = -q * 0.36; } B(swing, 0, 0, 2.4, 0.16, 2.14, 0.16, red); const seat = group(swing, 0, 2.2, 0); for (const sx of [-0.36, 0.36]) B(seat, sx, 0, 0.05, 0.05, -1.62, 1.62, '#4a556e'); B(seat, 0, 0, 0.86, 0.34, -1.68, 0.09, '#2b6aa8');
  const bed = group(g); B(bed, 0, 0, 2.2, 0.95, 0, 0.3, '#b8764a'); B(bed, 0, 0, 2.04, 0.8, 0.24, 0.08, '#6b4630'); const blooms = []; for (let i = 0; i < 14; i++) { const f = group(bed, -0.88 + (i % 7) * 0.29, 0.3, (i < 7 ? -0.2 : 0.18) + hash(i, 9) * 0.08), h = 0.24 + hash(i, 8) * 0.22; B(f, 0, 0, 0.05, 0.05, 0, h, '#3f8f45'); B(f, 0, 0, 0.2, 0.2, h, 0.15, ['#f08ab8', '#ffffff', '#8f6fd0', '#ef6a4c'][i % 4]); blooms.push(f); }
  for (const [o, m] of [[bench, () => hop(bench, 0.12)], [swing, () => sway(seat, 'x', 0.4, 2, 1.4)], [bed, () => (t) => { blooms.forEach((f, i) => { f.rotation.z = Math.sin(t * 9 + i) * 0.25 * Math.max(0, 1 - t); }); return t < 1; }]]) A.add(o, () => (k.riding && o === swing ? () => false : m()), o === swing ? () => (k.riding ? k.push() : thud()) : thud);
  const THINGS = { bench, swing, bed }, ONCART = { bench: [-0.5, 0.56, 0.2, 0.46], swing: [0.45, 0.56, 0, 0.44], bed: [-0.42, 0.56, -0.24, 0.4] };
  const sit = (o, x, y, z, q) => { o.position.set(x, y, z); o.userData.y0 = y; o.scale.setScalar(q); };

  // ---- the outlines on the grass: pale and still for a plan, strong yellow for a place that can be pressed ------------------------------------------------------------------
  const outlines = [], outline = (x, z, w, d, press = false) => { const o = group(g, x, 0.02, z), m = M(press ? '#ffd84a' : '#fff0a6', { unlit: true, raw: true }), t = press ? 0.32 : 0.15, n = Math.round(w / 0.5), q = Math.round(d / 0.45); B(o, 0, 0, w, d, 0, 0.03, '#fff0a6', { op: press ? 0.3 : 0.34, unlit: true, raw: true });
    for (let i = 0; i < n; i++) for (const sz of [-1, 1]) B(o, -w / 2 + (i + 0.5) * w / n, sz * d / 2, w / n * 0.68, t, 0.02, 0.09, '', { mat: m, shadow: false }); for (let i = 0; i < q; i++) for (const sx of [-1, 1]) B(o, sx * w / 2, -d / 2 + (i + 0.5) * d / q, t, d / q * 0.68, 0.02, 0.09, '', { mat: m, shadow: false }); outlines.push(o); return o; };
  const clearOutlines = () => { for (const o of outlines.splice(0)) g.remove(o); };

  // ---- the blue patch: each block's shadow at 12:00 is the outline of its eight corners pushed along the sun; all of them are painted as one shape ---------------------------------
  const PW = 9, PD = 6, pc = document.createElement('canvas'); pc.width = 900; pc.height = 600; { const x = pc.getContext('2d'), X0 = tx + 2.2 - PW / 2, Z0 = tz - PD / 2; x.fillStyle = '#fff'; for (const [bx0, bz0, w, d, y, h] of TREE) { const pts = []; for (const a of [-1, 1]) for (const b of [-1, 1]) for (const yy of [y, y + h]) pts.push([(tx + bx0 + a * w / 2 + yy * SHADOW[1][0] - X0) * 100, (tz + bz0 + b * d / 2 + yy * SHADOW[1][1] - Z0) * 100]); const H = hull(pts); x.beginPath(); H.forEach((p, i) => (i ? x.lineTo(...p) : x.moveTo(...p))); x.fill(); } }
  const patch = new THREE.Mesh(new THREE.PlaneGeometry(PW, PD), new THREE.MeshBasicMaterial({ color: '#2f8df0', alphaMap: new THREE.CanvasTexture(pc), transparent: true, opacity: 0.55, depthWrite: false })); patch.rotation.x = -Math.PI / 2; patch.position.set(tx + 2.2, 0.03, tz); patch.visible = false; g.add(patch);

  // the edge of the same shape, a band 0.28 wide, which brightens once when the shadow has come to the patch (SH-4)
  const ec = document.createElement('canvas'); ec.width = 900; ec.height = 600; { const x = ec.getContext('2d'); for (let i = 0; i < 16; i++) x.drawImage(pc, Math.cos(i * Math.PI / 8) * 28, Math.sin(i * Math.PI / 8) * 28); x.globalCompositeOperation = 'destination-out'; x.drawImage(pc, 0, 0); }
  const edge = new THREE.Mesh(patch.geometry, new THREE.MeshBasicMaterial({ color: '#fff3d6', alphaMap: new THREE.CanvasTexture(ec), transparent: true, opacity: 0, depthWrite: false })); edge.rotation.x = -Math.PI / 2; edge.position.copy(patch.position); edge.position.y = 0.035; edge.visible = false; g.add(edge);

  // ---- the sun that the child turns: blocks in the sky, far behind the houses. share 0 is its place at 10:30 and 1 at 12:00. It is yellow while it can be pressed and warm white afterwards (SH-3)
  const sky = group(g), skyM = M('#ffd257', { unlit: true, raw: true }).clone(); skyM.fog = false; { B(sky, 0, 0, 2.5, 0.5, -1.25, 2.5, '', { mat: skyM, shadow: false }); for (let i = 0; i < 8; i++) { const r = group(sky); r.rotation.z = i * Math.PI / 4; B(r, 0, 0, 0.42, 0.4, i % 2 ? 1.75 : 1.5, 0.6, '', { mat: skyM, shadow: false }); } } sky.visible = false;
  const skyAt = (q) => [14.1 - 22.8 * q, 11.6 + 1.7 * Math.sin(Math.max(0, q) * Math.PI / 2), -45], skySun = { g: sky, at: skyAt, set(q) { sky.position.set(...skyAt(q)); }, told() { skyM.color.set('#fff3d6'); } }; skySun.set(0);

  // ---- the family, the ball and the cyclists ------------------------------------------------------------------------------------------------------------------------------------
  const folk = Object.fromEntries(Object.entries(LOOKS).map(([n, l]) => { const p = person(g, l); p.g.visible = false; A.add(p.g, () => { p.poke(); return () => false; }, () => beep(n === 'gran' ? 440 : n === 'mina' ? 620 : 760, 0.09)); return [n, p]; }));
  const ball = group(g), bm = '#e2362e'; B(ball, 0, 0, 0.3, 0.3, -0.15, 0.3, bm); B(ball, 0, 0, 0.36, 0.2, -0.1, 0.2, bm); B(ball, 0, 0, 0.2, 0.36, -0.1, 0.2, bm); B(ball, 0, 0, 0.2, 0.2, -0.18, 0.36, bm); ball.visible = false; A.add(ball, () => (t) => { ball.rotation.x += 0.2; return t < 0.6; }, () => beep(560, 0.08));
  const drops = [0, 1, 2, 3, 4, 5, 6, 7].map(() => { const d = B(g, 0, 0, 0.14, 0.14, 0, 0.2, '#d9f4ff', { unlit: true, raw: true, shadow: false }); d.visible = false; return d; });
  const bikes = [0, 1].map((i) => { const b = group(g, 0, 0, 6.6 + i * 0.1); for (const z of [-0.52, 0.52]) for (const a of [0, Math.PI / 4]) { const w = group(b, 0, 0.36, z); w.rotation.x = a; B(w, 0, 0, 0.07, 0.6, -0.3, 0.6, '#2a3040'); } B(b, 0, 0, 0.08, 0.9, 0.56, 0.08, i ? '#2f8fb5' : '#d8503c'); B(b, 0, -0.28, 0.08, 0.08, 0.36, 0.5, '#4a556e'); B(b, 0, 0.42, 0.08, 0.08, 0.36, 0.64, '#4a556e'); B(b, 0, 0.42, 0.5, 0.08, 0.98, 0.07, '#4a556e'); B(b, 0, -0.28, 0.2, 0.3, 0.84, 0.08, '#2a3040');
    const r = person(b, { k: 0.84, skin: i ? '#f1c9a0' : '#8a5a3c', hair: '#3a2a1c', style: 'short', shirt: i ? '#ef8a3c' : '#4a9f8a', legs: '#33415f', shoes: '#ffffff', hat: null }); r.pose('ride', true); r.g.position.set(0, 0.24, -0.26); b.visible = false; b.rider = r; return b; });
  // the yellow disc on the grass under Gran's feet, while she can be pressed
  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.95, 40), new THREE.MeshBasicMaterial({ color: getComputedStyle(document.documentElement).getPropertyValue('--ui-sun').trim() || '#ffd257', transparent: true, opacity: 0.55, depthWrite: false })); disc.rotation.x = -Math.PI / 2; disc.position.y = 0.03; disc.visible = false; g.add(disc);
  // the sun mark that shimmers over Gran while she sits in the sun
  const heat = group(g); { const y = M('#ffb02e', { unlit: true, raw: true }), c = group(heat); B(c, 0, 0, 0.34, 0.08, -0.17, 0.34, '', { mat: y, shadow: false }); for (let i = 0; i < 8; i++) { const r = group(heat); r.rotation.z = i * Math.PI / 4; B(r, 0, 0, 0.08, 0.06, 0.27, 0.16, '', { mat: y, shadow: false }); } } heat.visible = false;

  // ---- time: the sign, the sun and the haze of light move together ---------------------------------------------------------------------------------------------------------------------------
  const time = (q) => { const x = SHADOW[0][0] + (SHADOW[1][0] - SHADOW[0][0]) * q, z = SHADOW[0][1] + (SHADOW[1][1] - SHADOW[0][1]) * q; s.sun.position.set(-x * 34, 34, -z * 34); s.sun.target.position.set(0, 0, 0); fill.intensity = 0.95 + NOON * q; sign(630 + 90 * q); };
  // the ducks hurry one metre away from a splash at (x, z), and shake their tails there (SH-5)
  const scatter = (x, z, tw) => Promise.all(ducks.map(async (d) => { const a = d.position.clone(), l = [a.x + px - x, a.z + pz - z], n = Math.hypot(...l) || 1, way = Math.atan2(l[0], l[1]); await tw(1.1, (q) => { const e = 1 - (1 - q) ** 2; d.rotation.y = way + (reduced() ? 0 : Math.sin(q * 22) * 0.12); d.position.x = a.x + l[0] / n * e; d.position.z = a.z + l[1] / n * e; }); if (!reduced()) await tw(0.7, (q) => { d.userData.tail.rotation.y = Math.sin(q * 28) * 0.6 * (1 - q); }); }));
  // one push of the swing: a third more of its arc, up to twice, settling over 4 seconds (SH-6)
  let more = 0, from = 0, age = 9, arc = 1;
  const push = () => { sfx('creak'); if (!reduced()) { from = Math.min(1, more + 1 / 3); age = 0; } };
  const k = { THREE, disc, edge, skySun, scatter, push, arc: () => arc, A, tree, pond, ducks, cart, THINGS, seat, folk, ball, bikes, patch, outline, clearOutlines, sign: sg, time, quiet: false, riding: null, heat, thud, clouds,
    onCart() { for (const [n, [x, y, z, q]] of Object.entries(ONCART)) sit(THINGS[n], AT.cart[0] + x, y, AT.cart[1] + z, q); },
    put(n, [x, z]) { sit(THINGS[n], x, 0, z, 1); },
    drop(sec, x, z) { drops.forEach((d) => { d.visible = true; }); return { frame(q) { drops.forEach((d, i) => { const a = i * 0.785; d.position.set(x + Math.cos(a) * q * 1.1, 0.1 + Math.sin(q * Math.PI) * (0.9 + (i % 3) * 0.25), z + Math.sin(a) * q * 0.8); }); }, end() { drops.forEach((d) => { d.visible = false; }); } }; },
    tick(t, dt) { for (const p of Object.values(folk)) p.tick(t, dt); for (const b of bikes) if (b.visible) b.rider.tick(t, dt); A.tick(dt); ducks.forEach((d, i) => { d.position.x += Math.sin(t * 0.4 + i * 3) * 0.002; }); if (heat.visible) { heat.rotation.z = t * 0.6; heat.scale.setScalar(1 + Math.sin(t * 5) * 0.12); } clouds.forEach((c) => { c.position.x += dt * 0.12; }); age += dt; more = from * Math.max(0, 1 - age / 4); arc += (1 + more - arc) * Math.min(1, dt * 6); if (k.riding) { const a = Math.sin(t * 2.3) * 0.5 * arc; seat.rotation.x = a; } } };
  time(0); k.onCart(); return k; }

function hull(p) { const a = [...p].sort((m, n) => m[0] - n[0] || m[1] - n[1]), cr = (o, m, n) => (m[0] - o[0]) * (n[1] - o[1]) - (m[1] - o[1]) * (n[0] - o[0]), half = (l) => { const h = []; for (const q of l) { while (h.length > 1 && cr(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop(); h.push(q); } h.pop(); return h; }; return [...half(a), ...half(a.reverse())]; }
