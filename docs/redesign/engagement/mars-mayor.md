# Mars Mayor: where the game can be made more engaging

Written on 31 December 2026. Nothing here has been built. The pictures named below come from the last complete set of pictures of this game, in `docs/redesign/concepts/mars-mayor/game/pictures/part2-straight-1280x720-20261228T115720/`. Files of code are given from `docs/redesign/concepts/mars-mayor/`.

The game was also played whole on the built site today, in several runs, because the machine was very slow and the play script stopped twice. No page errors appeared. The play reported one small fault, which is that a slip about a discovery in City Crisis covers one of the round plates for a moment. The newest pictures, from Resident Revolt to the closing, are in `game/pictures/small-faults-site/part2-straight-1280x720-20261231T195746/`. This machine takes several seconds for each picture, so quick movements were judged from the code and not by eye, and nobody has listened to the sounds.

Where a proposal would need a new sentence for children, it says so, because only the writer may write it.

## 1. What the game feels like now

Mars Mayor gives a child real power over a whole city, and the people who live with each decision are drawn with warmth and humour. Its strongest moment is the morning in Abacus Goes Too Far, when a harmless rule has emptied the fountain and shut the taps, and the child pulls a lever to see the same morning again under a better rule. The desk of the first level, where cards are thrown into trays, is the most natural action in the game. Its flattest moments are the storm in City Crisis, where a frightening event is mostly seen as small round plates and dots, and the wall of rules, where the child chooses sentences from a list. The game asks for more reading than the other Mars games, so its actions, its consequences and its rewards need to speak louder without words.

## 2. Proposals, level by level

### Every level

**1. Every choice should run through the city.**
- Moment: just after any decision, such as `030-sort-film-1.jpg`.
- Now: the picture is cut to another place, where the result plays as a film.
- Add: a short view of the decision leaving. The capsule shoots down the teal tube, its light runs along the glass towards the city, and the film begins where the light arrives. The tubes already exist (`tubeLine` in `city/machines.js`).
- Kind: animation, camera and sound.
- Why: the child sees that this choice caused that result, which is the heart of being mayor.
- Size: medium, as one shared moment of about a second.
- Risk: it adds a second to each result, so it should be shorter after the first few.

**2. A flag that belongs everywhere.**
- Moment: any view of the city after the opening.
- Now: the child's colour is on the flag, the trams and Abacus's cap, and the city's name is on its signs.
- Add: when the child does something well, the nearest flags lift and snap in a breeze, and window lamps blink once in the child's colour.
- Kind: animation and effect.
- Why: the reward is "my city liked that", and it needs no new object on the screen.
- Size: small to medium.
- Risk: flags must not look as if they can be clicked.

**3. The four measures should be felt.**
- Moment: the board of figures moving after a day (`066-storm-film-first-day-3.jpg`).
- Now: `move` in `city/measures.js` changes one dot at a time and makes no sound.
- Add: each dot pops as it fills with a soft rising tick, or drops off the row with a falling one. The row gives one small shake when it loses three or more. The people in the picture look up at the same moment.
- Kind: animation and sound.
- Why: this board carries the drama of three levels and is silent now.
- Size: small, in one file.
- Risk: the board holds much already, so nothing new may stay on it.

**4. Faces that follow the child's hand.**
- Moment: the pointer moving over a crowd (`083-tram-hear-jo.jpg`).
- Now: Abacus's eye and the people near the pointer turn towards it, and a click makes one of them answer (`city/alive.js`).
- Add: a wave of nudges through a group. The person who is poked laughs, and then the neighbour turns to see what happened. A hen that is poked runs behind somebody's legs.
- Kind: animation.
- Why: a city is a crowd, and crowds are funny when they react to each other.
- Size: medium.
- Risk: toys must stay off while evidence is on show, as they are now.

**5. Weight in carried things.**
- Moment: carrying a power block, a plate, a family or a building (`054-storm-block-held.jpg` and `115-rule-held.jpg`).
- Now: the thing follows the pointer exactly. Only the job card in the first level tilts, by up to five degrees.
- Add: the block hums and glows more brightly near a place that needs it, the metal plate swings from its hook, and each lands with a small squash and its own sound.
- Kind: interaction.
- Why: something is carried in five levels.
- Size: medium, in one shared piece.
- Risk: the point that decides where it lands must stay at the pointer.

### The opening

**6. The ride into the city.**
- Moment: twelve seconds on the white tram (`010-opening-ride-45.jpg`).
- Now: the tram glides through the city (`levels/0-opening/ride.js`).
- Add: people on the platforms notice who is inside. Heads turn, a child runs beside the tram, a runner salutes, and the shade of the dome's ribs passes over the seats.
- Kind: animation and light.
- Why: the child has never been mayor before, and the first gift of the game should be the feeling of being expected.
- Size: medium.
- Risk: nothing may cover the first view of the Town Hall.

**7. Choosing the flag.**
- Moment: picking a colour and an emblem (`018-opening-blue.jpg` and `020-opening-star.jpg`).
- Now: `pick` in `levels/0-opening/steps.js` draws the flag again and raises it in seven tenths of a second, with a `flag` sound.
- Add: the colour pours down the cloth from the top edge, the emblem is stamped on with a thump that makes the cloth ripple, and the people below murmur in delight at each change.
- Kind: animation, effect and sound.
- Why: this is the child's most personal choice in the hour.
- Size: medium.
- Risk: none that matters.

**8. The name wheels.**
- Moment: turning the two parts of the city's name (`021-opening-name.jpg`).
- Now: each click changes the word, and the sign draws it.
- Add: the sign's letters flip over one after another, like an old station board, with a patter of clicks.
- Kind: animation and sound.
- Why: a flip board is a joy to set off, and a child will turn it many times to read every name.
- Size: medium.
- Risk: the name must be readable within half a second.

**9. The swearing-in needs one more breath.**
- Moment: the flag rises above the Town Hall (`022-opening-swearing.jpg`).
- Now: `sworn` raises it in about three seconds with four rising notes. The people wave and a hen answers. This is charming.
- Add: hush before it. The crowd takes its hats off, the wind drops, and then the flag opens at the top with a crack of cloth, caps fly up, and the whole street of lamps lights from the hall outwards.
- Kind: pacing, animation, effect and sound.
- Why: the build-up and the release turn a nice moment into the one the child tells people about.
- Size: medium.
- Risk: none that matters.

### Mayor for a Day

**10. Throwing a card into a tray.**
- Moment: a job card held over the trays (`029-sort-card-1-held.jpg`).
- Now: the card follows the hand with a small tilt, the tray under it lifts, and on letting go the card slides in and the tray hops. This is the best action in the game. A card let go in the gap between two trays glides back to the desk.
- Add: let a quick flick send the card, so that it turns in the air and lands flat with a slap, and the papers already in the tray jump. A card let go close to a tray should be drawn into it.
- Kind: interaction, animation and sound.
- Why: it makes sorting feel skilful, and a child will want the next card for the throw alone.
- Size: medium.
- Risk: a flick must go to the tray it points at or come back to the hand, and it must never file a job by accident.

**11. The last seconds of a card.**
- Moment: the twenty-five seconds on each card (`029-sort-card-1-held.jpg`).
- Now: the figures count down, and when they run out the job goes to Abacus (`037-sort-ranout-3.jpg`).
- Add: when time is short, the sand in the little glass glows and Abacus leans out over the desk with an open hand, ready to take the card. If the time ends, it takes the card politely and tips its cap.
- Kind: animation.
- Why: the end of the time becomes a joke about an eager helper and not a punishment.
- Size: medium.
- Risk: it must not add pressure, so there should be no alarm and no red.

**12. Three trays with three characters.**
- Moment: filing a job (`031-sort-result-1.jpg`).
- Now: the tray for Abacus alone plays happy beads, and the other two trays have only the hop.
- Add: the tray for asking first gives a small bell and a raised hand on its label, and the tray for people gives a cheerful "right then" from Noor in gesture, with rolled-up sleeves.
- Kind: animation and sound.
- Why: the child learns the meaning of the three trays by their voices.
- Size: small.
- Risk: none that matters. No words are needed.

**13. Two results side by side.**
- Moment: "See another way" (`035-sort-otherway-2.jpg`).
- Now: the two films play next to each other, the second at double speed, with ticks and crosses under each.
- Add: let the line between them be a handle. The child drags it across the picture to compare the two evenings in the same place.
- Kind: interaction.
- Why: sliding between two futures is a toy that children play with for a long time, and here it holds the lesson.
- Size: medium to large.
- Risk: the two films do not always show the same place from the same side, so it should be offered only where they do.

**14. The signs go up.**
- Moment: the eight signs in the square (`049-sort-signs-up.jpg`).
- Now: `putUp` flies the camera to the square in one and a half seconds and raises the signs in four seconds, each with a `plate` sound.
- Add: each post drops from above, bounces once and throws a ring of dust, each a note higher than the last, and a passer-by jumps aside from the final one.
- Kind: animation, effect and sound.
- Why: it is the reward for eight decisions.
- Size: small to medium.
- Risk: none that matters.

### City Crisis

**15. The storm must arrive.**
- Moment: the first evening (`057-storm-tally.jpg`).
- Now: `air` in `levels/2-city-crisis/scene.js` makes the light redder and dustier from day to day, with a hiss of dust.
- Add: a wall of dust stands on the skyline, and flickers of dry lightning show inside it. When the day turns, it rolls over the far neighbourhoods one after another, and grains rattle on the glass of the lookout.
- Kind: effect, sound and animation.
- Why: the level is called City Crisis, and the storm is only a colour now.
- Size: medium to large.
- Risk: the plates must stay readable, so the dust must stay behind them. Lightning must be soft and slow, and must be left out with reduced motion.

**16. Power that can be seen.**
- Moment: putting a block of power on a place (`054-storm-block-held.jpg`).
- Now: the block sits on the round plate, and the city changes only when time runs. When I set a block down by hand, the picture before and the picture after differed only in the plate.
- Add: as the block clicks home, that part of the city lights up at once, window by window, and the sound of the place comes up: the pump beats, the tram bell rings or the ovens hum. Taking the block away lets it fade.
- Kind: effect and sound.
- Why: this is the main action of the level, and it has no effect in the city at the moment it is done.
- Size: medium, because `homes` and `lamps` in `city/city.js` already light the neighbourhoods.
- Risk: it must be clear that this is what the power reaches and not yet what the day will bring.

**17. Turning the day.**
- Moment: pressing or dragging the wheel of days (`060-storm-film-first-day-1.jpg`).
- Now: `nextDay` plays a `wheel` sound and a film of six seconds, in which the city dims and the tram runs or stands still.
- Add: a wheel that is heavy to start and then runs on by itself with slowing clicks. The sky turns with it, and the light in the city breathes down into night and up again.
- Kind: interaction, animation and sound.
- Why: turning time by hand is a great feeling, and it gives the child a moment to hope.
- Size: medium.
- Risk: one plain click must still be enough.

**18. Look closer at a place.**
- Moment: the round picture of a place (`063-storm-look-8.jpg`).
- Now: `openLook` shows a small picture of the people there.
- Add: the small picture moves. A baker blows on cold hands, a nurse shines a lamp, and a child reads by a window. When the child gives the place a block, it changes in front of the child's eyes.
- Kind: animation.
- Why: people make a plan matter more than plates do.
- Size: large, because these are still pictures now.
- Risk: moving pictures cost time on slow machines, so only the open one should move.

**19. The real storm.**
- Moment: facing the storm with the child's plan (`075-storm-film-storm.jpg`).
- Now: `storm` plays the three days again at about double speed, and then the light turns gold.
- Add: treat it as the finale. The camera leans into the wind, the dome creaks, each place that holds sends up a small steady light, and in the last seconds the dust tears open and one beam of sun runs over the roofs.
- Kind: camera, effect and sound.
- Why: the child has rehearsed for this, and it looks now like one more rehearsal.
- Size: medium to large.
- Risk: it must also be good to watch when the plan fails, and the child must be free to try again.

**20. When the storm ends.**
- Moment: every check has a tick (`076-storm-storm-ends.jpg`).
- Now: the light turns gold and a tone plays.
- Add: doors open all over the city, tiny people come out, somebody begins to sweep, and the red dust slides off the dome in one long curtain.
- Kind: animation and effect.
- Why: relief is a strong reward.
- Size: medium.
- Risk: none that matters.

### Resident Revolt

**21. A crowd that sounds like a crowd.**
- Moment: the residents with their signs (`083-tram-hear-jo.jpg`).
- Now: a quiet murmur runs under the scene (`crowd` in `city/city-sound.js`), and a click on a resident's ring lets them speak, with a nod.
- Add: the signs bob in time with the murmur. The one who is heard steps forward, the murmur sinks as the others hush, and the person's shoulders sink a little in relief afterwards.
- Kind: animation and sound.
- Why: the child can feel that listening changes the mood, before any rule is made.
- Size: small to medium.
- Risk: the crowd must be cross in a funny way and never frightening.

**22. The week should run on rails.**
- Moment: seven days of trams (`087-tram-week-a-a.jpg`).
- Now: `runWeek` plays twelve seconds in which days pass, counters fill and one night is seen in full.
- Add: on the map of stops small trams move, small people gather in dots at each stop, and the queue at Far Ridge grows until somebody sits down on a suitcase. When the tram comes the dots jump in with a row of quick notes.
- Kind: animation and sound.
- Why: a queue that grows and clears tells the story of fairness faster than the figures do.
- Size: medium.
- Risk: the night picture is the heart of this film and must stay the clearest part.

**23. Signs that change their mind.**
- Moment: the result (`089-tram-result-a-a.jpg`).
- Now: `answers` makes the satisfied residents lower their signs, smile and wave.
- Add: a satisfied resident flips the sign to show a drawn smile, spins it or folds it into a paper hat, one after another with a rising note. Someone who is still cross taps a foot.
- Kind: animation and sound.
- Why: the child counts happy people and wants to turn the last sign.
- Size: medium.
- Risk: the drawings must be clear without words.

**24. The party.**
- Moment: the best rule is kept (`098-tram-bunting.jpg`).
- Now: `party` and `bunting` put up a string of flags in three seconds, two people play horns, and the others cheer. This is a lovely ending.
- Add: let the band go on playing for as long as the child stays, let the child click any person to join the dance, and let the tram drive through under the flags with its bell ringing.
- Kind: interaction, animation and sound.
- Why: the child may stay inside the reward and play with it.
- Size: medium.
- Risk: the button to go on must stay in view.

### Abacus Goes Too Far

**25. The odd morning should be odd to touch.**
- Moment: clicking what is wrong in the square (`101-rule-look-fountain.jpg`).
- Now: `moment` in `levels/4-goes-too-far/scene.js` gives each thing one short answer. One drop falls from the fountain and a tap clicks.
- Add: more character in each. The fountain coughs, thinks about it and gives one drop, a duck waits in the empty basin, and a hen pecks at the dry tap.
- Kind: animation and sound.
- Why: finding what is wrong should be the funniest part of the game.
- Size: small to medium.
- Risk: the thing that is wrong must stay clear.

**26. Follow the tube.**
- Moment: chasing the order back to the Rule Room (`105-rule-glide-1.jpg` to `107-rule-glide-3.jpg`).
- Now: the camera glides to the Rule Room.
- Add: ride with the capsule. The camera dives into the glass tube, light rings rush past, the city flashes by outside, and it pops out beside Abacus with a gulp.
- Kind: camera, effect and sound.
- Why: it is a slide, and every child wants a slide.
- Size: medium to large.
- Risk: fast movement troubles some children, so it must be three seconds at most, and the old glide must stay for reduced motion.

**27. The lever.**
- Moment: pulling the lever to run the morning again (`116-rule-one-plate.jpg`).
- Now: `pull` turns the arm with two sounds, waits for half a second and then shows the square.
- Add: the arm drags against the hand, the beads on Abacus's front race into a new order, the lamp in the room dips, and the morning winds back past the window before it starts.
- Kind: interaction, animation, light and sound.
- Why: this is the button for "try it and see", so it should be the best button in the game.
- Size: medium.
- Risk: a plain click must still work, and later pulls must be quicker.

**28. The morning put right.**
- Moment: the six runners at work under the new rule (`117-rule-film-3-0.jpg`).
- Now: `set` changes each thing in turn with its own sound, and the people near it smile or frown.
- Add: water should come back as water. The pipe gurgles, the fountain leaps higher than usual once, the taps splash, the sprinklers tick round, and wet stone turns dark and shines.
- Kind: effect, animation and sound.
- Why: the water is what the child has fought for, and it returns quietly now.
- Size: medium.
- Risk: spray costs time on slow machines, so a dozen drops for each place is enough.

**29. The bell that asks.**
- Moment: hanging the bell on the rule card (`120-rule-bell-hung.jpg`).
- Now: `fix` plays the bell, and in the morning slips pile up on Noor's desk.
- Add: the bell swings on its hook and can be flicked with the pointer at any time. In the morning each question flies in as a slip, and Noor stamps it with growing speed.
- Kind: interaction and animation.
- Why: the child sees the cost of asking about everything as comedy.
- Size: small to medium.
- Risk: none that matters.

### Build Abacus 2.0

**30. Build the machine and not the list.**
- Moment: choosing rules on the wall (`131-charter-wall.jpg` and `139-charter-plate-held.jpg`).
- Now: the child clicks yellow sentences on a wall. Abacus stands beside it, and small signs on its body show the settings (`setting` in `city/machines.js`).
- Add: each rule becomes a part that is fitted into Abacus. The goal drops into its chest and the beads run, a limit is bolted on as a plate with three turns, a shutter slides over an eye, and the bell is hung on its shoulder. The machine tries out each new part with a small movement.
- Kind: animation, interaction and sound.
- Why: "Build Abacus 2.0" promises building, and the child mostly reads.
- Size: large.
- Risk: the sentences must stay readable, so the part should fly from the wall to the machine after the choice.

**31. A look ahead with a shape of its own.**
- Moment: the film that shows what a rule would do (`133-charter-film-goals-people-1.jpg`).
- Now: `trial` cuts to the film inside a teal frame.
- Add: the picture opens out of Abacus's eye like a beam of light, with a shimmer at its edge, and folds back into the eye when it is over.
- Kind: effect.
- Why: it says without words that this is only what might happen.
- Size: medium.
- Risk: none that matters.

**32. Switching Abacus on.**
- Moment: the cap goes on and Abacus wakes (`153-charter-cap-on.jpg` and `154-charter-switched-on.jpg`).
- Now: `turnOn` moves close, puts the cap on, waits and then shows the square with five runners.
- Add: a real awakening. The room goes dark, the beads light row by row with rising notes, the eye opens slowly, looks round and finds the child, and all five runners pop up and salute in a wave.
- Kind: animation, light, sound and pacing.
- Why: the child has made this machine, and it should look at its maker.
- Size: medium.
- Risk: none that matters.

### The final challenge

**33. A day with one long breath.**
- Moment: the camera going from one event to the next (`158-day-film-e1.jpg` to `166-day-e5.jpg`).
- Now: `glideTo` moves for four seconds with the clock running, and each event has its own light, from early morning to evening.
- Add: let the day be heard and seen on the way. The market fills, shadows swing round, the tram passes twice, the lamps come on, and the music thins out and fills again with the hours.
- Kind: animation, light and sound.
- Why: it joins five questions into one day in a living city.
- Size: medium to large.
- Risk: long glides become dull on a second day, which already runs faster.

**34. Six jobs at sunrise.**
- Moment: handing out six slips by hand (`158-day-film-e1.jpg`).
- Now: `slips` lets each be clicked with a `plate` sound, and the row disappears at the end.
- Add: each click sends a runner off with a skid and a puff, and each is a note higher than the last. The sixth sets off a small fanfare, because the whole town is at work.
- Kind: animation, effect and sound.
- Why: a dull job becomes a rhythm game without a score.
- Size: small to medium.
- Risk: none that matters.

**35. Families coming home.**
- Moment: giving three families their homes (`161-day-families.jpg`).
- Now: the choice is made on a sheet and closed with a stamp.
- Add: after the stamp, show each family at its door for a second. A lamp goes on, a child runs in, and Gran sits down. A family in the wrong home looks at a long stair or at a noisy workshop next door.
- Kind: animation and camera.
- Why: the child decided about people and should meet the result.
- Size: medium to large.
- Risk: it adds about four seconds.

**36. Evening at the Town Hall.**
- Moment: keeping the day (`168-day-kept.jpg`).
- Now: `sunset` lights the city in about four seconds while four people wave.
- Add: windows light one by one outwards from the hall, each with a soft note, and every light is a person the child has met. The last is the lamp above the child's own door.
- Kind: effect, sound and pacing.
- Why: the final challenge should end with the city saying thank you.
- Size: medium.
- Risk: none that matters.

### My Mars City and the closing

**37. Buildings that arrive with joy.**
- Moment: placing a piece (`181-creative-dragging.jpg`).
- Now: `sync` in `levels/7-my-mars-city/settlement.js` puts the finished building in its place at once, and `drop1` plays the same `plate` sound for every piece. I found no movement on arrival. A piece dropped in a wrong place goes back to the tray, so the child has to pick it up again.
- Add: the piece unfolds in a third of a second with its own movement and sound. A home pops up floor by floor, a dome swells, a wind mast stretches, and a tree springs. Dust rings the edge and neighbours look out of their windows. In a wrong place the piece bounces softly and stays in the hand.
- Kind: animation, effect and sound.
- Why: this is the action a child repeats for nine minutes, and it has the smallest feedback of all.
- Size: medium.
- Risk: quick builders must not be made to wait, so the next piece may be placed while the last one is still unfolding.

**38. Neighbours that belong together.**
- Moment: a town that is growing (`182-creative-free.jpg`).
- Now: rails and walkways join, dishes link to masts, people walk about, and power reaches buildings.
- Add: small surprises when two pieces meet. A playground beside homes fills with children, a bench beside the bandstand draws a listener, an orchard near a kitchen sets out a table, and three gardens in a row bring a flock of birds inside a dome.
- Kind: animation and interaction.
- Why: the child will try pairs to find out what happens, which is the best reason for another go.
- Size: large, but it can grow one pair at a time.
- Risk: nothing may be counted or ticked off, and a pair that does nothing must not feel like a mistake.

**39. Turning on the evening.**
- Moment: changing the light (`191-creative-evening.jpg`).
- Now: the light changes at once with a `lamp` sound.
- Add: the sun slides down in two seconds, the shadows stretch, the lamps catch one after another along the paths, and the small rover's lights trace its route.
- Kind: animation, light and sound.
- Why: children will switch between morning and evening again and again just to see it.
- Size: medium.
- Risk: the look of the evening as it is now, which was made light enough to build in, must stay.

**40. The cup and the last view.**
- Moment: the postcard and then Earth in the sky (`207-closing-postcard.jpg` and `211-closing-earth.jpg`).
- Now: `dropCup` lets Arlo throw a cup into the tube with a gulp, and then `dusk` brings out the stars and Earth in eight seconds.
- Add: let the child click the stars. Each answers with a soft note, and the click on Earth makes it brighten slowly while the people on the roof lean together. The flag settles as the wind falls.
- Kind: interaction, sound and pacing.
- Why: this may be the last picture of the whole Mars chapter, and the child should be able to stay in it for a while.
- Size: small to medium.
- Risk: the stars must not look like buttons, so nothing may tell the child to click them without a sentence from the writer.

## 3. The ten that would change the game most

1. Proposal 16, power that lights the city at the moment the block is set down, because it gives the main action of City Crisis its effect.
2. Proposal 37, buildings that arrive with joy, because the child repeats that action for nine minutes.
3. Proposal 1, every choice running through the city, because it joins cause and result in every level.
4. Proposal 15 with proposal 19, a storm that arrives and then really tests the plan.
5. Proposal 10, the flick of a card into its tray, because the best action in the game could be a great one.
6. Proposal 27, the lever that winds the morning back.
7. Proposal 30, rules that are fitted into the machine as parts, because it turns a reading level into a building level.
8. Proposal 28, water that comes back as water.
9. Proposal 32, Abacus waking and looking at its maker.
10. Proposal 38, neighbours that belong together, because it gives free building its secrets.

## 4. Things that would suit a shared piece

- **Carrying (proposal 5).** The other three Mars games need the same lag, tilt and landing.
- **Arrival of a building (proposal 37).** The Network Builder in Mars Signal Crisis and the free building of the other games place pieces in the same way.
- **Travelling light (proposals 1 and 36).** A light that runs along a tube, a cable or a street is wanted in all four games.
- **Puffs, drops and dust (proposals 14, 28 and 34).** One small set of particles would serve all of them.
- **A rising row of notes (proposals 14, 22, 23 and 34).** Several things that succeed one after another should climb a scale.
- **A held breath before a result (proposals 9, 19 and 32).**
- **The measures that pop and fall (proposal 3).** Any game with a row of dots or a meter could use it.
- **The answer to the pointer (proposal 4).** In this game the material is mostly people, so the shared piece should let one figure's answer pass to the next.
