# Space Station: where it can be more engaging

These are proposals only. Nothing in the game has been changed.

Every picture named below is in `docs/redesign/concepts/space-station/game/pictures/small-faults-site/part2-straight-1280x720-20261231-123315/`. Every code file is in `docs/redesign/concepts/space-station/`. Movement and sound were judged from the code and from still pictures, because this machine has no graphics card and no loudspeaker.

## What the game feels like now

Space Station is calm, beautiful and truthful, with Earth turning below and a crew who are pleasant to be with. Its strongest moment is the sight of the crew gathered in the lit Garden at the end of the long day. Its flattest moment is Spacewalk Fix, where the child chooses tools on flat cards and then waits while others turn the bolts, although this ought to be the most thrilling thing a person can do. Cargo Catch has a real skill in it, with a claw that lags and a motor that rises in pitch, but a perfect catch and a lucky one are answered in the same modest way. The game keeps very quiet, which suits space, but it seldom breaks the quiet on purpose.

## Proposals, level by level

### The opening

**1. The station comes out of the sunrise.** This is the ride in the capsule (`006-opening-ride-2.jpg`). Now the capsule moves in and docks in about six seconds. The view should begin in darkness with only stars and breathing. Then a thin blue line should open along the edge of Earth, the sun should burst over it with a flare across the glass, and the station should come out as a black shape that turns gold from one end to the other. One held note should grow with the light. This is the arrival that the subject deserves. This is an effect and a camera move of medium size. Reading should wait until it is over.

**2. The capsule meets the station with a real bump.** This is the docking at the end of that ride (`010-opening-hatch.jpg`). Now the latches sound. The last metre should be slow, the ring should touch with a deep knock that is felt as a small shake, a pencil should float up from its clip, the latches should run round the ring one by one, and then the hiss should stop and leave silence. This is an animation of small size. There is no real risk.

**3. The hatch is turned by hand.** This is the opening of the hatch (`010-opening-hatch.jpg`). Now it opens after a click. The child should drag the wheel round, feel it stick, give, and spin on by itself, and the hatch should swing in on a wash of warm light with three upside-down faces grinning. This is an interaction of medium size. Half a turn is enough, and a click must also open it.

**4. The bag of things escapes.** This is the job with the bag (`021-opening-bag.jpg`). Now it opens with a rustle. When it opens, everything should drift out in a slow cloud, and the things should swim away from the mouse as it passes, turn over and tap softly against the walls. The child should guide them back with the pointer. It would teach weightlessness in ten seconds without a word. This is an interaction of medium size. Things must not drift behind Florence's band.

### Cargo Catch

**5. A perfect catch is a different event.** This is the click when the two teal marks meet (`042-cargo-one-on-the-rack.jpg`). Now `caught()` in `levels/1-cargo-catch/level.js` closes the claw, and the marks flash for a quarter of a second. When the marks are truly together, the world should slow for a fifth of a second, a thin ring of light should run round the claw's fingers, the clamp should bite with a deep, clean clunk, and the crate should shudder and stop dead. A catch near the edge should still hold, but the crate should swing and the claw should wobble to steady it. The child will feel the difference and want the clean one again. This is an effect of small size. No word or figure should grade the catch.

**6. The arm has weight.** This is the claw that follows the pointer (`047-cargo-nine.jpg`). Now it lags, and the motor's pitch follows its speed. The arm's joints should bend one after the other, the tip should overshoot a little and settle, small jets on the station should puff to answer a fast swing, and the shadow should run along the white hull. This is an animation of medium size. The zone where the claw will catch must stay as easy as now.

**7. Every crate behaves like what is inside it.** These are the crates that arrive (`047-cargo-nine.jpg`). Now they turn as they drift and differ in size and turning. The box of drums should thud, the box of plants should leave three leaves floating, the heavy box should pull the claw down when it is caught, and the box of toys should giggle. The child will look forward to each one. This is an animation of medium size. The behaviour must be the same each time.

**8. The rack lights up as it fills.** This is the placing of the crates (`055-cargo-rack.jpg`). Now a crate goes to the rack in less than a second with a latch. Each place should light as its crate slides home, each latch should play the next note of a climbing scale, and at the last crate a wave of light should run along the whole rack while Tomas turns a full somersault. This is an effect of small size. The notes should be soft, because there are many crates.

**9. A miss becomes a small chase.** This is the bump and the tumble (`050-cargo-missed.jpg`). Now `bumped()` sends the crate tumbling and the child tries again. The crate should spin away past the window, Bobbin should shoot out after it with his jets puffing, catch it with both arms and bring it back at once with a chirp. This makes missing funny. This is an animation of medium size. It should take less than three seconds so that nobody has to wait.

### Spacewalk Fix

**10. The first step outside is a held breath.** This is the way out to the panel (`061-walk-bobbin-turns.jpg`). Now Zara moves from handle to handle in steps of two seconds. The hatch should open on to nothing but Earth, all sound should drop away except breathing, the camera should drift past her boots to show how far down it is, and one glove should close on the first handle with a felt thump. This is a camera move of medium size. It should be full of wonder and not of fear, and her rope should be plain to see.

**11. The child turns the bolt.** This is the job with the bolts and pliers (`068-walk-bolt.jpg`, `071-walk-bolt-pliers.jpg`). Now a tool is chosen on a card and Bobbin turns the bolt. The child should drag round the bolt's head. The tool should bite and turn it by a click at a time, the last quarter should squeal and give, and the bolt should float free, spinning in the sunlight, for the child to catch. When the wrong tool is chosen, it should slip off with a slide and leave the bolt where it was, which shows the answer without a word. This is an interaction of medium size, and it gives the level the action that it lacks. Three short pulls should be enough.

**12. The panel is pulled out into space.** This is the change of the panel (`074-walk-tried-zara-both.jpg`, `076-walk-tried-works.jpg`). Now the pair is tried and the card shows what happened. The child should pull, and the panel should resist, slide out along its rails with a scrape that is felt more than heard, and swing slowly in the hand like a great door, with the sun crossing its face. If the helpers do not suit the job, it should drift crooked and stick. This is an interaction of medium size. The trying of pairs must keep its evidence as now.

**13. The shaking test really shakes.** This is the test of the tape, the strap and the clamp (`082-walk-tape-shaken.jpg`, `086-walk-clamp-shaken.jpg`). Now the corner is shaken for less than two seconds. The shaking should grow in three beats, the tape should peel with a flutter, stretch and let go with a snap, the strap should slip and catch again, and the clamp should hum and hold while everything round it rattles. This is an animation of small size. It must stay long enough to be seen, at about three seconds.

**14. The array wakes up.** This is the end of the repair (`087-walk-done.jpg`). Now the work is done and the words come. The great wing should turn to the sun with a slow groan, light should run across its cells from corner to corner, and the windows of the station should come on one after another along its whole length, seen from where Zara is hanging. She should turn round and wave. The child would see what the work was for. This is an effect and a camera move of medium size, and the best candidate for the moment to tell a friend about. It should be quiet, with one warm chord.

### Docking Duel

**15. Swift is seen, and not only drawn.** This is the docking by hand (`095-dock-hand.jpg`). Now the child works on a flat screen with a circle and a cross, and each click gives a puff. The window should fill with the real Swift, growing larger, rolling a little and puffing white jets at each click, with the flat screen small beside it. The shadow of Swift should creep over the panel as she comes near. This would change an exercise into an event. This is a large change to the scene. The aim must remain easy to read, so the cross should be laid over the window itself.

**16. Each puff pushes back.** This is the same clicking (`095-dock-hand.jpg`). Now `puff()` plays a sound for half a second and Zara leans. The room should nudge the other way, the plume should show against the black, the lamps on Swift should swing, and two quick puffs should sound like a stutter. This is a small effect. It must not disturb the aim.

**17. The last twenty metres are different.** This is the real docking (`107-dock-twenty-metres.jpg`). Now the figures change and the child decides whether to take over. The other sounds should fade, one low note should begin, the crew should stop floating about and hold on, and the camera should push in very slowly. When Autodock aims at the blanket, the light on its aim should slide across to the wrong place while everything else keeps still, so that a careful child sees it first. This is a camera move and a sound of small size. The clock must not speed up.

**18. The latching is worth the wait.** This is the moment of docking (`110-dock-docked.jpg`). Now there is a hush, then the latches, and the wings open. The ring should kiss with a knock and a small shake, twelve latches should run round it like a drum roll, twelve lamps should come on with them, and then Swift's wings should open with the sun striking them. The crew should let go of the handles and drift up together, laughing. This is an effect of medium size. There is no real risk.

### Mystery Sample

**19. The sample leans towards the tool.** This is the bringing of a tool to the sample (`121-sample-test-look.jpg`, `122-sample-test-magnet.jpg`). Now `play()` in `levels/4-mystery-sample/level.js` runs each test by itself for about two seconds. The child should hold the tool and move it. The grains should shiver, lean and stand up like fur as the magnet comes near, and jump to it at last with a click, or do nothing at all while the magnet goes round and round them. This is how a scientist's curiosity feels, and it is a toy that cannot be left alone. This is an interaction of medium size. The card should fill only when the test is finished.

**20. The water ball is alive.** This is the test with water (`126-sample-crystal-folds.jpg`). Now a blob grows round the sample and bubbles. The ball should wobble like jelly, carry a tiny upside-down picture of the room, swallow the sample with a soft gulp and send ripples round itself when the mouse touches it. Colours should bloom out inside it like smoke. This is what every child wants to see in a space station. This is an effect of medium size. There is no real risk.

**21. The lamp makes stars on the walls.** This is the lamp test (`130-sample-test-lamp.jpg`). Now the sample glints with a small star and a twinkle. The room should dim, the lamp should follow the mouse, and a sample that sparkles should throw moving points of light over the walls and over Noor's face, while a dull one should simply drink the light. This is an effect of small size. The shine must be white so that it is not mistaken for something to press.

**22. The drawer accepts the find.** This is the sorting (`117-sample-sort.jpg`). Now the Sorter's drawers open and the cells of the card fill. The jar should float in, the drawer should slide shut with a felted thump, the lamp in the drawer should come on, and the jar should glow in its own colour through the front. By the end the wall would be a row of jewels that the child has understood. This is a small effect. The glow should be soft and steady so that a drawer does not look like a button.

### Crew Combo

**23. The orbit is a living clock.** This is the running of the plan (`151-crew-robots-middle.jpg`, `161-crew-second-middle.jpg`). Now `runIt()` draws bars as jobs are done round a small station. A band of daylight and darkness should sweep across the station as it goes round, each helper should move to the job and work, and each finished job should send a ring of light through that room with its own note. When two helpers meet, they should clap hands. The child would watch the plan and not the bars. This is an animation of medium size. The bars must stay as the evidence.

**24. A blocked job is a small comedy.** This is the stop when a job cannot be done (`153-crew-robots-result.jpg`). Now there is a sound and a bubble. The robot should try the soft plant with its claw and drop it, look at the claw, and turn slowly to the camera. The astronaut in the dark should bump into a wall and wave for a light. The children would try foolish plans to see these. This is an animation of medium size. The helper should be unsuited and never stupid.

**25. The card finds its lane.** This is the placing of the job cards (`145-crew-plan.jpg`). Now a card is pinned and a crew member nods. The card should drift as if it were weightless, tilt with the mouse, be drawn into the lane and stick with a small bounce, while the helper in that lane looks up and gets ready. This is an animation of small size. It suits the shared carried thing.

### Station Expansion Day

**26. The marks meet as the module comes round.** This is the gripping of the Garden's pin (`180-day-grip.jpg`, `181-day-grip-missed.jpg`). Now the pin turns every eight seconds and the child clicks when the marks meet. The Garden should be huge in the window and turn slowly, its shadow should pass over the room at every turn, and a low note should rise and fall with it, so that the child can hear when to click. The grip should land with a deep clang that runs along the station. This is a sound and an effect of small size. The turn must stay slow.

**27. The Garden is carried home by hand.** This is the carrying on the arm (`183-day-carry-middle.jpg`). Now the Garden moves along a curve by itself. The child should guide it with the mouse, with the same lag and weight that the claw has in Cargo Catch but ten times heavier. The child already knows this skill, and here it means something. This is an interaction of medium size. A guiding pull should stop it from touching anything.

**28. The spill is a shoal of fish.** This is the gathering of the floating things (`176-day-gather.jpg`). Now six things are clicked and Tomas nods. They should drift away from a fast mouse and settle for a slow one, turn over in the light, and pop into the bag with six different notes. This is an interaction of small size. They must never leave the reach of the mouse.

**29. The lights come on, and then the Garden.** This is the joining of the Garden (`191-day-lit.jpg`). Now the hose fills for eight seconds, `lit()` cuts to the crew inside the lit Garden and the tune plays. The camera should stay outside in the dark while the hose fills with teal light. The Garden should then wake from its far end, lamp by lamp, with green pressing against the glass and the first warm light falling on the black hull. The camera should slide in through the window without a cut to the faces of the crew. The music should begin only there. The whole hour has led to this. This is a camera move and an effect of medium size. The slide through the window needs test pictures first.

**30. The five sunrises are counted by light.** This is the sleep through five sunrises (`189-day-sleep.jpg`, `190-day-five-sunrises.jpg`). Now the time passes and the words tell of it. Five warm bands should sweep over the sleeping faces, each a little quicker, each with a soft bell, and one crew member should open an eye at the fourth. This is a small effect. It is gentle and short.

### Station Studio and the closing

**31. A new room flies in and locks on.** This is the building of the station (`194-studio-invite.jpg`, `196-studio-held-room.jpg`). Now a room appears in its place with a latch sound. It should glide in from the dark with small jets, turn to line up, bump, latch round its ring, and light from within. Then somebody should float through the new door and look about. Each room added would be a little celebration. This is an animation of medium size. It should take about a second and a half, and a click elsewhere should finish it at once.

**32. The station answers when it is touched.** This is hovering and clicking everywhere (`200-studio-three.jpg`). Now `station/alive.js` lifts a thing by five centimetres with a tick. Because nothing has weight here, a touched thing should drift off, turn over and come slowly home. A pen should spin, a cloth should ripple, a drop of water should split in two and join again, and an astronaut who is touched should float backwards and wave the arms. This is the one place in all the games where toys can behave like this. This is an animation of medium size. Nothing that is pressable should drift.

**33. The orbit is a time to play with.** This is the turning view in the studio (`203-studio-orbit-1.jpg` to `206-studio-orbit-4.jpg`). Now day and night pass. The child should be able to drag Earth round with the mouse, to bring the sunrise or the green lights of the north, and to see lightning flicker over the dark sea and cities glitter. The music should thin at night. This is an interaction of medium size. The leaving button must stay plain.

**34. The badge floats in.** This is the reveal (`224-closing-reveal.jpg`, `225-closing-reveal-stamp.jpg`). Now the postcard and the badge are both on the sheet when it opens. The badge should drift out of the dark, turning slowly with the sun on its edge, tap the glass, and be pressed on to the card by a gloved hand. This is an effect of small size, if it is built once in `explorer/reveal.js`. There is no real risk.

## The ten that would change the game most

1. The child turns the bolt (11).
2. The lights come on, and then the Garden, in one unbroken move (29).
3. A perfect catch is a different event (5).
4. The array wakes up and the station lights along its length (14).
5. Swift is seen in the window, and not only drawn (15).
6. The sample leans towards the tool in the child's hand (19).
7. The Garden is carried home by hand (27).
8. The first step outside is a held breath (10).
9. The latching is worth the wait (18).
10. The station answers when it is touched, as weightless things do (32).

## Things that would suit a shared piece

- A **thing held by the mouse with lag and weight** already exists as the claw's `follow`. It should be taken out and used for the Garden, the cards, the tools and other games.
- A **moment of slowed time with a ring of light** would serve the clean catch here and the great moments of other games.
- A **turning by hand with clicks** would serve the hatch, the bolt, Rocket Base's wrench and Rescue Crew's telescope.
- A **wave of lights with a chord** would serve the array, the Garden and Rescue Crew's valley.
- A **jet or puff of particles** would serve Swift, Bobbin, the arriving rooms and Rocket Base.
- **Silence as a tool**, which is the existing `hush()`, should be in the kit, so that every game can stop its sound before a great moment.
- The **arrival of the badge** in `explorer/reveal.js` needs to be made only once.
