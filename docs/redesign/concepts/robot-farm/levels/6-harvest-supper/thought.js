// The three small puzzles' pictures (BRIEF.md step 4): the round picture like a thought, which shows a robot's trouble live, and the nine
// photographs Grandad Joe deals. Both are drawn by a small second renderer from the shared farm's own robots, hens, plants, apples and
// baskets, so that they look like the farm and not like a drawing. The snowman, the eggs, the pebble, the nest and the lantern are
// small props of this level's own (they are not plants, animals or robots).
import { THREE, mat, box, cyl, ball, group } from '../../farm/mats.js';
import { robot } from '../../farm/robots.js';
import { hen, basket } from '../../farm/folk.js';
import { plant, apple } from '../../farm/produce.js';

let R = null;
function renderer() { if (R) return R; R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.NeutralToneMapping !== undefined ? THREE.NeutralToneMapping : THREE.LinearToneMapping; R.toneMappingExposure = 1.0;
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.setPixelRatio(1); return R; }

// ---- small props -----------------------------------------------------------------------------------------------------------------------
const SNOW = () => mat('#f3f7fb', { rough: 0.95 });
function snowCap(p, r, y) { const m = ball(p, 0, y, 0, r, SNOW(), { sy: 0.32, seg: 20, seg2: 10 }); for (let i = 0; i < 5; i++) ball(p, Math.cos(i * 1.3) * r * 0.8, y - r * 0.15, Math.sin(i * 1.3) * r * 0.8, r * 0.35, SNOW(), { sy: 0.4, seg: 10, seg2: 6 }); return m; }
function cabbage(p, at, snowy, k = 1.6) { const g = plant(p, 'cabbage', { at, scale: k, seed: at[0] * 7 + at[2] * 3 }); if (snowy) snowCap(g, 0.15 * k, 0.19 * k); return g; }
function snowman(p, at) { const g = group(p, ...at); ball(g, 0, 0.32, 0, 0.34, SNOW(), { seg: 24, seg2: 16 }); ball(g, 0, 0.82, 0, 0.24, SNOW(), { seg: 24, seg2: 16 }); ball(g, 0, 1.18, 0, 0.17, SNOW(), { seg: 24, seg2: 16 });
  const COAL = mat('#1d1d22', { rough: 0.6 }); for (const s of [-1, 1]) ball(g, s * 0.06, 1.23, 0.15, 0.022, COAL); for (let i = 0; i < 3; i++) ball(g, 0, 0.7 + i * 0.12, 0.235, 0.024, COAL);
  const n = cyl(g, 0, 1.18, 0.16, 0.03, 0.14, mat('#e0762a', { rough: 0.6 }), { r2: 0.002 }); n.rotation.x = Math.PI / 2; n.position.set(0, 1.18, 0.22);
  box(g, 0, 1.0, 0, 0.36, 0.06, 0.36, mat('#c2402e', { rough: 0.9 })); return g; }
function egg(p, at, col, k = 1) { return ball(p, at[0], at[1], at[2], 0.05 * k, mat(col, { rough: 0.45 }), { sy: 1.28, seg: 20, seg2: 14 }); }
function nest(p, at, eggs, col) { const g = group(p, ...at); const S = mat('#b88a44', { tex: 'straw', rough: 0.95, bump: 0.8 }); const t = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.08, 10, 24), S); t.rotation.x = Math.PI / 2; t.position.y = 0.07; t.castShadow = t.receiveShadow = true; g.add(t);
  cyl(g, 0, 0, 0, 0.2, 0.05, S); for (let i = 0; i < eggs; i++) egg(g, [Math.cos(i * 2.1) * 0.07, 0.11, Math.sin(i * 2.1) * 0.07], col); return g; }
function lantern(p, at, k = 1) { const g = group(p, ...at); const IRON = mat('#2a2622', { rough: 0.5, metal: 0.5 }); box(g, 0, 0, 0, 0.16 * k, 0.03 * k, 0.16 * k, IRON); box(g, 0, 0.26 * k, 0, 0.18 * k, 0.03 * k, 0.18 * k, IRON);
  const GL = new THREE.MeshStandardMaterial({ color: '#ffd2a8', emissive: '#ff9a4a', emissiveIntensity: 2.2, roughness: 0.2, transparent: true, opacity: 0.85 }); box(g, 0, 0.03 * k, 0, 0.13 * k, 0.23 * k, 0.13 * k, GL);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, sx * 0.075 * k, 0.03 * k, sz * 0.075 * k, 0.015 * k, 0.23 * k, 0.015 * k, IRON);
  const h = new THREE.Mesh(new THREE.TorusGeometry(0.05 * k, 0.008 * k, 6, 16, Math.PI), IRON); h.position.y = 0.29 * k; g.add(h);
  const l = new THREE.PointLight('#ff9a4a', 3.2 * k, 4, 1.6); l.position.y = 0.15 * k; g.add(l); return g; }
function branch(p, at, autumn = true) { const g = group(p, ...at); const BK = mat('#5a3d26', { tex: 'bark', rough: 0.95 }); const b = cyl(g, 0, 0, 0, 0.05, 1.6, BK, { r2: 0.025 }); b.rotation.z = Math.PI / 2 - 0.15; b.position.set(-0.8, 0.2, 0);
  const L = mat(autumn ? '#4f6a2e' : '#4f8f2e', { tex: 'leaves', rough: 0.8 }); for (let i = 0; i < 7; i++) ball(g, -0.9 + i * 0.28, 0.32 + Math.sin(i * 1.7) * 0.08, Math.cos(i * 2.3) * 0.12, 0.17, L, { sy: 0.7 }); return g; }

// ---- a little stage: a scene, its light and its camera ------------------------------------------------------------------------------
function stage(o) { const sc = new THREE.Scene(); sc.background = new THREE.Color(o.sky); if (o.fog) sc.fog = new THREE.Fog(o.sky, o.fog[0], o.fog[1]);
  sc.add(new THREE.HemisphereLight(o.hemi[0], o.hemi[1], o.hemi[2])); if (o.sun) { const d = new THREE.DirectionalLight(o.sun[0], o.sun[1]); d.position.set(...o.sun[2]); d.castShadow = true; d.shadow.mapSize.set(1024, 1024); const c = d.shadow.camera; c.left = c.bottom = -3; c.right = c.top = 3; c.near = 0.5; c.far = 20; sc.add(d); }
  if (o.ground) { const g = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), o.ground); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; sc.add(g); }
  const cam = new THREE.PerspectiveCamera(o.fov || 35, o.aspect || 1, 0.05, 60); cam.position.set(...o.eye); cam.lookAt(...o.at); return { sc, cam, ticks: [] }; }
const COLD = { sky: '#b9c8da', fog: [4, 14], hemi: ['#dbe6f4', '#8d99a8', 1.5], sun: ['#ffffff', 1.6, [3, 5, 4]], ground: mat('#eef3f8', { rough: 0.95 }) };
const SUMMER = { sky: '#8cc0e8', fog: [5, 16], hemi: ['#e6f0ff', '#a88a5a', 1.4], sun: ['#fff1d8', 2.4, [3, 6, 3]], ground: mat('#6a4a2c', { tex: 'soil', rough: 0.95 }) };
const COOP = { sky: '#6e5236', hemi: ['#ffe8c8', '#7a5a34', 1.5], sun: ['#ffe2b0', 2.0, [2, 4, 3]], ground: mat('#c9a25a', { tex: 'straw', rough: 0.95, bump: 0.6 }) };
const NIGHT = { sky: '#121a36', fog: [3, 11], hemi: ['#3a4a80', '#1a1a24', 0.35], ground: mat('#25331f', { tex: 'grass', rough: 0.95 }) };
const DAY = { sky: '#86bfe9', hemi: ['#eaf3ff', '#7a9a5a', 1.6], sun: ['#fff4e0', 2.4, [2, 5, 4]] };

// ---- the three thoughts --------------------------------------------------------------------------------------------------------------
// each gives the robot whose lamp blinks until the child chooses the right photograph
const THOUGHTS = {
  winter: () => { const st = stage({ ...COLD, eye: [0.0, 1.45, 3.3], at: [-0.05, 0.42, 0], fov: 40 }); const { sc } = st;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) cabbage(sc, [-1.7 + c * 0.72, 0, -1.0 + r * 0.72 - (c % 2) * 0.1], true, 1.5);
    const rb = robot(sc, 'digby', { at: [0.55, 0, 0.35], lamp: 'unsure', mood: 'wonder' }); rb.rotation.y = -1.0; st.rb = rb;
    // falling snow
    const n = 260, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = (Math.random() - 0.5) * 6; pos[i * 3 + 1] = Math.random() * 3; pos[i * 3 + 2] = (Math.random() - 0.5) * 5; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#ffffff', size: 0.035 })); sc.add(pts);
    st.ticks.push((t, dt) => { for (let i = 0; i < n; i++) { pos[i * 3 + 1] -= dt * (0.35 + (i % 5) * 0.06); pos[i * 3] += Math.sin(t + i) * dt * 0.05; if (pos[i * 3 + 1] < 0) pos[i * 3 + 1] = 3; } geo.attributes.position.needsUpdate = true; }); return st; },
  hens: () => { const st = stage({ ...COOP, eye: [0.0, 1.25, 2.8], at: [0.05, 0.38, 0], fov: 40 }); const { sc } = st;
    box(sc, 0, 0, -1.2, 5, 2.4, 0.1, mat('#8a5a34', { tex: 'planks', rough: 0.9 })); box(sc, -0.6, 0, -0.9, 1.6, 0.36, 0.5, mat('#9a6a3c', { tex: 'planks', rough: 0.9 }));
    nest(sc, [-0.55, 0.36, -0.9], 0, '#9fd2e0'); nest(sc, [-0.35, 0, 0.1], 3, '#93cadb');
    const h1 = hen(sc, { at: [-0.95, 0.36, -0.85], colour: '#e9e2d4' }); h1.rotation.y = 0.6; st.ticks.push((t) => h1.tick(t));
    const rb = robot(sc, 'pip', { at: [0.5, 0, 0.25], lamp: 'unsure', mood: 'wonder' }); rb.rotation.y = -1.0; st.rb = rb; return st; },
  night: () => { const st = stage({ ...NIGHT, hemi: ['#4a5a98', '#20202c', 0.8], eye: [0.0, 1.35, 3.0], at: [0.05, 0.78, 0], fov: 40 }); const { sc } = st;
    branch(sc, [0.1, 1.35, -0.2]); const ap = apple(sc, { colour: 'red', size: 'big', skin: 'smooth' }, { at: [-0.4, 1.02, -0.1], scale: 2.6 }); st.ticks.push((t) => { ap.rotation.z = Math.sin(t * 1.3) * 0.06; });
    lantern(sc, [-0.05, 0.92, 0.3], 1.5);
    const rb = robot(sc, 'pip', { at: [0.55, 0, 0.35], lamp: 'unsure', mood: 'wonder' }); rb.rotation.y = -1.0; st.rb = rb;
    // a few stars
    const n = 80, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = (Math.random() - 0.5) * 16; pos[i * 3 + 1] = 2 + Math.random() * 5; pos[i * 3 + 2] = -6; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); sc.add(new THREE.Points(geo, new THREE.PointsMaterial({ color: '#f4ecdc', size: 0.04 }))); return st; },
};

// Florence's third question (docs/redesign/DEBRIEF-AND-QUIZ.md, game 4): Pip in the orchard before an apple that looks like nothing in
// Pip's book (a violet apple), with its lamp blinking and the question mark on its face, which is how a farm robot asks for help
function oddApple(p, at) { const a = apple(p, { colour: 'red', size: 'big', skin: 'smooth' }, { at, scale: 2.8 });
  a.traverse((m) => { if (m.isMesh && m.material && m.material.color && m.material.color.r > 0.3) { m.material = m.material.clone(); m.material.color.set('#8a5ad0'); if (m.material.map) m.material.map = null; m.material.needsUpdate = true; } }); return a; }
THOUGHTS.ask = () => { const st = stage({ ...DAY, ground: mat('#6f9a45', { tex: 'grass', rough: 0.95 }), fog: [4, 14], eye: [0.0, 1.3, 3.0], at: [0.05, 0.72, 0], fov: 40 }); const { sc } = st;
  branch(sc, [0.1, 1.35, -0.2], false); const ap = oddApple(sc, [-0.4, 1.02, -0.1]); st.ticks.push((t) => { ap.rotation.z = Math.sin(t * 1.3) * 0.06; });
  const rb = robot(sc, 'pip', { at: [0.55, 0, 0.35], lamp: 'unsure', mood: 'wonder' }); rb.rotation.y = -1.0; st.rb = rb; return st; };

// a plant pulled out of the soil: it lies on its side beside the hole it came from, with its pale roots showing
function pulled(sc, kind, k = 1.7) { const hole = new THREE.Mesh(new THREE.CircleGeometry(0.17, 24), mat('#2e1e12', { rough: 1 })); hole.rotation.x = -Math.PI / 2; hole.position.set(-0.32, 0.004, 0.02); sc.add(hole);
  const g = plant(sc, kind, { at: [0.12, 0.09, 0], scale: k, seed: 3 }); const ROOT = mat('#d8c7a0', { rough: 0.9 });
  for (let i = 0; i < 5; i++) { const r = cyl(g, (i - 2) * 0.018, -0.12, 0, 0.007, 0.14, ROOT, { r2: 0.002 }); r.rotation.z = (i - 2) * 0.28; }
  g.rotation.z = 1.4; return g; }

// ---- the nine photographs ----------------------------------------------------------------------------------------------------------
const PHOTOS = {
  // the three pictures of Florence's second question: what Digby did with one plant
  'crop-pulled': () => { const st = stage({ ...SUMMER, eye: [0.2, 0.75, 1.05], at: [-0.05, 0.12, 0], fov: 40, aspect: 4 / 3 }); pulled(st.sc, 'lettuce'); return st; },
  'weed-pulled': () => { const st = stage({ ...SUMMER, eye: [0.2, 0.75, 1.05], at: [-0.05, 0.12, 0], fov: 40, aspect: 4 / 3 }); pulled(st.sc, 'thistle'); return st; },
  'weed-left': () => { const st = stage({ ...SUMMER, eye: [0.2, 0.75, 1.05], at: [-0.05, 0.16, 0], fov: 40, aspect: 4 / 3 }); plant(st.sc, 'thistle', { at: [-0.05, 0, 0], scale: 1.7, seed: 3 }); return st; },
  'snow-cabbage': () => { const st = stage({ ...COLD, eye: [0.55, 0.75, 0.85], at: [0, 0.22, 0], fov: 38, aspect: 4 / 3 }); cabbage(st.sc, [0, 0, 0], true, 1.6); cabbage(st.sc, [-0.9, 0, -0.9], true, 1.5); return st; },
  'summer-cabbage': () => { const st = stage({ ...SUMMER, eye: [0.55, 0.75, 0.85], at: [0, 0.22, 0], fov: 38, aspect: 4 / 3 }); cabbage(st.sc, [0, 0, 0], false, 1.6); cabbage(st.sc, [-0.9, 0, -0.9], false, 1.5); return st; },
  snowman: () => { const st = stage({ ...COLD, eye: [0.9, 1.0, 2.2], at: [0, 0.7, 0], fov: 40, aspect: 4 / 3 }); snowman(st.sc, [0, 0, 0]); return st; },
  'blue-egg': () => { const st = stage({ ...COOP, eye: [0.35, 0.62, 0.55], at: [0, 0.08, 0], fov: 38, aspect: 4 / 3 }); nest(st.sc, [0, 0, 0], 3, '#93cadb'); return st; },
  'brown-eggs': () => { const st = stage({ ...COOP, eye: [0.45, 0.7, 0.6], at: [0, 0.12, 0], fov: 40, aspect: 4 / 3 }); basket(st.sc, { at: [0, 0, 0] }); for (let i = 0; i < 7; i++) egg(st.sc, [-0.14 + (i % 4) * 0.09, 0.2 + Math.floor(i / 4) * 0.04, -0.06 + Math.floor(i / 4) * 0.08], '#b0743e', 0.95); return st; },
  pebble: () => { const st = stage({ ...COOP, ground: mat('#8a8a86', { tex: 'gravel', rough: 0.95, bump: 1 }), sky: '#8a8a86', eye: [0.35, 0.5, 0.5], at: [0, 0.03, 0], fov: 38, aspect: 4 / 3 });
    ball(st.sc, 0, 0.035, 0, 0.075, mat('#5f8fb8', { rough: 0.5 }), { sy: 0.55, seg: 24, seg2: 14 }); ball(st.sc, -0.2, 0.015, -0.12, 0.04, mat('#9a948a', { rough: 0.8 }), { sy: 0.5 }); ball(st.sc, 0.18, 0.012, -0.2, 0.035, mat('#7c766e', { rough: 0.8 }), { sy: 0.5 }); return st; },
  'lantern-apple': () => { const st = stage({ ...NIGHT, eye: [0.32, 1.12, 0.62], at: [-0.05, 1.08, 0], fov: 36, aspect: 4 / 3 }); branch(st.sc, [0.1, 1.35, -0.2]); apple(st.sc, { colour: 'red', size: 'big', skin: 'smooth' }, { at: [-0.05, 0.98, 0], scale: 2.6 }); lantern(st.sc, [0.4, 0.85, 0.25], 1.0); return st; },
  'day-apple': () => { const st = stage({ ...DAY, eye: [0.32, 1.12, 0.62], at: [-0.05, 1.08, 0], fov: 36, aspect: 4 / 3 }); branch(st.sc, [0.1, 1.35, -0.2], false); apple(st.sc, { colour: 'red', size: 'big', skin: 'smooth' }, { at: [-0.05, 0.98, 0], scale: 2.6 }); return st; },
  lantern: () => { const st = stage({ ...NIGHT, eye: [0.5, 0.65, 0.9], at: [0, 0.2, 0], fov: 38, aspect: 4 / 3 }); lantern(st.sc, [0, 0, 0], 1.3); return st; },
};

// draws one photograph into a new canvas of w by h pixels (drawn at twice that, for sharpness)
const CACHE = {};
export function photo(id, w, h) { const c = document.createElement('canvas'); c.width = w * 2; c.height = h * 2; c.style.width = `${w}px`; c.style.height = `${h}px`;
  if (!CACHE[id]) { const r = renderer(), st = PHOTOS[id](); st.cam.aspect = w / h; st.cam.updateProjectionMatrix(); r.setSize(w * 2, h * 2, false); r.render(st.sc, st.cam); const k = document.createElement('canvas'); k.width = w * 2; k.height = h * 2; k.getContext('2d').drawImage(r.domElement, 0, 0); CACHE[id] = k; }
  c.getContext('2d').drawImage(CACHE[id], 0, 0, c.width, c.height); return c; }

// the round thought picture: a canvas that the level places, drawn live while it is shown. lamp(true) turns the robot's lamp green
export function thought(size) { const c = document.createElement('canvas'); c.width = c.height = size * 2; c.style.width = c.style.height = `${size}px`; const x = c.getContext('2d'); let st = null, on = false, last = 0, t0 = performance.now();
  const draw = (now) => { if (!on || !st) return; requestAnimationFrame(draw); if (now - last < 33) return; const dt = Math.min(0.1, (now - last) / 1000); last = now; const t = (now - t0) / 1000;
    st.ticks.forEach((f) => f(t, dt)); if (st.rb) st.rb.tick(t, dt); const r = renderer(); r.setSize(size * 2, size * 2, false); r.render(st.sc, st.cam); x.drawImage(r.domElement, 0, 0); };
  return { el: c, show(name) { st = THOUGHTS[name](); on = true; last = 0; requestAnimationFrame(draw); }, hide() { on = false; }, lamp(ok) { if (st && st.rb) { st.rb.lamp(ok ? 'sure' : 'unsure'); st.rb.face(ok ? 'proud' : 'wonder'); if (ok) st.rb.hop && st.rb.hop(); } } };
}
// a small portrait of a robot for the top of its page in the book: the farm's own robot, its lamp green, on the page's paper colour
const LAMP_H = { pip: 1.12, digby: 1.02, fern: 1.52, drip: 1.33 }, PORTRAIT = {};
// (10 Dec 2026, QUIZ-RETHINK.md question 1) o.lamp 'unsure' draws the robot with its pale blue lamp fully lit and the question mark on its face;
// o.close frames the head only, so that the lamp and the face can be read in a small picture
export function portrait(name, size, o = {}) { const c = document.createElement('canvas'); c.width = c.height = size * 2; c.style.width = c.style.height = `${size}px`; c.className = 'portrait';
  const lamp = o.lamp === 'unsure' ? 'unsure' : 'sure', key = `${name}|${lamp}|${size}|${o.close ? 1 : 0}`;
  if (!PORTRAIT[key]) { const h = LAMP_H[name] || 1.2, st = stage({ sky: '#f3ead8', hemi: ['#fff6e8', '#c8b090', 1.8], sun: ['#fff1dc', 2.2, [2, 4, 5]], eye: o.close ? (o.eye || [0.1, h * 1.42, 1.0]) : [0.55, h * 0.72, 2.0], at: o.close ? [0, h * 0.86, 0] : [0, h * 0.58, 0], fov: 38 });
    const rb = robot(st.sc, name, { at: [0, 0, 0], lamp, mood: lamp === 'unsure' ? 'wonder' : 'happy' }); rb.rotation.y = 0.25; rb.tick(lamp === 'unsure' ? Math.PI / 6.4 : 0.5, 0.016); const r = renderer(); r.setSize(size * 2, size * 2, false); r.render(st.sc, st.cam);
    const k = document.createElement('canvas'); k.width = k.height = size * 2; k.getContext('2d').drawImage(r.domElement, 0, 0); PORTRAIT[key] = k; }
  c.getContext('2d').drawImage(PORTRAIT[key], 0, 0, c.width, c.height); return c; }
// warm the photographs up in the background so that the first deal is instant
export function preload() { const ids = Object.keys(PHOTOS); let i = 0; const next = () => { if (i >= ids.length) return; photo(ids[i++], 208, 156); setTimeout(next, 30); }; setTimeout(next, 200); }
