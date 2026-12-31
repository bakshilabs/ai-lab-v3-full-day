# Level 0: the opening

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` and come from the writer. Names in square brackets are working names of buttons. About 2 minutes of ride and briefing, then 2 minutes of first tries. Port 9641.

## What this level is for

It makes the child want the job, shows what a model is with a jug of water and a tray of sand, shows that the Twin is a copy of the town in the windows, and lets the child choose the flag that will mark their work. It has no discoveries.

## Place, camera, time and light

Day 1, 09:00, clear after rain (the first row of the table of light in the direction).

- **The crossing.** The camera rides on the bow of the green ferry, 1.5 metres above the water, looking west at Willow Quay. Tam's hands are on the rail at the left edge of the picture. The town fills the picture: the Quay wall, Ferry Steps with their painted numbers, the Harbour Office with the Lantern Room catching the sun, Town Bridge to the left, High Wood behind.
- **The Lantern Room.** The standing camera of the direction, at the south edge of the table. The Twin is under a pale dust sheet. Kofi stands at the west end of the table and Marisol at the north side, each at least 230 pixels from the table's edge to the top of the head. The sand tray, 80 centimetres by 50, stands on a low stool against the south-east panes, in the right third of the picture, and the jug stands beside it.

## The arrangement in the picture of 1280 by 524

- The crossing has nothing pressable in the picture. "Skip the ride" is in the tray.
- In the Lantern Room the table takes 60 to 900 across and 150 to 500 down. The sand tray takes 930 to 1250 across and 250 to 470 down, with the jug on a yellow plate at 1150 across and 200 down. This level uses no side column.
- The flag pots stand along the near rim of the table from 200 to 760 across and 440 to 510 down: six colours, each a yellow plate 80 pixels wide with a small flag of that colour on it, and above them, when a colour is chosen, four emblems on yellow plates 100 pixels wide.

## Step by step

1. **`title`.** The cover picture and "Start" (direction, section 7).
2. **`ride`.** Twelve seconds. Florence's sentence W-O1 is in the band from the first frame. The ferry's bow wave spreads, gulls lift from the water ahead, the mist thins, and at the eighth second the sun flashes once on the Lantern Room's glass. The ferry bumps the steps and Marisol, on step 4, lifts a hand.
3. **`stair`.** A cut to the top of the spiral stair. The room is in morning light, the Twin is covered, and the real town is all round in the windows. The briefing card shows with `briefing({ id: 'climate', text })`, word for word (W-O2), with its speaker button. Its button goes on.
4. **`sheet`.** Kofi takes two corners of the dust sheet. The child clicks the sheet (it carries a yellow ring and the turning outline), and Kofi pulls it away in one sweep. The Twin is flat grey pins, and its lamp unfolds, looks left and right, and then looks straight at the camera and blinks. Florence names the Twin and says what a digital twin is (W-O3), held with "Next". Marisol's bubble names herself and Kofi (W-O4).
5. **`jug`, the first try.** The page asks the child to tip the jug over the sand tray (W-O5), with "Show me". The child presses on the jug and moves the pointer up and down: the jug follows the pointer across the tray and tilts more as the pointer rises above the tray's rim. Water falls, darkens the sand, gathers, and runs to the tray's low corner, where a toy house stands. Two more toy houses stand on a sand hill and stay dry. When the low corner holds a pool, Florence states what happened and that the tray is a small model of a place (W-O6), held with "Next".
6. **`match`, the second try.** Marisol points through the glass at Town Bridge, and the real bridge is ringed in teal in the window. The Twin's lamp lights three flat squares of the bare table with yellow rings: the bridge's true square and two others. The child clicks the square where the bridge belongs (W-O7). On the right square a small white bridge rises on its pin and the real bridge's ring pulses in time with it. On another square the pin dips, and Florence states which part of the town that square is (W-O8, two cases), and the child clicks again. Then the same is asked once more for the bakery (W-O9), with Mrs Adeyemi's shop ringed in the window.
7. **`flag`, the third try.** Kofi sets six pots of small flags on the rim. The child clicks a colour and then an emblem (W-O10). The flag is planted in the Twin at the Harbour Office, and through the window the same flag runs up the real mast on the roof outside, seen from below through the top of the glass. The child may change it as often as they like until they go on.
8. **`done`.** Florence says that the Twin is empty and that Kofi has the map layers ready (W-O11). The tray shows [go on] with the outline.

## Which press is the next one

"Start", the briefing card's button, the dust sheet, "Next", the jug, a ringed square (no outline, because it is a small decision), a flag pot (no outline), [go on].

## Raising the level here

- **Visual.** The crossing is the game's first picture and must be a postcard: gold light from behind the camera, mist over Marsh Field, the water alive with small waves and the ferry's wake, the lantern glass flashing. In the room, window bars of light lie across the dust sheet and dust drifts in them.
- **The feel of the main action.** The jug has weight: it lags the pointer by a tenth of a second, the stream thickens with the tilt, and the sand darkens exactly where the water lands. Pouring on the hill makes rivulets that cut small channels.
- **Effects.** The dust sheet billows and falls with a cloud of motes that crosses the light. The Twin's lamp wakes with a soft rise of light over the pins. The matched bridge and the real bridge pulse together.
- **The moment.** The lamp looking at the child.
- **Sound and music.** The arrival piece starts on the title. On the crossing: the ferry's engine, water on the bow, gulls, the horn once. On the stair the music thins to guitar alone, and it stops for two seconds as the sheet comes off; the Twin's idle hum begins in that silence. The jug's pour changes pitch with its tilt. The flag on the mast snaps once in the wind.

## What each choice changes

The flag's colour and emblem are stored and used on every marker in the game. The two matched buildings stay on the bare Twin until the layers cover them.

## The record

`flag: { colour, emblem }`. Ready-made: teal, heron.

## The counts expected

`moveOn` 5, `decisions` 2 (colour and emblem), `nexts` 3, `firstAction` within 30 seconds of the briefing card's button, `longestWait` at most 12 seconds (the ride).

## The sample path for `play.mjs`

"Start"; the ride; the card; the sheet; "Next"; "Show me" and the jug; the bridge (a wrong square first, then the right one); the bakery; red, then teal; the otter; [go on].

## Names for `?at=`

`title`, `ride`, `stair`, `sheet`, `jug`, `jug-pool`, `match-bridge`, `match-bakery`, `flag`, `done`.

## Finished when (each with a picture at both sizes)

1. The crossing shows the whole town with the lantern glass bright, and Florence's band is never empty.
2. The briefing card covers no part of Florence's sentence and shows the record's words exactly.
3. The lamp looks at the camera after the sheet falls.
4. The water in the sand tray can be seen to run to the low corner and leave the hill dry.
5. Each real building's ring in the window is wholly inside a pane and at least 40 pixels across.
6. The flag can be seen on the Twin and on the real mast in one picture.
7. `mouse.mjs` tips the jug with the real mouse, by drag and by click, then click.

## The three things most likely to go wrong

1. The real bridge and bakery may be too small in the windows to ring clearly. If either is under 40 pixels across, the camera leans 15 degrees towards the window for that step and returns; the builder proves it with a test picture first.
2. The jug could become a button press. It must be steered and tilted by the pointer.
3. The briefing card may arrive over an empty band. Florence's sentence W-O1 stays until the card's button is pressed.
