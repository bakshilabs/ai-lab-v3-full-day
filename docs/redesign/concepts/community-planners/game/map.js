// Community Planners: the game's own map, the neighbourhood seen from the deck, made from the record (DIRECTION.md, sections 5 and 7).
//   mapScene(rec, done, { dream, dusk })   the scene for a list of finished steps: { s, V, site, deck, things, stage, dream, tick }.  rec holds every field that the finished steps need
//   openSigns(done), nextSign(done)        which of the six signs are drawn (1 to 6), and the one that is the next press (0 for none)
//   putSigns(m, open)                      draws the posts of the open signs, and gives the pixel of the middle of each
import { CAMERAS, pic } from '../yard/cam.js';
import { lightScene, clouds } from '../yard/light.js';
import { buildSite, buildDeck, asThings, signPost } from '../yard/site.js';
import { greyYard, MAPSKY } from '../levels/0-opening/frame.js';
import { dreamSite, makeDream } from '../levels/6-my-dream-neighbourhood/draw.js';
export const SIGN = [null, 'table', 'poles', 'calendar', 'door', 'square', 'paint'], CORE = [1, 2, 3, 4, 5];
export const nextSign = (done) => CORE.find((i) => !done.includes(i)) || (done.includes(6) || done.includes(7) ? 0 : 6);
export const openSigns = (done) => { const n = nextSign(done), all = CORE.every((i) => done.includes(i)); return [1, 2, 3, 4, 5, 6].filter((i) => done.includes(i) || i === n || (i === 6 && all)); };
// how far the neighbourhood has come: the levels finished one after another from the first
export const stageOf = (done) => { let n = 0; while (n < 5 && done.includes(n + 1)) n++; return n; };
const LOOK = ['winterMorning', 'winterMorning', 'springDay', 'spring', 'spring', 'saturday'], GREY = { hex: '#e9eaec', op: 0.7 };
export function mapScene(rec, done, { dream = null, dusk = false } = {}) { const stage = stageOf(done), look = dusk ? 'dusk' : dream ? 'golden' : done.includes(7) ? 'evening' : LOOK[stage], V = pic(CAMERAS.map), s = V.use(lightScene(look, { half: 46, focus: [0, 0, 0] }));
  if (stage === 0) { const Y = greyYard(s, V), m = { s, V, site: Y.site, deck: Y.deck, things: Y.things, stage, dream: false }; s.tick = Y.tick; return m; }
  const night = !!s.look.night, site = dream ? dreamSite(s, dream.from, { night, folk: 5 }) : buildSite(s, { stage, rec, ...(night ? { time: '20:45' } : {}) }), deck = buildDeck(s, V, { night }), own = dream ? makeDream(s, site, { night, V, deck }) : null, sky = clouds(s, MAPSKY, stage < 2 ? GREY : night ? { hex: '#8f8fc0', op: 0.6 } : {}); own?.sync(dream.things, { quiet: true });
  s.tick = (t, dt) => { site.tick(t, dt); sky.tick(t); deck.greta?.tick(t, dt); own?.tick(t, dt); };
  return { s, V, site, deck, things: [...site.things, ...sky.things, ...asThings([deck.greta].filter(Boolean))], stage, dream: !!dream }; }
// two boards that would touch stand 72 pixels apart: the board further to the left moves to the left, post and all (the Square and the poles stand almost in line behind the roofs)
export function putSigns(m, open) { const P = Object.fromEntries(open.map((i) => { const q = signPost(SIGN[i], { site: m.site, V: m.V, parent: m.s.g }); return [i, { mid: q.mid, radius: q.radius, over: q.over || null, obj: q.g }]; })), l = Object.values(P).sort((a, c) => c.mid[0] - a.mid[0]);
  for (let i = 1; i < l.length; i++) { const a = l[i - 1], c = l[i]; if (Math.hypot(a.mid[0] - c.mid[0], a.mid[1] - c.mid[1]) >= 72 || !c.obj) continue; const x = a.mid[0] - Math.sqrt(72 * 72 - (a.mid[1] - c.mid[1]) ** 2), p = c.obj.position, at = m.V.px([p.x, 0, p.z]), by = m.V.px([p.x + 1, 0, p.z]); p.x += (x - c.mid[0]) / (by[0] - at[0]); c.mid = [x, c.mid[1]]; }
  return P; }
