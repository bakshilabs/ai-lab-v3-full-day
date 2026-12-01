// The rules of the morning in "Build the Bus Network", with nothing that draws. The result of a morning is worked out here from the pins that are
// really on the model, never from ready-made samples. The page (part.js) only plays out what this file works out.
//
// The streets and the places where a stop can go are read from the district's layout (../district/layout.js), so the model follows the map.
// The rules a child can see on the table:
//   - The bus leaves the bridge at 08:00 and drives east. It calls at the pins in the order in which they lie along the way. A stop on a side road
//     is a trip there and back.
//   - Driving past one square of the map takes one minute, and every stop takes four minutes.
//   - A painted footpath joins each stop place to the homes and the places beside it. A person rides if a pin stands on a footpath from their home,
//     and a later pin stands on a footpath to the place they need. Otherwise they are left at home.
//   - The bell rings at 09:00. A person who gets off the bus after that is late.
import { ROADS, STOPS as MAP_STOPS } from '../district/layout.js';

export const START = [4, 11], LEAVES = 8 * 60, BELL = 9 * 60, PER_SQUARE = 1, PER_STOP = 4;

// The eight places where a stop can go, in the order in which the bus comes to them. `at` is the yellow square on the map, `road` is the square of
// street beside it where the bus stands, and `serves` lists the homes and places that its footpaths reach.
export const STOPS = [
  { id: 'shops', name: 'Shops', at: [8, 10], road: [8, 11], serves: ['riverNorth', 'riverSouth', 'shops'] },
  { id: 'park', name: 'Park', at: [10, 15], road: [10, 14], serves: ['riverSouth', 'park'] },
  { id: 'school', name: 'School', at: [12, 6], road: [13, 6], serves: ['school'] },
  { id: 'crossroads', name: 'Crossroads', at: [14, 12], road: [14, 11], serves: ['depot'] },
  { id: 'crossStreet', name: 'Cross Street', at: [16, 10], road: [16, 11], serves: ['depot'] },
  { id: 'hospital', name: 'Hospital', at: [19, 6], road: [20, 6], serves: ['hospital'] },
  { id: 'farHomes', name: 'Far homes', at: [21, 18], road: [21, 17], serves: ['farHomes'] },
  { id: 'offices', name: 'Offices', at: [23, 10], road: [23, 11], serves: ['offices'] },
];
for (const s of STOPS) if (!MAP_STOPS.some(([c, r]) => c === s.at[0] && r === s.at[1])) throw new Error(`The stop place ${s.name} is not a yellow square on the map.`);
export const stopOf = (id) => STOPS.find((s) => s.id === id);

// The twelve people of the morning: who they are, where they live and where they must be before the bell. The words are placeholders.
export const PEOPLE = [
  { id: 'pupil1', who: 'a school child', home: 'riverSouth', to: 'school' },
  { id: 'pupil2', who: 'a school child', home: 'riverSouth', to: 'school' },
  { id: 'pupil3', who: 'a school child', home: 'riverSouth', to: 'school' },
  { id: 'nurse', who: 'the nurse', home: 'riverNorth', to: 'hospital' },
  { id: 'porter', who: 'a hospital worker', home: 'riverNorth', to: 'hospital' },
  { id: 'mechanic', who: 'the bus mechanic', home: 'riverNorth', to: 'depot' },
  { id: 'office1', who: 'an office worker', home: 'riverNorth', to: 'offices' },
  { id: 'office2', who: 'an office worker', home: 'riverNorth', to: 'offices' },
  { id: 'office3', who: 'an office worker', home: 'riverSouth', to: 'offices' },
  { id: 'office4', who: 'an office worker', home: 'riverSouth', to: 'offices' },
  { id: 'far1', who: 'an office worker', home: 'farHomes', to: 'offices' },
  { id: 'far2', who: 'an office worker', home: 'farHomes', to: 'offices' },
];
export const PLACE_NAMES = { riverNorth: 'the river homes', riverSouth: 'the river homes', farHomes: 'the far homes', school: 'the school', hospital: 'the hospital', depot: 'the bus garage', offices: 'the offices', shops: 'the shops', park: 'the park' };

// ---- the streets ------------------------------------------------------------------------------------------------------------------------
const key = (c, r) => c + ',' + r, street = new Set();
for (const [c1, r1, c2, r2] of ROADS) for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) street.add(key(c, r));
// the shortest way along the streets from one square to another, as a list of squares that starts after `from` and ends with `to`
export function way(from, to) { const seen = new Map([[key(...from), null]]), todo = [from];
  while (todo.length) { const [c, r] = todo.shift(); if (c === to[0] && r === to[1]) break;
    for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = key(c + dc, r + dr); if (street.has(k) && !seen.has(k)) { seen.set(k, [c, r]); todo.push([c + dc, r + dr]); } } }
  const out = []; let at = to; while (at && !(at[0] === from[0] && at[1] === from[1])) { out.unshift(at); at = seen.get(key(...at)); } return out; }

// ---- one morning ----------------------------------------------------------------------------------------------------------------------------
// pins is a list of the ids of the stops that have a pin, in any order. The answer holds everything the page needs to play the morning out:
//   stops   the pinned stops in the order of the bus, each with the minute it arrives and leaves, who gets on and who gets off
//   path    every square the bus drives over, in order, each with the minute it reaches it
//   people  for each person: 'onTime', 'late' or 'home', the stop they got on at and off at, the minute they arrived, and why they stayed at home
//   ends    the minute at which the bus has finished
export function morning(pins) {
  const stops = STOPS.filter((s) => pins.includes(s.id)).map((s) => ({ ...s, on: [], off: [] }));
  const path = [{ at: START, minute: LEAVES }]; let minute = LEAVES, here = START;
  for (const s of stops) { for (const sq of way(here, s.road)) { minute += PER_SQUARE; path.push({ at: sq, minute }); } s.arrives = minute; minute += PER_STOP; s.leaves = minute; path[path.length - 1].stop = s.id; path[path.length - 1].leaves = minute; here = s.road; }
  const ends = stops.length ? stops[stops.length - 1].arrives : LEAVES;
  const people = PEOPLE.map((p) => { const on = stops.findIndex((s) => s.serves.includes(p.home)), off = on < 0 ? -1 : stops.findIndex((s, i) => i > on && s.serves.includes(p.to));
    if (on < 0) return { ...p, result: 'home', why: 'noStopAtHome' };
    if (off < 0) return { ...p, result: 'home', why: 'noStopThere' };
    stops[on].on.push(p.id); stops[off].off.push(p.id);
    return { ...p, result: stops[off].arrives <= BELL ? 'onTime' : 'late', on: stops[on].id, off: stops[off].id, arrives: stops[off].arrives }; });
  const count = (r) => people.filter((p) => p.result === r).length;
  return { pins: stops.map((s) => s.id), stops, path, people, ends, onTime: count('onTime'), late: count('late'), home: count('home'),
    servesFarHomes: people.some((p) => p.home === 'farHomes' && p.result !== 'home') };
}
export const clockText = (minute) => `${String(Math.floor(minute / 60)).padStart(2, '0')}:${String(Math.round(minute) % 60).padStart(2, '0')}`;

// Florence's two routes. Each is exactly what its sentence asks for, and each still has to be tested.
export const FLORENCE = {
  fast: ['shops', 'school', 'crossroads', 'hospital', 'offices'],                    // every stop is used, and the bus does not go down the long road
  everyHome: ['shops', 'park', 'school', 'crossroads', 'hospital', 'farHomes', 'offices'],   // a stop beside every group of homes
};
