# Mars Farm: where the game can be made more engaging

Written on 31 December 2026. Nothing here has been built. The pictures named below come from the whole play of the built site made today, in `docs/redesign/concepts/mars-farm/game/pictures/small-faults-site/part2-1280x720-20261231-143647/`. Files of code are given from `docs/redesign/concepts/mars-farm/`.

Where a proposal would need a new sentence for children, it says so, because only the writer may write it.

## 1. What the game feels like now

Mars Farm is bright, funny and clear, and Dibber is a machine with a lovely face that does exactly what its card says. Its strongest moment is the giant tomato, which grows over several tries, is measured by the child's own hand, and then falls open into pale water. The dials of Greenhouse Tuner also feel right, because the pointer turns them directly and they click home. Its flattest stretches are Shortcut Spotter, which is mostly clicking rings and reading notes, and the Harvest Trial, where the child watches thirty sols go by for about a minute. Plants grow in steps, water and leaves never splash or fall, and good results end in a tone and raised arms, so the farm is a little stiller than a farm should be.

## 2. Proposals, level by level

### Every level

**1. Plants that move like plants.**
- Moment: any plant in the game (`33-healthy-tomatoes.jpg`).
- Now: a click on a plant calls its `rustle`, and the pointer passing over it gives the same small lift and tick that every toy has (`alive` in `dome/alive.js`).
- Add: leaves part as the pointer passes through them and spring back behind it, heavy fruit swings on its stalk, and healthy plants spring back faster than thirsty ones.
- Kind: animation and interaction.
- Why: brushing a hand through leaves is a pleasure, and here the plant's health can be felt as well as seen.
- Size: medium, in `dome/plants.js`, for every level.
- Risk: many leaves on a slow machine, so only the plant under the pointer should move.

**2. Weight in carried things.**
- Moment: carrying a seedling, a card, a bead, a tag or a slice (`16-plant-carried.jpg`).
- Now: `P.movable` in `levels/shared/kit.js` puts the thing at the pointer and glides it home if it is missed. There is no lag, tilt or landing squash.
- Add: the seedling's leaves trail behind the movement, a paper card bends a little, a bead rolls in the fingers, and each lands with a tenth of squash.
- Kind: interaction.
- Why: this game drags something in every level.
- Size: medium, in one shared place.
- Risk: the point that decides where it lands must stay at the pointer.

**3. A bee that likes the child.**
- Moment: the bees that fly in most scenes.
- Now: the bees fly between fixed spots (`bees` in `dome/folk.js`), and a click on one makes it answer with a `bee` sound.
- Add: when the mouse stays still for a few seconds, one bee comes to hover beside the pointer, and when the mouse moves gently it follows. It flies off to a flower if the mouse moves fast.
- Kind: interaction.
- Why: it is a small secret friend that rewards calm play.
- Size: small to medium.
- Risk: it must never sit on a button or hide a word.

**4. Dibber works while it waits.**
- Moment: Dibber on its rail while the child decides (`102-beads.jpg`).
- Now: Dibber looks at things and answers a click.
- Add: it hums, wipes its own chest screen, tries to look at the child's cards sideways, and copies the last thing it was rewarded for in miniature. Under the "Biggest tomato" card, for example, it measures its own hand.
- Kind: animation.
- Why: the idea of the game is that a machine becomes what it is paid for, and the idle jokes can carry it.
- Size: medium.
- Risk: it must stay still while evidence is being shown.

**5. Music that grows with the garden.**
- Moment: levels 1 to 6.
- Now: `game/game.js` plays the owner's approved pieces for the home view, the studio and the closing. A note in that file says that Shortcut Spotter and the storm have ambience only.
- Add: a light plucked layer that gains one instrument for each good rack, and thins out when a plant fails.
- Kind: music.
- Why: the child hears the garden getting better.
- Size: medium once a piece exists.
- Risk: new music needs the owner's approval.

### Opening

**6. Plants that lean in the tube.**
- Moment: the ride through the tube (`05-ride-a.jpg`).
- Now: `levels/0-opening/ride.js` moves the camera behind four seedlings on the trolley.
- Add: the seedlings sway at each bend and lean towards the pointer as if it were the sun, and ribs of the tube pass with a soft whoosh each.
- Kind: animation and sound.
- Why: there is something to play with during the only long wait in the opening.
- Size: small.
- Risk: none.

**7. Planting that can be felt.**
- Moment: setting a seedling in its hole (`17-plant-done.jpg`).
- Now: `setIn` in `levels/0-opening/dome-part.js` slides it in with a soft sound, a small hop and a glug.
- Add: near the hole the roots dangle and reach down, the plant pops in with a suck of water and three drops fly up, and then the roots spread in the clear channel while the two top leaves open.
- Kind: animation and effect.
- Why: it is the first action in the game, it is done four times, and it should be worth doing four times.
- Size: small to medium.
- Risk: none.

**8. Dibber wakes up in the child's colour.**
- Moment: the child chooses a colour (`12-colour-coral.jpg`).
- Now: `paint` changes the band, the pennant and the trims at once and Dibber spins.
- Add: the colour sweeps round Dibber's band as it spins, flies off in a few drops that land on the pennant and on each person's collar, and each person looks down to see it.
- Kind: effect.
- Why: one choice reaches everybody in the picture.
- Size: small to medium.
- Risk: none.

### Greenhouse Tuner

**9. The dials reach the room while they turn.**
- Moment: turning a control (`25-set-to-4.jpg`).
- Now: `setCare` turns the dial smoothly and gives each control its own sound at each whole step. The water, the light and the heat take the new setting in whole steps.
- Add: all four answer continuously. The stream in the channel thickens and gurgles as the water dial turns, the lamp's glow spreads over the plants with a rising hum, the air above the heater ripples more, and feed drips faster from its bottle.
- Kind: interaction, effect and sound.
- Why: a dial that changes a whole room under the hand is a toy, and it is the main action of the level.
- Size: medium, because `dome.js` already has the flow, the lamp and the heater.
- Risk: none. The plants themselves should still wait for "Grow for ten sols".

**10. Growing that can be watched.**
- Moment: the ten sols of growth (`26-growing.jpg`).
- Now: `growTen` runs for eight seconds the first time and four on a repeat, the light passes over once for each sol, and the plants are redrawn larger as they go.
- Add: shoots push up with a small overshoot at each sunrise, leaves uncurl, flowers open with a soft pop, a bee visits each flower, and that flower swells into a fruit. Each pop has its own note, so a healthy rack makes a tune and a sick one makes only a few low notes.
- Kind: animation and sound.
- Why: this is the reward for every test, and it can be a different small show each time.
- Size: medium.
- Risk: the drawing of many leaves should be limited to the four plants in front.

**11. A bad result that is funny.**
- Moment: everything set to four (`27-all-4.jpg`).
- Now: the plants show signs such as brown roots and curled leaves, and the child clicks rings to read why.
- Add: extreme settings have extreme shows. Too much water makes the channel spill over the front and wets Yusuf's boots, too much heat makes the leaves fan themselves, too much light makes Yusuf put on dark glasses, and too much feed makes one plant burp a bubble.
- Kind: animation.
- Why: children will set everything to four on purpose, and that is good science if the result is worth seeing.
- Size: medium.
- Risk: the real signs on the plants must stay clear.

**12. Pull a leaf closer.**
- Moment: reading a plant (`29-note-leaves.jpg`).
- Now: a click on a ring opens a paper note.
- Add: the camera moves in on that part for as long as the note is open. The root is seen under water, the leaf turns over in the light, and a droplet runs along it.
- Kind: camera.
- Why: looking closely feels like being a plant doctor and shows the evidence at the size it deserves.
- Size: small to medium, because `Z.view` already moves the camera between racks.
- Risk: the ring's place must be recalculated during the move, as it is now.

**13. Two racks at their best.**
- Moment: both crops are healthy (`39-end.jpg`).
- Now: the camera draws back in two seconds, a tone plays, and Yusuf cheers.
- Add: before the cards come up, a breath of wind from the fans passes along both racks from left to right, every leaf turns over and shows its lighter side, and one ripe tomato drops into Yusuf's hand.
- Kind: animation and pacing.
- Why: a beat of beauty before the reading.
- Size: small to medium.
- Risk: none.

### Biggest Tomato Challenge

**14. The tomato swells before the eyes.**
- Moment: each try, and most of all the later ones (`49-try-2.jpg`).
- Now: `growTo` redraws the rack in seven steps and `bring` carries the new tomato to the bench.
- Add: the chosen tomato swells on the plant in throbs, each larger than the last. Its stalk bends, the other fruit are pushed aside, the rack creaks, and Leila steps back.
- Kind: animation and sound.
- Why: "how big can it get?" is the best question in the game, and the growing now happens mostly out of sight.
- Size: medium.
- Risk: none.

**15. A calliper that touches something soft.**
- Moment: measuring (`45-measure-0.jpg`).
- Now: `measure` slides the jaw exactly with the pointer and stops it dead when it touches, with a `tick2` sound.
- Add: the jaw resists in the last few pixels, the skin dimples and wobbles, and the figure flickers and settles with the wobble. The giant gives a deep quiver that travels right round it.
- Kind: interaction.
- Why: pressing on something soft is irresistible, and children will do it more than once.
- Size: small to medium.
- Risk: the same figure must always be the answer.

**16. The table gives way.**
- Moment: the giant is set down.
- Now: a creak or a stretch sound plays as it lands.
- Add: the trolley sinks on its wheels, dust and one loose pip jump, the calliper hops, and the camera gives a very small nod.
- Kind: animation, effect and camera.
- Why: weight is comedy.
- Size: small.
- Risk: the nod must be off when the device asks for less movement.

**17. Hold the cut a moment longer.**
- Moment: the giant is cut open (`54-cut.jpg`). This is the strongest moment in the game.
- Now: `cut` replaces the tomato with two halves, plays a splash, and spreads a puddle over 1.4 seconds.
- Add: everyone leans in and the sound drops away. Pilar's knife touches the skin, a crack runs round it, there is half a second of nothing, and then the halves fall, water rushes over the edge of the trolley in a sheet, plates float, and Leila lifts her feet.
- Kind: animation, effect and pacing.
- Why: anticipation makes the joke, and the emptiness of the big tomato is the lesson.
- Size: medium.
- Risk: none.

**18. Plates that fill with a tune.**
- Moment: a crate fills the plates (`62-sent-own.jpg`).
- Now: `fillPlates` hops each plate with the same `ring` sound.
- Add: each plate rings one step higher than the last. Three plates stop on an unfinished note, and twelve complete the tune, with a clatter of forks.
- Kind: sound.
- Why: the child hears that three is not enough before reading it.
- Size: small.
- Risk: none.

### Shortcut Spotter

**19. Shine a lamp to search.**
- Moment: searching the room at dawn (`71-search.jpg`).
- Now: small rings stand on about ten things from the start, and the child clicks them and reads.
- Add: Yusuf's torch belongs to the mouse. The room is dim, a warm circle follows the pointer, things glint when the light crosses them, and a ring appears only near the light. The first ring to press keeps its turning outline.
- Kind: interaction and light.
- Why: it becomes a detective scene, and the clutter of rings goes.
- Size: medium to large.
- Risk: the child must always know that there is something to click, so the logbook should stay lit.

**20. Play the night back.**
- Moment: opening a page of Dibber's logbook (`74-log-1.jpg`).
- Now: `openLog` shows a large paper drawing of what Dibber did, with a sentence.
- Add: a pale moonlit ghost of Dibber does it again in the scene. It snips the flowers and tips them in the bin, or opens the water wheel and looks round guiltily, while the chest figure jumps.
- Kind: animation.
- Why: the child catches Dibber in the act instead of reading about it.
- Size: large, because each kind of change needs its short film. The arm movements in `act` of level 2 can be reused.
- Risk: the ghost must not look as though it can be pressed.

**21. Tags that swing and stick.**
- Moment: hanging a "Shortcut" tag (`76-tag-1.jpg`).
- Now: `hang` shows the tag on the thing with a rustle and a tick.
- Add: the string loops itself round the thing, the tag swings to rest over a second, and the thing shivers as if it had been found out. A wrong tag slides off slowly and comes back like a paper plane.
- Kind: animation.
- Why: accusing the water wheel should be fun whichever way it goes.
- Size: small to medium.
- Risk: none.

**22. The big tag lands.**
- Moment: the "Reward hacking" tag is hung on the score card (`93-big.jpg`).
- Now: Dibber lifts its lid, sings and settles, and a sentence explains the name.
- Add: threads of light run from the big tag to each small tag, so that all the shortcuts are seen to come from the one card. Dibber follows each thread with its eye, and its chest figure rolls back to nothing with a sinking sound.
- Kind: effect and animation.
- Why: this is the largest idea in the game, shown in one picture.
- Size: medium.
- Risk: the threads must fade before the result.

### Reward Remix

**23. Beads that drop, bounce and count.**
- Moment: putting beads on the rods (`102-beads.jpg`).
- Now: `drop` lets the bead fall down the rod in a fifth of a second with a `bead` sound.
- Add: the bead spins down the rod, knocks against the one below and bounces twice, and the pitch rises with each bead on that rod. The card above grows a little with each bead, and the frame leans slightly to the heavier side.
- Kind: animation and sound.
- Why: the main action becomes an abacus that a child cannot leave alone, and "counts for more" is seen.
- Size: small.
- Risk: the lean must be slight so that the rods still take the beads.

**24. Two gardens racing.**
- Moment: running rack A and rack B (`106-run-b.jpg`).
- Now: `run` plays one rack for 5 seconds, or 2.5 on a repeat, with small pictures of Dibber's changes rising above it, and then four pieces of evidence appear.
- Add: when both rules exist, one press runs both racks side by side, with Dibber dashing between them and doing what each rule pays for.
- Kind: animation and interaction.
- Why: a race between two of the child's own ideas invites another try, and the difference is seen at the same moment.
- Size: medium.
- Risk: a new button would need words from the writer, and single runs must remain.

**25. Four ticks that finish something.**
- Moment: all four checks pass (`107-result-b.jpg`).
- Now: the marks appear, the win sound plays and Emeka cheers.
- Add: each tick lights its own card on the frame, and with the fourth the whole frame rings like four glasses, the plants on that rack burst into flower, and petals drift down.
- Kind: effect and sound.
- Why: it is the moment the child's own rule works.
- Size: small to medium.
- Risk: petals should be gone in two seconds.

### Harvest Trial

**26. Something to do while the sols pass.**
- Moment: sols 1 to 10 of the trial (`117-sol-9.jpg`).
- Now: `watch` runs a sol every one and a half seconds, and slows to two and a half between sols 10 and 20. The child may stop and look at things. Nothing goes wrong before sol 10.
- Add: small helpful acts during the calm. The child can catch the crates as they roll out and set them on the trolley, or turn a drooping leaf to the light. None of them changes the result.
- Kind: interaction.
- Why: the longest watch in the game becomes farm work, and the child is looking closely when the trouble starts.
- Size: medium.
- Risk: these must look like toys and not like tasks, and must stop when the trouble begins.

**27. The shortcut heard before it is seen.**
- Moment: Dibber opens the pipe to the drinking water at sol 12 (`118-sol-12.jpg`).
- Now: blue pulses run through the pipe, the drinking tank falls, and Pilar's bubble says that her tap is slow.
- Add: the pipe knocks and shudders as it fills, frost cracks off it, the sound of water moves from left to right, Pilar shakes the tap and looks into it, and the last drop hangs before it falls.
- Kind: sound, effect and animation.
- Why: the child notices and stops the sols for their own reason.
- Size: medium.
- Risk: sound must never be the only clue, and the pulses already show it.

**28. A wheel that must be turned.**
- Moment: closing the pipe's valve.
- Now: `valve` turns the wheel by itself in half a second after a click, with a squeak. A drag on the wheel does the same as a click.
- Add: the child drags the wheel round by hand. It is stiff, it squeaks at each quarter, the pulses in the pipe slow with it, and it shuts with a clunk that shakes the frost off. A click still closes it.
- Kind: interaction and sound.
- Why: stopping the leak with one's own hand is the heroic moment of the level.
- Size: small to medium.
- Risk: none.

**29. The table is served.**
- Moment: the end of a good trial (`134-end.jpg`).
- Now: the scene moves to the canteen, where evidence cards and marks are shown.
- Add: the last crate is followed in through the door, the lamps come up, and plates are passed from hand to hand along the table until everybody has one.
- Kind: animation and camera.
- Why: twelve full plates mean twelve people eating.
- Size: medium.
- Risk: evidence must still come before the marks.

### Storm Season

**30. Cards that knock on the hooks.**
- Moment: hanging four cards in order (`146-second-hang.jpg`).
- Now: `place` glides the card to its hook with a `wood` sound.
- Add: the card swings on its hook, the ones below it sway, and the higher the hook the deeper the knock. The person who asked for that card nods or folds their arms.
- Kind: animation and sound.
- Why: the order matters to four people, and they show it at once.
- Size: small to medium.
- Risk: a nod must mean "you heard me" and not "this is right".

**31. The wall of dust arrives.**
- Moment: the storm covers the window (`142-machine-wall.jpg` and `143-machine-storm-10.jpg`).
- Now: `run` moves the wall across the window in three seconds, streaks of dust run along the glass, and wind and dust sounds rise.
- Add: the cups on the table begin to tremble first. The light goes from peach to brown, the window rattles, sand hits it in handfuls, the lamps swing, and one person puts a hand on another's shoulder. The green glow of the dome is then the only bright thing outside.
- Kind: effect, sound and animation.
- Why: awe, and a reason to hope that the garden holds.
- Size: medium.
- Risk: it must be impressive and not frightening.

**32. Look through the window.**
- Moment: forty sols of storm (`153-needs-storm-10.jpg`).
- Now: the storm runs for thirty seconds the first time and fifteen after that. The plants are seen as small shapes far away through the glass.
- Add: a brass telescope stands on the sill. While the child holds the mouse on it, the picture shows the dome close up, with Dibber at work on whatever the top card pays for.
- Kind: interaction and camera.
- Why: thirty seconds of waiting become thirty seconds of finding out, and a second try looks different.
- Size: medium to large.
- Risk: the telescope can be pressed and so must be shown as pressable in the usual way.

**33. The morning after.**
- Moment: the storm ends and the plates are counted (`155-needs-marks.jpg`).
- Now: the dust clears in four seconds, the plates fill one at a time, and marks appear.
- Add: the sound stops, somebody wipes a circle on the dusty window, the small blue sun shines through it onto the table, and the plates fill in that light.
- Kind: effect and pacing.
- Why: relief is the reward of this level.
- Size: medium.
- Risk: none.

### Studio, closing and postcard

**34. Every plant has its own entrance.**
- Moment: setting something down in the studio (`157-invite.jpg`).
- Now: `drop` in `levels/7-greenhouse-studio/level.js` plays the plant's own note and lets it fall a short way in a fifth of a second.
- Add: the pot lands with a squash and a ring of soil, the plant shoots up from it with a wobble, and neighbours lean aside to make room. Because each plant already has its own note, a row that is swept with the mouse plays as a tune.
- Kind: animation, effect and interaction.
- Why: a garden that is also a musical instrument will be played with for the whole nine minutes.
- Size: small to medium.
- Risk: none.

**35. A growing show that depends on the mix.**
- Moment: pressing "Grow" (`158-grown.jpg`).
- Now: `growIt` grows everything over six seconds while Dibber moves about, and a varied garden ends in a small feast with a garland.
- Add: more endings that follow from what was planted. A garden of only flowers brings a cloud of bees, a tall rule grows a plant that pushes Dibber up its rail, a night garden glows, and mist with a low light makes a small rainbow.
- Kind: animation and effect.
- Why: the child changes something to see what happens next.
- Size: large in total, but each ending is a medium piece and can be added alone.
- Risk: no list of endings may be shown.

**36. The postcard arrives.**
- Moment: the reward (`172-postcard.jpg`).
- Now: `explorer/reveal.js` shows the sheet with the picture and the badge already in place.
- Add: the shared piece "The reward", described in section 4.
- Kind: animation and sound.
- Why: the largest reward of the hour should be watched arriving.
- Size: medium, once for every game.
- Risk: it must be the same for every child.

## 3. The ten that would change the game most

1. Proposal 9, dials that change the water, light, heat and feed continuously while they turn.
2. Proposal 10, growth that is a show with its own tune.
3. Proposal 17, a longer breath before the giant tomato falls open.
4. Proposal 20, a ghost of Dibber that acts out its logbook.
5. Proposal 19, searching by torchlight.
6. Proposal 1, plants that part and spring back under the pointer.
7. Proposal 23, beads that bounce, ring and weigh.
8. Proposal 26, farm work during the long trial.
9. Proposal 31, a storm that arrives with weight.
10. Proposal 34, a studio garden that lands, sprouts and can be played as an instrument.

## 4. Things that would suit a shared piece

- **Carrying**, with lag, tilt, a pull towards the right place and a squash on landing, as described in the Mars Base report.
- **Puffs and drops**, for soil, water, petals, steam and dust. This game has none that a level can simply call.
- **A rising row of notes**, so that anything counted out one at a time, such as plates, beads, crates or lamps, climbs a scale and finishes on a chord only when it is complete.
- **The reward**, in which the postcard turns over, the badge drops and settles, and the stamp then lands.
- **A look closer**, a camera move to whatever note is open and back again when it closes.
- **The answer to the pointer**, by material, with foliage as one of the materials.
- **A held breath**, a short dip of all sound and movement before a large result, so that every game can use the same pause.
