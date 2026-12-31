# Level 6: Opening Day (the final challenge)

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` and come from the writer. Names in square brackets are working names of buttons. About 6 minutes. Port 9627.

## What this level is for

It is Opening Day. The hall is louder and sunnier than it ever was in a test, and the first six visitors are inside. Three things arise that no test showed, each belonging to something the child already knows how to handle: the sun washes out Tack's dots under the star stop, the noise of the crowd makes Nod unsure, and a new visitor meets a barrier nobody had met. The child answers each with the hand actions of the earlier levels. Then the child reads the first visitors' notes, makes one improvement, proves it with the second session, and opens the doors to the town.

Nothing new is taught here. It is the high point of the hour in light, crowd, sound and music.

The record: "Launch a short immersive learning experience that has a clear route, reliable interactions and at least two accessible ways to take part. The child must use simulated visitor feedback to make and verify one improvement."

## Place, camera, time and light

- **The hall on a bright morning.** The tall doors stand open on a sunlit street with a queue. Bunting hangs from the Gallery. Hard white sun comes through the skylights, and under the middle skylight, whose blind Tunde has opened for the day, a bright patch of glare lies on the floor.
- **The fly-through.** The level opens with the camera flying the child's own route once, at the height of a visitor's eyes, from the Gate past each stop to the Way Out, in 12 seconds, in one eased move. A child who has seen it can skip it.
- **The hall view.** The camera then settles at the south side of the hall, 3 units up, looking across the whole Stage with the doors at the left and the Gallery at the right. People are 60 to 90 pixels tall. The Gallery glass of level 5 stands at the upper left of the Stage and shows, at 150 pixels, whoever the pointer is nearest to.
- **The close views.** When something arises, a call marker stands at its place. A click on it glides the camera there in 1.5 seconds, to the view in which that kind of thing was handled before: beside the stop and its pin, as in level 2; at Nod's stand, as in level 3; or beside the visitor, as in level 4. [back to the hall] returns. The camera never moves while the child holds anything.

## What is alive before the child does anything

The queue in the street shuffles and points. Bunting stirs. The glare patch creeps. The six first visitors move through the world. Tunde hurries about with a cable; Marisol greets people at the Gate. Biscuit wears a paper hat. The world is at its fullest: every piece playing, every tool lit.

## The arrangement in the picture of 1280 by 524 (the hall view)

- The Stage: 210 to 950 across, 120 to 440 down. The doors and the queue: 0 to 200 across.
- The Gallery glass: a circle from 225 to 375 across and 100 to 250 down.
- **The three launch lamps** are real lamps on a beam above the Gate, at about 250 to 400 across and 260 to 300 down in this view, each with its small picture: a route, a hand with a spark, and two doors. A lamp is teal when its check is met and dim when it is not. They cannot be pressed.
- **A call marker** is a yellow raised ring 72 pixels across at the place of the thing, with a small picture of it, and it is the only thing with the turning outline while it stands.
- The evidence column, 980 to 1270 across: the day's digital clock as large white figures from 100 to 150 down; the session strip from 165 to 330, one row for each session with its three figures; the line of notes from 345 to 500 after the first session.
- The tray: "Pause", [back to the hall] in a close view, [second session], [open the doors], and the story button at the right end.

## The numbers, in `studio/day-model.js`

- **The clock** shows figures and starts at 10:00. One second of play is ten seconds of the day. The first session runs from 10:00 to 10:15, which is 90 seconds of play. The clock runs in the close views too, and stops only for "Pause" and at the held places.
- **The six** are Lena, Grandpa Emrys, Jun, Hamza, Ottilie and Odile. They walk the child's world by `crowd-model.js`, with the hall's noise at 0.75.
- **10:02, the glare.** The patch reaches the star stop. Tack's dots under it fade to 3, its roots thin, and it slides from its place by up to 70 centimetres on its thread. While it is off its place nobody can use it. Two things put it right, and they leave different marks: pulling the blind's cord, which takes the glare away, darkens the hall a little and makes the whole world glow more strongly; or carrying the stop's pin on to the anchor mat, a patterned mat with 40 dots that Tunde lays beside it, which holds in any light and stays on the floor.
- **10:05, the noise.** Grandpa Emrys asks for the weather by its word. What happens is decided by the child's own controls from level 3, by `nod-model.js`, at noise 0.75. If the controls end with the right thing, by recognition or by the button post, no call marker stands; Florence states what happened, and the reliable lamp stays teal. If they end with the wrong thing or with waiting, a call marker stands at Nod, and in the close view the child may move the lever, change a word tile or change a movement, as in level 3.
- **10:08, the new visitor.** Odile, who listens instead of looking, comes to the hands stop. Nothing there tells her by sound where the things to catch are, and she stops. A second speaker hangs on the trolley for the day, with the other tools. The speaker helps; the low button and the one-hand lever do not.
- **Left alone,** each of the three costs figures and nothing else: visitors who cannot use the star stop, seconds of waiting, question marks.
- **The three figures of a session** are those of level 5: visitors who used the star stop, out of 6; seconds of waiting; question marks.
- **The three launch lamps.** Route: in the latest session nobody made a lost loop and at least 5 of 6 used the star stop. Reliable: at the end of the latest session the star stop is on its place and no wrong action ran. Two ways: the star stop can be used in at least two ways, by `access-model.js`.
- **The second session** runs from 10:20 to 10:35 at twice the speed, with the glare, the noise and Odile as they then stand.

**Results that must come out** (`model-check.mjs`): with the ready-made record and nothing answered, the first session has at most 2 of 6 at the star stop and the reliable lamp is dim; with the blind pulled or the pin on the mat before 10:04, at least 5 of 6 use the star stop; the ready-made controls end Grandpa Emrys's request with the right thing by the button post, and Tunde's first controls end it with the lift; the speaker lets Odile use the hands stop; with all three answered and one helpful change, all three lamps are teal after the second session; and a child who answers nothing can still open the doors.

## Step by step

1. **`fly`.** The fly-through. Florence's sentence (W-OD1) stays in her band throughout.
2. **Page `told-1`, held.** Florence (W-OD2) states that every test so far was made in a quiet hall under lamps, and that today the hall is full of sun and voices. Marisol's bubble (W-OD3) says that the first six tickets are in. [start the morning] (W-OD4) has the outline.
3. **`session-1`.** The clock runs. The six walk; ribbons, pools and question marks draw as in level 5. The music is the main tune at full size.
4. **`glare`, at 10:02.** The glare reaches the star stop: a thin bright ringing, the dots washing out, the stop sliding on its thread. A call marker stands there. In the close view the blind's cord hangs at the right, a real cord with a wooden toggle on a yellow plate, and Tunde unrolls the anchor mat on the floor at the left with a slap; the stop's pin carries a yellow ring. The child either drags the toggle down, at which the blind runs across the skylight with a rattle and the hall's light softens, or drags the pin on to the mat, where its roots catch on forty dots. Neither has the outline. The stop returns along its thread to its ghost and holds. Florence states what Tack now has (W-OD5 or W-OD6).
5. **`noise`, at 10:05.** As the numbers give. If no marker stands, Florence's held sentence (W-OD7) states that Nod was not sure, that the button rose, and that Grandpa Emrys pressed it. If a marker stands, the close view is Nod's stand with the lever, the word tiles and the jointed figure on a small folding bench, and Grandpa Emrys asks again when the child changes something (W-OD8).
6. **`odile`, at 10:08.** Odile stops at the hands stop and the bar rises at it. A call marker stands there. In the close view her card can be opened by clicking her (W-OD9), [see it their way] gives her view, which is dim and soft with the sounds of the stop moving about unseen, and the trolley stands by. The child carries a tool. With the speaker she tilts her head, follows the sound and catches; her own phrase joins the music (W-OD10 for a tool that does not help).
7. **`session-1-end`, held, at 10:15.** The six leave; their notes peg themselves on the line; the first row joins the session strip; the three launch lamps show as they stand. Florence states the three figures (W-OD11). "Next".
8. **`improve`.** Florence (W-OD12) says that the first visitors' notes are in, and that one improvement can be made before the second session. The child reads notes, carries one to its place and makes one ghost solid, exactly as in level 5 (W-OD13 for the notes by case). The ghosts are level 5's, and at a place where one of the morning's three things was left unanswered, the ghost is its own answer. [second session] (W-OD14) shows when a change is solid, with the outline.
9. **`session-2`.** The second session, at twice the speed. Its row joins the strip under the first with the arrows of level 5.
10. **`ready`, held.** The three lamps show. Florence states the two rows and which lamps are lit (W-OD15, by case). Two buttons stand in the tray with no outline on either: [run the morning again] (W-OD16), which starts from step 3 with the world as it now is and keeps the first row pinned, and [open the doors] (W-OD17).
11. **`doors`.** Two seconds of silence. The tall doors roll fully open and the town comes in. The bloom runs from the Gate outwards: every piece brightens in turn, the route lights square by square, and the landmark's crown rises through the middle skylight. The camera lifts from the hall view, up past the Gallery and out through the skylight beside the crown, and turns to look down at the tram shed from the street side in the bright morning: the cover picture of the title, now with the child's own setting, colour and emblem. Visitors can be seen inside through the doors, using the world in their different ways. The mission is recorded as complete here.
12. **`end`.** Marisol's bubble (W-OD18), over the outside view, with her and Tunde small in the doorway waving up. Florence's sentence is chosen from the lamps (W-OD19, three cases). The kit's tune. The story button goes on to the creative play's invitation.

## Which press is the next one

[start the morning]; a call marker while one stands; in a close view nothing, because how to answer is the child's decision, and [back to the hall] is still; "Next" at held places; [second session] when a change is solid; nothing at `ready`; the story button at `end`.

## Effects and sounds, by event

| Event | Seen | Heard |
|---|---|---|
| The fly-through | The child's world from inside, at speed, every stop playing as it is passed | The main tune rising from one instrument to all |
| The glare arrives | The bright patch; dots washing out; the thread stretching | A thin bright ringing that grows; Tack's hum wavering; the music holding back |
| The blind is pulled | Canvas running across the skylight; the hall softening; the world brightening | The cord's ratchet and canvas; the music coming forward |
| The pin goes on the mat | Roots catching on forty dots | The firm click and a steady hum |
| The noise, handled by the button | The post rising; a thud of light when pressed; rain through the sunbeams | Nod's question note, the pop, the round thud, the rain |
| The noise, not handled | The wrong action over the crowd's heads, people looking up | That action's sound, then the question note |
| Odile is helped | Rings of sound leaving the speaker; butterflies settling on her hands | The horn opening; her phrase joining the music |
| A lamp turns teal | The lamp lights and throws teal on the beam | One glass note, a step higher for each lamp |
| The doors open | The town coming in; the bloom; the crown through the roof; the lift out through the skylight | Two seconds of silence, doors rolling on iron, the street's voices, the long rising swell, then the celebration |

## The moment a child would tell a friend about

Opening the doors, and rising out through the roof beside the top of your own tree.

## Discoveries

None, as the record gives the final challenge none.

## What each choice changes

The blind or the mat stays as the child left it. Odile's tool stays. The kept improvement stays. The world as it stands when the doors open is the world of the postcard, the studio map and the closing. Six notes join the Feedback Wall.

## The record

`day: { glare, noise, odile, improved, sessions, lamps, first, shown }`, where `glare` is `'blind'`, `'mat'` or `null`, `sessions` is the list of rows and `lamps` is `{ route, reliable, twoWays }`. Ready-made: the mat; the noise handled by the button; the speaker for Odile; a second stop beside the queued one; first session 4 of 6, 22 seconds and 3 question marks; second session 6 of 6, 9 seconds and none; three lamps teal.

`mission('worlds').complete(D)` is called at step 11, after which the mission counts as complete whatever the child does next.

## The counts expected

`moveOn` 6, `decisions` at least 5, `nexts` 2, `firstAction` within 30 seconds of the fly-through's end, `longestWait` at most 12 seconds apart from the sessions, which have "Pause".

## The sample path for `play.mjs`

The fly-through; [start the morning]; the glare's marker, the pin to the mat, [back to the hall]; the held sentence about the button; Odile's marker, her card, [see it their way], the low button, then the speaker, [back to the hall]; "Next"; a note carried to a queue, a second one beside it; [second session]; [open the doors]; the story button. A second path, `--careless`, answers nothing, clicks through the crowd, chooses bigger and brighter, and opens the doors with two lamps dim. A third, `--tunde`, starts from a record with Tunde's first controls and proves the marker at Nod.

## Names for `?at=`

`fly`, `told-1`, `session-1`, `glare`, `glare-close`, `noise-held`, `noise-close`, `odile`, `odile-close`, `odile-way`, `session-1-end`, `improve`, `session-2`, `ready`, `doors`, `outside`, `end`.

## Finished when (each with a picture at both sizes)

1. The hall view on Opening Day is plainly the brightest, fullest picture of the game: hard sun, the glare patch, bunting, the queue, six visitors, the world at full glow.
2. Three pictures of the glare: arriving, with the stop off its place on its thread; after the blind; after the mat. The two answers look different.
3. The noise handled by the button post, and, from the `--tunde` path, the marker at Nod.
4. Odile at the hands stop with the bar, her view, and the speaker helping.
5. The three launch lamps in each of their states, readable by their pictures and not by colour alone.
6. Five pictures of the doors: the silence, the doors rolling, the bloom half-way, the crown through the skylight from inside, and the outside view with the child's colour and emblem.
7. A call marker is never under the Gallery glass, the session strip, the top strip or another marker, in the hub and in the trail.
8. `mouse.mjs` answers all three things and opens the doors with the real mouse.
9. The model's results come out.

## The three things most likely to go wrong

1. Three close views and a session clock are the most code in the game. The hand actions of levels 2 to 5 are written as modules that this level imports (`BUILDER-RULES.md`, section 6), and this level is built last of the core.
2. The lift out through the skylight is settled on paper only. The builder takes five test pictures along it before building the rest, and if the crown and the skylight cannot both be held, says so and stops that item.
3. A child who is slow may meet the three things while still inside a close view. A new marker waits in the hall view, and Florence says once that something else needs the child (W-OD20); nothing is lost but figures.
