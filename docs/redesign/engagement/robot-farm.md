# Robot Farm: where it can be more engaging

These are proposals only. Nothing in the game has been changed.

Every picture named below is in `docs/redesign/concepts/robot-farm/game/pictures/small-faults-site/play-1280/play/`, except those that begin with `creative-1366/`, which are in `docs/redesign/concepts/robot-farm/game/pictures/small-faults-site/`. Every code file is in `docs/redesign/concepts/robot-farm/`. Movement and sound were judged from the code and from still pictures, because this machine has no graphics card and no loudspeaker. Where a proposal needs a new sentence, the writer must supply it.

## What the game feels like now

Robot Farm is warm, funny and full of people to like, and Pip, Digby and Drip have real faces. Its strongest moment is the belt in Training Table, where the tomatoes ride up to Pip one at a time and the child waits to see whether each goes into the right crate. Its flattest moment is Water Predictor, where the child changes flags on a panel, the robot does all the watering in the half light, and the answer arrives as a card. The child teaches the robots by placing, clicking and choosing, but almost nothing the child touches has weight, juice, mud or water in it. The results that ought to be a farmyard celebration are usually one chime and one tick.

## Proposals, level by level

### The opening

**1. The taxi blows up the yard when it lands.** This is the landing (`005-opening-landing.jpg`). Now `flyOff` in `levels/0-opening/level.js` lets the taxi settle with a knock and a crow. In the last second the rotors should flatten the grass in a widening ring, push straw and dust outwards, send the hens running and make Nell hold her hat, and the dust should hang in the low sun for two seconds. The child would feel that they had truly arrived. This is an effect of medium size, using the shared dust piece. The dust must have cleared before the first instruction is shown.

**2. Pip's eye lights up from the thing held out to it.** This is the showing of things to Pip (`007-opening-show-pip-things.jpg`). Now `showThing` lifts the thing and Pip answers in a bubble. As the thing comes near, Pip's neck should stretch towards it, its iris should tighten with a small whirr, and the thing's colour should shine on its metal cheeks. A robot that leans in with curiosity is one that a child wants to show more. This is a small animation. There is no real risk.

**3. The ball bounces off the bench.** This is the ball that Pip calls a tomato (`008-opening-ball-pip-says-tomato.jpg`). Now `ballJoke` ends with a bubble and a bark. Pip should toss the ball proudly into the tomato basket, it should bounce straight out again with three lower and lower bounces, knock one tomato off, and the dog should run through the picture and carry it away. This is the first joke in the game and it explains the whole game, so it deserves a full second act. This is an animation of medium size. The mistake stays Pip's, and Florence stays reliable.

**4. The badge is stamped on.** This is the choice of badge (`009-opening-end.jpg`). Now `choose` flies the badge to its place and raises a flag. The badge should land hard on Pip's chest with a ringing clank that knocks Pip back a step, Pip should look down at it, puff out its chest and turn on its lamp, and the same badge should then pop on to the gate and the truck in turn. The child sees that this farm is theirs. This is an animation of medium size, using the shared landing piece. There is no real risk.

### Training Table

**5. The tomato has weight in the hand.** This is the main action of the level (`015-table-opens.jpg`, `016-table-book-full.jpg`). Now `follow` in `levels/1-training-table/level.js` puts the tomato exactly under the mouse with no turning. It should lag a little behind the mouse, roll and tilt with the direction of the drag, carry a soft shadow that shrinks as it is lifted, and make a small squeak against its neighbours as it leaves the crate. This is done at least eight times, so it should be pleasant every time. This is an interaction of medium size, using the shared carrying piece. The lag must stay under a tenth of a second, so that dropping is still exact.

**6. The page takes the tomato.** This is the drop on a page (`016-table-book-full.jpg`). Now `putOnPage` moves the tomato in a short arc with a pop and a note that rises. The tomato should drop the last few centimetres, squash by a tenth, wobble upright and press the paper down, while the ribbon of that page flicks and a thin line of ink draws itself round the tomato. The child would see that the example has become part of the book. This is a small animation. The ink line must not be yellow and must not look like a ring to press.

**7. Pip's thought is a thread of light.** This is the moment Pip decides (`017-table-first-result.jpg`). Now `rideOne` shows the tomato in Pip's eye window and Pip flicks it into a crate. A fine thread of light should leap from the tomato on the belt to the page in the book it is most like, that page should lift slightly, and then the arm should move. After eight tomatoes the child would have seen for themselves why the book matters, without a sentence. The match card in `farm/eye.js` already holds the nearest example, so the evidence is there. This is an effect of medium size and it is the best teaching picture the game could have. It should be shown for the first four tomatoes and for every wrong one only, to keep the belt clear.

**8. The belt is a machine that rattles.** This is the running of the belt (`017-table-first-result.jpg`). Now the belt moves smoothly with a servo sound, and the tomatoes turn at a steady speed. The rollers should clatter in time with the belt, the tomatoes should hop at each join, Pip's elbow should hiss, and each crate should shake and sink a little as a tomato drops in with a puff of dust. In the second, faster run the rattle should be faster and higher. This is a sound and an animation of medium size. The sounds must stay soft, because twelve tomatoes come in eleven seconds.

**9. A wrong tomato is funny before it is a mistake.** This is a rotten tomato in the ripe crate (`017-table-first-result.jpg`). Now there is a bonk and Grandad Joe winces. The rotten one should land with a wet splat, a green puff should rise, the good tomatoes beside it should lean away, and two flies should arrive. A child would laugh and point, and would know which one to change. This is a small effect. It must be used for rotten tomatoes only, and the flies should leave after two seconds.

**10. The all-right belt sets off the whole yard.** This is the perfect result (`021-table-purple-result-again.jpg`). Now `showResult` plays `chime` only. The last tomato should ride alone while the belt slows and the birds go quiet, Pip should hold it for one breath, and it should drop. Then Pip's lamp should flash round, the crates should hop one after another, the swallows should burst from the barn and Grandad Joe should throw his cap. This is build-up and release, and the child would run the belt again to see it. This is an animation of medium size, using the shared success wave. It should take no more than two seconds and must come after the crates have been shown.

**11. The peppers are carried, not clicked.** This is the swap in Kit's book (`023-table-kits-book.jpg`, `026-table-two-swaps.jpg`). Now `swapClick` moves a pepper by two clicks, although the tomatoes were dragged a few minutes before. The peppers should be dragged in the same way, and the pepper that is pushed out of its page should hop back to the bowl by itself. The hand would keep the skill it has just learnt. This is an interaction of medium size. The two clicks must still work.

**12. Midnight tomatoes arrive like a secret.** This is Nell's crate of purple tomatoes (`019-table-nell-brings-midnight.jpg`). Now `nellBrings` walks her in with the crate. She should set it down with a thud, lift a cloth slowly, and the deep purple should catch the light with a sheen that moves as the mouse moves, while Pip's lamp flickers and its eye goes wide. This is the turn of the story and it should feel strange and lovely. This is a small effect and animation. There is no real risk.

### Weed Hunt

**13. The plant comes out with a fight.** This is Digby at work (`038-weeds-first-result.jpg`). Now `pullOut` in `levels/2-weed-hunt/level.js` lifts the plant with a pop and lays it down. The stalk should bend, the ground should bulge, there should be a creak as it stretches, and then it should snap free with a spray of crumbs of soil, dangling white roots and a worm looking out of the hole. It happens many times in a run, so it is worth making delicious. This is an effect of medium size, using the shared burst piece for soil. The full version should be used for the weeds, and a sadder, softer one for a crop.

**14. The child pulls the last weed.** This is the end of the run (`041-weeds-second-result.jpg`, `042-weeds-end.jpg`). Now the child only tags, and Digby does all the pulling. After the best run, one enormous weed at the edge of the field should be left for the child: hold and drag upwards, feel it stretch, slip back a little, and pop free so suddenly that Kit falls over backwards. The children on the farm should then measure themselves against it. This is the thing every child wants to do in a field, and it is the moment they would tell a friend about. This is a new interaction of medium size, using the shared pulling piece. It must have no way of failing, and a click must also work.

**15. Digby leaves tracks and mud behind.** This is the run along the rows (`038-weeds-first-result.jpg`). Now `digbyTo` slides Digby along the row. His wheels should press two dark tracks into the soil, throw small lumps behind, tip over bumps, and in the muddy zone slip, spin and splash, leaving spots on his casing that stay for the rest of the level. He becomes heavy and real. This is an effect of medium size. The tracks must fade before the next run, so that the marks of the result are clear.

**16. The scanner sweeps the plant.** This is the instant before Digby decides (`038-weeds-first-result.jpg`). Now `dig.parts.scanner(true)` turns a light on for about an eighth of a second. A flat fan of light should pass down the leaves, catching each leaf edge, and freeze on the part that decided it: the leaf shape in the sun, or only a brown blur in the mud. The child would see what the camera sees. This is an effect of medium size. The scan may take a third of a second in the first run and must be quicker in the repeat.

**17. The plant answers the pointer with its own feel.** This is the field while the child is tagging (`036-weeds-pointer-on-a-sunny-plant.jpg`, `039-weeds-pointer-on-a-plant-in-the-shade.jpg`, `040-weeds-pointer-on-a-muddy-plant.jpg`). Now the plant under the pointer wobbles. A sunny one should spring and throw light, a shaded one should rustle in blue shadow while a beetle walks off, and a muddy one should drip and bob heavily with a squelch. The three conditions are the lesson, and the child would feel them through the hand. This is a small animation and sound. There is no real risk.

**18. The tag is pushed into the soil.** This is the choice of Keep or Pull (`035-weeds-opens.jpg`). Now `setTag` puts the tag beside the plant. It should fall from above, stick with a small thunk, quiver and settle, with a different note for each word, so that tagging a row plays a short tune. This is a small animation and sound. The note must not say whether the tag is right.

**19. Mina catches her pumpkin.** This is the pulled pumpkin (`038-weeds-first-result.jpg`, function `pullPumpkin`). Now Mina runs in and holds it. It should come out of the ground, roll down the row, bump over two furrows with Mina chasing, and stop in her arms with an oof. When the pumpkin is safe in a later run, she should hug it and it should shine. This is an animation of medium size. The chase should take less than two seconds.

### Crop Doctor

**20. The mud is rubbed off with the mouse.** This is the muddy leaf (`048-doctor-opens.jpg`). Now `wipeLeaf` in `levels/3-crop-doctor/level.js` is a button, and the mud goes in three steps. The child should hold the button of the mouse and rub: the cloth follows the pointer, the mud smears and thins where it has passed, water runs down, and the leaf squeaks as it becomes clean and shines. What lies under it is then uncovered by the child's own hand. This is an interaction of medium size and it is the best single place for a hand in this level. The present button should stay as another way to do it.

**21. The leaf turns like a leaf.** This is the look underneath (`048-doctor-opens.jpg`). Now `turnLeaf` is a button and the leaf turns flat in six tenths of a second. The child should take the edge of the leaf and lift it, with the leaf bending, the light glowing green through it and its veins showing, and it should flop over past the middle. This is an interaction of medium size. The button should stay.

**22. The magnifying glass finds living things.** This is `moveGlass` (`048-doctor-opens.jpg`). Now the glass shows the leaf closer and gives one ting. The edge of the glass should bend the light, a bright spot of sun should move under it, a tiny snail or ladybird should walk on one of the leaves, and near a real sign of illness the glass should slow very slightly as though it were sticky. The child would search every leaf for the pleasure of searching. This is an effect and an interaction of medium size. The stickiness must be gentle, and the insects must not be a clue.

**23. The illness is seen to travel.** This is the three days (`049-doctor-first-result.jpg`). Now `spores` moves seven small balls from pot to pot. They should be a drifting golden-brown cloud that rises with a hush from the ill plant, is carried along the bench by a breeze that also moves the leaves, and settles on the neighbour, whose leaf then curls with a brown stain that spreads from the spot. A treated plant should send the cloud away from its leaves in a clean ring. Cause and result would be seen in one movement. This is an effect of medium size, using the shared burst piece. The cloud should be natural and not frightening.

**24. A healed plant stretches.** This is recovery (`050-doctor-second-result.jpg`). Now a leaf changes and a chime plays. The stem should lift slowly, each leaf should open with a soft tick, the green should run up from the soil, and one flower should pop open and turn to Fern. With all plants well, they should do it from left to right along the bench, with notes that rise. This is an animation of medium size. There is no real risk.

**25. Fern sees the match.** This is the giving of new pages (`051-doctor-fern-asks.jpg`, `052-doctor-end.jpg`). Now `teach` opens the book and a chosen example goes into its pocket. As the example goes in, Fern's telescope should run out, her eye should show the old wrong match crack and slide away and the new one slide in, and she should give a delighted spin. This shows that the child's page changed her. This is an animation of medium size. It uses pictures the match card already draws.

### Water Predictor

**26. The probe is pushed into the ground by the child.** This is the reading of the soil (`058-water-opens.jpg`, `061-water-probe-and-weather.jpg`). Now `probe` in `levels/4-water-predictor/level.js` makes Nell walk over and push it in, and a blue band shows on the stick. The child should drag the probe down: dry earth should resist, crackle and crumble, and damp earth should give softly and squelch, with the blue rising up the stick as it is drawn out. The difference between dry and wet would be known in the hand before the number is read. This is an interaction of medium size and it would lift the flattest level most. The action must take only a second, because there are six beds.

**27. The water goes into the ground.** This is the watering at dawn (`059-water-first-result.jpg`). Now `night` rolls Drip along and turns on a spray over each bed. The spray should catch the sunrise in a small rainbow, the soil should darken from the point where the water falls and spread outwards, bubbles should rise, and the plants should lift their leaves one after another. In a bed that was already wet the water should stand, shine and run over the edge with a frog in it. The result would be seen and not only told. This is an effect of medium size. The whole passage must keep to its agreed length of about six and a half seconds.

**28. The child aims Drip's hose once.** This is Sunday morning (`063-water-sunday-begins.jpg`). Now the child never touches the water in a level about water. For one bed the child should hold the mouse button and sweep the stream over the soil, seeing dry patches darken, hearing the pitch change as the ground fills, and stopping when it is enough. Every child will water Kit as well, so Kit should be ready with an umbrella. This is a new interaction of medium size. It must not change the prediction the robot is being taught, and Kit's joke needs no words.

**29. The weather is felt before it is read.** This is the change of forecast (`064-water-the-forecast-changes.jpg`). Now the rain cloud comes in and the card changes. The light should dim across the field like a moving curtain, the wind should turn the leaves over to their pale side, the first ten drops should fall one at a time with separate taps on the shed roof, and the birds should stop. The child would reach for the flags because of what they see. This is an effect and a sound of medium size. There must be no hurry, because the child still has all the time they want.

**30. The three clues click on to Drip like armour.** This is the choice of what Drip uses (`061-water-probe-and-weather.jpg`, `062-water-diary-under-the-pointer.jpg`). Now `hangPress` hangs the probe, the weather card and the colour card on Drip. Each should fly to its socket, lock with a clunk and light one part of Drip's eye, so that the robot looks more capable with each. The diary card lies over other controls in these pictures and should fold to the side when it is not under the pointer. This is a small animation and one repair of the layout. There is no real risk.

### New Season Harvest

**31. The orchard run has a rhythm.** This is the picking (`074-harvest-during-the-run.jpg`). Now `runRow` sends the apples in arcs to the trolley or the heap. Each branch should dip under Pip's hand and spring back with a shower of leaves, the apple should snap off, spin with a shine on its skin and land with a wooden knock, and as the row goes on the knocks should become the beat of the music. Good rows would then sound good. This is an animation and a sound of medium size. The beat must follow the picking and must not hurry the child.

**32. The camera is truly in the child's hands.** This is the taking of photographs (`077-harvest-three-russets.jpg`). Now `takePhoto` plays a shutter and flashes on one apple only. The frame should breathe slightly and pull into focus as it nears a thing worth a photograph, the whole picture should blink, and a print should slide out, develop from grey to colour in the air and flutter down to the row of prints. Taking a photograph should be a small reward each time. This is an effect of medium size. The whole-screen blink should be a soft dimming and never a strong white flash, for children who are sensitive to it.

**33. The lanterns come on as the row is learnt.** This is the evening run (`079-harvest-result-12.jpg`). Now the lanterns are lit during the run. Each apple put in the right place should light the next lantern along the row, so that a perfect run ends with the whole orchard glowing, moths circling and the apples shining like glass, and a poorer run leaves a part of the row in the dusk. The child would want the row to be complete. This is an effect of medium size. A dark lantern must also be described in words in the result, so that light alone does not carry the meaning.

**34. The truck leaves through the whole farm.** This is the sending of the harvest (`080-harvest-send-off-3-seconds.jpg`). Now `sendTruck` rolls away for six seconds while the family wave. The dog should race beside it, dust should glow gold in its lights, the scarecrow should turn, the swallows should follow, and an apple should bounce off the back into Kit's hands. The music should rise to its fullest here. This is an animation and a sound of medium size. The six seconds should not become longer.

### Harvest Supper

**35. The photographs are dealt on to the table.** This is the puzzle of what each robot needs (`098-supper-question.jpg`, functions `puzzle` and `choose`). Now a right card gives a clap and a wrong one a hint. The cards should skid over the wood and spin to a stop, the child should drag one up into the robot's thought bubble, and the muddled picture inside should clear like a wiped window, with the robot sitting up straight. This is an interaction of medium size, using the shared carrying piece. A click must still work.

**36. The supper answers the last answer.** This is the end of the questions (`095-supper-after-the-questions.jpg`, `096-supper-the-reveal.jpg`). Now the reveal sheet appears after a pause. The candles should flare one by one down the long table, everyone should lift a mug, the robots should clink with a metal ping, and the postcard should then be passed from hand to hand down the table to the child. The reward would come from the people and not from a panel. This is an animation of medium size, using the shared reveal piece. There is no real risk.

**37. The night belongs to the robots.** This is the good night (`101-supper-good-night.jpg`). Now the truck drives off and the scene ends quietly. The three robots should roll to the hedge, their lamps should dim one after another in time with the crickets, fireflies should rise, and Pip's lamp should open again once to look at the child. It is a tender last picture. This is a small animation. There is no real risk.

### The farm map and the child's own patch

**38. The land that was taught wakes up.** This is the return to the map (`030-map-after-1-training-table-arriving.jpg`, `043-map-after-2-weed-hunt-arriving.jpg`, `067-map-after-4-water-predictor-arriving.jpg`). Now the map changes and a mark arrives. The camera should lean in to that field, the rows should run green from one end to the other with a rustle, its robot should drive out and turn once, and only then should the camera rise. The child's hour would be seen as a growing farm. This is a camera move and an animation of medium size, using the shared arrival piece. It must be possible to skip.

**39. Planting is a pop and a shake.** This is the child's own patch (`creative-1366/06-a-plant-on-its-way-to-another-square.jpg`, `creative-1366/08-my-robot-is-drip.jpg`). Now a plant is put on a square and hops. The soil should open, the seedling should spiral up in half a second, its leaves should unfold with a snap and shake off drops, and neighbours of the same kind should bow to it. A child will plant thirty-six for the pleasure of it. This is an animation of medium size. Undoing should fold it back just as neatly.

**40. The robot dances to the row it is given.** This is the robot's run in the child's patch (`creative-1366/17-the-robot-works-along-the-rows.jpg`, `creative-1366/20-the-robot-has-finished.jpg`). Now it works along the rows and stops. Each kind of plant should have its own note and each tag its own drum sound, so that the patch the child designs is also a tune that the robot plays as it goes. Children would arrange plants to hear what they make. This is a sound of medium size that uses notes the game can already make. There is no real risk.

## The ten that would change the game most

1. The thread of light from each tomato to the page it is most like (proposal 7).
2. The child pulls the enormous last weed (proposal 14).
3. The probe is pushed into dry or damp ground by hand (proposal 26).
4. The tomato has weight in the hand and squashes as it lands (proposals 5 and 6).
5. The mud is rubbed off the leaf with the mouse (proposal 20).
6. The all-right belt holds its breath and then sets off the yard (proposal 10).
7. The plants come out with a stretch, a snap and a spray of soil (proposal 13).
8. The child aims Drip's hose once, and water soaks visibly into the ground (proposals 27 and 28).
9. The lanterns light one by one with each apple that is right (proposal 33).
10. The taught field wakes up when the child returns to the map (proposal 38).

## Things that would suit a shared piece

- **Carrying a thing with the mouse.** The tomatoes, peppers, photographs and tags all need the same lag, tilt, shadow, landing squash and return to their place.
- **Pulling against resistance.** The last weed, the probe and the leaf's edge all need a pull that stretches and then gives way with a sound that rises.
- **A small burst.** Soil, dust, straw, drops, leaves and spores are one piece with different colours, weights and speeds. The level kit has none now.
- **A success wave.** A short breath of quiet, then a movement that passes through the people, the animals and the things in the scene. It should replace the single chime in every level.
- **An arrival on the map.** The camera leans in, the changed place comes alive, and the camera rises.
- **The reveal.** The postcard and badge should be brought by somebody in the scene and land with weight, not appear on a sheet.
- **Music that grows.** `MUSIC` in `game/game.js` gives one piece to each level. The same pieces could drop to a quiet bed while the child thinks and rise for a run and a result, and any new recording must come from the owner or an approved source.
