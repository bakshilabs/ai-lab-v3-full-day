// moment.js: the three moments that every hour of games 19 to 24 has (../AGREEMENT.md, section 7). README.md in this folder says how to call each part.
//
//   discovery(D, id, o)   a discovery: the shared teal ring, flying dot and slip, three rising notes, and the game's own flourish and colour of the notes
//   result(o)             the evidence is shown first and the marks come after it, one by one, never both at once
//   highPoint(o)          the lamps go down over two seconds, two seconds of silence, then the game's largest effect as its high-point piece opens out
// The reveal of the postcard, badge and stamp is not here: it stays reveal() of ../../explorer/.
import { found } from '../../discovery/discovery.js';
import { BUSY, over, ease, wait } from './feel.js';
import * as S from './sound.js'; import * as M from './music.js';

// discovery(D, 'first-ring', { at, stage, flourish(p), colour(e) })
//   at        where it was found: a point [x, y, z] or a thing of the scene (give stage too), a place on the page [x, y], or an element
//   flourish  the game's own small effect. It gets { x, y } on the page and { point } in the scene, and is called once, with the ring
//   colour    the game's own colour, laid over the three notes: it gets the sound engine (sound.js)
// It gives back true the first time and false afterwards, as found() does; then nothing is shown or heard
export function discovery(D, id, o = {}) { let p = o.at || null, point = null; if (o.stage && p && (p.isObject3D || p.isVector3 || p.length === 3)) { const v = new o.stage.THREE.Vector3(); if (p.isObject3D) p.getWorldPosition(v); else if (p.isVector3) v.copy(p); else v.set(...p); point = v.toArray(); const r = o.stage.canvas.getBoundingClientRect(); p = o.stage.project(...point, r); }
  const notes = () => { S.play('discovery'); const e = S.engine(); if (e && o.colour) { try { o.colour(e); } catch (x) { /* no sound */ } } }; const yes = found(D, id, { ...o, at: p, sound: { found: notes, improve: notes } });
  if (yes && o.flourish) { const q = Array.isArray(p) ? { x: p[0], y: p[1] } : null; try { o.flourish({ ...(q || {}), point }); } catch (x) { console.warn('moment: the flourish failed', x); } } return yes; }

// await result({ evidence: [async () => {}, …], hold: 1.2, marks: [element or () => {}, …], gap: 0.45, failed: false })
//   evidence  what happened, shown in the scene or on the cards, one after the other. Nothing else moves meanwhile
//   hold      seconds to look at it before the first mark
//   marks     the ticks, dashes and crosses. An element is hidden from the start and pops in; a function shows one in the scene
export async function result({ evidence = [], hold = 1.2, marks = [], gap = 0.45, failed = false, thin = true } = {}) { const els = marks.filter((m) => m && m.style); for (const m of els) m.style.visibility = 'hidden'; if (thin) M.thin(0.7);
  for (const f of evidence) await f(); await wait(hold); let i = 0; for (const m of marks) { S.play('mark', { i: i++ }); if (m.style) { m.style.visibility = ''; if (m.animate) m.animate([{ transform: 'scale(0.2)', opacity: 0 }, { transform: 'scale(1.35)', opacity: 1, offset: 0.55 }, { transform: 'scale(1)', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.9,.3,1)' }); } else await m(); await wait(gap); }
  if (failed) S.play('failed'); if (thin) M.thin(0); }

// await highPoint({ look, scene, lamps: [lights], keep: [lights], dim: 0.3, down: 2, silence: 2, up: 3, effect: async () => {}, before() })
//   look and scene  what lookOn() gave, and the scene: the whole picture sinks to `dim`. lamps are lights that go down further, to nothing; keep them out of the list if the effect needs them
//   before          called when the lamps are down, in the silence, for getting the effect ready out of sight
//   effect          the game's own largest effect. The high-point piece opens with it, and the picture comes back up over `up` seconds. The promise waits for the effect
// Nothing can be pressed from the first lamp until the effect is over
export async function highPoint(o = {}) { const lamps = (o.lamps || []).map((l) => [l, l.intensity]), sc = o.scene && (o.scene.scene || o.scene), dim0 = o.look && sc ? o.look.settings(sc).dim : 1, dimTo = (d, sec) => (o.look && sc && o.look.on ? o.look.to(sc, { dim: d }, sec) : Promise.resolve()), down = o.down ?? 2;
  BUSY.moving++; document.body.dataset.travelling = ''; try { M.thin(1); dimTo(o.dim ?? 0.3, down); await over(down, (k) => { const e = 1 - ease(k); for (const [l, v] of lamps) l.intensity = v * e; }); M.stop(); S.play('tick', { low: true, hard: 0.5 }); if (o.before) o.before(); await wait(o.silence ?? 2);
    M.thin(0); if (o.mood !== false) M.mood(o.mood || 'high', { sec: 0.4 }); const up = o.up ?? 3; dimTo(o.after ?? dim0, up); const rise = over(up, (k) => { const e = ease(k); for (const [l, v] of lamps) l.intensity = v * e; }); await Promise.all([o.effect ? o.effect() : null, rise]); } finally { M.thin(0); if (--BUSY.moving === 0) delete document.body.dataset.travelling; } }
