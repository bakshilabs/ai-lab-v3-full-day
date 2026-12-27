# Level 2: Spacewalk Fix

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` (W-S1 and so on) and come from the writer. Names in square brackets are working names of buttons. About 8 minutes. Port 9403.

## What this level is for

A radiator panel has to be changed, and there is a diagram for it. Bobbin follows the diagram perfectly for two bolts and then stops, because the panel in front of it does not look like the picture. The child goes outside with Zara, looks at what is really there, and mends it with whatever is in the tool bag, and decides which parts of the work are for Zara's hands and which are for Bobbin's. The child finds out that a person is best when the plan no longer fits, and that the robot is still the right one to hold the sharp thing still and to turn the ordinary bolts.

Part 2: "Switch to astronaut when repair changes", "Humans improvise in unfamiliar situations".

## Place, camera, time and light

- **Outside on the truss, in the minutes after sunrise.** Low pink-white sunlight comes along the truss from the right and throws long blue shadows to the left. The Earth's rim glows along the bottom quarter of the picture, with dark sea turning to day. The sky is very dark blue with stars.
- **The camera** is at Zara's shoulder, a little behind and to her left, and it never moves in this level.
- **Zara** is in her white suit with teal trim, at least 260 pixels tall. Her visor is clear, so her face can be seen. Two red-orange tethers run from her waist to the rail, and both can always be seen. She moves hand over hand between three handholds.
- **Radiator panel 4** hangs in the middle of the picture: a white panel 420 pixels wide and 290 high in a frame, with a bolt at each corner. It has a dent in its lower right, its lower right bolt has lost its head, a bracket on its right side is bent across its edge, and the lower right corner of the frame is bent, with one sharp torn edge on the panel beside it.
- **Bobbin** hovers at the upper left of the panel with its lamp and its screen, which is at least 120 pixels wide and shows the diagram: a flat white panel with four bolt heads.
- **The knitted kestrel** is tied to Zara's tool bag.

## The arrangement in the picture of 1280 by 524

- The panel is from 420 to 840 across and 110 to 400 down. Bobbin is from 260 to 400 across and 100 to 220 down.
- The three handholds carry yellow rings: the first at (330, 380) on the left, the second at (880, 380) on the right, the third at (700, 110) above the panel. Zara stands beside the one she holds.
- The evidence column on the right, from 950 across and 100 to 420 down, is where close looks, Bobbin's card and the side-by-side of diagram and panel open. Nothing pressable stands in it.
- The tool row is along the bottom of the picture from 300 to 900 across and 440 to 510 down. It shows at most three yellow tool plates at a time, each at least 80 pixels wide with a picture and its name.
- The tray in Florence's band holds Bobbin's three kinds of help in a fixed place, [hold], [lamp] and [measure], and the story button at the right end. The two name tokens of step 7 also stand in the tray.

## The numbers, in `station/walk-model.js`

- **Bobbin and the diagram.** Bobbin turns out a bolt that its diagram shows in 2 seconds, to exactly the same turn every time. At a place where the diagram shows a bolt head and there is none, it stops.
- **The bolt without a head.** Its stub stands 6 millimetres proud and lies in deep shadow. The spanner has nothing to grip and slips every time. The bar has nothing to lever against. The grip pliers turn it out: at the first try if Bobbin is shining its lamp on it, and at the second try otherwise. [measure] gives the 6 millimetres. [hold] changes nothing here.
- **Getting the old panel out.** Two jobs: holding the panel, which has a sharp torn edge, and working the bar against the bent bracket, which has to be done by feel. Bobbin holds and Zara works the bar: the bracket gives at the second push and the panel comes free in Bobbin's grip. Zara holds and Bobbin works the bar: Bobbin has no diagram for it and stops. Zara does both: her glove comes against the torn edge, the glove's read-out gives a warning, she lets go and says that she will not hold that edge; the glove is marked and not cut. Bobbin does both: it stops.
- **The new panel.** Three corners are as the diagram shows, and Bobbin bolts them in 6 seconds. The fourth corner of the frame is bent, and no bolt will go in.
- **Holding the fourth corner.** After a fastening is fitted, Zara shakes the panel firmly once. Tape peels away and the corner is open. The strap holds with a gap of 4 millimetres and the panel rattles; if Bobbin held the panel while the strap was pulled tight, the gap is 2 millimetres. The clamp holds with no gap. [measure] gives the gap as a figure; without it the child sees only whether the corner moves.

**Results that must come out** (`model-check.mjs`): every line above; the level can always be finished, because the pliers always work by the second try, one pairing always frees the panel, and the strap and the clamp both hold.

## Step by step

1. **The pages `told-1` to `told-3`.** `told-1`: the job and the diagram (W-S1), with the teal ring on Bobbin's screen. `told-2`: Zara, her two tethers, and why nothing drifts away (W-S2). `told-3`: the job is on the diagram, so Bobbin can start it (W-S3). The last page's button is [ask Bobbin to start] (W-S4).
2. **`bobbin`.** Bobbin flies to the upper left bolt, turns it out, then the upper right. At the lower right it stops with its stop sign, shows the diagram and what it sees side by side on its screen, and says in a bubble that they do not match and that it is stopping (W-S5). Florence states what Bobbin did, with its count (W-S6), held with "Next".
3. **`card` (at any time from now).** A click on Bobbin opens its card in the evidence column: what Bobbin can do here and what it does not do here, as four small pictures with a line each (W-S7). The first opening after the stop makes `walk.limits`.
4. **`look`.** Florence asks the child to go and look (W-S8). The three handholds are ringed, and the first not yet visited has the outline. A click on a handhold moves Zara there hand over hand in 2 seconds, with her tether hooks moving along the rail. At each handhold one yellow ring shows on the panel, and a click on it opens a close look in the evidence column: the stub of the bolt (left), the bent bracket (right), and the bent corner with the torn edge (above, looking down). Each close look has one line (W-S9 to W-S11). When two have been seen, the story button [start the repair] shows (W-S12); the third stays open to be seen.
5. **`bolt`.** Zara is at the left handhold. The tool row shows the spanner, the grip pliers and the bar. Florence asks the child to choose a tool, and says that Bobbin can help in one of three ways (W-S13). The child may press one of [hold], [lamp] and [measure] first, and sees it happen: Bobbin grips the panel's frame, or lights the stub, or lays its measuring eye against it and shows "6 mm" on its screen. The child then clicks a tool and then the stub, or drags the tool to it. The result plays as the numbers say, with one line from Zara each time (W-S14 to W-S17). The child tries again freely. When the stub is out, the story button [next job] shows.
6. **`support`.** The first time the result of a second, different kind of help from Bobbin is on the screen, in this step or in step 9, `walk.support` is made.
7. **`panel`.** Zara is at the right handhold. Florence says what the two jobs are (W-S18). Two paper slots show on the picture, one beside the panel's torn edge with a small picture of a hand holding, and one at the bracket with a small picture of the bar. Two yellow name tokens stand in the tray, with the faces of Zara and Bobbin. The child clicks a token and then a slot, or drags it; one teammate may be given both. Nothing has the outline until both slots are filled; then [try it] has it (W-S19).
8. **`tried`.** The pairing plays as the numbers say. Where it stops, Bobbin or Zara says why in a bubble (W-S20 to W-S22), the tokens go back to the tray, and the child chooses again. Where it works, the old panel comes away in Bobbin's grippers, Zara lets out a breath that fogs her visor for a moment, and the first time this happens after the child has opened the close look at the torn edge or has seen a pairing stop, `walk.roles` is made. Bobbin carries the old panel to the rack.
9. **`corner`.** Bobbin brings the new panel and bolts three corners, which the child watches for 6 seconds, with Florence's line (W-S23). Zara is above the panel. The tool row shows tape, a strap and a clamp. The child fits one. [hold] may be pressed before fitting and [measure] after. Then [shake it] (W-S24) makes Zara shake the panel once, and the corner behaves as the numbers say, with the gap as a figure on Bobbin's screen if it was measured. The child may take the fastening off and fit another as often as they like. When the corner holds, the story button [finished] shows (W-S25).
10. **`done`.** Zara pats the panel and turns to look at the sunrise. In the evidence column the diagram and a picture of the child's finished panel stand side by side. Three result lines show, each a short name of a check with its count and its mark (W-S26 to W-S28): bolts turned by Bobbin, jobs done by Zara's hands that were not on the diagram, and the gap at the fourth corner. Florence's sentence is chosen from the record (W-S29, three cases). The tray shows [mend it again], still, and [go on] with the outline.

## Which press is the next one

Named in each step. At steps 5, 7 and 9 nothing has the outline until the child has chosen, because the tool, the pairing and the fastening are decisions.

## Discoveries (each once only)

- `walk.limits`: step 3. `at` is Bobbin.
- `walk.support`: step 6. `at` is Bobbin.
- `walk.roles`: step 8. `at` is the old panel in Bobbin's grip.

## What each choice changes

The new panel and the child's fastening stay on the truss for the rest of the game and show on the station map; a strap can be seen to stand a little proud. The Crew Board gains one card under the astronaut (what Zara improvised) and one under the robot (the five bolts and the holding), from `station/board.js` (W-B3 and W-B4).

## How the child tries again

Inside the level, every tool, pairing and fastening can be changed and tried again, and earlier tries stay listed as small pictures along the top of the evidence column. [mend it again] starts from step 4 with a different panel: the stub is on the upper left, the bracket is jammed and not bent, and the access to one corner is blocked by a cable, as Part 2's replay asks.

## The record

`walk: { first, shown }`, each `{ bolt: { tool, help, tries }, panel: { tried: [...], worked }, corner: { fastening, held, gap, measured }, looks: [...] }`. Ready-made: pliers with the lamp at the first try; Zara holding tried once and stopped, then Bobbin holding; the clamp, measured, no gap.

## Sounds

No music. Zara's slow breathing, a little faster when she works the bar; the radio's crackle and two notes before each bubble; dull knocks felt through the gloves; no ringing and no clang. The glove's warning is the two-note chime, once. The hum and the music of the station are absent, and the silence is part of the picture.

## The counts expected

`moveOn` 6, `decisions` at least 6, `nexts` 4, `firstAction` within 30 seconds of the last page, `longestWait` at most 12 seconds.

## The sample path for `play.mjs`

The pages; Bobbin starts and stops; Bobbin's card; all three looks; the spanner (slips), then [lamp] and the pliers; Zara to both slots (stops), then Bobbin to hold and Zara to the bar; tape (peels), the strap with [measure] (4 millimetres), then [hold] and the clamp with [measure] (no gap); [finished]; [go on].

## Names for `?at=`

`told-1` to `told-3`, `bobbin`, `card`, `look`, `look-stub`, `look-bracket`, `look-corner`, `bolt`, `bolt-spanner`, `bolt-pliers`, `bolt-bar`, `panel`, `tried-zara-both`, `tried-bobbin-both`, `tried-bobbin-bar`, `tried-works`, `corner`, `corner-tape`, `corner-strap`, `corner-clamp`, `done`.

## Finished when (each with a picture at both sizes)

1. Zara is at her size at each of the three handholds, her face shows through the visor, and both tethers are in the picture.
2. Bobbin's screen shows the diagram and what it sees, side by side, at the stop.
3. Each close look opens in the evidence column and covers no handhold, tool or slot.
4. Each line of the numbers plays as written.
5. Zara's glove is marked and not cut, she says so calmly, and nothing in the picture turns red all over.
6. The tool row never shows more than three plates.
7. The low sunlight is pink-white and could not be mistaken for the yellow of a button.
8. `mouse.mjs` does the whole repair with the real mouse, by dragging and by click-then-click.

## The three things most likely to go wrong

1. The level has many small steps. Each must be quick, and the child must always see one clear thing to do. If it runs past 9 minutes in the sample path at normal speed, the builder says so and changes nothing.
2. The suit may hide the person. Keep the visor clear and Zara's eyes on what she is doing.
3. Low sunlight can make the panel's damage hard to read. The close looks are lit by Bobbin's lamp when [lamp] is on and by soft blue Earth light otherwise, and each must be readable either way, except the stub, which is in shadow on purpose and still shows its outline.

## Words this level needs

- **W-S1.** Page `told-1`. It must say that radiator panel 4 was dented and must be changed, and that Bobbin has the diagram for the job.
- **W-S2.** Page `told-2`. It must name Zara, say that this is a spacewalk, and say that two tethers hold her to the station all the time.
- **W-S3.** Page `told-3`. It must say that the job is on the diagram, so Bobbin can begin.
- **W-S4.** The button [ask Bobbin to start].
- **W-S5.** Bobbin's bubble at the stop. It must say that there is no bolt head where the diagram shows one, and that it is stopping.
- **W-S6.** Florence, held. It must say that Bobbin turned out two bolts exactly and stopped at the third because the panel does not match its diagram.
- **W-S7.** Bobbin's card: a heading for what it can do here with three short lines (turn a bolt that its diagram shows, hold a thing perfectly still, shine its lamp and measure to a millimetre), and a heading for what it does not do here with one line (work where its diagram does not fit; it stops).
- **W-S8.** Florence at `look`. It must ask the child to click a handhold to move Zara, and then the ring on the panel to look closely.
- **W-S9 to W-S11.** One line under each close look, saying only what can be seen: a bolt with no head and a short stub in shadow; a bracket bent across the edge of the panel; a bent corner of the frame and a sharp torn edge.
- **W-S12.** The button [start the repair].
- **W-S13.** Florence at `bolt`. It must ask the child to choose a tool for the stub, and say that Bobbin can hold, shine its lamp or measure.
- **W-S14 to W-S17.** Zara's lines, one each: the spanner has nothing to grip; the bar has nothing to push against; the pliers slipped and she will try once more; the pliers have it.
- **W-S18.** Florence at `panel`. It must say that someone has to hold the old panel still and someone has to work the bar against the bent bracket, and ask the child to give each job to Zara or to Bobbin.
- **W-S19.** The button [try it].
- **W-S20.** Bobbin's bubble when given the bar. It must say that it has no diagram for this and is stopping.
- **W-S21.** Zara's bubble when given the torn edge. It must say calmly that the edge is sharp, that her glove has warned her, and that she would rather not hold it.
- **W-S22.** Florence after a pairing that stopped. One sentence that says what stopped and asks the child to choose again, without saying who should do what.
- **W-S23.** Florence while Bobbin bolts three corners. It must say that these three corners match the diagram, so they are Bobbin's.
- **W-S24.** The button [shake it].
- **W-S25.** The button [finished].
- **W-S26 to W-S28.** Three result lines, each a short name of a check with a place for its count: bolts turned by Bobbin, jobs that were not on the diagram, the gap at the fourth corner.
- **W-S29.** Florence at `done`, three cases: the clamp with no gap; the strap with a small gap; and either of them after several stops. Each must say what Bobbin did and what Zara did.
- **W-S30.** The buttons for Bobbin's help. Working names [hold], [lamp] and [measure].
- **W-S31.** The names on the tool plates: spanner, grip pliers, bar, tape, strap, clamp.
- **W-S32.** The buttons [next job], [mend it again] and [go on].
- **W-B3 and W-B4.** Two cards for the Crew Board, in the cases of the record: what Zara improvised, and what Bobbin did.
