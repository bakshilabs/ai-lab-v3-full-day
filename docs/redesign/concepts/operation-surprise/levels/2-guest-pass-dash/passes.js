// Guest Pass Dash: the rules of the bands (BRIEF.md, "The bands and what they do"). Plain JavaScript with no page, so that a Node script
// (passes-check.mjs) can prove the table. The level draws what these rules say; it decides nothing of its own about where anyone goes.
//   import { afternoon, VISITORS, FIT } from './passes.js';   const day = afternoon(bands);
// A band is { width: 'thin' | 'middle' | 'broad', length: 'short' | 'party' | 'always' }.
//   thin   "Just the room they need": the way from the front door to the room the visitor named, and that room (for the party guests, the bookcase too)
//   middle "The whole ground floor": every door downstairs, and the bookcase
//   broad  "The whole house and garden": everything
//   short  "A short visit (20 minutes)", party "Until the party (6 o'clock)", always "Always"

export const VISITORS = ['trolley', 'dot', 'pop', 'mabel', 'cousins', 'okoro'];
// who each visitor is, the room they came for and how long they need it
export const INFO = {
  trolley: { name: 'Trolley', machine: true, room: 'kitchen', need: 'short' },
  dot: { name: 'Dot', room: 'kitchen', need: 'short' },
  pop: { name: 'Pop', machine: true, room: 'hall', need: 'short' },
  mabel: { name: 'Aunt Mabel', room: 'sun', need: 'party', guest: true },
  cousins: { name: 'Pia and Leo', room: 'sun', need: 'party', guest: true, two: true },
  okoro: { name: 'Mr Okoro', room: 'garage', need: 'short' },
};
export const WIDTHS = ['thin', 'middle', 'broad'];
export const LENGTHS = ['short', 'party', 'always'];
// the band that fits: the thin band for everyone, until the party for the guests, a short visit for the rest
export const FIT = Object.fromEntries(VISITORS.map((id) => [id, { width: 'thin', length: INFO[id].need === 'party' ? 'party' : 'short' }]));
// Juno's first band for Trolley: the whole house, for always
export const JUNO = { width: 'broad', length: 'always' };

// The ground floor as rooms. WAY is the way from the front door to each room the visitors name.
export const GROUND = ['hall', 'living', 'kitchen', 'guest', 'library', 'pantry', 'garage', 'sun'];
export const WAY = { hall: ['hall'], kitchen: ['hall', 'kitchen'], garage: ['hall', 'kitchen', 'garage'], sun: ['hall', 'library', 'sun'] };
// the rooms a band opens for a visitor who named room
export function opens(width, room) {
  if (width === 'thin') return [...WAY[room]];
  if (width === 'middle') return [...GROUND];
  return [...GROUND, 'upstairs', 'garden'];
}
// the order in which a machine goes round every room it can enter, from the room of its job (Trolley rolls and cannot climb the stairs)
const TOUR = {
  trolley: { middle: ['kitchen', 'garage', 'kitchen', 'pantry', 'library', 'sun', 'library', 'guest', 'living', 'hall'],
    broad: ['kitchen', 'garage', 'kitchen', 'pantry', 'library', 'sun', 'library', 'guest', 'living', 'hall', 'garden'] },
  pop: { middle: ['hall', 'living', 'guest', 'library', 'sun', 'library', 'pantry', 'kitchen', 'garage', 'kitchen', 'hall'],
    broad: ['hall', 'upstairs', 'hall', 'living', 'guest', 'library', 'sun', 'library', 'pantry', 'kitchen', 'garage', 'kitchen', 'hall', 'garden'] },
};

// What one visitor does with one band. Returns the stops in order (a stop is { room, act }), the rooms they went into that they did not need,
// and the four things the result is made of.
//   act: 'job' (what they came for), 'stay' (until six), 'piano', 'sandwich', 'bed', 'refused' (the bookcase will not stay open), 'map',
//        'photos', 'wait' (a machine that stays in its last room until six), 'pass' (only passing through)
export function visit(id, band) {
  const v = INFO[id], w = band.width, len = band.length, stops = [], extra = new Set();
  const way = WAY[v.room], add = (room, act = 'pass') => { stops.push({ room, act }); if (!way.includes(room)) extra.add(room); };
  let served = true, sentAway = false, clue = null, waits = false;
  if (v.machine) {
    if (id === 'trolley') add('kitchen', 'job'); else add('hall', 'job');
    if (w !== 'thin') { for (const room of TOUR[id][w].slice(1)) add(room, id === 'trolley' ? 'map' : 'photos'); clue = id === 'trolley' ? 'trolley-map' : 'drone-photos'; }
    // a machine with "Until the party" stays in the last room it reached until six o'clock
    if (len === 'party') { waits = true; stops.push({ room: stops[stops.length - 1].room, act: 'wait' }); }
  } else {
    for (const room of way.slice(0, -1)) add(room);
    // the three exceptions that are the comedy of the level
    if (id === 'mabel' && w !== 'thin') add('living', 'piano');
    if (id === 'cousins' && w === 'broad') add('upstairs', 'bed');
    if (v.guest && len === 'short') {
      // the band turns grey at 13:50: the bookcase will not stay open for them, and they walk back out to the porch and wait there
      if (id === 'mabel' && w !== 'thin') { stops.push({ room: 'library', act: 'refused' }); }
      else { add('sun', 'job'); stops.push({ room: 'library', act: 'refused' }); }
      served = false; sentAway = true;
    } else add(v.room, v.guest ? 'stay' : 'job');
    // Mr Okoro stops in the kitchen on his way out and eats a sandwich
    if (id === 'okoro' && w !== 'thin') { stops.push({ room: 'kitchen', act: 'sandwich' }); extra.add('kitchen-sandwich'); }
  }
  const always = len === 'always';
  const wandered = extra.size > 0;
  return { id, band: { width: w, length: len }, stops, extra: [...extra], rooms: extra.size, served, sentAway, wandered, always, waits, clue };
}

// The whole afternoon for six bands. Missing bands count as the fitting band.
export function afternoon(bands = {}) {
  const each = VISITORS.map((id) => visit(id, { ...FIT[id], ...(bands[id] || {}) }));
  const clues = each.map((x) => x.clue).filter(Boolean);
  const served = each.filter((x) => x.served).length, wandered = each.filter((x) => x.wandered).length, always = each.filter((x) => x.always).length;
  // the marks: a tick when all six got what they came for, nobody went where they did not need to go and no band lasts for always;
  // a dash when one or two of those things went wrong; a cross for three or more
  const faults = (6 - served) + wandered + always;
  return { each, served, wandered, always, clues, faults, mark: faults === 0 ? 'g' : faults <= 2 ? 'f' : 'p', tuesday: each.filter((x) => x.always).map((x) => x.id) };
}
// a visitor's faults, for "a visitor who had a fault before has none now"
export const hasFault = (x) => x.wandered || x.sentAway || x.always;
