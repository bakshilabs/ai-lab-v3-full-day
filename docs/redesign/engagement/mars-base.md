# Mars Base: where the game can be made more engaging

Written on 31 December 2026. Nothing here has been built. The pictures named below come from the whole plays of the built site made today. To keep the paths short, "Play A" means `docs/redesign/concepts/mars-base/game/pictures/small-faults-site/part2-whole-1280x720-20261231T132718/`, and "Play B" means the folder `part2-whole-1280x720-20261231T145815/` beside it. Files of code are given from `docs/redesign/concepts/mars-base/`.

Where a proposal would need a new sentence for children, it says so, because only the writer may write it.

## 1. What the game feels like now

Mars Base has a warm and handsome place, a crew with real faces, and a clear chain from sensor to action. Its strongest moment is brushing the dust off the power sensor in The Night Fault, because the mouse does the work directly, the hidden figure appears under the brush, and the rooms then light up one after another. Its flattest stretches are Wrong Brain and Fault Chase, where the child moves cards on a board while the scene stays behind them. Things that are carried follow the pointer exactly and then simply stop, so a tester, a flag and a brain card all weigh the same. Most successes end with a short tone, a raised arm and a sentence, and the only thing that builds up slowly to a reward is the recovery at the end of The Night Fault.

## 2. Proposals, level by level

### Every level

**1. Give carried things weight.**
- Moment: the child carries the tester in Sensor Hunt (Play A, `25-tester-in-the-hand.jpg`), and the same code carries a flag, a brain card and a studio room.
- Now: `draggable` in `levels/kit/kit.js` and `holdAt` in `levels/1-sensor-hunt/level.js` put the thing at the pointer in every frame, with no lag, tilt or settling.
- Add: the thing follows a few hundredths of a second behind the pointer, leans up to twelve degrees against the direction of travel, and swings back upright when the mouse stops. When it is put down it drops the last small distance, squashes by a tenth and springs back.
- Kind: interaction and animation.
- Why: moving something becomes pleasant in itself, and a child will carry the tester about for fun.
- Size: medium, because it is one function that every level then uses.
- Risk: the place where a click counts must stay at the pointer and not at the trailing picture.

**2. Let the right place pull.**
- Moment: a carried thing comes near a place that will take it (Play A, `169-air-flag-in-hand.jpg`).
- Now: `draggable` finds the nearest place only when the button is let go.
- Add: within about forty pixels the thing leans towards the place and the place opens slightly to meet it. The clip opens its jaws, the slot lifts its lip and the stage tips forward. Letting go then snaps it in with the `clip` sound that exists.
- Kind: interaction.
- Why: the child feels the fit before letting go, which makes the snap satisfying.
- Size: medium.
- Risk: every possible place must pull equally, or the pull would give the answer away.

**3. A room answers when its fault is mended.**
- Moment: Emeka mends a stage in Fault Chase or in Life-support Crisis (Play A, `171-air-mended.jpg`).
- Now: the figure on the gauge changes, a tone sounds and Emeka cheers. No light or colour travels anywhere.
- Add: a pulse of the system's own colour runs from the mended stage along the line to the next stage, and each stage it reaches lights with a rising note until the machine at the end starts. The green pulse ends with the fan spinning up, the orange pulse with the heater glowing, and the blue pulse with the water moving.
- Kind: effect and sound.
- Why: the lesson of the whole game is that one stage feeds the next, and here the child sees it pay off.
- Size: medium, in `hab/chain.js`, for both levels.
- Risk: it must take under two seconds because the storm clock is running.

**4. An end to each level that can be watched.**
- Moment: the last press of any level (Play A, `83-handover.jpg`).
- Now: `K.end()` in `levels/kit/kit.js` cuts to the base view.
- Add: the camera draws back out of the room through the window until the whole base is seen, and the light that this level earned comes on in that room and stays on in the base view for the rest of the game.
- Kind: camera and effect.
- Why: the base becomes a picture of what the child has done, and it fills up through the hour.
- Size: medium, in `game/base.js` and the kit.
- Risk: none beyond two seconds of time.

**5. Different answers from the toys.**
- Moment: moving the pointer over any object that is not a button.
- Now: `alive` in `hab/alive.js` lifts everything by the same small distance with the same soft beep, whatever it is.
- Add: the answer to the pointer depends on what the thing is. Cloth sways, a hanging lamp swings and its pool of light swings with it, metal gives a small ring, a plant leans away, and Scoot the rover turns its head to follow the pointer.
- Kind: animation and sound.
- Why: children sweep the mouse across a picture to see what it does, and at present every object says the same thing.
- Size: medium, because the sounds `blanket`, `glass`, `wood`, `leaf` and `scoot` exist already.
- Risk: none of these may gain a yellow fill or an outline.

**6. Leave the toys on during a film.**
- Moment: any film, for example the heater film in Sensor Hunt.
- Now: the toys are switched off while `busy` is true, so nothing in the picture answers for five or six seconds.
- Add: people and small objects that are not part of the film keep answering.
- Kind: interaction.
- Why: the game never feels stopped.
- Size: small.
- Risk: a toy must not move an object that the film is using.

**7. Music that belongs to the crisis.**
- Moment: the whole of levels 1 to 6.
- Now: music plays only on the base view, in the studio and at the closing (`tune` in `game/game.js`). The levels have the chord of the base alone.
- Add: one quiet layered piece. A low pulse plays while the child looks for a fault, a second layer joins when a fault is found, and the full tune arrives when the system is mended.
- Kind: music.
- Why: the hour gains a shape, and the mending of a system can be heard.
- Size: medium once a piece exists.
- Risk: a new piece must come from the owner or from a source that the owner approves. Until then the four approved pieces could be used at a low volume.

### Opening

**8. Something to do on the ride.**
- Moment: the twenty-second drive to the base (Play A, `05-ride-2.jpg`).
- Now: `riding` in `levels/0-opening/level.js` moves the camera while the child waits or presses "Skip".
- Add: the mouse turns the view a little to each side, stones at the roadside kick up a tuft of dust when they are clicked, and the rover's two headlamps follow the pointer.
- Kind: interaction and effect.
- Why: the first minute teaches the child that this world answers.
- Size: medium.
- Risk: no stone may look like a button, and nothing may need to be clicked.

**9. Paint the stripe instead of switching it.**
- Moment: the child chooses a colour for the base (Play A, `08-stripe-coral.jpg`).
- Now: `stripe` changes the colour everywhere at once with the `brush` sound.
- Add: a wet edge of paint runs along the stripe from the point nearest the tin to both ends in just under a second, and a few drops fall from it. The crew look down at their own stripes as these change.
- Kind: animation.
- Why: a child will try all five colours to watch the paint run.
- Size: small.
- Risk: none.

**10. The flag goes up.**
- Moment: the child chooses the picture on the flag (Play A, `10-flag.jpg`).
- Now: `flag` changes the picture on the cloth at once with the `leaf` sound.
- Add: the old flag drops down the pole, the new one is hauled up in three pulls and cracks open in the wind at the top, and dust blows off the roof beneath it.
- Kind: animation and sound.
- Why: raising a flag is a real event, and this one is the child's own.
- Size: small to medium.
- Risk: a quick second choice must cut the first animation short.

**11. Let the child push the warm shape through the chain.**
- Moment: the five pages that explain sensor, data, brain, decision and action (Play A, `15-chain-4.jpg`).
- Now: `chain` moves a shape along the line by itself while the child presses "Next" five times.
- Add: the child drags the glowing shape along the line from the sensor. It clicks into each stage, the stage opens and works, and it hands a changed shape out on the other side. At the last stage the heater comes on.
- Kind: interaction.
- Why: five pages of reading become one satisfying pull, and the hands learn the chain that every later level uses.
- Size: medium.
- Risk: "Next" must still work for a child who does not drag.

### Sensor Hunt

**12. The tester lives in the hand.**
- Moment: the tester is carried across the room (Play A, `25-tester-in-the-hand.jpg`).
- Now: the figure changes only after the tester has been clipped somewhere (`clipTo`).
- Add: the needle trembles and the figure drifts as the tester passes warm and cold things. It climbs near the red mug, falls near the window, and ticks faster as it climbs.
- Kind: interaction and sound.
- Why: this turns a placing task into a hunt by feel, which is what the level's name promises.
- Size: medium, using the figures that `hab/sensor-model.js` already has for each place.
- Risk: only a clipped reading may count as evidence, so the carried figure should look unsteady.

**13. Steam from the mug.**
- Moment: the hot mug is held under the sensor (Play A, `28-bunk-mug-film.jpg`).
- Now: `testWith` moves the mug and changes the figures.
- Add: thick steam rises from the mug, curls round the good sensor and clouds its glass for a moment, but slides past the bad one. A small wet ring stays on the shelf after the mug has gone.
- Kind: effect.
- Why: the child sees the heat reach the sensor, so the figure that does not move becomes a mystery.
- Size: small, because the room already draws a puff of breath.
- Risk: none.

**14. Tests that cross over.**
- Moment: the mug, the bucket and the fan are used in the rooms.
- Now: each object has one test and then goes home.
- Add: an object left out keeps working. The fan blows the breath and the blanket about, the bucket leaves footprints when Emeka walks through the puddle, and Idris warms his hands on the mug.
- Kind: animation.
- Why: playing about is rewarded with small jokes.
- Size: medium.
- Risk: none of these may change a reading that matters.

**15. Bring the frost to the front.**
- Moment: the right sensor is named and the heater comes on (Play A, `39-film-heater.jpg` and `41-named-right.jpg`). This is the level's best moment.
- Now: `warm` clears the frost from the window, fades the breath, and Idris drops his blanket.
- Add: before the heater starts, frost also lies along the lower edge of the picture itself. As warmth spreads from the heater it retreats in a visible wave across the floor, water beads run down the window, the light turns from blue to gold behind the wave, and the blanket lands with a soft thump and a puff of dust.
- Kind: effect.
- Why: warmth arriving in a cold room is something a child can almost feel, and the build-up makes the release stronger.
- Size: medium.
- Risk: frost at the edge must not cover Florence's band or a button.

**16. Air that can be seen in all three places.**
- Moment: the child hangs the air sensor in a new place (Play A, `49-place-pillar.jpg`).
- Now: `placeAir` plays a film of 4.2 seconds with ribbons of air, and Gerald the fern lifts or droops.
- Add: before the sensor is let go, stale air shows as slow grey motes that gather in the corner where it is bad. After the air maker turns up, a fresh ribbon pushes through them and they scatter and vanish.
- Kind: effect.
- Why: the child can reason about where the bad air is and see the answer clear.
- Size: medium.
- Risk: the motes must be a hint and not an answer, so they should drift through more than one place.

### Data Pipes

**17. Turn the joint with a twist.**
- Moment: turning a junction (Play A, `63-turned.jpg`).
- Now: `turnOne` in `levels/2-data-pipes/level.js` turns it a quarter in a quarter of a second after a click, with a click and a clip.
- Add: the child can also press and twist. The brass ring follows the mouse with a heavy ratchet, sticks a little at each quarter and drops home with a clunk. A click still turns it once.
- Kind: interaction and sound.
- Why: a heavy brass ring that ratchets is a toy in itself.
- Size: medium.
- Risk: a short twist and a click must not be confused.

**18. Show the way before anything is sent.**
- Moment: after each turn and before "Send the data".
- Now: the pipes look the same until the data runs.
- Add: a faint shimmer creeps a short way out of each source, through the joints that are open, and stops at the first closed one, so every turn answers at once.
- Kind: effect.
- Why: each click changes something visible, so the child keeps clicking to extend the light.
- Size: medium.
- Risk: it makes the puzzle easier. It should show where the pipes lead but not whether the end is right.

**19. The spill becomes a splash.**
- Moment: the heat data runs out of an open end (Play A, `57-as-found-running.jpg`).
- Now: light drips from the open end into a small pool.
- Add: the shapes burst out, bounce off the floor, and roll under Emeka's board. He lifts his feet, and one orange triangle comes to rest on his knee.
- Kind: effect and animation.
- Why: a wrong run becomes the funniest one, so a mistake costs nothing and is worth making.
- Size: medium.
- Risk: at most about twenty pieces, cleared before the next run.

**20. A hit at the far window.**
- Moment: the right data reaches the right brain (Play A, `67-round1-right-film.jpg`).
- Now: a large shape flies to the round window, and the room upstairs changes in a short film.
- Add: when the shape lands, the round window rings like a bell, its brass rim turns a notch, and three such notches unlock the hand-over board at the end.
- Kind: animation and sound.
- Why: three rounds gain a visible build-up towards one release.
- Size: small to medium.
- Risk: none.

**21. The alarm race.**
- Moment: the alarm run that takes eight seconds, and then the one that takes two (Play A, `78-alarm-8-running.jpg` and `81-alarm-2-running.jpg`).
- Now: `testAlarm` counts the seconds with beeps, and a strip records the result.
- Add: on the second run a pale ghost of the first pulse runs the old long way beside the new one, so the child sees the new pulse arrive while the ghost is still wandering.
- Kind: effect.
- Why: a child sees the gain and will want to try for a shorter road again.
- Size: small to medium.
- Risk: the ghost must be faint and must have no outline.

### Wrong Brain

**22. Put the card in as if into a machine.**
- Moment: a brain card goes into Keeper's slot (Play A, `93-line-card-in.jpg`).
- Now: the card settles into the slot with a clip.
- Add: the slot takes hold of the card, pulls it in with a short motor sound, and Keeper's two large eyes change to the brain's own pattern. They become two dials for the line brain, two waves for the pattern brain and two arrows for the guess-ahead brain.
- Kind: animation and sound.
- Why: Keeper becomes a character whose mind the child is changing.
- Size: small to medium.
- Risk: the eyes are a clue about which brain is in and must stay the same through the level.

**23. Let the day run in the whole picture.**
- Moment: "Run the day" (Play A, `103-power-line-sunny-running.jpg` and `109-power-line-today.jpg`).
- Now: `runDay` draws a line on a large sheet for six seconds, while the comic film of what happens is a small picture in the corner.
- Add: the two change places. The room fills the picture with the sun crossing the window, and the line draws along the bottom like a heartbeat. When the line crosses the mark, the room itself goes dark.
- Kind: camera and layout.
- Why: the comic scenes that already exist, such as the hat, the torches and the jammed pump, are the reward and are now too small to enjoy.
- Size: large.
- Risk: the line is the evidence, so it must stay readable while the film plays.

**24. Drag the line and feel the day bend.**
- Moment: the child moves the dashed line to a new value (Play A, `97-line-at-19.jpg`).
- Now: the handle steps by whole numbers with a beep. Nothing else changes until the day is run again.
- Add: while the line moves, a pale forecast of the hours when the heater would be on lights along the time scale, and the heater in the room behind glows in time with it.
- Kind: interaction.
- Why: the slider becomes something to play with, and cause and effect are felt at once.
- Size: medium.
- Risk: the forecast must be of the heater and not of the final result, so that running the day still matters.

**25. The jam and the oil can.**
- Moment: the pump knocks before it jams (Play A, `117-pump-running.jpg`).
- Now: the pump knocks and jams, and Scoot comes with oil, in the small window.
- Add: the whole room shakes slightly with each of the three knocks, the mugs on the shelf jump, and when Scoot oils the pump the knocking turns into a smooth hum with a last happy hiccup.
- Kind: effect and sound.
- Why: the pattern of three knocks and a pause is the lesson, and here it can be felt.
- Size: small.
- Risk: the shake must be very small, and it must be off when the device asks for less movement.

### Fault Chase

**26. A stamp that stamps.**
- Moment: the child marks a tile (Play A, `134-data-marked.jpg`).
- Now: `chase.js` puts the mark on the tile with a `stamp` sound.
- Add: the stamp rises, comes down hard, squashes, and leaves a mark whose ink spreads for a moment. The other tiles hop by a few pixels and the lamp on the table swings.
- Kind: animation.
- Why: this action is repeated in two levels, and it can be the most satisfying small thing in the game.
- Size: small, in `levels/kit/chase.js`.
- Risk: none.

**27. Look inside by opening something.**
- Moment: opening a stage (Play A, `131-open-brain.jpg`).
- Now: `lookInside` in `levels/kit/chase.js` shows a flat board with "What went in" and "What came out".
- Add: the glass tile itself swings open like a small door and its working picture runs inside, and the shape that went in drops through it and comes out changed. The same shape then slides along the table to the next tile.
- Kind: animation.
- Why: the child follows one moving thing backwards through the chain instead of comparing cards.
- Size: medium to large.
- Risk: the two titles exist already and can stay as they are.

**28. The lights come back in the order of the repair.**
- Moment: the right fault is mended (Play A, `136-lights-on.jpg`).
- Now: `repair1` brings the lights on and the crew cheer.
- Add: the pulse of proposal 3 arrives at the ceiling, one tube flickers and fails, there is a beat of quiet, and then the lamps come on one after another down the room while people look up and raise their arms in a wave.
- Kind: effect and pacing.
- Why: one held breath before the light doubles the pleasure of it.
- Size: small.
- Risk: the flicker must be slow and soft, with no quick flashing.

**29. Gerald's story told by Gerald.**
- Moment: the watering fault (Play A, `145-still-watering.jpg`).
- Now: water keeps pouring, and the fern droops through `droop`.
- Add: the pot fills until it brims, a drop hangs and falls, the fern's fronds sag lower with each pour, and after the repair the water drains away with a gurgle and the fronds spring up one at a time.
- Kind: animation.
- Why: children care about the fern, and its recovery is the reward.
- Size: small.
- Risk: none.

### Life-support Crisis

**30. The storm must grow.**
- Moment: the whole running storm (Play A, `172-base-one-mended.jpg`).
- Now: `hiss.level(0.5)` in `levels/5-life-support-crisis/level.js` keeps the storm at one loudness from start to end, and there is no gust, lightning or grit in the rooms.
- Add: the storm rises in three waves. Dust streams past the windows faster, the light turns a deeper red, the base creaks, a mug slides along a shelf, and one distant flash lights the canyon. When each system is mended the room it serves becomes steady and quiet again.
- Kind: effect and sound.
- Why: this is the final test of three levels of learning, and it now feels as calm as the lessons.
- Size: medium.
- Risk: it must not hurry the child. The clock keeps its "Pause", nothing flashes quickly, and the storm answers the child's repairs and not only the time.

**31. Move through the base and do not cut.**
- Moment: going from one room to another during the crisis.
- Now: `cut()` in `levels/5-life-support-crisis/scene.js` changes the picture at once.
- Add: the camera slides through the wall of the cut-away base from one room to the next in about seven tenths of a second, with the door sound, as Sensor Hunt already does in its `go`.
- Kind: camera.
- Why: the child learns where things are and feels the hurry of running between rooms.
- Size: small to medium.
- Risk: the storm clock should stand still during the move.

**32. Play the little base for longer.**
- Moment: trying a response on the model base (Play A, `155-model-trace-film.jpg`).
- Now: `tryModel` plays a short film on the small model, and a sentence reports the figures.
- Add: the model is a toy that can be used. The child presses a finger-sized fan to blow sand over it, the tiny people run where the chosen response sends them, and small windows go dark or stay lit.
- Kind: interaction.
- Why: a dollhouse in a storm is something children would play with for its own sake.
- Size: medium.
- Risk: the three responses and their figures must stay as they are.

**33. The end of the storm.**
- Moment: the third system is mended (Play B, `37-water-mended.jpg` and `39-result.jpg`).
- Now: `win` makes the crew cheer, `recovery` flickers the lamps for three seconds, and then a sheet of results covers the picture.
- Add: the wind drops to nothing, dust settles in slow sunlit specks, the first beam of clear light crosses the front of the base, and the crew open the door and look out. Only then does the sheet slide up from below, covering a third of the picture.
- Kind: effect, camera and pacing.
- Why: silence after noise is the strongest reward this level can give.
- Size: medium.
- Risk: about five seconds, with a way to press on.

### The Night Fault

**34. The brush, taken further.**
- Moment: brushing the glass (Play B, `54-scoot-rolls-out.jpg` and `56-half-brushed.jpg`). This is already the best action in the game.
- Now: `brush` and `glass` in `levels/6-one-cause/level.js` wipe the dust along the mouse's path, and the figure climbs.
- Add: the brush head leans with the stroke, dust flies off in the direction of the stroke and drifts away in the headlamp's beam, quick strokes sound brighter than slow ones, and the purple light behind the glass grows with every wiped patch until the last patch bursts clean.
- Kind: effect and sound.
- Why: it is a pleasure that already works, and it deserves the most care.
- Size: small to medium.
- Risk: the simple click that also cleans the glass must keep working.

**35. Follow the violet line by flying along it.**
- Moment: tracing the fault to the mast outside (Play B, `47-following-the-line.jpg` and `48-mast.jpg`).
- Now: `follow` sends a small star along the line on the board, and then the mast is shown.
- Add: the camera rides behind the star, down through the floor, along the pipe, out under the wall and up the mast into the dark, with the crew's voices growing faint behind it.
- Kind: camera.
- Why: it is the moment when the mystery opens, and it links the inside of the base to the outside.
- Size: medium to large.
- Risk: the move must be smooth, under four seconds, and replaced by a cut when the device asks for less movement.

**36. Six rooms, six notes.**
- Moment: the rooms light one after another (Play B, `58-recover-2.jpg` to `60-dawn.jpg`).
- Now: `recover` lights them in order as the dawn veil fades.
- Add: each room gives one note of a rising tune and shows a small act: the heater glows, the fan starts, the tap runs, Gerald lifts, the kitchen lamp swings and Keeper opens its eyes. The sun comes over the canyon on the last note.
- Kind: sound and animation.
- Why: this is the release of the whole hour.
- Size: small to medium.
- Risk: none.

**37. Try each back-up in the dust.**
- Moment: choosing a back-up for the sensor (Play B, `63-backup-tube.jpg`).
- Now: `backup` marks the chosen one of three cards.
- Add: choosing one builds it at once beside the mast, and a small gust then blows dust over the first sensor. The roof sheds the dust, Pip the small rover brushes it, or the glass tube goes on showing its figure while the first goes blank.
- Kind: animation.
- Why: a choice is followed by something to watch, and a child will want to see all three.
- Size: medium.
- Risk: all three should work, as they do now.

### Studio, closing and postcard

**38. Rooms that land.**
- Moment: placing a room in the studio (Play B, `69-first-room.jpg`).
- Now: it is placed with the sounds `drop` and `click`.
- Add: the room comes down the last metre on four small jets, dust rolls outwards from its feet, it settles by a tenth, a tube grows out to its neighbour and locks, and its windows light. A person walks through the new tube to look.
- Kind: animation and effect.
- Why: a creative toy lives on the pleasure of putting one more thing down.
- Size: medium, in `levels/7-mars-base-studio/`.
- Risk: it must take under a second so that quick builders are not slowed.

**39. Something to find in the studio.**
- Moment: playing with the levers for light, water, heat and night (Play B, `74-lever-lights.jpg` to `77-lever-night.jpg`).
- Now: the levers change the lines and the lighting, and people stroll.
- Add: combinations have small consequences. A greenhouse beside a kitchen brings a basket to the table, a dark night with all the lights on draws moths of dust to the windows, and three gardens together bring Gerald out for a walk on Scoot's back.
- Kind: animation.
- Why: a child keeps building to find the next surprise, and every surprise follows from what was built.
- Size: medium to large.
- Risk: no list or count of surprises may be shown, so that nobody feels something was missed.

**40. The postcard arrives.**
- Moment: the reward (Play B, `96-postcard.jpg`).
- Now: `explorer/reveal.js` shows the sheet with the picture and badge already on it. A stamp, when there is one, lands with a thud and a gleam.
- Add: see the shared piece "The reward" in section 4.
- Kind: animation and sound.
- Why: this is the largest reward of the hour, and it simply appears.
- Size: medium, once for every game.
- Risk: it must be the same for every child, whatever they discovered.

## 3. The ten that would change the game most

1. Proposal 1, weight in every carried thing, because it improves every minute of play from one place in the code.
2. Proposal 3, the pulse that runs through the chain after a repair, because it shows the lesson as a reward.
3. Proposal 30, a storm that grows and answers the child's repairs.
4. Proposal 23, the day running in the whole picture with the line beneath it.
5. Proposal 12, the tester that trembles and climbs while it is carried.
6. Proposal 34, the brush taken further, because it is the best action in the game.
7. Proposal 33, the quiet after the storm before the sheet of results.
8. Proposal 11, pulling the warm shape through the chain instead of reading five pages.
9. Proposal 26, a stamp that really stamps.
10. Proposal 38, rooms that land in the studio.

## 4. Things that would suit a shared piece

- **Carrying.** One function that gives a dragged thing its lag, tilt, pull towards a place, and squash on landing. Every Mars game drags things, and each does it in its own way without any of these.
- **Puffs and drops.** One small set of particles, for dust, steam, water drops, sparks and falling leaves, drawn in one call for each kind. There is no such set in this game today.
- **The travelling pulse.** A light that runs along a line and wakes each thing it reaches, with a rising note at each. Mars Signal Crisis and Power City could use it as well.
- **The reward.** The postcard slides in face down, turns over, and is pinned with a tap. The badge drops, rocks and settles beside it, and light passes across it once. The stamp then lands as it does now. A short tune plays with it, using the approved jingle.
- **The level's end.** A camera move out of the place to the map or the base, with one lasting change left behind.
- **The answer to the pointer.** A list of materials, such as cloth, metal, glass, plant, person and machine, each with its own small movement and sound.
- **Layered music.** One way to bring layers of a piece in and out as the child makes progress, ready for the pieces that the owner approves.
