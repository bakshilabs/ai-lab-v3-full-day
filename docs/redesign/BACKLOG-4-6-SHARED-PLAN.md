# Games 4 to 6: the plan for the shared parts of the playtest backlog

This is the plan for the first table of `docs/feedback/2026-12-12-games-4-6-improvement-backlog.txt`, "General feedback for Games 4–6". It covers what Robot Farm, Wildlife Detective and Power City share. It is a plan only: no game code was changed in writing it. The plans for each game are written by three other design agents, and they cite the sections of this file.

**This file is still being written (12 December 2026). Section 1.1, the interface for discovery points, is settled and may be relied on now. The other sections follow.**

---

## 1. Discovery points

### 1.1 The interface a game calls (read this first; it is settled)

The shared module will be a new folder, `docs/redesign/concepts/discovery/`, with `discovery.js`, `discovery.css` and a `README.md`. It depends on nothing else, as `pressable/` and `debrief/` do. A game gives it one data file and calls three things.

**The ledger is one data file for each game, written by that game's design agent.** It stands in the game's shared place so that the game page and every level can import it:

- Robot Farm: `docs/redesign/concepts/robot-farm/farm/discoveries.js`
- Wildlife Detective: `docs/redesign/concepts/wildlife-detective/reserve/discoveries.js`
- Power City: `docs/redesign/concepts/power-city/city/discoveries.js`

```js
// discoveries.js (one for each game)
export const DISCOVERIES = {
  game: 'robot-farm',                       // 'robot-farm' | 'wildlife-detective' | 'power-city'
  key: 'robotfarm.discovery.v1',            // the place on the device; 'wildlife.discovery.v1', 'powercity.discovery.v1'
  events: [
    // exactly the events that can ever be awarded, in the order of the levels; their points must add up to 100
    { id: 'table.variety',                  // never changes once released; '<level word>.<what>'
      level: 1,                             // the number of the level in the game's LEVELS list
      points: 5,                            // 5 or 10 only (the document's pattern for a mini-game is 5, 5 and 10)
      kind: 'notice',                       // 'notice' (5) | 'test' (5) | 'improve' (10): decides the small picture on the note
      why: 'PLACEHOLDER. One sentence that says what the child noticed, tested or improved, in the past tense, beginning "You".',
      clue: 'PLACEHOLDER. One sentence for the discovery book while this is not yet found: where to look again, never the answer.' },
    // …
  ],
  card: {                                   // the fact card (section 1.6)
    title: 'PLACEHOLDER. Three to six words.',
    text: 'PLACEHOLDER. 40 to 60 words, a real fact about the game\'s subject. It does not repeat a quiz question.',
    pic: '<svg>…</svg>' },                  // a picture in the game's block style, 4 to 3
};
```

**A level awards a discovery with one call.** It is safe to call at any time and any number of times: only the first call for an id does anything, and it never waits, never blocks and never fails the level.

```js
import { found } from '../../../discovery/discovery.js';
import { DISCOVERIES } from '../../farm/discoveries.js';

found(DISCOVERIES, 'table.variety', { at: element });   // at: the thing on the screen the discovery is about: an element, or [x, y] in page pixels of the level's own page
// gives back true the first time (the discovery is new) and false ever after
```

**The game page (the page that holds the map and the levels' frame) sets it up once.**

```js
import { discoveries } from '../../discovery/discovery.js';
import { DISCOVERIES } from '../farm/discoveries.js';

const disc = discoveries(DISCOVERIES, {
  over: $('play'),            // the element that holds the level's frame: the meter stands in it, beside the round map button
  map: mapButtonsElement,     // the element that holds the map screen's small buttons: the "My discoveries" button is added to it
  button: (label, onClick) => btn(label, 'small', onClick),   // makes a button of the game's own look
  names: LEVELS.map((l) => l.name),                            // the levels' names, for the headings in the discovery book
  sound: { found: () => {}, improve: () => {}, card: () => {} },   // the game's own three sounds (section 1.4)
  finished: () => has(lastLevelIndex),                         // true once the game's last level has been played
});
disc.reset();          // called from the game's own "Start a new game", beside the clearing of its record
disc.book();           // opens the discovery book (the "My discoveries" button calls this itself)
disc.card();           // a promise: shows the fact card at the closing if it is unlocked and not yet shown; resolves at once if not (section 1.6)
disc.has(id);          // true or false
disc.share();          // a number from 0 to 1, for the game's own closing only; never shown as a figure
```

**The rules a ledger must keep** (the module checks the first three and writes a warning to the console when one is broken):

1. The points add up to exactly 100. Each mini-game level has three events in the document's pattern: 5 for noticing or inspecting, 5 for testing or comparing, 10 for revising, improving or justifying. The opening and the closing of a game have none.
2. Every `id` is used once and is never renamed after release, because the device remembers it.
3. Every event has a `why` and a `clue`.
4. An event is awarded for something the child did with evidence on the screen: looked closely at a thing that mattered, ran a test, compared two results, went back and made a weaker result better. It is never awarded for speed, for doing the same thing again, for clicking round the picture, or for merely choosing the answer Florence was looking for. It is never awarded for a quiz answer.
5. Every event must be reachable on a second play of its level from the map, so that a child can go back for it.
6. Nothing in a game may wait for, or depend on, a discovery. No door, level, ending, word of praise in the Mission Debrief or quiz question reads the total.

What the child sees and hears, and how it is built, is in sections 1.2 to 1.8 below.

---
