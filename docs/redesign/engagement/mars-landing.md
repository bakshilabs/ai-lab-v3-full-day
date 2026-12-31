# Mars Landing: where it can be more engaging

These are proposals only. Nothing in the game has been changed.

Every picture named below is in `docs/redesign/concepts/mars-landing/game/pictures/part2-straight-1280x720-20261227-132751/`. Every code file is in `docs/redesign/concepts/mars-landing/`. Movement and sound were judged from the code and from still pictures, because this machine has no graphics card and no loudspeaker.

## What the game feels like now

Mars Landing has the clearest story of the four games in this report, because everything in it leads to one landing. Its strongest moment is the quiet after Touchdown, when the engine stops, the dust settles and Zara puts the first boot on Mars. Its flattest moment is the middle of Sensor Fusion, where the child looks at three dark screens with figures falling for up to twelve seconds at a time. In Dust Storm and Final Descent the child decides who steers but never feels a craft under the hand, so a glide through a storm on Mars feels like a control panel. Red dust is everywhere in the pictures, but it hardly ever answers to anything that moves.

## Proposals, level by level

### A Red Light Grows, the opening

**1. The red light becomes a world.** This is the ride to Mars (`004-opening-ride-1.jpg`, `006-opening-ride-3.jpg`). Now it is a twelve-second ride in `levels/0-opening/ride.js` with nothing to touch. The red point should tremble like a star, the child should move the mouse to look about the cabin, and then Mars should swell quickly until it fills the window from edge to edge, with its shadowed side sliding over the crew's faces and one deep note growing under it. The size of it is the wonder. This is a camera move and an effect of medium size. The ride should still finish by itself.

**2. The capsule bites into the thin air.** This is the arrival (`009-opening-arrive.jpg`). Now the ship simply arrives. At the edge of the air, small orange streaks should begin to lick past the glass, the cabin should shiver, a loose pencil that has floated since the start should drop to the floor, and everything should fall quiet again. The pencil says that there is weight here. This is an effect of small size. It should be exciting and not frightening.

**3. Beady wakes up.** This is the meeting with Beady, the camera that judges the ground (`012-opening-beady.jpg`). Now it is shown and explained. Its shutter should open like a sleepy eye, it should look at each of the crew with a whirr, look at the child, blink, and proudly judge the wrong thing, such as Tomas's boots, to be "not safe". The child will be fond of Beady, and so its mistakes will matter. This is an animation of medium size. The words for the joke must come from the writer.

**4. The flag is painted by the child.** This is the choice of colour (`014-opening-colour-violet.jpg`, `015-opening-colour-teal.jpg`). Now a pennant flies to Petrel in a second and the parts change colour. The colour should run up the craft like a wave with a wet shine, the pennant should snap open in a gust, and the lamps on its legs should blink in that colour. This is a small effect. There is no real risk.

### Terrain Trainer

**5. The picture cards have weight.** This is the sorting of the cards (`025-trainer-sort-1-beady-says.jpg`). Now `carry()` moves the card exactly with the mouse and gives a tick and a tap. The card should lift towards the child, tilt with the speed, spread its shadow, and be drawn into the tray with a small slap that makes the other cards jump. This is an animation of small size. It is done a great many times in the level, so it is worth a great deal.

**6. The small landing is a real test each time.** This is `judge()`, in which a small lander comes down on the ground in the picture (`026-trainer-sort-1-result.jpg`, `028-trainer-sort-2-result.jpg`). Now it drops on a side view with a thud or a creak. On good ground it should bounce on its springs, puff dust from all four feet and stand proud. On a slope it should lean, slide with a grating noise, dig in one foot, and sit down with a sigh and a cloud. On rocks it should wobble from leg to leg. The children would want to see every card land. This is an animation of medium size. The tick and the cross should wait until the dust has settled.

**7. Beady's confidence is seen being built.** This is the moment when Beady answers (`027-trainer-sort-2-beady-says.jpg`). Now the number counts up for half a second and lamps come on. Beady should lean in, its eye should narrow, its lens should whirr to and fro, the lamps should climb with rising notes, hesitate, and then either burst on or sink back. When it is confident and wrong, the proud chord should be followed by silence as the lander slides. That is the lesson told as a joke. This is an animation and a sound of small size. It should take under a second after the first few cards.

**8. Practice pictures pour into Beady.** This is the training (`046-trainer-row-d1-d2-d3-training.jpg`). Now a plate is pressed and bars fill. The child's chosen cards should lift, fly one after another into Beady's eye with a flutter like a pack of cards, their colours should run round its body, and Beady should give a small shiver and look at the first hard picture again with wider eyes. This is an effect of medium size. The change must match the cards that were chosen.

### Landing Zone Scout

**9. The land rises out of the table.** This is the basin (`068-scout-basin.jpg`). Now `setBasin` lifts it. It should come up square by square in a wave from the middle, with the sound of falling stones, red dust should slide off the edges, and the low sun should then swing across it and stretch every shadow. This is an effect of small size. There is no real risk.

**10. The child flies low over each place.** This is the looking at a place (`060-scout-zone-C.jpg`, `062-scout-C-slope.jpg`). Now a ring is clicked and tabs show the slope, the rocks and the drive. The camera should swoop down between the cliffs and skim the ground, and the mouse should tilt the view a little to each side. A steep place should be felt as the ground lifting towards the child. This is a camera move of medium size. The tabs and their evidence must stay.

**11. The flag is thrown into the ground.** This is the planting of the flags (`077-scout-flags-planted.jpg`). Now `plant()` settles a flag into its ring with a clip. The flag should fall the last part, punch in, shiver to and fro, throw a ring of dust and snap open, while the ground gives a low thud. This is a small effect. It should be quick, because four flags are planted and then moved.

**12. The two landings are a story.** This is the test of the plan (`078-scout-failed-coming-down.jpg`, `082-scout-result-coming-down.jpg`). Now `Z.landing` takes three seconds. The camera should ride down beside the craft, the crew should lean in over the table, everything should hold for half a second just before the feet touch, and only then should the answer come: a cheer and a settling cloud, or a groan of metal and a slow lean. This is a camera move of small size. The held half second is what makes it exciting.

### Sensor Fusion

**13. The child drops the Bouncer.** This is the start of each fall (`093-fusion-falling.jpg`). Now it falls by itself. The child should pull the release, feel the clunk, and see the ball drop out through the round window, shrink to a bright speck, and open its parachute with a crack. The drop belongs to the child, who will then care about where it lands. This is an interaction of small size. There is no real risk.

**14. The fall is seen as well as measured.** This is `fall()`, on three dark screens (`096-fusion-m1-strip.jpg`, `112-fusion-m3-ping-twice.jpg`). Now the child watches figures and a camera picture for six to twelve seconds. The large window behind the desk should show the Bouncer falling through real haze between the cliffs, swinging under its parachute, with its shadow racing over the ground to meet it. The three instruments should sit below it. This would turn the flattest stretch of the game into the most curious one, because the child could compare what the machines say with a real falling thing. This is a large change to the scene. The outside view must not give the answer away, so haze and height should keep it uncertain.

**15. The swing is under the child's hand.** This is the lever that swings the Bouncer (`097-fusion-m1-swing-moving.jpg`). Now it is pulled once and the picture swings. The child should rock it to and fro, the ball should swing further with each good push and creak on its lines, and the dark patch should slide in time with it on the camera's screen. The child would work out by hand that the patch is a shadow. This is an interaction of medium size and the best small discovery in the level. A single click must still give one swing.

**16. The ping is a thing that travels.** This is "Ping twice" (`107-fusion-m2-ping-twice-moving.jpg`). Now there is a sound and a new reading. A thin ring of light should leave the Bouncer, drop to the ground, spread where it strikes, and come back, with the echo sounding later the higher the Bouncer is. When dust or a false echo confuses it, two faint rings should come back out of step. This is a small effect. The delay should be shorter than a second.

**17. The bounces are pure joy.** This is the landing of the Bouncer (`104-fusion-land-1-bouncing.jpg`, `117-fusion-land-2-bouncing.jpg`). Now it bounces in a small window with puffs and a chime. It should come down fast, squash flat, leap as high as a house in the weak pull of Mars, turn over slowly, squash again, and roll to a stop against its flag, with each bounce lower in note than the one before. The camera should bounce with it. Mars makes this possible, and children will ask to see it again. This is an animation of medium size. There is no real risk.

### Dust Storm

**18. Petrel leans when the mouse moves.** This is the glide of 200 seconds (`128-storm-glide-begins.jpg`, `140-storm-t180.jpg`). Now the child sets a lever and clicks on rings, and the craft holds almost still. While a guide steers, the child should hold the wings steady against the gusts by moving the mouse, and the horizon should tilt, the crew should lean, and the wing should hum higher in the dive and creak in the turn. The child would have something to do with the hands for the whole glide. This is a large interaction. It must not change which guide is right, and doing nothing should only make the ride rougher.

**19. The wall of dust is alive.** This is the coming of the dust (`131-storm-dust-over-the-rock-field.jpg`, `133-storm-dust-over-the-aim.jpg`). Now the picture grows pale and a hiss of grains begins. The storm should first be seen as a great brown wall that rolls towards them, its top lit by the sun, with small dry lightning inside. Then the first grains should tick on the glass, the light should turn copper, and the wall should swallow the nose, with streaks rushing past. This is an effect of medium size. The three instruments must stay clean and readable.

**20. The guide that is in charge can be heard.** This is the lever between Beady, both and Ping (`135-storm-lever-to-the-dish.jpg`). Now the lever moves with a click and the rings change. Each guide should have its own voice under the music: a warm hum for Beady and a clear beat for Ping. As the dust covers what Beady sees, its hum should waver while Ping's stays steady. The child could hear trust shifting. This is a sound of medium size. The figures and the pictures must still tell the same thing.

**21. The way out of the dust is a gift.** This is the end of the glide (`141-storm-result.jpg`, `142-storm-end.jpg`). Now the result comes. The streaks should thin, a beam of low sun should strike through the haze and run across the cabin, and the whole landing field should open below in evening colours, just as the music comes back. This is a camera move and a light of medium size. The words should wait for three seconds.

**22. Going round again feels like a swoop.** This is `climb()` after a missed approach (`139-storm-too-low-for-the-second-choice.jpg`). Now it takes eight seconds with a creak and the hum of the wing. The craft should bank steeply over the cliffs with the ground turning beneath, Tomas should lift both arms, and the path of the last try should glow faintly in the air beside them. A second try would feel like a prize. This is an animation of small size. There is no real risk.

### Final Descent

**23. The child takes the stick.** This is "Take over" (`160-descent-g3-take-over.jpg`, `161-descent-g3-own-line.jpg`). Now it means clicking a ring, and the craft follows the line. When the child takes over, a real stick should rise, the mouse should steer, and Petrel should answer slowly and heavily, tilting, sliding, blowing the dust sideways and settling, all the way down to the last sixty metres. Every child who sees a lander wants to do this. This is a large interaction. The craft should be drawn gently to the ring that was chosen, and `callOff()` must stay without loss, as now.

**24. The engine is felt.** This is the whole of the level (`151-descent-live.jpg`). Now there is a small flame, a small sway and an engine sound. The cabin should tremble, the flame should pulse and lengthen when Petrel slows, a glow should spread on the ground as the craft comes lower, and the dust should first stir and then run away in rings. This is an effect of medium size. The tremble must stop for the gates, when the child is reading.

**25. A gate is a held breath.** These are the three decisions (`152-descent-g1.jpg`, `155-descent-g3.jpg`). Now five buttons and a bar of twenty seconds appear. The craft should drop into a hover with a bounce, the sound should sink to a low, even beat, and the camera should come slowly round to show the slope under the feet. The two likely choices should stand in front and the others should wait quietly at the side. This is a camera move of small size. The bar should drain at an even pace and never flash, because no child should be hurried.

**26. The alarm is met with care.** This is `alarm()` at sixty metres (`157-descent-g3-side-view-3.jpg`). Now a sound and a sign appear and the craft climbs. The engine should roar, the ground should drop away, a leg should just brush a rock and knock it down the bank, and the crew should breathe out together. The rock's fall would show why the slope was dangerous. This is an animation of medium size. It should be a close shave and not a failure.

### Touchdown

**27. The child lowers Petrel the last metre.** This is the landing (`176-touchdown-landing-1.jpg`, `178-touchdown-landing-3.jpg`). Now `ringPress` starts `touch()`, which lowers the craft in five seconds by itself. The child should hold the mouse button to let the craft down. While it is held, Petrel should sink, the flame should drum on the ground, and the dust should burst outward and swallow the legs. When it is let go, she should hover. The four feelers should touch, one, two, three, four, each with a clear note. Then there should be nothing to do but let go. This is the highest point of the game and it belongs in the child's hand. This is an interaction of medium size. If the child does nothing for a few seconds, Zara brings her down as now.

**28. The dust hits the ground and rolls.** This is the same moment (`177-touchdown-landing-2.jpg`). Now the dust thickens as the craft comes down. At the touch, a flat ring of dust should race out over the plain, the picture should jolt once, the legs should squash and rise, small stones should patter down, and the engine should wind down from a roar to a whistle to nothing. This is an effect of medium size. The four seconds of quiet that follow are right and must stay.

**29. The first boot is seen from the ground.** This is the first step (`181-touchdown-ladder-1-zara-on-the-last-rung.jpg`, `182-touchdown-ladder-2-her-first-boot.jpg`). Now it is seen from in front with a footprint. The camera should lie on the ground beside the ladder. The boot should come down very large and slowly, the dust should rise and fall without any wind, and the print should stay sharp as it lifts. Only breathing should be heard. This is a camera move of small size. There is no real risk.

**30. The flag rises on Mars.** This is the planting of the child's flag (`186-touchdown-flag.jpg`, `187-touchdown-flag-rise.jpg`). Now Tomas plants it and it rises. The child should pull it up with the mouse, hand over hand, and at the top it should fall open in the child's own colour, with the low sun shining through the cloth. The full tune should come in here for the first time. This is an interaction of small size. There is almost no wind on Mars, so the flag should hang on its bar and not wave.

### Mars Expedition Studio and the closing

**31. Dawdle is a joy to drive.** This is the driving of the rover (`195-studio-mast-sets-off.jpg`, `201-studio-high-step-sets-off.jpg`). Now a click sends Dawdle to a place, and his wheels leave tracks. His six wheels should climb over stones one by one, his body should rock and his flag should whip, he should throw a tail of dust in the low light, and holding the mouse should let the child steer him without a stop, faster downhill and with a small hop at a crest. This is an interaction of medium size. A single click must still send him.

**32. The dust devil can be driven through.** This is the small whirlwind that already wanders over the plain and circles Dawdle once (`194-studio-the-pointer.jpg`, `201-studio-high-step-sets-off.jpg`). Now it moves slowly inside one part of the plain, and driving into it changes nothing. If Dawdle goes through it, his flag should spin, stones should tick on his body, he should turn half round, the dust should be blown clean off his solar panel, and he should chirp and shine. Real rovers on Mars were cleaned in this way. This is an animation of medium size. It should keep to the same part of the plain, so that finding it is not a matter of luck.

**33. The photograph is a small event.** This is the camera (`199-studio-photograph-1.jpg`, `205-studio-photograph-2.jpg`). Now there is a flash and the picture goes into the album. The frame should breathe with the hand, the view should sharpen as it is held still, the shutter should fall with a heavy clack, and the print should slide out, take its colour from the edges inward, and drop into the album. This is an animation of small size. It suits the shared photograph.

**34. The sky turns blue in front of the child.** This is the last evening (`212-closing-arrive.jpg`, `228-closing-end.jpg`). Now the evening is already blue when the closing begins, and at the end the camera rises for seven seconds, the picture darkens and Earth is seen as a pale blue star. The change should be watched: the red should drain slowly out of the sky, blue should spread round the small white sun and catch in the crew's helmets, and the stars should come out one by one, with Earth last and with a single note. This is a light of small size. The words should wait until Earth is there.

**35. The badge comes down like a lander.** This is the reveal (`224-closing-reveal.jpg`, `225-closing-reveal-2.jpg`). Now the postcard and the badge are both on the sheet when it opens. The badge should come down on a small flame, slow, blow the dust off the postcard so that its picture is uncovered, and touch with the same four notes as Petrel. This is an effect of small size if the shared reveal allows each game its own arrival. There is no real risk.

**36. The music tells the landing.** This is the whole game. Now each level plays one of the pieces from Eco Town, Dust Storm fades it when the dust comes, and the last two levels have only wind, which is a good choice. The practice levels should have a light, curious version of a new theme, the storm should strip it down to one low line, the descent should be only a pulse and the engine, the landing should be silence, and the whole theme should be heard for the first time when the flag rises. This is a sound of large size. New recordings must come from the owner or a source that the owner approves.

## The ten that would change the game most

1. The child lowers Petrel the last metre by holding the mouse button (27).
2. The dust hits the ground and rolls away in a ring (28).
3. The child takes the stick in Final Descent (23).
4. The fall in Sensor Fusion is seen through the window as well as measured (14).
5. Petrel leans when the mouse moves, all through the storm (18).
6. The small landing in Terrain Trainer slides, bounces or stands proud (6).
7. The Bouncer's bounces are pure joy (17).
8. The wall of dust is alive (19).
9. Dawdle is a joy to drive (31).
10. The first boot is seen from the ground (29), and the full tune waits for the flag (30 and 36).

## Things that would suit a shared piece

- A **dust burst and a dust ring** would serve almost every level of this game, and Mars Base, Mars Farm and Rescue Crew's snow with another colour.
- A **heavy craft steered with the mouse**, with a gentle pull towards the right place, would serve Dust Storm, Final Descent, Rocket Base's flight home and Space Station's Garden.
- A **press-and-hold control** would serve the last metre here, the launch key in Rocket Base and the drone in Rescue Crew.
- A **camera jolt and tremble** with a gentle edge would serve the engine and the landing.
- A **carried card with weight** would serve Terrain Trainer and many other levels.
- A **landing on springs**, with a squash and a rise, would serve anything that is set down.
- An **arrival of the badge** that each game can dress in its own way belongs in `explorer/reveal.js`.
- The **pulled flag** is wanted here and in Smart Port, and would suit every game in which the child chooses a flag.
