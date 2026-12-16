// Rocket Base: the fail-safe board of Abort Drill (levels/4-abort-drill/BRIEF.md). No three.js here.
// A drill has one of three outcomes: 'goesOn' (safe, and the flight goes on), 'lost' (safe, but the flight is lost) or 'none' (no safe plan; the drill is stopped).
//   drill(trouble, when, response)   trouble: 'hatch' | 'compass' | 'pressure'; when: 'pad' | 'air'; response: 'carryOn' | 'hold' | 'pilot' | 'escape'
//   board(plugs)                     plugs: { 'hatch.pad': response, ... } for the six sockets; gives { results, safe, goesOn }
//   REASONS                          which reason the drill clock shows when a drill is stopped (the words are the brief's)
export const TROUBLES = ['hatch', 'compass', 'pressure'], WHENS = ['pad', 'air'], RESPONSES = ['carryOn', 'hold', 'pilot', 'escape'];
export const SOCKETS = TROUBLES.flatMap((t) => WHENS.map((w) => `${t}.${w}`));
export function drill(trouble, when, response) {
  if (response === 'escape') return 'lost';
  if (response === 'carryOn') return 'none';
  if (when === 'pad') return response === 'hold' ? 'goesOn' : 'none';
  if (response === 'hold') return 'none';                        // a rocket in the air cannot be held
  return trouble === 'pressure' ? 'none' : 'goesOn';              // the pilot cannot fly without engines
}
export function reason(trouble, when, response) { if (drill(trouble, when, response) !== 'none') return null;
  if (response === 'carryOn') return 'no-plan'; if (response === 'hold') return 'cannot-hold'; if (when === 'pad') return 'nothing-to-steer'; return 'no-engines'; }
export function board(plugs = {}) { const results = {}; for (const s of SOCKETS) { const [t, w] = s.split('.'); results[s] = drill(t, w, plugs[s] || 'carryOn'); }
  const v = Object.values(results); return { results, safe: v.filter((r) => r !== 'none').length, goesOn: v.filter((r) => r === 'goesOn').length }; }
export const BEST = { 'hatch.pad': 'hold', 'compass.pad': 'hold', 'pressure.pad': 'hold', 'hatch.air': 'pilot', 'compass.air': 'pilot', 'pressure.air': 'escape' };
