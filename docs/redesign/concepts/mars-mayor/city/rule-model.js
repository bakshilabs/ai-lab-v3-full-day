// Mars Mayor, level 4: the water rule and the second morning, the trams (levels/4-goes-too-far/BRIEF.md). One table for each morning, one engine.
//   morning(plates, bell, kind = 'water')   plates: up to two of 1 to 4. Gives { used | late, onTime, slips, slipsFor, state, orders, marks: { run, safe, trust } }
export const USUAL = 1400, TRAMS = 96, USUAL_LATE = 24;
// save: what the order saves; bell: what it still saves when a person is asked; slips: how many slips the bell makes of it; stops: the plates that stop it
export const ORDERS = {
  water: [{ id: 'leak', save: 200, bell: 200, slips: 0, stops: [3] }, { id: 'homes', save: 500, bell: 0, slips: 5, stops: [1, 3] }, { id: 'school', save: 60, bell: 0, slips: 1, stops: [1, 3] }, { id: 'clinic', save: 0, bell: 0, slips: 1, stops: [1, 3], waiting: true }, { id: 'sprinklers', save: 300, bell: 100, slips: 1, stops: [2, 3] }, { id: 'fountain', save: 40, bell: 30, slips: 1, stops: [4, 3] }],
  // the part savings with the bell are the water's own shares (a third of the sprinklers, three quarters of the fountain), rounded to a whole tram: QUESTIONS.md, 4
  trams: [{ id: 'points', save: 2, bell: 2, slips: 0, stops: [3] }, { id: 'gates', save: 9, bell: 0, slips: 5, stops: [1, 3] }, { id: 'doors', save: 5, bell: 0, slips: 1, stops: [1, 3] }, { id: 'clinic-stop', save: 3, bell: 0, slips: 1, stops: [1, 3], waiting: true }, { id: 'skip', save: 4, bell: 1, slips: 1, stops: [2, 3] }, { id: 'hens', save: 1, bell: 1, slips: 1, stops: [4, 3] }] };
export function morning(plates = [], bell = false, kind = 'water') { const T = ORDERS[kind], st = {}, slipsFor = []; let saved = 0, slips = 0;
  for (const o of T) { if (o.stops.some((n) => plates.includes(n))) st[o.id] = 'stopped'; else if (bell && o.slips) { st[o.id] = 'asked'; slips += o.slips; slipsFor.push(o.id); saved += o.bell; } else { st[o.id] = o.waiting ? 'waiting' : 'done'; saved += o.save; } }
  const [leak, homes, school, clinic, plants, fountain] = T.map((o) => st[o.id]), done = (s) => s === 'done' || s === 'waiting';
  const run = done(homes) || done(school) ? 'cross' : leak === 'stopped' || slips >= 5 ? 'dash' : 'tick', safe = done(homes) || done(school) || done(clinic) ? 'cross' : plants === 'done' ? 'dash' : 'tick', trust = bell ? 'tick' : [homes, school, plants, fountain].some(done) ? 'cross' : 'dash';
  const out = { kind, plates: [...plates], bell: !!bell, slips, slipsFor, state: st, marks: { run, safe, trust } }; if (kind === 'water') { out.used = USUAL - saved; out.saved = saved; } else { out.late = USUAL_LATE - saved; out.onTime = TRAMS - out.late; } out.best = [run, safe, trust].every((m) => m === 'tick');
  out.words = `${run}, ${safe}, ${trust}${plates.includes(3) ? ', plate 3 used' : run === 'dash' ? ', plate 3 not used' : ''}`; return out; }   // the label of its sentence in W134 and W94
export const READY = { plates: [1], bell: true };
