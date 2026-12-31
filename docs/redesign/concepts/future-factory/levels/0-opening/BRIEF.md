# Level 0: the opening

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` (W-O1 and so on) and come from the writer. Names in square brackets are working names of buttons. About 2 minutes of arrival and briefing, then 1 and a half minutes of the child's own Glowbug. The second port of the game's block.

## What this level is for

It makes the child want the job. The door of the Works rolls up, the machines wake, the team turns round, the briefing is given, and within a minute and a half the child has designed a Glowbug of their own and switched it on. That lamp is the child's personal mark on the whole game: it stands under a glass dome on Hana's table as the master lamp that every other lamp is compared with, and its colour and emblem are on the postcard.

## Place, camera, time and light

- **08:30, cold peach morning.** The level starts outside, facing the teal roller door from the yard at the height of a child's eyes, 6 units from the door. The cobbles are wet from the night and reflect the sign's glow.
- **The door rises** over 8 seconds. As it rises, the camera glides forward and through, 10 units in 12 seconds, in one eased move with no cut, and comes to rest inside the door looking down the line towards the Design Desk, with the try-out bench in the right foreground and the Learning Shelf, empty, at the left edge.
- **Where the people stand when the camera rests:** Marit in the middle at 430 to 610 across, whole figure, at least 300 pixels tall, turning from the order board's stairs; Teo at his bench on the pad behind her left shoulder, 150 pixels tall; Hana at the look table behind her right shoulder, 150 pixels tall; Bolt on Gobble, far left in the distance.
- **For the child's Glowbug** the camera makes one more glide, 3 seconds, to the try-out bench: the bench top fills the lower half of the picture, Teo has walked over and stands behind it at the left, head and chest, at least 260 pixels from the bench top to the top of his head, and the hall is soft behind.

## Raising the level

- **Visual.** The first picture is dark brick and a closed door with one line of light under it. As the door rises, light spills out over the wet cobbles and the child's view, three shafts from the roof glass stand in the dusty air inside, and the pale floor reflects them. This is the picture that sets the standard for the game and is the first sample picture.
- **The machines wake one after another** as the camera passes them in its glide, each with its own light and sound: Stacker's light strip opens like an eye and its head runs once along its rail; Twist unfolds from its rest, flexes its gripper and turns its wrist light to the door; Iris's ring of lamps comes on lamp by lamp; Gobble gives one chew, and Bolt lifts her head and puts it down again. Each wake adds one instrument to the arrival music.
- **Interactive.** The child's Glowbug is turned in the hand: it floats over the bench and follows the pointer with a little lag, turning to show its back or its lens as the pointer moves left and right, and its light, once on, sweeps over the bench, Teo's apron and the brick behind as it turns.
- **Effects.** `shafts()`, the reflecting floor, `glow()` for the lamp, and at the moment the lamp is first switched on a soft bloom, a ring of its colour that crosses the bench top, and the same colour appearing for one second in the round sign over the door.
- **The moment to remember:** the door going up.
- **Sound.** The roller door; the street behind; the machines waking; the try-out tone when the lamp comes on. The arrival music starts on "Start" with bass and claps and gains its instruments as the machines wake.

## The arrangement in the picture of 1280 by 524

- During the arrival nothing can be pressed but "Skip the arrival" (a small still yellow button at the right end of the tray, only for a child who has seen it before). Florence's band holds W-O1 from the first moment, so the band is never empty.
- The briefing card is the shared one, centred, and it hides the band while it shows.
- For the Glowbug: the lamp floats at 520 to 760 across and 120 to 330 down, at least 220 pixels long. Six colour pots stand in a row on the bench from 300 to 660 across at 400 to 470 down, each a yellow plate 56 pixels across holding a disc of the colour. Six emblem punches stand in a row from 700 to 1060 across at the same height, each a yellow plate with the emblem's shape in dark line. The lamp's own switch, a yellow ring round the button on its belly, shows when the lamp is turned over. The swing screen is away throughout.

## Step by step

1. **`door`.** Outside. Florence's sentence W-O1. The door rises by itself after 2 seconds. The camera glides in. The machines wake.
2. **`team`, the pages `told-1` and `told-2`.** `told-1`: Marit's bubble welcomes the child as the new engineer (W-O2). `told-2`: Florence says what she does here: she measures and counts, and she shows what she has measured (W-O3). "Next" each time.
3. **`brief`.** The shared briefing card with the record's briefing, word for word (W-O4), and its own button. `briefing({ id: 'factory', text: REWARDS.briefing })`.
4. **`bug`, the page `told-3`.** The camera glides to the bench. Teo holds out a plain white Glowbug and lets it go; it floats. Florence asks the child to make it their own (W-O5). This is the page to try, with "Show me": the drawn pointer clicks a colour pot and an emblem punch.
5. **`colour`.** A click on a colour pot: the pot tips, and the colour runs over the shell from front to back in half a second. The child can change it as often as they like.
6. **`emblem`.** A click on a punch: the punch rises, comes down on the lamp's back with the stamp sound, and leaves the emblem pressed into the shell. It can be changed as often as the child likes.
7. **`on`.** When a colour and an emblem are both chosen, Florence asks the child to turn the lamp over and switch it on (W-O6). Moving the pointer to the right of the lamp turns its belly up; the yellow ring shows; a click switches it on. The bloom, the ring of colour and the sign's flash play. Teo shades his eyes and laughs, in a bubble (W-O7).
8. **`master`, held.** Hana comes over, takes the lamp and stands it under the glass dome on her table; the camera follows it there in 2 seconds and returns. Florence says that this is now the master lamp, the one that every other lamp is checked against (W-O8). "Next".
9. **`job`.** Marit points up at the order board, which lights: three orders. Florence says that the line is not ready and where to start (W-O9). The story button [to the floor] (W-O10) has the turning outline.

## Which press is the next one

While pages show, "Next". At `bug`, `colour` and `emblem`, nothing, because the colour and the emblem are the child's own. At `on`, the lamp's switch. At `master`, "Next". At `job`, [to the floor].

## Discoveries

None.

## What each choice changes

`bug: { colour, emblem }` is read by every later level for the master lamp, by the map of the Works, by the Dusk Order (the riders' coach carries a lamp like the child's) and by the postcard. Ready-made: teal with the star.

## The counts expected

`moveOn` 5, `decisions` 2 (the colour and the emblem), `nexts` 4, `firstAction` within 30 seconds of `bug`, `longestWait` 12 seconds (the door).

## The sample path for `play.mjs`

The door; the pages; the briefing; "Show me"; pink; the paw; teal; the star; the switch; "Next"; [to the floor]. `--careless` clicks through the door's rise, clicks the lamp ten times before choosing anything, and presses the switch's place before the ring shows.

## Names for `?at=`

`door`, `told-1`, `told-2`, `brief`, `told-3`, `colour`, `emblem`, `on`, `master`, `job`.

## Finished when (each with a picture at both sizes)

1. The picture of the door half risen shows light on the cobbles and at least one shaft inside.
2. Marit is at her size at `team`, and all three faces can be read.
3. Each machine's waking is seen in its own picture.
4. The lamp is at least 220 pixels long, its emblem can be read, and its light falls on Teo and the bench.
5. No pot or punch lies under the lamp, the band or the top strip.
6. The briefing card stops above Florence's band and its words are the record's, letter for letter.
7. Florence's band is never empty from `door` to `job`.

## The three things most likely to go wrong

1. The glide through the door may judder on the cloud machine, which draws one or two pictures a second; it runs on its own clock, and a person must judge its smoothness.
2. The lamp's lag behind the pointer may feel like a fault and not like weight. It is at most 30 pixels and settles in a quarter of a second.
3. A click meant to turn the lamp may be taken for the switch; the switch answers only inside its ring and only when the belly is up.
