// ending.js: the ending of a Mars game (docs/redesign/PART-2-SHARED-PLAN.md, section 3.4), for a level 8 that stands on a page of its own.
//   await ending({ id, D, keep, steps: { debrief, questions, reveal, farewell } })
//     The creative play is a page of its own in these games (level 7) and is played before this page opens, so closing.js is asked for the other four parts. A child who left during the
//     creative play therefore comes back at the debrief, as the plan asks, and one who left later comes back at the part that was reached.
//     The parts are only played in their order, and nothing is written, when `keep` is false (a picture, or a sample), when the mission is not complete (the page was opened by itself),
//     and when the ending has already been seen whole and the child opens the closing again from the game's map.
// The sheet for D and id is in ../../explorer/closing.js.
import { closing, PARTS } from '../../explorer/closing.js';
import { mission } from '../../explorer/record.js';
export async function ending({ id, D, keep = true, steps }) {
  const m = mission(id); if (keep && m.isComplete() && m.stage() !== 'over') return closing({ id, D, steps });
  for (const part of PARTS) if (steps[part]) { document.body.dataset.ending = part; await steps[part](); } delete document.body.dataset.ending; }
