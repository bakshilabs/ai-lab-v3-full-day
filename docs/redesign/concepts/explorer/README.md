# The shared Explorer code

This folder holds what every mission of the AI Lab shares: the table of all the missions, the records on the device, and the box that keeps two children's records apart in one browser. The plan behind it is `docs/redesign/PART-2-SHARED-PLAN.md`. Only step 1 of that plan (builder A) is written so far. The reveal, the three choices, the creative frame, the order of the ending, the briefing card, read-aloud, the Passport and the offer of Game 0 are written by later builders, and section 9 of the plan says how a game will call them.

Nothing uses this folder yet. `PENDING-EDITS.md` lists the edits that connect it to the Mars shell, the world map and the built site, and `apply-pending.mjs` makes them in one step.

## What each file gives

| File | What it gives |
|---|---|
| `keep.js` | It reads and writes the device, always inside try. It is moved unchanged from the Mars shell. A game does not call it. |
| `catalogue.js` | It is the one table of Game 0 and the nineteen missions, and the one place that says how "finished" and "started" are read. It imports nothing and writes nothing. |
| `record.js` | It keeps attempts, the completion, the Discovery Stamp, the stage of the ending and a replay for every mission. |
| `player.js` | It finds out which child is playing in this browser and swaps the records when another child has joined. |
| `words.js` | It holds every word of the shared code by its id in section 11 of the plan. |
| `words-written.js` | It holds the writer's words, copied word for word from `WORDS-WRITTEN.md`. |
| `record-check.mjs`, `player-check.mjs`, `player-browser-check.mjs`, `done-agree.mjs`, `words-check.mjs` | These are the checks, described at the end of this page. `fake-device.mjs` is the pretend browser storage that they share. |

## How a game keeps its record

```js
import { mission } from '../../explorer/record.js';     // from <game>/game/; from a level's folder add one more ../
const m = mission('robot');                             // the id from the table below
m.attempt();                                            // 1, 2, …
m.complete(D);                                          // at the end of the final challenge, after its last discovery was awarded; it gives back true when the stamp is earned
m.isComplete();                                         // this attempt has reached the end of its final challenge
m.everComplete();                                       // the mission has been completed at least once
m.stamped();                                            // the stamp is held
m.shown(); m.setShown('robot-trainer');                 // the reveal has been seen to its end; setShown() takes the badge's slug
m.briefed(); m.setBriefed();                            // the briefing card has been shown in this attempt
m.stage(); m.setStage('debrief');                       // 'creative', 'debrief', 'questions', 'reveal', 'farewell' or 'over'; null before the ending has begun
m.rewards();                                            // the rewards as they are kept, or null
m.replay({ D, keys: ['robotfarm.v1', 'robotfarm.game.v1', 'robotfarm.quiz.v1'] });   // a new attempt; it gives back its number
```

`D` is the game's ledger, the object that it gives to the discovery module.

- `complete(D)` settles the stamp once in each attempt. The stamp is earned when 75 or more of the 100 have been found at that moment. Calling it again in the same attempt gives the same answer, whatever has been found since.
- A stamp that has been earned is never taken back.
- `replay()` clears `<prefix>.v1`, the list of finished steps, the ledger, every key in `keys` and this game's instruction marks. It never clears the rewards, the creative world, the marks on the map of Mars or `explorer.v1`, even if a game lists one of them by mistake.
- A game does not call `setShown()`, `setBriefed()` or `setStage()` itself. The shared reveal, briefing card and ending do that.
- An unknown id stops with an error, and so does an unknown stage.

`explorerEarned()` is true when all eighteen numbered missions have been completed at least once. Community Planners and Game 0 do not count for it. `explorer()` and `saveExplorer({ … })` read and write `explorer.v1`, which belongs to no mission.

The Mars games may go on using `gameRecord()`, `stampEarned()`, `newAttempt()`, `runKey()` and `rewards()` by prefix. Those calls and `mission(id)` keep one and the same record.

## The records

| Key | What it holds |
|---|---|
| `<prefix>.rewards.v1` | `{ once, attempt, stamp, badge, postcard, shown }`. `once` says that the mission has been completed at least once. A replay never clears this key. Community Planners also keeps `done` here, which is read as `once`, and its `postcard` and `shown` hold values of its own, which are left as they are. |
| `<prefix>.attempt.v1` | `{ n, complete, stage, briefed }` for the twelve older games and Community Planners. `stage` and `briefed` are there only once they have been set. |
| `<prefix>.game.v1` | For the six Mars games, `{ done, complete, attempt, stage, briefed }`. In the older games it is that game's own list of finished steps, in the shape it always had. |
| `<prefix>.discovery.v1` | The discovery module's ledger. A replay clears it with the module's own `reset()`. |
| `<prefix>.creative.v1` or `<prefix>.studio.v1` | The creative world. Community Planners keeps its own in `planners.dream.v1`. |
| `explorer.v1` | `{ startHere, offered, explorerBadge }`. |
| `explorer.player` | The id of the learner whose records are out. |
| `explorer.box.<learner>` | Every record of another learner of this browser. |

| Id | Mission | Prefix |
|---|---|---|
| `eco` | 1 Eco Town | `ecogame` (its list of finished levels stays in `eco-town-game-1`) |
| `plan` | Community Planners | `planners` |
| `roads` | 2 City Streets | `citystreets` |
| `sky` | 3 Sky Routes | `skyroutes` |
| `robot` | 4 Robot Farm | `robotfarm` |
| `wild` | 5 Wildlife Detective | `wildlife` |
| `power` | 6 Power City | `powercity` (its list is inside `powercity.v1`) |
| `fest`, `inv`, `surp`, `port`, `resc`, `rock` | 7 to 12 | `festival`, `inventions`, `opsurprise`, `smartport`, `rescuecrew`, `rocketbase` |
| `station`, `mland`, `mbase`, `mfarm`, `signal`, `mayor` | 13 to 18 | `spacestation`, `marslanding`, `marsbase`, `marsfarm`, `marssignal`, `marsmayor` |

## The catalogue

```js
import { MISSIONS, CATALOGUE, CHAPTERS, entry, finished, started } from '../explorer/catalogue.js';
MISSIONS.filter((m) => m.chapter === 2);     // in the order they are played
entry('robot').page;                         // 'robot-farm/game/index.html', from docs/redesign/concepts/
finished('robot'); started('robot');         // ask finished() first: a finished mission is usually "started" too
```

A mission counts as finished when its own list says so, as it always has, or when its rewards say `once: true`. So a child who finished a game before there were rewards is still shown as finished, and a game that is being replayed stays finished. The start page keeps a second copy of these tests in `games/ecotown/game/js/series.js`.

## Which child is playing

The start page, both maps and every joined game's page will load `player.js` before anything else.

```js
import '../../explorer/player.js';                                    // it looks once, by itself
import { playerReady } from '../../explorer/player.js'; await playerReady;   // for a page that must know before it goes on
```

On the site with join codes it asks `/api/me` for the learner's id. When another learner has joined, it boxes every record of the earlier one, takes out the new learner's own box and loads the page again once. The archived game's keys (`ecotown.`), the boxes, the music setting and `explorer.player` are never boxed. On the GitHub Pages copy and on a computer's own test server nothing is asked and nothing changes. If the device has no room for the change, everything stays as it was. The first learner that a browser ever sees keeps the records that are already there. `playerReady` never waits longer than four seconds.

## Words

`word('W-found-list')` gives the text of one id. The writer's text goes into `words-written.js` and nowhere else. A word that is not written yet gives an empty text and an error in the console, so that a child never sees an id, a bracket or a stand-in, and `words-check.mjs` fails until every word is there. Only Eco Town's concept label, `W-concept-eco`, is missing now; Eco Town's director asks for it as `R-concept`. Where the brief gave a word and the writer wrote a plainer one, the writer's is used.

## The mission briefing card

`await briefing({ id: 'robot', text: REWARDS.briefing })` from `briefing.js` shows the card over the game's own place, after its opening journey, and resolves when the child presses its button. It resolves at once if this attempt has had its briefing. The attempt is marked at the press, so a child who leaves before pressing meets the card again, and a replay shows it again. While it shows, `<body>` carries `data-brief="on"`; a game that draws lures in its picture stops them while that is there, and a game that gives its picture a fixed strip for Florence's band lets the picture fill the page.

`node briefing-demo/check.mjs` checks the words, and `NODE_PATH=$(npm root -g) node briefing-demo/shots.mjs` takes the pictures and proves what the card does.

## The Explorer Passport

`passport.js` lays the Passport over a map. Both maps call it, and no game does.

```js
import { openPassport, passportButton, passportAsked } from '../explorer/passport.js';
tools.append(passportButton({ chapter: 1 }), musicButton);        // the round booklet button, to the left of the music button
if (passportAsked()) openPassport({ chapter: 1 });                // the start page opens the map with ?passport=1
```

It reads the same records as the maps' ticks and writes nothing. It gets a mission's postcard, cover, badge and fact from that game's `game/rewards-data.js`, and shows the button for the book of discoveries when that file also exports `DISCOVERIES` and `NAMES`. `rewards-ready.js` lists the missions whose `rewards-data.js`, `postcard-s.jpg` and `cover-s.jpg` are there, so that no missing file is asked for. **Run `node passport/ready.mjs` after a game's rewards have been added.** Until then that mission shows plain paper in place of its picture and cannot be pressed.

`art/explorer-badge.mjs` takes the Future Earth Explorer badge's picture from the map of Earth. `passport/shots.mjs` takes the Passport's pictures and checks them, and makes `passport/sheet.jpg`.

## Checking

From this folder:

```
node record-check.mjs                                          # attempts, stamps, replays and the Explorer badge, for all nineteen missions
node player-check.mjs                                          # two learners in one browser
NODE_PATH=$(npm root -g) node player-browser-check.mjs         # the same in a real browser, with the page that loads again
node done-agree.mjs                                            # the catalogue against the start page; --strict lets nothing wait
node words-check.mjs                                           # fails while a word is missing
node passport/ready.mjs --check                                # fails when the list of missions that the Passport can show is out of date
NODE_PATH=$(npm root -g) node passport/shots.mjs               # the Passport's pictures and checks
node apply-pending.mjs --check                                 # whether the waiting edits still fit
```
