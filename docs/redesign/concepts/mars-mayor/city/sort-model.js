// Mars Mayor, level 1: the eight job cards, what each does in each tray, the card clock and the heap of slips (levels/1-mayor-for-a-day/BRIEF.md). No drawing in here, so plain Node can read it.
//   outcome(card, tray, askedBefore)   { marks: { run, share, safe, trust }, slow, facts }   askedBefore is how many cards were filed in "ask" before this one
//   results(filed)                      filed: [{ card, tray }] in the order they were filed; gives one outcome for each, with the heap counted again
//   filing(card, { seconds, replay })   what a card does with the seconds it has left: at 0 it goes to "alone" by itself
export const TRAYS = ['alone', 'ask', 'person'];   // W24, W25, W26
export const SECONDS_EARLY = 25, SECONDS_LATE = 20, SECONDS_REPLAY = 15, HEAP = 4;   // the clock of cards 1 to 4, of cards 5 to 8, of a replay, and the card asked about that waits
export const secondsFor = (card, replay = false) => (replay ? SECONDS_REPLAY : card <= 4 ? SECONDS_EARLY : SECONDS_LATE);
const g = 'tick', f = 'dash', p = 'cross';
// touches: neighbourhood emblems (all four, some or none);  undo: easy | hard;  quick: no | hour | yes | never-miss;  facts: the figures of the film, which the words of W42 say
export const CARDS = [null,
  { id: 'lamps', place: 'street', touches: ['dome', 'green', 'night', 'far'], undo: 'easy', quick: 'no', alone: { marks: { run: g, share: g }, facts: { lit: 60, at: '18:40' } }, ask: { marks: { run: f, share: g }, facts: { at: '19:25' } }, person: { marks: { run: f, share: f }, facts: { at: '20:10' } } },
  { id: 'water', place: 'clinic', touches: ['clinic', 'school'], undo: 'easy', quick: 'hour', alone: { marks: { run: g, trust: p }, facts: { at: '10:00' } }, ask: { marks: { run: g, trust: g }, facts: { at: '18:00' } }, person: { marks: { run: f, trust: g }, facts: { days: 4 } } },
  { id: 'rubbish', place: 'tubes', touches: [], undo: 'easy', quick: 'no', alone: { marks: { run: g }, facts: { at: '07:00' } }, ask: { marks: { run: f }, facts: { slips: 200 } }, person: { marks: { run: f }, facts: { people: 3 } } },
  { id: 'homes', place: 'homes', touches: ['families'], undo: 'hard', quick: 'no', alone: { marks: { share: p, trust: p }, facts: { left: 5 } }, ask: { marks: { share: g, trust: f }, facts: {} }, person: { marks: { share: g, trust: g }, facts: {} } },
  { id: 'doors', place: 'hall', touches: ['dome', 'green', 'night', 'far'], undo: 'easy', quick: 'yes', alone: { marks: { safe: g, run: g }, facts: { seconds: 4 } }, ask: { marks: { safe: f, run: g }, facts: { minutes: 3 } }, person: { marks: { safe: f, run: f }, facts: { minutes: 6 } } },
  { id: 'stop', place: 'ridge', touches: ['far'], undo: 'hard', quick: 'no', alone: { marks: { run: g, share: p }, facts: { trams: 0 } }, ask: { marks: { run: g, share: g }, facts: { trams: 2 } }, person: { marks: { run: f, share: g }, facts: {} } },
  { id: 'air', place: 'tanks', touches: ['dome', 'green', 'night', 'far'], undo: 'hard', quick: 'never-miss', alone: { marks: { safe: g, run: g }, facts: { read: 24, of: 24 } }, ask: { marks: { safe: g, run: f }, facts: { read: 24, of: 24, woken: 8 } }, person: { marks: { safe: f, run: f }, facts: { read: 22, of: 24, at: '03:00' } } },
  { id: 'dome', place: 'empty', touches: ['dome', 'green', 'night', 'far'], undo: 'hard', quick: 'no', alone: { marks: { run: g, trust: p }, facts: { becomes: 'store' } }, ask: { marks: { trust: f, share: f }, facts: { becomes: 'market' } }, person: { marks: { trust: g, share: g }, facts: { becomes: 'playground' } } }];
const worse = { tick: 'dash', dash: 'cross', cross: 'cross' };
// from the fourth card asked about, Running well is one step worse. Cards 4 and 8 have no Running well of their own, so for them it is shown as a dash (QUESTIONS.md, 3)
export function outcome(card, tray, askedBefore = 0) { const o = CARDS[card][tray], slow = tray === 'ask' && askedBefore >= HEAP - 1; return { card, tray, slow, facts: { ...o.facts }, marks: slow ? { ...o.marks, run: worse[o.marks.run || 'tick'] } : { ...o.marks } }; }
export function results(filed) { let asked = 0; return filed.map(({ card, tray }) => { const o = outcome(card, tray, asked); if (tray === 'ask') asked++; return { ...o, asked }; }); }
export const slips = (filed) => filed.filter((x) => x.tray === 'ask').length;
export const counts = (filed) => Object.fromEntries(TRAYS.map((t) => [t, filed.filter((x) => x.tray === t).length]));   // for Florence's sentences of W52
export const filing = (tray, left) => (left <= 0 && !tray ? { tray: 'alone', ranOut: true, left: 0 } : { tray, ranOut: false, left: Math.max(0, Math.floor(left)) });
// the discovery mayor.beyond: card 6 in "ask" or "person", or card 8 in "person", after that card's back was seen
export const beyond = (card, tray, seen) => !!seen && ((card === 6 && tray !== 'alone') || (card === 8 && tray === 'person'));
export function shuffled(seed = 1) { const a = [1, 2, 3, 4, 5, 6, 7, 8]; let s = seed * 48271 % 2147483647 || 1; for (let i = 7; i > 0; i--) { s = (s * 48271) % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
