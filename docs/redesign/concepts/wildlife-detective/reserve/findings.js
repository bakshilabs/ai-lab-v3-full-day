// Wildlife Detective: the ten findings (BACKLOG-PLAN.md section 1.4). The ten cards that the child reasons with on the Case Board, kept in one file
// that every level and the game page read. The words of each card and its "not checked" form are moved unchanged from CARDS in
// levels/5-the-case-board/level.js (12 December 2026); the reasons of WEIGHS are the writer's C1 to C20 (WORDS-BACKLOG.md). Nothing here writes
// to the record: findings() reads the parts the levels already write.
//   FINDINGS                  the ten cards, in the order of the chain (BACKLOG-PLAN.md 1.2)
//   findings(rec)             the ten cards for this child, each with state 'found' | 'open' | 'later' and the form that state uses
//   fromLevel(rec, part)      the cards that the level which writes `part` hands over
//   WEIGHS                    what each card's found form says about each theory: 1 fits, -1 does not fit, 0 says nothing (8.2)
//   reasonFor(card, theory)   the one plain sentence shown under a card after the child's pin (8.3)
//   weighBoard(pins, cards)   the heights of the three theories from the child's pins, by the rule of 8.3

export const LEVEL_NAMES = ['The Quiet River', 'Night Cameras', 'Follow Ripple', 'Rain on the River', 'The Whole Picture', 'The Case Board', 'The Rescue Plan', 'The River at Dawn'];
export const LEVEL_OF = { quiet: 0, cameras: 1, ripple: 2, water: 3, picture: 4 };
export const LEVEL_IDS = ['0-the-quiet-river', '1-night-cameras', '2-follow-ripple', '3-rain-on-the-river', '4-the-whole-picture'];
export const THEORY_IDS = ['hunter', 'pipe', 'weed'];
export const THEORY_NAME = { hunter: 'hunter', pipe: 'pipe', weed: 'carpet weed' };

// what the child actually did, from the record (moved from FOUND in the Case Board, which counts the same things)
export function checks(rec) { rec = rec && typeof rec === 'object' ? rec : {};
  const cam = rec.cameras || {}, seen = new Set(Array.isArray(cam.visited) ? cam.visited : []), photo = (n) => (Array.isArray(cam.photos) ? cam.photos.find((p) => p && p.n === n) : null) || {};
  const water = rec.water || {}, sampled = Array.isArray(water.sampled) ? water.sampled : [];
  return {
    mink: seen.has('footbridge') || photo(2).truth === 'mink',
    branch: seen.has('jetty') || seen.has('anglersJetty') || photo(3).truth === 'branch',
    pipe: sampled.includes('S2'),
    pool: sampled.includes('S4'),
    lifted: !!(water.buoy3 && water.buoy3.lifted),
  }; }

// the ten cards. found: the card's words when the child did what it needs; open: its "not checked" form (null when it is always found).
// pic names a small picture in reserve/finding-pics.js; part is the record's part of the level that hands the card over.
export const FINDINGS = [
  { n: 10, part: 'quiet', place: 'anglersJetty', kind: "The angler's word", who: 'angler',
    found: { pic: '10', text: 'No fish in the pool for two weeks. I still catch them above the bridge.', says: 'no fish have been in the pool for two weeks', fit: 'the angler has caught nothing for two weeks' }, open: null },
  { n: 1, part: 'cameras', place: 'upperRiffle', kind: 'A photograph', who: 'ranger',
    found: { pic: '1', text: 'Many fish live at the Upper Riffle.', says: 'many fish live at the Upper Riffle', fit: 'many fish live at the Upper Riffle' }, open: null },
  { n: 2, part: 'cameras', place: 'footbridge', kind: 'A photograph', who: 'ranger', need: 'mink',
    found: { pic: '2', text: 'A mink lives by the Footbridge.', says: 'a mink lives by the Footbridge', fit: 'a mink lives by the Footbridge' },
    open: { pic: '2alt', text: 'An animal like an otter lives by the Footbridge.', says: 'an animal like an otter lives by the Footbridge', fit: 'an animal like an otter lives by the Footbridge' } },
  { n: 3, part: 'cameras', place: 'kingfisherPool', kind: 'A photograph', who: 'ranger', need: 'branch',
    found: { pic: '3', text: 'The pike in the pool was a sunken branch.', says: 'the pike in the pool was a sunken branch', fit: 'the pike was a sunken branch' },
    open: { pic: '3alt', text: 'Spotter saw a long dark shape in the pool. We did not go to look.', says: 'Spotter saw a long dark shape in the pool', fit: 'Spotter saw a long dark shape in the pool' } },
  { n: 4, part: 'cameras', place: 'kingfisherPool', kind: 'A photograph', who: 'ranger',
    found: { pic: '4', text: "The pool's underwater camera is too dark to show any fish.", says: "the pool's underwater camera is too dark to show any fish", fit: "the pool's camera is too dark to show any fish" }, open: null },
  { n: 5, part: 'ripple', place: 'upperRiffle', kind: 'A postcard', who: 'ranger',
    found: { pic: '5', text: 'Ripple left the pool and now fishes at the Upper Riffle.', says: 'Ripple left the pool and now fishes at the Upper Riffle', fit: 'Ripple left' }, open: null },
  { n: 6, part: 'water', place: 'kingfisherPool', kind: 'A tube', who: 'scientist',
    found: { pic: '6', text: 'Kingfisher Pool has too little oxygen for fish.', says: 'Kingfisher Pool has too little oxygen for fish', fit: 'the oxygen is too little' }, open: null },
  { n: 7, part: 'water', place: 'oldPipe', kind: 'A strip', who: 'scientist', need: 'pipe',
    found: { pic: '7', text: 'The water below the Old Pipe is clean.', says: 'the water below the pipe is clean', fit: 'the water below the Old Pipe is clean' },
    open: { pic: '7alt', text: 'We did not test the water below the Old Pipe.', says: 'we did not test the water below the Old Pipe', fit: 'we did not test the water below the Old Pipe' } },
  { n: 8, part: 'water', place: 'kingfisherPool', kind: 'The buoy', who: 'scientist', need: 'lifted',
    found: { pic: '8', text: "Buoy 3's sensor was wrapped in weed.", says: "Buoy 3's sensor was wrapped in weed", fit: 'the buoy was wrapped in weed' },
    open: { pic: '8alt', text: 'Two samples disagree with Buoy 3.', says: 'two samples disagree with Buoy 3', fit: 'two samples disagree with Buoy 3' } },
  { n: 9, part: 'picture', place: 'kingfisherPool', kind: 'The air picture', who: 'ranger',
    found: { pic: '9', text: 'A green carpet covers the pool and is growing downstream.', says: 'a green carpet covers the pool and is growing downstream', fit: 'the green carpet is growing' }, open: null },
];
// the order of the chain on the case file sheet: two rows of five (1.7)
export const CHAIN = [10, 1, 2, 3, 4, 5, 6, 7, 8, 9];
export const BY_N = Object.fromEntries(FINDINGS.map((f) => [f.n, f]));

// the ten cards for this child, in the order of the chain
export function findings(rec) { rec = rec && typeof rec === 'object' ? rec : {}; const did = checks(rec);
  return CHAIN.map((n) => { const f = BY_N[n], played = rec[f.part] != null, ok = !f.need || did[f.need];
    const state = !played ? 'later' : (ok || !f.open ? 'found' : 'open'), form = state === 'open' ? f.open : f.found;
    return { n, part: f.part, level: LEVEL_OF[f.part], levelName: LEVEL_NAMES[LEVEL_OF[f.part]], place: f.place, kind: f.kind, who: f.who, state, alt: state === 'open',
      pic: form.pic, text: form.text, says: form.says, fit: form.fit }; }); }
// the cards that the level which writes `part` hands over (as the record now stands, so a level calls it after writing its part)
export const fromLevel = (rec, part) => findings(rec).filter((c) => c.part === part);
export const foundCount = (rec) => findings(rec).filter((c) => c.state === 'found').length;
// the newest found card: the last in the chain whose level has been played and that was found (for Florence's map sentence, K8)
export const newestFound = (rec) => { const f = findings(rec).filter((c) => c.state === 'found'); return f.length ? f[f.length - 1] : null; };

// ---- what each card says about each theory (8.2). Only a card's found form says anything; an open card weighs nothing anywhere. ----
export const WEIGHS = {
  1: { hunter: -1, pipe: 1, weed: 1 },
  2: { hunter: 1, pipe: 0, weed: 0 },
  3: { hunter: -1, pipe: 0, weed: 0 },
  4: { hunter: 0, pipe: 0, weed: 0 },
  5: { hunter: 0, pipe: 1, weed: 1 },
  6: { hunter: 0, pipe: 0, weed: 1 },
  7: { hunter: 0, pipe: -1, weed: 0 },
  8: { hunter: 0, pipe: 0, weed: 1 },
  9: { hunter: 0, pipe: 0, weed: 1 },
  10: { hunter: -1, pipe: 1, weed: 1 },
};
const NONE = { hunter: 0, pipe: 0, weed: 0 };
export const weighsOf = (card) => (!card || card.alt ? NONE : WEIGHS[card.n] || NONE);
// the fixed order in which Florence asks about pins against the table at the weighing (8.3, item 4)
export const ASK_ORDER = [7, 3, 1, 10, 6, 9, 5, 8, 2];

// the reason sentences, the writer's C1 to C20 (WORDS-BACKLOG.md section 8)
const REASON = {
  '1.hunter': 'A hunter would leave fewer fish everywhere, not plenty of fish upstream, so this does not fit the hunter theory.',
  '1.pipe': 'The animals moved to above both the pipe and the pool, so this fits the pipe theory, but it fits the carpet weed theory too.',
  '1.weed': 'The animals moved to above both the pipe and the pool, so this fits the carpet weed theory, but it fits the pipe theory too.',
  '2.hunter': 'A mink does hunt fish, so this fits the hunter theory.',
  '3.hunter': 'Spotter was very sure of a pike, but it was never a fish, so this does not fit the hunter theory.',
  '5.pipe': 'Ripple moved to above both the pipe and the pool, so this fits the pipe theory, but it fits the carpet weed theory too.',
  '5.weed': 'Ripple moved to above both the pipe and the pool, so this fits the carpet weed theory, but it fits the pipe theory too.',
  '6.weed': 'Weed that covers the water uses up its oxygen, so too little oxygen fits the carpet weed theory.',
  '7.pipe': 'The water below the pipe is clean, so the pipe is not making the water dirty, and this does not fit the pipe theory.',
  '8.weed': 'The weed had even reached the buoy, so this fits the carpet weed theory.',
  '9.weed': 'The carpet lies exactly over the pool, so this fits the carpet weed theory.',
  '10.hunter': 'A hunter would leave fewer fish everywhere, not plenty of fish above the bridge, so this does not fit the hunter theory.',
  '10.pipe': 'The fish live above both the pipe and the pool, so this fits the pipe theory, but it fits the carpet weed theory too.',
  '10.weed': 'The fish live above both the pipe and the pool, so this fits the carpet weed theory, but it fits the pipe theory too.',
};
const SAYS_NOTHING = {
  4: 'The pool camera is too dark to show a fish, so this card cannot tell us about any theory.',
  '2alt': 'Nobody went to see which animal this was, so this card cannot tell us about any theory.',
  '3alt': 'Nobody went to look at the long dark shape, so this card cannot tell us about any theory.',
  '7alt': 'The water below the pipe was not tested, so this card cannot tell us about any theory.',
  '8alt': 'Buoy 3 was not lifted out to look, so this card cannot tell us about any theory.',
};
// B6: the line beside a card's second thread, when it fits two theories
export const bothLine = (other) => `This card fits the ${THEORY_NAME[other]} theory too, so it counts for both.`;
// the reason for a card under a theory: the filled cell's sentence; the "says nothing" sentence for card 4 and every open card; C20 for a found card
// pinned under a theory it says nothing about
export function reasonFor(card, theory) { if (!card) return '';
  if (card.alt) return SAYS_NOTHING[`${card.n}alt`] || '';
  if (card.n === 4) return SAYS_NOTHING[4];
  return REASON[`${card.n}.${theory}`] || `This card does not tell us about the ${THEORY_NAME[theory]} theory.`; }
// how a pin stands against the table: 'agree' (the strip the child chose is what the card says), 'nothing' (the card says nothing about that theory),
// or 'against' (the child pinned it the other way)
export function pinStands(card, theory, strip) { const w = weighsOf(card)[theory] || 0; if (!w) return 'nothing'; return (w > 0) === (strip === 'fits') ? 'agree' : 'against'; }
// the other theory a card also fits, when it fits two (cards 1, 5 and 10 under the pipe or the carpet weed), else null
export function alsoFits(card, theory, strip) { if (pinStands(card, theory, strip) !== 'agree' || strip !== 'fits') return null; const w = weighsOf(card);
  const other = THEORY_IDS.find((t) => t !== theory && w[t] > 0); return other || null; }

// The board's heights (8.3). A pin that agrees with the table adds the card's whole row (so a card that fits two theories counts for both, and a
// card that fits the weed and the pipe also lets the hunter down where the table says so); a pin on a theory the card says nothing about weighs
// nothing; a pin against the table counts as the child pinned it, on that one theory only.
//   pins: { [n]: { theory, strip: 'fits' | 'not' } }   cards: { [n]: card } (the child's forms)
export function weighBoard(pins, cards) { const b = {}; for (const t of THEORY_IDS) b[t] = { up: 0, down: 0, net: 0, cards: [] };
  for (const [k, p] of Object.entries(pins || {})) { const n = +k, card = cards[n]; if (!p || !card) continue; const stands = pinStands(card, p.theory, p.strip);
    if (stands === 'nothing') { b[p.theory].cards.push({ n, dir: 0 }); continue; }
    if (stands === 'against') { const x = b[p.theory], d = p.strip === 'fits' ? 1 : -1; if (d > 0) x.up++; else x.down++; x.cards.push({ n, dir: d, against: true }); continue; }
    const w = weighsOf(card); for (const t of THEORY_IDS) { const d = w[t]; if (!d) continue; const x = b[t]; if (d > 0) x.up++; else x.down++; x.cards.push({ n, dir: d, via: t !== p.theory ? p.theory : null }); } }
  for (const t of THEORY_IDS) b[t].net = b[t].up - b[t].down; return b; }
