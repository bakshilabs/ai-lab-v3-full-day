# The joined game and its town map

Read `DIRECTION.md` (all of it, and section 8a twice) and `SHARED-DISTRICT-BRIEF.md` first. Read `docs/redesign/concepts/city-streets/game/` (`NOTES.md`, `game.js`, `game.css`, `play.mjs`) for how a game holds its levels in frames, hands over on messages, keeps its own place and opens a step directly. Build in this folder. Your port is 8828. You are built last, after every level has been played through. You make no design decisions.

## The goal

The joined game is the town map. The child sees the whole town from above, clicks the sign of a level to play it, comes back to the map when it ends, and sees their own choices standing on the town. The child chooses the order where the story allows and can go back to any level already played. There is no start screen with a line of squares and no fixed line of steps.

## How the game begins

The page opens straight on the opening level (`levels/0-opening/`) in a frame that fills the page, if the game has never been played on this computer. The opening's own first screen, the world map with "Set off for Sky Routes", is the first thing the child sees. When the opening ends, the town map shows.

If the game has been played before, the page opens on the town map, with two quiet buttons at the top right: "Start a new game" (which asks once, in a small card, "Start again from the beginning? Your sky rules will be cleared." with the buttons "Yes, start a new game" and "No, keep my game") and "AI Lab start page".

## The town map

**Camera.** Eye (0, 150, 118), looking at (−3, 0, −3), field of view 40, with the high haze. It sways very slowly, 3 degrees to each side, once in 40 seconds. The time on the Sky Tower's clock and the light depend on how far the child has come: 9:00 after the opening, 10:00 when one mini-game is done, 12:00 when two are, 15:00 for three, 17:30 for four, and 20:00 with the night look when Thirty in the Sky is done.

**The town is built from the record** (`skyroutes.v1`), read again every time the map shows. Where `fleet` holds copies of the rules, the path and the pads, use those.

- `colour`: six delivery drones and two sky taxis of that colour fly slow ways between the Depot, the pads and the stops, at size 2.5.
- `licence`: the line of the child's first flight hangs over the town, with the sign "Your first flight".
- `pads`: the three pads stand on their sites with their rims in the fleet's colour, and the drones fly to them.
- `rules`: `noFly` glass (faint) stands on every painted cell, and the craft fly at one height or two.
- `way`: the clear path lies on the ground from the hospital to Old Town as a band of pale blue light of the chosen width; "the whole sky" shows as a pale blue edge round the whole plot, and "no path" as the dashed line only.
- `fleet`: thirty craft fly in place of eight.

When the child comes back from a level, the map first shows as it was before that level, and then what the level added appears while the child looks on, in 2 seconds, with the kit's ding: the pads drop on to their sites one after another, the glass rises, the line draws itself, the band unrolls, the fleet multiplies.

**The five people** stand at their places at 3 times their size: the nurse on the hospital roof, the teacher in the playground, the ranger on the jetty, the pilot by the hangar and the grandmother on the Hill Top green. When the pointer rests on one, a speech sign opens beside them, with no click: the nurse, "Sometimes we need medicine in minutes."; the teacher, "Please keep the sky above our school quiet."; the ranger, "The herons nest on this lake."; the pilot, "Aeroplanes land over the meadow. They cannot stop for a drone."; the grandmother, "The road up our hill is long."

**The level signs.** Each level has a large round sign on a post, 16 units across, standing above its place, with a simple picture and its name beneath on a paper strip.

| Level | Where the sign stands | Picture on the sign | Open when |
|---|---|---|---|
| Pilot Licence | above the Depot roof, (39, 24, −9) | a drone seen from behind | the opening is done |
| Landing Pads | above the Hill Top green, (−57, 26, −33) | a landing pad with an H | the opening is done |
| Sky Rules | beside the Sky Tower, (−4, 30, −30) | a red square with a drone going round it | Landing Pads is done |
| Make Way! | above the hospital roof, (−57, 32, −9) | a drone with a flashing light | Sky Rules is done |
| Thirty in the Sky | above the Sky Tower, (12, 50, −18) | many small drones | the four above are done |
| Your Rule Book | above Tower Square, (24, 22, −24) | an open book | Thirty in the Sky is done |

A sign that is open and not yet played has a yellow rim that glows and nods gently. A sign that has been played has a rim of the fleet's colour and a tick shape beneath its name, and can still be clicked. A sign that is not yet open is pale grey with a small padlock picture, and when clicked it says why in a small sign for 3 seconds: "First play Landing Pads.", "First play Sky Rules.", "First play the four other games." or "First play Thirty in the Sky."

Clicking an open sign glides the camera towards it for 1 second and opens the level in a frame that fills the page under a narrow bar. No sign covers another sign, a pad site or a person's face from this camera; if two would, raise one post.

**Florence** sits in the band under the map. Step title: "Sky Routes". Her words depend on how far the child has come:

- After the opening: "This is your town map. Two jobs are open: learn to fly at the Depot, or choose where the landing pads go. Click a yellow sign. You can do them in either order."
- When Pilot Licence is done and Landing Pads is not: "You have your Pilot Licence. The landing pads are waiting on the hill."
- When Landing Pads is done and Pilot Licence is not: "Your pads are built. Sky Rules is open at the Sky Tower, and your Pilot Licence is waiting at the Depot."
- When both are done: "Your pads are built and you can fly. Now the drones need rules. Click the sign at the Sky Tower."
- When Sky Rules is done: "Your rules are in the sky. An urgent job is waiting at the hospital."
- When Make Way! is done and the four are done: "Everything is ready for the full fleet. Click the sign above the Sky Tower."
- When Make Way! is done and Pilot Licence is not: "The hospital has its path. Your Pilot Licence is still waiting at the Depot."
- When Thirty in the Sky is done: "Thirty craft are flying by your rules. Your rule book is ready on Tower Square."
- When Your Rule Book is done: "Sky Routes is finished. You can play any part again, and what you change will change the town."

The label that says the words are placeholders stays on the page.

## A level inside the game

- The level is opened in a frame exactly as it is, with `?next=Back to the town map` in its address, and with `speed`, `fx` and `plain` passed on from the game's own address.
- The narrow bar above it, 40 pixels high, holds a button "Town map" at the left (which goes back to the map at once; the level's field in the record is as the level last wrote it), the words "3 Sky Routes" and the level's name, and the short line "The words are placeholders."
- When the level sends `{ skyRoutes: 'end' }`, the game marks it as played. When it sends `{ skyRoutes: 'next' }`, the game closes the frame and shows the town map.
- A level that is played again writes its field again, and the map then shows the new choice. Levels that were played after it are not cleared; they read the new values the next time they are opened.
- The game keeps its own list of played levels under `skyroutes.game.v1`. "Start a new game" clears that and `skyroutes.v1`.

## Music

Reuse the music module and pieces of `docs/redesign/concepts/game/` (`music.js` and `music/`) without changing them. Play one of the lighter pieces on the map and in steps 0 to 3 and 6, and the calmest piece, at a lower loudness, in steps 4 and 5. Music starts after the child's first press. Add no music files. Say in your notes that the owner has not chosen music for Sky Routes.

## The address

`?step=N` opens level N (0 to 6) directly, after writing the ready-made record of `DIRECTION.md` section 7 for every level before it in the order 0, 1, 2, 3, 4, 5, 6 and clearing the later fields. `&part=` passes a piece of the level's own address on. `?map=N` opens the town map as it stands when levels 0 to N are done, with the ready-made record. `?journey=off` is passed on to the opening.

## Counting for the lessons

On the map every click is the child's choice of what to play, so no press on the map only moves the story on. The child's first action on the map is possible at once. The whole game, on the sample path, has one fixed line only where the story needs it: the pads before the rules, the rules before the emergency, and everything before the thirty.

## `play.mjs`

It plays the whole game with the sample path of every level's own play script, in this order, to show that the order is the child's: the opening; Landing Pads; Pilot Licence; Sky Rules; Make Way!; Thirty in the Sky; Your Rule Book. It saves a picture of the map each time it shows (eight pictures, one before each level and one at the end), one picture at the start and one at the end of each level, and then: opens Landing Pads again from the map, keeps pads 1, 3 and 7, and saves a picture of the map with the pad moved; clicks a sign that is not open in a `?map=0` game and saves a picture of its words; and rests the pointer on the nurse for a picture. It prints the record after each level and every page error. `--from N` and `--to N` play part of it with the ready-made record. `--size` changes the window; the default window is 1280 by 720, so each level has 1280 by 680.

## How you will know it is finished

- A new game opens on the opening, and the town map shows when it ends, with two yellow signs.
- Pilot Licence and Landing Pads can be played in either order, and the other signs open as the table says.
- Every sign that has been played can be opened again, and the map changes when a level is played again with a different choice.
- After each level the map shows that level's mark arriving: the line, the pads, the glass, the band, the thirty.
- The map with the ready-made record shows the child's colour, three pads on sites 1, 3 and 6, five squares of red glass, a wide path and thirty craft, and it is night.
- No sign covers another sign, a pad or a face; every name is whole; nothing is cut at 1280 by 720 and 1024 by 768; no text is under 14 pixels.
- The frames share one record. Try the game once from a served page and say in your notes whether the record passes from level to level.
- "Play again" never shows inside the game.
- `play.mjs` runs through with no page error.
- `NOTES.md` says what the game is, how to run it, what you checked, what you did not check and what is still weak.
