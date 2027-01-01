# City Streets, the whole game: notes

This folder joins the six playable parts of City Streets into one game of seven steps. It was made on 30 November 2026. Every word that this folder puts on the screen is a placeholder, and the page says so.

## What the child sees

The start screen shows Cross Street as car town at 8:00, with all four lanes full of waiting cars, the clock tower at the end of the street and the family on the pavement. The title carries the number of the game, which is 2. Florence's band is under the picture, with seven squares that show which step comes next, and one big yellow button that says "Start".

**Since 8 December 2026 (../CLICK-AUDIT.md, last section):** inside a part the corner holds one round map button with no list, which goes back to the start screen. The start screen has no corner button; "Music on", "Start a new game" and, on the site, "AI Lab start page" are small buttons in its top right corner. The placeholder note is not shown.

When the child presses "Start", the first part opens and fills the page under a narrow dark bar. The bar has a button that leads back to the start screen, the number 2 and the name of the game, a short line that says the words are placeholders, the words "Part 3 of 7" with the name of the part, and the seven squares. A square gets a tick when its part has ended, and the square of the part that is being played is larger.

**Since 7 December 2026 (../CLICK-AUDIT.md):** the narrow dark bar is gone. Each part fills the whole page, and the bar's controls ("Back to the start screen" and "Music on") sit in a round yellow corner button at the top left, whose list also names the part and its number. The part's name shows as plain words for about three seconds when it opens. The seven numbers with their ticks show only on the start screen, and "Start a new game" and "AI Lab start page" sit in a corner button there. The play-through now uses a window of 1280 by 720. Some sentences below describe the bar as it was.

When a part reaches its last screen, that screen has one yellow button to go on. Pressing it opens the next part straight away. The order is the opening, Traffic Detective, Build the Bus Network, Redesign the Street, the Shuttle Test, Morning Rush with the concert, and the closing. After the closing nothing follows, so the button in the bar turns yellow and leads back to the start screen, which then offers "Play again from the start".

If the child goes back to the start screen in the middle of the game, the start screen offers "Carry on" and "Start a new game". There is no score, no money, no stars, no timer and no way to fail.

## How the game is put together

- `index.html` is the page. It loads the design tokens, the kit's style sheet, `game.css` and `game.js`.
- `game.js` holds the placeholder words, the list of the seven steps, the start screen, the frame that holds a part, the hand-over and the jump for checking.
- `game.css` is the look of the title, the seven squares and the bar.
- `play.mjs` plays the whole game through and saves its pictures.

Each part is loaded from its own folder in a frame, exactly as it is. Nothing is copied, so a later repair to a part reaches the game by itself. The start screen is built from the shared district at `better: 0` and from the kit's blocks and family. The kit and the district are not changed.

The game opens every part except the closing with `?next=Go on to the next part` in its address. Every part already had a hook for this. With it, a part adds a button with those words to its last screen and tells the page that holds it when the last screen shows and when the button is pressed. The opening does not need the words, because it always has its own button, "Go on to Traffic Detective". The closing has no button to go on, because nothing follows it.

The parts do not all use the same name in their messages. The opening, the closing and Traffic Detective send `{ cityStreets: 'end' }` and `{ cityStreets: 'next' }`. Build the Bus Network, Redesign the Street, the Shuttle Test and Morning Rush send `{ cityStreetsPart: 'end' }` and `{ cityStreetsPart: 'next' }`. The game listens for both, so no part had to be changed.

Every part still puts "Play again" on its last screen. Inside the game that button should not be offered. I did not rewrite any part for this. The game looks into the frame, which is a page of the same site, and puts out of sight any button whose words are exactly "Play again". If a part renames that button, it will show again inside the game, and it will then only play that part again inside the frame.

The game passes `speed`, `fx`, `plain` and `fps` from its own address on to every part.

## The record

The parts read and write the record themselves, in `localStorage` under `citystreets.v1`. The frames are pages of the same site as the game, so they all share one record. The game itself only empties the record when "Start", "Start a new game" or "Play again from the start" is pressed, and fills it when a step is opened directly for checking. The game keeps one number of its own under `citystreets.game.v1`, which is how many steps have ended.

I read every writer and every reader. The shapes match, and I changed no reader.

- The opening writes `goal` as `'cars'`, `'bus'` or `'crossing'`. The closing reads it in that form.
- Build the Bus Network writes `route` as `{ stops: [names], servesFarHomes }`. Morning Rush and the closing read it in that form. Both use only the number of stops and `servesFarHomes`.
- Redesign the Street writes `street` as six of the words `cars`, `bus`, `bikes`, `trees`, `parking` and `walking`. Morning Rush and the closing read it in that form.
- The Shuttle Test writes `shuttle` as `{ passed, notPassed, untested }`. Morning Rush reads `passed` and looks for the word "dark" in it, which the Shuttle Test's name `dark` satisfies. The closing reads `passed` and `untested`. Neither reads `notPassed`.
- Morning Rush writes `rush` as `{ change: text, concert: [three texts] }`. The closing reads it in that form.
- The closing writes `districtGoals`. Nothing reads it.

There are three small points of meaning, which are not faults of shape, and I left them alone.

- The Shuttle Test puts every mixed test that was never tried into `untested`, beside fog, snow and ice. In my test that list had nine names, so the closing will say that nine situations are still untested.
- A mixed test such as `dog+dark` in `passed` also contains the word "dark". Morning Rush would therefore let the shuttle run at night if the shuttle had passed only a mixed test in the dark and not the plain test in the dark. On the sample path both are passed.
- Nothing reads the `goal` except the closing. Morning Rush does not use the goal that the child chose in the opening.

## Opening a step directly, for checking only

`index.html?step=4` opens step 4 without the start screen. The game first writes a ready-made record of steps 1 to 3 and removes anything from step 4 or later. The ready-made values are in `READY` in `game.js`, and each has the shape that its part writes. `&part=` adds a piece of the part's own address. For example, `index.html?step=5&part=at%3Dplate` opens the Shuttle Test at its plate, and `index.html?step=1&part=jump%3Dresults` opens the opening at the choice of the goal.

## Edits inside the parts

I made no edit inside any part. Every part already had the hook that the game needs. I did not touch the level kit or the district.

## How to run it

Serve `docs/redesign` and open `concepts/city-streets/game/index.html`.

`node play.mjs` plays the whole game on port 8818 with the sample choices of the parts' own play scripts. It saves `0-start-screen.jpg`, then for each step one picture at its start and one at its end (for example `3a-build-the-network-start.jpg` and `3b-build-the-network-end.jpg`), and `8-back-at-the-start-screen.jpg`, all in `pictures/play/`. It prints the record as each step begins and ends, the buttons that can be seen on each last screen, the record at the end and the number of page errors. `--speed 3` plays the animations three times as fast. `--from 4` starts at step 4 with the ready-made record, and `--to 5` stops after step 5. `--out` names another folder for the pictures.

The window of the play-through is 1280 by 760, so that each part has exactly 1280 by 720 under the bar of 40 pixels.

## What I checked

- I looked at the start screen in one test picture at 1280 by 720.
- I tested the hand-over from the opening into Traffic Detective. I opened the opening at the choice of the goal, chose "People cross safely", and saw the last screen inside the game with only "Go on to Traffic Detective" on it. The record held `goal: 'crossing'`, the first square had its tick, and the button opened Traffic Detective with the bar showing "Part 2 of 7".
- I tested the hand-over from the Shuttle Test into Morning Rush. I opened the Shuttle Test at its plate with the ready-made record, took the first ride, and saw only "Go on to the next part" on the last screen. The record then held the shuttle's own lists beside the ready-made goal, route and street. Morning Rush opened and Florence said "Your bus route, your street and your shuttle are all here", which she says only when all three were found in the record.
- Neither test reported a page error.

## What I did not check

- I did not run `play.mjs`. Its click sequences were taken from the parts' own scripts, without their holds and their pictures in between, and none of the seven has been run through the frame. The helper's run is the first real test of it.
- I did not test the hand-overs out of Traffic Detective, Build the Bus Network, Redesign the Street or Morning Rush, or the end of the closing. I read their code, and each sends the same messages as the two I tested.
- I did not see "Carry on", "Start a new game", or the start screen after the closing.
- I did not try any window other than 1280 by 720 and 1280 by 760, and I did not hear the sound.
- I did not try the game inside a published page.

## What is still weak

- The opening and Traffic Detective were being repaired while this was made. If their buttons were renamed, `play.mjs` will stop at that step and say what it was waiting for.
- Going back to the start screen in the middle of a part loses the child's place in that part without asking. "Carry on" then starts that part from its beginning.
- The bar takes 40 pixels from the height of every part. The parts were made for 720 pixels and more, so on a screen with less than 760 pixels of height each part is a little shorter than it was made for.
- Each part shows its own chip with "2 City Streets" under the bar, which also shows "2 City Streets". The number is right in both, but it is said twice.
- Putting "Play again" out of sight depends on the exact words of that button and on the game being allowed to look into the frame. A cleaner way would be a one-line change in each part, which I was asked not to make without need.
- The game has no "still playing" signal for the live site, which Eco Town's game has. It has had background music since 7 December 2026, described in `../MUSIC.md`. The "AI Lab start page" button exists, but it shows only at an address that I guessed (`eco-town/concepts/city-streets/game/`), and it has not been tried.
- On a published page the browser may refuse to remember anything inside a frame. The game would still play, but every part would then fall back on its ready-made values, and nothing would pass from part to part. This must be tried before the game is published.
- The start screen is one still picture. Nothing moves in it, and the third member of the family stands close to a shop front.
- The words of the start screen and the bar are mine and are placeholders.

## The Mission Debrief and Florence's three questions (7 December 2026)

The closing (step 7) now shows the Mission Debrief on a bus-shelter poster and then Florence's three questions, before the Goal board. How it works is written in `../opening-and-recap/NOTES.md`. For the game this changed three small things. Traffic Detective is listed as writing `detective`, the ready-made record `READY` has `detective: { asked: ['cars', 'vehicles', 'people'] }` (the words the part's own play script chooses), and `play.mjs` passes the debrief and answers the three questions with the answer Florence was looking for. `debrief-check.mjs` plays the debrief and the questions with real mouse clicks at the four screen sizes and with a played, an empty and a partly played record, and saves its pictures and a contact sheet in `pictures/debrief/`.

## Part 2 carried out (28 December 2026)

This section says how `PART-2-PLAN.md` was carried out. Where it disagrees with an older section above, this section is right.

**What the child meets now.** The first visit offers "Start here" once, and the child can go straight on. "Start" plays the journey, then the shared briefing card over car town, then the six parts, then the goals on the bridge. The Street Studio opens by itself with its invitation, and any moment of it can be left. Then come the Mission Debrief, Florence's three questions, the postcard with the badge and (with enough discoveries) the stamp and the fact, a short farewell on the bridge, and the three choices over the green street.

**What was built.**
- `rewards-data.js` holds the title, line, badge, fact, briefing and invitation. `rewards/` holds the pictures and the page they were taken from (`shoot.html`, `shoot.js`). `explorer/passport/ready.mjs` lists the mission as ready.
- `game.js` was rewritten round the shared record `mission('roads')`: the squares of finished parts can be pressed, the ending is remembered stage by stage, `?open=create` and `?open=replay` work, and "Replay Mission" keeps every reward.
- `../district/discoveries.js` is the ledger. The five parts call it, and the opening shows the glass. Redesign the Street gained the descriptions of the strips, the bus stop's place, the friend who walks to it, and `streetMore` in the record.
- `../opening-and-recap/closing.js` plays in three pieces (`?seg=goals`, `debrief`, `farewell`). Without `seg` it plays as before.
- The edits in `../street-studio/PENDING-EDITS.md` were applied. `games/ecotown/build.mjs` copies the `street-studio` folder; that script was not run.

**Choices made where the plan was open.**
- The first place for the bus stop stands one unit further west than in the plan, because a street lamp stood in it.
- The band in Redesign the Street is at least 256 high, which an earlier repair had set; the plan says 244.
- `street.revise` counts only when "Change the street" comes from a result after the first one, because the first street is the game's and not the child's.
- When the child leaves the Street Studio with the round button before the ending is over, the start screen shows one sentence and "Carry on", which goes on with the ending.
- A game that was finished before Part 2 existed is counted as completed, and its ending waits to be seen.
- The last square played by itself plays only the goals, and ends with "Back to the start screen".
- The debrief and the farewell do not show the opening title, because they are pieces of the ending; the title lay over the debrief's board.
- The small button on the choices keeps the shared words "Go to the map". The music of the closing plays on through the postcard.
- On the postcard the clock tower stands left of the middle and not in the upper right third. This place is decided (`PROUD-PLAN.md`, small faults, item 2), because the Discovery Stamp lands on the upper right corner of the postcard and would sit under or beside the clock there. The whole clock can be seen.

**The scripts.** `play.mjs` plays the whole new order, and `--size 1366x768 --from 7` plays only the ending. `creative-play.mjs` plays every tool of the Street Studio from a finished game. `part2-check.mjs` makes the named checks of section 11 of the plan. `careless.mjs` and `debrief-check.mjs` follow the new order. Their pictures go to `pictures/part2/`, and the contact sheet is `pictures/part2/sheet.jpg`.

**What was checked (28 December 2026).** The whole game was played at 1280 by 720 to the three choices with no page error. That play found 13 of the 15 discoveries, which is the attentive path of the plan, and got the stamp. The ending was played at 1366 by 768. `part2-check.mjs` and `creative-play.mjs` passed at both sizes, except that at 1280 by 720 `creative-play.mjs` ran with two wrong places for the last two decorations and a wrong expectation of the round corner button; the script was put right and then passed at 1366 by 768. The Explorer Passport shows the mission with its postcard and badge.

**What is not done, or not known.** The voice that reads the words aloud, the sound, and how smooth the movement is could not be judged on this machine. The parts' own play scripts now print the discoveries they earn, but they were not run again by themselves, because the whole play covers the same steps. On Cloudflare the pictures in `game/rewards/` may need adding to `KV_GAMES` in `worker/deploy.mjs` and `KV_GAME` in `worker/router.js`; neither file was changed. The kit's rule for every canvas in the picture (`.view canvas` in `level-kit/kit.css`) also catches the drawings in the shared question about two worlds; `game.css` corrects it here, and another game that gives a canvas to that question will need the same line.

## Small faults carried out (30 December 2026)

This section says how "Small faults: repair plan (30 December 2026)" in `PROUD-PLAN.md` was carried out.

- **Item 1, the journey said "You have finished Eco Town" on every device: done, with the first values.** `journey/eco-to-streets.js` now asks the shared catalogue whether Eco Town is finished on this device. When it is, the map step shows both sentences as before. When it is not, it shows only the second sentence. The writer's sentences are unchanged, and the sign of Eco Town keeps its tick in both cases. The old note in `W.label` is now empty, and the browser title of `journey/index.html` no longer speaks of a trial.
- **Item 2, the place of the clock tower on the postcard: left as it is, as the plan decided.** Only the sentence about it in this file was changed. No picture was changed.

**What was checked.** The map step was pictured at 1280 by 720 and at 1366 by 768 in five cases: no record, the check word for Eco Town, the check word for another town, a device record with all six levels, and a device record with five levels. The first sentence showed only for the check word for Eco Town and for the full record. `node play.mjs alone` in `journey/` gave 12 pictures, no page errors and no failed checks. The whole game was played at 1280 by 720 in two joined parts (steps 1 to 4, and step 5 to the three choices), with the animations three times as fast and the glow off, and gave no page errors. The pictures are in `pictures/small-faults-r1/`, and the contact sheet is `pictures/small-faults-r1/sheet.jpg`.

**Known about the scripts.** `journey/play.mjs game` (the joined half of that script) is out of date: it does not pass over the offer of Game 0, so it waits at the start screen. The plan did not ask for it, and `game/play.mjs` covers the same path.

## Engagement round (31 December 2026 and 1 January 2027)

The four items of City Streets in `docs/redesign/engagement/BUILD-PLAN.md` (CS-1 to CS-4) and its part of the music are built. Where the plan did not fit the code is in `ENGAGE-NOTES.md`. The contact sheet is `pictures/engage/sheet.jpg`, and the full pictures are in `pictures/engage/` of each part.

**What was pictured and checked, with real mouse events at 1280 by 720.**
- CS-1, the air that clears like a curtain: pictures before, during and after, with the edge part of the way across. A street with four car lanes does not play it. The results are the same as in the copy from before the round.
- CS-2, the lever: pulled by hand, pulled a little and let go, clicked once, and left alone. Every way opens the district with the same record, and the record is the same as before the round.
- CS-3, the stop before the model dog: a test that is not passed and a test that is passed after practice. The stopping places and the results are as before.
- CS-4, the carried strip: dragged, clicked into place, and let go off the street. The laid street is the same each way.
- Each item was also checked with less movement asked for. The results are the same.
- The play scripts of the street, the closing and the shuttle test passed, and then the whole game at one and a half times its speed, with 32 pictures and no page errors.
- The music: the whole play prints each stage and mood as it changes. The stages were 0, 1, 2 and 3, and the moods were far, low, full and bright, each at its moment. Every test began with a dip to about a third, and so did the reveal.

**What a person must still judge.** Every sound (the rustle, the slap, the chords), the music's moods, layers and dips, and whether the movements feel right at full speed: the curtain, the lever under the hand, the wave of toys, the slow moment before the stop, and the strip's weight. The edge of the curtain is quiet in a still picture, because the haze is thin near the camera.

**The scripts.** `engage.mjs` is beside the play script of each changed part, and `engage-kit.mjs` here is what they share. `play.mjs` of the street and the closing now also take `PORT` and `OUT` from the surroundings.
