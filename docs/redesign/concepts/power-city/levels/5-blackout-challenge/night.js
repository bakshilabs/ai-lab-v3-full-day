// The numbers of the Blackout Challenge (levels/5-blackout-challenge/BRIEF.md, "The night, in numbers"). Pure rules, with no three.js and no page,
// so that a plain Node script (check-night.mjs) can try every night. Every number the level shows is worked out here and nowhere else.
//
// The night has five parts of two hours: 21:00, 23:00, 1:00, 3:00 and 5:00. The jars hold 7 of 10 at 21:00.
// In every part the places that can never wait (the hospital, the homes, the water) use 2 jars together. Three places can wait and use 1 jar each
// in a part when they are on: the trams, the glasshouse lamps and the Big Wheel's lights. In the 23:00 part only, the stadium uses 2 more unless it
// waits. The Old Engine, when it runs, makes 1 jar in a part, with pollution.
// The guess: the wind fills 5 jars in every part. The real night: the wind fills 5 at 21:00 and at 5:00, and nothing in the three storm parts.
export const START = 7, CAP = 10, HOURS = [21, 23, 1, 3, 5], STORM = [1, 2, 3];
export const WAITABLE = ['trams', 'glasshouses', 'wheel'];
export const GUESS_FILL = [5, 5, 5, 5, 5], REAL_FILL = [5, 0, 0, 0, 5];
export const NEVER = 2, STADIUM = 2, ENGINE = 1, TRAM_PARTS = 3;
export const hourText = (h) => `${h}:00`;

// what a part uses from the jars, after the wind and the Old Engine. w says which places wait: { trams, glasshouses, wheel, stadium } (true is waiting)
export function gross(i, w = {}) { let n = NEVER; for (const k of WAITABLE) if (!w[k]) n++; if (i === 1 && !w.stadium) n += STADIUM; return n; }
export function netUse(i, w = {}, engine = false) { return gross(i, w) - (engine ? ENGINE : 0) - REAL_FILL[i]; }

// one part of the real night, from a number of jars. A part is dark when it would use more than the jars hold: the jars run out part of the way
// through, the homes go dark, and the places that can wait switch off and do not count as having run.
export function runPart(i, jars, w = {}, engine = false) {
  const use = netUse(i, w, engine), dark = use > jars, end = dark ? 0 : Math.min(CAP, jars - use);
  const ran = {}; for (const k of WAITABLE) ran[k] = !w[k] && !dark; ran.stadium = i === 1 && !w.stadium && !dark;
  return { use, dark, end, ran, engine: !!engine && STORM.includes(i) };
}

// a whole night: waits[i] and engine[i] for the storm parts (1 to 3). The 21:00 part runs as guessed with everything on, and at 5:00 the wind is
// back and the child brings everything back, so everything runs and the Old Engine is off (BRIEF.md steps 1 and 9).
export function night(waits = [], engine = []) {
  const parts = []; let jars = START;
  for (let i = 0; i < 5; i++) { const storm = STORM.includes(i), w = storm ? waits[i] || {} : {}, e = storm ? !!engine[i] : false; const p = runPart(i, jars, w, e); parts.push({ ...p, start: jars, w: { ...w } }); jars = p.end; }
  const dark = parts.map((p, i) => (p.dark ? i : -1)).filter((i) => i >= 0);
  const tramParts = parts.filter((p) => p.ran.trams).length, engineParts = parts.filter((p) => p.engine).length;
  return { parts, jars: parts.map((p) => p.end), dark, tramParts, tramHour: tramParts >= TRAM_PARTS ? 6 : 7, engineParts,
    lampsWaitedAll: STORM.every((i) => (waits[i] || {}).glasshouses), stadiumWaited: !!(waits[1] || {}).stadium };
}

// the four rows of the result, with their marks: 'g' a tick, 'f' a dash, 'p' a cross (BRIEF.md step 10)
const partList = (ix) => { const h = ix.map((i) => hourText(HOURS[i])); return h.length === 1 ? `the ${h[0]} part` : `the ${h.slice(0, -1).join(', ')} and ${h[h.length - 1]} parts`; };
export function rows(N) {
  const r = [];
  r.push(N.dark.length ? { k: 'hospital', text: `The hospital used its own small battery in ${partList(N.dark)}.`, mark: 'p' } : { k: 'hospital', text: 'The hospital stayed on the city\'s power all night.', mark: 'g' });
  r.push(N.dark.length ? { k: 'homes', text: `Homes were dark in ${partList(N.dark)}.`, mark: 'p' } : { k: 'homes', text: 'Homes kept their lights and heating all night.', mark: 'g' });
  r.push(N.tramHour === 6 ? { k: 'tram', text: 'The first tram left on time at 6:00.', mark: 'g' } : { k: 'tram', text: `The first tram left at 7:00, because the trams had only ${N.tramParts} ${N.tramParts === 1 ? 'part' : 'parts'} of the night to charge.`, mark: 'f' });
  r.push(N.engineParts === 0 ? { k: 'engine', text: 'The Old Engine was not needed.', mark: 'g' } : { k: 'engine', text: `The Old Engine ran in ${N.engineParts} ${N.engineParts === 1 ? 'part' : 'parts'} of the night, and made pollution.`, mark: N.engineParts === 1 ? 'f' : 'p' });
  return r;
}
