# Discoveries: the shared module for Florence's discovery glass

This folder carries out section 1 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md` (12 December 2026) for Robot Farm, Wildlife Detective and Power City. It was built by an Opus builder from that plan without design decisions of its own. Like `../pressable/` and `../debrief/`, it depends on nothing else: without a game's own sounds it loads the level kit's sounds (`../level-kit/sound.js`) the first time a sound is wanted, and it is silent if the kit is not there.

**Changed on 27 December 2026 (`docs/redesign/PART-2-SHARED-PLAN.md`, section 1.7).** These five points win over everything below that says otherwise, the copy of section 1.1 included.

1. There is no fact card. The fact is on the back of the mission's postcard (`../explorer/reveal.js`). `factCard()` shows nothing and answers `'retired'`, so that a closing that still calls it goes straight on.
2. There is no face-down card, no sentence about one, and no answer `'closed'`. The words `cardNotFinished`, `cardNeedsMore`, `cardNeedsBoth`, `keepCard` and `closedCard` are gone. A ledger that still has them is not harmed.
3. The book lists only what was found. A discovery that is still open is not in it, and nothing says how many remain. A ledger's `clue` and `card` are no longer read.
4. The book is opened from "My Discoveries" (`myDiscoveries()` in `../explorer/reveal.js`). Give `names` for its headings; without them a level has no heading.
5. While a creative play is open (`<body data-creating>`, set by `../explorer/creative.js`), `found()` awards nothing and gives back `false`.

The files:

- `discovery.js` gives `glass()`, `found()` and `discoveries()`, and `WORDS`, the module's own words (all placeholders or working names until the Sonnet writer's words are in; see `NEW-WORDS.md`).
- `discovery.css` is the look of the glass, the award, the slip and the book. A page loads it after `docs/redesign/ui/tokens.css`.
- `demo.html` is a page with the kit's band, a plain picture above it and buttons that call `found()` for a sample ledger of fifteen events. It takes `?disc=none`, `?disc=75` or `?disc=all`, `?finished=1` (the game's last level counts as played) and `?slip=right`.
- `shots.mjs` takes the pictures of section 1.8 from the demo, runs that section's checks and makes `pictures/sheet.jpg`. Run it with `node docs/redesign/concepts/discovery/shots.mjs` (or with a picture number, to take one picture as a test).
- `NEW-WORDS.md` lists every word the module shows, for the Sonnet writer.

**Games of chapter 2 (games 7 to 12; added 14 December 2026).** The module needs no change for them: it never reads a game's name or order, only the ledger it is given. A game of chapter 2 uses it exactly as below, with its ledger in its own shared place, a `game` name of its own and a `key` of its own, as its direction gives them:

| Game | Ledger | `game` | `key` | Its id on the world map |
|---|---|---|---|---|
| 7 Festival Frenzy | `festival-frenzy/ground/discoveries.js` | `'festival-frenzy'` | `'festival.discovery.v1'` | `fest` |
| 8 Impossible Inventions | `impossible-inventions/yard/discoveries.js` | `'impossible-inventions'` | `'inventions.discovery.v1'` | `inv` |
| 9 Operation Surprise | `operation-surprise/house/discoveries.js` | `'operation-surprise'` | `'opsurprise.discovery.v1'` | `surp` |
| 10 Smart Port | `smart-port/port/discoveries.js` | `'smart-port'` | `'smartport.discovery.v1'` | `port` |
| 11 Rescue Crew | `rescue-crew/valley/discoveries.js` | `'rescue-crew'` | `'rescuecrew.discovery.v1'` | `resc` |
| 12 Rocket Base | `rocket-base/base/discoveries.js` | `'rocket-base'` | `'rocketbase.discovery.v1'` | `rock` |

The `game` names follow the pattern of chapter 1 (the game's folder name); the directions give the folders and keys but not the `game` name, which is only used in the module's warnings. The discovery glass and the world map do not depend on each other: the title beat (`../world/title.js`) hides the glass while the title shows, and the world map of chapter 2 is described in `../world/README.md` ("Chapter 2"). The discoveries of a game are kept apart from its record and from its list of finished steps, which is what the world map reads (`festival.game.v1` and so on).

The interface below is section 1.1 of the plan, word for word. The notes after it say how the built module reads the few points that the plan leaves open.

---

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

**A level does two things.** It shows the discovery glass once, when it starts, and it awards a discovery with one call. Both are safe to call at any time and any number of times. `found()` does something only the first time it is called for an id, and it never waits, never blocks and never fails the level.

```js
import { glass, found } from '../../../discovery/discovery.js';
import { DISCOVERIES } from '../../farm/discoveries.js';

glass(DISCOVERIES);                                      // once, after the level's page is built: the glass appears in Florence's band (section 1.2)
found(DISCOVERIES, 'table.variety', { at: element });    // at: the thing on the screen the discovery is about: an element, or [x, y] in page pixels of the level's own page
// found() gives back true the first time (the discovery is new) and false ever after
```

**The closing level shows the fact card** after the three questions and before its farewell:

```js
import { factCard } from '../../../discovery/discovery.js';
await factCard(DISCOVERIES, { finished: true, button: (label, onClick) => btn(label, 'sun', onClick) });
// resolves at once, showing nothing, when the card is not unlocked or has been shown before (section 1.6)
```

**The game page (the page that holds the map and the levels' frame) sets it up once.**

```js
import { discoveries } from '../../discovery/discovery.js';
import { DISCOVERIES } from '../farm/discoveries.js';

const disc = discoveries(DISCOVERIES, {
  map: mapButtonsElement,     // the element that holds the map screen's small buttons: the "My discoveries" button is added to it
  button: (label, kind, onClick) => btn(label, kind === 'sun' ? 'sun' : 'small', onClick),   // makes a button of the game's own look
  names: LEVELS.map((l) => l.name),              // the levels' names, for the headings in the discovery book
  finished: () => has(lastLevelIndex),           // true once the game's last level has been played
});
disc.refresh();        // called each time the map is shown: the glass in the map's band is drawn again from the device, and the fact card arrives if it has just been unlocked
disc.reset();          // called from the game's own "Start a new game", beside the clearing of its record
disc.book();           // opens the discovery book (the "My discoveries" button calls this itself)
disc.has(id);          // true or false
disc.share();          // a number from 0 to 1, for checking only; never shown as a figure
```

A game may pass its own three sounds to `glass()`, `factCard()` and `discoveries()` as `sound: { found, improve, card }`. Without them the module plays the level kit's sounds (section 1.3).

**The rules a ledger must keep** (the module checks the first three and writes a warning to the console when one is broken):

1. The points add up to exactly 100. Each mini-game level has three events in the document's pattern: 5 for noticing or inspecting, 5 for testing or comparing, 10 for revising, improving or justifying. The opening and the closing of a game have none.
2. Every `id` is used once and is never renamed after release, because the device remembers it.
3. Every event has a `why` and a `clue`.
4. An event is awarded for something the child did with evidence on the screen: looked closely at a thing that mattered, ran a test, compared two results, went back and made a weaker result better. It is never awarded for speed, for doing the same thing again, for clicking round the picture, or for merely choosing the answer Florence was looking for. It is never awarded for a quiz answer.
5. Every event must be reachable on a second play of its level from the map, so that a child can go back for it.
6. Nothing in a game may wait for, or depend on, a discovery. No door, level, ending, word of praise in the Mission Debrief or quiz question reads the total.

What the child sees and hears, and how it is built, is in sections 1.2 to 1.8 below.

---

## How the built module reads the open points

- **Loading.** A page loads `discovery.css` and imports from `discovery.js`. The ring, the flying dot, the slip, the book and the card are put inside the kit's page element (`.ui`) when there is one, because the kit's design tokens and buttons apply only inside it; otherwise they go into `body`.
- **The glass's place.** `glass()` puts the glass into the first element with the class `band` on the page (or into `band`, if the call passes one). On the game page, `disc.refresh()` does the same for the map's band, if the map has one; a game whose map has no `.band` passes its band as `band` to `discoveries()`.
- **Levels in the book.** An event's `level` is its index in the game's `LEVELS` list, and the book's heading for it is `names[level]`. The levels are laid in two columns in order, the first half (rounded up) on the left; the place of the fact card stands under the right-hand column.
- **The size of the book.** Section 1.5 asks for a sheet at most 500 pixels high. With sentences of two lines, a column of three levels needs about 560 pixels, so the sheet grows to fit its words, and scrolls only if the window itself is too small (clear words come before the space they sit in, owner 1 December 2026). With sentences of one line it stays under 500.
- **The fact card's size.** The card is 520 pixels wide. Its picture is 4 to 3 and at most 363 pixels high, and less on a short window (the height of the window less 390 pixels), so that the whole card fits at 1280 by 720. A card that tall does not fit in the picture above the band, so it is centred in the window, over the band.
- **The fact card's place (21 December 2026).** The card and the shade behind it stand in the picture above Florence's band and never cover any part of the band. The module measures the top of the kit's band (`.band`; each game's band has its own height), makes the shade end there and centres the card in that room. The picture's height is then the room less 390 pixels (at most 363). If the card is still taller than the room, the whole card is made smaller in step, never below 0.8 of its size so that its words stay at 14 pixels or more, and anything still too tall scrolls inside the shade. A band that is hidden, or not in the lower part of the window, leaves the whole window as the room. It is measured again when the window or the band changes size.
- **The card in the book.** Pressing the unlocked card in the book opens it large with the same "Keep the card" button, which closes it and shows the book again.
- **When the sound plays.** The award's two notes (and the chime for `improve`) play when the flying dot reaches the glass and the glass pops; with no `at`, or with reduced motion, they play at once. The slip rises at the same moment as the ring and the dot start.
- **`factCard()`'s answer.** It gives back `'closed'` only when the closing passes `finished: true`, the rim is under three quarters, and Florence's sentence has not been said before (`told`); it then records `told`. The level says `WORDS.closedCard` (or the ledger's own `words.closedCard`). In every other case without a card it gives back `'none'`.
- **"Keep the card" is the next press.** The module gives it the class `next`, which the level kit's watcher turns into the turning outline.
- **Words.** Each ledger may carry `words: { … }` with any of the keys of `WORDS`, to replace the module's words for that game. Otherwise the module's `WORDS` are used.
- **For checking only.** `?disc=none`, `?disc=75` and `?disc=all` never write to the device. `?disc=75` adds events in the ledger's order until at least 75 is reached; with the usual pattern of 5, 5 and 10 that is 80. `window.discovery` gives `got()` (a list of ids), `share()` and `last` (`{ id, at }`, with `at` in milliseconds).

## What was checked

`shots.mjs` takes the eight pictures of section 1.8 at 1280 by 720 and the first five again at 1366 by 768, and checks in each that nothing the module drew shows a figure, that nothing that cannot be pressed is yellow, that the glass has no outline box, that the glass does not touch Florence's words, that the slip covers no button, and that every word is at least 14 pixels. It also calls `found()` twice for one id and checks that there is one award.
