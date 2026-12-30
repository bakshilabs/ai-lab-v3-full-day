// Landing Pads: the rules of BRIEF.md as plain data and sums, with no three.js, so that a Node script can check them.
// Every sentence a child reads here is copied word for word from the brief. All of them are placeholders.

// The four neighbourhoods. `at` is where their group of three large figures stands; `depot` is their walk to the Depot in minutes.
// `the` is the name inside a sentence, `The` at its start, and `have` the verb that goes with it ("The Hill Homes now have", "Old Town now has").
export const HOODS = [
  { id: 'hill', name: 'Hill Homes', the: 'the Hill Homes', The: 'The Hill Homes', have: 'have', at: [-69, 3, -30], depot: 12 },
  { id: 'west', name: 'West Homes', the: 'the West Homes', The: 'The West Homes', have: 'have', at: [-63, 0, 30], depot: 12 },
  { id: 'lake', name: 'Lakeside Homes', the: 'the Lakeside Homes', The: 'The Lakeside Homes', have: 'have', at: [30, 0, -45], depot: 8 },
  { id: 'old', name: 'Old Town', the: 'Old Town', The: 'Old Town', have: 'has', at: [48, 0, 30], depot: 3 },
];
export const HOOD = Object.fromEntries(HOODS.map((h) => [h.id, h]));

// The eight sites (DIRECTION.md section 4) and the walks from each, in minutes, exactly as in the brief's table. Site 7 serves two neighbourhoods;
// Old Town is listed first because that is the order of Florence's example sentence.
export const SITES = [null,
  { n: 1, name: 'Hill Top green', at: [-57, 9, -33], serves: { hill: 1 } },
  { n: 2, name: 'School roof', at: [-33, 7, 12], serves: { west: 1 } },
  { n: 3, name: 'West Homes green', at: [-54, 0, 27], serves: { west: 2 } },
  { n: 4, name: 'The meadow', at: [39, 0, 15], serves: { old: 2 } },
  { n: 5, name: 'Lake jetty', at: [39, 0.5, -33], serves: { lake: 1 } },
  { n: 6, name: 'Lakeside green', at: [42, 0, -45], serves: { lake: 2 } },
  { n: 7, name: 'Market Hall roof', at: [39, 6, 6], serves: { old: 2, lake: 6 } },
  { n: 8, name: 'Old Town lane', at: [54, 0, 27], serves: { old: 1 } },
];
export const LOUD = [2, 8], UNSAFE = [4, 5];
export const SHORT = 3;

// The walk of every neighbourhood: the nearest of the Depot and the pads that serve it. `sites` is a list of site numbers (0 or missing for a pad in the tray).
// On market day (game/PART-2-PLAN.md, section 5.2, stage 3) collecting at the Depot takes 10 minutes longer for everyone: 22, 22, 18 and 13 minutes.
export const MARKET_MORE = 10;
export function walks(sites, market = false) {
  const w = {}; for (const h of HOODS) w[h.id] = { n: h.depot + (market ? MARKET_MORE : 0), from: 0 };
  for (const s of sites) { const site = SITES[s]; if (!site) continue; for (const [id, n] of Object.entries(site.serves)) if (n < w[id].n) w[id] = { n, from: s }; }
  return w;
}
export const minutes = (n) => `${n} ${n === 1 ? 'minute' : 'minutes'}`;
// the words on the sign above a group, after its name and the small walking figure: "12 minutes' walk"
export const walkWords = (n) => `${n} ${n === 1 ? "minute's" : "minutes'"} walk`;

// What Florence says when a pad is placed on `site`, given the walks before and after.
export function placeSentence(site, before, after) {
  const better = Object.keys(SITES[site].serves).filter((id) => after[id].n < before[id].n);
  if (!better.length) return 'That does not make anybody\'s walk shorter.';
  const [a, ...rest] = better.map((id) => HOOD[id]);
  return `${a.The} now ${a.have} a walk of ${minutes(after[a.id].n)}${rest.map((h) => `, and ${h.the} a walk of ${minutes(after[h.id].n)}`).join('')}.`;
}

// What Florence says after the parcels of a pad have arrived.
export const SENT = {
  2: 'The parcels arrived, but the school could not hear its lesson.',
  8: 'The parcels arrived, but it was very loud by the windows of Old Town.',
  4: 'The parcels arrived, but an aeroplane had to climb away.',
  5: 'The parcels arrived, but the herons were frightened away.',
};
export const sentWords = (site) => SENT[site] || 'The parcels arrived, and nobody was disturbed.';

// The speech signs of the events, and who says them
export const SPEECH = {
  2: { who: 'teacher', text: 'We cannot hear the lesson.' },
  8: { who: 'old', text: 'It is too loud by our windows.' },
  4: { who: 'pilot', text: 'I had to climb away. A drone was in my way.' },
  5: { who: 'ranger', text: 'The herons have left their nests.' },
};

const joinAnd = (list) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`);
export const siteList = (sites) => joinAnd(sites.map((s) => SITES[s].name));

// The three result rows for three placed sites. mark: 'g' tick, 'f' dash, 'p' cross.
export function results(sites, market = false) {
  const w = walks(sites, market), long = HOODS.filter((h) => w[h.id].n > SHORT), most = Math.max(...HOODS.map((h) => w[h.id].n));
  const walk = { check: 'Short walk', walks: HOODS.map((h) => ({ id: h.id, name: h.name, n: w[h.id].n, long: w[h.id].n > SHORT })) };
  if (!long.length) Object.assign(walk, { text: 'Every neighbourhood has a walk of 3 minutes or less.', mark: 'g' });
  else if (long.length === 1) Object.assign(walk, { text: `The people of ${long[0].the} must walk ${w[long[0].id].n} minutes for a parcel.`, mark: most <= 7 ? 'f' : 'p' });
  else Object.assign(walk, { text: `The people of ${joinAnd(long.map((h) => h.the))} must walk more than 3 minutes for a parcel.`, mark: most <= 7 ? 'f' : 'p' });
  const loud = LOUD.filter((s) => sites.includes(s)), unsafe = UNSAFE.filter((s) => sites.includes(s));
  const quiet = { check: 'Quiet', loud, mark: loud.length ? 'p' : 'g',
    text: loud.length ? loud.map((s) => (s === 2 ? 'The school could not hear its lesson.' : 'Old Town had drones landing by its windows.')).join(' ') : 'Nobody was disturbed by the noise.' };
  const safe = { check: 'Safe sky', unsafe, mark: unsafe.length ? 'p' : 'g',
    text: unsafe.length ? unsafe.map((s) => (s === 4 ? 'An aeroplane had to climb away from a drone over the meadow.' : 'The herons were frightened off their nests.')).join(' ') : 'The drones got in nobody\'s way, and nothing got in theirs.' };
  return { walk, quiet, safe, allGood: walk.mark === 'g' && quiet.mark === 'g' && safe.mark === 'g' };
}
export const MARKET_BEST = 'Your pads are quiet and safe. With three pads, one neighbourhood has a longer walk on market day. People must decide who that is, and you have decided.';   // game/PART-2-WORDS-WRITTEN.md, L-market-best
export function resultSay(sites, market = false) {
  const r = results(sites, market);
  if (r.allGood) return ['Every neighbourhood has a short walk, and the pads are quiet and safe. You decided where drones may land. That is a decision for people.'];
  if (market && r.quiet.mark === 'g' && r.safe.mark === 'g' && r.walk.mark === 'f') return [MARKET_BEST];
  const say = ['That is what happened with these pads. You can keep them, or move them and send the parcels again.'];
  if (sites.some((s) => s === 2 || s === 4 || s === 5)) say.push('A pad here means drones must always fly here.');
  return say;
}
export const ORDINALS = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth', 'Eleventh', 'Twelfth', 'Thirteenth', 'Fourteenth', 'Fifteenth', 'Sixteenth', 'Seventeenth', 'Eighteenth', 'Nineteenth', 'Twentieth'];
export const tryName = (i) => (i < ORDINALS.length ? `${ORDINALS[i]} try` : `Try number ${i + 1}`);
// the order in which the camera of `built` chooses the first of the child's pads
export const BUILT_ORDER = [1, 3, 6, 7, 2, 4, 5, 8];
