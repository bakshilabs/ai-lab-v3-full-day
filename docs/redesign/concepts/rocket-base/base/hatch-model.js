// Rocket Base: the hatch warning of T-Minus 60 (game/PART-2-PLAN.md section 6; levels/5-t-minus-60/BRIEF.md, "The replay warning"). No three.js here.
// Hatch sensor 2 blinks. Sensor 1, the pad camera and Zara all show the hatch shut, so nothing is wrong, and looking closer can end in Go.
//   EVIDENCE                              what can be pinned on this run: 'hpanel' (the hatch panel), 'cam' (the pad camera), 'zara' (the capsule screen),
//                                         'tick' (the checklist, whose one line about the hatch names sensor 1 only) and the four cards of the Evidence Wall
//   SHOWS                                 the three things that show whether the hatch is shut
//   covers(decision, evidence, waited)    whether a piece of evidence covers a decision; waited: how many waits this run has had before it
//   isHatchRun(run, had)                  whether run number `run` of this visit (0 is the first) has the hatch warning; had: the record already held `count`
export const EVIDENCE = ['hpanel', 'cam', 'zara', 'tick', 'shake', 'engine', 'nav', 'drill'], SHOWS = ['hpanel', 'cam', 'zara'];
export const WAIT_MINUTES = 5, WAIT_SECONDS = 4.5;
export function covers(decision, evidence, waited) { if (decision === 'go') return SHOWS.includes(evidence); if (decision === 'wait') return evidence === 'hpanel' && !waited; return false; }
export const isHatchRun = (run, had) => (run % 2 === 1) !== !!had;
