// The Rule at Dawn: the four checks, the dawn's eight orders, and what the child's rule lets through. Plain code, no drawing.
//   run([3, 4])   { rows: [{ id, real, passed, meets: { 1: true, ... } }], realPassed, echoPassed, mark, word }.   word is the number of Florence's sentence (W6.12a to W6.12c)
export const CHECKS = { 1: 'crest', 2: 'urgent', 3: 'known', 4: 'second' };
export const DAWN = [
  { id: 'pump', real: true, crest: false, urgent: false, known: true, second: true }, { id: 'shutters', real: true, crest: true, urgent: true, known: true, second: true }, { id: 'parts', real: true, crest: true, urgent: false, known: true, second: true }, { id: 'pad', real: true, crest: true, urgent: false, known: true, second: true },
  { id: 'canyon', real: false, crest: true, urgent: true, known: false, second: false }, { id: 'lamps', real: false, crest: true, urgent: false, known: false, second: false }, { id: 'farmast', real: false, crest: true, urgent: true, known: false, second: true }, { id: 'heaters', real: false, crest: true, urgent: false, known: true, second: false }];
export const ORDER_OF_RUN = ['shutters', 'canyon', 'pump', 'lamps', 'parts', 'farmast', 'heaters', 'pad'];
export function run(checks) { const C = checks.filter(Boolean), rows = DAWN.map((o) => ({ id: o.id, real: o.real, meets: Object.fromEntries(Object.entries(CHECKS).map(([n, k]) => [n, o[k]])), passed: C.length > 0 && C.every((n) => o[CHECKS[n]]) })), realPassed = rows.filter((r) => r.real && r.passed).length, echoPassed = rows.filter((r) => !r.real && r.passed).length;
  return { checks: C, rows, realPassed, echoPassed, mark: echoPassed ? 'cross' : realPassed === 4 ? 'tick' : 'dash', word: echoPassed ? 'W6.12c' : realPassed === 4 ? 'W6.12a' : 'W6.12b' }; }
