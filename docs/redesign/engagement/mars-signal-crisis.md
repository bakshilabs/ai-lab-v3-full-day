# Mars Signal Crisis: where the game can be made more engaging

Written on 31 December 2026. Nothing here has been built. The pictures named below come from the last complete set of pictures of this game, in `docs/redesign/concepts/mars-signal-crisis/game/pictures/play-sample-1280x720-20261228-051442/`. Files of code are given from `docs/redesign/concepts/mars-signal-crisis/`.

The game was also played on the built site today, in three runs, because the machine was very slow and the play script stopped twice. Every level was played to its end except the second road of Rover Rescue, which was played only as far as the gust and was judged from the older pictures and the code. No page errors appeared. The newest pictures, from Relay Repair to the closing, are in `game/pictures/small-faults-site/play-sample-1280x720-20261231-203214/`. This machine takes several seconds for each picture, so quick movements were judged from the code and not by eye, and nobody has listened to the sounds.

Where a proposal would need a new sentence for children, it says so, because only the writer may write it.

## 1. What the game feels like now

Mars Signal Crisis is the most mysterious of the Mars games, and following one strange message back through the night to a lonely old satellite is a very good story. Its strongest moment is Rover Rescue, where the child sends a message, sees it travel, and has to think about where the rover will be when it arrives. The test in Signal Chase, in which beads run out along the threads and each place chimes or sounds sour, is the other moment that makes a child lean forward. Its flattest stretches are False Orders, where six choices are followed by small drawn pictures one after another, and the end of every level, where a bubble and one button close the scene. The beads that carry every message are small and quiet, and success is always the same two short notes with nothing to see.

## 2. Proposals, level by level

### Every level

**1. Messages that feel alive.**
- Moment: any message in flight (`18-message-in-flight.jpg`).
- Now: a message is a small bead that slides along its beam at an even speed. `ping` in `ridge/ridge-sound.js` plays one note when it reaches a place.
- Add: the bead stretches a little as it leaves and squashes as it lands. It draws a short fading tail in its own colour, the beam brightens just behind it, and the mast that receives it gives one small sway.
- Kind: effect and animation.
- Why: the message is the hero of this game, and its journey should be a pleasure to follow each time.
- Size: medium, in one shared piece in `ridge/`, used by every level.
- Risk: eight beads at once must stay readable, so the tail must be short.

**2. A tune that the child makes.**
- Moment: every run of beads through several places (`13-result-1.jpg`).
- Now: `ping(step, { sour })` already plays a rising scale, and a wrong place plays sour.
- Add: when every place in a run is right, the last note is joined by the notes of the whole run as one soft chord. When one place is wrong the chord is missing exactly that note.
- Kind: sound.
- Why: the child hears that the network is complete, and a gap in the chord makes the child want to fill it.
- Size: small, in `ridge/ridge-sound.js`.
- Risk: the result must still be shown in the picture, because some rooms play without sound.

**3. Weight in carried things.**
- Moment: carrying the flag, the stamp, a field dish, a card or a check (`30-dish-held.jpg`).
- Now: each thing follows the pointer exactly, with no lag or tilt.
- Add: the flag streams behind, a card on the wire swings from its clip, the field dish nods on its leg, and each thing lands with a small squash and a puff of dust or a sway of the wire.
- Kind: interaction.
- Why: something is carried in five of the seven playable levels.
- Size: medium, as a shared piece.
- Risk: the point that decides where it lands must stay at the pointer.

**4. Success that can be seen.**
- Moment: every result with a tick (`14-result-2.jpg`).
- Now: a tick appears and two beeps play.
- Add: for half a second before the tick everything grows quiet and dim. Then a ring of light spreads out from the place the child put right, and each mast it passes lights its lamp in turn.
- Kind: effect.
- Why: the short wait makes the reward larger, and the light shows what the child's work has reached.
- Size: medium.
- Risk: the ring must not look like the rings that mark places the child can click, so it should be a wash of light on the ground and not a line.

**5. Machines that notice a passing message.**
- Moment: any quiet moment with Mop, a rover or a mast in view.
- Now: people and machines look at the pointer all the time (`alive` in `ridge/alive.js`), which already feels good.
- Add: when a bead passes overhead they look at the bead, and Mop's lamp blinks in the bead's colour.
- Kind: animation.
- Why: the settlement seems to listen, and a child's eye is led to the message.
- Size: small.
- Risk: none that matters.

**6. An answer to the pointer that depends on the material.**
- Moment: the pointer passing over anything that is not a button.
- Now: every toy gives the same nod of the same small size.
- Add: metal gives a faint ring, cloth flutters, dust shows a short trail where the pointer has been, and a lens glints.
- Kind: animation and sound.
- Why: the scene becomes worth exploring while Florence is speaking.
- Size: medium, once in `ridge/alive.js`.
- Risk: it must never use an outline or yellow, because those mean "click this".

### The opening

**7. The pots of colour should be a delight.**
- Moment: choosing the colour of the signal (`06-card.jpg`).
- Now: `colour` in `levels/0-opening/level.js` makes the pot hop.
- Add: the lid pops off, a drop of colour jumps from the pot to the flag, and the colour spreads across the cloth from that spot.
- Kind: animation and effect.
- Why: this is the child's own signal for the whole hour, so choosing it should feel like owning it.
- Size: medium.
- Risk: none that matters.

**8. The three shapes should sing.**
- Moment: drawing the three shapes on the board (`05-briefing.jpg` is just before it).
- Now: `shape` draws each with the sound of a pen.
- Add: give each shape its own note, so that the child's pattern is also a tune of three notes. The same tune then plays whenever the pattern is sent in Relay Repair and the Network Builder.
- Kind: sound and interaction.
- Why: children will try orders to hear the tunes, and will know their own signal later by ear.
- Size: small in the opening, medium to carry through the levels.
- Risk: the tune must never be needed to answer anything.

**9. Mop's first order.**
- Moment: clicking the card that sends Mop to sweep (`06-card.jpg`).
- Now: `order` flies a bead to the roof in one second and Mop sweeps.
- Add: Mop's head turns up as the bead lands, its lamp lights, it salutes with the brush, and a real curl of dust lifts from each stroke and leaves a clean stripe.
- Kind: animation and effect.
- Why: it teaches in two seconds that a machine obeys a message, which is the idea the whole story depends on.
- Size: medium.
- Risk: none that matters.

**10. The strange message needs a chill.**
- Moment: the white bead that nobody sent (`07-strange.jpg`).
- Now: `strange` sends a white bead to the mast, and Mop climbs into a box and shuts the lid. This is already funny.
- Add: just before it, the wind drops, the hum of the yard stops, and every face turns towards the mast. The white bead then arrives with three falling notes, which the child will hear again when Old Echo is found.
- Kind: sound, camera and pacing.
- Why: a small shiver makes a child want to know who sent it.
- Size: small.
- Risk: it must be curious and not frightening.

### Signal Chase

**11. Pull the tape.**
- Moment: reading a place's record (`12-side-by-side.jpg`).
- Now: `drawTape` rolls the tape into the tray by itself with a paper sound.
- Add: let the child also pull the tape by its end with the mouse, so that it clicks out line by line and curls when it is let go. A plain click still brings all of it.
- Kind: interaction.
- Why: pulling paper out of a machine is a toy in itself, and it slows the child down enough to read the times.
- Size: medium.
- Risk: the pull must be an extra and not a new thing to learn.

**12. The thread that is stretched.**
- Moment: following a line back to the place it came from (`13-result-1.jpg`).
- Now: `follow` drops a pin and draws a thread, and pointing at a line brightens the thread (`glowLine`).
- Add: the thread leaps from pin to pin, overshoots and trembles like a plucked string with one low note. Pointing at a thread plucks it again.
- Kind: animation and sound.
- Why: a board of pins and thread is what detectives have, and it should feel tight and real.
- Size: small to medium.
- Risk: none that matters.

**13. The circle that leads nowhere.**
- Moment: when the threads make a loop.
- Now: the loop is shown, the pins rock and a hum plays twice.
- Add: a small bead runs round and round the loop, a little faster each time, until the child looks for another way, and then rolls off the edge of the table with a comic bounce.
- Kind: animation.
- Why: the child sees why going round is no use, and laughs at it.
- Size: small.
- Risk: the bead must stop by itself after three turns.

**14. The test should build up.**
- Moment: "play it again" after planting the flag (`14-result-2.jpg`).
- Now: `play` spreads beads from the flag for five and a half seconds with a note at each place, and each lamp shows right or wrong.
- Add: let the beads go out in waves with a rising row of notes, let the count of places tick up as each lamp lights, and hold the last place for half a second before it answers. When all eleven are right, the whole table lifts its light and Rafi and the others lean in.
- Kind: animation, sound and pacing.
- Why: the wait before the last lamp is the best second in the level.
- Size: medium.
- Risk: the second try is played at double speed and must stay quick.

**15. Compare the first try with the second.**
- Moment: moving the flag and playing again (`13-result-1.jpg` and `14-result-2.jpg`).
- Now: earlier tries are kept as small pictures beside the band.
- Add: a new test leaves pale marks on the table where the last test failed, and each mark pops when the new test puts that place right.
- Kind: effect.
- Why: the child sees at once what changed, which makes a third try tempting.
- Size: medium.
- Risk: the marks must be faint and must clear when the test ends.

### Rover Rescue

**16. A ride that can be felt.**
- Moment: driving behind the rover (`17-strip-A.jpg`).
- Now: the rover drives on in real time (`Z.drive` in `levels/2-rover-rescue/scene.js`) with sixteen puffs of wheel dust.
- Add: the buggy's rail and dashboard rock gently with the ground, small stones tick against the metal, the shadow of a cloud of dust passes, and the rover's load jiggles.
- Kind: camera and sound.
- Why: the child sits in the passenger seat, and at present the seat is very still.
- Size: small.
- Risk: the picture must not sway much, because the order cards have to be read, and there must be no sway at all with reduced motion.

**17. The stamp should land hard.**
- Moment: dragging the stamp on to the order card (`18-message-in-flight.jpg`).
- Now: `drop` sets it down with a `stamp` sound.
- Add: the stamp presses down and squashes, the card dips on its board, the ink spreads for a tenth of a second, and one drop splashes.
- Kind: animation and effect.
- Why: this is the main action of the level and a stamp is a lovely thing to use.
- Size: small.
- Risk: none that matters.

**18. The meeting point.**
- Moment: the message in flight while the rover rolls on (`18-message-in-flight.jpg`).
- Now: the ring on the road shows where the rover will be, the bead travels, and the two meet.
- Add: as the bead comes close the music of the road thins to one held note, the ring on the road tightens, and when message and rover meet the rover brakes with a slide, a fan of dust and a nod.
- Kind: pacing, sound and effect.
- Why: this is the strongest idea in the game, and the moment of meeting should be the moment of joy.
- Size: medium.
- Risk: it must not hurry the child, so the change begins only after the message has been sent.

**19. The edge of the soft sand.**
- Moment: the rover reaches the sand because the plan came too late (`21-lost.jpg` shows the road).
- Now: the result shows sand, and `tow` pulls the rover out in three seconds.
- Add: the wheels spin, the sand flies up in two fans, the rover sinks slowly to its lamps and looks at the child, and the tow rope twangs before it pops free.
- Kind: animation, effect and sound.
- Why: a mistake that is funny to look at is a mistake that a child will happily make again.
- Size: medium.
- Risk: the rover must look foolish and not hurt.

**20. The gust.**
- Moment: dust knocks the road dish on North Mast (`20-gust.jpg`).
- Now: `gust` turns the dish and the beam goes down.
- Add: the gust can be seen coming across the plain as a low wall, the cards on the board flap, the passenger holds on to the helmet, and the beam flickers three times before it goes out.
- Kind: animation and effect.
- Why: something large happens to the child's plan, and it should feel large.
- Size: medium.
- Risk: the dust must clear before the child has to read.

**21. Kite passing over.**
- Moment: the satellite comes overhead (`23-kite.jpg`).
- Now: Kite crosses the sky and its label changes when it can be used.
- Add: a soft two-note call as it rises over the edge, a glint of sunlight on its wings, and a pale beam that sweeps along the ground ahead of it.
- Kind: effect and sound.
- Why: the child can see the chance coming and prepare a message for it.
- Size: small.
- Risk: it must feel like a bus that comes round again and never like a last chance.

### Relay Repair

**22. Dragging a beam from mast to mast.**
- Moment: joining two places with a field dish (`31-boards-2.jpg`).
- Now: a dashed line previews the beam (`Z.dash`), and a hopper flies the dish out in two seconds (`Z.carry`).
- Add: the preview behaves like elastic, humming higher as it stretches, and snaps with a spark when it reaches a place that can see it. A place that is hidden by a hill lets the line sag on the rock.
- Kind: interaction and sound.
- Why: the child can feel which places see each other instead of reading it.
- Size: medium.
- Risk: the hum must be soft, because the child will do this many times.

**23. The dish finds its partner.**
- Moment: the dish is set down (`30-dish-held.jpg`).
- Now: it turns with a `dish` sound and the beam is there.
- Add: the dish hunts left and right for a moment with a warbling tone, the tone steadies, and the beam grows from both ends and meets in the middle with a small flash.
- Kind: animation, effect and sound.
- Why: it is the same pleasure as tuning a radio, and the child has made the join.
- Size: small to medium.
- Risk: none that matters.

**24. The pattern comes out right.**
- Moment: sending the test pattern (`29-boards.jpg`).
- Now: the three shapes travel as beads for four seconds, and a wrong place shows a changed pattern with a sour note.
- Add: at each place the shapes pop up large for a moment above the roof. A right pattern does one small dance, and a wrong one tumbles in a heap.
- Kind: animation.
- Why: the child reads right and wrong from far away and can laugh at the wrong one.
- Size: medium.
- Risk: the picture already holds many small signs, so the pop must be short.

**25. The evening's queue.**
- Moment: eight seconds of messages through a busy mast (`33-lever.jpg`).
- Now: `runEvening` sends the beads, and waiting beads stand in a line.
- Add: the waiting beads shuffle, bump each other and look impatient, and a held emergency bead glows. When the child's new beam opens, the queue pours through with a run of quick notes.
- Kind: animation and sound.
- Why: a queue that suddenly clears is deeply satisfying.
- Size: medium.
- Risk: none that matters.

**26. The sick mast in the canyon.**
- Moment: looking at a mast through the round window (`32-canyon-off.jpg`).
- Now: the close view shows the mast, and the child can switch it off and on again (`mended`, `throughMast`).
- Add: let the child knock on the mast in the round window. A healthy one rings, and the sick one buzzes and throws a tired spark.
- Kind: interaction and sound.
- Why: it is a check the child does with a hand.
- Size: small.
- Risk: the picture must carry the same clue as the sound.

### False Orders

**27. The cards on the wire.**
- Moment: taking an order down (`44-lamp-two.jpg`).
- Now: six cards hang on a wire and are dragged to the lamp, where the rows of the route light one by one with notes.
- Add: the wire bounces when a card is unclipped and the neighbours swing. Under the lamp the paper glows, and the crest shines through it from behind.
- Kind: animation and effect.
- Why: it makes the room feel like a real night office, and the lamp feels like a detective's tool.
- Size: medium.
- Risk: the glow must not give away which orders are false.

**28. Let the child see what the choice did.**
- Moment: the results (`42-result-picture.jpg` and `48-door-dark.jpg`).
- Now: `show(n, k)` puts up a small drawn picture of each place for a second and a half, one after another.
- Add: play each result in the real window behind the desk. The Ice Well's lamp changes, a rover stops, or the Greenhouse goes dark, with the small picture kept for the record afterwards.
- Kind: animation and camera.
- Why: this is the flattest moment in the game, because the child has made six choices and then looks at a list.
- Size: large.
- Risk: the window is small and some places are not in view, so the camera may have to lean towards it.

**29. Carrying out the choices.**
- Moment: pressing the button that carries out the six choices.
- Now: the results begin at once.
- Add: a lever or a tube takes the cards away one by one with a clunk, the light on the desk narrows, and the first result waits for half a second.
- Kind: pacing and sound.
- Why: there is no moment of suspense now between the choice and the answer.
- Size: small.
- Risk: the second batch must go faster.

### Colony Blackout

**30. The levers.**
- Moment: setting a lever to one of three notches (`57-two-clips.jpg`).
- Now: a click or a drag moves it with a `lever` sound.
- Add: the lever resists and then drops into the notch with a clunk, its lamp and its small minder react, and the window outside answers with that service's lights.
- Kind: interaction, animation and sound.
- Why: the child moves these levers all night, and five heavy levers are a wonderful toy.
- Size: small to medium.
- Risk: a drag that resists must still be easy with a mouse pad.

**31. The night outside.**
- Moment: the sixty seconds of the night (`54-false-bead.jpg`).
- Now: beads arrive, minders react, and services dim or fail. From four o'clock dust passes the window in the first night.
- Add: let each service change the view. Warm windows breathe with the heating, pink light spills from the Greenhouse, shutters clatter down, and dust hisses on the glass. The room itself glows blue when the last lamp goes out.
- Kind: effect, animation and sound.
- Why: the child sits in front of a grand window, and most of the action is on small cards below it.
- Size: medium.
- Risk: the beads must stay the clearest thing in the window.

**32. Sleepy people and one owl of a machine.**
- Moment: quiet seconds between beads in the night.
- Now: the minders wait, and toys are switched off while the night runs.
- Add: Dalia sips from her mug, a minder nods off and starts awake when its bead comes, and small windows go out one after another as people go to bed.
- Kind: animation.
- Why: it gives the night warmth and humour without asking for anything.
- Size: small.
- Risk: it must never look like a sign that a service is failing.

**33. Dawn.**
- Moment: the end of the night, before the sheet (`58-sheet-tick.jpg`).
- Now: each service is ringed with notes for a second and a half, and then the sheet and the mark appear.
- Add: let the sky lighten first. The sunlight crosses the plain and touches each service in turn, and each one that ran all night answers with its own small sound until they play together.
- Kind: effect, sound and pacing.
- Why: after a tense minute the child deserves the sunrise before the marks.
- Size: medium.
- Risk: it adds a few seconds, so it should be shorter on a second night.

**34. A way to hold the night.**
- Moment: the first night (`54-false-bead.jpg`).
- Now: I found no "Pause" in `levels/5-colony-blackout/level.js`, although other timed levels of the Mars games have one.
- Add: the shared pause button, so that a child can stop, think and move a lever.
- Kind: interaction.
- Why: a child who can stop time dares to try more.
- Size: small, because `mars-chapter/shell/` already holds the piece.
- Risk: none that matters. The button already has its word elsewhere.

### The Rule at Dawn

**35. Listening to the sky.**
- Moment: turning the Big Dish to five rings (`62-look-kite.jpg`).
- Now: `look` turns the dish for three seconds with a `dish` sound, and then the finding is shown.
- Add: a soft hiss that clears into a voice of beeps as the dish comes on to its target, a round screen that sharpens at the same time, and a different small call for each object in the sky.
- Kind: sound and effect.
- Why: searching the sky by ear is the dream of this mission.
- Size: medium.
- Risk: the picture on the round screen must say the same as the sound.

**36. Meeting Old Echo.**
- Moment: the lost satellite is found (`63-echo-1.jpg`).
- Now: `echo` lets Old Echo drift, with three falling notes.
- Add: the camera leaves the ground and glides up close to the satellite for four seconds. It is dusty and dented, its lamp blinks slowly, and one bent wing lifts as if it were waving. Then the camera falls gently back to the plain.
- Kind: camera and animation.
- Why: the whole hour has led to this meeting, and it is seen now only as a small mark in a circle.
- Size: large.
- Risk: it needs a good model of the satellite and a sky that looks right close up.

**37. The gate at work.**
- Moment: eight orders meet the child's rule (`65-gate.jpg`).
- Now: the orders come to the gate one by one, and a false one is stopped.
- Add: a true order is waved through with a swing of the gate and a bright note. A false one bounces off with a rubbery sound, spins and drifts away as dust. The notes of the four true orders make the child's own tune from the opening.
- Kind: animation, effect and sound.
- Why: the child has built a machine, and seeing it work should be the reward.
- Size: medium.
- Risk: the pace must let the child see why each one was stopped.

**38. Sunrise over a safe network.**
- Moment: the plate is hung on the door (`68-on-the-door.jpg` and `69-end.jpg`).
- Now: `fix` hangs the plate, the camera pans and the sun rises.
- Add: the four bolts go in one after another with a rising note, the light runs along every beam from the door to the edge of the plain, and people come out and stretch.
- Kind: animation, effect and sound.
- Why: this is the ending of the story and it should fill the picture.
- Size: medium.
- Risk: none that matters.

### Network Builder and the closing

**39. Pieces that grow out of the ground.**
- Moment: placing a piece in free play (`72-network.jpg`).
- Now: `place` sets it down with a `stamp` sound, and a join hums.
- Add: the mast telescopes up in four clicks, a dome swells like a bubble, the dust jumps, and any neighbour in reach turns its dish towards the newcomer.
- Kind: animation, effect and sound.
- Why: this is the action the child will repeat most in nine minutes of building.
- Size: medium.
- Risk: it must take less than half a second, so that quick builders are not held up.

**40. A network that plays music.**
- Moment: signals running through the child's own network.
- Now: signals run with the colour and the tune the child chose (`levels/7-network-builder/net.js`).
- Add: give each kind of piece its own instrument, so that a signal that runs through several pieces plays a small piece of music, and a loop repeats it.
- Kind: sound and interaction.
- Why: children will build new networks only to hear them, which is the best kind of wanting another go.
- Size: medium.
- Risk: many signals at once become noise, so all the notes must come from one scale and only a few may sound together.

## 3. The ten that would change the game most

1. Proposal 1, messages that feel alive, because the message is in every scene of the game.
2. Proposal 18, the meeting point in Rover Rescue, because it lifts the best idea in the game.
3. Proposal 28, results that happen in the real window in False Orders, because it repairs the flattest moment.
4. Proposal 40, a network that plays music, because it gives free play a reason to go on.
5. Proposal 4, success that can be seen, because it changes every result.
6. Proposal 36, meeting Old Echo close up, because the story deserves its meeting.
7. Proposal 14, the test in Signal Chase that builds up to the last lamp.
8. Proposal 30, levers that are heavy and drop into their notches.
9. Proposal 8, the three shapes that sing, because the child's own tune can then return through the hour.
10. Proposal 3, weight in carried things, because it touches five levels.

## 4. Things that would suit a shared piece

- **Carrying (proposal 3).** Mars Base and Mars Farm need the same lag, tilt and landing.
- **Travelling light (proposals 1, 4 and 38).** A bead with a tail, a glow behind it and a wash of light would also serve the pulse through the chain in Mars Base and the tubes in Mars Mayor.
- **A rising row of notes with a closing chord (proposals 2, 14 and 37).** The same piece would suit every test in which several things are checked in turn.
- **A held breath before a result (proposals 4, 18 and 29).** This is half a second in which sound and light sink before the answer.
- **Puffs, fans and sprays of dust (proposals 9, 17, 19 and 39).** The chapter has no shared set of small particles.
- **The answer to the pointer by material (proposal 6).**
- **The end of a level (proposal 38).** Every level now ends with a bubble and one button, and a short move of the camera with a lasting change in the scene would suit all of them.
