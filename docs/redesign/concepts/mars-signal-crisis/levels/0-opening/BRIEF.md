# Level 0: the opening

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads comes from the writer's file; this brief names each by its number in `../../WORDS-NEEDED.md` and says what it must say. Nothing on the screen says "trial" or "placeholder". About 2 minutes, which is Part 2's time for the introduction and briefing; the title, the Mars map and the ride take about half a minute of it. The level was shortened on 22 December 2026 to fit: the child now sends Mop one order and not three, and the page that asked the child to try is gone. Port 9481.

## What this level is for

The child arrives, is given the mission in the owner's approved words, makes their own signal (a colour and a call sign of three shapes), and finds out with their own hand the one idea the hour rests on: a machine obeys any order that carries the crest, whoever sent it. The child finds this out with Mop, the sweeping robot, so that it is funny and harmless.

## Place, camera, time and light

- **The title screen, the Mars map and the ride** come first, as section 6 of the direction says, built with the shared world module. In the ride Idris drives, and Leila's photograph of supper with its grey blocks, a picture with no words, is clipped to the salad crate and stays clipped to it in the yard. The yard below is not built or started until the buggy arrives.
- **Then the yard on Signal Ridge at 14:20**, a bright afternoon with a butterscotch sky. The camera stands in the yard at a child's eye height, looking north-east, and never moves after the arrival.
- **Behind everything**, filling the top right of the picture, the Big Dish turns slowly against the sky. The plain and two far masts show under it, pale and pink.
- **At the left** is the south-west wall of the Signal House with its door. The door has a blank white panel, 80 pixels wide and 150 tall, at x 80 to 160 and y 150 to 300, where the call sign will be painted. **Rafi** stands beside it with a paint pen, at least 280 pixels tall. The flag flies above, plain white at first.
- **In the middle**, behind the workbench, stands **Noor** with her mug, at least 320 pixels tall, at about x 640.
- **The workbench** runs along the bottom of the picture from x 30 to x 920, with its top between y 390 and y 530. Three groups of things appear on it, one group at a time, each on yellow plates:
  - four paint pots (sky blue, rose pink, leaf green, violet) at x 80, 170, 260 and 350, y 410;
  - six shape tiles (circle, triangle, square, star, moon, drop) at x 80, 165, 250, 335, 420 and 505, y 500;
  - one order card at x 770, y 470, 110 pixels wide, a picture with no sentence: Mop sweeping the step.
- **Mop** stands on the ground at the right, at about x 1040 and y 420, at least 150 pixels wide. An open tool crate with a hinged lid stands beside it at x 1160. **Idris** lifts the salad crate off the buggy at the far right edge, at least 240 pixels tall.
- A small aerial on the Signal House roof and a thin beam from it towards North Mast show at the top left, below the top strip.

## Step by step

1. **Two instruction pages** (`pages()`, `seen: 'marssignal.opening.told'`).
   - Page `told-1` is the mission briefing, exactly as the owner approved it: "Your Mars communication network is experiencing some strange signals. Investigate what is happening and help Florence keep important information flowing." When a shared briefing card exists it replaces this page.
   - Page `told-2`. Noor's bubble opens above her (W0.3): it must say who she is and that every message in the settlement passes through this house. Florence (W0.4): it must say that the child needs a signal of their own, a colour and a call sign, so that their messages can be told from everybody else's. The page's button is "Next".
2. **The colour.** The four paint pots rise onto the bench. Florence (W0.5a) asks the child to choose a colour for their signal. A click on a pot is a decision: the flag, the field dishes in the crate by the door and a sample bead of light that hangs over the bench all take the colour within a fifth of a second. The child may click another pot at any time until the end of the level. No pot has the turning outline.
3. **The call sign.** When a colour is chosen the six shape tiles rise. Florence (W0.5b) asks for three shapes, in any order the child likes. Each click on a tile is a decision; the shape appears in the next of three places on the door panel as Rafi draws it with a squeak. A tile already used stays on the bench and may be used again. A small still yellow button beside the tiles (W0.6, it must say that it wipes the three shapes off) appears once a shape is drawn. When three are drawn, Rafi caps his pen and steps back, and the bead over the bench shows the three shapes inside it.
4. **One order for Mop.** The order card rises and has the turning outline. Florence (W0.7): it must say that Mop does whatever order it is sent, and ask the child to click the card to send Mop an order. When the card is clicked, a bead in the child's colour runs from the roof aerial down to Mop in one second, Mop's lamp lights, and Mop sweeps the door step in about three seconds. The story then goes on by itself to step 5, because the next thing is something that happens to the child.
5. **The order that nobody sent** (held with `hold()`, name `strange`). A white bead comes in along the beam from North Mast by itself, with Old Echo's three faint falling notes. Mop's lamp lights exactly as before. Mop trundles to the tool crate, climbs in and pulls the lid shut on itself. A card stands up on the crate: it has the crest, the same heading as the child's cards, and a picture of Mop in a box. Noor lowers her mug. Noor's bubble (W0.8): it must say that nobody here sent that order. Florence (W0.9): it must say that the order carries the crest and says it is from the Signal House, that Mop obeyed it as it obeys every order with the crest, and that the log does not show who sent it. "Next".
6. **Letting Mop out.** The crate's lid carries a yellow ring and is the next press. A click opens it; Mop pops up with a cloth on its head and its lamp blinking. This is the only press in the level that is neither a decision nor a move on.
7. **The end.** Rafi puts a hand to his headset. Rafi's bubble (W0.10): it must say that the same kind of order has just reached the Rover Garage. Florence (W0.11): it must say that the map table in the Signal House shows where every message has been. Button at the right end of the band: the words given by `?next`, or "Play again" when opened by itself.

## Where the words wait, and which press is the next one

- Nothing moves on by itself. Pages `told-1` and `told-2` and the held place `strange` wait for the child. The one place where the story goes on by itself is from Mop's sweeping to the order that nobody sent.
- **The next press**: "Next" on each page; no pot and no tile has the outline, because they are the child's own choice, and Florence's instruction stands in the band until three shapes are drawn; then the order card; then "Next" on the held place; then the crate's lid; then the last button.
- No "Pause", because no clock moves.
- The discovery glass shows in the band but this level makes no discovery.
- **Review and recovery.** The colour can be changed at any time. The three shapes can be wiped and drawn again. The opening can be opened again from the ridge map, where it starts at step 2 without the ride, so that the child can change their signal at any time; every later level reads the newest one.

## What each choice changes

The child's colour is the colour of every bead the child sends, of the child's field dishes and beams, of the flag and of the pennants on the rovers, in every later level and on the ridge map. The three shapes are the child's test pattern in Relay Repair and are stamped on the rule plate in the final challenge.

## The record

Field `sign`: `{ colour, shapes: [a, b, c], sent: true }`. Ready-made value: sky blue; circle, star, triangle.

## Sounds

The thin wind and the flag tapping; the pot's lid; Rafi's pen squeak; the glass ping of a bead; Mop's brush purr and its three small acts; Old Echo's three falling notes, quiet; the crate lid's thump and creak; the radio crackle at the end; the tune at the end.

## The counts expected

Presses that only move on: 1. "Next" presses: 3 (two pages and the held place). Decisions: at least 5 (a colour, three shapes, one order). Longest wait: 5 seconds (Mop climbing into the crate). First action: "Next" within 6 seconds of the yard starting.

## The sample path for `play.mjs`

Title, "Start", the Mars map, the sign, the ride; turn the two pages, waiting 30 seconds on each without the mouse; choose rose pink, then change to sky blue; draw circle, star, moon; wipe them; draw circle, star, triangle; send the sweeping card; wait 30 seconds on the held place; "Next"; open the lid; the last button. The `--again` path uses "Skip the ride" and "Skip the instructions".

## Names for `?at=`

`told-1`, `told-2`, `colour`, `shapes`, `card`, `sent`, `strange`, `lid`, `end`.

## What a builder must picture to prove it

At 1280 by 720 and at 1366 by 768: the yard with the pots, the tiles and the card on the bench and nothing closer than 64 pixels; the flag, dishes and bead in each of the four colours; the door panel with three shapes; a bead half-way to Mop; Mop in the crate with the card standing; the briefing page with every word of the approved text whole.

## Finished when

- The approved briefing is shown word for word.
- Every pot, tile and card answers a click within a fifth of a second, and the colour and shapes show on the flag, the dishes, the bead and the door.
- The false order's card and bead cannot be told from the child's own by their look.
- Every page is unchanged after 30 seconds without the mouse.
- The bench never shows more than one new group of pressable things at a time, only one thing has the turning outline in every picture, and nothing glows.
- `play.mjs` runs both paths to the end.

## The three things most likely to go wrong

1. The Martian ground and sky read as the button yellow. Keep them redder and duller, and take a picture with the pots on the bench to prove that the yellow plates are the only yellow.
2. Eleven pressable things crowd the bench. Bring the groups up one at a time and keep the spacing given.
3. Mop's trip into the crate reads as a fault of the game and not as a joke. Give it the same lamp and the same eager little run as the child's own orders, and let Noor and Rafi react.
