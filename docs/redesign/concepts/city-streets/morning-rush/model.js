// Morning Rush: the record that the parts pass on, and the sums behind every outcome. Nothing here draws anything.
// Every outcome is worked out from the child's earlier work (the bus route, the street and the shuttle's tests) and from the changes the child makes in this part.
// Every word in this file that a child reads is a placeholder.
const KEY = 'citystreets.v1';
const clamp = (v, a = 0, b = 10) => Math.max(a, Math.min(b, Math.round(v)));

// ---- the record --------------------------------------------------------------------------------------------------------------------------
// A ready-made district is used for anything that is missing, so that this part always plays by itself.
export const READY = {
  route: { stops: ['River homes', 'Shops', 'School', 'Offices'], servesFarHomes: false },
  street: ['walking', 'cars', 'bus', 'cars', 'parking', 'trees'],
  shuttle: { passed: ['clear road', 'roadworks', 'cyclist', 'rain', 'dog', 'school crossing', 'darkness'], untested: ['fog', 'snow', 'ice'] },
};
export function readRecord() {
  let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { saved = {}; }
  const route = saved.route && Array.isArray(saved.route.stops) ? saved.route : null, street = Array.isArray(saved.street) && saved.street.length ? saved.street : null, shuttle = saved.shuttle && Array.isArray(saved.shuttle.passed) ? saved.shuttle : null;
  return { route: route || READY.route, street: street || READY.street, shuttle: shuttle || READY.shuttle, readyMade: !route || !street || !shuttle };
}
export function writeRush(rush) { try { const all = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; all.rush = rush; localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) { /* the part still plays without the record */ } }
const has = (list, re) => (list || []).some((t) => re.test(String(t)));
export const shuttleByDay = (rec) => (rec.shuttle.passed || []).length > 0;                // the shuttle runs on a clear dry morning if it has passed any test at all
export const shuttleByNight = (rec) => has(rec.shuttle.passed, /dark|night/i);            // and at night only if it passed its test in the dark

// ---- Monday morning ------------------------------------------------------------------------------------------------------------------------
export const CHECKS = [
  { id: 'onTime', name: 'Arriving on time', goal: 'people arrive on time' },
  { id: 'poll', name: 'Pollution', goal: 'lower the pollution' },
  { id: 'safe', name: 'Safe journeys', goal: 'make journeys safe' },
  { id: 'access', name: 'Every neighbourhood', goal: 'reach every neighbourhood' },
];
export const POLL = ['Very little', 'A little', 'Some', 'A lot'];
// the first Monday, from the record alone
export function monday(rec) {
  const n = (kind) => rec.street.filter((s) => s === kind).length, stops = rec.route.stops.length, far = !!rec.route.servesFarHomes;
  return {
    onTime: clamp(6 + (n('bus') ? 1 : 0) + (stops <= 4 ? 1 : stops >= 6 ? -1 : 0) - (far ? 1 : 0), 3, 9),
    poll: clamp(1 + (n('cars') + n('parking') >= 4 ? 2 : n('cars') + n('parking') >= 2 ? 1 : 0) - (n('bus') + n('bikes') >= 2 ? 1 : 0), 0, 3),
    safe: clamp(5 + (n('walking') ? 1 : 0) + (n('bikes') ? 1 : 0) + (n('trees') ? 1 : 0) + (n('cars') <= 1 ? 1 : 0), 3, 9),
    access: clamp(5 + (far ? 2 : 0) + (shuttleByDay(rec) ? 1 : 0), 3, 9),
  };
}
// The changes Florence can suggest. Each one helps the outcome it was asked for and costs another one. `spot` is where it goes in the town, as a square of the map.
// `why` is what Florence reports after the second Monday, when the cost has been seen. She never says it beforehand, and she never says which change is best.
export function changesFor(goal, rec) {
  const far = !!rec.route.servesFarHomes, sh = shuttleByDay(rec);
  const all = {
    onTime: [
      { id: 'green', title: 'Longer green lights on Cross Street', text: 'The lights stay green for the traffic for longer.', spot: [13, 11], d: { onTime: 1, safe: -1 }, why: 'The lights stayed green for longer, so the bus got through. People on foot waited longer to cross, and some crossed between the cars.' },
      { id: 'express', title: 'The bus misses out two stops', text: 'The bus drives past two of its stops.', spot: [16, 10.6], d: { onTime: 1, access: -1 }, why: 'The bus was quicker with fewer stops. The people at the two stops it missed had no bus.' },
    ],
    poll: [
      { id: 'nocars', title: 'No cars on Cross Street before nine', text: 'Cars keep out of Cross Street until the bell.', spot: [5, 11], d: { poll: -2, access: -1 }, why: 'There were no engines waiting on Cross Street. People who live where no bus goes could not drive in.' },
      { id: 'morebus', title: 'One more bus instead of forty cars', text: 'A second bus runs, and forty drivers ride it.', spot: [8, 10.6], d: { poll: -1, onTime: -1 }, why: 'Forty cars stayed at home. The buses were full and took longer at every stop.' },
    ],
    safe: [
      { id: 'crossing', title: 'A crossing by the hospital', text: 'A crossing with lights goes on the hospital road.', spot: [20, 7], d: { safe: 2, onTime: -1 }, why: 'People crossed to the hospital on the new crossing. The traffic stopped for them, so the bus was slower.' },
      sh ? { id: 'doorshuttle', title: 'The shuttle takes people to the hospital door', text: 'The shuttle leaves its usual streets and runs to the hospital.', spot: [19.4, 5], d: { safe: 1, access: -1 }, shuttle: 'hospital', why: 'The shuttle took people to the hospital door. It is one small shuttle, so the streets it left had nothing.' }
        : { id: 'slow', title: 'Slower cars past the school', text: 'Cars go slowly along the school street.', spot: [13, 7], d: { safe: 1, onTime: -1 }, why: 'The cars went slowly past the school. Everyone on that street took longer.' },
    ],
    access: [
      { id: 'farstop', title: far ? 'A second bus stop at the far homes' : 'A bus stop for the far homes', text: far ? 'Your bus route gets one more stop on the long road.' : 'Your bus route goes on down the long road.', spot: [21, 17.4], d: { access: far ? 1 : 2, onTime: -1 }, why: 'The bus reached the far homes. It has further to go now, so a few more people were still on their way at nine.' },
      sh ? { id: 'farshuttle', title: 'The shuttle visits the far homes', text: 'The shuttle leaves the hospital road and runs to the far homes.', spot: [18, 17.4], d: { access: 1, safe: -1 }, shuttle: 'far', why: 'The shuttle reached the far homes. It is one small shuttle, so people on the hospital road walked beside the cars again.' }
        : { id: 'roundbus', title: 'Every second bus goes round by the far homes', text: 'Half of the buses take the long road.', spot: [22, 15], d: { access: 1, poll: 1 }, why: 'Half of the buses reached the far homes. They drove much further, so there was more pollution.' },
    ],
  };
  return all[goal];
}
export function apply(base, change) { const o = { ...base }; if (!change) return o; for (const [k, v] of Object.entries(change.d)) o[k] = k === 'poll' ? clamp(o[k] + v, 0, 3) : clamp(o[k] + v, 0, 10); return o; }
export const tenWords = (n) => `${n} of every 10`;
// what Florence reports about the four rows after the second Monday
export function whatChanged(a, b) { return CHECKS.map((c) => { const was = c.id === 'poll' ? `“${POLL[a.poll].toLowerCase()}”` : tenWords(a[c.id]), now = c.id === 'poll' ? `“${POLL[b.poll].toLowerCase()}”` : tenWords(b[c.id]);
  return a[c.id] === b[c.id] ? `${c.name} stayed at ${was}.` : `${c.name} was ${was}, and is now ${now}.`; }); }

// ---- the concert ---------------------------------------------------------------------------------------------------------------------------
// The three things at the park gate, each with its settings. Setting 0 is the Monday plan.
export const BOARD = ['Monday route, a bus every ten minutes', 'Monday route, a bus every three minutes', 'Straight to the far homes and back, a bus every three minutes'];
export const POSTS = ['The park road is open to cars', 'The park road is closed to cars for the evening'];
export const SHUTTLE = ['The shuttles stay parked', 'The shuttles carry anyone in the queue', 'The shuttles take people who cannot walk far'];
export const NIGHT_CHECKS = [{ id: 'home', name: 'Home by eleven' }, { id: 'poll', name: 'Pollution' }, { id: 'safe', name: 'Safe journeys' }, { id: 'access', name: 'Every neighbourhood' }];
// One night. set is { board, posts, shuttle }. Each figure in a row of ten stands for 200 of the 2,000 people.
export function night(set, rec) {
  const dark = shuttleByNight(rec), shuttle = dark ? set.shuttle : 0, far = !!rec.route.servesFarHomes, closed = set.posts === 1;
  const buses = closed ? set.board : Math.min(set.board, 1);                       // behind the cars, more buses only help a little
  const home = clamp(7 + buses + (closed ? 1 : 0), 0, 10);
  const poll = clamp(3 - (closed ? 2 : 0) + (set.board === 1 ? 1 : 0), 0, 3);
  const safe = clamp((closed ? 9 : 6) + (shuttle === 2 ? 1 : 0), 0, 10);
  const access = clamp((far || set.board === 2 ? 8 : 6) - (set.board === 2 ? 1 : 0) + (set.board === 2 && closed ? 1 : 0) + (shuttle === 2 ? 1 : 0) - (closed && shuttle !== 2 ? 1 : 0), 0, 10);
  return { home, poll, safe, access, waiting: (10 - home) * 200, clock: home === 10 ? (set.board === 2 ? [9, 40] : [10, 20]) : [11, 0], shuttle, dark };
}
// what Florence reports about one night: only what happened, in the order buses, road, shuttles
export function nightReport(set, rec, r) {
  const closed = set.posts === 1, out = [];
  out.push(r.home === 10 ? `All 2,000 people were on their way home by ${r.clock[0] === 9 ? 'twenty to ten' : 'twenty past ten'}.` : `At eleven o'clock, ${r.waiting.toLocaleString('en-GB')} people were still waiting to go home.`);
  if (set.board === 0) out.push('A bus came every ten minutes, by way of the dark offices.');
  if (set.board === 1) out.push(closed ? 'A bus came every three minutes, but each one went round by the dark offices, and their engines made more pollution.' : 'More buses came, but they waited behind the cars with their engines running.');
  if (set.board === 2) out.push(closed ? 'The buses went straight to the far homes and came back for more people. No bus went to the hospital side.' : 'The buses were set to go straight to the far homes, but they waited behind the cars. No bus went to the hospital side.');
  out.push(closed ? 'With the posts up, people walked along the road. Cars waited two streets away, which was too far for people who cannot walk far.' : 'Cars that came to collect people filled the park road, and people walked between them.');
  if (set.shuttle > 0 && !r.dark) out.push('The shuttle has not passed its test in the dark, so the shuttles stayed parked.');
  else if (set.shuttle === 1) out.push('One shuttle has eight seats. The shuttles carried 40 people from the queue, and the people who cannot walk far still waited.');
  else if (set.shuttle === 2) out.push('The shuttles took people who cannot walk far to their own doors. The queue was no shorter for it.');
  else out.push('The shuttles stayed parked.');
  return out;
}
