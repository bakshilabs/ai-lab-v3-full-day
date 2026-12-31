# Rocket Base: where it can be more engaging

These are proposals only. Nothing in the game has been changed.

Every picture named below is in `docs/redesign/concepts/rocket-base/game/pictures/small-faults-site/a/`. Every code file is in `docs/redesign/concepts/rocket-base/`. Movement and sound were judged from the code and from still pictures, because this machine has no graphics card and no loudspeaker.

## What the game feels like now

Rocket Base has the best subject of all the games, and it is generous with small living details: the cat, the gulls, the crew's faces and a rocket that really wears the child's paint. Its strongest moment is the comic flop of the foam rocket in the opening, because the child causes something physical and silly to happen. Its flattest moment is the last flight in Navigation Malfunction, where Zara takes the controls and the child only watches a small rocket slide through rings. The great forces of the story, which are the engine, the shaking table and the lift-off, are mostly seen at a distance and started with one click, so the child reads about power more than the child feels it. The lift-off itself is well staged in three views, but the child has nothing to do once the answer is "Go".

## Proposals, level by level

### The opening

**1. The plunger is pushed down and held.** This is the launch of the foam rocket (`L0/11-teal-rolling.jpg`, `L0/16-calm-flight-1.jpg`). Now `pressDown()` in `levels/0-opening/level.js` squashes the plunger for a fifth of a second after one click. The child should hold the mouse button down while the plunger sinks, the hose swells, a spring creaks upwards in pitch and the foam rocket trembles on its stand. When the plunger reaches the bottom, the rocket leaves with the "pomp" that is already in the sound file, and a ring of dust spreads over the grass. Holding power back and letting it go is the pleasure of every toy launcher. This is an interaction of medium size. A single click must still launch it for a child who does not hold, and holding longer must not send it higher, because the test must stay fair.

**2. The camera chases the little rocket.** These are the four foam flights (`L0/24-gust-flight-3.jpg`, `L0/30-load-flight-2.jpg`). Now the model is small in a wide, fixed view, and a dotted trail shows where it went. The camera should tilt up with the rocket, close in as it reaches the top, slow the picture to half speed for the moment it tips over, and drop back down with it. The best joke in the game would then be seen large. This is a camera move of medium size. It must not hide the stand and the thing that caused the flop, so the camera should begin and end on the wide view.

**3. Each flop lands in its own way.** These are the landings after the gust, the load and the shaking (`L0/21-gust-set.jpg`, `L0/31-load-landed.jpg`). Now the model slides or flops at a place set in `LAND` with "slide" or "flumpf". The gust flop should tumble across the grass and roll to the cat, who bats it once. The heavy one should bury its nose and stand upright, quivering. The shaken one should shed its fins one at a time and spin round on the ground like a top. The children would want to see all three, and each cause would be remembered by its own ending. This is an animation of medium size. The endings must stay the same at every try, because the level teaches cause and effect.

**4. The paint roller leaves wet paint.** This is the painting of the rocket (`L0/11-teal-rolling.jpg`). Now a click sends the roller up for two seconds while the colour follows it. The child should drag the roller up and down the hull. The paint should go on with a wet shine that dries behind the roller, a soft roll of sound should follow the speed of the mouse, and a few drops should fall on Gus's boots. This makes the rocket the child's own work. This is an interaction of medium size. After a few strokes the rest should fill by itself so that nobody has to be tidy.

**5. The ride in rushes past something.** This is the arrival (`L0/05-ride-3s.jpg`). Now the truck rolls along with a whirr and a hum. Reeds and fence posts should flick past close to the camera, a puddle should splash, gulls should lift off the road, and Kestrel should come out from behind the last dune with a low chord as the sun catches her nose. The arrival would have a moment of awe. This is a camera move and an effect of medium size. The skip button must stay plain to see.

### Engine Fire

**6. Full power is felt in the room.** This is the first burn (`L1/12-burn-a.jpg`). Now the lever clunks, the flame shows through the window and the gauges quiver. As the lever moves up, the room should begin to tremble, the mugs should walk along the shelf, dust should fall from the lamp, the picture should shake by a hair, and the rumble should rise with the lever and not start at one level. This turns a control into a beast. This is a camera move and a sound of medium size, using `VIEW.shake`, which already exists. The shake must stop at once for reading, and the gauges must stay readable.

**7. The flame lights every face.** This is the same burn and the clean burn (`L1/12-burn-a.jpg`, `L1/31-clean-burn.jpg`). Now the flame is bright but the room keeps its own light. An orange light should pour through the window and flicker on Gus, on the panel and on the ceiling, and the air behind the engine should ripple with heat. At the clean burn the flame should tighten into a steady blue-white cone with bright diamonds in it, so that the child sees the repair in the flame itself. This is an effect of medium size. Orange light must not make things look yellow and pressable, so it should fall on walls and people and not on the panel's plates.

**8. The lever has weight and notches.** This is the lever with Full, Low and Stop (`L1/11-ready.jpg`). Now dragging it gives one clunk at each place. The handle should lag a little behind the mouse, resist near each notch and drop into it with a deeper clunk and a small jolt of the panel. A child will pull it up and down for the joy of it. This is a small animation. A click on a place must still work.

**9. The moment of danger has a shape.** This is the warning at the strange gauge (`L1/13-warning-a.jpg`). Now a chime sounds and the words come. The engine's note should catch and stumble twice, the one strange needle should jump, the lamps should dip, and only then should the warning sound. The child would notice the change before being told, which is the lesson. This is an animation and a sound of small size. It should last about a second and should not frighten, so nothing explodes and Gus stays calm.

**10. The heat picture is wiped on like a torch.** This is the look at the heat picture (`L1/27-look-b-heatpic.jpg`). Now it opens as a card. The child should sweep a round heat glass over the real engine, and the metal under it should turn to glowing colours with a soft hum that rises over the hot place. Finding the hot place with one's own hand is much better than being shown it. This is an interaction of medium size. The hot place should be large enough to be found in a few seconds.

**11. The child turns the wrench with Gus.** This is the repair of the pipe or the sensor (`L1/19-swap-a.jpg`, `L1/29-fix-b-gus-at-the-stand.jpg`). Now Gus does it with a ratchet sound. The child should drag the wrench round in short strokes, with a click at each tooth, and the last stroke should go stiff and end in a thunk and a puff of steam that stops. This is an interaction of medium size. Two or three strokes are enough.

### Shake Test

**12. The rings go away while it shakes.** This is the test itself (`L2/15-shake-1-shaking.jpg`, `L2/32-result-1-shaking.jpg`). Now the many yellow rings for looking stay near the rocket in a narrow view. During the shaking they should fade, the camera should move in from the side, and the rocket should fill the height of the picture. The child would finally see the shaking. This is a small camera change. The rings return as soon as the table stops.

**13. The shaking grows until the room rattles.** This is `runShake()` and `longLaunch()` in `levels/2-shake-test/level.js` (`L2/15-shake-1-shaking.jpg`). Now the table moves, drums sound, and dust and bolts drop for five seconds. The strength should build in three steps with a rising drum, the camera should shake with it at the strongest setting, loose panels should flap faster and faster, and bolts should ping off, bounce across the floor and roll to a stop beside the cat. After the last beat there should be one second of silence in which a single washer spins and settles. That silence is what makes the noise fun. This is an effect and a sound of medium size. The strongest shake should be gentle at the edges of the picture so that nobody feels ill.

**14. Each part shows its own dance.** This is the same test at different settings (`L2/19-closeup-pipe.jpg`). Now each part that comes loose gives a thunk. The dish should wobble like a jelly, the pipe should hum and blur, and the hatch should chatter like teeth, each only at the setting that upsets it. A child would turn the dials just to find what makes each one dance, which is exactly what an engineer does. This is an animation of medium size. The part that dances must be the part that the model says is loose.

**15. The brace snaps home.** This is putting a brace on (`L2/23-brace-held-antennaDish.jpg`, `L2/31-four-braces.jpg`). Now `putBrace()` shows the brace and plays "clack". The brace should hang and swing from the mouse, jump the last centimetre like a magnet, flash along its edges, and throw three sparks as two bolts spin themselves in. The part should be given a flick at once and stand firm. This is a small effect. The sparks must be white or orange and must end within half a second.

**16. The last shake is a performance.** This is the long launch shake (`L2/38-result-2.jpg`). Now it runs for eight seconds and Priya's lift visits any loose part. As it runs, a wave of light should climb the rocket from the engine to the nose, each braced part should answer with its own steady note as the wave passes it, and together the notes should make a chord if everything holds. The child's work would be heard as well as seen. This is a sound and an effect of medium size. A part that is still loose should only be missing from the chord, and never play an ugly noise.

### Navigation Malfunction

**17. The child flies Kestrel home.** This is the moment when the instruments cannot tell and Zara takes over (`L3/46-zara-flying.jpg`). Now `flight()` with `zaraFlies` moves the rocket back to the middle by itself for six seconds. The child should hold the mouse and steer. The rocket should lean into each turn, answer a little late as heavy things do, and puff small jets from its sides, with the rings coming towards the window and Zara's voice beside the child. This is the bravest moment of the game, and at present it is the only one that nobody plays. This is a large interaction. A gentle pull towards the middle should mean that every child comes home, and a wide miss should only make the ring ring a lower note.

**18. Each ring is a gate of light.** These are all the flights through the twelve rings (`L3/07-ordinary-flying.jpg`, `L3/35-route-fixed.jpg`). Now a chime sounds and the ring vanishes at the window. As the rocket passes through, the ring should flare, break into streaks that rush past the glass, and leave a soft whoosh. The notes should climb through a scale, so that twelve good rings make a finished tune and a wandering flight does not. This gives the passive flights speed and a goal. This is a small effect and sound. The streaks must be thin so that the compass stays readable.

**19. The storm has a body.** This is the bank of storm (`L3/25-route-flying.jpg`). Now the picture darkens and lightning flickers. The first dust should tick on the glass, the cabin should buck twice, loose things should float up and drop, the crew should grip their seats, and the lightning should light the inside of the cloud from behind. This is an effect of medium size. It should be exciting and not dangerous, and `PAUSE` must stop it.

**20. The panel freezes with a jolt.** This is `freeze()` (`L3/13-gyro-freeze.jpg`). Now there is a clunk and Zara winces. The stars outside should stretch and stop, the hum should drop away to one heartbeat of silence, the lamps should blink and the pencil should stay hanging in the air. The child would understand that time has stopped for thinking. This is a small animation. The pause must last for as long as the child wants, as now.

**21. The three dots drift apart before the eyes.** This is the comparing of the instruments (`L3/16-three-dots.jpg`). Now each click lights a dot on the screen. Each dot should fly from its own instrument to the screen on a thin beam and land with its own note. When two agree they should pull together and hum as one, and the odd one should tremble alone with a slightly different note. The child could hear who disagrees. This is an effect of small size. The difference must be seen as well as heard.

**22. The tape is really stuck down.** This is the taping over of a bad instrument (`L3/19-tape-held-gyro.jpg`). Now a roll follows the mouse and the tape goes on with a rip. The strip should stretch out behind the mouse, tear with a rip that follows the pull, and be pressed flat with a thumb, leaving a small wrinkle. The instrument underneath should go quiet and its light should show dimly through. This is an interaction of small size. One click must still tape it.

### Abort Drill

**23. A spark runs through the child's wiring.** This is each drill (`L4/07-first-drill-running.jpg`). Now a spark runs along the wire. It should race with a crackle that rises in pitch, light each plug it passes, throw its light on the board and burst into the response at the far end, whether that is the hatch, the arm or the escape. A child who wired it will follow it with pride. This is a small effect. It should be quick, at about one second.

**24. The plug finds its hole.** This is the wiring of the board (`L4/11-plug-picked-up.jpg`). Now the plug is lifted with "pock", its wire follows, and it goes in with "plug". The wire should swing with its own weight, the plug should tremble near a hole that will take it, jump in, spark once and make the lamp beside it warm up. Pulling one out should bend the wire and let go with a pop. This is a small animation. It must not hint at which hole is right, so every hole that can take a plug should pull equally.

**25. The escape is ridden and not watched.** This is the full escape (`L4/24-first-escape-leap.jpg`, `L4/25-first-escape-beach.jpg`). Now it plays for nine seconds and cuts to the beach. The camera should stay with the capsule through the leap, turn over with it, feel the jerk of the parachutes and swing under them down to the sea. The dummies should have their arms in the air. It is a fairground ride that the child has built. This is a camera move of medium size. Later runs should stay at three seconds, as now.

**26. A plan that fails is funny every time.** This is the drill with no safe plan (`L4/08-first-drill.jpg`). Now the dummies flop and Imani shakes her head. Each kind of failure should have its own small comedy: one dummy salutes and falls, one arrives late with a suitcase, and the hatch opens politely after everything is over. The children would try wrong wirings to see them all, and would learn each one. This is an animation of medium size. The dummies must stay plainly dummies, and Imani must stay kind.

**27. The live alarm tightens the room.** This is the live drill (`L4/36-live-1-alarm.jpg`). Now a bar drains beside a "Pause" button. The room's lamps should turn slowly red, the sound of the base should fall back, and one low pulse should beat at an even speed. When the child answers in time, the red should drain out from the lamp that was right, like a breath let go. This is an effect and a sound of small size. The pulse must not speed up, because the owner does not want punishing timers.

### T-Minus 60

**28. The child holds the launch key.** This is the last ten seconds (`L5/39-last-ten.jpg`, `L5/40-liftoff-room.jpg`). Now the count runs with beeps, steam comes from six, and flame comes from three. At five, one large key under a lifted cover should wait for the child to press and hold it, while the rumble climbs under the hand and the numbers fall. The rocket should leave because the child is holding it. This is the moment every child will tell a friend about. This is an interaction of medium size. If the child lets go or does nothing, Wen holds the key with them and the launch still happens, because nothing may be lost here.

**29. The light comes first and the sound after.** This is `liftOff()` (`L5/41-liftoff-lawn.jpg`). Now the plume, the shaking and the sound begin together. On the lawn the light should bloom white without a sound, every shadow should swing out long, and one second later the roar should arrive, flatten the grass towards the camera, flap the coats and shake the picture. This is how a real launch feels, and it gives goose bumps. This is an effect and a sound of medium size. The white should be soft and should last for less than a second.

**30. The climb is one long look up.** This is the third part of the same launch (`L5/42-liftoff-beach.jpg`). Now there is a cut from the lawn to a view looking up, and Kestrel leaves the top of the picture after four seconds. The camera should tilt up in one move without a cut and hold on the bright point and its long trail, which twists in the wind and turns pink in the sun, while the roar fades to birdsong. This is a camera move of medium size. The pictures of the third round were hard to get right, so a few test pictures should be judged first.

**31. The balloon is let go by hand.** This is the test of the wind (`L5/26-balloon-60-rising.jpg`). Now a click sends the balloon up for six seconds. The child should hold its string and let go. It should tug at the hand, rise, lean where the wind is strong, and draw its path in the sky as a line that bends at each height. The child would see the wind. This is an interaction of small size. The line must match the figures on the panel.

**32. The stations answer like a team.** This is the poll (`L5/06-poll.jpg`, `L5/10-all-go.jpg`). Now each of the five stations gives a note and a ding. Each person should turn in the chair with a thumb up, that corner of the room should light, and the five notes should build a chord that hangs in the air until the last one completes it. If one is missing, the chord stays open. This is a small animation and sound. There is no real risk.

**33. The music grows with the count.** This is the whole level. Now there is no music here at all, only a hum. A very quiet pulse should begin at the poll, add one layer at each decision, stop dead at "ten" to leave only the beeps, and open into the full tune when Kestrel is in space (`L5/43-in-space.jpg`). This is a sound of medium size. It needs new music, which must come from the owner or a source that the owner approves.

### The closing and the workshop

**34. The rocket leaves Earth and the badge arrives.** This is the farewell and the reveal (`Lending-farewell/03-rising.jpg`, `021-game-ending-reveal.jpg`). Now the postcard and the badge are both on the sheet at once. The badge should drop out of the trail that Kestrel leaves, spin twice, catch the light, and land on the postcard with a thud and a ring of gold dust. This is an effect of small size, if it is built once in `explorer/reveal.js` for every game. It must stay quiet beside the launch.

**35. The workshop's flights leave a drawing in the sky.** This is steering in Rocket Playground (`018-game-ending-workshop.jpg`, `019-game-ending-launch.jpg`). Now the child steers by holding a stick on the screen and a trail follows. The trail should stay in the sky in the rocket's own colour until the child clears it, should puff into loops when the rocket turns tightly, and should glow as evening comes. The children would write their initials and draw hearts. This is an effect of small size. Old trails should fade after three flights so that the sky stays clear.

**36. Each part of the rocket has a sound and a temper.** This is the building in the same workshop (`018-game-ending-workshop.jpg`). Now parts change with a small sound. A big engine should land with a thump that makes the stand dip, small fins should twang, a long body should wobble as it settles, and each engine should cough its own note when the mouse passes over it. This is a small animation. A part that is only looked at must not lift like a button if it cannot be pressed.

## The ten that would change the game most

1. The child flies Kestrel home by hand (17).
2. The child holds the launch key (28).
3. The light of the launch comes first and the sound after (29).
4. The plunger is pushed down and held (1).
5. The shaking grows until the room rattles, and then there is silence (13).
6. Full power is felt in the room (6).
7. Each ring is a gate of light and a note of a tune (18).
8. The camera chases the little rocket and slows for the flop (2).
9. The escape is ridden and not watched (25).
10. The rings go away while the table shakes, so that the rocket can be seen (12).

## Things that would suit a shared piece

- A **press-and-hold control** with rising sound, trembling and release would serve the plunger, the launch key and Rescue Crew's drone.
- A **camera shake with a gentle edge** exists here as `VIEW.shake`. It should be moved into the kit with a strength, a length and a fade.
- A **small particle piece** for sparks, dust, steam and side jets would serve almost every proposal above.
- A **carried thing with weight**, which swings, lags and lands with a squash, would serve the braces, the plugs and the tape.
- **Notes that build a chord or a scale** would serve the rings, the poll and the long shake.
- The **arrival of the badge** in `explorer/reveal.js` needs to be made only once for every game.
