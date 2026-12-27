// Spacewalk Fix without pictures (levels/2-spacewalk-fix/BRIEF.md, "The numbers").
export const BOLT_SECONDS = 2, CORNERS_SECONDS = 6, STUB_MM = 6;
export const TOOLS = ['spanner', 'bar', 'pliers'], HELP = ['lamp', 'hold', 'measure', 'none'], FASTENINGS = ['tape', 'strap', 'clamp'];
// Bobbin turns the bolts its diagram shows; panel 4 has eight, and the diagram's place 8 has no head
export const DIAGRAM = [1, 2, 3, 4, 5, 6, 7, 8], HEADLESS = 8;
export function bobbinBolts() { const done = []; for (const b of DIAGRAM) { if (b === HEADLESS) return { done, seconds: done.length * BOLT_SECONDS, stoppedAt: b, stop: true }; done.push({ bolt: b, turn: 0 }); } return { done, stop: false }; }
// one try at the stub. tries = how many tries with the pliers there have been before this one
export function stub({ tool, help = 'none', tries = 0 }) { const out = { tool, help, measured: help === 'measure' ? STUB_MM : null };
  if (tool === 'spanner') return { ...out, works: false, why: 'slips' }; if (tool === 'bar') return { ...out, works: false, why: 'nothing to lever' };
  return help === 'lamp' || tries >= 1 ? { ...out, works: true } : { ...out, works: false, why: 'cannot see' }; }
// who holds the torn panel and who works the bar
export function panel(hold, bar) { if (hold === 'bobbin' && bar === 'zara') return { free: true, pushes: 2 }; if (hold === 'zara' && bar === 'bobbin') return { free: false, stop: 'bobbin', why: 'no diagram' };
  if (hold === 'zara' && bar === 'zara') return { free: false, warning: 'glove', marked: true, cut: false }; return { free: false, stop: 'bobbin', why: 'no diagram' }; }
export const corners = () => ({ bolted: 3, seconds: CORNERS_SECONDS, bent: 1 });
// the fourth corner, shaken firmly once
export function corner(fastening, { held = false, measure = false } = {}) { const r = fastening === 'tape' ? { holds: false, gap: null } : fastening === 'strap' ? { holds: true, gap: held ? 2 : 4, rattles: true } : { holds: true, gap: 0, rattles: false };
  return { fastening, held, ...r, shown: measure ? r.gap : null }; }
