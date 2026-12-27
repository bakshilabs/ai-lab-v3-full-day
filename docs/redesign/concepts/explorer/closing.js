// closing.js: the order of every mission's ending, and how far it has got (docs/redesign/PART-2-SHARED-PLAN.md, section 3.4).
//   closing({ id, D, steps: { creative, debrief, questions, reveal, farewell } })
//     Each step is a function of the game's own that returns (a promise is best) when its part is over. The game calls mission(id).complete(D) itself, before this.
//     Before each part its name is written into the attempt's `stage`. Called again later, it starts at the part that was reached; a child who left during the creative play comes back at the debrief.
//     It gives back a promise that is kept after the farewell
//   endingWaits(id)   true when this attempt has reached the end of its final challenge and the child has not yet seen the reveal: the game then calls closing() and not finishedChoices().
//     It goes by the stage and not by "the reveal has been seen", because a replay keeps what was seen the first time
// While a part before the farewell is on, <body> carries data-ending, and the discovery glass is out of sight.
import { mission } from './record.js';

export const PARTS = ['creative', 'debrief', 'questions', 'reveal', 'farewell'];
export function endingWaits(id) { const m = mission(id), s = m.stage(), { seen } = m.rewards() || {};
  return m.isComplete() && (s ? PARTS.slice(0, 4).includes(s) : seen === undefined ? !m.shown() : seen !== m.attempt()); }   // no stage yet: the child left between complete() and closing()

export async function closing({ id, D, steps = {} }) { const m = mission(id), s = m.stage(); if (!m.isComplete()) throw new Error(`closing.js: call mission('${id}').complete(D) at the end of the final challenge, before closing()`);
  void D; const body = typeof document === 'undefined' ? null : document.body;
  for (const part of PARTS.slice(s === null ? 0 : s === 'creative' ? 1 : s === 'over' ? PARTS.length : PARTS.indexOf(s))) { m.setStage(part); if (body) body.dataset.ending = part;
    const r = steps[part] ? await steps[part]() : null; if (r && r.done instanceof Promise) await r.done; }      // a step may hand back what reveal() gave
  m.setStage('over'); if (body) delete body.dataset.ending; }
