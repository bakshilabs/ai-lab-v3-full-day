# Level 0, the opening: "A hat for a fish"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every word in quotation marks below is a placeholder for the child's screen and is used exactly as written. About 4 minutes. Port 8881.

## What this level is for

It brings the child from Festival Frenzy to the Invention Yard, lets them meet Popper, and gives them the first half of the idea of the hour as a joke they cause with their own hand in the first minute: an idea machine with nothing to go on makes polished, confident ideas that are for nobody. Then the child puts their own mark on the yard and hears the problem that the rest of the hour is about.

## Place, camera, time and light

- **The journey.** The world map of twelve games with games 1 to 7 finished, then the 12-second ride on the Bubble Trike described in section 6 of the direction. Use the journey engine with a route file in this folder. No two names on the world map may overlap; move one if they would.
- **The gate at 9:00 on the fair morning.** The Bubble Trike stops just inside the spanner arch. The sky is pale blue, the sun is low in the east behind the camera's right shoulder, long shadows run down Fair Lane, and bubbles drift across from the fountain.
- **The camera** stands at a child's eye height on Fair Lane at about (7, 4), looking west down the lane. It does not move during steps 3 to 6. Popper stands just left of the centre, three steps away, at least 420 pixels tall, with its lever on the side nearer the camera. Ms Fizz stands to the right of Popper, at least 380 pixels tall, with one arm flung wide. Juno leans on the trike at the bottom right, at least 300 pixels tall. Behind them are the row of sheds on the left of the lane, the Round with its fountain, the fair stage, and the tower at the back right with its clock showing 9:00. Other inventors cross the lane in the background.
- **The shed view, for step 7.** The camera turns in two seconds to face the child's shed at (6, 5) from across the lane, so that the grey door fills the middle third of the picture and the flagpole is in view. Juno walks into the left of this picture, at least 300 pixels tall.
- The Spark Tube is not shown in this level, because no Discovery Points are earned here.

## Step by step

1. **The world map.** Florence: "The festival is in full swing behind us. Today there is a fair for inventors up by the rocket road, and they have room for one more. Press the button to ride there." One yellow button in the band: "Ride to the Invention Yard". This press counts as moving on.
2. **The ride, 12 seconds.** Juno pedals and the bubbles trail behind. Florence's box changes twice and is never empty: "This is Juno. She built this trike herself." and then "There is the rocket, far ahead. The yard is just here on the left."
3. **Arrival.** The trike stops, a bubble pops on the camera, and the scene is live at once. Ms Fizz, in a speech bubble: "Welcome to the Impossible Inventions Fair!" Florence: "This is Popper, the fair's idea machine. Popper makes ideas for inventions, very fast. Pull the lever and see." Popper's lever has a yellow handle. The first action is possible within 4 seconds of arriving.
4. **The child pulls the lever, three times.** Each pull is a click on the handle. Each time, Popper rattles for one second, rings its bell and pops a capsule into the tray. The capsule opens by itself and a small working model, about 150 pixels across, stands on the tray with a ticket above it. The three ideas come in this order, and the earlier models line up on Popper's stand so that all three can be seen at the end.
   - "The Fish Hat. Keeps any fish stylish in all weathers." A top hat floats on a tiny bowl, and a fish looks out from under it.
   - "Snail Skates. Four wheels for the snail in a hurry." A snail on roller skates rolls slowly backwards.
   - "The Moon Umbrella. Never let the moon get wet again." An umbrella opens over a small round moon on a stick.
   - After the first pull, Florence: "Popper's ticket says this keeps any fish stylish. Did anybody ask for that? Pull again." After the second: "Another one, just as fast. Pull once more." After the third, Juno laughs and Ms Fizz applauds each one, and Florence says: "Three ideas in a few seconds, and each one looks finished. But nobody asked for them. Popper has no eyes. It has never seen a fish, a snail or the moon. All Popper ever gets is a brief card, and the slot is empty."
   - Each model can be clicked to do its small trick. The slot marked "Brief" glows softly while Florence speaks of it.
   - The button "Find my workshop" appears at the right end of the band after the third pull (moving on).
5. **A fourth and fifth pull are allowed** and give two more nobody-ideas, "The Cloud Leash" and "Soup Socks", and then the lever only rattles and Florence says: "Popper could do this all day. Let us give it something real to work on."
6. **The child presses "Find my workshop".** The camera turns to the shed view.
7. **The colour and the maker's mark.** Juno, in a speech bubble: "This shed is yours. It needs some paint!" Florence: "Every inventor at the fair has a colour and a maker's mark. Yours will go on your shed, and on everything you build today." Five paint tins stand in a row on the ground in front of the shed, each on a yellow plate: teal, coral, navy, plum and leaf green. Clicking a tin paints the door in two seconds with a roller that Juno pushes. This is a decision, and another tin may be clicked to change it. Then six round rubber stamps hang on a board beside the door, each on a yellow plate: a spanner, a lightning bolt, a paw print, a cog, a light bulb and a kite. Clicking a stamp presses the mark onto the door with a thump and runs a flag with the mark up the pole. This is a decision, and another stamp may be clicked to change it.
8. **The call.** From the tower comes a small whimper, and Juno turns her head. Juno: "That is Pickle. He does that every morning." Florence: "Somebody in the yard has a real problem. That is the place to start a brief." Button at the right end: "Go to the yard map" (moving on; inside the joined game the button carries the words given by `?next`).

## What each choice changes

- The colour paints the shed door, the frame of the child's invention in every later level, and the edge of the brief card. The maker's mark is stamped on the flag, on every part the child fits, on the name board of the invention and on the rosette in the closing. Both show on the yard map.
- The lever pulls change nothing later. They are the joke.

## The record

Field `mark`: `{ paint, stamp }`, where `paint` is one of `'teal'`, `'coral'`, `'navy'`, `'plum'`, `'green'` and `stamp` is one of `'spanner'`, `'bolt'`, `'paw'`, `'cog'`, `'bulb'`, `'kite'`. Ready-made value: `{ paint: 'teal', stamp: 'cog' }`.

## Discovery Points

None. The fifteen events all belong to the five mini-games.

## Sounds

The trike's ticking chain and the pop of bubbles; the morning ambience of the yard; Popper's rattle, bell and "pock" for each capsule; a different small comic sound for each model's trick; the roller's wet swish; the thump of the stamp; the flag running up with a flutter; Pickle's far whimper.

## The four counts expected

Presses that only move on: 3. Decisions: 2 (the colour and the mark); the three lever pulls are actions and are not counted as decisions. Longest wait: 12 seconds, which is the ride; the builder should aim for 11. First action: within 30 seconds of the world map opening, which is the first button, and within 4 seconds of arriving.

## The sample path for `play.mjs`

Press the button on the map; ride; pull the lever five times and then a sixth; click the Snail Skates model; find the workshop; choose coral and then teal; choose the paw and then the cog; go to the yard map.

## Names for `?at=`

`map`, `arrive`, `ideas`, `shed`, `end`.

## Finished when

- The whole ride after the press takes no more than 12 seconds and Florence's box is never empty.
- Popper is at least 420 pixels tall, its globe glows, and the slips inside it can be seen to move.
- Each capsule takes no more than 3 seconds from the pull to the open model, and all three models and their tickets can be read together after the third pull without any ticket lying over another.
- The door takes the colour and the mark, the flag carries the mark, and both can be changed.
- Nothing in the picture is button yellow except the lever handle, the tins' plates, the stamps' plates and the buttons in the band.

## The three things most likely to go wrong

1. The three models are too small or too plain to be funny. Each one needs a clear silhouette and one moving joke that reads at 150 pixels.
2. The tickets pile up over Popper or over each other. Give each model its own place on the stand and each ticket its own height, and check the picture after the fifth pull.
3. The camera's turn to the shed ends with Juno or a flagpole in front of the door. Check the shed view with every colour.
