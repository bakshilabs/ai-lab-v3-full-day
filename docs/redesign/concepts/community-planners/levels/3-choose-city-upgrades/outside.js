// Level 3, the hand-over on the map: the three upgrades of the year rise one after another, in the order in which they were built, and Greta speaks. Everything drawn is the yard's; this file only moves it.
import { bake } from '../../yard/mats.js';
import { setScene, SPEED } from '../../../level-kit/stage.js';
import { lightScene, clouds } from '../../yard/light.js';
import { CAMERAS, pic } from '../../yard/cam.js';
import { buildSite, buildDeck, asThings } from '../../yard/site.js';
import { makeAlive } from '../../yard/alive.js';
import { sfx } from '../../yard/sounds.js';
import { W98, W99 } from './words.js';
const S01 = (v) => Math.max(0, Math.min(1, v)), ease = (v) => v * v * (3 - 2 * v);
export async function handover({ rec, setStep, say, bubble, held }) {
  const V = pic(CAMERAS.map), s = V.use(lightScene('winter', { half: 46, focus: [0, 0, 0] })), order = rec.year.order, S = buildSite(s, { stage: 3, rec, year: 3, bake: false }), up = {};
  for (const id of order) up[id] = [];
  const pieces = S.things.filter((t) => t.kind === 'piece'), names = pieces.map((t) => t.obj.userData.kind); for (const [id, k] of [['shed', 'smallshed'], ['compost', 'baysthree'], ['bus', 'busstop'], ['bike', 'bikes3']]) { const i = names.indexOf(k); if (up[id] && i >= 0) up[id].push(pieces[i].obj); } if (up.wind) up.wind.push(S.things.find((t) => t.kind === 'wind').obj); if (up.bus) up.bus.push(S.things.find((t) => t.kind === 'ebus').obj);
  if (up.sun) { const seen = new Set(); for (const B of [...Object.values(S.buildings), ...S.blocks.filter(Boolean)]) B.traverse((m) => { if (m.isMesh && m.material?.color?.getHexString?.() === '24407e' && !seen.has(m.parent)) { seen.add(m.parent); up.sun.push(m.parent); } }); }
  for (const l of Object.values(up)) for (const q of l) { bake(q); q.userData.live = true; q.userData.s0 = q.scale.clone(); q.userData.y0 = q.position.y; } bake(S.g); const D = buildDeck(s, V), sky = clouds(s, [[-22, 17.5, -110, 0.6], [22, 20, -112, 0.75], [60, 17, -110, 0.5]]);
  const t0 = performance.now(), rung = {}; let done; const stood = new Promise((r) => { done = r; });
  s.tick = (t, dt) => { S.tick(t, dt); sky.tick(t); D.greta?.tick(t, dt); const u = (performance.now() - t0) / 1000 * SPEED; order.forEach((id, i) => { const k = S01((u - 0.8 - i * 1.3) / 0.9), e = ease(k); if (k > 0 && !rung[id]) { rung[id] = 1; sfx('hammer'); } for (const q of up[id]) { q.visible = e > 0.01; q.scale.set(q.userData.s0.x * Math.max(0.05, e), q.userData.s0.y * Math.max(0.02, e), q.userData.s0.z * Math.max(0.05, e)); } }); if (u > 0.8 + order.length * 1.3 + 0.4) done(); };
  setScene(s); const toys = makeAlive(s, [...S.things, ...asThings([D.greta].filter(Boolean))], {}); setStep('handover'); say([W98]); await stood; D.greta?.wave(1.5); sfx('hello'); bubble(W99); setStep('handover-greta'); await held(); toys.stop(); }
