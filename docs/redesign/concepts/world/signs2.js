// The signs of the world map in chapter 2, so that the six openings of games 7 to 12 make them the same way and none writes its own.
// It uses the kit's plate() (../level-kit/stage.js), which the page passes in, and world.css for the look.
//
//   const { signs, dest } = chapterSigns({ s, plate, state, at });
//     s       the kit scene the world is built in;  plate  the kit's plate();  state  worldState('<chapter 2 id>');  at  SIGN_AT2 (default) or the page's own
//   signs[id] for all the towns of chapters 1 and 2, ready for arrive({ signs: (id) => signs[id] }); dest is signs[state.here]
//
// What each sign is (all of them only tell, except the destination's):
//   a town of chapter 1        a small round tick; the town's name shows under the pointer, as white words with a thin dark edge
//   a finished town of ch. 2   the same round tick (it pops in its turn); its name too shows only under the pointer, to keep the map uncluttered
//   this game's town           the openings' sign: the number, the name and the word for next, yellow. arrive()'s done() adds the class 'tap', and the
//                              kit then gives it the turning outline; it is then the one pressable thing on the map
//   a later town of ch. 2      a small grey round with the town's number, not yellow and not raised; the name shows under the pointer
// The words are the town names of world.js and WORDS.next; nothing else is written.
import { town, wx, wz } from '../city-streets/journey/world.js';
import { CHAPTER1, ALL } from './state.js';
import { WORDS as W } from './words.js';

// where each town's sign stands: chapter 1's are those of the world map screen and the openings. Chapter 2's stand low, a little south of each
// landmark's middle, so that the yellow sign of a town near the map's north edge stays inside the picture; Rocket Base's stands east of the rocket,
// over the water, so that it covers neither the rocket nor Impossible Inventions
export const SIGN_AT = { eco: [wx(0), 30, wz(-1)], plan: [wx(19.5), 26, wz(7.5)], roads: [wx(25), 32, wz(-6)], sky: [wx(3), 32, wz(-21)], robot: [wx(-32), 28, wz(13)], wild: [wx(-2), 26, wz(17)], power: [wx(-25), 30, wz(-9)],
  fest: [wx(14), 8, wz(-12)], inv: [wx(19.5), 8, wz(-25.5)], surp: [wx(-12.5), 8, wz(14)], port: [wx(27), 10, wz(14)], resc: [wx(8.5), 8, wz(12.5)], rock: [wx(43), 8, wz(-29)] };

// the map's camera for chapter 2: the camera of chapter 1 (eye [-176, 392, 314], at [-166, 0, 18], fov 40) looks a little further north and from a little
// higher, so that Impossible Inventions and Rocket Base on the north edge, with their signs, stay inside the picture. Openings of chapter 2 and the world
// map screen in chapter 2 use it for the height of the map
export const MAP2 = { eye: [-160, 520, 228], at: [-158, 0, -8], fov: 40 };

// in chapter 2 the round ticks of chapter 1 stand low, just over each town, so that the larger signs of chapter 2 do not cover them
export const TICK_Y = 10;
const low = (at, id) => (CHAPTER1.includes(id) ? [at[id][0], TICK_Y, at[id][2]] : at[id]);
export const SIGN_AT2 = Object.fromEntries(ALL.map((id) => [id, low(SIGN_AT, id)]));

// one round sign that only tells. kind: 'tick' (finished) or 'later' (not open yet); always: the name shows at all times
export function roundSign(s, plate, id, kind, always = false, at = SIGN_AT) { const t = town(id), p = plate(s, '', at[id], `wround ${kind}${always ? ' named' : ''}`);
  p.el.innerHTML = `<i class="wr-mark" aria-hidden="true">${kind === 'tick' ? '✓' : t.n}</i><span class="wr-name">${t.name}</span>`;
  p.el.dataset.told = 'picture'; p.el.setAttribute('aria-label', t.name); return p; }

export function chapterSigns({ s, plate, state, at = SIGN_AT2 }) {
  const signs = {};
  for (const id of ALL) { const t = town(id);
    if (id === state.here) { const p = plate(s, '', at[id], 'town nexttown wnext'); p.el.innerHTML = `<b>${t.n}</b>${t.name}<em>${W.next}</em>`; signs[id] = p; }
    else if (CHAPTER1.includes(id)) signs[id] = roundSign(s, plate, id, 'tick', false, at);
    else if (state.done.includes(id)) signs[id] = roundSign(s, plate, id, 'tick', false, at);
    else signs[id] = roundSign(s, plate, id, 'later', false, at); }
  return { signs, dest: signs[state.here] || null }; }
