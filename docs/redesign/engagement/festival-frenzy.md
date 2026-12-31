# Festival Frenzy: where it can be more engaging

These are proposals only. Nothing in the game has been changed.

Every picture named below is in `docs/redesign/concepts/festival-frenzy/game/pictures/small-faults-site/`. Every code file is in `docs/redesign/concepts/festival-frenzy/`. Movement and sound were judged from the code and from still pictures, because this machine has no graphics card and no loudspeaker.

## What the game feels like now

Festival Frenzy is bright, friendly and easy to follow, and its best idea is that the child's own choices visibly fill Tip's jars. Its strongest moment is the last one in the evening, when twelve drones draw the child's own emblem over the festival. Its flattest moment is Go Viral!, which is seen from one high, dark camera with most of the picture covered by buttons and labels. The main actions are correct but weightless: an act thrown off the stage slides flat, a card follows the mouse stiffly, and a small bob is the only cheer in the whole festival. The game about crowds, noise and excitement never lets the child feel a crowd.

## Proposals, level by level

### The opening

**1. The child fires the balloon's burner.** This is the flight over the meadow (`L0-a/L0/05-flight-8s.jpg`, `L0-a/L0/06-flight-15s.jpg`). Now `flightStep` in `levels/0-opening/level.js` carries the balloon along a fixed path, and the burner sounds only near the start. While the child holds the mouse button, a tongue of orange light should fill the inside of the balloon, the whoosh should play, and the balloon should rise by a tenth of its height and then sink softly back on to its path. The ride still arrives by itself if the child does nothing. A child enjoys it because the ride becomes theirs in the first ten seconds. This is an interaction of medium size. The risk is a child who does not notice it, so Florence may need one short sentence from the writer.

**2. The festival wakes as the balloon passes over it.** This is the end of the same flight (`L0-a/L0/07-flight-21s.jpg`). Now the ground below stays the same until the landing. As the balloon's shadow crosses each tent, its flags should spring up, its lamps should come on and one more instrument should be heard. The child would feel that the festival has been waiting for them. This is an effect and a sound of medium size. The risk is work for slow machines, so only the tents under the shadow should move.

**3. The landing has weight.** This is the arrival (`L0-a/L0/09-arrive-1.jpg`). Now `land()` in `levels/0-opening/level.js` sets the basket down smoothly. The basket should squash by a tenth, bounce once, push out a low ring of grass and dust, and make the nearest flags blow outwards. It is a satisfying full stop to the journey. This is a small animation. There is no real risk.

**4. Tip's jars sing.** This is the first look at the five jars (`L0-a/L0/14-tinks.jpg`). Now `meetTip()` tinks each jar with a white ring, and the jars in `ground/alive.js` answer a click with a sound only. Each jar should have its own note from low to high, should wobble on its shelf, and should make its marbles jump. A child will play a tune on them, which also teaches which jar is which before the jars matter. This is a small interaction and sound. The jars must not gain a yellow ring while they are only toys.

**5. The chosen emblem spreads like a wave.** This is the moment the child picks an emblem (`L0-a/L0/19-flying.jpg`). Now `fly()` changes the flags in three seconds with a flutter. Each flag should snap taut as its picture arrives, the flutter should rise in pitch along the line, and the last flag, nearest the camera, should crack like a sail. The child sees one choice travel across a whole place. This is a small animation and sound. There is no real risk.

**6. Marlo's stamp lands with a thump.** This is the clipboard moment (`L0-a/L0/20-stamp.jpg`). Now the mark appears with the stamp sound. The stamp should come down fast, the board should dip in Marlo's hand, and a little ink should squeeze out at the edge and dry. It is a small release after a choice. This is a small animation. There is no real risk.

**7. The things that only make a sound should also move.** These are the pond, the rope, the jars and the lookout, which can be seen in `L0-a/L0/29-result.jpg`. Now `ground/alive.js` gives them a sound and nothing else. The pond should send out rings from the exact point clicked, the rope should swing and shake its flags, and the person on the lookout should wave a flag back. A silent click feels broken, and so does a sound without a cause. This is a small animation. These toys must stay plain and must not cover a target.

### Swipe the Line-up

**8. Flinging an act has weight, speed and a landing.** This is the drag of the drummer (`L1-a/L1/04-fling-drummer.jpg`). Now `levels/1-swipe-the-line-up/level.js` moves the act flat along a line, with no lean and no memory of speed, and `leave()` gives a small bow and then walks the act off at the same pace however hard the child threw. The act should lean back against the pull, their feet should drag a line of dust, and their hat, instrument or hoop should swing behind. On letting go, the act should leave at the speed of the mouse, sliding off on their heels with arms wheeling after a gentle throw, and spinning away in a high arc with a rising whoosh after a hard one. They should land out of sight with a soft bump and a wave over the fence. This is the action the child does most often in the game, so it should be the most fun one. This is an animation and an interaction of large size. The risk is that it looks unkind to a performer, so the act must laugh and clearly enjoy it.

**9. "More like this" and "Not for me" feel different.** This is the first decision (`L1-a/L1/06-first-more.jpg`, `L1-a/L1/07-first-not.jpg`). Now both leave in the same way. On "More like this" the act should be caught by a front row of hands and carried off, with a cheer. On "Not for me" they should take a cheerful bow and cartwheel away, with a light drum tap. The child then sees what the choice meant without reading. This is an animation of medium size. It must not make "Not for me" look like a punishment.

**10. There is a crowd in front of the stage.** The stage is empty in front all through this level (`L1-a/L1/08-round1.jpg`). Now `ground/crowd.js` can fill places with people, but none are used here. Two rows of heads and shoulders should stand along the bottom of the picture, lean the way the act is being pulled, and gasp or clap on the letting go. It gives every throw an audience. This is an animation of medium size. The heads must stay below the two buttons and the act's face.

**11. A marble is born from the choice.** This is the marble reaching its jar (`L1-a/L1/08-round1.jpg`). Now `marble` drops it in with a tink. It should burst out of the act as they leave, curve through the air with a trail in the jar's colour, bounce off the rim once, and make the whole column of marbles jump. The child then sees that their choice became something Tip keeps, which is the idea of the level. This is a small effect. There is no real risk, because `flyIn` already gives the path.

**12. The fullest jar has its moment.** This is Tip saying it knows the child now (`L1-a/L1/12-jars.jpg`). Now the jars stand still while Florence speaks. The marbles in the fullest jar should swirl like a whirlpool, the jar should glow from inside, and Tip's eyes should take on that colour for a second. It makes the discovery feel earned and a little uncanny. This is an effect of medium size. The glow must last a second only, so that the jar does not look like something to press.

**13. The queue really forms.** This is the row of similar acts that Tip lines up (`L1-a/L1/13-queue.jpg`). Now `placeLine` puts them in their places. They should jog in from the side one after another, bump gently into the back of the one in front and make the whole line rock. A line of almost identical musicians rocking together is funny, and it shows the point. This is a small animation. There is no real risk.

**14. The far door opens on a surprise.** This is the moment the child calls in something different (`L1-a/L1/16-far-door.jpg`, `L1-a/L1/17-called-in.jpg`). Now `callIn` brings an act in through the door. The door should first rattle, a line of coloured light should show under it, and then it should fly open and the act should burst through with their own sound. Waiting half a second makes a surprise twice as good. This is a small animation. There is no real risk.

### For You Festival

**15. The child carries the real little place, not a flat picture.** This is the drag from the model to a slot (`L2-a/L2/19-dragging.jpg`). Now the block lifts by a small amount and a flat round picture follows the mouse exactly. The model stall itself should come up in the child's hand, swing by the speed of the mouse with its flag streaming, and cast a shadow on the meadow that shrinks as it rises. It feels like playing with a doll's house. This is an interaction of medium size, and it would use the shared carry piece named at the end. The model must stay small enough not to hide the slots.

**16. A good drop clicks home and the path lights up.** This is the drop into a slot (`L2-a/L2/20-dropped.jpg`) and the missed drop (`L2-a/L2/21-missed-drop.jpg`). Now there is a clack and the ribbon on the model is drawn again at once. The picture should squash into its slot, and the ribbon should run across the meadow from stop to stop like a lit fuse, with a tick at each one. The child watches the cause become an effect. This is a small effect. There is no real risk.

**17. The walk is felt in the visitor's body.** This is the long walk with Ines (`L2-a/L2/15-walk-ines-b.jpg`). Now `walkWith()` moves the visitor at one pace for about eight seconds and Florence says that it is a long way. Ines should walk more slowly, lean on her stick, fan herself, and drop on to a bench with a sigh of dust, while Tariq bounces and Wren skips when a stop suits them. The evidence then sits in the picture and not in the sentence. This is an animation of medium size. The movement must match the counted result.

**18. The best stop of a walk is a small party.** This is a stop that suits the visitor (`L2-a/L2/14-walk-ines-a.jpg`). Now the visitor's face changes. The place should answer, with noodles tossed high, a hoop landing on a peg or a string of lamps coming on, and the visitor should jump. The child looks forward to seeing what each place does. This is an animation of medium size, with one answer for each kind of place. The risk is too many at once, so only the stop being visited should move.

**19. The camera starts on the model and dives into it.** This is the step from the table to the walk (`L2-a/L2/20-dropped.jpg` to `L2-a/L2/22-walk-tariq-a.jpg`). Now one view is replaced by the other. The camera should swoop down to the model stall, the model should become the real place, and the festival's noise should rise. It is the pleasure of climbing into your own model. This is a camera move of medium size. It must take less than a second on repeats.

### The Bubble

**20. The bubble is alive to the mouse.** This is the first sight of Bo inside his bubble (`L3-a/L3/02-bubble.jpg`). Now a click makes a ripple and a pop, and otherwise the film is still. The film should bend towards the pointer as it comes near, carry sliding rainbow colours, and tremble after a click with rings that travel round it. Its ripple sound is switched off in the code at present (`snd.creak && 0` in `ripple()`) and should be replaced by a soft, wet wobble. Every child will want to poke it. This is an effect of medium size. The soap colours cost some drawing work, which the classroom machines can manage.

**21. The window in the bubble is blown open by the turning wheel.** This is the turn of the wheel (`L3-a/L3/10-turning.jpg`, `L3-a/L3/11-music-window.jpg`). Now each notch gives two clacks and the film grows by a small step, and then a window opens. The wheel should resist more as it nears each notch and then drop into it, and the film should stretch with a rising squeak until the window pops out as a smaller bubble with colour and music pouring through. The child feels pressure building and being let go. This is an animation and a sound of medium size. The wheel must still turn easily with a mouse.

**22. The hour inside the closed bubble looks and sounds shut in.** This is the first hour (`L3-a/L3/03-hour-closed.jpg`). Now `playHour` shows eight visits of just over a second each, and a visit without a smile is silent. With each repeated visit the colours should drain a little, the music should sound further away as if through a wall, and Bo's shoulders should drop. With an open window all of it should come back. The child then feels why the same thing again is dull. This is an effect and a sound of medium size. The faces and the count must stay clear, because they are the evidence.

**23. The first new thing Bo loves is a real event.** This is the hour after the window opens (`L3-a/L3/15-hour-music-making.jpg`, `L3-a/L3/19-hour-sport.jpg`). Now a smiling face is added to a hole in the tray. When Bo meets something new that he loves, time should slow for half a second, the camera should push in on his face, his eyes should grow wide, and he should leap with a shout while the film behind him flashes with that thing's colour. This is the moment a child would tell a friend about. This is an animation and a camera move of medium size. It should happen once in an hour and not eight times.

**24. The pieces of the tray land with a bounce.** This is the row of holes that fills (`L3-a/L3/19-hour-sport.jpg`). Now each face appears in its hole. Each should drop from Bo, spin on its edge like a coin and settle, with a higher note for each smile. It is a small rhythm that keeps the eye on the evidence. This is a small animation and sound. There is no real risk.

### Go Viral!

**25. The camera goes down to the crowd when something happens.** The whole level is seen from one high place (`L4-a/L4/16-counting.jpg`). Now there is one fixed camera in `levels/4-go-viral/level.js`. When the child holds a plan, the buttons should slide away, the camera should sweep down over the heads to Luna's stage, look at the crush or the comfortable crowd for two seconds, and then climb back for the count. This changes the level from a chart into a place. This is a camera move of medium size. The numbers must return at the end, because they are the evidence.

**26. The crowd surges while the slat is still in the hand.** This is the drag of a name up the board (`L4-a/L4/10-dragging.jpg`). Now the slat follows the mouse with a tick and the three hundred figures walk after it is dropped. As the slat passes each place, a stream of figures should already begin to turn their heads and lean that way, and on the drop they should pour across the meadow like sand. The child feels the power of the top place directly. This is an animation of medium size. Only their heads and lean should move before the drop, so that no result is shown early.

**27. The slats have weight.** This is the same drag (`L4-a/L4/10-dragging.jpg`). Now `slatDown` moves a flat yellow bar. It should be a wooden slat on hooks, tilt a little as it is pulled, push its neighbours aside with a wooden rattle, and drop on to its hooks with a double clack. A board like this is good to play with for its own sake. This is a small animation and sound. There is no real risk.

**28. Tip's megaphone is seen and heard.** These are the three loudness buttons (`L4-a/L4/11-desk.jpg`). Now each level shows pale rings. Tip's voice should roll out over the meadow as a wide ripple that shakes the flags as it passes, and each person it reaches should turn. The quiet setting should reach only the front few. The child sees that a louder voice moves more people. This is an effect of medium size. There is no real risk.

**29. The loop itself goes round.** This is the explanation of why a popular thing becomes more popular (`L4-a/L4/05-loop.jpg`). Now the arrows are drawn. Watching figures should run along the arrow, become a mark on the board, push the name up, and send out more figures, each turn being faster and higher in pitch until the child clicks it to stop. It is funny and a little alarming, which is right for this idea. This is an animation of medium size. It must stop by itself after three turns.

**30. The festival sounds as full as it is.** This is the count (`L4-a/L4/17-result-normal.jpg`, `L4-a/L4/21-result-room.jpg`). Now the murmur changes with the size of the crowd, and the cheer is a small bob in `ground/crowd.js`. A crushed crowd should sound muffled and restless, and the plan with room for everybody should bring a Mexican wave across the meadow with a cheer that travels from left to right. The best plan should sound like the best plan. This is an animation and a sound of medium size. The cheering sound would need a new recording that the owner approves.

### Fake Out

**31. Finding the odd thing is a proper discovery.** This is the hunt in the clip (`L5-a/L5/06-near-odd.jpg`, `L5-a/L5/07-odd-marked.jpg`). Now a click near enough gives a pop and a mark. While the mouse moves over the big screen, a round of brighter, sharper picture should follow it like a torch. On the right place the clip should stutter, tear along the odd thing for a moment, and freeze with a deep click. Searching with a light is a pleasure even before anything is found. This is an effect and an interaction of medium size. The torch must not tremble or brighten near the answer, or the hunt is over.

**32. The evidence is pinned, not placed.** This is the drag of a card to the notice (`L5-a/L5/16-dragging.jpg`, `L5-a/L5/17-notice.jpg`). Now a pale copy of the card follows the mouse stiffly. The card should hang from the pointer by one corner, swing as it moves, flatten as it nears a slot and be hit by a pin with a tock that shakes the notice. It makes the child feel like a detective at work. This is a small animation. It would use the shared carry piece.

**33. The child brings the stamp down.** This is "Stamp it and post it" (`L5-a/L5/20-posting.jpg`). Now a button is clicked and `postNotice` plays a thump. The child should press and hold to lift the heavy stamp, feel it shake at the top, and let go to slam it down. The big screens should jolt, the false clip should tear across, and the words of the notice should race from screen to screen across the festival. It is the most powerful thing the child does in the game and should feel like it. This is an interaction of medium size. One click must still work.

**34. The river of lanterns visibly turns round.** This is what happens after the notice (`L5-a/L5/21-result.jpg`). Now a stream of lanterns turns over six seconds, a long way off. The camera should rise a little so that the whole string of lights is seen heading for the river, and then the turn should run back along it from the front, person by person, with a swelling sound, until the stream flows to the real stage. A child would see that one true notice changed what hundreds of people did. This is a camera move and an effect of medium size. The number of people must stay on show.

### The finale and the studio

**35. The child sets the finale off, piece by piece.** This is Marlo's box (`L6-a/L6-show/01-game-start.jpg`). Now one press starts the drones, which draw the emblem in about eight seconds. The box should have three big switches in a row. The first lifts the drones with a rising hum, the second makes every lantern and wristband in the meadow pulse in time, and the third draws the emblem. Three presses with the crowd growing louder give anticipation, build-up and release. This is an interaction of medium size. The switches must light one at a time, so that the next press is plain.

**36. The emblem bursts into the sky.** This is the finished drawing (`L6-a/L6-show/03-game-show-done.jpg`). Now the emblem glows and friends cheer for two seconds. When the last line closes, the emblem should flash white, fall for a moment as thousands of sparks in the child's colour, and form again, while paper streamers rain on the crowd and light sweeps across the lifted faces. There are no fireworks, streamers or confetti anywhere in the game today, and this is the one place that has earned them. This is an effect of medium size. The burst must be soft and must not flash quickly, for children who are sensitive to flashing light.

**37. The whole crowd jumps.** This is the same moment (`L6-a/L6-show/03-game-show-done.jpg`). Now the cheer is a bob of a small height in `ground/crowd.js`. The front rows should jump with both arms up at slightly different times, children should be lifted on shoulders, and a wave should run to the back. The celebration then belongs to everybody the child has met. This is an animation of medium size, and it would serve proposals 9, 30 and 36 as well. There is no real risk.

**38. The finale has its own music.** Now the finale plays the same piece as Fake Out, quietly (`MUSIC` in `game/game.js`). The music should drop almost to nothing as the box is lifted and come back full with the third switch. The drummer from the opening should be the one who plays it in. Music that waits and then arrives gives children goose bumps. This is a sound of medium size. It needs either careful use of the pieces the owner has approved or a new recording from the owner.

**39. Moving a stand in the studio has bounce.** This is the creative play (`creative-1280-a/08-a-stand-lifted.jpg`, `creative-1280-a/09-stands-moved.jpg`). Now two stands swap in half a second with a whoosh. The stand should lift with its awning flapping, the other should hop out of its way, and both should land with a squash and a puff of dust. Visitors nearby should jump back and then look pleased. Rearranging the festival would be fun with no aim at all. This is a small animation. There is no real risk.

## The ten that would change the game most

1. Flinging an act with weight, speed and a landing (proposal 8).
2. The child sets off the finale and the emblem bursts into the sky (proposals 35 and 36).
3. A crowd that truly cheers, jumps and waves (proposal 37), because five other moments can use it.
4. The camera goes down to the crowd in Go Viral! (proposal 25).
5. The first new thing Bo loves is a real event (proposal 23).
6. The child lifts and slams the heavy stamp (proposal 33).
7. The bubble bends to the mouse and its window is blown open (proposals 20 and 21).
8. A crowd stands in front of the stage and reacts to each throw (proposal 10).
9. The crowd leans and pours while a slat is in the hand (proposal 26).
10. The child carries the real little stall and the path runs from stop to stop (proposals 15 and 16).

## Things that would suit a shared piece

- A **carry** piece would give everything dragged a weight, a tilt that follows the speed of the mouse, a shadow, a snap into place and a graceful miss. Proposals 8, 15, 27, 32 and 39 would use it.
- A **cheering crowd** would offer clapping, jumping, a travelling wave and a lean towards something. Proposals 9, 10, 30 and 37 would use it.
- A **burst** would throw out a chosen material, such as sparks, paper streamers or petals, in three sizes, and would settle by itself. Proposals 3, 11 and 36 would use it. Operation Surprise already has a confetti function (`levels/6-surprise/core.js`) that could be its beginning.
- A **camera moment** would push in, hold, slow time briefly and return, with one line of code in a level. Proposals 19, 23, 25 and 34 would use it.
- A **press and release** control would let a child hold, feel the strain and let go, with one click always working too. Proposals 1, 33 and 35 would use it.
- A **living hover** would make things turn, bend or look towards the mouse without looking like buttons. Proposals 4, 7 and 20 would use it.
