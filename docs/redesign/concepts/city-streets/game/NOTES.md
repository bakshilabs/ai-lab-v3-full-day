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
