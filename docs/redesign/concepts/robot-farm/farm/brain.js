// How every robot on the farm decides (DIRECTION.md section 3). This one small file decides every answer that Pip, Digby, Fern and Drip
// give, from the examples the child gave, so that what the child chooses truly changes what happens. It does not import three.js, so a
// plain Node script (brain-check.mjs) can prove the results that the level briefs say must come out.
//
// A thing is a plain object of traits, for example { colour: 'red', size: 'medium', skin: 'smooth' }. An example is a thing with a label,
// { ...traits, label: 'Ripe' }. A spec says which traits the robot looks at, how much a difference in each one adds, which pairs of words
// are near each other (and add less), the limit at which the robot has never seen anything like it, and how the conditions of the moment
// (mud, shade, evening shadow, rain) change what the robot sees.
//
//   see(thing, spec)                        what the robot sees: the thing's traits after its conditions (thing.mud, thing.shade, thing.shadow, ...)
//   differ(a, b, spec, uses)                how much a differs from b: each differing trait adds its weight, or the near weight of a near pair
//   decide(thing, book, spec, { uses, rules })
//      gives { answer, sure, why, dist, nearest, closest, seen }:
//        answer   the label of the example that differs least, or null when the robot is not sure
//        sure     true for a steady green lamp, false for the blinking pale blue lamp and "I am not sure"
//        why      'match' (one label is nearest), 'tie' (two labels are equally near), 'far' (even the nearest differs by the limit or more),
//                 'empty' (no examples at all), or 'rule' (a rule the child gave decided it)
//        dist     how much the nearest example differs; nearest: every example at that distance; closest: the one the match card shows
//   uses          optional, for Water Predictor: { soil: true, weather: false, colour: true } says which traits are switched on
//   rules         optional, for New Season Harvest: [{ trait, is, label }]: a thing whose seen trait is that word gets that label at once
//   SPECS         the spec of every level; DATA: every thing that the briefs list, by level

export function see(thing, spec) { const seen = {}; for (const t of spec.traits) seen[t] = thing[t]; return spec.see ? spec.see(seen, thing) : seen; }

export function differ(a, b, spec, uses = null) {
  let d = 0;
  for (const t of spec.traits) {
    if (uses && !uses[t]) continue;
    const x = a[t], y = b[t]; if (x === y) continue;
    const near = (spec.near && spec.near[t] || []).find(([p, q]) => (p === x && q === y) || (p === y && q === x));
    d += near ? near[2] : spec.weights[t];
  }
  return d;
}

export function decide(thing, book, spec, o = {}) {
  const seen = see(thing, spec);
  for (const r of o.rules || []) if (seen[r.trait] === r.is) return { answer: r.label, sure: true, why: 'rule', rule: r, dist: 0, nearest: [], closest: null, seen };
  if (!book || !book.length) return { answer: null, sure: false, why: 'empty', dist: Infinity, nearest: [], closest: null, seen };
  let best = Infinity, nearest = [];
  for (const ex of book) { const d = differ(seen, see(ex, spec), spec, o.uses); if (d < best) { best = d; nearest = [ex]; } else if (d === best) nearest.push(ex); }
  const labels = [...new Set(nearest.map((e) => e.label))];
  if (best >= spec.limit) return { answer: null, sure: false, why: 'far', dist: best, nearest, closest: nearest[0], seen };
  if (labels.length > 1) return { answer: null, sure: false, why: 'tie', dist: best, nearest, closest: nearest[0], seen };
  return { answer: labels[0], sure: true, why: 'match', dist: best, nearest, closest: nearest[0], seen };
}
// the traits of an example in the book, as the robot remembers it (examples are remembered as the robot saw them when they were added)
export const asExample = (thing, label, spec) => ({ ...thing, ...see(thing, spec), label, id: thing.id });

// ---- the spec of every level ---------------------------------------------------------------------------------------------------------
export const SPECS = {
  // the opening: one tomato in the book. The brief gives no weights; it uses those of Training Table with a limit of 5, so that a green
  // tomato (which differs from the red example only by its colour) makes Pip unsure (QUESTIONS.md, choice 2)
  opening: { traits: ['colour', 'size', 'skin'], weights: { colour: 5, size: 1, skin: 2 }, near: { colour: [['green', 'half', 2], ['half', 'red', 2], ['brown', 'purple', 1]] }, limit: 5 },
  // Training Table. The brief's near weight of brown and purple was 2; it is 1 here, the smallest change that makes the brief's fourth
  // result come out for every book (QUESTIONS.md, choice 3)
  table: { traits: ['colour', 'size', 'skin'], weights: { colour: 5, size: 1, skin: 2 }, near: { colour: [['green', 'half', 2], ['half', 'red', 2], ['brown', 'purple', 1]] }, limit: 6 },
  // Weed Hunt: mud turns the tone brown; deep shade turns it dark and hides the flower
  weeds: { traits: ['leaf', 'tone', 'flower'], weights: { tone: 4, leaf: 3, flower: 1 }, limit: 7,
    see: (s, th) => { if (th.zone === 'mud') s.tone = 'brown'; if (th.zone === 'shade') { s.tone = 'dark'; s.flower = 'none'; } return s; } },
  // Crop Doctor: Fern sees only the top of a leaf
  doctor: { traits: ['colour', 'edge', 'marks'], weights: { colour: 3, edge: 3, marks: 1 }, limit: 3 },
  // Water Predictor, Saturday: the weather and the bed
  water1: { traits: ['weather', 'bed'], weights: { weather: 3, bed: 3 }, limit: 3 },
  // Water Predictor, Sunday: what the child hangs on Drip. A soil reading of 0, 1 or 2 is the word 'dry', 3 or 4 'damp', 5 'soaked'
  water2: { traits: ['soil', 'weather', 'colour'], weights: { soil: 3, weather: 3, colour: 1 }, limit: 3,
    see: (s, th) => { if (typeof th.reading === 'number') s.soil = th.reading <= 2 ? 'dry' : th.reading <= 4 ? 'damp' : 'soaked'; return s; } },
  // New Season Harvest: the long evening shadow turns red to dark and leaves the other colours as they are
  harvest: { traits: ['colour', 'size', 'skin'], weights: { colour: 5, size: 1, skin: 2 }, near: { colour: [['dark', 'brown', 2]] }, limit: 6,
    see: (s, th) => { if (th.shadow && s.colour === 'red') s.colour = 'dark'; return s; } },
};

// ---- every thing the briefs list --------------------------------------------------------------------------------------------------------
const T = (id, colour, size, skin, truth, o = {}) => ({ id, colour, size, skin, truth, ...o });
export const DATA = {
  opening: {
    example: T('basket-tomato', 'red', 'medium', 'smooth', 'tomato'),
    things: [T('second-tomato', 'red', 'medium', 'smooth', 'tomato'), T('red-apple', 'red', 'big', 'smooth', 'apple'), T('ball', 'red', 'medium', 'smooth', 'ball'), T('green-tomato', 'green', 'medium', 'smooth', 'tomato')],
  },
  table: {
    // the crate to choose from, 16 tomatoes (truth is what Grandad Joe would call it)
    crate: [...[1, 2, 3, 4, 5, 6].map((i) => T(`ripe${i}`, 'red', 'medium', 'smooth', 'Ripe', { stalk: i })), T('ripe-small', 'red', 'small', 'smooth', 'Ripe'), T('ripe-big', 'red', 'big', 'smooth', 'Ripe'),
      T('green-medium', 'green', 'medium', 'smooth', 'Not ripe yet'), T('green-small', 'green', 'small', 'smooth', 'Not ripe yet'), T('green-big', 'green', 'big', 'smooth', 'Not ripe yet'), T('half-medium', 'half', 'medium', 'smooth', 'Not ripe yet'), T('half-small', 'half', 'small', 'smooth', 'Not ripe yet'),
      T('brown-medium', 'brown', 'medium', 'wrinkled', 'Rotten'), T('brown-small', 'brown', 'small', 'wrinkled', 'Rotten'), T('mouldy-medium', 'red', 'medium', 'mouldy', 'Rotten')],
    // the fresh batch on the belt, 12 tomatoes, in a mixed order fixed here
    belt: [T('b1', 'red', 'medium', 'smooth', 'Ripe'), T('b2', 'green', 'medium', 'smooth', 'Not ripe yet'), T('b3', 'brown', 'medium', 'wrinkled', 'Rotten'), T('b4', 'red', 'small', 'smooth', 'Ripe'), T('b5', 'half', 'medium', 'smooth', 'Not ripe yet'), T('b6', 'red', 'medium', 'mouldy', 'Rotten'),
      T('b7', 'red', 'big', 'smooth', 'Ripe'), T('b8', 'green', 'small', 'smooth', 'Not ripe yet'), T('b9', 'brown', 'big', 'wrinkled', 'Rotten'), T('b10', 'red', 'medium', 'smooth', 'Ripe'), T('b11', 'half', 'big', 'smooth', 'Not ripe yet'), T('b12', 'red', 'small', 'mouldy', 'Rotten')],
    // the new crate of Midnight tomatoes, and the second belt
    midnight: [T('m1', 'purple', 'medium', 'smooth', 'Ripe'), T('m2', 'purple', 'medium', 'smooth', 'Ripe'), T('m3', 'purple', 'small', 'smooth', 'Ripe'), T('m4', 'green', 'medium', 'smooth', 'Not ripe yet'), T('m5', 'purple', 'medium', 'wrinkled', 'Rotten'), T('m6', 'brown', 'medium', 'mouldy', 'Rotten')],
    // part three, Kit's peppers (plan 3.2): every pepper is medium; colour does not matter, the skin does
    kitBook: [['k1', 'red', 'smooth', 'Good to eat'], ['k2', 'red', 'smooth', 'Good to eat'], ['k3', 'red', 'smooth', 'Good to eat'], ['k4', 'green', 'wrinkled', 'Too old'], ['k5', 'green', 'wrinkled', 'Too old'], ['k6', 'green', 'wrinkled', 'Too old']].map(([id, c, k, t]) => T(id, c, 'medium', k, t, { pepper: true })),
    pepperBelt: [['q1', 'red', 'smooth'], ['q2', 'green', 'wrinkled'], ['q3', 'green', 'smooth'], ['q4', 'red', 'wrinkled'], ['q5', 'orange', 'smooth'], ['q6', 'red', 'smooth'], ['q7', 'green', 'smooth'], ['q8', 'orange', 'wrinkled']].map(([id, c, k]) => T(id, c, 'medium', k, k === 'smooth' ? 'Good to eat' : 'Too old', { pepper: true })),
    spare: [['s1', 'green', 'smooth'], ['s2', 'green', 'smooth'], ['s3', 'red', 'wrinkled'], ['s4', 'red', 'wrinkled'], ['s5', 'orange', 'smooth'], ['s6', 'orange', 'wrinkled'], ['s7', 'red', 'smooth'], ['s8', 'green', 'wrinkled']].map(([id, c, k]) => T(id, c, 'medium', k, k === 'smooth' ? 'Good to eat' : 'Too old', { pepper: true })),
    belt2: [T('p1', 'purple', 'medium', 'smooth', 'Ripe'), T('p2', 'purple', 'medium', 'smooth', 'Ripe'), T('p3', 'purple', 'big', 'smooth', 'Ripe'), T('p4', 'purple', 'small', 'smooth', 'Ripe'), T('p5', 'green', 'medium', 'smooth', 'Not ripe yet'), T('p6', 'purple', 'medium', 'wrinkled', 'Rotten'), T('p7', 'red', 'medium', 'smooth', 'Ripe'), T('p8', 'brown', 'medium', 'wrinkled', 'Rotten')],
  },
  weeds: {
    kinds: { carrot: { leaf: 'feathery', tone: 'green', flower: 'none', crop: true }, lettuce: { leaf: 'round', tone: 'green', flower: 'none', crop: true }, kale: { leaf: 'round', tone: 'dark', flower: 'none', crop: true },
      thistle: { leaf: 'spiky', tone: 'green', flower: 'purple', crop: false }, dock: { leaf: 'long', tone: 'brown', flower: 'none', crop: false }, bindweed: { leaf: 'heart', tone: 'green', flower: 'white', crop: false },
      pumpkin: { leaf: 'heart', tone: 'green', flower: 'none', crop: true } },
    // the rows by zone, west to east: shade, mud, sun (three each)
    tagRows: [['carrot', 'lettuce', 'kale', 'thistle', 'bindweed', 'thistle'], ['carrot', 'lettuce', 'kale', 'thistle', 'bindweed', 'carrot'], ['carrot', 'lettuce', 'kale', 'thistle', 'dock', 'bindweed']],
    testRows: [['carrot', 'lettuce', 'kale', 'thistle', 'thistle', 'bindweed'], ['carrot', 'carrot', 'lettuce', 'kale', 'thistle', 'bindweed'], ['carrot', 'lettuce', 'kale', 'thistle', 'dock', 'bindweed']],
  },
  doctor: {
    plants: { A: { colour: 'spotted', edge: 'flat', marks: 'rings', truth: 'Sick' }, B: { colour: 'green', edge: 'flat', marks: 'none', truth: 'Not sick' }, C: { colour: 'spotted', edge: 'flat', marks: 'splashes', truth: 'Not sick', mud: true },
      D: { colour: 'pale', edge: 'flat', marks: 'none', truth: 'Not sick', old: true }, E: { colour: 'dotted', edge: 'flat', marks: 'none', truth: 'Sick', under: true }, F: { colour: 'green', edge: 'curled', marks: 'none', truth: 'Not sick', thirsty: true } },
    start: [...[1, 2, 3].map((i) => ({ id: `healthy${i}`, colour: 'green', edge: 'flat', marks: 'none', label: 'Not sick' })), ...[1, 2, 3].map((i) => ({ id: `blight${i}`, colour: 'spotted', edge: 'flat', marks: 'rings', label: 'Sick' }))],
    // the second bench of five plants: mud splashes, blight underneath, thirsty, clear blight, an old leaf
    second: ['C', 'E', 'F', 'A', 'D'],
  },
  water: {
    // the diary at the start: five days with the weather, and for beds 1 to 4 whether they needed water. Beds 5 and 6 are new and have empty boxes
    diary: [['Monday', 'hot', true], ['Tuesday', 'cloudy', false], ['Wednesday', 'hot', true], ['Thursday', 'cloudy', false], ['Friday', 'hot', true]],
    saturday: { readings: [1, 5, 2, 1, 4, 0], needed: [true, false, true, true, false, true], weather: 'hot' },
    sunday: { readings: [4, 2, 1, 2, 3, 1], weather: 'hot' },
    frames: ['blue', 'red', 'blue', 'green', 'red', 'green'],
    rainOn: [5, 6],
  },
  harvest: {
    august: [T('a1', 'red', 'medium', 'smooth', 'Ripe'), T('a2', 'red', 'big', 'smooth', 'Ripe'), T('a3', 'green', 'small', 'smooth', 'Not ripe yet'), T('a4', 'green', 'medium', 'smooth', 'Not ripe yet'), T('a5', 'brown', 'medium', 'wrinkled', 'Rotten'), T('a6', 'brown', 'small', 'mouldy', 'Rotten')],
    summerCrate: [T('s1', 'red', 'small', 'smooth', 'Ripe'), T('s2', 'red', 'medium', 'smooth', 'Ripe'), T('s3', 'red', 'medium', 'smooth', 'Ripe'), T('s4', 'green', 'big', 'smooth', 'Not ripe yet'), T('s5', 'brown', 'big', 'wrinkled', 'Rotten'), T('s6', 'brown', 'medium', 'mouldy', 'Rotten')],
    // a row of twelve apples (kind is the kind of apple; good is true for a ripe apple that belongs on the truck)
    row: [T('r1', 'red', 'medium', 'smooth', 'Ripe', { kind: 'red' }), T('r2', 'red', 'medium', 'smooth', 'Ripe', { kind: 'red' }), T('r3', 'red', 'big', 'smooth', 'Ripe', { kind: 'red' }),
      T('r4', 'red', 'medium', 'smooth', 'Ripe', { kind: 'red', shadow: true }), T('r5', 'red', 'medium', 'smooth', 'Ripe', { kind: 'red', shadow: true }),
      T('r6', 'brown', 'medium', 'rough', 'Ripe', { kind: 'russet' }), T('r7', 'brown', 'medium', 'rough', 'Ripe', { kind: 'russet' }),
      T('r8', 'green', 'big', 'smooth', 'Ripe', { kind: 'greening' }), T('r9', 'green', 'big', 'smooth', 'Ripe', { kind: 'greening' }),
      T('r10', 'green', 'small', 'smooth', 'Not ripe yet', { kind: 'unripe' }), T('r11', 'brown', 'medium', 'wrinkled', 'Rotten', { kind: 'rotten' }), T('r12', 'brown', 'small', 'mouldy', 'Rotten', { kind: 'rotten' })],
    // the fourteen apples that can be photographed
    photos: [...[1, 2, 3].map((i) => T(`russet${i}`, 'brown', 'medium', 'rough', 'Ripe', { kind: 'russet' })), T('russet-shade', 'brown', 'medium', 'rough', 'Ripe', { kind: 'russet', shadow: true }),
      ...[1, 2, 3].map((i) => T(`red${i}`, 'red', i === 3 ? 'big' : 'medium', 'smooth', 'Ripe', { kind: 'red' })), T('red-shade1', 'red', 'medium', 'smooth', 'Ripe', { kind: 'red', shadow: true }), T('red-shade2', 'red', 'big', 'smooth', 'Ripe', { kind: 'red', shadow: true }),
      T('greening1', 'green', 'big', 'smooth', 'Ripe', { kind: 'greening' }), T('greening2', 'green', 'big', 'smooth', 'Ripe', { kind: 'greening' }), T('unripe1', 'green', 'small', 'smooth', 'Not ripe yet', { kind: 'unripe' }),
      T('windfall1', 'brown', 'medium', 'wrinkled', 'Rotten', { kind: 'rotten' }), T('windfall2', 'brown', 'small', 'mouldy', 'Rotten', { kind: 'rotten' })],
  },
};

// ---- small helpers that the levels share ----------------------------------------------------------------------------------------------
// Weed Hunt: a plant of a kind standing in a zone ('shade', 'mud' or 'sun'), and what Digby does with it given the tags
export const weedPlant = (kind, zone, id) => ({ id: id || `${kind}-${zone}`, kind, zone, ...DATA.weeds.kinds[kind] });
export function digby(plant, tags) { const book = tags.map((t) => asExample(t.plant, t.label, SPECS.weeds)); const d = decide(plant, book, SPECS.weeds);
  const act = !d.sure ? 'ask' : d.answer === 'Pull' ? 'pull' : 'keep'; const right = act === 'ask' ? null : (act === 'keep') === plant.crop; return { ...d, act, right }; }
// Water Predictor: the examples of Saturday (from the diary) and of Sunday (from Saturday's page), and Drip's prediction for a bed
export function waterSaturdayBook() { const book = []; for (const [day, weather, needed] of DATA.water.diary) for (const bed of [1, 2, 3, 4]) book.push({ id: `${day}-${bed}`, day, weather, bed, label: needed ? 'Water' : 'No water' }); return book; }
export function waterSundayBook() { const s = DATA.water.saturday; return [1, 2, 3, 4, 5, 6].map((bed) => ({ id: `Saturday-${bed}`, day: 'Saturday', bed, reading: s.readings[bed - 1], soil: null, weather: s.weather, colour: DATA.water.frames[bed - 1], label: s.needed[bed - 1] ? 'Water' : 'No water' })); }
export function dripSaturday(bed) { return decide({ weather: DATA.water.saturday.weather, bed }, waterSaturdayBook(), SPECS.water1); }
export function dripSunday(bed, uses, rain = false) { const s = DATA.water.sunday; const thing = { bed, reading: s.readings[bed - 1], weather: rain && DATA.water.rainOn.includes(bed) ? 'rain' : s.weather, colour: DATA.water.frames[bed - 1] };
  return decide(thing, waterSundayBook().map((e) => ({ ...e, ...see(e, SPECS.water2) })), SPECS.water2, { uses }); }
// Training Table and New Season Harvest: sort a list of things with a book; gives each decision and the counts
export function sortAll(things, book, spec, o = {}) { const out = things.map((th) => ({ thing: th, ...decide(th, book, spec, o) }));
  return { out, right: out.filter((d) => d.sure && d.answer === d.thing.truth).length, wrong: out.filter((d) => d.sure && d.answer !== d.thing.truth).length, asked: out.filter((d) => !d.sure).length }; }
// New Season Harvest: where each apple goes (truck, heap, tree) and the counts of the brief
export function harvestRun(book, o = {}) { const r = sortAll(DATA.harvest.row, book, SPECS.harvest, o); let picked = 0, thrown = 0, left = 0, rottenSent = 0, unsure = 0;
  for (const d of r.out) { const good = d.thing.truth === 'Ripe', goes = !d.sure ? 'unsure' : d.answer === 'Ripe' ? 'truck' : d.answer === 'Rotten' ? 'heap' : 'tree'; d.goes = goes;
    if (goes === 'unsure') unsure++; if (good && goes === 'truck') picked++; if (good && goes === 'heap') thrown++; if (good && (goes === 'tree' || goes === 'unsure')) left++; if (d.thing.truth === 'Rotten' && goes === 'truck') rottenSent++; }
  return { ...r, picked, thrown, left, rottenSent, unsure }; }
// Crop Doctor: Fern's answer for a plant letter, with the book
export const fern = (letter, book) => decide(DATA.doctor.plants[letter], book, SPECS.doctor);
