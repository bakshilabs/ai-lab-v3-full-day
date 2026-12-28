// look.js: puts the child's own colours and plans on the six built places of the town (PART-2-PLAN.md, sections 2.2 and 7.4) from outside, so that ../town.js stays as it is.
//   dresser(s, lit)   s is a town from makeTown(); gives { dress(i, look), home(i) }. dress() may be called again whenever a look changes. A look with nothing in it leaves today's place
//   LOOKS             the three ready-made sets of ?looks=;  PAINT, KEY, nextPaint(i, look)   the six colours of the creative play and what they colour in each place
// The parts of a place are found by their order in BUILD of ../town.js. parts() stops with an error when that order is not what it was written for
import { B, blk, group, M } from '../../level-kit/blocks.js';
import { cottage, lettuce, GL } from '../../kit-v2.js';
import { THREE, hot } from '../../level-kit/stage.js';
import { SPOTS } from '../town.js';

export const LOOKS = { a: [{}, {}, {}, {}, {}, {}],
  b: [{ flag: '#3f78b5' }, { pave: '#b9c8dc' }, { pick: 2, roof: '#3f78b5', door: '#2e9b5a' }, { pick: 0 }, { pick: 0, stripe: '#8a5fc2' }, { flag: '#2aa8ff' }],
  c: [{ flag: '#ffd257' }, { pave: '#e9b58c' }, { pick: 1, roof: '#e0a23a', door: '#3f78b5' }, { pick: 1 }, { pick: 1, stripe: '#3f78b5' }, { flag: '#ff8a1f' }] };
export const PAINT = ['#d2553a', '#3f78b5', '#2e9b5a', '#f08a3c', '#8a5fc2', '#ff6fb5'], KEY = ['roof', 'bikes', 'roof', 'awning', 'stripe', 'roof'];
const TODAY = [null, null, '#2e9b5a', null, null, '#d2553a'];                       // what a place wears before its colour is first changed, where that is one of the six colours
export const nextPaint = (i, look = {}) => PAINT[(PAINT.indexOf(look[KEY[i]] || TODAY[i]) + 1) % PAINT.length];

const BRICKS = ['#c9775a', '#bb6b4f'], SAND = '#f1dfae';
const must = (v, what) => { if (!v) throw new Error(`look.js: ${what} is not where ../town.js had it`); return v; };
export function dresser(s, lit = false) {
  const spots = SPOTS.map(([x, y, z], i) => must(s.g.children.find((c) => c.isGroup && c.position.x === x && c.position.y === y && c.position.z === z && c.children.length > 2), `place ${i + 1}`));
  const homes = [], kids = [], extra = SPOTS.map(() => []);                          // a place that is not built yet has no home here; take() below finds it when it is raised
  const sand = []; s.g.traverse((m) => { if (m.isMesh && m.material === M(SAND)) sand.push(m); });
  const isG = (i, ...ns) => ns.forEach((n) => must(kids[i][n] && kids[i][n].isGroup, `part ${n} of place ${i + 1}`));
  const PARTS = [[2, 3], [19, 20], [1], [1, 2, 3, 4], [4, 5, 6, 7], [1]]; must(sand.length >= 9, 'the path');
  const take = (i) => { const h = s.homeOf(i); if (homes[i] === h) return !!h; homes[i] = h; kids[i] = h ? [...h.children] : []; extra[i] = []; for (const k of Object.keys(cot)) if (k.startsWith(`${i}.`)) delete cot[k]; if (h) isG(i, ...PARTS[i]); return !!h; };
  const cot = {};                                                                    // the homes that have been built again with a colour of their own
  const swap = (i, k, make) => { const was = cot[`${i}.${k}`] || kids[i][k]; homes[i].remove(was); cot[`${i}.${k}`] = make(homes[i]); };
  const add = (i, fn) => { const g = group(homes[i]); fn(g); extra[i].push(g); return g; };
  const show = (i, list, on) => list.forEach((n) => { if (kids[i][n]) kids[i][n].visible = on; });
  const paint = (m, c) => { m.material = new THREE.MeshLambertMaterial({ color: c }); };
  const DRESS = [
    (l) => { if (l.flag) kids[0][6].material = GL(l.flag); if (l.roof) for (const [k, x] of [[2, -2.5], [3, 2.5]]) swap(0, k, (g) => cottage(g, x, 0.5, 1.3, { s: 2.2, roof: l.roof, awake: lit, glow: lit, garden: false })); else for (const k of [2, 3]) if (cot[`0.${k}`]) swap(0, k, (g) => { g.add(kids[0][k]); return kids[0][k]; }); },
    (l) => { const p = M(l.pave || SAND); for (const m of sand) m.material = p; kids[1][0].material = l.pave ? p : M('#e7d9bd'); kids[1][1].material = l.pave ? p : M('#f6ecd6'); [19, 20].forEach((k, n) => { for (const m of [4, 5, 7]) kids[1][k].children[m].material = M(l.bikes || ['#e0503a', '#3f78b5'][n], { raw: true }); }); },
    (l) => { const brick = l.pick === 2; if (brick || l.roof || l.door || cot['2.1']) swap(2, 1, (g) => cottage(g, -0.6, 0.12, -0.9, { s: 3.8, d: 3, tall: 3.5, roof: l.roof || '#2e9b5a', wall: brick ? BRICKS[0] : '#e3bd86', timber: !brick, solar: true, awake: lit, glow: lit, steps: 4, door: l.door || '#b5553a' }));
      show(2, [3, 4, 5], !brick); if (brick) add(2, (g) => { for (let k = 0; k < 6; k++) B(g, 2.3 + (k % 3) * 0.46 + (k > 2 ? 0.2 : 0) - (k === 5 ? 1.15 : 0), 1.7, 0.42, 0.3, 0.12 + (k > 2 ? 0.24 : 0), 0.24, BRICKS[k % 2]); }); },
    (l) => { show(3, [2], l.pick === undefined || l.pick === null || l.pick === 2); show(3, [3, 4], l.pick === undefined || l.pick === null || l.pick === 0);
      for (let k = 0; k < 6; k += 2) kids[3][1].children[4 + k].material = M(l.awning || '#e0503a', { raw: true });
      if (l.pick === 0) add(3, (g) => { for (const x of [0.7, 2.1]) { const bed = group(g, x, 0.12, -1.1); B(bed, 0, 0, 1.2, 1.2, 0, 0.3, '#b9844f'); B(bed, 0, 0, 1, 1, 0.3, 0.06, '#6b4a2b'); for (let k = 0; k < 4; k++) lettuce(bed, -0.24 + (k % 2) * 0.48, 0.36, -0.24 + Math.floor(k / 2) * 0.48, 0.7); } });
      if (l.pick === 1) add(3, (g) => { const t = group(g, 1.6, 0.12, -1.1); B(t, -0.35, 0, 1.8, 1.1, 0.42, 1.2, '#f6ecd6'); B(t, 0.95, 0, 0.7, 1.1, 0.3, 1.0, '#aeb6c0'); blk(t, 1.31, 0, 0.03, 0.86, 0.78, 0.4, '#9fd0f5', { shadow: false, mat: GL(lit ? hot('#ffd98a', 1.6) : '#9fd0f5') }); B(t, 0, 0, 2.6, 1.0, 0.26, 0.16, '#7c8696'); for (const x of [-0.8, 0.85]) for (const z of [-0.5, 0.5]) blk(t, x, z, 0.46, 0.16, 0, 0.46, '#1f2a44');
        for (let k = 0; k < 3; k++) { const c = group(g, 2.6 - (k === 2 ? 0.35 : k * 0.7), 0.12 + (k === 2 ? 0.5 : 0), 0.5); B(c, 0, 0, 0.6, 0.6, 0, 0.44, '#b9844f'); B(c, 0, 0, 0.48, 0.48, 0.44, 0.06, ['#4fb548', '#e8402f', '#4fb548'][k]); } }); },
    (l) => { const p = l.pick, wind = p !== 0, old = p === undefined || p === null || p === 2; show(4, [2, 3, 4], wind); show(4, [5, 6, 7], old); show(4, [8, 9], old); if (lit) show(4, [10], old);
      if (l.stripe) paint(kids[4][4].children[0], l.stripe);
      if (p === 0) add(4, (g) => { for (let k = 0; k < 5; k++) { const q = group(g, -2.3 + k * 1.15, 1.5, 0.1); blk(q, 0, 0, 0.16, 0.16, 0, 0.7, l.stripe || '#4a556e'); const top = group(q, 0, 0.7, 0); top.rotation.x = 0.6; blk(top, 0, 0, 1, 1.5, 0, 0.1, '#274c9a'); blk(top, 0, 0, 0.86, 1.3, 0.1, 0.02, '#3f78d0', { shadow: false, mat: GL('#4a86e0') }); } });
      if (p === 1) add(4, (g) => { const t = group(g, 1, 1.5, -0.9), k = 0.7; t.scale.setScalar(k); blk(t, 0, 0, 0.5, 0.5, 0, 6.6, '#fbfbf7'); B(t, 0, 0.15, 0.7, 1.1, 6.6, 0.7, '#fbfbf7'); const hub = group(t, 0, 6.95, 0.8); blk(hub, 0, 0, 0.5, 0.3, -0.25, 0.5, l.stripe || '#e0503a'); for (let a = 0; a < 3; a++) { const arm = group(hub, 0, 0, 0.1); arm.rotation.z = a * Math.PI * 2 / 3 + 0.5; blk(arm, 0, 0, 0.42, 0.1, 0.2, 3.5, '#fbfbf7'); } s.spin.push(hub); }); },
    (l) => { if (l.roof || cot['5.1']) swap(5, 1, (g) => cottage(g, 0.6, 0.12, -1.1, { s: 5.2, d: 2.8, tall: 2.5, roof: l.roof || '#d2553a', wall: '#fbf1d8', chimney: false, garden: false, awake: lit, glow: lit, door: '#3f78b5' })); for (const k of [8, 9, 10]) kids[5][k].material = M(l.roof || (k === 9 ? '#c24a32' : '#d2553a'));
      if (l.flag) { kids[5][12].material = GL(l.flag); const folk = kids[5].filter((c) => c.isGroup).slice(-5, -1); for (const f of folk) { const bag = f.children.find((m) => m.isMesh && Math.abs(m.position.z + 0.3) < 0.001); if (bag) paint(bag, l.flag); } } },
  ];
  for (const i of SPOTS.keys()) take(i);
  return { home: (i) => homes[i], spots, dress(i, look) { if (!take(i)) return; for (const g of extra[i].splice(0)) { homes[i].remove(g); s.spin = s.spin.filter((h) => { for (let p = h; p; p = p.parent) if (p === homes[i]) return true; return false; }); } DRESS[i](look || {}); } };
}
