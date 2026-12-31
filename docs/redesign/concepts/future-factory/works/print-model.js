// Future Factory: what comes out of Stacker, decided by plain code and not acted out (levels/2-print-it-layer-by-layer/BRIEF.md, "The numbers"). Node can read this file.
// Only the Hook is here, because BUILDER-RULES.md section 1.2 asks for no more before the first judgment. The Ring and the Peg are two more rows of PARTS.
//   print({ part, pose, support, plastic, thick })  gives { result: 'passed' | 'drooped' | 'snapped', collapse, prints, grams, thrown, minutes, from }
//     prints is true if the part came off the bed whole; from is the layer at which plastic was first laid over nothing (0 if it never was); snapAt is the layer it breaks at in the clip test
import { part as solid } from './lamp.js';
export const SUPPORT = { none: { step: 0, grams: 0, minutes: 0 }, light: { step: 1, grams: 4, minutes: 3 }, full: { step: 2, grams: 10, minutes: 6 } };
export const PARTS = { hook: { grams: 18, needs: { flat: 2, side: 0, end: 1 }, upright: { flat: false, side: false, end: true } } };
export const PLASTIC = { recycled: { extra: 0, snaps: true, grinds: true }, bendy: { extra: 1, snaps: false, grinds: true }, tough: { extra: 0, snaps: false, grinds: false } };
export const MINUTES = 12, SECONDS = 12, SECONDS_AGAIN = 6, THICK = 2;
export const START = { part: 'hook', pose: 'flat', support: 'none', plastic: 'recycled', thick: false };   // as the desk was left
export function print(s) { const o = { ...START, ...s }, P = PARTS[o.part], sup = SUPPORT[o.support], pl = PLASTIC[o.plastic], need = P.needs[o.pose], wants = need === 0 && !pl.extra ? 0 : Math.min(2, need + pl.extra), short = Math.max(0, wants - sup.step), grams = P.grams + (o.thick ? THICK : 0), minutes = MINUTES + sup.minutes;
  if (short) return { ...o, result: 'drooped', collapse: short > 1, prints: false, grams, thrown: grams + sup.grams, minutes, from: solid(o.part, o.pose).firstOver || 1, grinds: pl.grinds };
  if (P.upright[o.pose] && !o.thick && pl.snaps) return { ...o, result: 'snapped', collapse: false, prints: true, grams, thrown: grams + sup.grams, minutes, from: 0, snapAt: 26, grinds: pl.grinds };
  return { ...o, result: 'passed', collapse: false, prints: true, grams, thrown: sup.grams, minutes, from: 0, grinds: pl.grinds }; }
export function* cases(part = 'hook') { for (const pose of ['flat', 'side', 'end']) for (const support of Object.keys(SUPPORT)) for (const plastic of Object.keys(PLASTIC)) for (const thick of [false, true]) yield { part, pose, support, plastic, thick }; }
