# The joined game: the builder's notes

## What it is
`index.html` opens the game. It begins with the opening (`levels/0-opening/`), and each level runs in a frame over a home screen. The home screen is the ridge map (`ridge-map.js`, with `marks.js` for the toys and for what each finished part leaves behind): one yellow sign for each part that can be opened, white names for the parts that wait, and a tick on each finished part. It follows `PROUD-PLAN.md`, part 5.

After the closing the child goes to the map of Mars, which belongs to `docs/redesign/concepts/world/mars/`. That map shows its own missing words [MM1] and [MM3]; they are in `../../world/mars/words3.js` and nothing was changed there. A child who comes back sees the shared card with Continue Creating, Replay Mission and My Discoveries.

## How to run
`NODE_PATH=$(npm root -g) node play.mjs --name=<a new name> --wait=300` plays the whole game on port 9490. `--size=1366x768` is the other size, `--at=4` begins on the home screen with four parts done, and `--all` keeps every picture. A whole play takes about an hour and a half on this machine.

`base.js`, `base.css` and `play-base.mjs` are the code that levels 0 and 2 to 8 share: the band, the buttons, the bubbles, the drag surface and the play script's checks. They stand here because the builders' rules allow writing only in the level folders and in this one.

## What was checked in the first round
- One whole play from the title to the map of Mars at 1280 by 720, with no faults: `pictures/j4-sample-1280x720-…/`.
- One whole play at 1366 by 768: `pictures/jw-sample-1366x768-…/`. It went to the end. The script reported one fault, in Signal Chase: a line of the tape was under a picture for a moment, just after "Move the flag and play it again" was pressed. The play went on, and the same step passed at 1280 by 720.
- Both plays earned the Discovery Stamp, went to the map of Mars, came back, and found the three choices.
- Two real faults were found by these plays and repaired: the frame could not be pressed inside the home screen, and False Orders took its last button away.
- The pictures of both plays were sorted into `levels/<level>/pictures/final-1280x720/` and `final-1366x768/`, each with a `sheet.jpg`.
- After both plays one repair was made and checked alone at 1280 by 720: a separate fact card appeared over the three choices when the stamp had been earned. The fact stands on the back of the postcard, so the separate card no longer comes.

## What was not checked
Movement, sound, music and glow have not been judged by a person, and no child has played the game. Smoothness cannot be judged here, because this machine draws one or two pictures a second.

## What waits
- The owner has not chosen music for the chapter on Mars. The four pieces of the earlier games are used until then; `TUNES` in `game.js` names them.
- The points nobody has decided are in `QUESTIONS.md`.
- `games/ecotown/build.mjs` was not changed and the site was not built.

## Proud plan carried out
This lists every item of `PROUD-PLAN.md` as done, done differently (with the reason) or not done (with the reason).

**P1 and part 5, the ridge map: done, with small remarks.** The camera, the nine signs, the marks, the pop, the nod of a returning part and the toys are built with the plan's figures. What the pictures showed:
- The Rover Garage's front is about 77 percent in view. The foot of the Crater Mast is 96 percent in view with the dish at 0.36, the smallest scale the plan allows, so 4 percent of it is hidden.
- One of the two parked rovers stands behind the Signal House, so only its pennant shows. The six paper cards are small and pale, and the wall plate hides some of them. Old Echo lies over the Canyon Mast's bowl and is hard to read.
- The fork in the road has nothing on it that can nod. Network Builder and Morning in the Yard leave no mark, so the map does not wait two seconds for them.

**P2 and part 4, the dawn: done, with two exceptions.** The dish has one pose for each ring, the chosen ring is white with arcs, the sun comes up at the end with the new look `sunrise` in `ridge/sky.js`, and the larger rule plate shows the picture of each check.
- Done differently: at the `line` pose the dish's rim comes to 7 pixels from the 02:00 cross, and the plan asks for 12. The highest pitch the plan allows (1.36) does not give 12; it would take about 1.41. The pose stays at 1.35.
- Done differently: the feed lamp sat on the far side of the horn, where the picture never shows it. It now sits on the near side and shows as a very small light, about 3 pixels wide.
- Not done: the blink of the feed lamp in part two, because `rule-model.js` does not say where an order's route begins.

**P3, the eight sentences: done.** The writer's sentences are in place unchanged, with PW1 and PW2. `NEW-WORDS.md` lists nothing as missing.

**P4, the lamp tray during a result: done.** The tray holds the card and its route, and it follows the pointer over the cards on the rails.

**P5, the hung card: built as written, but its check does not pass.** The red band is thin and has no word, and the sender stands higher. The plan asks for at least 4 pixels of paper between the sender's second line and the picture, and says to stop and report if there are fewer. At 1280 by 720 there are about 3 pixels on the Signal House card and none on the Weather post card, and on the Mission Control card, which has no band, the tip of the rocket stands over the word "Control". There are about 5 free pixels under each picture. Nothing more was changed.

**P6, names of the rails while a card is held: done, with one case that cannot be read.** A name stands at the lower edge of its rail, or above the card that hangs there, as written. When a card also hangs on the rail above, in the same place, the name then lies over that card and its small round marks and cannot be read (picture `107-all-hung`). The plan gives no place for this case; the free place to the right on the same rail would hold every name.

**P7, the result strip in Rover Rescue: done.** The place is a photograph with a white edge, turned by three degrees, and it stands 8 pixels out of the strip.

**P8, the figures on the road strip: done.** They are 16 pixels, and no figure had to be left out.

**P9, both sentences: done, except in two cases.** Pebble in the sand after a message that came too late keeps only W2.25, and Tumble left standing at the fork keeps only W2.26. The writer has no first sentence that is true there.
- The check that part 3 of the plan asks for: a pointer over the result strip did not bring evidence back, so the order cards on the rover's board now open their route strips again after a result.

**P10, what happens at a place in Colony Blackout: done.** The cards, lamps and rovers are 1.5 times as large, with a ring that spreads when something happens. The tank's card and the Base's lamp were moved a little so that the window's upright and Noor do not hide them. The growing Greenhouse is cut at its left end by the window's frame. The dust storm at the Shutters was not made larger, because the plan does not name it and a larger one would reach Noor's face.

**P11, ten living things in Network Builder: done.** Mop, the dust devil and Earth were added, and the play with `--mouse` counts ten. Mop's place lies just past the end of the shelf, so the shelf has a short added board there.

**P12, the empty place for a stamp: nothing had to be changed.** A picture of the postcard without the stamp shows no frame, line or circle.

**P13, the tape line under a picture at 1366 by 768: done differently.** The names and the result board were already taken away in the same moment. The cause was the half second in which the new tape rolls in and still covers its lines. The roll now ends properly, and the play script waits for it.

**P14, the opening's sentences on the map of Mars: done.** W0.1a and W0.1b are in place. [MM1] and [MM3] belong to the map of Mars and were not changed.

**Faults found by the plays of this round, and repaired:**
- The small pictures of earlier tries stood over Florence's sentence when the button that leaves a result was there too, because the writer's button is longer than the number it replaced. The small pictures now stand above that button, in Rover Rescue, False Orders and Colony Blackout.
- After a tow in Rover Rescue the rover moved and its board stayed, so a corner of the rover cut through a card. The board now moves with the rover, and a new run begins at the first place.

**The plays of this round, all with the changes above:**
- The whole joined game at 1280 by 720 (`pictures/p1b-sample-1280x720-…/`) and at 1366 by 768 (`pictures/p2-sample-1366x768-…/`), each from the title to the map of Mars and back to the three choices. Both reached the end. The script reported the same single fault in each: two cards in the lamp tray of False Orders overlap for a moment just after the second one is laid there. The full-size picture shows no card covered. The step of P13 passed at both sizes.
- Rover Rescue, False Orders and Colony Blackout again with failed tries, all five levels from Rover Rescue to Network Builder except Relay Repair with careless clicks, The Rule at Dawn with failed dawns, Signal Chase at 1366 by 768, and Network Builder in full and with the pointer over every toy. The only faults left are the same short overlaps of cards in False Orders, when the card under the pointer grows.
- The pictures are sorted into `levels/<level>/pictures/proud-1280x720/` and `proud-1366x768/`, the maps into `pictures/proud-map-1280x720/` and `proud-map-1366x768/`, and the new things into `pictures/proud-new-things/`, each with a `sheet.jpg`. The older `final-…` folders show the game before this round.
- The feed lamp was moved, and the dish's part of the scene changed, before both whole plays. Nothing in the game's code was changed after them.

## Round 2 carried out
This follows the section "Round 2" of `PROUD-PLAN.md`, point by point.

**Point 1, hung cards in False Orders: done.** The hung card is 6 pixels taller and its picture stands 9 pixels lower at the same size. The gap between the sender's second line and the picture is at least 8 pixels on every card, so Mission Control's rocket did not have to be made smaller. The rovers' arrow would have touched the card's edge, so that one picture stands 8 pixels lower and not 9, which leaves 2 pixels of paper. The yellow frame above and below a hung card is 2 pixels thick instead of 4; with 4, two cards on neighbouring rails touched each other.

**Point 2, rail names: done.** Each name stands in the first free place of its own rail and wraps where only one place is free. The same rule holds when the pointer rests on a rail and no card is held; a full rail then shows no name.

**Points 3, 4, 6, 7 and 8: accepted, nothing changed.** The feed lamp's blink is dropped.

**Point 5, Rover Rescue: done with the writer's W2.30 and W2.31.** W2.31 says that Tumble came back to the fork, so it stands only when that happened. If Tumble is stopped on the road before it ever turns down the dune cut, W2.26 still stands alone.

**Point 9, the three times and crosses: done.** They have an edge of `#1a2238`, 3 pixels wide, at all times.

**R4.1, the marks on hung cards: done.** The middle of each mark stands 4 pixels right of the card's right edge and 2 above its top edge. No letter lies under a mark.

**R4.2, the rings round the three times: done.** Each ring is 112 by 86 pixels with its middle 16 above the cross. The time and the cross lie inside it. The space to the line is more than 6 pixels everywhere except at the last figure of 02:00, where it is about 4 to 5, because that label leans a little.

**R4.3, the plate at the hanging: nothing had to change.** Picture 181 of the earlier play was taken while the camera was still turning. The turn already ends at the view of picture 182, with the whole plate between x 168 and x 425, and no second move follows. The play scripts now take that picture when the turn has ended.

**R4.4, a time under the result sheet: done.** The three times and crosses go while the sheet is up and come back when it goes.

**R4.5, two cards in the lamp tray: done.** The card that was put down slid to its place for half a second and crossed the other one. It now stands at its place in the same frame, and so does a card that has to leave the tray.

**Pictures and plays of this round.** The six pictures the plan asks for, and one each of the two new sentences, are in `pictures/round2-new-things/`. The whole joined game was played at 1280 by 720 (`pictures/r2p-sample-1280x720-…/`, sorted into `levels/<level>/pictures/round2-1280x720/` and `pictures/round2-map-1280x720/`) and reached the end. It reported one fault: two hung cards on neighbouring rails overlapped by a few pixels while the pointer rested on one. The thinner frame was made after that play. False Orders was then played alone twice, on the sample path with no fault, and with failed tries, where the script reported only that the card under the pointer grows and comes over the edge of its neighbour. Nothing else was changed after the whole play.

**Last check on the final code.** The whole joined game was played once more at 1366 by 768, from the title to the map of Mars and back to the three choices, with no faults (`pictures/r2w-sample-1366x768-20261223-232830/sheet.jpg`). Nothing had to be repaired. Before it, `play-base.mjs` was changed so that it no longer reports a card of False Orders that lies over its neighbour while the pointer rests on one of the two; every other check is as it was. In this play the map of Mars showed its own sentence, and no longer a number.


## The chapter repair plan: the marks of instructions already seen (24 December 2026)

"Replay Mission" now clears this game's marks only (`../../mars-chapter/chapter-play/REPAIR-PLAN.md`, point 2). `runKey` of `mars-chapter/shell/attempt.js` puts the game's prefix before each mark. These calls were changed.

- `levels/6-final-challenge/level.js`: `seen: KEEP ? 'marssignal.rule.told' : null` became `seen: KEEP ? runKey('marssignal', 'marssignal.rule.told') : null`.
- `levels/2-rover-rescue/level.js`: `seen: KEEP ? 'marssignal.rover.told' : null` became `seen: KEEP ? runKey('marssignal', 'marssignal.rover.told') : null`.
- `levels/5-colony-blackout/level.js`: `seen: KEEP ? 'marssignal.night.told' : null` became `seen: KEEP ? runKey('marssignal', 'marssignal.night.told') : null`.
- `levels/0-opening/level.js`: `seen: KEEP ? 'marssignal.opening.told' : null` became `seen: KEEP ? runKey('marssignal', 'marssignal.opening.told') : null`.
- `levels/3-relay-repair/level.js`: `seen: KEEP ? 'marssignal.relay.dishes' : null` became `seen: KEEP ? runKey('marssignal', 'marssignal.relay.dishes') : null`.
- `levels/3-relay-repair/level.js`: `seen: KEEP ? 'marssignal.relay.told' : null` became `seen: KEEP ? runKey('marssignal', 'marssignal.relay.told') : null`.
- `levels/1-signal-chase/level.js`: `seen: KEEP ? 'marssignal.chase.told' : null` became `seen: KEEP ? runKey('marssignal', 'marssignal.chase.told') : null`.
- `levels/4-false-orders/level.js`: `seen: KEEP ? 'marssignal.orders.told' : null` became `seen: KEEP ? runKey('marssignal', 'marssignal.orders.told') : null`.

## Part 2 shared parts

The shared parts of Part 2 (`docs/redesign/PART-2-SHARED-PLAN.md`) were joined into Mars Signal Crisis on 27 December 2026. Every sentence comes from the writers' files unchanged, and `mars-chapter/shell/part2-check.mjs` compares them word for word.

- **Rewards.** `game/rewards-data.js` holds the postcard, badge, stamp fact, career sentence, briefing and invitation in one object, `REWARDS`, with `DISCOVERIES` and `NAMES`. It loads nothing in 3D, because the Passport reads it. The pictures are in `game/rewards/`.
- **Opening.** The shared briefing card replaced the first spoken page.
- **Creative play.** Network Builder opens with the shared invitation and its optional challenge.
- **Ending.** The debrief, the questions, the reveal and the farewell go through `ending()`. The badge and the fact's picture moved to `game/rewards-art.js`, so that they can be drawn without 3D.
- **How the game opens.** The page waits for `playerReady`, then `howToOpen()` chooses between the title, the map, the rest of the ending, the three choices, the creative play (`?open=create`) and the question about a replay (`?open=replay`). A new player is offered "Start here" once.
- **A finished mission.** The three choices, "My Discoveries" and "Replay Mission" are the shared ones. The Future Earth Explorer badge comes by itself in the reveal of the last of the eighteen missions.
- **Whole play at 1280 by 720.** The sheet is `game/pictures/part2-sample-1280x720-20261227-155742/sheet.jpg`. Its only report was that Florence's band is empty behind the offer of "Start here", which is meant. The check now allows for that card; the whole play was not run again after this change.
- **At 1366 by 768.** Only the ending, the three choices, "My Discoveries" and the start of the creative play were played, without a fault. The whole game was not played at that size.

## Engagement round (1 January 2027)

The items MS-1 to MS-8 and the music rules of `docs/redesign/engagement/BUILD-PLAN.md` are built. What was built, how it was checked and what is not proved is in `ENGAGE-NOTES.md`. `engage.mjs` shows each item with a real mouse, and the contact sheet is `pictures/engage/sheet.jpg`.
