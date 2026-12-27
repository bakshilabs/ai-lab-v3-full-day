// Level 4, Resident Challenges: the three doors, their fixes and what Florence lays on the table (levels/4-resident-challenges/BRIEF.md).
//   FIXES[door][fix]            { ready: 'today' | 'week' | 'season', now: { who: state }, then: { who: state } (after it has grown), touches: [who], brings }
//   forDoor(door, slip, year)   the cards: only the quick fix for the first card alone, and the door's two other ways as well once a second card is on the slip
//   result(door, fix)           the rows of the result paper: [{ who, state, now }], the neighbour at the door first
//   canBuild(door, fix, year)   door 3's rack for three needs a bins upgrade from level 3, and its small compost bin needs that there was none
export const ASKS = { d1: 'halima', d2: 'tovi', d3: 'amir' };
export const FIXES = {
  d1: { wall: { ready: 'today', now: { halima: 2, amir: 0 } }, gateway: { ready: 'today', now: { halima: 1, amir: 1 }, from: 'wall' }, hedge: { ready: 'season', now: { halima: 1 }, then: { halima: 2 }, brings: 'birds' }, crossing: { ready: 'week', now: { halima: 1, tovi: 2 } } },
  d2: { left: { ready: 'today', now: { tovi: 2, wilf: 0 } }, right: { ready: 'today', now: { tovi: 2, novak: 0 }, from: 'left' }, zigzag: { ready: 'week', now: { tovi: 2 } }, far: { ready: 'today', now: { tovi: 1 } } },
  d3: { play: { ready: 'today', now: { amir: 2, novak: 0 } }, bench: { ready: 'today', now: { amir: 2, wilf: 0 } }, window: { ready: 'today', now: { amir: 2, halima: 0 } }, store: { ready: 'week', now: { amir: 2 } }, rack: { ready: 'today', now: { amir: 2 }, needs: 'bins' }, compost: { ready: 'season', now: { amir: 1 }, then: { amir: 2 }, needs: 'none' } } };
for (const d in FIXES) for (const f of Object.values(FIXES[d])) { f.then = { ...f.now, ...(f.then || {}) }; f.touches = Object.keys(f.now).filter((w) => w !== ASKS[d]); }
export const QUICK = { d1: 'wall', d2: 'left', d3: 'moved' }, QUICK_FORMS = { d1: ['wall'], d2: ['left'], d3: ['play', 'bench', 'window'] };
export const binsBuilt = (year) => !!(year && (year.order || year).some((id) => id === 'compost' || id === 'shed'));
export const canBuild = (door, fix, year) => { const n = FIXES[door][fix].needs; return !n || (n === 'bins') === binsBuilt(year); };
export const quickTouches = (door) => (door === 'd1' ? ['amir'] : door === 'd2' ? ['wilf'] : ['novak', 'wilf', 'halima']);
export function forDoor(door, slip, year) { const first = { id: QUICK[door], quick: true, ready: 'today', touches: quickTouches(door) }; if (slip.length < 2) return [first];
  const two = door === 'd1' ? ['hedge', 'crossing'] : door === 'd2' ? ['zigzag', 'far'] : ['store', binsBuilt(year) ? 'rack' : 'compost']; return [first, ...two.map((id) => ({ id, quick: false, ready: FIXES[door][id].ready, touches: FIXES[door][id].touches }))]; }
export const result = (door, fix) => { const F = FIXES[door][fix]; return Object.keys(F.now).sort((a, b) => (b === ASKS[door]) - (a === ASKS[door])).map((who) => ({ who, now: F.now[who], state: F.then[who] })); };
export const nobodyUnhappy = (door, fix) => result(door, fix).every((r) => r.now > 0 && r.state > 0);
export const isQuick = (door, fix) => QUICK_FORMS[door].includes(fix);
