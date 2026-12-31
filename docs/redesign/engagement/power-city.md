# Power City: where it can be more engaging

These are proposals only. Nothing in the game has been changed.

Every picture named below is in `docs/redesign/concepts/power-city/game/pictures/small-faults-site/play/`. Every code file is in `docs/redesign/concepts/power-city/`. Movement and sound were judged from the code and from still pictures, because this machine has no graphics card and no loudspeaker. Where a proposal needs a new sentence, the writer must supply it.

## What the game feels like now

Power City has the best subject of all for effects, because everything in it is light, and the evening city with its glass jars is lovely. Its strongest moment is the first drag of the bead along the rail in Demand Detective, where the whole street lights and dims under the child's hand and sings its notes. Its flattest moment is Grid Balancer, where rings, labels and plates cover the city and an hour of perfect balance is greeted by one beep. In most levels the child sets something up and then watches a day pass, and the result is drawn as a small paper in Florence's band and not in the city. The blackout and the dawn are a wonderful idea that arrives too evenly: the lights go out together and come back one by one with the same single note.

## Proposals, level by level

### The opening

**1. The big switch is truly heavy.** This is the switching on of everything (`008-opening-everything-on.jpg`). Now `doSwitch` in `levels/0-opening/level.js` is a click for each thing, and `allOn` raises the lights for two and a half seconds. For the last switch the child should pull down a great brass lever that resists, hums and trembles, and then drops with a clunk, and a wave of light should run outwards from the square, street by street, with each street's windows popping on in turn. The child would feel that they had woken a city. This is an interaction and an effect of medium size, using the shared pulling piece. A click must still work.

**2. The chosen lantern colour spreads.** This is the choice of colour (`007-opening-sky-blue-chosen.jpg`, function `choose`). Now the lantern changes its colour. The new colour should bloom in the glass like ink in water, then jump along the string of lanterns, and lie on the faces of the family and the wet stones of the square. The colour belongs to the child for the whole game, so it should be given with a flourish. This is a small effect. There is no real risk.

**3. The jars slosh.** These are the jars that hold the power (`008-opening-everything-on.jpg`). Now the level in the jars goes up and down smoothly. The light should slop when a switch is thrown, climb the far side, send up slow bubbles and settle, and the glass should ring at a pitch that falls as the jar empties. The child would read the store by eye and ear all through the game. This is an effect of medium size in the shared city, `city/`, so every level gains from it. It must settle within a second, so that the level can always be read.

**4. The Forecaster wakes up like an old theatre.** This is the first sight of the machine (`009-opening-the-forecaster.jpg`). Now its cover slides off. Dust should fall through a beam of light, its brass gears should turn over one after another, its small windows should light from the bottom to the top, and it should breathe out a first paper ribbon with a flourish of clicks. It is a main character, and this is its entrance. This is an animation of medium size. There is no real risk.

### Demand Detective

**5. The street lives its day under the hand.** This is the bead on the rail (`015-demand-opens.jpg`, `016-demand-dragged-to-the-evening.jpg`). Now `moveTo` in `levels/1-demand-detective/level.js` changes the lanterns, the light and the pitch, and this is already the best interaction in the game. The bead should also have weight: a quick flick should let it run on and slow down, people should scurry backwards and forwards through their day as it moves, and shadows should sweep over the street like a fan. The child would scrub the day for pure pleasure. This is an animation of medium size. The bead must stop within half a second of a flick.

**6. All lanterns lit is a moment.** This is the peak of the evening (`017-demand-all-lanterns-lit.jpg`). Now the last lantern is lit like the others. As the child reaches the top hour, the hum should swell, the lanterns should sway together, their light should meet on the ground, and moths should come. A step past it should let it all fall away. The peak would then be felt as a hill that is climbed. This is an effect of medium size. The hour must not be marked as the answer, because the peak is what is seen and not a hint from Florence.

**7. The day cards are pinned to the lamp posts.** This is the choosing of days for the Forecaster (`019-demand-the-pale-guess.jpg`). Now `placeCard` puts a card in a tray. The card should flutter while it is carried, be drawn into the slot of the Forecaster with a buzz, and the gears should turn a little faster with each one, while the pale guess redraws itself like a rope being shaken straight. The child would see the guess change because of the card. This is an animation of medium size, using the shared carrying piece. There is no real risk.

**8. The test is a race between the guess and the evening.** This is the test of the guess (`020-demand-first-result.jpg`, `021-demand-second-result.jpg`). Now `testStep` runs the evening and compares. The pale lanterns of the guess should stand in the street as ghosts, and the real lanterns should light over them one by one: each that matches should snap into its ghost with a clear ting, and each that does not should leave an empty ghost swinging. The tension is already there, and this makes it visible in the place itself. This is an effect of medium size. The ghosts must have a dashed edge as well as a pale colour.

**9. The street thanks the child.** This is the keeping of the guess (`022-demand-kept.jpg`). Now `keep` ends the level with a line and a sound. The oven at the bakery should open with a glow, the tram should ring, the shutters should clap in turn down the street, and the cat should walk along the rail that the bead ran on. This is an animation of medium size, using the shared success wave. It should take two seconds at the most.

### Weather Watch

**10. The cloud is a real cloud.** This is the sky the child moves (`027-weather-opens.jpg`, `029-weather-ten-jars.jpg`). Now `setCloudPx` in `levels/2-weather-watch/level.js` puts the cloud under the mouse. The cloud should trail behind the hand, stretch when pulled fast, bunch when stopped and leave wisps, and its shadow should race over the hills and up the walls. As it touches the sun, long rays should break round its edge, and the solar roofs should wink out row by row. Holding a cloud is a dream for a child, and it should feel as soft as it looks. This is an effect and an interaction of medium size. The position used by the sums must be the middle of the cloud that is seen.

**11. The wind is seen everywhere at once.** This is the windsock (`031-weather-storm-by-day-all-ticked.jpg`). Now `snapWind` moves between four strengths and the cloth flaps. Each step should send a visible gust from left to right: the grass bends in a wave, washing fills, hats lift, the turbine blades lean and gather speed with a deeper whoosh, and leaves cross close to the camera. The strongest step should make the picture itself shiver a little. This is an effect of medium size. The shiver must be tiny and only once.

**12. Light runs down from the hill to the jars.** This is the link between the sky and the jars (`029-weather-ten-jars.jpg`, `030-weather-no-jars-at-night.jpg`). Now `city.flow` moves dots along the lines while the jars fill. Each gust and each ray should send a clear pulse down the cable, over the posts, and into the jar with a plink, so that the child can follow one gust from the blade to the glass. At night the pulses should thin out and stop. The whole lesson of the level is in that journey. This is an effect of medium size. The flow already exists and would need larger, slower pulses.

**13. The three things to try are celebrated in the sky.** This is the small list (`028-weather-the-list-of-three-things.jpg`). Now a thing that is done gets a tick and two notes. The storm should answer with one far roll of thunder and all blades roaring, the brim-full jars should overflow with a few sparks, and the still night should let one owl call into the silence. The reward would then lie in the place. This is a small effect and sound for each. Thunder must be far away and soft, with no strong flash.

**14. The guess is poured into the jars.** This is the guessing for four parts of a day (`032-weather-four-sky-cards.jpg`). Now the child clicks small jars on four cards in the band, which feels like a form. Each part of the day should be a real glass jar on the wall of the house, and the child should drag up its level of light with a rising note. The real light should then be poured beside it. This is an interaction of medium size. The four cards of the sky must stay in sight as evidence.

**15. The real day sweeps in.** This is the test (`033-weather-first-result.jpg`, `034-weather-second-result.jpg`). Now `tomorrow` drifts the real cloud across for less than three seconds a part, and `result` adds marks in the band. The clouds should roll in over the ridge with their shadows, each jar should fill to its true height with a bubbling rise that slows near the child's line, and where they meet the glass should ring. This is build-up and release four times in twelve seconds. This is an effect of medium size. The cross beside the child's guess is a question the owner has not answered, so it is left as it is.

### Battery Boss

**16. The jobs swing and clank on their hooks.** This is the hanging of three jobs (`042-battery-ready-to-hang-the-jobs.jpg`, `043-battery-three-jobs-hung.jpg`). Now a plate moves to the nearest hook. It should swing by its chain from the mouse, clank on to the hook, rock to a stop, and the thing it stands for should stir at once: the tram's lamp blinks, the ferry's horn gives half a toot, or the wheel creaks. The plan would seem alive before it is run. This is an animation of medium size, using the shared carrying piece. The stirring must not show whether the hour is good.

**17. The day runs through the jars.** This is the run (`044-battery-the-day-runs.jpg`). Now `runDay` raises and lowers the jars while an outline fills in the panel. The sun should cross the high windows of the hall and throw moving squares of light over the jars, the light should pour in as a bright stream and drain in a whirlpool, and each job should draw its own thick pulse up the pipe as it starts. The hall is beautiful and is almost still while the most important thing happens. This is an effect of medium size. The outline must stay readable over it.

**18. The nearly empty jar holds its breath.** This is the late evening (`044-battery-the-day-runs.jpg`, `045-battery-first-result.jpg`). Now the tone falls and, when there is nothing left, the engine coughs. In the last tenth of the jar the hall should dim, the hum should thin to one shaking note, and the keeper should lean forward. If dawn comes in time, the first ray should strike the jar and the whole chord should come back. If it does not, the Old Engine should shake itself awake with a cough, a belch of dark pollution and a sulky rattle that makes Kit laugh. Both endings would then be worth seeing. This is a sound and an effect of medium size. It must never look like a punishment.

**19. The spare light is lovely and lost.** This is the overfull jar (`045-battery-first-result.jpg`, functions `emitSpark` and `playSparks`). Now small sparks come off. The light should brim, bulge over the lip and fall as slow golden drops that go out on the floor one by one with small sighs, while Kit tries to catch one. It shows waste without a word. This is a small effect. The drops must not look like things to collect, so they should fade quickly.

**20. The good plan plays the hall like an organ.** This is the keeping of the plan (`047-battery-kept.jpg`, function `keepPlan`). Now there is a cheer. The jars should light from the left to the right, each with its own note, the floor should glow, and the doors should open to show the wheel turning outside in the dusk. This is a small sound and an animation of medium size. There is no real risk.

### Grid Balancer

**21. The tap becomes a great wheel.** This is the main action (`077-balance-example-lamps-on.jpg`, `080-balance-pouring-from-the-jars.jpg`). Now `tapClick` in `levels/4-grid-balancer/level.js` chooses one of three plates with a click, and the handle turns by itself. The child should take the handle and swing it across, with weight, a ratchet and a hiss, so that light bursts through the pipe one way or the other. The hand would then stay on one lovely object for the whole evening. This is an interaction of medium size, using the shared pulling piece. It should still have the three clear places, and a click on a place must still work.

**22. Balance is something the city does.** This is the level beam (`081-balance-first-result.jpg`). Now a level hour gives one beep and a short cheer. While the beam is level, the windows should glow at one steady warmth, the big wheel should turn smoothly, the music should be full and the water should be a mirror. As it tips, the lamps should waver, the wheel should drag, the reflection should break up and one part of the music should drop out. The child would steer by the whole city and not by a needle. This is an effect and a sound of large size, and it would change the level most. The beam must stay, so that nobody needs their ears to play.

**23. Every steady hour sends out a ring of light.** This is the passing of an hour in balance (`082-balance-with-the-ribbon.jpg`). Now it is not seen in the city. When an hour has been level to its end, a soft ring should spread over the roofs from the square, a boat should toot in answer, and one more lantern should float up the river. By midnight the river would show how the evening went. This is an effect of medium size, using the shared success wave. The lanterns should not be counted in words or compared.

**24. The picture is cleared for the play.** This is the look of the level (`079-balance-the-aim.jpg`, `084-balance-the-parade-evening.jpg`). Now rings, name labels, three plates, a clock and a ribbon all lie over the city at once. The names should fade after the first use and come back under the pointer, and the rings should show only when a change is possible. The effects above can only be enjoyed if the city can be seen. This is a small change in `ringsLayout` and `placeNames`. The most likely next press must keep its turning outline.

**25. The parade comes past the window.** This is the second evening (`084-balance-the-parade-evening.jpg`, `085-balance-parade-result.jpg`). Now the parade is one more thing that needs power. Lit floats should cross close to the camera, the drum should set the beat, each float should pull the beam down as it lights and let it up as it passes, and the crowd's lanterns should ripple. If it is kept steady, the last float should shower the street with paper. This is an animation of large size. The parade must announce itself early through its drum, so that it is a rising stake and not a trap, and "Pause" must stay.

### Blackout Challenge

**26. The rain is on the glass.** This is the watch room (`091-blackout-the-watch-room.jpg`). Now the drops already run from the pointer, which is a lovely touch. The pointer should also wipe a clear path through the mist on the glass, drops should join and race down it, the lamps of the city should stretch in the wet, and far lightning should show the hills for a moment. The room would feel like shelter. This is an effect of medium size. Lightning must be a slow brightening and never a quick flash.

**27. The lights go out as a wave.** This is the night (`095-blackout-four-places-wait.jpg`, `096-blackout-the-gauge-says-10.jpg`). Now `runPart` in `levels/5-blackout-challenge/level.js` darkens the waiting places together with one sound. The dark should cross the city street by street, with each block falling with its own low thump and its hum leaving the air, until only the places the child protected are burning. Then there should be a second of silence with only the rain. It is the most dramatic picture in the game, and the child would tell a friend about it. This is an effect and a sound of medium size. The hospital's light should be steady from the first moment, so that the dark is exciting and not frightening.

**28. The protected places call back.** This is the asking of the places (`092-blackout-which-places-could-wait.jpg`, `093-blackout-asked-the-places.jpg`). Now a click opens a round picture with an answer. A torch should blink from that roof, the camera should lean towards it, and the voice should crackle through the rain on an old speaker. In the night the same torches should blink thanks. This is an animation and a sound of medium size. The words are there already.

**29. The gauge is a heartbeat.** This is the low gauge (`096-blackout-the-gauge-says-10.jpg`, function `gaugeStep`). Now the child clicks on the glass to test the needle. The needle should tremble, the tapping of the glass should make it jump and settle with a tick, and the room's lamp should pulse slowly with it. As the jar becomes the truth, its light should fall on the child's side of the desk. This is a small effect and sound. The mistake stays with the gauge and never with Florence.

**30. Dawn is conducted by the child.** This is the bringing back of the light (`097-blackout-first-light.jpg`). Now `bringBack` turns on one place with the same note each time. Each place should join as its own part of a tune: the bakery a warm bass, the school a bell, the wheel a slow turning phrase, the tram a rhythm. A band of sunrise should run along the hills with each one, birds should begin, and the last place should complete the whole chord. The child would hear the city come back because of them. This is a sound and an effect of medium size. It should be made with the game's own notes until the owner supplies a recording.

**31. The first tram comes to the child.** This is the end of the night (`099-blackout-kept.jpg`, function `firstTram`). Now the view cuts to Tilly's tram and a bell rings. The camera should drop from the watch room, sweep down the wet street with the first tram's lamp shining on the rails, and stop as Tilly leans out to ring the bell, with people opening their doors behind. This is a camera move of medium size. It must be possible to skip.

### The closing

**32. The child carries the light up.** This is the lantern (`120-closing-the-lantern.jpg`). Now `takeLantern` in `levels/6-closing/level.js` flies the lantern to the beacon by itself. The child should hold it, with its light swinging over the wall and the faces as it is moved, climb it to the beacon and let go, and the great lamp should catch with a deep breath of flame-coloured light and send its beam round the city. It is the last act of the first chapter, and it should be in the child's hand. This is an interaction of medium size, using the shared carrying piece. A click must still work.

**33. The beam answers the towns.** This is the lighting of the five towns (`121-closing-five-towns.jpg`, `122-closing-six-towns-alight.jpg`). Now a click on a town sends a line of light to it with a higher note each time. The child should swing the beacon's beam with the mouse over the dark land, seeing rivers, trees and sleeping roofs as it passes, and when it rests on a town the town should wake with a sound of its own: the shuttle's bell, the drone's hum, the crowing cock, the splash of the otter. Five hours of play would come back in five sounds. This is an interaction and an effect of medium size. The five towns must also have their names, and a click on a name must work.

**34. Six towns together is the finale of the chapter.** This is the moment when all are lit (`122-closing-six-towns-alight.jpg`, function `sixAlight`). Now there is a pulse, a jingle and a cheer for three and a half seconds. After a breath of dark, the lines between the towns should race together, a ring of light should cross the whole land to the sea, drones and lanterns should rise from each town in the child's own colour, and the music should reach its fullest point. This is an effect of large size and it is worth it, because it ends six hours of play. The band should leave the picture during it.

**35. The postcard is written by the Forecaster.** This is the reward (`118-the-reveal.jpg`, `119-the-reveal-turned.jpg`). Now a sheet appears with the badge and the postcard, and only the stamp lands with a movement. The Forecaster should print the postcard line by line with its clicking gears, the badge should drop into the child's lantern light and spin with a shine, and the card should turn over as if by hand. This is an animation of medium size, using the shared reveal piece. There is no real risk.

### The city map and the island

**36. The map shows the light arriving street by street.** This is the return after each level (`023-map-after-1-demand-detective-the-light-arrives.jpg`, `048-map-after-3-battery-boss-the-light-arrives.jpg`, `087-map-after-4-grid-balancer-the-light-arrives.jpg`). Now light arrives at the place and a mark is set. The camera should swoop low over the lit streets as the light runs beside it, reach the district as its windows open, and rise to show how much of the city is now awake. The child would want to see the last dark part go. This is a camera move of medium size, using the shared arrival piece. It must be possible to skip.

**37. The island answers the weather the child gives it.** This is the creative play (`102-the-island-six-things.jpg`, `103-the-island-at-night.jpg`, `104-the-island-in-a-storm.jpg`). Now the child sets things on the island and changes the day and the weather. In a storm the palms should bend, waves should burst over the jetty and the turbines should roar, at night the water should glow where the pointer passes, and each house should show a small scene in its window when it has power. Children would keep changing the weather to see what happens. This is an effect of medium size. There is no real risk.

**38. Things land on the island with a thump.** This is the placing of things (`102-the-island-six-things.jpg`). Now a thing appears where it is put. It should drop from a little height, squash, push out a ring of sand and send a crab running, and its cable should draw itself to the nearest neighbour with a spark. This is a small animation, using the shared landing piece. There is no real risk.

## The ten that would change the game most

1. Balance is shown by the whole city and the music, and not only by the beam (proposal 22).
2. The lights go out across the city as a wave, followed by silence (proposal 27).
3. The child conducts the dawn, and each place brings its own part of the tune (proposal 30).
4. The tap becomes a heavy wheel under the child's hand (proposal 21).
5. The child carries the lantern to the beacon and swings its beam over the land (proposals 32 and 33).
6. The cloud trails, stretches and throws a racing shadow (proposal 10).
7. The pale guess stands in the street and real lanterns snap into it (proposal 8).
8. The nearly empty jar holds its breath until dawn (proposal 18).
9. One gust can be followed from the blade to the jar (proposals 3 and 12).
10. Six towns lighting together becomes the finale of the chapter (proposal 34).

## Things that would suit a shared piece

- **Carrying a thing with the mouse.** The day cards, job plates, lantern and island things need the same lag, swing, shadow, landing and return.
- **Pulling or turning against resistance.** The big switch and the tap need one heavy handle with stops, a ratchet and a sound that follows the hand.
- **A wave that passes through a place.** Lights going on, lights going out, a steady hour and a celebration are one movement that spreads from a point through a list of things.
- **A pulse that travels.** Light along a cable, water in a pipe and a message between machines are the same piece in several games.
- **Music in parts.** The quiet beds, the fuller parts and the last chord could be switched on and off by what happens. `MUSIC` in `game/game.js` changes a piece only between levels, apart from the dawn in the blackout.
- **The reveal.** Somebody in the scene should bring the postcard and badge, and they should land with weight.
- **An arrival on the map.** The camera should go in to the changed place, let it come alive, and rise.
