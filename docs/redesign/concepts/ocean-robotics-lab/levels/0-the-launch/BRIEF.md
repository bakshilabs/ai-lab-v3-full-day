# Level 0: The Launch (the opening)

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Sentences are named by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names of buttons. About 2 minutes. It has no discoveries.

## What this level is for

The child arrives, meets the crew and Puffin, gives Puffin a stripe in a colour of their own, lowers it into the sea with their own hand, and rides down beside it. By the end the child wants to fly it.

## Place, camera, time and light

- **The back deck of the Tern at 06:10.** A low pink and pale gold sun to the left, long soft shadows, the deck wet and reflecting the sky, a slow swell that tilts the horizon by one degree. A flag flaps. The control room's clock above its door shows 06:10 in figures.
- **Puffin** hangs from the A-frame crane in the middle of the picture, 300 pixels wide, dripping. Its lamps are off.
- **Mele** stands at the crane's control post on the left, Callum and Ama on the right by the rail, each with a face at least 220 pixels high in the first view.
- **The camera** starts at eye height on the deck, 5 metres from Puffin. It moves three times, each time with purpose, and never while the child holds anything.

## The arrangement in the picture of 1280 by 530

- Mele and the crane's post take 40 to 330 across. The post has one large lever with a yellow handle at 250 across and 330 down.
- Puffin hangs from 480 to 800 across and 120 to 380 down.
- Callum and Ama stand from 880 to 1240 across.
- The five colour pots stand in a row on a crate at Puffin's feet, from 440 to 840 across and 420 to 500 down, each 64 pixels wide and 16 apart.

## Step by step

1. **The title.** The joined game calls `offerStartHere()` and then `titleBeat()` with the cover picture and "Start". This level's scene is not built until "Start" is pressed.
2. **`deck`.** The camera rises from the deck boards to the first view over two seconds while the arrival music plays. Pages `told-1` and `told-2` in Florence's band: who the crew are (W-O1, with a teal ring on each person in turn) and what Puffin is (W-O2, ring on Puffin). "Next".
3. **`brief`.** The shared briefing card with the record's briefing (W-O3) and its speaker. The card covers neither Puffin nor the pots. Its button closes it.
4. **`colour`.** Florence asks for a colour for Puffin's stripe (W-O4). The five pots are yellow-ringed and none has the turning outline, because it is the child's own choice. The colours are sea green `#1f9e98`, violet `#7a5cc7`, magenta `#d2488a`, sky blue `#3b8fe0` and white. A click paints the stripe on the float pack with a wet brush stroke that runs along it in half a second, and the small pennant on the tether changes too. The child may change it as often as they like; [that one] (W-O5) keeps it.
5. **`lower`.** Mele's bubble asks the child to take the crane's lever (W-O6). The lever has the turning outline. It is picked up with a click and pulled down; Puffin goes down at the lever's speed, the winch sound follows the lever, and the crane's arm swings out over the side over the first third of the pull. If the child lets go, Puffin stops and sways. At the bottom of the pull Puffin touches the water.
6. **`under`.** The camera goes over the side and under with Puffin in one move of three seconds. As it passes the surface the music and deck sounds are muffled and the sea's hum comes in. The camera then rides down the tether beside Puffin for eight seconds: the hull and the bright window of the surface shrink overhead, light shafts thin out, specks stream upward, and the water goes from bright teal to deep blue. A depth figure on the picture counts in metres from 0 to 50. Florence's sentence (W-O7) is in her band for the whole ride.
7. **`lamps`.** At the cage, Puffin stops. Two seconds with no music. Then the lamps click on, and where the beams reach the top terrace of Saddle Rise, coral colour appears for the first time. Mele's voice comes through the small speaker as a bubble in her round window (W-O8). The story button [go to the control room] (W-O9) has the turning outline.

## Raising the level here

- **Visual:** the wet deck with reflections and a real dawn; the surface seen from both sides; the full six layers of water on the ride; the first colour in the lamps.
- **Interactive:** the child's own hand lowers Puffin, at the hand's speed, with the weight of the sway when it stops.
- **Effects:** the brush stroke of colour; drips from Puffin; the splash; the lamp reveal.
- **Experience:** one unbroken move from the sunny deck to the dark blue. This is the arrival that makes the child want the job.
- **Sound and music:** deck air and the arrival music; the winch following the lever; the splash and the muffling; two seconds of nothing but the sea's hum; the lamp click.

## The record

`mark: { colour }`. Ready-made: sea green. The level also sets the tether pennant and the stripe for every later level.

## Pictures to prove it

At both sizes: the first view with all three faces; the briefing card; the pots with the stripe half painted; the lever half pulled with Puffin over the side; three pictures of the ride at 5, 25 and 45 metres; the lamps on. With the sound off the ride must still read: the depth figure and the fading light tell it.

## Finished when

Every face is at least 220 pixels high in the first view; the briefing card covers neither Puffin nor a pot; Puffin moves only as the lever moves; the picture at 45 metres is blue and not black; colour appears only inside the beams; Florence's band is never empty; the careless mouse run does not stick.
