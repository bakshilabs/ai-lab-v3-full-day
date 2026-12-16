# Level 0, the opening: "A hat for a fish"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words in quotation marks below are the words for the child's screen and are used exactly as written, unless `../../WORDS-WRITTEN.md` gives newer ones. A place marked "words needed" has no sentence yet: it is listed in `../../WORDS-NEEDED.md`, and you leave it empty until the writer's sentence is in `WORDS-WRITTEN.md`. Nothing on the screen says "trial" or "placeholder". About 5 minutes. Port 8881.

This brief was revised on 14 December 2026 to agree with `docs/redesign/GAMES-7-12-UPDATE.md`. The game now begins with a title screen and the shared world map, the instructions are pages, and only the next press has the turning outline.

## What this level is for

It brings the child from Festival Frenzy to the Invention Yard, lets them meet Popper, and gives them the first half of the idea of the hour as a joke they cause with their own hand in the first minute: an idea machine with nothing to go on makes polished, confident ideas that are for nobody. Then the child puts their own mark on the yard and hears the problem that the rest of the hour is about.

## Place, camera, time and light

- **The title screen and the world map** come from the shared world files in `../../../world/` (`titleBeat()`, `arrive()`, `worldState('inv')`, `mapLook()`), with the world built by `buildWorld()` from `../../../city-streets/journey/world.js` with `streets: true`. Read `world/README.md`. Section 6 of the direction says what the child sees. You build no title, cloud, ribbon or sign logic of your own.
- **The journey.** The 12-second ride on the Bubble Trike described in section 6 of the direction, which keeps the travel rules T1 to T9 given there. Use the journey engine with a route file in this folder, and check the route with `checkPath()` from `../../../world/path.js`. No two names on the world map may overlap; move one if they would.
- **The gate at 9:00 on the fair morning.** The Bubble Trike stops just inside the spanner arch. The sky is pale blue, the sun is low in the east behind the camera's right shoulder, long shadows run down Fair Lane, and bubbles drift across from the fountain.
- **The camera** stands at a child's eye height on Fair Lane at about (7, 4), looking west down the lane. It does not move during steps 4 to 8. Popper stands just left of the centre, three steps away, at least 420 pixels tall, with its lever on the side nearer the camera. Ms Fizz stands to the right of Popper, at least 380 pixels tall, with one arm flung wide. Juno leans on the trike at the bottom right, at least 300 pixels tall. Behind them are the row of sheds on the left of the lane, the Round with its fountain, the fair stage, and the tower at the back right with its clock showing 9:00. Other inventors cross the lane in the background.
- **The shed view, for steps 9 to 12.** The camera turns in two seconds to face the child's shed at (6, 5) from across the lane, so that the grey door fills the middle third of the picture and the flagpole is in view. Juno walks into the left of this picture, at least 300 pixels tall.
- **The corner and the band.** There is no band, no round map button and no discovery glass on the title screen. The band comes back with the world map. The round map button, which goes to the yard map, and Florence's discovery glass show from the arrival onwards (call `glass(DISCOVERIES)` then). No discovery is made in this level. The level's title, "A hat for a fish", shows for three seconds at the arrival with `showTitle()`.

## Step by step

Each step says what kind each sentence is (section 12 of the direction: an instruction page, a held sentence, a standing sentence or a remark) and names the one next press. The name in brackets is the step's `?at=` address.

1. **The title screen (`title`).** New game only. `titleBeat({ name: 'Impossible Inventions' })` over the cloud-covered world, built with `arrive({ wait: true })`. The one thing on the screen that can be pressed is "Start", which is the next press. The press starts the music and the yard's morning ambience and calls `begin()`. Nothing of the yard is built, heard or stepped behind this screen. This press counts as moving on.
2. **The world map (`map`).** The clouds part, the finished towns appear one after another with their ticks and rising notes, and the ribbon of light runs along the roads to this game's town. The sign of Impossible Inventions pops last and is the next press; pressing it early calls `finish()`. When the sign has popped, Florence's standing sentence appears in the band (words needed, item 1 of `WORDS-NEEDED.md`: it replaces the first plan's sentence, which told the child to press a button in the band). This press counts as moving on.
3. **The ride, 12 seconds (`ride`).** Juno pedals and the bubbles trail behind. One sentence of Florence's stays in the band for the whole ride: "This is Juno. She built this trike herself." It is not replaced during the ride. A child who has seen the ride before (the device remembers it under `inventions.ride.seen`) also has a small still yellow button, "Skip the ride", at the left of the band. A play of the opening from the yard map starts here.
4. **The arrival (`arrive`).** The trike stops and a bubble pops on the camera. The level's title shows for three seconds. Then one run of instruction pages, `pages()` with `seen: 'inventions.opening.told'`. "Next" is the next press on each page, and the picture cannot be pressed.
   - `arrive.1`, shown only when the ride was skipped this time: "This is Juno. She built this trike herself." with `point()` round Juno.
   - `arrive.2`: Ms Fizz, in a speech bubble: "Welcome to the Impossible Inventions Fair!" Florence: "This is Popper, the fair's idea machine. Popper makes ideas for inventions, very fast." with `point()` round Popper.
5. **The lever (`pull`).** Standing sentence: "Pull the lever and see." Popper's lever has a yellow handle, and it is the next press. A pull is one click on the handle.
6. **The child pulls the lever, three times (`ideas`).** Each time, Popper rattles for one second, rings its bell and pops a capsule into the tray. The capsule opens by itself and a small working model, about 150 pixels across, stands on the tray with a ticket above it. The three ideas come in this order, and the earlier models line up on Popper's stand so that all three can be seen at the end.
   - "The Fish Hat. Keeps any fish stylish in all weathers." A top hat floats on a tiny bowl, and a fish looks out from under it.
   - "Snail Skates. Four wheels for the snail in a hurry." A snail on roller skates rolls slowly backwards.
   - "The Moon Umbrella. Never let the moon get wet again." An umbrella opens over a small round moon on a stick.
   - After the first pull, the standing sentence is: "Popper's ticket says this keeps any fish stylish. Did anybody ask for that? Pull again." After the second: "Another one, just as fast. Pull once more." The lever stays the next press.
   - Each model can be clicked to do its small trick. The models are toys: they have no plate, ring or outline.
7. **After the third pull (`nobody`).** Juno laughs and Ms Fizz applauds. Then a run of three pages, without a `seen` name, with "Next" as the next press on each:
   - `nobody.1`: "Three ideas in a few seconds, and each one looks finished. But nobody asked for them."
   - `nobody.2`: "Popper has no eyes. It has never seen a fish, a snail or the moon." with `point()` round Popper's globe.
   - `nobody.3`: "All Popper ever gets is a brief card, and the slot is empty." with `point()` round the slot marked "Brief". The slot has no glow.
   - When the run ends, the last sentence stays, and the button "Find my workshop" appears at the right end of the band and is the next press (moving on).
8. **A fourth and fifth pull are allowed** while "Find my workshop" waits. They give two more nobody-ideas, "The Cloud Leash" and "Soup Socks", and then the lever only rattles and the standing sentence is: "Popper could do this all day. Let us give it something real to work on."
9. **The child presses "Find my workshop" (`shed`).** The camera turns to the shed view.
10. **The colour and the maker's mark.** Juno, in a speech bubble: "This shed is yours. It needs some paint!" Florence's standing sentence: "Every inventor at the fair has a colour and a maker's mark. Yours will go on your shed, and on everything you build today." Five paint tins stand in a row on the ground in front of the shed, each on a yellow plate: teal, coral, navy, plum and leaf green. The child is choosing among equals, so no tin has the turning outline. Clicking a tin paints the door in two seconds with a roller that Juno pushes. This is a decision, and another tin may be clicked to change it. Then six round rubber stamps hang on a board beside the door, each on a yellow plate: a spanner, a lightning bolt, a paw print, a cog, a light bulb and a kite; again none has the turning outline. Clicking a stamp presses the mark onto the door with a thump and runs a flag with the mark up the pole. This is a decision, and another stamp may be clicked to change it.
11. **The child says the shed is done (`mark`).** When a colour and a mark have both been chosen, one button appears at the right end of the band and is the next press (its words are needed, item 2 of `WORDS-NEEDED.md`; it must say that the shed is ready). Until it is pressed, the colour and the mark can still be changed. This press counts as moving on.
12. **The call (`call`).** From the tower comes a small whimper, and Juno turns her head. Juno, in a speech bubble that stays: "That is Pickle. He does that every morning." Florence's standing sentence: "Somebody in the yard has a real problem. That is the place to start a brief." Button at the right end, the next press: "Go to the yard map" (moving on; inside the joined game the button carries the words given by `?next`).

## Review and recovery

- The colour and the maker's mark can be changed as often as the child likes until the button of step 11 is pressed, and again at any time by playing the opening from the yard map, which starts at the ride and offers "Skip the ride" and "Skip the instructions".
- All three models and their tickets stay on Popper's stand, so the child can look at the earlier ideas again.
- Nothing in this level can go badly, so there is nothing to recover from.

## What each choice changes

- The colour paints the shed door, the frame of the child's invention in every later level, and the edge of the brief card. The maker's mark is stamped on the flag, on every part the child fits, on the name board of the invention and on the rosette in the closing. Both show on the yard map.
- The lever pulls change nothing later. They are the joke.

## The record

Field `mark`: `{ paint, stamp }`, where `paint` is one of `'teal'`, `'coral'`, `'navy'`, `'plum'`, `'green'` and `stamp` is one of `'spanner'`, `'bolt'`, `'paw'`, `'cog'`, `'bulb'`, `'kite'`. Ready-made value: `{ paint: 'teal', stamp: 'cog' }`.

## Discoveries

None. The fifteen discoveries all belong to the five mini-games. The "My discoveries" book does not list this level.

## Sounds

The trike's ticking chain and the pop of bubbles; the morning ambience of the yard; Popper's rattle, bell and "pock" for each capsule; a different small comic sound for each model's trick; the roller's wet swish; the thump of the stamp; the flag running up with a flutter; Pickle's far whimper.

## The four counts expected

Presses that only move on: 5 ("Start", the sign on the world map, "Find my workshop", the button of step 11 and the last button). Presses on instruction pages: 4 in a straight play (one at the arrival and three after the third pull). Decisions: 2 (the colour and the mark); the three lever pulls are actions and are not counted as decisions. Longest wait: 12 seconds, which is the ride; the builder should aim for 11. First press: "Start" is possible within 5 seconds of the page opening, and "Next" within 4 seconds of arriving.

## The sample path for `play.mjs`

Press "Start"; wait for the arrival on the world map and press the sign; ride; press "Next" at the arrival; pull the lever three times; read the three pages, pressing "Back" once; pull the lever a fourth, a fifth and a sixth time; click the Snail Skates model; find the workshop; choose coral and then teal; choose the paw and then the cog; press the button of step 11; go to the yard map. With `--again`: press the sign before the arrival has finished. With `--return`: start at the ride, press "Skip the ride", and check that `arrive.1` shows and that the first page offers "Skip the instructions".

The play script is written with the level and kept up with it, as section 6 of the rules says. It also checks, after "Start", that `window.game.music()` reports that a piece is wanted (inside the joined game), and that the yard's scene has not been built while the title screen shows.

## Names for `?at=`

`title`, `map`, `ride`, `arrive`, `arrive.1`, `arrive.2`, `pull`, `ideas`, `nobody`, `nobody.1`, `nobody.2`, `nobody.3`, `shed`, `mark`, `call`. Every step and every instruction page can be opened alone.

## Finished when

- The title screen shows only the game's name and "Start"; the world map shows games 1 to 7 as finished, with the ribbon unbroken along the roads from Eco Town to this game's town; and nothing but "Start" and then this game's sign is yellow.
- The yard's scene, sounds and steps do not start behind the title screen or the world map, and a new game never runs the opening twice.
- The whole ride after the press takes no more than 12 seconds, Florence's one sentence stays for the whole of it, the route passes `checkPath()`, and the camera never jumps or swings round the trike.
- No instruction page changes by itself in 30 seconds, "Back" works on every page, and a second visit offers "Skip the instructions".
- At every step exactly one thing has the turning outline, except while the child chooses a tin or a stamp, when nothing has it. Nothing glows.
- Popper is at least 420 pixels tall, its globe glows, and the slips inside it can be seen to move.
- Each capsule takes no more than 3 seconds from the pull to the open model, and all three models and their tickets can be read together after the third pull without any ticket lying over another.
- The door takes the colour and the mark, the flag carries the mark, and both can be changed.
- Nothing in the picture is button yellow except "Start", the sign on the world map, the round map button, the lever handle, the tins' plates, the stamps' plates and the buttons in the band. The tickets are paper, and the level's title and every label are plain white words with a dark edge.

## The three things most likely to go wrong

1. The three models are too small or too plain to be funny. Each one needs a clear silhouette and one moving joke that reads at 150 pixels.
2. The tickets pile up over Popper or over each other. Give each model its own place on the stand and each ticket its own height, and check the picture after the fifth pull.
3. The camera's turn to the shed ends with Juno or a flagpole in front of the door. Check the shed view with every colour.
