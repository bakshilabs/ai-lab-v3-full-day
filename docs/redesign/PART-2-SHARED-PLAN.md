# Part 2, the shared systems: plan for the builders

Written on 27 December 2026 by the design director for the shared parts, after the owner said "Carry out the remainder of the brief". The brief is `docs/briefs/mini-game-design-bible-part-2.txt` ("the brief" below; line numbers refer to that copy). The audit this plan answers is `docs/redesign/part-2-audit/SHARED-SYSTEMS.md` ("the audit").

This is a plan on paper. Nothing was built, rendered or played for it. Every size in it is a figure that the builder proves with a test picture before building the rest, and every piece has a "Finished when" list. A builder makes no design decision: where this plan is silent or a figure fails its test, the builder stops and reports.

**The rules that win over the brief.** Florence is never wrong, incomplete or unsure; a mistake belongs to another machine. The games are played with a mouse, and no word says "swipe". Nothing is done for phones. No child's name is ever asked. Every record stays on the device. Yellow fill is only on things that can be pressed; the one most likely next press has the travelling outline; a thing that only tells has no outline, pill or box. Clocks show figures. Clear words come before the space they sit in. No builder writes a sentence a child reads: every such sentence has an id in section 11 and comes from the writer, and until it arrives the builder shows the id itself in its place. The live six-level Eco Town keeps its levels. Everything else follows the brief as written.

**The names used below.** "The Mars shell" is `docs/redesign/concepts/mars-chapter/shell/`. "The kit" is `docs/redesign/concepts/level-kit/`. All paths that begin with a folder name are under `docs/redesign/concepts/`.

---

## 0. The shape of it: one new shared folder

All the new shared code goes into one new folder, `explorer/`. It grows out of the Mars shell: the five files of the shell that deal with records, rewards, the three choices and creative play move into `explorer/` and become general, and the shell's own files of the same names become one-line files that pass every call on to `explorer/`. The six Mars games therefore change nothing and keep working, and from then on they, Community Planners and the twelve older games all change in one place.

| File in `explorer/` | What it gives | Grows from |
|---|---|---|
| `keep.js` | Reading and writing the device, always inside try | shell `keep.js`, moved unchanged |
| `catalogue.js` | The one table of Game 0 and the nineteen missions: id, number, name, prefix, folder, page, chapter, how "finished" and "started" are read | new; takes the tests out of `world/state.js` |
| `record.js` | Attempts, completion, the stamp, a replay | shell `attempt.js`, made general |
| `player.js` | Which child is playing in this browser | new |
| `reveal.js` | The postcard, the badge with its career sentence, the stamp and the fact; "My Discoveries" | shell `rewards.js` |
| `finished.js` | The three choices on a finished mission | shell `finished.js` |
| `creative.js` | The invitation, saving, undo, start again, leave, and the question about replacing a creative world | shell `creative.js` |
| `closing.js` | The order of the ending | new |
| `briefing.js` | The mission briefing card | new |
| `speak.js` | Read-aloud and the speaker button | new; the voice choice comes from `games/ecotown/game/js/ui/voice.js` |
| `passport.js` | The Explorer Passport | new |
| `start-here.js` | The offer of Game 0 | new |
| `words.js`, `explorer.css` | Every word and the look | shell `words.js`, `sheets.css` |
| `art/` | The scripts that take the pictures, and the Future Earth Explorer badge | new |

Game 0 itself is a small game in its own new folder, `start-here/`.

The shell keeps `figures.js`, `figures.css`, `far.js`, `marks.js`, `crest.js` and `slip.js` as they are. `slip.js` is copied into `explorer/` as `sheet.js`, because `reveal.js` and `finished.js` need it; the shell's own copy stays for `figures.js`.

---

## 1. The rewards

### 1.1 What every child gets, and when

At the end of the final challenge the game records that the mission is complete. That moment decides the rewards: every child who completes gets the postcard and the role badge with its career sentence, and a child whose discovery glass is at three quarters or more at that moment also gets the Discovery Stamp and the fact, on the same postcard. The child sees them later, after the creative play, the debrief and the questions (section 3.4 gives the order). Nothing earned is ever taken away, by a replay, by "Start a new game" or by a lower result.

A child without the stamp sees a whole postcard and a whole celebration. There is no empty place, no padlock, no pale stamp and no word about anything missed, anywhere, including the Passport and "My Discoveries".

### 1.2 The look: the Mars shell's reveal, kept

The reveal is the one already built and judged for the Mars games (`mars-chapter/AGREEMENT.md`, section 5.2): one pale paper sheet over the picture, the postcard on the left turned 2 degrees, the round badge on the right with its title and its career sentence, Florence's one celebratory sentence in her band, and one yellow button with the travelling outline. With a stamp, the first press lands the old-gold line stamp on the postcard's corner, the postcard turns over, and its back shows the fact's title, the fact and the fact's picture. The stamp stays ink in lines, never a yellow fill, because yellow means "press me". None of these figures changes.

Three things are added to it.

1. **A speaker button on the back of the postcard**, in the clear paper under the fact's picture, made with `speaker()` (section 6). It reads the fact's title and the fact.
2. **A badge may be a picture.** `badge.picture` (a square picture, 512 by 512) is drawn in the badge's round middle in place of `badge.draw`. The six Mars games keep their `draw`; the older games give a picture (section 1.6).
3. **The Future Earth Explorer stage** (section 1.5).

### 1.3 The records

For every mission the rewards are kept in `<prefix>.rewards.v1`, in the shape the shell already writes: `{ once: true, attempt, stamp: true or false, badge: slug, postcard: true, shown: true or false }`. `once` says the mission has been completed at least once; `stamp`, once true, stays true; `shown` becomes true when the child has seen the reveal to its end. A replay never clears this key.

Community Planners already keeps `planners.rewards.v1` as `{ done, stamp, shown, postcard }`. `catalogue.js` reads `done: true` there as `once: true`, so nothing in that game's record has to change.

The prefixes of the older games are the ones their keys already use, with one new one for Eco Town, whose present keys have no prefix:

| Id | Mission | Prefix |
|---|---|---|
| `eco` | 1 Eco Town | `ecogame` (new; `ecotown.` belongs to the archived first game and is not used) |
| `plan` | Community Planners | `planners` |
| `roads` | 2 City Streets | `citystreets` |
| `sky` | 3 Sky Routes | `skyroutes` |
| `robot` | 4 Robot Farm | `robotfarm` |
| `wild` | 5 Wildlife Detective | `wildlife` |
| `power` | 6 Power City | `powercity` |
| `fest`, `inv`, `surp`, `port`, `resc`, `rock` | 7 to 12 | `festival`, `inventions`, `opsurprise`, `smartport`, `rescuecrew`, `rocketbase` |
| `station`, `mland`, `mbase`, `mfarm`, `signal`, `mayor` | 13 to 18 | `spacestation`, `marslanding`, `marsbase`, `marsfarm`, `marssignal`, `marsmayor` |

The older games' lists of finished steps (`citystreets.game.v1` and the rest) keep their present shapes, because the start page and the maps read them. For those thirteen games the attempt is kept in one new small key, `<prefix>.attempt.v1 = { n, complete, stage }`: `n` is the number of the attempt from 1, `complete` is true from the end of the final challenge of this attempt, and `stage` is how far the ending has gone (section 3.4). The six Mars games keep their attempt inside `<prefix>.game.v1`, as now. `record.js` hides the difference: a game calls `mission(id)` and never reads these keys itself (section 9).

### 1.4 Attempts and the stamp

- `mission(id).complete(D)` is called once by the game, at the end of the final challenge. It writes `complete` and `once`, and it settles the stamp: it reads the share of the ledger `D` found in this attempt, and if that is 75 or more of the 100 it writes `stamp: true`. It answers the same for the rest of the attempt, whatever is found afterwards.
- `mission(id).replay({ D, keys })` starts a new attempt. It clears the game's record of what the child did, its list of finished steps, its quiz answers, the ledger and this game's instruction marks; it adds one to `n`; and it leaves alone the rewards, the creative world and, for Mars, `mars.marks.v1`. Points of two attempts are never added together, because the ledger is cleared.
- A level played again inside one attempt earns no discovery twice. The discovery module already ensures this.
- A game that was completed once stays finished on the start page and on both maps while the child replays it (`once`).
- "Start a new game" on a game's own map does exactly what "Replay Mission" does: the same question, the same new attempt. In games 4 to 12 it calls `disc.reset()` today and wipes the earned card with it; each of those calls is replaced by `askReplay()`.

### 1.5 The Future Earth Explorer badge, and chapter badges

The brief names one collection badge, "Future Earth Explorer", given when all eighteen numbered missions have been completed, in any order and with or without stamps (line 97). It names no chapter badges and says that further badges are deferred, so none is made.

- **When it is earned.** `explorerEarned()` in `record.js` is true when all eighteen numbered missions have `once`. Community Planners and Game 0 are not needed for it (section 10, decision 14).
- **How the child meets it.** `reveal()` looks at `explorerEarned()` after its last stage. If it is true and `explorer.v1.explorerBadge.shown` is not, one more stage follows on the same sheet: the postcard and the mission badge slide away to the left, and the Explorer badge stands alone in the middle, 280 pixels across, with its title under it in ink words of at least 30 pixels and Florence's sentence `W-explorer-line` in her band. One yellow button leaves. With reduced motion it simply appears.
- **Where it lives afterwards.** On the Passport's cover strip (section 4). Before it is earned, nothing stands in that place and nothing says it exists.
- **Its artwork.** A square picture rendered from the shared world scene: the map of Earth seen from straight above at the height of the title beat, with the red disc of Mars in the top right corner of the sky. The script is `explorer/art/explorer-badge.mjs`; it loads `world/index.html?worlddone=<all>&chapter=3` with a new address setting `?badge=1` that hides the signs, the band and the buttons, and takes a square of 1024 pixels from the middle, saved as `explorer/art/explorer-badge.png` at 512 by 512. Its notched edge is navy, `#243a5e`.

### 1.6 The artwork, and how it is made here

Nothing is drawn by hand as stand-in art. Every picture is taken from the game's own scene with the project's Playwright browser.

Each mission gives these files, in `<game>/game/rewards/`:

| File | Size | What it shows |
|---|---|---|
| `postcard.jpg` | 1120 by 720 | The postcard's front: the mission's own place at its best, composed for a postcard |
| `postcard-s.jpg` | 336 by 216 | The same, for the Passport |
| `cover-s.jpg` | 336 by 216 | The mission's place in a plain wide view, for the Passport before the mission is completed |
| `fact.jpg` | 800 by 600 | The fact's picture: the brief's "suggested illustration", built from the game's own blocks |
| `badge.png` | 512 by 512 | One thing of the game that stands for the role, alone on plain pale paper (`#fffdf6`), filling the middle circle and leaving the square's corners empty |
| `invite.jpg` | 800 by 450 | The creative play's invitation (section 3.3) |

- **How.** Each game gets a page `<game>/game/rewards/shoot.html` that builds the scene for each picture from the game's own shared place, with an address setting `?shot=postcard`, `cover`, `fact`, `badge` or `invite`, and nothing on it but the canvas. The shared script `explorer/art/shoot.mjs <page address> <file> <width> <height>` opens it at twice the size, waits for `window.shotReady === true`, takes the picture and makes it smaller to the size asked, as a JPEG of quality 88 (PNG for the badge). The same script makes `postcard-s.jpg` from `postcard.jpg`.
- **Who decides what each shows.** The game's own director: the subject, the camera and the light of each picture are written in that game's plan, as the Mars plans did. The brief's suggested illustration for the fact is the starting point; where its subject does not exist in the game (a strawberry-picking robot's hand, for example), the director says which blocks are added to make it.
- **A postcard that is the child's own.** A game may give `picture` as a canvas made at the moment of the reveal from the child's own finished place, as Community Planners does. Its `postcard-s.jpg` is then the ready-made picture, and the Passport shows that.
- **What to expect.** This container has no graphics card, so its pictures have no glow and plain shadows. They are honest pictures of the game and are good enough to build and judge with. Before a release, the same scripts should be run once on a machine with a graphics card, if one is to hand, and the files replaced; the pictures' subjects and framing do not change.
- **The Mars games and Community Planners** already have their postcard, fact picture and badge. One builder adds their `postcard-s.jpg`, `cover-s.jpg` and `invite.jpg` and moves their data into `game/rewards-data.js` (section 8, builder H).

### 1.7 The discovery module: three changes

`discovery/discovery.js` keeps the ledger, the glass and the slip. One builder changes three things in it.

1. **`factCard()` is retired.** It stays as a function that does nothing and resolves with `'retired'`, so that a closing not yet changed does not break. No game calls it once its own work is done.
2. **The face-down card and Florence's sentence about it are removed** from the book and from the closing, with their words `closedCard` and the `'closed'` answer. This carries out the brief's "no locked-fact prompt" (lines 115 and 2833) and replaces the owner's "You decide" of 12 December.
3. **The book lists only what was found.** An event that is still open is not listed and has no clue line; the page says nothing about how many remain. The fact card is no longer drawn in the book, because the fact now lives on the postcard. The book is opened only from "My Discoveries" (section 3.2).

The module is still not told about attempts: `record.js` clears the ledger at a replay with the module's own `reset()`.

---

## 2. Discovery Points for games 1 to 3

Eco Town, City Streets and Sky Routes get the discovery glass exactly as games 4 to 18 have it: `glass()` at Florence's feet in her band, `found()` at the moment of each event with the slip in the top left corner, the child never seeing the word "points" or a figure. This overrules the decision of 30 November that City Streets has no Evidence Points, and the decision of 12 December to wait for a playtest (section 10, decision 5).

**The meter without numbers is the glass.** Its rim fills in proportion to what is found. It shows no figure, has no outline of its own, is not yellow and cannot be pressed. It is hidden during the title, the briefing, the creative play, the debrief, the questions and the reveal.

**The ledgers** are written by each game's director, as `discoveries.js` in the game's shared place, in the form the module's README gives. The shared rules for them:

- The points add up to 100, each event is 5 or 10, and each has a `kind` of `notice`, `test` or `improve`, a `why` that begins "You", and no `clue` (clues are no longer shown).
- **City Streets and Sky Routes** have the brief's own ledgers (its game 2 and game 3 records): five mini-games of 5, 5 and 10. The director maps each event to the built part where it happens and names the exact first-time action, the state needed, what the child sees and the slip's sentence.
- **Eco Town** has six levels and no ledger in the brief, because the brief's game 1 ledger belongs to Community Planners. Its ledger is: four levels of 15 (one event of 5 and one of 10) and two levels of 20 (5, 5 and 10), which is 100. The director chooses the two levels of 20; they must be levels that already have a second piece of evidence to look at (the sawmill and the kiln in Homes is one). In every level the event of 10 is for a choice or a second try that follows the evidence, and never for simply reaching the end.
- In all three, a child who plays straight through with attention, without "Try another plan", must be able to reach 75, and a child who clicks through must be able to finish the mission without it.
- The keys are `ecogame.discovery.v1`, `citystreets.discovery.v1` and `skyroutes.discovery.v1`.

The facts for these three are the brief's selected topics for games 2 and 3. Eco Town's topic is section 10, decision 13.

---

## 3. The finished mission, the creative play and the order of the ending

### 3.1 The three choices

When a game is opened and `mission(id).everComplete()` is true and the reveal has been shown, the game shows its own map behind, with nothing on it pressable, and calls `finishedChoices()`. The sheet is the one built for Mars: one pale paper sheet 600 pixels wide in the middle of the picture, three yellow buttons one above another, each 520 wide and 64 high, with the owner's exact words "Continue Creating", "Replay Mission" and "My Discoveries", none with the travelling outline, and one small still yellow button under them that goes to the game's own map with every level open.

- If the child has never opened the creative play of this mission, the first button still says "Continue Creating" and opens the creative play at its invitation.
- If the mission is complete but the reveal has not been shown (the child left during the creative play or the debrief), the game does not show the three choices. It goes straight on with the ending from the stage that was reached (section 3.4), and shows the three choices after it.

### 3.2 "My Discoveries"

`myDiscoveries({ id, rewards, D })` shows the reveal sheet again in its finished state: the postcard (with the stamp and the button that turns it over, if earned), the badge, its title, the Passport's AI concept label under the title in plain ink words of at least 18 pixels, and the career sentence. One small still yellow button, `W-found-list`, opens the discovery module's book of what was found; it is not shown when nothing was found. One yellow button in the band goes back.

Each game's own map keeps one "My discoveries" button in its row at the top right, and it now opens this same sheet. Before the mission has ever been completed, that button opens the book of what has been found so far, and is not shown while nothing has been found.

### 3.3 The creative play: what the shared code gives and what each game builds

**The shared code gives the frame, and nothing of the play.**

- **The invitation**, `invite({ picture, line, challenge, onStart })`: a pale paper sheet 880 pixels wide over the picture, holding `invite.jpg` at 800 by 450, with Florence's one sentence in her band (the game's own, from the writer) and one yellow button `W-create-start` with the travelling outline. If the game has an optional challenge, its one sentence stands under the picture in plain ink words with a speaker button; it has no box and no tick, and nothing ever marks it as done or not done. The invitation is shown the first time in each visit and can be left with one press.
- **Saving.** `creativeFrame({ key, read, write, onLeave })` saves the whole creative world under `<prefix>.creative.v1` after every change and reads it when the play opens. (The Mars keys ending in `.studio.v1` stay as they are.)
- **Undo and "Start again".** Two small still yellow buttons. Undo goes back one change at a time to the start of the visit and is not shown while there is nothing to take back. "Start again" asks once and clears only the creative world.
- **Leaving.** One yellow button at the right end of Florence's band, `W-create-leave`, leaves at any moment and goes on to the next stage of the ending. The round map button in the corner also leaves; the world is already saved.
- **No rewards.** While the frame is open the glass is hidden, `found()` does nothing (the frame sets a flag that the discovery module reads), and nothing is counted, timed, marked or judged. There is no clock and no countdown for the nine minutes: it is a design target, as the brief says, and the child leaves when ready.
- **The question at the end of a replay.** For a game whose creative world starts from the child's own finished mission, `askReplaceWorld({ oldPicture, newPicture })` is called when a replay reaches the end of its final challenge and a creative world is already saved. It shows two pictures side by side, each a pressable card with a yellow button under it: `W-world-keep` under the world the child made before, and `W-world-new` under the newly finished one. Neither has the travelling outline. Pressing the second replaces the creative world; pressing the first keeps it. A game whose creative play does not start from the mission's result never asks.

**Each game builds, from its own director's plan:**

1. The creative activity itself, from the brief's approved direction for that game: its scene and camera, what can be placed, moved, coloured or run, how each change shows a consequence in the place, and the optional challenge where the brief gives one.
2. `read()` and `write()`: the whole creative world as plain data, and building it from such data at once.
3. `invite.jpg` and the invitation's sentence.
4. Where the undo and "Start again" buttons stand.
5. Whether the world starts from the child's finished mission, and if so the two small pictures for the question above.
6. A level number for the creative play in the game's own list, and the call that opens it from "Continue Creating".

The brief suggests proving the creative play in games 1 and 2 first (line 2847). That order is kept (section 8).

### 3.4 The order of the ending

The brief's order (line 77) is: final challenge, creative play, Mission Debrief and the questions, the reveal, the facilitator's discussion. Today all twelve older games run debrief, questions, fact card, jobs and farewell, each in its own closing level.

`closing({ id, D, steps })` in `closing.js` runs the ending in the brief's order and remembers how far it got. The game gives five functions, each of which returns when its part is over:

1. `creative()` opens the creative play and returns when the child leaves it.
2. `debrief()` shows the game's own Mission Debrief (`board()` of `debrief/`) and returns on its button.
3. `questions()` asks Florence's three questions with `question()` and returns after the last or after "Skip the questions".
4. `reveal()` calls the shared `reveal()` with the game's `REWARDS` and returns on its last press.
5. `farewell()` is the game's own last picture, with its question for the class where it has one.

Before each part, `closing()` writes the part's name into the attempt's `stage`. Opened again later, it starts at the part that was reached, except that a child who left during the creative play comes back at the debrief, with "Continue Creating" waiting on the three choices afterwards. The game calls `mission(id).complete(D)` itself, at the end of the final challenge, before it calls `closing()`.

Three things change in every older game's ending with this:

- **The jobs screen goes.** The one approved career sentence beside the badge replaces it, as the brief says (line 139).
- **The fact card goes**, replaced by the reveal.
- **Three questions in every game.** Robot Farm, which may ask two since 12 December, goes back to three (section 10, decision 10).

The debrief module itself (`debrief/`) is not changed by this, except for its speaker buttons (section 6).

---

## 4. The Explorer Passport

### 4.1 Where it opens from

- **On the map of Earth and on the map of Mars:** one round yellow button, 56 pixels across, at the top right of the picture, to the left of the music button and 12 pixels from it. Its picture is a small closed booklet with Florence's mark on its cover, in ink line. Its words, `W-passport-name`, show under the pointer. It is raised and still; it never has the travelling outline, because a town's sign is always the more likely next press.
- **On the start page:** one small button beside the line that says who the child is, which opens `eco-town/concepts/world/index.html?passport=1`.
- **From a game:** only by way of the world map. The Passport is not in any level and not on a game's own map.

It is one function, `openPassport({ into, chapter })`, used by both maps. `chapter` is the page it opens at: the chapter of the map the child is on.

### 4.2 What it shows

It is one pale paper sheet over the dimmed map, 16 pixels inside the picture on every side, above Florence's band. At 1280 by 720 the picture is 530 pixels high, so the sheet is 1248 by 498.

- **The cover strip** across the top, 64 pixels high: the Passport's name in ink words of 30 pixels at the left, with no box. At the right, the Future Earth Explorer badge, 56 pixels across with its title beside it, only once it is earned. Between them, three small still yellow buttons choose the chapter's page, with the chapters' names from the owner's map ("Build the Future City", "Bring the City to Life", "Build on Mars"); the page that is open has its button pressed in, with a dark edge and no shadow. At the far left of that row, one small still yellow button, `W-starthere-name`, opens Game 0.
- **A chapter's page:** its missions in order, in two rows. Chapter 1 has seven places, four above and three below; chapters 2 and 3 have six, three and three, centred. Each place is 280 pixels wide and 200 high and holds a picture 224 by 144, the mission's name under it in ink words of 18 pixels (with its number before it, except Community Planners), and the AI concept label under that in words of 15 pixels.
- **A completed mission's place:** `postcard-s.jpg` in full colour with a white border of 4 pixels and a hard shadow, turned 2 degrees; the role badge 64 pixels across over the picture's lower left corner; the line stamp 44 pixels across on its upper right corner if earned; and a small round green tick like the maps'. The whole place can be pressed: it lifts under the pointer, and a small round yellow button with a magnifying-glass picture, 36 pixels across, stands on the picture's lower right corner so that it reads as pressable without colour alone. A press opens that mission's page.
- **A mission not yet completed:** `cover-s.jpg` washed pale (65 per cent towards the paper colour), flat, with no border, no shadow, no badge shape and no stamp shape, and the name and the label in the same words. It cannot be pressed and has no button look. A mission that is part-way through also has the maps' word for that (`W.started`) after its name.
- **A mission's page** (after a press on a completed place): the same sheet as "My Discoveries" (section 3.2) inside the Passport, and under the badge's column two yellow buttons 300 pixels wide with the owner's words "Continue Creating" and "Replay Mission". The third of the brief's three choices, "My Discoveries", is this page itself, so it has no button here. Each button opens the game's page with `?open=create` or `?open=replay`; the game reads that setting when it starts (section 9). One small still yellow button goes back to the chapter's page.
- **Florence's band** holds one sentence (`W-passport-say`, or `W-passport-say-none` when nothing is completed yet) with its speaker button, and one yellow button that closes the Passport.

At 1366 by 768 every figure keeps its share of the picture.

### 4.3 Its states, for the pictures

Nothing completed; one mission completed without a stamp; one with a stamp; a chapter all completed; a mission part-way; all eighteen completed with the Explorer badge; a mission's page with and without a stamp; and the chapter 1 page with Community Planners completed. The settings `?worlddone=` and a new `?stamps=` on the map's address give each state without playing.

### 4.4 What it never does

It shows no other child, no comparison, no count such as "5 of 18", no percentage, no date and no made-up name of the child. It promises nothing about another computer: no sentence in it says the Passport is saved or will be there next time.

---

## 5. The mission briefing card

**What it is.** `briefing({ id, text, onStart })` shows the brief's approved briefing for the mission, once in each attempt. It is one pale paper sheet 760 pixels wide, centred in the picture with its middle at 56 per cent of the picture's height, over the game's own place. It holds the mission's name in ink words of 30 pixels, the briefing in ink words of 24 pixels with a line height of 1.4, a speaker button at the left of the briefing's first line, and one yellow button, `W-brief-go`, with the travelling outline, at the sheet's lower right. The sheet has no outline and no button look. If the words do not fit, the sheet grows taller and then wider; no word is shortened.

While it shows, `<body>` carries `data-brief="on"` and the band, the corner button and the glass are out of sight, as during the title beat. The place behind it is alive but takes no press.

**Where it sits in each game's flow.** The title beat with "Start", then the game's own opening journey or arrival as it is today, then the briefing card over the place where the journey ends, then the game's first instruction or its map. On a replay the journey is skipped as now and the briefing shows again. A child who opens a game part-way through an attempt does not see it again; `mission(id)` keeps `briefed` in the attempt's record.

**The words.** The briefings are the brief's approved texts, word for word, with three exceptions that go to the writer because they say or suggest that Florence may be wrong or incomplete: game 5 ("sounding certain isn't the same as being right"), game 11 ("when to trust her and when to check again") and game 14 ("Florence's information might be incomplete"). Section 11 lists them. "EcoTown" is written "Eco Town". Community Planners uses the brief's game 1 briefing, which it already has; Eco Town's own briefing is new and comes from the writer.

**Mars and Community Planners** show their briefings today as stand-ins of their own (an instruction page, a held sentence or a sheet). Builder H replaces each with this card.

---

## 6. Read-aloud

### 6.1 The speaker button

`speaker({ read })` gives one round yellow button, 40 pixels across, raised and still, with a picture of a loudspeaker in ink line. It never has the travelling outline and it never starts by itself.

- One press reads. While it reads, the button shows two upright bars, and a press pauses. Paused, it shows the loudspeaker with a small triangle, and a press goes on from the same sentence. When the reading ends it shows the loudspeaker again, and a press reads from the beginning.
- The words stay on the screen. The sentence being read has a soft underline in ink (`text-decoration`, 2 pixels, 40 per cent ink), which moves from sentence to sentence; nothing else about the words changes.
- Only one thing reads at a time. A press on another speaker button stops the first. When the words it was reading are replaced, the reading stops.
- While anything is read, the music falls to 30 per cent of its loudness in 0.3 seconds and comes back in 0.6 seconds afterwards. `game/music.js` gains one function, `duck(on)`, for this.
- If the device has no voice that this plan allows (section 6.3), no speaker button is shown anywhere. There is never a button that does nothing.

### 6.2 Where it sits

- **Florence's band, in every game.** The kit puts one speaker button on the lower right corner of Florence's own picture in the band, half over it, so that the room for her words does not change by one pixel and no game's layout moves. It reads the band's present sentences. It is hidden while the band holds no words. This is done once, in `level-kit/shell.js` and `kit.css`, and reaches every game, because every game uses that band.
- **The question sheet** of `debrief/`: one button to the left of the question. It reads the lead-in, the question and the three answers in order, and afterwards what Florence says under the answers.
- **The Mission Debrief board:** one button to the right of the board's title. It reads each column's heading and its cards' sentences in order.
- **The instruction pages** of `instruct/`: one button at the left of the page's words.
- **The briefing card, the back of the postcard, the invitation's challenge and the Passport's band**, as sections 1.2, 3.3, 4.2 and 5 say.
- **A game's own sheets.** Any sheet of a game that holds a whole sentence the child needs in order to go on (a result sheet, a clue card, a report from a machine) gets a button from `speakable(el)`, which puts one at the element's top left corner and reads the element's words. Each game's director lists these sheets in the game's plan. Labels, names on signs, figures and buttons get none.
- **Not** on the discovery slip, which is gone in six seconds.

### 6.3 How the speech is made

The realistic way, with no server call and nothing leaving the device, is the browser's own speech (`speechSynthesis`), limited to voices that work on the device itself. `speak.js` takes only voices whose `localService` is true and whose language begins with `en`. This matters: Edge's "Online (Natural)" voices and Chrome's "Google" voices sound best, but they send the words to Microsoft or Google to be spoken, so they are never used, even when they are the only ones offered. Among the allowed voices it prefers British English, then any English.

- One voice reads everything, Florence's words included. The rate is 0.95.
- **What quality to expect.** On the classrooms' Windows laptops the allowed voices are the ones installed with Windows (Hazel, George or Susan for British English; David, Zira or Mark otherwise). They are clear and easy to follow, and they plainly sound like a machine: flat, with odd stress on unusual names such as "Florence" or "Albatross". On a Mac or an iPad the built-in voices are noticeably better. The voice differs from one computer to the next. It is a reading aid, not a performance.
- **The better way, not built now.** The archived first game played sentences recorded in advance with the project's own voice tool, which sound far more natural and the same everywhere. That needs a download of about 330 megabytes for the tool, and a new recording run after every change of wording in any of nineteen games. `speak.js` is written so that such recordings can be added later in one place (it asks a `clips` table first and falls back to the device's voice), and no game would change. Section 10, decision 9, says why it waits.
- **What cannot be checked in this container.** There is no sound here, and the test browser has no voices at all. A builder can prove only the logic, with a pretend voice: which voice would be chosen from a given list, that an online voice is refused, that the button changes state, that the reading stops when the words change, and that `duck()` is called. Whether the voice is pleasant, whether names are said properly, whether the pause truly resumes on Windows (some Windows voices restart the sentence), and whether music and speech sit well together can only be judged by a person on a classroom laptop.

---

## 7. Game 0, "Start here"

### 7.1 What it is

A small game of about five minutes in `start-here/`, built on the kit, with one scene: a small corner park in Eco Town on a hot summer morning. It has no ledger, no glass, no badge, no postcard, no questions and no record beyond one flag. It can be skipped at any moment with one small still yellow button, `W-sh-skip`, at the left end of the band's tray.

**The people.** Mina, who is about nine, her little brother Joss with a red ball, their gran, who walks with a stick, and Florence, who stands on the path. The camera is at the children's height, at the park's gate, looking in: the lawn in the middle ground, one big tree at the left, a pond at the right, the town's roofs behind. A digital sign on the park's gate shows the time and the heat as figures: "10:30" and "29°".

**The true thing Florence says, in place of "Sometimes I get things wrong".** Florence works only from what she is told and what she can measure. She did exactly what was asked; nobody had told her who the park is for. Every scene below turns on that, and nothing in it is a mistake by Florence.

### 7.2 Scene by scene

**Scene 1, hello (about 30 seconds).** The park is empty grass with the tree and the pond. Three things wait on a hand cart by the gate: a bench, a swing and a flower bed. Florence waves. In her band she says who she is and what she can do (`W-sh-hello`). One yellow button, `W-sh-next`.

**Scene 2, give her a goal (about 45 seconds).** A sentence card stands in the band, complete, with no gap: it asks Florence to put the three things in the park (`W-sh-ask-1`). The child presses the one yellow button `W-sh-ask-go`. Florence's suggestion appears as three pale yellow outlines on the grass: the bench in the open middle of the lawn, the swing beside the pond, the flower bed by the gate. The child presses `W-sh-build`, and the three things hop from the cart to their places, one after another, with a thud each.

**Scene 3, an unexpected outcome (about 45 seconds).** The family comes in at the gate. Gran walks to the bench and sits, in full sun; a sun mark shimmers over her, she fans herself with her hat and then gets up and stands under the tree, leaning on her stick. Joss's ball rolls from the swing into the pond with a splash. Florence says plainly what happened and why: she put the three things in, as she was asked, and nobody had said who was coming or what they need (`W-sh-why`). She asks the child to find out what Gran needs.

**Scene 4, check one clue (about 30 seconds).** Gran, under the tree, has a large yellow ring round her feet with the travelling outline; she is the one thing to press. The press brings the camera a little closer and shows one clue card on pale paper beside her: a small picture of the bench in the sun and the tree's shadow beside it, and Gran's one sentence (`W-sh-clue`), with a speaker button. One yellow button, `W-sh-next`.

**Scene 5, make the goal clear (about 60 seconds).** The sentence card comes back with one more part and one gap: the same request, and that Gran can sit somewhere (`W-sh-ask-2`). Under the gap are three word buttons: `W-sh-opt-shade`, `W-sh-opt-sun` and `W-sh-opt-gate`. The gate's sign still reads "29°", which is the evidence the child needs. Whichever the child picks, Florence does exactly that and the child sees it: with the shade, the bench's outline moves under the tree, and Florence also draws a soft blue patch on the grass with the figures "12:00" beside it, which is her prediction of where the tree's shadow will be at midday, and the bench is inside it. With the sun or the gate, the bench goes there, Gran tries it and gets up again or frowns at the passing bicycles, Florence says she did what was asked (`W-sh-again`), and the gap opens again with that word greyed. When the shade is chosen, the child presses `W-sh-build`, the bench hops under the tree, Gran sits, and the sign's clock runs in figures to "12:00" while the real shadow slides exactly onto the blue patch. The prediction is seen to be right.

**Scene 6, a person decides (about 60 seconds).** The swing is still by the pond. Florence offers two places for it, both good, shown as two yellow outlines with a small picture card at each: beside the bench, where Gran can watch the children, and by the flower bed, where there is more room to run. Florence says that she can show what each would be like, and that which is better is for the people who use the park to say (`W-sh-decide`). Mina and Joss stand between the two outlines and look at the child. The child presses one outline. The swing hops there, Joss swings, Mina fetches the ball, Gran waves her hat. The choice stays: the park keeps it for the rest of the game and in the picture at its end.

**Scene 7, closing (about 30 seconds).** The camera rises a little to show the whole park in use. Three short sentences appear one at a time on pale paper at the left of the picture, each with a small picture cut from the scenes just played, and Florence says the last line in her band (`W-sh-close-1` to `W-sh-close-3` and `W-sh-bye`). They say: an AI can find patterns, make suggestions and predict things; it knows only what it is told and what it can measure, so say clearly what you want and check what happens; and people decide what matters. One yellow button, `W-sh-go`, goes on.

On leaving, by the end or by the skip, `explorer.v1.startHere` is written as `'done'` or `'skipped'`, and the page goes to the address in `?then=` if it has one, and otherwise to the world map.

### 7.3 How the world offers it

- **The offer to a new player.** When any joined game's page opens, it calls `offerStartHere({ name, then })` before its title beat. If `explorer.v1` has neither `startHere` nor `offered`, a sheet shows over the title's world: a picture of the park with Florence waving (`start-here/offer.jpg`, 800 by 450), one sentence (`W-sh-offer`) with a speaker button, a yellow button `W-sh-offer-yes` with the travelling outline, and a still yellow button made of `W-sh-offer-no` and the mission's name. `offered` is written at once, so the sheet is shown once to each player and never again by itself. The first press opens `start-here/index.html?then=<this game>`; the second goes on to the title beat.
- **On the map of Earth:** a small sign that can always be pressed, a yellow board on a post with a small flag and the words `W-starthere-name`, standing on the grass south-west of Eco Town at the lower left of the picture, at least 150 pixels from every town's sign, tick and corner button at both laptop sizes. It never has the travelling outline. The builder proves its place with one test picture in each of the three chapter states before anything else.
- **On the map of Mars and everywhere else:** through the Passport's cover strip (section 4.2).
- **On the start page:** a first card before part 1, without a number, with the picture `offer.jpg`, its name and one sentence (`W-sh-card`). It is the "Next" card for a player who has neither done nor skipped Game 0 and has started nothing.
- **By hand, for a leader:** any game's address or the start page's with `?start-here` opens Game 0 at once, whatever the flags say.

### 7.4 Who "a new player" is

`player.js` is loaded first by the start page, both maps and every joined game's page. On the Cloudflare site it asks `/api/me`, which already answers with the learner's id; nothing on the server changes. If the learner differs from the one kept in `explorer.player`, it puts every key of the browser's storage into one boxed record, `explorer.box.<the earlier learner>`, takes out the box of the learner who has just joined, writes the new id and loads the page again once. Three families of keys are never boxed: those beginning `ecotown.` (the archived game's own), those beginning `explorer.box.`, and `eco-town-music`. So a second child who joins with the group's code on a shared laptop starts with nothing, is offered Game 0, and the first child's Passport comes back when that child joins again with their badge.

On the GitHub Pages copy there is no join page and no learner, `/api/me` does not answer, and `player.js` does nothing: one browser is one player there.

---

## 8. The order of work

### 8.1 The builders, their files and what may run together

A builder changes only the files named for it. A file named for nobody is changed by nobody.

**First, alone: builder A, the foundation.**

- New: `explorer/keep.js`, `catalogue.js`, `record.js`, `player.js`, `words.js` (with every id of section 11 as its own text), `explorer/README.md`.
- Changes: `mars-chapter/shell/attempt.js` and `keep.js` become one-line files that export from `explorer/`; `world/state.js` takes its `DONE` and `STARTED` tests from `catalogue.js` and keeps every name it exports.
- New check: `explorer/done-agree.mjs`, which runs twenty sample records through `catalogue.js` and through the start page's `series.js` and fails if they disagree about "finished" or "started".

**Then, at the same time: builders B to E.**

- **B, rewards and the finished mission.** New: `explorer/sheet.js`, `reveal.js`, `finished.js`, `creative.js`, `closing.js`, `explorer.css`, `explorer/demo.html` and its scripts, `explorer/art/shoot.mjs`. Changes: the shell's `rewards.js`, `finished.js`, `creative.js` and `sheets.css` become one-line files; `discovery/discovery.js`, `discovery.css` and the discovery README (section 1.7).
- **C, read-aloud.** New: `explorer/speak.js`. Changes: `level-kit/shell.js`, `level-kit/kit.css`, `game/music.js` (`duck()` only), `debrief/debrief.js`, `debrief/debrief.css`, `instruct/instruct.js`, `instruct/instruct.css`.
- **D, the briefing card.** New: `explorer/briefing.js` and its part of the demo. It writes its styles in a file of its own, `explorer/briefing.css`, so that it never touches B's style sheet.
- **E, Game 0.** New: everything in `start-here/`, and `explorer/start-here.js`. It uses `speakable()` and writes against section 9's description of it; until C's file exists it uses a three-line stand-in of its own inside `start-here/`.

**Then, at the same time: builders F to H.**

- **F, the Passport and the maps** (after B and E). New: `explorer/passport.js`, `passport.css`, `explorer/art/explorer-badge.mjs` and the badge's picture. Changes: `world/world-map.js`, `world/world-map.css`, `world/words.js`, `world/mars/mars-map.js`, `world/mars/mars.css`, `world/mars/words3.js`. This builder alone adds the Passport button to both maps and the "Start here" sign to the map of Earth.
- **G, the start page and the build** (after E). Changes: `games/ecotown/game/js/series.js`, `js/hub.js`, `start.html` and its style sheet for the Game 0 card, the Passport button and the "finished" rule that reads `once`; `games/ecotown/build.mjs` gains `concepts/explorer/` and `concepts/start-here/` (and each game's `game/rewards/` as the games arrive).
- **H, the Mars games and Community Planners take the shared parts** (after B, C and D). In each of the six Mars games and Community Planners, inside that game's own folder only: the data move to `game/rewards-data.js`; the briefing stand-in becomes `briefing()`; `postcard-s.jpg`, `cover-s.jpg` and `invite.jpg` are added; `offerStartHere()` is called before the title. In Community Planners, `game/reward.js`, `game/finished.js` and `game/my-discoveries.js` become calls to `reveal()`, `finishedChoices()` and `myDiscoveries()`, keeping its own postcard made from the child's neighbourhood.

**Then: the twelve older games.** One director plans each against section 9, from its audit in `docs/redesign/part-2-audit/`. Eco Town and City Streets are planned and built first, whole, including their creative play, as the brief's stage 2 asks; a design agent who did not build them judges both from pictures and writes what the other ten plans should learn from them; then the other ten follow, several at a time, each builder inside its own game's folder.

### 8.2 The checks and pictures that prove each piece

Every picture is taken at 1280 by 720 and at 1366 by 768, one test picture first, then the full set on one contact sheet. Demo servers use ports 9540 to 9559; a builder first checks that no other folder's notes name the port it picks.

- **A.** A script proves: a completion writes `complete` and `once`; 74 of 100 gives no stamp and 75 gives one; a stamp survives a replay that earns less; a replay clears the ledger, the steps and the quiz and keeps the rewards and the creative world; `explorerEarned()` is false at seventeen and true at eighteen in three different orders, with and without Community Planners. A second script proves the box: two learners in one browser each get their own records back, a reload changes nothing, the three kept families are never boxed, and with no `/api/me` nothing happens. The shell's own `play.mjs` and `replay-check.mjs`, and `world/path-check.mjs` and `signs-check.mjs`, still pass unchanged, and `done-agree.mjs` passes.
- **B.** The shell's demo pictures come out the same as before the move (compared picture by picture). New pictures: a reveal with a picture badge; the back of the postcard with its speaker button; the Explorer stage; "My Discoveries" with and without a stamp and with nothing found; the invitation with and without a challenge; the question about replacing a world; the book with only found discoveries. A script proves the ending's order, a return at each stage, that `found()` awards nothing during creative play, and that nothing anywhere shows a face-down card. One picture lays a yellow button beside the stamp, as before.
- **C.** One contact sheet of Florence's band in all nineteen games with the speaker button, each compared with the same band before, to prove that no word moved. Pictures of the button's three states, the underline, the question sheet, the board and an instruction page. A script with a pretend voice proves the points of section 6.3, and that with no allowed voice no button exists on any of those pages.
- **D.** The card with the shortest and the longest approved briefing at both sizes, and one with a sentence twice as long, to prove that it grows.
- **E.** One picture of the park from the gate first, judged by a design agent before the scenes are built. Then one picture of each scene, each wrong choice in scene 5, both choices in scene 6, and the offer sheet. A play script goes straight through, through each wrong choice, and skips at each scene, and proves the flag and the `?then=` address each time.
- **F.** The test picture of the sign's place in the three chapter states; the Passport's nine states of section 4.3; the two maps with the Passport button; and the maps' own earlier pictures unchanged apart from the two additions.
- **G.** The start page for a new player, for a player who has skipped, and for one with three missions completed; `done-ticks.mjs` passes; the built site holds `explorer/` and `start-here/`.
- **H and each older game.** A whole play of the game at both sizes after its changes; a play that leaves during the creative play and comes back; a replay to the end with fewer discoveries; and the game's place in the Passport.

A builder's own yes is never the judgment. A design agent who did not build the piece looks at each contact sheet before the next wave starts.

### 8.3 The release check

Nothing of this is released until the owner says so. When that is asked, all of the following must be true on the built site, in a browser, for a record that starts empty:

1. The start page offers Game 0 first; Game 0 can be played to its end and skipped; afterwards the chosen mission opens.
2. One mission of each chapter, Community Planners and Eco Town are each played whole: briefing, levels, final challenge, creative play, debrief, three questions, reveal, farewell, in that order.
3. One of them is finished at 74 and shows no stamp and no word about one; one is finished at 75 or more and shows the stamp and the fact.
4. A finished mission, opened again, shows the three choices, and each does what it says. A replay keeps the badge, the postcard, the stamp and the creative world.
5. The Passport opens from both maps and from the start page and agrees with the start page's marks and the maps' ticks for every mission.
6. With all eighteen completed by the checking settings, the Explorer badge is shown once and then stands in the Passport.
7. With a pretend voice, every speaker button reads and stops; with no voice, none is shown.
8. Two learners in one browser on the Cloudflare site do not see each other's records.
9. No page shows an id beginning `W-`, a face-down card, a padlock, a count of missions, or a sentence saying Florence can be wrong.
10. No page errors and no missing files in any of the nineteen games and Game 0.

The owner, or a person on a classroom laptop, still has to judge the voice, the sound, the movement and the glow, which cannot be judged here.

---

## 9. What each game's director needs from this plan

A per-game plan uses exactly these calls and gives exactly these files. Paths are from `<game>/game/`; from a level's folder add one more `../`.

### 9.1 The data a game gives

`<game>/game/rewards-data.js`:

```js
export const REWARDS = {
  id: 'robot',                                   // the id of section 1.3
  title: '…',                                    // the postcard's title (the writer's, from the brief's topic)
  line: '…',                                     // Florence's celebratory sentence (the writer's)
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'robot-trainer', title: 'Robot Trainer', career: '…', colour: '#2e8b57', picture: 'rewards/badge.png' },
  fact: { title: '…', text: '…', picture: 'rewards/fact.jpg' },
  concept: 'Learning from examples',             // the Passport's AI concept label, from the brief
  briefing: '…',                                 // the approved briefing
  creative: { key: 'robotfarm.creative.v1', invite: 'rewards/invite.jpg', line: '…', challenge: '…' or null, fromMission: true or false },
};
```

The badge's title and career sentence are the brief's, word for word. `colour` is the game's own colour for the badge's notched edge and is never a yellow. The ledger stays where it is, as `DISCOVERIES` in the game's shared place.

The pictures are the six files of section 1.6, at those sizes, made with `shoot.html` and `explorer/art/shoot.mjs`.

### 9.2 The calls

```js
import { mission } from '../../explorer/record.js';
const m = mission('robot');
m.attempt();            // 1, 2, …
m.complete(D);          // once, at the end of the final challenge; returns true when the stamp is earned
m.isComplete();         // this attempt has reached the end of its final challenge
m.everComplete();       // completed at least once
m.stamped();            // the stamp is held
m.shown();              // the reveal has been seen to its end
m.briefed(); m.setBriefed();
m.stage();              // 'creative' | 'debrief' | 'questions' | 'reveal' | 'farewell' | 'over' | null

import { offerStartHere } from '../../explorer/start-here.js';
await offerStartHere({ name: 'Robot Farm', then: location.href });   // before the title beat; returns at once when there is nothing to offer

import { briefing } from '../../explorer/briefing.js';
await briefing({ id: 'robot', text: REWARDS.briefing });            // after the opening journey; returns on its button, and at once if already briefed

import { closing } from '../../explorer/closing.js';
closing({ id: 'robot', D, steps: { creative, debrief, questions, reveal, farewell } });

import { reveal, myDiscoveries } from '../../explorer/reveal.js';
reveal({ ...REWARDS, stamped: m.stamped(), onDone });
myDiscoveries({ id: 'robot', rewards: REWARDS, D, onDone });

import { finishedChoices, askReplay } from '../../explorer/finished.js';
finishedChoices({ id: 'robot', D, keys: ['robotfarm.v1', 'robotfarm.game.v1', 'robotfarm.quiz.v1'], rewards: REWARDS, onCreate, onReplay, onMap });
askReplay({ id: 'robot', D, keys, onReplay });                       // "Start a new game" on the game's own map

import { invite, creativeFrame, askReplaceWorld } from '../../explorer/creative.js';
invite({ picture: REWARDS.creative.invite, line, challenge, onStart });
const f = creativeFrame({ key: REWARDS.creative.key, read, write, onLeave });   // f.undoButton, f.resetButton, f.leaveButton, f.changed()
const replace = await askReplaceWorld({ oldPicture, newPicture });    // true: start the creative world from the new mission

import { speakable } from '../../explorer/speak.js';
speakable(sheetElement);                                              // a speaker button on a sheet of the game's own; does nothing when there is no voice
```

`keys` lists every key that a replay must clear: the game's record of what the child did, its list of finished steps and its quiz answers. The rewards and the creative world are never cleared, even if they are listed by mistake.

### 9.3 What a game's page does when it opens

1. It reads `?open=create` or `?open=replay` from its address (the Passport's two buttons) and, for a completed mission, goes straight to the creative play or to the replay question.
2. Otherwise, in this order: if the mission is complete in this attempt and the reveal has not been shown, it calls `closing()`, which goes on from the stage reached; else if `m.everComplete()` and nothing of a new attempt has been played, it shows the three choices; else it shows its map or its title as now.
3. Before a title beat it calls `offerStartHere()`.

### 9.4 What each per-game plan must settle

1. The exact moment the final challenge ends, where `m.complete(D)` is called.
2. For games 1 to 3, the ledger (section 2); for games 4 to 12, any event whose trigger the audit found wanting.
3. The fact: the brief's selected topic, with its picture's subject; and the postcard's subject, camera and light.
4. The badge's emblem (one thing of the game) and its colour.
5. The creative play, to section 3.3's six points, from the brief's approved direction.
6. The ending in the new order: what `debrief`, `questions` and `farewell` hold once the jobs screen and the fact card are gone.
7. The place of the briefing card in the game's opening.
8. The list of the game's own sheets that get `speakable()`.
9. Every sentence it needs, in `WORDS-NEEDED.md`, for the writer.
10. The brief's own mini-games where the built game differs from them, as that game's audit lists.

A per-game plan changes no file of `explorer/`, the kit, `debrief/`, `discovery/`, `instruct/`, `pressable/` or `world/`. If it needs something they do not give, it says so in its questions and the game goes without until this plan is amended.

---

## 10. Decisions taken on recommendation

The owner asked for the work to go on without questions. Each question of the audit's section 12 is answered here, and then the new ones. Any of them can be overruled; the cost of changing it later is given where it is large.

**The audit's twelve.**

1. **Florence in Game 0.** She is never wrong. Game 0 is built round the true statement that an AI works only from what it is told and what it can measure (section 7). The brief's lines "Sometimes I get things wrong" and "It can get things wrong" are not used, and the brief's acceptance test is read as "a child understands why an answer needs checking and how to improve it". This is the owner's standing rule.
2. **Who a player is.** A per-learner box in the browser, using the learner id that `/api/me` already gives, on the Cloudflare site; one browser is one player on the GitHub Pages copy. It is the only choice that meets the brief's shared-code check without asking a child anything and without a change to the server.
3. **"I am someone else" on a shared laptop.** No such screen. Two children who share one join without typing the code again are one player. A new screen for every child, to serve a rare case, is not worth its clutter; a leader can have the second child join with the code.
4. **The face-down card and Florence's sentence about it.** Removed, because the brief forbids any locked prompt or word about a missed discovery. The book also stops listing discoveries that are still open.
5. **Discovery Points in games 1 to 3.** Yes, now, without waiting for a playtest, because the owner has asked for the rest of the brief to be built. Eco Town's ledger is designed for its six levels.
6. **Creative play against "no free play".** The brief's creative play is built in every game. The earlier rules were made for Eco Town's levels, and the owner has since said to follow the brief.
7. **How the artwork is made.** Postcards, fact pictures and badge emblems are rendered from each game's own scene; the stamp stays the line drawing already built. Nothing is illustrated outside the project and nothing is drawn as stand-in art.
8. **The Mars missions in the Passport.** All eighteen are now built, so the question has gone. A mission not yet completed, on any chapter's page, is a pale picture of its place with its name, with no padlock and no empty badge shape.
9. **Read-aloud.** The browser's own voice, limited to voices that work on the device, now. Recorded voices are left for later, because they need a large download and a new recording after every change of words while the words of nineteen games are still changing. One voice reads everything; Florence has no voice of her own.
10. **The jobs screen and Robot Farm's questions.** The jobs screen is replaced by the one career sentence beside the badge. Robot Farm asks three questions again, as the brief keeps three for every game.
11. **A change to the server's `/api/me`.** Not needed and not made. "New" is read from the player's own box in the browser.
12. **Building before a playtest.** Yes. The brief's stage 3 playtest is not waited for; in its place, the creative play is proved in Eco Town and City Streets and judged from pictures before the other ten games are built.

**New decisions.**

13. **Eco Town's own rewards.** Community Planners already holds the brief's game 1 rewards (the badge "Town Designer", the fact "The City That Drinks Rain", "My Dream Neighbourhood" and the label "Working with AI"), and it keeps them. Eco Town therefore needs a badge title, a career sentence, a fact, a concept label, a briefing and a creative play of its own, which the brief does not give. Eco Town's director proposes them and the writer writes them (section 11); the working direction is a badge about making a town that is good for nature, and a creative play of planting and lighting the child's finished town. The other way round, giving Eco Town the brief's rewards and inventing new ones for Community Planners, would undo finished and judged work.
14. **The Future Earth Explorer badge needs the eighteen numbered missions only.** Community Planners and Game 0 do not count for it, because the brief says eighteen.
15. **No chapter badges.** The brief names none and defers further badges.
16. **The Passport shows no name and no count.** Not the learner's made-up badge name, so that the two kinds of "badge" are never mixed up, and no "5 of 18".
17. **A child who left before the reveal** meets the debrief, the questions and the reveal the next time the game is opened, before the three choices. The brief asks that the debrief is never lost; the questions can still be skipped.
18. **No clock for the nine minutes,** and no shorter creative play after Game 0. Both are design targets in the brief, and a countdown would turn free play into a task.
19. **The briefing is its own card after the opening journey,** with the band hidden, and not a sentence in Florence's band, because the approved briefings speak about Florence and not as her.
20. **Three approved briefings go to the writer** (games 5, 11 and 14), because as written they say or suggest that Florence may be wrong or incomplete.
21. **The speaker button sits on the corner of Florence's picture in the band,** so that no game's layout moves. It is yellow because it can be pressed, and it is never the travelling outline.
22. **Online voices are never used,** even where they are the only good ones, because they send the words away from the device.
23. **Clues go from the discovery book** together with the face-down card. A child can no longer read what they might still find; the glass's rim is the only sign that more exists.
24. **"Start a new game" becomes the same as "Replay Mission"** in every game, so that it can never again wipe what was earned.
25. **The start page's "finished" tests stay a second copy,** with a script that fails when the two copies disagree, because a file of the start page cannot import from the concepts folder before the site is built.
26. **Game 0's park and family are new** (Mina, Joss and their gran), and are not people of any mission, so that Game 0 fits before any game.
27. **Better pictures on a machine with a graphics card are wished for, not required.** The cloud's pictures are released if no such machine is to hand.

---

## 11. Words needed

Every sentence below is written by the writer, to the house rules in `tools/text/prompt.md` and the owner's word rules. None may say or suggest that Florence can be wrong, incomplete or unsure, none may say "swipe", "points", "locked", "score" or a number of missions, and none may promise that anything is saved or will be there on another computer. Lengths are the most that the place was designed for; if a clear sentence needs more, the place is made larger. The owner's own words ("Continue Creating", "Replay Mission", "My Discoveries") and the brief's badge titles, career sentences and briefings are used word for word and are not listed, except where marked.

**The reveal and the finished mission (in `explorer/words.js`).** The shell's present words (`goOn`, `keep`, `turn`, `turnBack`, `toMap`, `replayAsk`, `replayYes`, `replayNo`, `undo`, `reset`, `leave`, `resetAsk`, `resetYes`, `resetNo`) are already written and are kept.

| Id | Where | What it must say | Most |
|---|---|---|---|
| `W-explorer-line` | Florence's band, the Explorer stage | That the child has now completed every mission on Earth and on Mars, and that this badge is for that | 30 words |
| `W-explorer-title` | Under the Explorer badge | The brief's title, "Future Earth Explorer" (to be confirmed as it stands) | 3 words |
| `W-found-list` | Small button in "My Discoveries" | That it shows the discoveries the child made | 4 words |
| `W-create-start` | Button on the invitation | Start creating | 3 words |
| `W-create-leave` | Band button during creative play | That the child has finished creating for now | 4 words |
| `W-world-ask` | Florence's band, the question about replacing a world | That there are two worlds, the one made before and the one just finished, and the child chooses which to go on creating in | 35 words |
| `W-world-keep`, `W-world-new` | The two buttons under the pictures | Keep the one I made before; start from the new one | 6 words each |

**The Passport.**

| Id | Where | What it must say | Most |
|---|---|---|---|
| `W-passport-name` | Its title, and under the pointer on its button | The Passport's name, from the brief's "Explorer Passport" | 3 words |
| `W-passport-say` | Florence's band | That these are the places the child has finished, with their postcards and badges, and that a postcard can be clicked | 30 words |
| `W-passport-say-none` | Florence's band, nothing completed | That each mission the child finishes will put a postcard and a badge here; nothing about anything missing | 25 words |
| `W-passport-close` | Band button | Close the Passport | 3 words |
| `W-passport-back` | Small button on a mission's page | Back to the chapter | 3 words |
| `W-concept-*` | Under each mission's name | The brief's nineteen "Passport AI concept" labels are used as they stand; the writer checks each for a child of ten and proposes a plainer one where needed (for example "Algorithmic recommendations" and "Autonomy and human oversight") | 5 words each |

**The briefing card.**

| Id | Where | What it must say | Most |
|---|---|---|---|
| `W-brief-go` | The card's button | Begin the mission | 3 words |
| `W-brief-wild` | Game 5's briefing | The brief's briefing, with the certain-sounding thing made a machine by the river (the cameras or the recorder) and not Florence | 40 words |
| `W-brief-rescue` | Game 11's briefing | The brief's briefing, with the incomplete or misleading reports belonging to the machines that send them, and the child working out with Florence which reports to check again | 40 words |
| `W-brief-mland` | Game 14's briefing | The brief's briefing, with the practice map being out of date, and nothing about Florence's information being incomplete (if Mars Landing's own written words already do this, they are used) | 40 words |
| `W-brief-eco` | Eco Town's briefing | The role (the child plans a new town with Florence), the problem (a town that is good to live in and good for nature) and one question about AI (Florence suggests plans, the child tests them and decides) | 40 words |

**Read-aloud.**

| Id | Where | What it must say | Most |
|---|---|---|---|
| `W-speak-read`, `W-speak-pause`, `W-speak-on` | Under the pointer on the speaker button, in its three states | Read this aloud; pause; carry on reading | 4 words each |

**Game 0.** Florence speaks in the band unless the place says otherwise.

| Id | Where | What it must say | Most |
|---|---|---|---|
| `W-starthere-name` | The sign, the Passport's button, the start page card | The brief's "Start here" | 2 words |
| `W-sh-hello` | Scene 1 | Who Florence is (an AI helper and the child's companion); that she can help with ideas, find patterns and make predictions; and the true thing that replaces the brief's line: she knows only what she is told and what she can measure, so they will work it out together | 45 words |
| `W-sh-next`, `W-sh-build`, `W-sh-skip`, `W-sh-go` | Buttons | Next; build it; skip the introduction; go on to my mission | 4 words each |
| `W-sh-ask-1` | The sentence card, scene 2 | A request to Florence to put a bench, a swing and a flower bed in the park, with nothing about who it is for | 16 words |
| `W-sh-ask-go` | Button | Ask Florence | 2 words |
| `W-sh-why` | Scene 3 | That Gran is too hot and the ball is in the pond; that Florence put the three things in as she was asked; that nobody told her who was coming or what they need; and that the child can find out what Gran needs | 45 words |
| `W-sh-clue` | The clue card, Gran's words | That the bench is in the sun and she needs to sit in the shade on a hot day | 18 words |
| `W-sh-ask-2` | The sentence card, scene 5 | The same request with one gap: so that Gran can sit … | 22 words |
| `W-sh-opt-shade`, `W-sh-opt-sun`, `W-sh-opt-gate` | The three word buttons | In the shade; in the sun; by the gate | 3 words each |
| `W-sh-again` | Scene 5, after the sun or the gate | That Florence put the bench where she was asked, what happened to Gran there, and that the child can look at the clue and ask again | 30 words |
| `W-sh-predict` | Scene 5, with the shade | That the blue patch is where Florence predicts the tree's shadow will be at 12:00, and that they can build it and check | 28 words |
| `W-sh-right` | Scene 5, when the shadow reaches the patch | That the shadow is where she predicted and Gran is cool; that clear words and a check made the plan better | 25 words |
| `W-sh-decide` | Scene 6 | That both places for the swing are good, what each would be like, and that which is better is for the people who use the park, so the child decides | 40 words |
| `W-sh-card-bench`, `W-sh-card-room` | The two picture cards, scene 6 | Gran can watch the children; more room to run | 6 words each |
| `W-sh-close-1` | Scene 7, first paper line | An AI can find patterns, make suggestions and predict things | 14 words |
| `W-sh-close-2` | Second | It knows only what it is told and what it can measure, so say clearly what you want and check what happens | 24 words |
| `W-sh-close-3` | Third | People decide what matters | 8 words |
| `W-sh-bye` | Scene 7 | That the child is ready, and that Florence will be in every mission | 18 words |
| `W-sh-offer` | The offer sheet | That this is a five-minute start with Florence for anyone new, and that the child may do it now or go straight to the mission | 30 words |
| `W-sh-offer-yes` | Its first button | Start here first | 3 words |
| `W-sh-offer-no` | Its second button, before the mission's name | Go to | 2 words |
| `W-sh-card` | The start page card | One sentence on what Game 0 is: meet Florence and find out how to work with an AI, in five minutes | 22 words |

**For each of the twelve older games,** listed here so that every director asks for the same things under the same ids in the game's own `WORDS-NEEDED.md`: `R-title` (the postcard's title), `R-line` (Florence's celebratory sentence, 25 words at most, about what the child did and not how well), `R-fact-title` and `R-fact` (the brief's selected fact, proofread, 40 to 60 words), `R-invite` (Florence's sentence on the creative invitation, 25 words), `R-challenge` (the optional challenge, where the brief gives one, 20 words), and for games 1 to 3 one `why` sentence for each event of the ledger. Eco Town also needs `R-badge-title`, `R-career` and `R-concept`, which the brief does not give (decision 13), and Robot Farm needs its third question.

---

## What was and was not checked for this plan

Read for it: the brief's catalogue rules, its delivery sequence and each mission's briefing, badge, career sentence and concept label; the audit; the Mars agreement's sections 4 and 5; the shell's README and its `attempt.js`, `keep.js`, `finished.js` and the head of `rewards.js`; the READMEs of `debrief/` and `discovery/`; `world/state.js` and the head of `world-map.js`; Community Planners' `yard/record.js`; the kit's band; the archived game's `voice.js`; and the server's answer to `/api/me`.

Not done: no picture was rendered and no page was opened. The Passport's sizes, the place of the "Start here" sign, the speaker button on Florence's picture and the briefing card's size are figures on paper, each with a test picture named in section 8.2. The six Mars games' and Community Planners' closing code was not read level by level, so builder H may find a stand-in that this plan did not foresee, and reports it. The per-game audits were read only for Eco Town and City Streets. Whether a Windows voice truly pauses and resumes was not tested and cannot be tested here.
