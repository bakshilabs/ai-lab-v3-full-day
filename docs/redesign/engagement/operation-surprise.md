# Operation Surprise: where it can be more engaging

These are proposals only. Nothing in the game has been changed.

Every picture named below is in `docs/redesign/concepts/operation-surprise/game/pictures/small-faults-site/`. To keep the lines short, the folders are called by their last part: "run 0-0" is `run-20261231-132314-straight-0-0/`, "run 1-1" is `run-20261231-132553-straight-1-1/`, "run 2-2" is `run-20261231-132844-straight-2-2/`, "run 3-3" is `run-20261231-133151-straight-3-3/`, "run 4-4" is `run-20261231-133410-straight-4-4/` and "run 5-5" is `run-20261231-133710-straight-5-5/`. Every code file is in `docs/redesign/concepts/operation-surprise/`. Movement and sound were judged from the code and from still pictures, because this machine has no graphics card and no loudspeaker.

## What the game feels like now

Operation Surprise has the best story of these four games, because everybody understands keeping a party secret, and the pink threads of Sensor Vision make an invisible idea easy to see. Its strongest moment is the dark Sun Room, where Dad's face waits in the corner and one pair of eyes shows above the table. Its flattest moment comes straight afterwards, because the shout is watched and not done, and nothing flies, pops or falls when everybody springs up. The sneaking, which should make a child hold their breath, is one steady walk with a box that can hardly be seen, no wobble in the cake and nothing seen to fall. The middle of the game is busy with small rings, plates and words, so its movements need to be larger and fewer.

## Proposals, level by level

### The opening

**1. The van arrives with something to hide.** This is the ride to the house (run 0-0, `005-0-ride-6.5s.jpg`). Now the van runs on a fixed path. The party things in the back should jump at each bump, a balloon should squeeze out of the window and be pulled back in, and the whole load should freeze as Dad cycles past the other way. It tells the story of the game without words. This is an animation of medium size. There is no real risk.

**2. The bunting is pulled out by the child.** This is the choice of the party's colour (run 0-0, `010-0-colour.jpg`, `011-0-violet.jpg`). Now `chooseColour` in `levels/0-opening/level.js` runs the bunting out in just under a second. After the colour is chosen, the child should drag the end of the string across the room. The flags should flick out one after another with a rising ripple of clicks, sag, and then snap tight when the end reaches its hook. The colour then belongs to the child before the game starts. This is an interaction of medium size. A click must still run it out.

**3. Sensor Vision sweeps out from the pointer.** This is the first use of the round eye button (run 0-0, `012-0-vision-1.jpg`, `013-0-vision-on.jpg`). Now the room changes with a hum. A bright ring should spread from the button through the house like a wave, the colours should turn cool as it passes, and each machine should wake with its own small tone and its threads should shoot out. Switching it off should run the wave backwards. It is the game's special power and it is used all hour, so it should be a treat each time. This is an effect of medium size. The wave must take less than half a second after the first use.

**4. The first clue is stolen away.** This is the clue card that flies to Nook's hat (run 0-0, `015-0-gate.jpg`, `016-0-door.jpg`). Now the card flies along with a running sound and a tock. The card should peel itself off the door, run along the pink thread on two little legs, look back at the child, and dive into the hat, which should bulge and settle. Children will groan and laugh each time it happens. This is an animation of medium size. Repeats must be short, because many clues follow.

**5. The house's toys have a second trick.** These are the plants, lamps, globe, jars and piano in every room (run 0-0, `008-0-arrive.jpg`). Now `house/alive.js` gives each one a hop, sway, spin or blink of just over half a second, always the same. A second click within two seconds should do something bigger. The globe should spin until it hums, the plant should sneeze, the jar should let one biscuit out, and the piano should play the next note of a tune. A child who pokes everything would be rewarded for it. This is a small animation for each toy. The toys must stay plain and must not cover a yellow ring.

### Cake Smuggler

**6. The cake wobbles by the speed of the carrier.** This is the walk in the garden (run 1-1, `006-1-garden-lawn.jpg`, `007-1-garden-greenhouse.jpg`). Now Juno walks at one speed while the mouse is held. The cake is inside a plain cream box that almost disappears against the cream wall, and her arms swing as if she were carrying nothing. She should hold the box with both hands in front of her, and it should have a clear window and a ribbon in the party's colour, so that the cake can be seen from the first step. The pointer's distance from her should set her pace from a tiptoe to a trot. The three layers of the cake inside should lean behind her, swing past the middle when she stops, and creak. The child would feel the cake through the mouse, which is the whole fun of smuggling one. This is an interaction of large size. The wobble alone must never lose a flower, so that nobody is punished for hurrying.

**7. A lost flower is seen to go.** This is the moment of being splashed or bumped (run 1-1, `006-1-garden-lawn.jpg`). It was played by hand for this report, and the count fell from ten to nine without anything in the garden showing why. Now `loseFlower()` in `levels/1-cake-smuggler/core.js` changes the count, plays a flutter and draws the small cake again, and Juno's mouth opens for just under a second. The lid should jump, and a sugar flower should pop out of the box, turn over slowly in the air, bounce on the grass and be carried off by a beetle, while Juno snatches at it and misses. The child then knows exactly what happened and would laugh instead of wondering. This is an animation of medium size. There is no real risk.

**8. A near miss is felt.** This is passing the sprinkler, Munch or the greenhouse doors in time (run 1-1, `007-1-garden-greenhouse.jpg`). Now nothing happens when the child gets past safely. A few drops should land just behind her heel, the cake should tremble, everything should go quiet for a moment, and Juno should let out a long "phew" with her shoulders dropping. The narrow escape is the best part of any sneaking game. This is a small animation and sound. It should come once for each danger, not each time.

**9. The kitchen is lit by the camera's eye.** This is the tiptoe across the tiles (run 1-1, `004-1-kitchen-seen.jpg`). Now Blink's cone crosses two tiles on a six-second cycle and a caught Juno says "eep". The cone should be real light that slides over the cupboards, stretches shadows across the floor and glints on the pans, and it should slow down and look twice at the tile Juno has just left. The room should be darker everywhere else. A moving light makes anybody hold their breath. This is an effect of medium size. The timing must be exactly the same as now.

**10. The music tiptoes with Juno.** This is the same level. Now one cheerful piece plays at the same loudness throughout. The music should thin to plucked single notes while she stands still, add a soft beat for each step, and stop altogether when the cone is close. Music that listens to the player is a strong pull to go on. This is a sound of medium size. It could be made with the tones already in `house/house-sound.js`, without a new recording.

**11. The pod flies through its tubes.** This is the third way of smuggling the cake. Now the pod travels at its own pace while the child clicks the junctions. Each junction should clunk over like a railway point with a puff of air, the pod should light the glass from inside as it passes, lean into the bends, and shoot down the drops while the cake inside presses against its lid. The camera should ride just behind it for the last drop. This is an effect and a camera move of medium size. The next junction must always be in view before it is needed.

**12. The cabinet door is shut on a held breath.** This is the hiding of the cake (run 1-1, `009-1-end.jpg`). Now `keep()` puts the cake in the cabinet and a jingle plays. The child should close the door with the mouse, slowly, while a hinge creaks and Dad's whistling grows nearer, and it should click shut just as his shadow crosses the hall. Then comes the jingle. A small fright makes the success larger. This is an interaction of medium size. The door must always make it in time.

### Guest Pass Dash

**13. The band wraps round the wrist.** This is the giving out of bands on the porch (run 2-2, `003-2-porch.jpg`, `004-2-ready.jpg`). Now the band follows the mouse stiffly and there is a snap. It should wave about like a ribbon while it is carried, curl round the wrist when it comes near, and close with a click, and the guest should admire it. Each colour should have its own note. This is a small animation, using the shared carry piece. There is no real risk.

**14. The guests set off like wind-up toys.** This is the twelve-second afternoon (run 2-2, `005-2-run.jpg`). Now trails of footprints spread through the house and doors open. The camera should come down low enough to see a door swing and a guest hop through, and each door should chime in the colour of the band that opened it. The house would play a different tune for every set of bands. This is a sound and an animation of medium size. The footprints must stay as clear as they are now.

**15. A door that should not open makes the child gasp.** This is the wrong guest at the door of the party room (run 2-2, `006-2-result.jpg`). Now a picture and a mark show it afterwards. As the handle begins to turn, everything else should slow, the picture should close in on the door, and the balloons inside should press against the glass, before it opens or holds fast with a firm red blink. The result is then felt before it is read. This is a camera move of medium size. It should happen once in a run.

**16. The night visit is lit by a torch.** This is the look at what a band still opens at night (run 2-2, `007-2-two-trails.jpg`). Now a night picture shows it. The pointer should become a torch that lights the garden path and the back door, and the owl on the fence should turn its head to follow it. Children love a torch. This is an effect of medium size. The important door must also be lit without the torch.

### Nook's Clue Chain

**17. The marbles roll with weight and light.** This is the great machine of tubes (run 3-3, `003-3-run.jpg`). Now marbles roll down for a few seconds, meet in the round chambers and land in the pan. Each should glow in its own colour through the glass, speed up on the bends with a rising rumble, and bump against the next one. When two meet in a chamber, they should circle each other faster and faster and fuse with a spark into a new, larger marble that shows their joined idea. That is the lesson of the level made into something beautiful. This is an effect of medium size. The pictures on the marbles must stay readable.

**18. Nook's guess is a moment.** This is the bell and the guess (run 3-3, `004-3-guess.jpg`). Now the pan sinks and the bell rings. The pan should shake as it nears the line, Nook's great eye should narrow, open wide and light up, and the guess should appear in the eye before it is said. When the child has starved the machine well, the eye should drift, blink and look at a butterfly instead. It gives the machine a character to outwit. This is an animation of medium size. Nook must look curious and not frightening.

**19. Funnels and corks are fitted with a pop.** This is the changing of the tubes (run 3-3, `006-3-parts.jpg`, `007-3-fitted.jpg`). Now the part follows the mouse stiffly. The cork should squeak as it is twisted in, and pop out with a proper pop and fly up when it is taken away. The funnel should sift, so that most of a marble turns to dust and only its useful middle drops through. The child would see "collect only what the job needs" happen. This is an animation of medium size, using the shared carry piece. There is no real risk.

**20. A run that beats Nook brings the house down.** This is the good result (run 3-3, `008-3-result.jpg`, `009-3-result-2.jpg`). Now marks appear and a chime plays. The pan should stay up, the bell should give a single hopeless clink, and Granny Wren, Juno and Uncle Ravi should do a silent dance of victory behind the stairs with their hands over their mouths. Silent celebration suits this game and nobody else has it. This is an animation of medium size. There is no real risk.

### Secret Spill

**21. The thread is plucked and it hums.** This is the following of the pink thread (run 4-4, `003-4-living.jpg`). Now the child clicks a yellow knot and the view glides to the next one. As the mouse runs along the thread it should bend and sound like a harp string, with a bead of light racing ahead to the next knot. At the fork both ways should answer with a different note. It turns following into playing. This is an interaction and a sound of medium size. The knot must stay the only yellow thing.

**22. The glide travels with the clue.** This is the same step. Now the camera moves from place to place. It should fly along the thread itself, just behind the clue, through the lampshade, behind the books and under the carpet, and out into the next room. It is a ride inside a secret. This is a camera move of medium size. It should be quicker on the way back.

**23. The welcome voice says the wrong thing out loud, and the room reacts.** This is the greeting in the hall (run 4-4, `007-4-dial.jpg`). Now a scroll lists what Nook says. As each fact is spoken, the person it is about should turn, go red, hide a biscuit behind their back or drop their cup, and a pink thread should flash to where the fact came from. Secrets are funnier when the guilty person is watched. This is an animation of medium size. It must be kind, and nothing said should shame a child.

**24. The dial is turned by hand.** This is the choice of how much Nook may say (run 4-4, `007-4-dial.jpg`). Now three round points are clicked. The brass dial should be dragged round with heavy clicks, and while it turns the threads into it should drop away one by one like cut strings, and the hall should grow quieter with each. The child feels the house becoming private. This is an interaction and an effect of medium size. Clicking a point must still work.

### Surprise Countdown

**25. The child holds the hush and lets it go.** This is the ending in the dark (run 5-5, `008-5-ending.jpg`, `009-5-ending-next.jpg`). Now `ending()` in `levels/5-surprise-countdown/level.js` plays by itself. Dad comes in, the dark lasts about two seconds, and the family rises in about a third of a second under the word "SURPRISE!". The child should press and hold the mouse button to keep everybody down. While they hold, somebody's hat should wobble, a balloon should squeak, and a giggle should be smothered, while Dad's footsteps come nearer in the round picture. A lamp above the table should then turn on by itself, and the child lets go. This is the one moment the whole hour is built for, and the child should be the one who does it. This is an interaction of medium size. Letting go early should bring only a "shh" and another try, and doing nothing should let the ending play as it does now.

**26. The room explodes with joy.** This is the shout itself (run 5-5, `009-5-ending-next.jpg`). Now people rise, there is a cheer and the word is shown. At the instant of letting go, the lanterns should burst on from the middle outwards, party poppers should fire from both sides, confetti in the child's own party colour should fill the air, balloons should break loose and bump along the ceiling, and the camera should jump forward and settle on Dad's face. A confetti function already exists in `levels/6-surprise/core.js`, where it is used only for the clue cards, and a popper sound already exists in `house/house-sound.js`. This is an effect of medium size and the best value in the game, because most of it is already written. The confetti must not hide Dad's face.

**27. Dad's reaction takes its time.** This is the picture of Dad in the corner (run 5-5, `009-5-ending-next.jpg`). Now his mouth opens. He should jump, drop his cycle helmet, look at each face in turn, cover his mouth with his hands, and then laugh until his shoulders shake, and the round picture should grow until he fills the room. The reward for a surprise is the other person's face. This is an animation of medium size. There is no real risk.

**28. The waiting builds, without ever pressing the child.** This is the run of the last half hour (run 5-5, `005-5-run-starts.jpg`, `006-5-ask-guest.jpg`). Now a pin moves along a strip while settings are changed. As each preparation is ready, one more layer of the music should join, one more lantern should warm up in the Sun Room, and the sky outside should darken by a shade. The child feels the evening gathering. This is a sound and an effect of medium size. The Pause button must stop all of it, and nothing should flash or speed up.

**29. The main switch is a great lever.** This is the switch that turns Nook off (run 5-5, `006-5-ask-guest.jpg`). Now a click plays a winding sound. The child should pull it down against a spring, the threads should fade in a wave through the house from the switch outwards, and Nook's eye should close with a yawn. It would be used just for the pleasure of it. This is an interaction and an effect of medium size, using the shared pulling piece. A click must still work.

**30. Everybody hiding is a scramble.** This is "Lights down. Everyone hide!" (run 5-5, `007-5-hide.jpg`). Now the people move to their places. They should run in all directions, bump into each other, try to fit behind a thin lamp, and dive under the table one after another, with a last foot pulled in as the lights fade room by room towards the Sun Room. It winds the spring before the quiet. This is an animation of medium size. It should last three seconds at most.

### The party, the forgetting and the studio

**31. The child helps to blow out the candles.** This is the cake (run 5-5, `018-6-cheer.jpg`). Now `candles()` has Dad blow three times. The child should sweep the mouse over the flames, which should bend away from it, shrink and go out with a small thread of haze, and the last should come back once for a joke before Dad finishes it. Everybody wants to blow out the candles. This is an interaction of medium size. Dad should finish them by himself after a few seconds.

**32. Forgetting feels light.** This is the letting go of the clue cards (run 5-5, `031-6-clues.jpg`, `032-6-forgotten.jpg`). Now the cards tear and confetti falls for five seconds. The child should pull each card in two with a crisp tearing sound, and the pieces should become small paper birds that leave through the garden door. Nook's hat should straighten with a sigh of relief. This is the lesson of the game as an action. This is an interaction of medium size. One button that forgets all of them must stay.

**33. The free party can be surprised in many ways.** This is the studio's own shout (`creative-1280-a/25-hiding-in-the-dark.jpg`, `creative-1280-a/26-surprise.jpg`). Now it already has three seconds of confetti. The child's own choices should change what flies. The chosen balloons should fall in their colours, the chosen lanterns should light in turn, and the hats should all go up in the air together. The child would then change one thing and shout again. This is an effect of medium size. There is no real risk.

**34. Things in the studio settle when they are put down.** These are the balloons, lanterns and flowers (`creative-1280-a/05-balloons-in-four-colours.jpg`, `creative-1280-a/08-ten-flowers-and-five-candles.jpg`). Now they appear in their places. A balloon should be blown up with three puffs and bob on its string, a lantern should swing until it hangs still, and a sugar flower should press into the icing. Each pleasant arrival makes the next one tempting. This is a small animation for each. There is no real risk.

## The ten that would change the game most

1. The room explodes with joy at the shout, using the confetti and the popper that already exist (proposal 26).
2. The child holds the hush and lets it go (proposal 25).
3. The cake can be seen, and it wobbles by the speed of the carrier (proposal 6).
4. A lost flower is seen to go, and a near miss is felt (proposals 7 and 8).
5. The marbles meet and fuse with a spark (proposal 17).
6. The camera's eye is a real sweeping light and the music tiptoes (proposals 9 and 10).
7. Sensor Vision sweeps through the house like a wave (proposal 3).
8. The thread is plucked, and the camera rides along it (proposals 21 and 22).
9. Dad's reaction takes its time (proposal 27).
10. The welcome voice makes the guilty person go red (proposal 23).

## Things that would suit a shared piece

- A **burst** in a chosen colour and material, in three sizes, could begin from the confetti function in `levels/6-surprise/core.js`. Proposals 26, 32 and 33 would use it, and so could the closing of every other game.
- A **hold and let go** control would strain while the mouse is held and release when it is let go, and would never punish an early release. Proposal 25 would use it, and so would stamps, starters and cameras in other games.
- A **carry** piece would give a dragged thing weight, a tilt by speed, a snap and a graceful miss. Proposals 2, 13 and 19 would use it.
- A **pull and turn** set for levers, dials and doors would have resistance and a spring back. Proposals 12, 24 and 29 would use it.
- **Music that listens** would add or remove layers when a level tells it to. Proposals 10 and 28 would use it, and every game needs it.
- A **torch** that follows the pointer would light a dark or hidden place. Proposal 16 would use it, and so could Festival Frenzy's Fake Out.
- A **second trick** would let any toy in any game do something bigger on a second click. Proposal 5 would use it.
