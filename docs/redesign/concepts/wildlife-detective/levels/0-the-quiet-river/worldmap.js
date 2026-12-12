// The world map of twelve games at the start of Wildlife Detective, and the dive from it to the edge of Robot Farm, where the boat waits.
// The map itself is the City Streets journey's world (../../../city-streets/journey/world.js), used as it is. Robot Farm, Sky Routes, City Streets and
// Eco Town are drawn as finished; Wildlife Detective's plot glows, and its sign is the yellow one that can be clicked.
// The journey's engine is not used here, because the ride of this game happens inside the reserve itself, which is too large to stand on the map
// (see QUESTIONS.md). The map dives down to the family's piece and the picture turns to mist; the level then goes on in the reserve.
// EVERY WORD IS A PLACEHOLDER.
import { newScene, plate, THREE } from '../../../level-kit/stage.js';
import { blk, group, fig, FAMILY, B, M } from '../../../level-kit/blocks.js';
import { buildWorld, TOWNS, wx, wz, square } from '../../../city-streets/journey/world.js';
import { inPlot as streetsInPlot } from '../../../city-streets/district/layout.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, mix3 = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k);
const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const WILD = TOWNS.find((t) => t.id === 'wild');
// the family's piece stands where Alder Brook leaves Robot Farm's fields and enters the reserve: the west edge of the reserve's plot, at its middle row
export const PIECE = [wx(WILD.c[0] - WILD.r[0]) - 6, wz(WILD.c[1] + 0.5)];
const DONE = ['eco', 'roads', 'sky', 'robot'];

export function buildMap({ words, onGo }) {
  const s = newScene(330, { haze: 0.0004, sun: [-40, 70, 52], sunPower: 2.7, lightPower: 1.35, sunColour: '#ffe2c6' });
  Object.assign(s, { still: true, minAspect: 1.7, bloom: 0.4, ao: 0.6 });
  const g = s.g;
  // City Streets is drawn by its own district in the other journeys; here its squares are plain finished ground with a few blocks of town on them
  const modelled = (ix, iz) => (streetsInPlot(ix - 12, iz + 17) ? 'land' : null);
  const world = buildWorld(g, { done: DONE, modelled });
  { const cx = wx(25), cz = wz(-6);
    B(g, cx + 6, cz - 2, 6, 6, 0, 24, '#e9e1d2'); B(g, cx + 6, cz - 2, 7.5, 7.5, 24, 2, '#4f5a6e'); B(g, cx + 6, cz - 2, 4, 4, 26, 4, '#e9e1d2');      // the clock tower
    for (const [x, z, h, c] of [[-14, -14, 9, '#d26a45'], [-4, -18, 13, '#c9b28a'], [16, -12, 8, '#7fa0c8'], [-18, 6, 11, '#e0a07a'], [-6, 10, 7, '#8fb58a'], [14, 12, 10, '#d6c3a0'], [24, -2, 12, '#b48ac0'], [4, 20, 9, '#c96a5a']]) B(g, cx + x, cz + z, 8, 8, 0, h, c);
    for (let i = -3; i <= 3; i++) for (const sd of [-1, 1]) B(g, cx + i * 9, cz + sd * 26, 2.6, 2.6, 0, 2.6, '#3f9a48', { tex: 'leaf' }); }

  // ---- the glow over Wildlife Detective's plot: a soft light lying on its squares that swells and fades (no yellow: yellow is kept for clicking)
  const cells = []; for (let iz = -10; iz < 40; iz++) for (let ix = -24; ix < 20; ix++) { const q = square(ix, iz); if (q.town && q.town.id === 'wild' && q.kind === 'land') cells.push([wx(ix + 0.5), wz(iz + 0.5)]); }
  const glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#dcffd2'), transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending });
  const glow = new THREE.InstancedMesh(new THREE.BoxGeometry(6, 0.2, 6), glowMat, cells.length); { const m4 = new THREE.Matrix4(); cells.forEach(([x, z], i) => { m4.makeTranslation(x, 0.12, z); glow.setMatrixAt(i, m4); }); glow.instanceMatrix.needsUpdate = true; g.add(glow); }
  // a ring of light round the plot's edge, which rises and falls slowly
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 8, 96), new THREE.MeshBasicMaterial({ color: new THREE.Color('#f2fff0').multiplyScalar(1.6), transparent: true, opacity: 0.7, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.scale.set(WILD.r[0] * 6.1, WILD.r[1] * 6.1, 1); ring.position.set(wx(WILD.c[0]), 1.2, wz(WILD.c[1])); g.add(ring);

  // ---- the family's piece: the three of them, many times their size like a piece on a board, on a white base, and the little boat in the brook beside them
  const piece = group(g, PIECE[0], 0, PIECE[1]);
  blk(piece, 0, 0, 3.6, 3.2, 0, 0.28, '#f6f1e6', { mat: M('#f6f1e6', { raw: true }) });
  [[0, 0.5], [-0.85, -0.3], [0.85, -0.3]].forEach(([x, z], i) => fig(piece, x, 0.28, z, { ...FAMILY[i], ...(i ? {} : { pack: '#a4472e' }), turn: Math.PI / 2, arms: [['up', 'down'], ['down', 'down'], ['down', 'up']][i] }));
  piece.scale.setScalar(9);
  const boat = group(g, PIECE[0] + 24, 0, PIECE[1] + 8); B(boat, 0, 0, 14, 6, 0, 2.4, '#46596a'); B(boat, 0, 0, 12, 4.6, 2.4, 0.4, '#c9b494'); B(boat, 4, 0, 0.6, 0.6, 2.4, 9, '#7a5a3c');
  // a strip of brook from the piece east into the plot, so that the boat has water to wait on
  for (let k = 0; k < 7; k++) B(g, PIECE[0] + 12 + k * 6, PIECE[1] + 8, 6, 6, -0.4, 0.42, '#58b4e6', { shadow: false });

  // ---- the signs of the towns, as in the City Streets journey: a tick on the finished ones, and yellow for Wildlife Detective, which can be clicked
  const SIGN = { wild: [wx(WILD.c[0]) + 10, 30, wz(WILD.c[1]) - 6], robot: [wx(-32), 26, wz(9)], eco: [wx(0), 30, wz(-2)], roads: [wx(25), 34, wz(-8)], sky: [wx(3), 30, wz(-22)], power: [wx(-25), 26, wz(-10)] };
  // only the six towns of chapter 1 carry a sign: the small towns of chapter 2 would crowd the signs of Wildlife Detective and City Streets
  const signs = TOWNS.filter((t) => t.n <= 6).map((t) => { const isDone = DONE.includes(t.id), next = t.id === 'wild', at = SIGN[t.id] || [wx(t.c[0]), t.small ? 20 : 24, wz(t.c[1])];
    const p = plate(s, '', at, `town${isDone ? ' done' : ''}${next ? ' next tap' : ''}`); p.el.innerHTML = `<b>${t.n}</b>${t.name}${isDone ? `<em>${words.done}</em>` : ''}${next ? `<em>${words.next}</em>` : ''}`;
    if (next) p.el.onclick = () => onGo(); return p; });
  const you = plate(s, words.you, [PIECE[0], 9 * 2.9 + 2, PIECE[1]], 'on you');

  // ---- the cameras: the whole map, and the dive to the brook at the edge of the reserve
  const MAP = { eye: [-170, 360, 300], at: [-150, 0, 40], fov: 40 }, LOW = { eye: [PIECE[0] - 26, 16, PIECE[1] + 18], at: [PIECE[0] + 40, 0, PIECE[1] + 4], fov: 50 };
  Object.assign(s, MAP);
  const setSun = (cx, cz, half) => { const c = s.sun.shadow.camera; s.sun.target.position.set(cx, 0, cz); s.sun.position.set(cx - 40 * half / 62, 70 * half / 62, cz + 52 * half / 62); Object.assign(c, { left: -half, right: half, top: half * 0.75, bottom: -half * 0.75, far: 160 * half / 62 }); c.updateProjectionMatrix(); };
  setSun(-150, 40, 360);
  let diveK = -1;
  s.tick = (t) => { world.tick(t); const k = 0.5 + 0.5 * Math.sin(t * 2.2); glowMat.opacity = 0.16 + 0.22 * k; ring.material.opacity = 0.35 + 0.5 * k; ring.position.y = 1.2 + k * 1.5;
    if (diveK >= 0) { const e = smooth(diveK), f = smooth(clamp(diveK * 1.3)); s.eye = mix3(MAP.eye, LOW.eye, e); s.at = mix3(MAP.at, LOW.at, f); s.fov = lerp(MAP.fov, LOW.fov, e); piece.scale.setScalar(lerp(9, 1.6, e)); you.hide = diveK > 0.05; for (const q of signs) q.hide = diveK > 0.05; } };
  // (backlog plan 3.2, place 1) the light moves to the brook before the dive, eased over its first half second, never in one frame part-way through it
  const sunMix = (e) => setSun(lerp(-150, PIECE[0], e), lerp(40, PIECE[1], e), lerp(360, 80, e));
  return { s, signs, you, piece, setDive: (k) => { diveK = k; }, sunMix, MAP, LOW };
}
