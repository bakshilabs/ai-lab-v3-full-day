# Rescue Crew: where it can be more engaging

These are proposals only. Nothing in the game has been changed.

Every picture named below is in `docs/redesign/concepts/rescue-crew/game/pictures/small-faults-site/a/`. Every code file is in `docs/redesign/concepts/rescue-crew/`. Movement and sound were judged from the code and from still pictures, because this machine has no graphics card and no loudspeaker.

## What the game feels like now

Rescue Crew is a warm and serious story in a snowed-in valley, with a team the child cares about and the best human stakes of the four games in this report. Its strongest moment is the evening in the tower, when the lamps run along the road and twelve windows light one by one because of what the child decided. Its flattest moment is the ten seconds in Triage Desk after "Send the crew", when the clock runs over a view that is almost empty. The snow, which is the great opponent, hardly ever does anything: it does not spray from the plough, blow under the drone or slide from a tree. The reunion of the family is lovely in the code, but it is seen from above, where the faces are hard to read.

## Proposals, level by level

### The Big Snow

**1. The plough throws the snow.** This is the ride into the valley (`L0/05-ride-1.jpg`). Now the plough drives over the bridge while the child watches a clean road and the first flakes. A great white wave should curl off the blade, hiss along the wall and patter on the bridge rail, and the headlights should cut two cones through the falling snow. When the child holds the mouse button, the blade should drop with a clunk and the wave should double. The child would own the biggest machine in the valley from the first minute. This is an effect and an interaction of medium size. The ride must finish by itself for a child who does nothing.

**2. The night comes down like a curtain.** This is the time-lapse of the night (`L0/08-night.jpg`). Now the snow piles up and the clock runs. Windows should go out one after another, the wind should climb, drifts should creep up the doors, a power line should swing, and then everything should stop. The first grey light should show a silent, buried valley, with one dog barking far away. This is an effect of medium size. The silence at the end is the point, so there should be no words over it.

**3. The telescope is hard to focus, and then it is sharp.** This is the telescope (`L0/20-show-me.jpg`, `L0/23-photo-bridge.jpg`). Now it swings to a flag in one second and the round view is clear at once. The view should be soft at first, the brass ring should turn with small clicks as the child drags it, breath should mist the glass, and the picture should snap sharp with a bright click. Discovering that Tally was wrong would then feel like the child's own find. This is an interaction of medium size. It should come sharp easily, within about two seconds.

**4. The photograph is caught.** This is the taking of a photograph here and in Search Drone (`L0/26-photo-bakery.jpg`). Now there is a flash and a camera sound. The picture should freeze, shrink into a white-edged print, flutter down and land on the desk with a tap beside Tally's slip, where the two disagree in plain view. This is a small animation. The print must be large enough to read.

**5. Tally's printer has a character.** This is the printing of the three slips (`L0/15-tally-3.jpg`). Now the slips print with a sound. The machine should shudder, chatter faster, bulge a little and spit each slip with a proud "ting", and the slip should curl. Tally is wrong later, and a confident little machine makes that both funny and memorable. This is a small animation. It must not make Tally look foolish when it is right.

### Triage Desk

**6. The empty ten seconds are filled with the rescue.** This is `sendCrew()` in `levels/1-triage-desk/level.js` (`L1/19-test-1.jpg`). Now the camera moves to the window, the clock runs for ten seconds, and six small round pictures appear with a chirp each. The camera should fly down and follow the first truck out of the yard, through its own wave of snow, to the first door, and then sweep on to the next as each truck arrives. A thin line of light should be drawn along the route on the snow, and each place should light up when help comes. The child would see the order at work as one journey. This is a camera move of large size, because there are six places. The quicker repeat should keep its five seconds, and the places helped late must be shown as clearly as the ones helped first.

**7. The phones jump.** These are the ringing phones (`L1/02-calls-2.jpg`). Now a phone rings and is clicked. Each phone should hop on its cradle with every ring, its cord should bounce, and the desk's pencils should jump with it. The three phones should ring in different notes, and the noise should stop in one breath when the last is lifted. That relief is very satisfying. This is a small animation. Only the phone to answer next should carry the turning outline.

**8. The cards are heavy and swing on the hooks.** This is the hanging of the cards in order (`L1/17-hung-1.jpg`). Now `hookClick()` places a card with a beep. The card should lift with its corner, tilt with the speed of the mouse, catch on the hook, swing three times and settle against the wall with a tap, while the cards beside it stir. The deciding is the heart of this level, and it should feel weighty. This is an animation of small size. A card must be readable at once and not only after it stops swinging.

**9. The call back is a line through the snow.** This is the ringing back for more facts (`L1/12-rung-A.jpg`). Now a token is dragged on and a line is drawn. The line should run out of the window, pole by pole across the valley with snow shaking off the wires, and a small window should light where the phone rings. The new fact should come back along the wire and land on the card with a ping. This is an effect of small size. It should take less than a second and a half.

**10. Each place says thank you.** This is the result (`L1/21-result.jpg`). Now facts and marks appear. Before the marks, each place should send one short living picture: a hand waves from the school door, the baker lifts a loaf, and the lights of the clinic steady. This is an animation of medium size. The places that waited too long should be shown truthfully, but nobody may look hurt.

### Search Drone

**11. Scout flies like a real drone.** This is `flyTo()` (`L2/07-fly.jpg`). Now the drone follows a curved path with a whirr and a hum. It should tip forward as it speeds up, lean into the turn, overshoot by a little, hang and correct itself, with the motor's pitch following every change. The snow on the treetops should blow away beneath it. This is a small animation. The battery cells must still be easy to count.

**12. Going lower blows the snow away.** This is the holding of the button to go lower (`L2/13-low-4.jpg`). Now `goLower()` fills a ring round the button with a hum. As the child holds on, the ground should rush up, the snow should whirl out in a widening circle, the trees should bend, and the loose snow should clear from whatever lies there, whether that is a coat, a sledge or only a log. Holding on would then mean uncovering. This is an effect of medium size and the best hands-on moment of the level. The picture should clear at the end, so that the child can judge what is seen.

**13. The heat picture sweeps across.** This is the switch between the camera and heat (`L2/18-heat-3.jpg`). Now a click swaps the pictures. The heat should sweep over the forest like a blind being drawn, the trees should sink to deep blue, the wind should drop away, and one warm shape should glow and beat slowly like a heart, with a soft note at each beat. The child's own breath will stop. This is an effect of medium size. A deer or a warm stone must glow too, as the lesson needs, and the two must be told apart by looking.

**14. The reunion is seen at the height of the child.** This is `familyPlay()` (`L2/20-family-going.jpg`, `L2/21-family.jpg`). Now the sledge comes, the door opens, and Tobi and Lila run to Maple while the camera looks down from above. The camera should kneel in the snow beside Maple. The door should open and spill warm light over the snow, Maple's ears should lift and her tail should start, the children should run straight towards the picture, and the time should slow for one second as she leaps. The music should wait until the hug and then come in. This is the moment that the whole game is about, and it already exists. This is a camera move and a light of medium size. The Fable reviewer should judge a few test pictures, because the faces are simple when they are seen close up.

**15. The footprints appear one by one.** This is the following of the footprints (`L2/27-footprints.jpg`). Now they are shown and can be clicked. As the drone passes low over them, each print should catch the light with a tiny crunch, one after another, leading the eye across the snow. Where the snow has covered them, the crunching should stop. This is an effect of small size. The prints must not get a ring or a yellow colour.

**16. The search leaves a drawn map.** This is the result, seen from above (`L2/22-result.jpg`, `L2/29-compare.jpg`). Now tracks are drawn in three seconds. The path should be drawn like a pencil line with a pencil's sound, each photograph should pop up where it was taken, and at a second try the first path should stay underneath in a pale colour. The child will want to make the line shorter. This is a small effect. The game must not turn the length into a score.

### Resource Board

**17. The pieces plough through real snow.** This is the placing of the pieces on the table model (`L3/09-ready.jpg`, `L3/10-hour1.jpg`). Now pieces slide in grooves with a tick. Each piece should push a small wave of model snow in front of it and leave a clean track behind, and the snow should pile up at the sides. It would be a toy that nobody could leave alone. This is an effect of medium size. The tracks must show clearly which roads are open.

**18. A piece lands with a thud.** This is the dropping of a piece on a dock (`L3/09-ready.jpg`). Now there is a click and a rising beep. The piece should lift with a little snow falling from it, cast a shadow that shrinks as it comes down, squash by a tenth as it lands, and puff snow from its four corners with a low wooden thud. The crew round the table should glance at it. This is a small animation. The wrong place should keep its gentle slide home.

**19. The hour runs like a wound-up clockwork.** This is the running hour (`L3/27-hour2.jpg`). Now the pieces move for nine seconds while the clock ticks. The child should turn a brass key at the side of the table, feel the ratchet, and let it go, and the whole valley should wake with clicking gears, moving pieces and small flags that pop. The last few ticks should slow down as the spring runs out. This is an interaction of medium size. One click on the key must also start it.

**20. The people who wait do something.** These are the waiting figures (`L3/13-mark1.jpg`). Now they pop up. They should stamp their feet, blow on their hands and lean out to look for the plough, and when it comes their hats should fly up. A child notices small people. This is a small animation. They should look cold and never frightened.

### Override Room

**21. The lever resists.** This is the lever with three notches (`L4/11-bridge-lever.jpg`). Now it is dragged with a clunk and a low beep. The handle should be heavy, its big teeth should be seen turning behind the glass, each notch should kick, and the lamps of the room should change colour as it goes in. Taking a decision away from a machine ought to feel like something. This is an animation of small size. All three notches must feel equally good, because none is the right one every time.

**22. The chain of reasons breaks link by link.** This is the naming of the weak link (`L4/22-bridge-name.jpg`, `L4/23-bridge-holds.jpg`). Now a link snaps and drops with a clink. When a reason is weak, the crack should run across it, the chain should groan and tremble, and the link should burst, so that everything that hung from it swings down and rattles. When it holds, the chain should pull tight and ring like a bell. The child would understand what an answer hangs on. This is the best picture of the idea in the whole game. This is an animation of medium size. The bad link must be Tally's and never Florence's.

**23. The place is seen through a frosted window.** This is the round window that plays what happened (`L4/12-bridge-window.jpg`). Now it opens and plays for six seconds. The child should rub the frost off the glass with the mouse, with a squeak, and see the bridge appear through the clear patch as the truck comes on to it. That second of not knowing makes the outcome matter. This is an interaction of medium size. It should clear by itself after two seconds.

**24. The stamp slams down.** This is the stamping of the decision, here and on the spike in Crisis Command (`L4/14-bridge-mark.jpg`, `L5/11-a-spike.jpg`). Now there is a soft flump and a click. The stamp should rise, wait for a blink, slam, shake the desk by a hair, jump the pencils and leave wet ink that dries. This is a small effect. It suits the shared pieces.

### Crisis Command

**25. The station feels the hour.** This is the live clock (`L5/06-station.jpg`). Now each quarter of an hour runs for two minutes with a bell near its end. The windows should darken through the afternoon, the snow should thicken, the kettle should steam, people should come in and shake off the snow, and the team should move faster as the evening comes. The child would feel the time without looking at the clock. This is an animation of medium size. The pressure must stay in the scene and never be put on the child, and "Pause" must stop all of it.

**26. A stamped slip sends something out of the door.** This is `stamp()` (`L5/09-slip-a.jpg`, `L5/11-a-spike.jpg`). Now a vehicle's hum is heard. When the slip goes on to the spike, the garage door should roll up, its light should fall across the yard, and the right vehicle should roar out past the window, all within a second and a half. Cause and effect would be one movement. This is an animation of medium size. If several slips are stamped quickly, the vehicles should queue and not overlap.

**27. The quarter turns with a breath.** This is `passQuarter()` (`L5/18-q1-passing.jpg`). Now vehicles leave for four seconds. The camera should lift a little out of the station, the valley should be seen with every vehicle's lamps moving on the roads, and it should sink back in. The child would see all of the decisions at once. This is a camera move of medium size. It should be skipped on a repeat run.

**28. The valley lights in a wave.** This is `toTower()`, with `lampRun()` and the twelve windows (`L5/53-tower.jpg`). Now five lamps come on with five rising notes and each window lights with a beep. The room should first fall silent and the lights should go down. The child should then press the great switch, a clunk should echo, and the lamps should run away along the road into the distance, each with a deeper hum. The windows should follow in a wave, each with its own note, and the notes should build one long chord while warm light spreads on the snow. People should come to their windows. This is the picture that the child will describe at home. This is an effect and a sound of medium size. A window that stays dark should be left as a quiet gap, because that is the truth of the evening.

**29. The rings wait until the wave is over.** This is the same place (`L5/53-tower.jpg`, `L5/54-result-places.jpg`). Now a yellow ring appears round each place at the moment its window lights, so the ring is brighter than the window, and all twelve then stay over the best view in the game. The rings should wait for three seconds after the last window, and then only the most likely one should show clearly. The lit windows should also be larger and warmer than they are now, because they can hardly be seen from the tower. This is a small change. Without it the previous proposal would lose half of its worth.

### Lanterns on the Hill

**30. The child lights the lanterns.** This is the arrival of the people (`038-ending-reveal.jpg`, `026-L6-arrive.jpg`). Now they climb the hill with their lanterns already lit. The child's own lantern should light the first one, and the flame should pass from hand to hand up the hill as the mouse moves along the line, each with a small breath of sound and a face that warms in the light. This is an interaction of medium size. After three lanterns the rest should follow by themselves.

**31. Good night goes up into the sky.** This is `goodNight()` (`042-L6-end.jpg`). Now the lanterns are lifted and the camera comes close. The camera should instead rise slowly from the faces to the whole valley, which shows the very windows that the child lit, with the snow beginning again as slow, large, friendly flakes. This is a camera move of small size. The story would close where it began.

### The Command Centre and everywhere

**32. The photograph develops.** This is the crew photograph in the Command Centre (`025-L7-photograph.jpg`). Now there is a flash and then the photograph, and in the recorded picture the sheet is almost entirely white at that moment, which a builder should look at. The white should be used on purpose: the print should slide out, and the faces should come up slowly out of the white while the child shakes it with the mouse. This is an interaction of small size. It should be finished within three seconds.

**33. Every tree has a load of snow to drop.** These are the trees all over the valley (`024-L7-three-changes.jpg`). Now `valley/alive.js` answers a click with a "flump" and a small shake. The snow should slide off in a heap, burst in a cloud, leave the tree springing and green, and a startled bird should fly out of one tree in five. It is the simplest toy in the game and it should be a joy. This is a small effect. The bird should come at the same trees every time, so that it is a thing to find and not a matter of luck.

**34. The snow keeps what the child does.** This is the click on the snow, which leaves a dent and a crunch in `valley/alive.js` (`024-L7-three-changes.jpg`). Now each click makes one dent. Dragging the mouse should draw a furrow with a long crunch, three clicks close together should roll up a snowball, and the snowman should duck when one is thrown at him. This is an interaction of medium size. It must stop while an action is running, as the other toys do.

**35. The music follows the evening.** This is the whole game. Now each level plays one of the four pieces from Eco Town from beginning to end. There should be a sparse version for waiting, a pulse for the live hours, near silence for the search, and one full tune, which is heard for the first time at the reunion and again when the valley lights. A tune that is held back means something when it comes. This is a sound of large size. New recordings must come from the owner or a source that the owner approves.

## The ten that would change the game most

1. The reunion is seen at the height of the child (14).
2. The valley lights in a wave from the child's switch (28), with the rings held back (29).
3. The empty ten seconds in Triage Desk are filled with the rescue (6).
4. Going lower blows the snow away and uncovers what lies there (12).
5. The plough throws the snow (1).
6. The chain of reasons breaks link by link (22).
7. The pieces plough through real snow on the table (17).
8. A stamped slip sends something out of the door (26).
9. The heat picture sweeps across and one warm shape glows (13).
10. Every tree has a load of snow to drop (33).

## Things that would suit a shared piece

- A **burst of snow, dust or sparks** would serve the plough, the drone, the trees and the table, and the other games as well.
- A **carried thing with weight** would serve the cards, the slips and the pieces.
- A **stamp that slams** would serve this game, Mars Landing's cards and the Passport.
- A **photograph that is caught, falls and develops** would serve every game with a camera, and there are many.
- A **wave of lights with a chord** would serve this game, Space Station's Garden and Power City.
- A **hold-back of the rings** after a great moment should be a rule in the shared instructions and not only a repair here.
- **Quiet and full versions of the same tune** would lift all of the games more than new effects would.
