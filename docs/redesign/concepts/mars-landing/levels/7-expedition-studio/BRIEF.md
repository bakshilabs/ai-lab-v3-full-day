# Part 7: Mars Expedition Studio, the creative exploration

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads is listed in `../../WORDS-NEEDED.md` under the numbers given here and comes from the writer. A name in square brackets is a working name for a button and is not its label. About 9 minutes, and as long or as short as the child likes. Port 9428. Checked on 22 December 2026 against `docs/redesign/MARS-REVISION-BRIEF.md`: this part already follows the record's approved direction and is unchanged, except that the record's "Replay Mission" is named below.

## What this part is for

This is the specification's approved creative direction for game 14. After the landing the child explores country that nobody has seen, with the rover Dawdle, finds things worth looking at, takes photographs of them and keeps them in a small album. It is a change of pace after a tense hour: slow, open, quiet and the child's own. Nothing is asked, nothing is marked, nothing is counted, there are no discoveries and no badge, and the child may leave at any moment.

Everything found here is made up for the story. Nothing in the picture or in the words suggests that real machines or living things were on Mars before.

The specification's rule that nothing is driven concerns game 11. Here the rover is the approved activity, and the child drives it by clicking where it should go.

## Place, camera, time and light

- **The expedition country** is a piece of Copper Basin 3 kilometres across, south and west of the landing place, built once in `basin/layout.js` and the same for every child, whichever place they landed at: the story is that Dawdle drives there overnight, and the part opens with Dawdle already inside the country, 470 metres south of its northern edge and 120 metres east of its middle line, east of the old weather mast and facing west, with Petrel small on the skyline to the north-east (changed by `basin/ANSWERS.md`, 22 December 2026, so that at least three things show on the skyline in the first picture).
- **The camera** follows Dawdle from behind and above, eight paces back, at the height of a tall adult. Dawdle fills about 12 per cent of the picture's width, in the lower middle. The camera turns smoothly with Dawdle and never by more than 40 degrees in a second. The child can turn the view round Dawdle by dragging the picture left or right with the mouse held down, or with two small yellow arrow buttons at the picture's lower corners; both do the same.
- **The light** is the child's choice of three, on a sun dial of three yellow buttons at the right of the band: morning (long shadows to the west, clear pink air), afternoon (the light of the landing) and sunset (grey-rose sky with the blue glow round the small white sun). A change takes two seconds, and the shadows swing as it happens.

## What is in the country

Nine things are worth finding. Each can be seen from far off as a shape on the skyline, so that the child steers by curiosity and not by a list.

| Thing | Where | What it is | What it does when Dawdle comes within ten paces |
|---|---|---|---|
| Glitter Bank | North-west | A low bank of blue-green crystal blocks | The crystals catch the sun and throw small moving lights on the ground |
| Table Rock's cave | South-west | A flat-topped hill with a dark doorway | Dawdle's two lamps come on and show striped rock layers inside; Dawdle can drive in ten paces |
| High Step | East, on Longridge | A ledge reached by a ramp | The whole basin opens out below, with Petrel, the crates and every beacon |
| The crater's lip | North | The rim of a small bowl crater | A clear view down into the bowl, with a round shadow that moves with the light |
| Old Dusty | South, in the Ribbon | A small old research rover, half buried, with one solar panel showing | Dawdle's arm brushes the panel clean and a single tiny lamp on Old Dusty blinks once |
| The old weather mast | Middle | A leaning mast with three cups that still turn | The cups spin faster and a faint chime sounds |
| The marble field | South-east | A flat stretch scattered with hundreds of small round blue-grey pebbles | The pebbles roll aside from Dawdle's wheels and leave a track |
| The dust devil | Wanders | A small, slow, pale whirl | It circles Dawdle once and wanders on |
| A Bouncer of the child's own | Where `layout.js` puts the one that stopped furthest from its flag, or, if none rolled away, at the middle of the south edge | One of the child's Bouncers, in the child's colour, its beacon still blinking | It blinks faster, as if pleased |

Old Dusty and the weather mast are the "fictional research technology" of the specification, and they are plainly old equipment of an earlier pretend expedition in this story: white paint, a teal band, the same style as Petrel.

The ground between them is varied: ripples, a dry channel to follow, slabs, a field of dark stripes, low dunes. Dawdle cannot fall, tip or get stuck: where the ground is too steep it simply turns along it, and `layout.js` marks every square as drivable or not.

## What the child does

1. **The opening** (`?at=open`). Dawdle sits at the edge of the country with its pennant up. Noor stands beside it with a hand on its mast and then steps back. Florence W7.1 (this is yours to explore; click the ground and Dawdle will drive there). There are no instruction pages. A drawn pointer (`ghost()`) clicks the ground once ahead of Dawdle and fades. Nothing else is said until the child has driven once.
2. **Driving.** A click anywhere on drivable ground sets a small teal marker there and a dotted line to it, and Dawdle drives to it at a walking pace, turning smoothly and leaving wheel tracks that stay for the whole expedition. A new click at any time changes where it is going. A click on ground Dawdle cannot reach gets a marker on the nearest place it can. The whole ground is not ringed in yellow, because that would make the whole picture yellow: the pointer becomes a hand over drivable ground, and this is the one place in the game where the thing to click is a place and not a marked object. The builder notes this in `NOTES.md` as an agreed exception.
3. **[Camera]** (W7.2) is a large round yellow button with a drawing of a camera at the right of the band. On the press the picture becomes Dawdle's own view from its mast, at a child's eye height, inside a white photograph frame with rounded corners that fills the picture from 12 to 88 per cent of the width and 8 to 92 per cent of the height. Moving the mouse turns the view up to 60 degrees to either side and 25 degrees up or down. Two small yellow buttons at the frame's lower edge make the view nearer and wider, in three steps.
4. **[Take the photograph]** (W7.3) is the large round yellow button at the frame's lower middle, with the turning outline. On the press the picture flashes pale for a tenth of a second (once, gently, never a strobe), a shutter clicks, and the photograph flies as a small card to the album button. [Back to driving] (W7.4) stands beside it.
5. **[Album]** (W7.5) is a yellow button with a drawing of a book, at the right of the band beside [Camera]. It opens the album over the picture as a paper book with twelve corners, three rows of four. Each photograph is shown as a small print. A click on a print shows it large with two buttons: [Take it out] (W7.6), which asks once before removing it (W7.7 with "Yes" and "No" from the writer, W7.8 and W7.9), and [Close] (W7.10). When twelve corners are full, [Take the photograph] is replaced by Florence's sentence W7.11 (the album is full; take one out if you want to add another), and nothing is lost.
6. **Florence** speaks only when something happens, and never to steer: one sentence the first time Dawdle comes within ten paces of each of the nine things, which says what the thing is and nothing more (W7.12 to W7.20); one sentence after the first photograph (W7.21); and one sentence if the child has not clicked for forty seconds, which names something on the skyline (W7.22, chosen from the things not yet visited, by which is nearest). Her band is otherwise her last sentence, not empty.
7. **The optional invitation.** The specification allows an optional challenge only where it suits. Here it is the album's own empty corners and one sentence on its first page, W7.23 (an invitation to fill the album with the things the child most wants to show someone). There is no list of things to find, no tick beside anything found and no count.
8. **Leaving.** [Back to Petrel] (W7.24) stands at the left of the band's buttons all the time. On the press Dawdle turns for home, the picture fades through the sunset, and the closing opens. Leaving asks nothing and loses nothing. The round map button in the corner also leaves, to the Landing Chart.
9. **Starting again.** On the album's last page stands [Start the expedition again] (W7.25). It asks once (W7.26), and on "Yes" it empties the album, wipes the wheel tracks and puts Dawdle back at the edge. It touches nothing else in the game.

## Saving

After every change the creative world is written to `marslanding.creative.v1`, apart from the mission's record, its discoveries and its finished parts: Dawdle's place and heading, the wheel tracks as a list of points, the light, which of the nine things have been visited, and the album.

A photograph is saved as the view it was taken from (Dawdle's place, the direction and tilt of the view, the step of nearness, the light and which things had already answered), not as a picture, and it is drawn again from that when the album opens. This keeps the saved world small. If drawing twelve small prints is too slow on the day, the builder keeps each print as a small picture of at most 320 by 180 instead and says so in `NOTES.md`.

When the child comes back, by the creative sign on the Landing Chart or by "Continue Creating", the expedition is as it was left. "Replay Mission" and "Start a new game" on the chart do not touch it.

## Where things sit

- The band, from the left: Florence, her sentence, then [Back to Petrel], the sun dial's three buttons, [Camera] and [Album]. That is six pressable things in the band, which is more than the three that the clutter rule allows for a level; they are allowed here because this is a studio and the picture itself holds no buttons except the two corner arrows. The builder pictures the band at 1280 by 720 to prove the six fit without their words being shortened, and if they do not, the sun dial folds into one button that opens the three.
- The discovery glass is hidden (`glass(D, { show: false })`).
- The two arrow buttons sit at 3 and 97 per cent of the width and 88 per cent of the height.
- The top left corner holds the map button and nothing else.

## What can never happen here

No discovery is earned. No badge, tick, count, timer or score exists. Florence never says how many things there are, how many are left or that anything was missed. Nothing here changes the postcard, the stamp, the debrief or the questions.

## The record

Only `marslanding.creative.v1`, as above. The mission's record gains nothing but `creative.opened: true`, which the closing does not read.

## Sounds

Dawdle's small electric hum, rising a little uphill; gravel under six wheels; the thin wind, different at each time of day; a tiny chime for each of the nine things; the shutter; pages turning. The brightest of the owner's pieces of music plays quietly, and falls quieter still at sunset.

## The sample path for `play.mjs`

Click three places to drive to the weather mast; [Camera]; turn the view; [Take the photograph]; [Back to driving]; set the light to sunset; drive to High Step; take a second photograph; [Album]; open the first print; [Take it out], "Yes"; [Close]; reload the page and check that Dawdle, the tracks, the light and the one photograph are as they were; [Back to Petrel]. With `--reset`: [Start the expedition again], "Yes".

## Names for `?at=`

`open`, `drive`, `camera`, `album`, `album-full`, `print`, `reset`, and `thing=<name>` to stand Dawdle ten paces from one of the nine things. `?light=morning`, `afternoon` or `sunset`.

## Finished when

- Each of the nine things is pictured from Dawdle's mast in each of the three lights, at both screen sizes, and each is a picture a child would want to take.
- At sunset the sky round the sun is blue and the rest is grey-rose, and nothing in the sky reads as yellow.
- Dawdle cannot be driven anywhere it cannot leave. A script clicks 500 random places and Dawdle is still moving freely at the end.
- The view never turns faster than 40 degrees in a second, and the camera never passes through the ground or a rock.
- A reload brings back the whole expedition. "Start a new game" on the chart leaves it alone. [Start the expedition again] clears only it.
- No word, mark or count anywhere says how many things there are.
- The band's buttons fit at 1280 by 720 with their words whole.
- Nothing in the country looks like the remains of anything alive, and Old Dusty and the mast look like equipment of the same kind as Petrel.
- The play script runs both paths to the end.

## The three things most likely to go wrong

1. The country is flat and empty, and the child sees nothing to drive towards. From Dawdle's first place at least three of the nine things must stand on the skyline, and from every one of the nine at least two others must be in sight.
2. Driving is slow and the nine minutes pass on the way to the first thing. No two neighbouring things are more than fifty seconds' drive apart, and Dawdle's pace doubles while the mouse button is held down on the ground ahead of it.
3. The drag that turns the view is taken for a click that sends Dawdle away. A press that moves more than eight pixels before it is let go is a turn and never a drive.
