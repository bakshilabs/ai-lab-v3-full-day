# Wildlife Detective: where it can be more engaging

These are proposals only. Nothing in the game has been changed.

Every picture named below is in `docs/redesign/concepts/wildlife-detective/game/pictures/small-faults-site/w1280/play/`, except those that begin with `creative-1366/`, which are in `small-faults-site/`. Every code file is in `docs/redesign/concepts/wildlife-detective/`. Movement and sound were judged from the code and from still pictures, because this machine has no graphics card and no loudspeaker. Where a proposal needs a new sentence, the writer must supply it.

## What the game feels like now

Wildlife Detective has the best story of the first six games, a real mystery with a real answer, and its river, mist and animals are tender and well observed. Its strongest moment is the three weeks at the pool in the Rescue Plan, when the water clears, the lilies open and Ripple the otter comes home. Its flattest moment is the canoe journey in Follow the Ripple, where the child presses signs and is carried through a scene so dark that the animal being followed can hardly be seen. The child looks, reads and chooses a great deal, but seldom does the work of a ranger with their own hands. Levels 1 to 6 have only the sounds of the place and no music, so a discovery is often marked by a single note.

## Proposals, level by level

### The Quiet River

**1. The boat ride is steered by looking.** This is the ride in through the mist (`002-opening-the-ride.jpg`). Now `ride` in `levels/0-the-quiet-river/level.js` moves the camera along a fixed path and small toys answer the pointer. The boat should lean slightly and the view should turn towards the pointer, the mist should open where it rests, and whatever is hiding there, such as a deer, a heron's eye or a floating feather, should be seen for a second. The child would begin to search from the first moment. This is an interaction of medium size. The boat must keep to its path, so that nobody can miss the landing.

**2. The missing animals are ghosts of light.** This is the comparing of last spring's photograph with the pool (`005-opening-jetty.jpg`, `006-opening-result.jpg`). Now `clickPhoto` makes a pale shape appear on the pool. The animal should step out of the photograph as a figure drawn in light, play its old life for two seconds, with the otter rolling and the kingfisher diving, each with a far-away echo of its voice, and then fade, leaving a still ring in empty water. The loss would be felt, and the child would want them back. This is an effect of medium size. Five are seen, so each should be short.

**3. The silence is the first clue.** This is the end of the opening (`006-opening-result.jpg`, function `result`). Now a jingle plays. When the last ghost has gone, the birds, the wind and the water should fall away until one drip is left, and only then should the ranger speak. This is a small change of sound and it would set the mystery better than any effect. The jingle here is cheerful at the wrong moment and should wait for the map. There is no real risk.

### Night Cameras

**4. The torch looks into the photograph.** This is the study of the eight photographs (`012-cameras-the-rail.jpg`, `013-cameras-photograph-1-instructions.jpg`). Now the photograph is shown on the screen with a field guide beside it. The pointer should be a soft beam of light on the picture: the grain clears where it rests, eyes shine back, wet fur and prints catch the light, and the hum of the screen rises very slightly over something worth seeing. The child would search every corner like a detective. This is an effect and an interaction of medium size. The brightening must be the same over true clues and false ones, so that the light does not give the answer.

**5. The guide's page is laid over the animal.** This is the use of the field guide (`014-cameras-field-guide.jpg`). Now the child reads parts and presses one of three answers. The child should be able to drag the drawing of an animal from the guide over the photograph, turning transparent, and see the ears, the tail and the paws match or fail to match, with a small click for each part that fits. Seeing it fit is far more satisfying than reading that it does. This is an interaction of medium size, using the shared carrying piece. The three answers must stay, because "cannot tell" is one of them.

**6. The spotter machine has a character.** This is the machine that suggests a name with its lamps (`013-cameras-photograph-1-instructions.jpg`, function `openPhoto`). Now lamps show how strongly it matches. It should lean in, whirr through its cards like an old station board, and drop its answer with a proud clack, and when the child shows that it was a branch, it should cough out the card and shuffle its lamps with embarrassment. A machine that is funny when it is wrong keeps Florence out of the mistake. This is an animation of medium size. There is no real risk.

**7. The shutter is pulled up by the child.** This is the moment night turns to dawn (`016-cameras-the-window.jpg`). Now `openShutter` in `levels/1-night-cameras/level.js` is a click, and the light changes over three seconds. The child should drag the heavy shutter up by its handle, with a rattle and a creak, while a band of gold crosses the floor, the desk and the ranger's face, the birds begin, and at the top the whole reserve lies shining. It is the best change of light in the game and it should be in the child's hand. This is an interaction of medium size, using the shared pulling piece. A click must still work.

**8. The pike turns out to be a branch, with a splash.** This is the visit to the jetty (`017-cameras-visit-the-jetty.jpg`). Now a branch comes up, drips, and a kingfisher dives. The branch should resist, the water should bulge as if something alive were there, the ranger should step back, and it should burst out with weed and drops that fall on the camera, and a small frog should sit on it, looking offended. This is a joke that teaches, and the child would tell a friend about it. This is an animation of medium size, using the shared burst piece. There is no real risk.

### Follow the Ripple

**9. The child paddles.** This is the journey (`026-ripple-holt.jpg`, `027-ripple-the-fork.jpg`, `030-ripple-the-riffle.jpg`). Now `glide` in `levels/2-follow-ripple/level.js` carries the canoe along a curve after a click. The child should hold the mouse and draw the paddle back through the water: the bow lifts, the canoe surges and glides on, drops run off the blade, rings spread and the reeds slide by, and letting go lets it drift to a stop in silence. This is the main action of the level and at present there is none. This is an interaction of large size. The path should still guide the canoe, so that it cannot be steered on to the bank, and a click on the sign must still go the whole way.

**10. A lantern finds the signs.** This is the darkness of the level (`028-ripple-in-the-pool.jpg`, `029-ripple-the-footbridge.jpg`). Now `setDusk` darkens the river as the journey goes on, and much of the picture cannot be read. A warm lantern at the bow should follow the pointer, lighting reeds, bank and water, drawing moths, and making wet prints and fish scales glint when it passes over them. The dusk could then stay deep and beautiful, and the child would find the clues and not be pointed to them. This is an effect of medium size and the most needed repair of the level. The moonlight should also be raised a little, and the arrow signs must stay easy to read.

**11. Ripple plays hide and seek.** This is the following of the otter (`028-ripple-in-the-pool.jpg`, `030-ripple-the-riffle.jpg`). Now Ripple swims ahead with a wake. A trail of silver bubbles should run ahead, stop, turn round the canoe and pass beneath it, the canoe should rock, and Ripple's whiskered face should come up beside the camera, blow, look the child in the eye and slip under again. This is an animation of medium size and one of the moments a child would remember most. Ripple must not come up in the pool, because its absence there is the evidence.

**12. The prints press themselves into the mud.** This is the footbridge (`029-ripple-the-footbridge.jpg`). Now `clickPrint` shows a print for each click with a step and a rising note. As the lantern passes, each print should fill with water, shine and give a soft pat, and when all are found a faint otter of light should run over them, up the bank and away in the true direction. This is an effect of medium size. The shape of the toes must stay clear.

**13. The pool feels wrong in the hand.** This is the empty pool (`028-ripple-in-the-pool.jpg`). Now weed hangs on the paddle. The paddle should pull heavily, with thick green strings that stretch and slap back, no rings should spread from the drops, and the sound should be dull. After the bright river the child would feel that something is the matter. This is a small animation and sound. There is no real risk.

### Rain on the River

**14. The bottle is filled by holding it under.** This is the taking of a sample (`038-rain-the-deck.jpg`). Now the child drags the dipper to a ring, and `fillAt` does the rest. The child should press it under the water: it bobs and resists, then bubbles gulp out faster and higher as it fills, and it comes up heavy, swinging and dripping, with the colour of that place against the light. The four samples are the evidence for the whole game, and the child would have earned each one. This is an interaction of medium size, using the shared pulling piece. It should take only a second and a half for each.

**15. The tubes change like magic that is true.** This is the testing (`039-rain-the-bench.jpg`). Now `pourInto` and `dipStrip` pour and dip with a glug and a plop, and a tube flies to the rack. The drops should fall one by one as threads of colour that curl through the water, the strip should flush from its tip upwards, and the weedy sample should cloud slowly with one tiny thing swimming in it. The laboratory lamp should throw the colour of the tube over the bench. This is an effect of medium size. The rack must also have its words, so that colour is not the only sign.

**16. The weed is torn off Buoy 3.** This is the solving of the disagreement (`040-rain-buoy-3-disagrees.jpg`, `041-rain-buoy-3-lifted.jpg`). Now the child lifts the buoy by dragging and the ranger pulls the ball of weed away by herself. The child should pull it: it stretches, squeaks and holds on in long strands, one strand after another snaps, and it comes away with a slap that rocks the canoe and splashes the ranger's face. The sensor should then blink, cough up a bubble and read again. This is an interaction of medium size and the best single action in the game. The mistake belongs to the buoy.

**17. The rain is worth sitting in.** This is the weather of the level (`038-rain-the-deck.jpg`). Now there is rain with a bed of sound. Drops should drum differently on the roof, the canoe, the leaves and the water, run down the edge of the picture, and ring in the empty bottles in a small tune, and a shaft of sun should cross the river when the answer is found. This is a sound and an effect of medium size. The drops on the picture must stay at its edges.

### The Whole Picture

**18. The rise takes the breath away.** This is the launch of the drone (`048-picture-the-platform.jpg`, `049-picture-high.jpg`). Now `launch` in `levels/4-the-whole-picture/level.js` climbs for six seconds through the branches of the oak. The leaves should whip past and scatter, the camera should burst through a layer of mist into sun, a flock of geese should pass beside it at eye height, and the sound should open from rustling leaves to wide wind. This is a camera move and an effect of medium size. It must be possible to skip on a second visit.

**19. Each layer pours over the land.** These are the four switches (`050-picture-four-layers.jpg`). Now `setLayer` fades a layer in over one second. The water layer should run down the river from the hills as a flood of blue, the camera layer should wake in points like stars, the weed should creep out from the pool like spilt ink, and the last should fall like snow. Where two of them meet, the ground should shimmer. The child would switch them off and on for pleasure and see the pattern while doing it. This is an effect of medium size. A repeat should be quicker.

**20. The ring gathers the threads.** This is the ring that must hold every clue (`051-picture-the-ring.jpg`). Now it is dragged, threads light and notes play. The threads should be stretched like harp strings from each clue to the ring, tremble at a pitch that rises as the ring comes nearer, and snap tight with a bright note as each one is held, and when all four are held the ring should shrink to its place with a deep ring of sound, the clouds should part and one beam of sun should fall on the pool. This is the detective's "there it is", and it should be the peak of the middle of the game. This is an effect of medium size. The ring must not pull the child to the answer before it is found.

### The Case Board

**21. The cards have paper and pin in them.** This is the pinning (`058-board-cards-pinned.jpg`). Now `moveGhost` in `levels/5-the-case-board/level.js` moves the card exactly with the pointer. The card should swing from two fingers, bend in the air, be pushed on to the cork with a squeak of the pin, and shed a crumb of cork, and its string should be drawn out behind it with a zip and twang when it is tight. This is an animation of medium size, using the shared carrying piece. There is no real risk.

**22. The weighing is a drama.** This is the pull of the clues on the theories (`059-board-weighed.jpg`). Now `weigh` moves the theories up and down with ropes, small swings and notes. The lamp should narrow to the board, the room should go quiet, and each clue should drop on to its rope like a weight, with a creak and a shower of dust, while the theories lurch past each other. Before the last clue there should be one breath of nothing. The child would lean forward to see which wins. This is a sound and an animation of medium size. The drama must follow the order of the evidence and nothing else.

**23. The stamp shakes the table.** This is the ruling out of a theory (`060-board-pinned.jpg`, function `stampSlip`). Now the stamp thumps and prints. The child should press it down, the board should jump, cups should rattle, dust should puff from the edges and the ink should shine wet and dry slowly, while the slip droops on one pin. This is a small effect, using the shared landing piece. There is no real risk.

**24. The case is told in light.** This is the presenting to the people (`063-board-the-case.jpg`). Now `present` walks them in, they murmur and a chime plays. As the child presents, each string should light in turn from the first clue to the answer, throwing a moving picture of what the child found, such as the prints, the tube and the ring, on the wall behind, and the listeners' faces should change from doubt to understanding, until somebody stands up. This is an animation of large size, because it brings the whole child's work together. It must use only what this child found.

### The Rescue Plan

**25. The rafts of weed are hauled in.** This is the raking (`070-rescue-rafts-done.jpg`). Now a click on each of six rafts plays `pullRaft` for about two seconds in `levels/6-the-rescue-plan/level.js`. The child should take the rope and pull hand over hand: it goes tight and drips, the raft holds, tears free with a long sucking sound and slides in, and behind it a shaft of sun drops into the clear water and small fish dash into the light. Six rafts are enough for the pool to be opened by the child, window by window. This is an interaction of medium size, using the shared pulling piece. A click must still work, and the volunteers should pull with the child.

**26. The barrier is let out behind the tug.** This is the placing of the barrier (`069-rescue-barrier-below.jpg`). Now `placeBarrier` draws it by itself. The child should lead the tug with the mouse from one bank to the other, with the floats plopping into the water one after another behind it, the tug puffing harder as the line grows, and a clank when it hooks on. This is an interaction of medium size. The three lines that can be chosen must stay clear.

**27. The child turns the days.** These are the three weeks (`071-rescue-three-weeks.jpg`). Now `weeks` runs for twelve seconds by itself, and it is lovely. The child should hold the button of the mouse to let time run, so that the sun races over, the shadows swing, rain passes, and the lilies open under their hand, and letting go should pause on a day to look about in it. The child would be the one who gives the river its time. This is an interaction of medium size. If nothing is held, the days must run by themselves as they do now.

**28. The animals come home with music.** This is the end of the three weeks (`072-rescue-result.jpg`, `073-rescue-kept.jpg`). Now the kingfisher lands, Ripple crosses and Day 21 is held for three seconds. The pool should first lie clear and empty for one breath. Then the first fish should leap, the kingfisher should strike like a blue spark, the heron should come down through the mist, and Ripple should come up in the exact ring of water where the ghost of the opening faded, while the first music of the whole level rises. The mystery would be closed by the same picture that opened it, and this is the moment a child would tell at home. This is an effect and a sound of medium size. The music needs the owner's answer about music inside these levels, and it could reuse a piece the owner has already chosen.

### The River at Dawn

**29. Each animal answers in its own way.** This is the greeting (`080-dawn-stop-1.jpg`). Now `greet` plays an action and a chime. The child should greet by moving the mouse slowly: too quick a movement makes the heron lift its head and wait, and a slow one brings it a step nearer, until the otter puts its paws on the jetty and looks up. Being quiet would be the skill, and the closeness the reward. This is an interaction of medium size. The animals must never flee, and a click must still work after a few seconds.

**30. The notebook pages come alive.** This is the gluing in of the pages (`083-dawn-notebook-page.jpg`). Now a slip is glued into its space. The page should ripple, the drawing should be coloured from its edges by a wash of water in the child's own colour, and the little animal on it should move once. This is a small effect, using the shared landing piece. There is no real risk.

**31. The last picture breathes.** This is the end in the hide (`091-dawn-last.jpg`, function `lastPicture`). Now the notebook is laid on the shelf and the flight to Power City begins. The camera should first pass out of the window, low over the water where every animal the child has met does one thing, and only then rise. This is a camera move of medium size. It must be possible to skip.

### The map and the child's own reserve

**32. The river on the map runs clear from place to place.** This is the change that arrives after each level (`022-map-after-1-night-cameras-the-change-arrives.jpg`, `044-map-after-3-rain-on-the-river-the-change-arrives.jpg`, `064-map-after-5-the-case-board-the-change-arrives.jpg`). Now a small change is seen from far away. The camera should follow the water down to the place, the find should light there, a little life should come back into that reach, and the last dark stretch by the pool should be plain to see. The child would want to go there next. This is a camera move and an effect of medium size, using the shared arrival piece. It must be possible to skip.

**33. Homes are found by the animals.** This is the child's own reserve (`creative-1366/06-homes-every-place-filled.jpg`, `creative-1366/08-animals-the-fullest-reserve-by-day.jpg`). Now animals and homes are put in place and seen from far off. When a home is placed, the reeds should burst up with a rustle or the pool should open with a ring of drops, and after a while a creature that likes it should come out of the trees by itself, sniff at it and move in. The child would make more homes to see who comes. This is an animation of large size. Who comes should follow the real needs of the animal, and never chance.

**34. A photograph is a small treasure.** This is the taking of photographs (`creative-1366/11-a-photograph-by-day.jpg`, `creative-1366/15-a-photograph-by-night.jpg`). Now `take` in `my-reserve/studio.js` gives a flash and shows a sheet. The view should move in softly while the button of the mouse is held, the animals should be larger in it, they should sometimes yawn, stretch or look straight at the camera, and the print should develop slowly in a tray under a red lamp. This is an effect and an animation of medium size. The interesting moments should come often and to everybody, and not by luck: moving the pointer near an animal should bring one on.

**35. Night in the reserve belongs to the ear.** This is the reserve at night (`creative-1366/13-the-reserve-at-night.jpg`). Now the owl and the river are heard alone. The sounds should come from the left or the right, from near or far, so that the child can turn a camera to where the hedgehog snuffles or the owl calls and find it there. This is a sound and an interaction of medium size. A pair of eyes shining in the dark must show the same place, for a child who cannot hear it.

## The ten that would change the game most

1. The child paddles the canoe with strokes of the mouse (proposal 9).
2. A lantern at the bow follows the pointer and finds the signs in the dusk (proposal 10).
3. The weed is torn from Buoy 3 by hand (proposal 16).
4. The animals come home to the exact places where their ghosts faded, with music (proposals 2 and 28).
5. The rafts are hauled in, and light falls into the pool behind each one (proposal 25).
6. The ring gathers its threads like tuned strings and closes on the pool (proposal 20).
7. The child pulls up the shutter and lets the dawn in (proposal 7).
8. Ripple comes up beside the canoe and looks at the child (proposal 11).
9. The torch searches the grain of the photograph (proposal 4).
10. The child holds the button and lets the three weeks pass (proposal 27).

## Things that would suit a shared piece

- **Pulling against resistance.** The shutter, the bottle, the weed, the rope and the paddle are all one action with different sounds and weights. This game needs it more than any other.
- **A pool of light that follows the pointer.** The torch, the lantern and the clearing of the mist are the same piece, and it would suit every dark or hidden scene in the other games.
- **Carrying a thing with the mouse.** The guide page, the case cards and the notebook slips need the same swing, shadow and landing.
- **A small burst.** Drops, dust, cork, bubbles and feathers are one piece with different weights.
- **Quiet before a result.** One second in which the sounds fall away would strengthen the ring, the weighing and the return of the animals, and it costs almost nothing.
- **Time under the hand.** Holding the button to let days pass would also suit the crops in Robot Farm and the evening in Power City.
- **The reveal and the arrival on the map.** Both should come from something living in the scene, as in the other games.
