# The rewards, the finished mission and the ending

This page is for the builder of a game. The rules behind it are sections 1, 3 and 9 of `docs/redesign/PART-2-SHARED-PLAN.md`. The records are described in `README.md`.

| File | What it gives |
|---|---|
| `reveal.js` | `reveal()`, `myDiscoveries()` and `hasDiscoveries()` |
| `finished.js` | `finishedChoices()` and `askReplay()` |
| `creative.js` | `invite()`, `creativeFrame()`, `hasWorld()` and `askReplaceWorld()` |
| `closing.js` | `closing()` and `endingWaits()` |
| `sheet.js`, `explorer.css` | The parts that these share. A game does not call them. The styles load by themselves. |
| `art/shoot.mjs` | It takes a reward picture from a page of the game, and makes the small copy of a picture. |

The page is a level kit page (`<html data-press-kit>`) that loads `ui/tokens.css`, `level-kit/kit.css`, `pressable/pressable.css` and `discovery/discovery.css`.

## When the game opens

```js
const how = new URLSearchParams(location.search).get('open');            // the Passport's two buttons: 'create' or 'replay'
if (m.everComplete() && how) … ;                                         // straight to the creative play, or askReplay()
else if (endingWaits('robot')) closing({ … });                           // the child left before the reveal was seen
else if (m.everComplete() && nothingOfANewAttemptWasPlayed) finishedChoices({ … });
else … ;                                                                 // the map or the title, as now
```

Use `endingWaits()` and not `m.shown()`. What was seen stays "seen" during a replay, so `m.shown()` cannot tell that a replay's ending was left part-way.

## The ending

```js
m.complete(D);                                                           // at the end of the final challenge, before closing()
closing({ id: 'robot', D, steps: { creative, debrief, questions, farewell,
  reveal: () => reveal({ ...REWARDS, stamped: m.stamped(), onDone }) } });
```

- Each step returns a promise that is kept when its part is over. The `reveal` step may give back what `reveal()` gave; other code can wait for its `.done`.
- A step that the game has not built yet may be left out, and the ending passes over it.
- `closing()` hides the discovery glass until the farewell.
- `reveal()` writes "seen" on its last press. It also adds `seen`, the number of the attempt, to `<prefix>.rewards.v1`.
- When all eighteen numbered missions have been completed, `reveal()` shows the Future Earth Explorer badge by itself, once. It reads `art/explorer-badge.png`, which builder F makes.

## Pictures and names

- In `rewards-data.js` a picture is written as `'rewards/postcard.jpg'`. The shared code reads such an address from the game's own `game/` folder, so it is right from a level's page too. Any other address is read from the page that asks.
- `names` (the levels' names by their number in the ledger) gives the book its headings. Pass it to `myDiscoveries()` and `finishedChoices()`.
- The concept label is the writer's, from `words.js`. `REWARDS.concept` is used only where `words.js` has none, which is Eco Town today.
- On the game's map, show the "My discoveries" button only while `hasDiscoveries({ id, D })` is true, and let it call `myDiscoveries()`.

## The creative play

```js
if (replayJustEnded && hasWorld(key)) fresh = await askReplaceWorld({ oldPicture, newPicture });
buildTheWorldToStartFrom();                                              // "Start again" comes back to this
const f = creativeFrame({ key, fresh, read, write, onLeave });           // fresh: true replaces the saved world
f.changed();                                                             // after every change the child makes
f.close();                                                               // when the page goes on with something else
```

`invite()` keeps its picture at 800 by 450. Where a challenge stands under it and the picture of the place is too low for both, the invitation's picture becomes a little smaller, never the words.

## Taking the pictures

```
NODE_PATH=$(npm root -g) node art/shoot.mjs "concepts/robot-farm/game/rewards/shoot.html?shot=postcard" <file> 1120 720
NODE_PATH=$(npm root -g) node art/shoot.mjs postcard.jpg postcard-s.jpg 336 216
```

`rewards-demo/shoot.html` is a short example of such a page. The pictures in `rewards-demo/art/` are test material and belong to no game.

## Checking

From `rewards-demo/`: `node check.mjs`, then `NODE_PATH=$(npm root -g) node play.mjs` and `NODE_PATH=$(npm root -g) node shots.mjs`, which makes `sheet.jpg`. All three take `root=<a copy of docs/redesign>`. Until the edits in `PENDING-EDITS.md` are made, `play.mjs` and `shots.mjs` pass only on a copy that has them, because the discovery module here still has its card.
