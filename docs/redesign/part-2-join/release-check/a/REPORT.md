# Release check, group a (28 December 2026)

Four games were played whole on the built site (`games/ecotown/dist`) at 1280 by 720 with their own play scripts, on the attentive route. Then the start page, Game 0 and the Explorer Passport were opened with the record that the plays left. No game file and no play script was changed. A small loader outside the repository made each script's server answer from the built files, write down page errors and missing files, and read which button carries the turning outline.

The pictures were made on a machine without a graphics card. Smooth movement, glow and sound were not judged.

Sky Routes and Robot Farm were played by the helper before this one, on the same day; its logs and pictures were read and accepted. In Wildlife Detective it played levels 0 to 3, was cut off in level 4, and this helper played levels 4 to 7 from the saved record. Power City was played afresh.

## Sky Routes: passed

- The play reached the end, with 90 of 100 found and a stamp. There were no page errors and no missing files.
- The reveal showed "A Sky Full of Careful Lights" and the "Drone Mission Commander" badge. The turned postcard showed "Flying Lifesavers".
- "Go on" carries the turning outline. **"Keep the postcard" does not** while the pointer rests on it, which is where the pointer is after the child has pressed "Go on". The button is marked as the next press, but it also has `data-press-ring="no"`, so it gets only the plain white outline, which can hardly be seen on the pale band. The page itself gives the reason "clipped by a parent", and it did so again in the second play of the ending. The cause is in `sky-routes/press/press.js`: its test `clips()` finds the enlarged button (its right edge is at 1271 of 1280) within 10 pixels of the edge. "Florence's three questions" on the Mission Debrief has the same mark. The other three games do not have this fault.
- The three choices show "Replay Mission", "My Discoveries" and "Go to the map".
- The replay question is "Do you want to play the whole mission again from the beginning? Your badge and your postcard will be kept."
- Seen in the pictures: nothing covered or clipped that stops the child. While a test result shows in Sky Rules, the white words "Flights 1 and 2 passed here..." lie over a busy part of the town and are hard to read.
- Sheet: `sky-routes/sheet.jpg`. The ending was played once more only to obtain a record for the Passport (`sky-routes/ending-again/`).

## Robot Farm: passed

- The play reached the end, with a stamp. There were no page errors and no missing files.
- The reveal showed "The Robot That Learned From You" and the "Robot Trainer" badge. The turned postcard showed "The Strawberry-Picking Robot".
- "Go on" and "Keep the postcard" both carry the turning outline.
- The three choices are not in this game yet. The farm map afterwards has "My discoveries" and "Start a new game".
- The replay question is the same sentence as in Sky Routes.
- Seen in the pictures: in Water Predictor the discovery message covers the top of the result line ("Beds that are well", "Thirsty beds", "Flooded beds") while it shows (065). Drip's diary covers the three cards beside it while the pointer is on its card (062).
- Sheet: `robot-farm/sheet.jpg`.

## Wildlife Detective: passed, with one fault outside the play

- The play reached the end, with 100 of 100 found and a stamp. There were no page errors and no missing files.
- The reveal showed "The River Comes Back to Life" and the "Wildlife Investigator" badge. The turned postcard showed "The Invisible Animal Detective".
- "Go on" and "Keep the postcard" both carry the turning outline.
- The three choices are not in this game yet. The map afterwards has "My discoveries", "Case file" and "Start a new game".
- **"Replay Mission" in the Explorer Passport does not ask the replay question.** It opens the reserve map and nothing more, because the game does not read `?open=replay`. "Start a new game" on the map does ask it, with the same sentence as in Sky Routes.
- Seen in the pictures: large black blotches lie over water in many scenes (for example 005, where they hide much of the photograph that the child must search, and 083). The game's notes say that software 3D draws them and that older pictures from a computer with a graphics card do not have them. That has not been checked for this build. In the water result (042) the scientist's bubble covers the left end of the row of temperatures.
- Sheet: `wildlife-detective/sheet.jpg`.

## Power City: passed, with one fault outside the play

- The play reached the end, with 85 of 100 found and a stamp. There were no page errors and no missing files.
- The briefing shows the changed sentence: "The city needs electricity day and night. The Forecaster guesses what might happen, but the weather and people's needs can change. Can you keep the city powered?"
- The reveal showed "The City Where Lights Stay On" and the "Energy Engineer" badge. The turned postcard showed "The Power Beneath Your Feet".
- "Go on" and "Keep the postcard" both carry the turning outline.
- The three choices are not in this game yet. The city map afterwards has "My discoveries" and "Start a new game".
- **"Replay Mission" in the Explorer Passport does not ask the replay question,** for the same reason as in Wildlife Detective. "Start a new game" on the map does ask it, with the same sentence.
- The play script named three problems of one kind: during the farewell "Keep the postcard" is still marked as the next press behind the level. It cannot be seen in the pictures (091, 093, 094), so it does not reach the child.
- Seen in the pictures: in the Mission Debrief (080) the fifth small picture under "You kept your first try of the storm night" runs over the card's edge and lies under the magnifier. In Weather Watch (032) the words "or it could be" and the small pictures below them run to or over the right edge of their cards, and "Put the sky back" touches the Evening card.
- Sheet: `power-city/sheet.jpg`.

## The start page: passed

- There are twenty cards: "Start here", Eco Town, Community Planners and the eighteen others in order. The four finished games say "Done". There were no page errors and no missing files.
- The "Explorer Passport" button opens the Passport, and the "Start here" card opens Game 0.
- With this record (games 3 to 6 finished, 1 and 2 not) the start page puts "Next" on Festival Frenzy and the world map puts it on Eco Town. A child who plays in order does not meet this.
- Sheet: `start-page/sheet.jpg`.

## Game 0, "Start here": passed

- It was opened from the world map's "Start here" sign and played to its end with the mouse. "Go to my mission" led back to the world map, and the record then says that the introduction is done. There were no page errors and no missing files. Nothing was covered, clipped or empty.
- Sheet: `start-here/sheet.jpg`.

## The Explorer Passport: opens from both maps, with faults

- It opened from the world map and from the map of Mars. Sky Routes, Robot Farm, Wildlife Detective and Power City each show their own postcard, badge, tick and stamp, and each opened as a large page. All three chapters opened, and closing it returned to the map. There were no page errors and no missing files.
- **"Continue Creating" is offered for all four games, and none of them has creative play yet.** In Robot Farm, Wildlife Detective and Power City it only opens the game's map. In Sky Routes it opens the three choices, which do not hold "Continue Creating".
- **"Replay Mission" does nothing but open the map in Wildlife Detective and Power City** (see above). In Sky Routes and Robot Farm it asks the question. By reading the code only, and not by playing, the `game.js` of Smart Port, Rescue Crew, Rocket Base, City Streets and Eco Town also does not read `open` from the address, so they may have the same fault.
- **Eco Town and City Streets have empty pale boxes in chapter 1,** where every other unfinished game has a faded picture.
- On chapters 2 and 3, where nothing was finished, Florence still says "These are the places you have finished, with their postcards and badges. Click a postcard to look at it."
- Sheets: `explorer-passport/sheet.jpg`, `explorer-passport/continue-creating/sheet.jpg`, and the pictures in `explorer-passport/replay-mission/`.

## Faults to repair before release

1. "Replay Mission" from the Passport in Wildlife Detective and Power City.
2. "Continue Creating" in the Passport for games without creative play.
3. The empty boxes for Eco Town and City Streets in the Passport.
4. The missing turning outline on "Keep the postcard" in Sky Routes.
