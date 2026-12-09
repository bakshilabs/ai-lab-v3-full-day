# The start page: a game that is part-way through

Written on 9 December 2026 by a design agent, after the owner said "close open items". It closes the open item that parts 2 to 6 on the start page show "Not started yet" while a game is part-way through.

## What is wrong

`progress()` in `games/ecotown/game/js/series.js` gives each of parts 2 to 6 one of three states: `done`, `started` or `new`. The state is `started` when `mods[id]` exists at all. For the new games nothing ever puts an entry there except `partsDone`, which marks finished games only. So a game that is part-way through has no entry and shows `LABEL.new`, "Not started yet".

## The decision

**No new words are needed.** `LABEL.started` in `series.js` is already "▶ Carry on". It is the label the code already gives to any of parts 2 to 6 whose state is `started`; it has simply never been reached. Part 1 uses its own words in `hub.js` ("▶ Carry on building"), which fit a town and are not reused here. Parts 2 to 6 show "▶ Carry on" as it stands.

"Carry on" is true to what happens: when the card is pressed, each game opens on its own map with the child's finished levels kept.

## What "started" means

A game is started when **at least one of its steps or levels has ended on this device**, read from the same record that `GAME_DONE` already reads. Nothing is written and no new record is kept.

| Part | Record (`localStorage` key) | Started when |
|---|---|---|
| City Streets (`roads`) | `citystreets.game.v1` | the value is a whole number of 1 or more |
| Sky Routes (`drone`) | `skyroutes.game.v1` | the value is a list with at least one entry |
| Robot Farm (`robots`) | `robotfarm.game.v1` | the value is a list with at least one entry |
| Wildlife Detective (`film`) | `wildlife.game.v1` | its `done` is a list with at least one entry |
| Power City (`power`) | `powercity.v1` | its `done` is a list with at least one entry |

A child who leaves in the middle of the very first step still sees "Not started yet". That is accepted, and it is true: each game begins again from its opening until the opening has ended (Robot Farm, for example, opens level 0 again unless its list holds 0).

A finished game still shows "✓ Done". Done wins over started.

## What to build

In `games/ecotown/game/js/series.js`:

1. Beside `GAME_DONE`, add `GAME_STARTED` with the same five keys and these tests:
   - `roads: ['citystreets.game.v1', (v) => Number.isInteger(v) && v >= 1]`
   - `drone: ['skyroutes.game.v1', (v) => Array.isArray(v) && v.length >= 1]`
   - `robots: ['robotfarm.game.v1', (v) => Array.isArray(v) && v.length >= 1]`
   - `film: ['wildlife.game.v1', (v) => Array.isArray(v?.done) && v.done.length >= 1]`
   - `power: ['powercity.v1', (v) => Array.isArray(v?.done) && v.done.length >= 1]`
2. Add `gamesStarted(get)`, written exactly like `gamesDone(get)` but reading `GAME_STARTED`. A missing or broken record counts as not started.
3. `progress()` gains a fifth argument, `partsStarted = []`. After the line that marks `partsDone`, add: for each id of `partsStarted`, `mods[id] = mods[id] || {}`. Nothing else in `progress()` changes: the existing `state(!!mods[p.id]?.done, !!mods[p.id])` then gives `started`, and `next` is still the first part that is not done.

In `games/ecotown/game/js/hub.js`:

4. Import `gamesStarted`. After the line that reads `finished`, add the same kind of line for `started` (`gamesStarted((k) => localStorage.getItem(k))`, inside a `try`, with an empty list if storage is off). Pass it as the fifth argument of `progress(save, true, levels, finished, started)`.
5. The line that draws the cards is not changed. For parts 2 to 6 it already shows `LABEL[P[p.id]]`, which is now "▶ Carry on" for a started game.

Any other page that calls `progress()` (the leader's page or a test) keeps working, because the new argument has a default.

In `games/ecotown/game/tests/series.test.mjs`, add tests that: an empty record gives `new`; each started record in the table gives `started`; each finished record gives `done`; a broken string gives `new`; and a started game is still the `next` part.

## Proof

1. The unit tests pass (`cd games/ecotown/game && node --test tests/*.test.mjs`).
2. Two pictures of the start page at 1280 by 720, taken by the main session with the records set in the browser before the page loads:
   - with `robotfarm.game.v1` set to `[0,1]` and `wildlife.game.v1` set to `{"done":[0]}`: the Robot Farm card and the Wildlife Detective card each show "▶ Carry on", and the other parts show what they showed before;
   - with `robotfarm.game.v1` set to `[0,1,2,3,4,5,6]`: the Robot Farm card shows "✓ Done".
3. It is met when both pictures show those labels, each whole inside its card, and the "Next" tag still stands on the first part that is not done.

If "▶ Carry on" does not fit a card at either size, the card's row is made wider or the label wraps; the words are not shortened. No further fallback is needed, because the label and its style class (`state started`) already exist for part 1.

## Words needed

None.
