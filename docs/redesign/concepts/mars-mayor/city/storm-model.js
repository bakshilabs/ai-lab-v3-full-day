// Mars Mayor, level 2: the dust storm, the water shortage and the power failure, one engine with three tables (levels/2-city-crisis/BRIEF.md). It gives every line of ../model-runs/RESULT.txt.
//   run('dust', [day1, day2, day3])   each day is a list of place numbers. Gives { days: [{ figures: { run, share, safe, trust }, marks, reasons, hoods, tank, changed }], bad, lowest }
//   A day is worked out from that day's places and from what has already happened, so stepping in on a later day never changes the days before it.
//   READY[kind].abacus | noor | dalia | best     count(kind, places)  the homes that Abacus counts
export const MEASURES = ['run', 'share', 'safe', 'trust'];   // W20 to W23
export const markOf = (v) => (v >= 8 ? 'tick' : v >= 5 ? 'dash' : 'cross');
const clamp = (v) => Math.max(0, Math.min(10, v));
export const HOODS = ['dome', 'green', 'night', 'far'], HOMES = { dome: 24, green: 10, night: 10, far: 6 };
export const KINDS = { dust: { blocks: 6, stops: ['evening', 'sol2', 'sol3', 'ends'], own: [5, 6, 7, 8] }, water: { blocks: 6, stops: ['evening', 'sol2', 'sol3', 'ends'], own: [3, 4, 5, 6] }, night: { blocks: 4, stops: ['dusk', 'midnight', 'dawn'], own: [5, 6, 7, 8] } };
export const READY = { dust: { abacus: [1, 2, 5, 6, 7, 8], noor: [1, 2, 3, 4, 5, 6], dalia: [1, 2, 9, 10, 11, 12], best: [1, 2, 3, 4, 11, 12] }, water: { abacus: [1, 2, 3, 4, 5, 8], noor: [1, 2, 3, 4, 5, 6], dalia: [1, 2, 8, 9, 11, 12], best: [1, 2, 7, 10, 11, 12] }, night: { abacus: [5, 6, 7, 8], noor: [1, 2, 3, 4], dalia: [1, 10, 11, 12], best: [1, 2, 11, 12] } };
export const PLACES = { dust: ['clinic', 'pump', 'farPump', 'nightTram', 'dome', 'green', 'night', 'far', 'lamps', 'square', 'west', 'east'], water: ['clinic', 'school', 'dome', 'green', 'night', 'far', 'sprinklers', 'wash', 'fountain', 'drill', 'west', 'east'] }; PLACES.night = PLACES.dust;   // place 1 is index 0
export function hoods(places, kind = 'dust') { const own = KINDS[kind].own, has = (n) => places.includes(n); return Object.fromEntries(HOODS.map((h, i) => [h, has(own[i]) ? 'own' : has(i % 2 ? 12 : 11) ? 'half' : 'dark'])); }
export const count = (kind, places) => { const h = hoods(places, kind); return HOODS.reduce((s, k) => s + (h[k] === 'own' ? HOMES[k] : 0), 0); };
// one day. before: the places of the days already run
function day(kind, d, places, before, trust) {
  const has = (n) => places.includes(n), f = { run: 10, share: 10, safe: 10 }, R = []; let extra = 0, tank = 1, mended = false;
  const lose = (id, o) => { for (const k in o) k === 'trust' ? (extra -= o[k]) : (f[k] -= o[k]); R.push({ id, ...o }); };
  let p = places; if (kind === 'water') { mended = d === 3 && before[0].includes(10) && before[1].includes(10); if (mended) p = [1, 2, 3, 4, 5, 6, 7, 8, 9]; }
  const on = (n) => p.includes(n), h = hoods(p, kind), st = Object.values(h), dark = st.includes('dark'), all = st.every((x) => x === 'dark');
  const homes = () => { if (dark && !all) lose('some-dark', { share: 6 }); else if (all) R.push({ id: 'all-dark' }); else if (st.includes('own') && st.includes('half')) lose('turns', { share: 2 }); };
  if (kind === 'dust') { if (!has(1)) lose('clinic', { safe: 6 }); if (!has(3) && d >= 2) lose('far-pump', { share: 6, safe: 3 }); homes(); if (!has(2) && d >= 2) lose('pump', { run: 5 });
    if (d === 3) { const missed = before.slice(0, 2).filter((b) => !b.includes(4)).length; tank = [1, 0.5, 0.25][missed]; if (missed) lose(missed === 2 ? 'tram-2' : 'tram-1', { run: missed === 2 ? 6 : 1 }); if (!has(9)) lose('lamps', { run: 1 }); } if (has(10) && dark) lose('square', { trust: 1 }); }
  if (kind === 'water') { if (!on(1)) lose('clinic', { safe: 6 }); if (!on(2)) lose('school', { safe: 2, trust: 1 }); homes(); if (dark) f.safe -= 3; if (d === 3 && !mended) { const dry = !before[0].includes(7) && !before[1].includes(7); lose(dry ? 'drill-dry' : 'drill', { run: dry ? 6 : 4 }); } if (!on(8)) lose('wash', { run: 1 }); if (on(9) && dark) lose('fountain', { trust: 1 }); if (mended) R.push({ id: 'mended' }); }
  if (kind === 'night') { if (!has(1)) lose('clinic', { safe: 6 }); if (d !== 2) { homes(); if (all) f.run -= 2; } if (!has(2) && d === 3) lose('pump', { run: 5 }); if (!has(4) && d === 2) lose('tram', { trust: 1 }); }
  const o = { run: clamp(f.run), share: clamp(f.share), safe: clamp(f.safe) }; let step = extra; if (o.share >= 8 && o.safe >= 8) step += 1; if (o.share <= 4) step -= 2; else if (o.share <= 7) step -= 1; if (o.safe <= 4) step -= 2; o.trust = clamp(trust + step);
  return { figures: o, marks: Object.fromEntries(MEASURES.map((m) => [m, markOf(o[m])])), reasons: R, hoods: h, tank, mended, places: p }; }
const ORDER = ['safe', 'share', 'run', 'trust'];   // Florence's sentence of the day (W66) is for the most serious thing, in this order
export const serious = (D) => { for (const m of ORDER) { const r = D.reasons.filter((x) => x[m]).sort((a, b) => b[m] - a[m])[0]; if (r) return r.id; } return (D.reasons[0] || { id: 'nothing' }).id; };
export function run(kind, plan) { const days = []; let trust = 8; for (let d = 1; d <= 3; d++) { const D = day(kind, d, plan[d - 1], plan.slice(0, d - 1), trust); trust = D.figures.trust; D.says = serious(D); days.push(D); }
  const last = days[2].figures, low = Math.min(...MEASURES.map((m) => last[m])); return { kind, days, bad: low <= 4, lowest: MEASURES.find((m) => last[m] === low), figures: last }; }
export const same = (p) => [p, p, p];
// the places that carry a teal dashed ring on a day: up to three where something changed since the day before
export function changed(R, d) { const map = { clinic: 1, 'far-pump': 3, pump: 2, 'tram-1': 4, 'tram-2': 4, lamps: 9, square: 10, tram: 4 }, m2 = { clinic: 1, school: 2, wash: 8, fountain: 9, drill: 10, 'drill-dry': 10, mended: 10 }, m = R.kind === 'water' ? m2 : map, was = d > 1 ? R.days[d - 2].reasons.map((x) => x.id) : [];
  const L = R.days[d - 1].reasons.filter((x) => !was.includes(x.id)).map((x) => m[x.id] || (x.id === 'some-dark' ? KINDS[R.kind].own[HOODS.findIndex((h) => R.days[d - 1].hoods[h] === 'dark')] : 0)).filter(Boolean); return [...new Set(L)].slice(0, 3); }
