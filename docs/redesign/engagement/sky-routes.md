# Sky Routes: where it can be more engaging

These are proposals only. Nothing in the game has been changed.

Every code file named below is in `docs/redesign/concepts/sky-routes/`. Pictures that begin with `part-` or `playground-` are in `game/pictures/small-faults-site/`, and pictures that begin with `levels/` are in the folder of that level, under the same main folder. Movement and sound were judged from the code and from still pictures, because this machine has no graphics card and no loudspeaker. Where a proposal needs a new sentence, the writer must supply it.

## What the game feels like now

Sky Routes is already the richest of the early games in effects, with dust, sparks, glass walls, rings of light and people who wave. Its strongest moment is the first flight in the Pilot Licence, where the child steers a drone through a real town with the mouse. Its flattest moment is Thirty in the Sky, which ought to be the summit, but which the child mostly watches between cards of rules. The effects are generous but many of them are the same ring, burst or chime, so the big moments do not stand higher than the small ones. The child steers once, in the second part, and then spends most of the hour setting things and pressing "Send".

## Proposals, level by level

### The opening

**1. The fleet wakes in the chosen colour.** This is the choice of colour on the depot roof (`levels/0-opening/pictures/play/08-chose-teal.jpg`, `levels/0-opening/pictures/play/09-chose-orange.jpg`). Now `choose` in `levels/0-opening/level.js` colours a drone with a swell, a burst and a spin. The colour should run along the whole row of drones like a line of falling dominoes, each lifting a hand's breadth, bobbing and turning its lamp towards the child, and their hums should build into one chord. The child would feel that they had been given a fleet and not a drone. This is an animation of medium size. There is no real risk.

**2. The race is a race.** This is the drone against the van (`levels/0-opening/pictures/play/10-race-following-the-drone.jpg`, `levels/0-opening/pictures/play/13-race-following-the-van-with-the-drone-tag-at-the-edge.jpg`). Now the child sends the two one after the other and compares minutes. They should also leave together once, side by side in a split picture: the drone banking over the roofs with the wind in the sound, and the van braking at a red light, squeezing past a bus and hooting. The finish should come with both in one view. A child will shout for one of them. This is a camera move of medium size. The two minutes already shown must remain the evidence.

### Landing Pads

**3. The pads snap down on the model.** This is the main action (`levels/2-landing-pads/pictures/play/04-second-pad-held.jpg`, `levels/2-landing-pads/pictures/play/05-three-placed.jpg`). Now `setDown` in `levels/2-landing-pads/level.js` glides the pad to its place with a thud, a note and dust. While it is carried, the pad should swing under the pointer by its own weight and throw a soft circle of light on the roofs beneath it, and near a place that fits it should be pulled in and clamp with a click of four feet, and the paths to the people should run out of it like water finding its way. This is an interaction of medium size, using the shared carrying piece. The pull should begin only when the pointer is close, so that the child still chooses.

**4. The walkers leave with their own footsteps.** This is the showing of the walks (`levels/2-landing-pads/pictures/play/03-first-pad-lean-walk-draws.jpg`). Now `walk` draws a line and small figures. The dots should be tiny people from the town: the grandmother slowly with her stick, the boy skipping, and the baker with flour on his shoes, each with a different patter, and a long walk should make them stop and puff on a bench. The child would feel for whom they are choosing. This is an animation of medium size. There is no real risk.

**5. The model town becomes the real town.** This is the building of the pads (`levels/2-landing-pads/pictures/play/21-built-over-the-roofs-held.jpg`, `levels/2-landing-pads/pictures/play/22-built-dive-down-held.jpg`). Now `built` cuts to the street and the pad rises over a roof. The camera should fall from the table straight into the model, the painted trees should begin to move, the sounds of the street should fade up, and the pad the child put down should be found standing there with its lights just coming on. It is a wonderful idea that is now broken by a change of scene. This is a camera move of large size, because the two scenes must be matched. A quick cloud across the picture at the change would be enough.

**6. Market day fills the square.** This is the second round (`part-2/04-landing-pads-end.jpg`, function `marketDay`). Now the time for collecting changes and there is a sentence. Stalls should pop open one by one on the model, bunting should shake itself out, tiny people should pour in with a rising murmur, and the depot's doors should bulge with parcels. The child would see why the plan may need to change. This is an animation of medium size. There is no real risk.

### Pilot Licence

**7. The drone flies with weight.** This is the best action in the game (`levels/1-pilot-licence/pictures/play/03-fly1-3s.jpg`, `levels/1-pilot-licence/pictures/play/04-fly1-8s.jpg`). Now `flyStep` in `levels/1-pilot-licence/level.js` sets the speed at once to seven, or to two and a half while the button is held, although the camera and the hum already change smoothly. The drone should take half a second to gather speed, dip its nose, lean into a turn before it turns, slide a little outwards, and rear up as it brakes, with the parcel swinging beneath on its strap. This is a small change to a few lines and it would make every second of flying better. The drift must be gentle, because the route has to be easy to follow.

**8. The town answers the wind of the rotors.** This is low flight (`levels/1-pilot-licence/pictures/play/07-landing.jpg`, function `lowOver`). Now people wave and the herons rise. Below a certain height the grass should flatten in a moving circle, washing should flap, the lake should crinkle and throw drops, leaves should jump from the trees and a hat should fly off and be caught. The drone's round shadow should run over the roofs and grow as it comes down. The child would fly low just for this. This is an effect of medium size, using the shared burst piece. The brief already asks the child to fly kindly near people, so the wind over people should make them step back and frown a little.

**9. A path of notes through the sky.** This is the route (`levels/1-pilot-licence/pictures/play/02-route.jpg`). Now a line shows the way. Along it there should be soft rings of mist, each of which parts with a swirl and a note as the drone passes, so that a smooth flight plays a tune and a wandering flight leaves gaps. The child would want to fly it once more to hear it whole. This is an effect of medium size. There should be no count and no sign of failure, and the rings must be pale and without yellow.

**10. The close call takes the breath away.** This is the near miss (function `closeCall`). Now there is a ring, a burst and an alarm. Time should slow for half a second, the other drone should pass so near that its lamp sweeps the camera, the sound should drop to a single whoosh from one side to the other, and then the town should rush back in. The child would tell a friend about it. This is a camera move and a sound of medium size. The slow moment should happen only for the first close call in each flight.

**11. A gentle landing is felt.** This is the coming down (`levels/1-pilot-licence/pictures/play/07-landing.jpg`). Now the child holds "Come down" while a small sign shows the speed, and `touch` plays a thud and a ring of dust. The lights on the pad's rim should close in towards the middle as the drone sinks, turn green while it is slow enough, hum in tune with it, and at a feather-soft touch the pad should breathe out one ring of light and the grandmother should clap. After a heavy landing the feet should bounce and the parcel should hop and be caught. This is an effect of medium size. Green must be matched by a shape, such as a closed ring, so that colour is not alone.

**12. The report replays the flight.** This is the report after each flight (`levels/1-pilot-licence/pictures/play/08-report1.jpg`, `levels/1-pilot-licence/pictures/play/12-report2.jpg`). Now a card shows a drawn line and some facts. The child's own flight should run again in the scene as a comet of light over the town in four seconds, slowing and glowing at each place where something was noticed. The first and the second flights should fly together, so that the child sees how the second is smoother. This is an effect of medium size. The facts on the card should stay.

**13. The tangle is played with, not watched.** This is the sight of thirty pilots without rules (`levels/1-pilot-licence/pictures/play/13-thirty-4s.jpg`, `levels/1-pilot-licence/pictures/play/14-thirty-10s.jpg`). Now `thirty` draws thirty trails for ten seconds and the child can click a drone to see its name. The child should be able to hold one of the drones and try to lead it home through the crowd with the mouse, with the others buzzing past, brushing trails and hooting, until Florence brings them all to a stop. The need for rules would be learnt in the body. This is an interaction of medium size. It must not be possible to fail, because the point is that nobody could do it.

### Sky Rules

**14. Walls of glass rise under the paint.** This is the painting of a no-fly square (`levels/3-sky-rules/pictures/play/03-school-painted.jpg`). Now `riseGlass` in `levels/3-sky-rules/level.js` lifts a pane of glass with an edge of light. When squares are painted in one long drag, the glass should rise in a wave behind the pointer, neighbouring panes should melt into one bigger piece with a ring like a wet glass, and the sounds of the place inside, such as children playing, should become quiet and clear. The child would feel that they had made a shelter. This is an effect and a sound of medium size. The wave must not slow the painting.

**15. The drones are seen to turn away.** This is the test (`levels/3-sky-rules/pictures/play/04-first-test-wave-1.jpg`, `levels/3-sky-rules/pictures/play/10-second-test-wave-1.jpg`). Now `turnedAway` makes the glass brighten once when a drone comes near. The drone should look up, bank hard with a flash of its belly lamp, and slide along the glass, while a ripple runs over the pane from the nearest point with a clear note. The child would see their own rule touch a machine. This is an effect of medium size. Only the three nearest drones should do it fully at one time.

**16. The gap is stretched by hand.** This is the choice of the gap and the heights (`levels/3-sky-rules/pictures/play/09-second-rules.jpg`, `part-4/02-sky-rules-start.jpg`). Now a slider with three stops and buttons stand in the band. The child should take two drones that hover in front of the camera and pull them apart, with a band of light between them that stretches, hums higher and clicks at three lengths, while the whole fleet behind them spreads in the same way. The flat cards are the weakest picture in the game, and this would put the rule back into the sky. This is an interaction of medium size, using the shared pulling piece. The three stops must stay, and so must the words.

**17. A tangle is undone by the rule.** This is the pushing apart of two craft (function `untangle` and `pushOut`). Now they are separated and a pin says why. The two should spin round each other in a comic tangle of trails with squeaks, hang for a moment, and in the next test unwind like a ribbon because the gap has grown. The child would look for the same pair on purpose. This is an animation of medium size. There is no real risk.

**18. The calm sky is a pattern to look at.** This is the kept result (`levels/3-sky-rules/pictures/play/20-end-later.jpg`, functions `hangRibbons` and `lightWave`). Now ribbons are hung and a wave of light passes. The flights should then move in time with the music in their layers, like fish, and the camera should rise through the layers one at a time, so that order is seen to be beautiful. This is a camera move and an animation of medium size. It should last no more than six seconds and be possible to skip.

### Make Way

**19. The path opens like a zip in the sky.** This is the dragging of the path (`levels/4-make-way/pictures/play/11-wide-path-stretched.jpg`). Now the edges follow the pointer and `unrollPath` lays a carpet of light. As the child pulls the edge, the drones that lie inside should slide out in front of it like a shoal, tilting and settling into rows, with a rush of air that follows the speed of the pull. Letting go should send one bright line down the whole path to the hospital. This is an effect of medium size, using the shared pulling piece. The four widths must stay clear.

**20. The child rides with the medicine.** This is the emergency flight (`levels/4-make-way/pictures/play/12-wide-path-result-three-runs.jpg`). Now it is seen from above, with a small inset. For the run on the path the child has chosen, the camera should drop behind the emergency drone at great speed, with its blue light sweeping the faces of the other drones, the path unrolling under it, and a heartbeat drum that stops as it touches the hospital roof. This is the reason for the whole level, and it should be the most exciting ride in the game. This is a camera move of medium size. The view from above should be used for the other tries, because it is the evidence.

**21. A crossing drone gets out of the way with a yelp.** This is the clicking of a craft to send it down (`levels/4-make-way/pictures/play/05-no-path-crosser-4-sent-down.jpg`). Now `clickCraft` sends it down and there may be a close call. The drone should blink with surprise, drop like a stone, catch itself above the ground with a puff, and peep up as the emergency drone roars over it. This is a small animation. There is no real risk.

**22. The rush of air reaches the watchers.** This is the passing of the drone (`part-5/02-make-way-start.jpg`). Now people on the roof watch. Their hair, scarves and papers should be blown flat in the second after it has passed, and a moment of quiet should follow before the good news arrives. This is a small animation and sound. There is no real risk.

### Thirty in the Sky

**23. The rules are made in the sky and not on a board.** This is the choosing of rules for the day (`levels/5-thirty-in-the-sky/pictures/play/06-board.jpg`, `levels/5-thirty-in-the-sky/pictures/play/12-board-wind-and-pad.jpg`). Now `openBoard` and `renderSpot` in `levels/5-thirty-in-the-sky/level.js` offer word buttons, and the sky waits behind. The child should do each thing where it happens: hold a hand over the depot and let the drones go in small groups, drag the closed pad to its new roof, press down on the high layer when the wind comes, and see the fleet obey at once. The last challenge would then use everything the hand has learnt. This is an interaction of large size and is the change this game most needs. The board should stay for a child who prefers it, because its words give the reasons.

**24. The three parts of the day each have a face.** This is the running of the day (`levels/5-thirty-in-the-sky/pictures/play/02-morning-at-3-seconds.jpg`, `levels/5-thirty-in-the-sky/pictures/play/09-afternoon-at-2-seconds.jpg`, `levels/5-thirty-in-the-sky/pictures/play/16-evening-at-6-seconds.jpg`). Now each part has its light, sparks and streaks of wind. The morning should pour out of the depot like bees with a rising buzz, the afternoon wind should arrive as a wall of leaves that bends the towers' flags, and in the evening the failed sensor's part of the sky should lose its little lights and go quiet. The child would meet three different problems and not three runs of one. This is an effect and a sound of medium size. The failing machine is the sensor and never Florence.

**25. The second morning flies beside the first.** This is the calm second run (`levels/5-thirty-in-the-sky/pictures/play/08-calm-morning.jpg`). Now the first try is kept as a picture. The first morning should hang in the air as thin, dull trails while the new flights pass through it in clean curves, and each old knot should dissolve with a sigh as it is no longer needed. The improvement would be seen without a word. This is an effect of medium size. The old trails should be faint, so that the new flights can be counted.

**26. The whole day ends in a show made of the child's rules.** This is the end (`levels/5-thirty-in-the-sky/pictures/play/20-end.jpg`). Now `endLook` shows trails over the town at night, and one chime plays. After a breath of quiet and dark, all thirty should rise from the pads the child chose, in the groups and layers the child set, form the shape of the child's own route map in lights, turn slowly over the family and break into a slow fall of sparks in the fleet's colour, with the music at its fullest. It is the moment the whole game has been climbing to, and the child would tell a friend about it. This is an effect of large size. Nobody should be ranked by it: every child's show should be full, and only its shape should differ.

### The rule book and the farewell

**27. The rings open like lanterns.** This is the opening of the five places at night (`levels/6-closing/pictures/play/01-night.jpg`, `levels/6-closing/pictures/play/02-pad-ring-sign.jpg`). Now a ring is clicked, the place glows and a sign appears. The camera should float down to it, a paper lantern should be lit from inside with the picture of what the child did there, and it should then rise and stay in the sky, so that five lanterns hang over the town at the end. This is an effect of medium size. There is no real risk.

**28. The cards choose their side with a stamp.** This is the deciding of who decides (`levels/6-closing/pictures/play/06-card-4-in-people.jpg`, `levels/6-closing/pictures/play/07-card-4-slid-across.jpg`). Now `flyTo` lands a card with a thud and a wrong one springs back. The carried card should tilt and swing, the page beneath should lift slightly to meet it, and as it lands ink should soak up into the letters and the page should turn itself with a gust when it is full. This is a small animation, using the shared carrying piece. There is no real risk.

**29. The last flight is the child's.** This is the farewell with the seeds (`levels/6-closing/pictures/play/10-drone-at-2-seconds.jpg`, `part-7/13-farewell-end.jpg`). Now a click sends the drone off, and it flies away by itself for six seconds. The child should steer it once more with the mouse, out over the hills in the last light, and a hold of the button should let the seeds fall in a glittering trail that turns to green where it touches. The flying was the best thing in the game, and it should return at the end. This is an interaction of medium size that uses `drone-playground/flight.js`. It should end by itself after about fifteen seconds and must not be possible to do badly.

**30. The licence and postcard are delivered.** This is the reward (`part-7/10-reveal.jpg`, `part-7/11-reveal-turned.jpg`). Now a sheet appears, and only the stamp lands with a movement. A small drone should come from far away with a growing hum, hover, drop the card on its strap, and wait to be waved to while the badge spins on to the child's jacket. This is an animation of medium size, using the shared reveal piece. There is no real risk.

### The drone playground

**31. The rings become a course that sings.** These are the hoops in the sky (`playground-1366/17-toward-a-ring-in-the-sky.jpg`). Now each hoop lights, spins, bursts and plays the same chime. Each next hoop should play the next note of a tune, the last should set off all of them together, and the hoops should drift slowly to new places for the next flight. The child would fly another round to hear the end. This is a sound and a small animation. There should be no clock and no count.

**32. The gift comes down on a parachute.** This is the giving of a gift (`playground-1366/20-the-gift-is-given.jpg`). Now the drone must land and hand it over. The child should also be able to let it go from the air: the ribbon opens as a small parachute, it swings in the wind, its shadow slides over the pad, and the person runs a little to and fro and catches it. This is an interaction of medium size and would be done again and again. A gift must always be caught, so that there is no loss.

**33. Night flight writes in light.** This is flying at night (`playground-1366/22-night-flight.jpg`). Now the trail behind the drone fades after a short time. At night it should stay for half a minute, so that the child can draw a loop, a star or a letter over the town and then see it from the ground with everyone looking up. This is an effect of medium size. The trail must be kept on the device only and need not be saved at all.

**34. The drone has moods.** This is the dressing of the drone (`playground-1366/05-dress-ribbon.jpg`). Now a new part appears with a sound. The drone should look at its new ribbon, wag, spin to show it off, and hum in a slightly different voice for each kind of top. This is a small animation and sound. There is no real risk.

### The town map

**35. The map is entered from the air.** This is the arrival of a new mark (`part-2/05-arrival-landing-pads.jpg`, `part-4/05-arrival-sky-rules.jpg`, `part-6/05-arrival-thirty-in-the-sky.jpg`). Now a ring marks the place on a wide and busy map. The camera should fly in behind a drone in the child's colour, which lands on the new place as its glass, pads or path appear, and the drones over the whole town should then change to follow the new rule. The town would grow more orderly each time. This is a camera move of medium size, using the shared arrival piece. It must be possible to skip.

**36. The music climbs with the drone.** This holds for the whole game (`MUSIC` in `game/game.js`). Now one piece plays through each level and is lowered for alarms. While the child is flying, the music should open out with height and thin to the wind near the ground, and it should hold its breath before a landing. The change can be made by filtering the present pieces, and any new recording must come from the owner or an approved source. This is a sound of medium size. Spoken words must stay clear over it.

## The ten that would change the game most

1. The last challenge is played in the sky itself, by hand (proposal 23).
2. The day ends in a night show made of the child's own rules (proposal 26).
3. The drone flies with weight, lean and drift (proposal 7).
4. The child rides behind the emergency drone on the path they chose (proposal 20).
5. The town answers the wind of the rotors (proposal 8).
6. The gap is stretched by hand between two hovering drones (proposal 16).
7. The last flight, scattering seeds, belongs to the child (proposal 29).
8. The two flights are replayed together as comets over the town (proposal 12).
9. The rim of the pad closes in and hums during a gentle landing (proposal 11).
10. The tangle of thirty is tried by the child and found to be impossible (proposal 13).

## Things that would suit a shared piece

- **The effects that are already here.** Sparks, rings of dust, `goodWave` and `lightWave` have been written again in almost every level of this game. One shared copy would give the other games what this one has, and the levels here could then differ on purpose.
- **Flying with weight.** `drone-playground/flight.js` already holds a separate copy of the flight. The improved feel should be made once and used in the Pilot Licence, the playground and the farewell.
- **Carrying a thing with the mouse.** The pads, the cards and the gifts need the same swing, shadow, pull and landing.
- **Pulling against resistance.** The gap and the edges of the path need the same stretch, hum and stops.
- **An order of size for celebrations.** A small answer, a good result and the end of the game should have three clearly different sizes, so that the largest is kept for the end.
- **The reveal and the arrival on the map.** Both should be brought about by something from the scene, as in the other games.
