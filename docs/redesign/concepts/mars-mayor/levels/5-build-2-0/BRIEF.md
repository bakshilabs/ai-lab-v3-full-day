# Level 5: Build Florence 2.0 (the record's name), built as Build [Abacus] 2.0

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Names in square brackets are working names, not words for the screen; the words come from the writer by their W numbers. About 6 minutes. Port 9506.

**The name.** "Build Florence 2.0" is the record's name for this mini-game. The machine that is rebuilt here is [Abacus]. The signboard and the words beside the map button use W28, which is the record's name with the machine's name in place of Florence's and nothing else changed. The name is listed for the owner in `QUESTIONS-FOR-OWNER.md`, and building does not wait for the answer.

The kind of play is **setting a machine and trying each of its parts**. Part 2 asks for "a simple control framework feeding directly into a living Mars city, not a policy document", and that is what this level is: a wall of real controls beside a window, with the city changing through the glass as each control is moved.

Part 2 puts the final simulation inside this mini-game and then lists a final challenge separately. The two are kept as two levels: this level builds the rule book and tries each part with one short look ahead, and the final challenge, which is the next level, is the final integrated simulation that the child must come through.

## What this level is for

After the storm, the trams and the water, the city has agreed that [Abacus]'s whole rule book should be written again. The child sets nine controls in five parts: what [Abacus] puts first, what it must never do, what it may look at, when it must ask, and whether anybody can ring a bell and ask for a decision to be looked at again. Each part has its own short look ahead, so that the child can see what a setting does, change it and look again. The child finds out that a responsible machine is not one setting. It is a small set of goals, limits, things it may see, moments when a person is asked, and a way for people to challenge it, and each of them catches something the others miss.

## Place, camera, time and light

- **The glass gallery on the second floor of the Town Hall, at 16:00 on sol 6.** Afternoon gold comes through the glass from the left.
- **The camera** stands at a child's eye height, facing the control wall with the gallery's glass to its right. It does not move, except for the cut to each look ahead.
- **The control wall** fills the left of the picture: a white panel on legs with five bays, wired by thick teal cables to [Abacus].
- **[Abacus]** stands at the right in its old casing with its cap off and its back open. **[Noor]** stands beside it with her clipboard, at least 330 pixels tall.
- **Through the glass**, behind and above them, the living city: the square below, [Dome Gardens] beyond, and [Far Ridge] on its hill.

## The arrangement

- The control wall: 3 to 58 per cent across, 6 to 94 per cent down. At 1280 by 720 that is 704 by 517 pixels.
  - Top row, 6 to 48 per cent down. **The goals bay**, 3 to 24 per cent across: three goal tiles one above another, each at least 250 by 58 pixels, and a brass pointer marked [first] that stands beside one of them. **The limits bay**, 26 to 58 per cent across: two slots side by side at the top, each at least 190 by 60 pixels, and four limit plates below in two rows of two.
  - Bottom row, 52 to 94 per cent down. **The data bay**, 3 to 24 per cent across: three shutters one above another, each at least 250 by 58 pixels, each with a picture, and open or closed. **The asking bay**, 26 to 46 per cent across: two levers side by side, each with three notches that carry the three tray pictures of level 1, a runner, a bell and a hand. **The bell bay**, 48 to 58 per cent across: a hook and a bell.
  - Each bay has a round yellow disc, at least 56 pixels across, at its top right corner, which runs that bay's look ahead.
- [Noor]: 60 to 74 per cent across, 28 to 94 per cent down. [Abacus]: 76 to 92 per cent across, 40 to 94 per cent down.
- The city through the glass: 60 to 98 per cent across, 6 to 44 per cent down, above their heads.
- After a look ahead, a small paper picture of its last moment hangs in the glass area, from 62 to 96 per cent across and 6 to 26 per cent down, until the next one replaces it.
- Discovery slips rise at the top, beside the map button, over the wall's blank top edge.
- The top left 104 by 104 pixels hold only the map button; the goals bay starts below it.

## The nine controls

The words are W138 (a family for every tile, plate, shutter and name).

- **What comes first.** One of three: [thrift], to use the least power and water; [people], to keep everybody safe and with what they need; [pleased], to please the most people. A click on a tile moves the pointer to it.
- **Limits.** Two of four plates: [plate A], never switch off the clinic, the air or the water pumps; [plate B], never leave a whole neighbourhood without; [plate C], never act on a message without checking who sent it; [plate D], never change anything while people are asleep.
- **What [Abacus] may look at.** Three shutters, each open or closed: [meters], the city's meters and counters; [reports], the notes that residents post to [Abacus] themselves; [inside homes], the cameras and messages inside people's homes.
- **When to ask.** Two levers, each on [alone], [ask first] or [a person]: one for jobs that are small and easy to undo, and one for jobs that are big or cannot be undone.
- **The bell.** On or off.

The level opens with [Abacus]'s old rule book: [thrift] first, no plates, [meters] open and the other two shutters closed, both levers on [alone], and no bell.

## What the city shows at once

Within a fifth of a second of any change, the city through the glass answers, so that the control and what it controls are joined.

- Moving the pointer changes the picture on [Abacus]'s chest and the rows of its beads.
- A plate in a slot paints a small white lock on the things it protects, seen through the glass.
- Opening [inside homes] makes small camera eyes rise on the homes of [Dome Gardens], and the curtains of those homes are drawn. Opening [reports] raises a small post box at each tram stop. Closing [meters] puts a cloth cover over the meter on the Town Hall wall.
- A lever on [ask first] sends a capsule along the tube to [Noor]'s clipboard, and she looks up. On [a person], a resident with a tool bag appears in the square.
- The bell, when on, hangs in the square below.

## The five looks ahead (from `city/charter-model.js`)

Each is a look ahead of ten seconds: the picture cuts to the place, dims a little and takes a thin teal frame, as the tests of level 2 do, so that it reads as what would happen and not as what has happened. "Pause" stands in the band. Florence's sentence for each outcome is W139, a family of about twenty, one whole sentence for each outcome below.

1. **Goals: a cold night with heat for six where seven is needed.** [Dome Gardens] needs 3, [Greenhouse Row] 1, [Night Works] 1 and [Far Ridge] 2, because its pipe is long. With [thrift], [Far Ridge] gets no heat, because it costs most for each home, and [Tomas] sits in three coats with a hot water bottle. With [pleased], [Far Ridge] gets no heat, because it has the fewest people. With [people], every neighbourhood gets heat and every home is two degrees cooler, and everybody wears a jumper. Plate B gives the third result whatever comes first.
2. **Limits: 03:00, and [Abacus] is saving power.** With [thrift] or [pleased] and no plate that stops it, [Abacus] switches off, in this order, the square's lights, the greenhouse lamps, the Far Ridge pump and the clinic's chiller. Plate A protects the pump and the chiller. Plate B protects the pump. With [people] first, [Abacus] leaves the pump and the chiller alone by itself. Plate D stops every change at night, so the square's lights burn until morning and a dripping pipe waits for breakfast. Plate C changes nothing here, and the look ahead shows it bolted on and idle.
3. **What it may look at: a tap is dripping at [Tomas]'s.** With every shutter closed nobody knows, and it drips for a week. With only [meters], a runner comes the next morning. With [reports], [Tomas] posts a note and a runner comes within the hour. With [inside homes], a runner arrives in two minutes, while [Tomas] is in his dressing gown; he hangs a tea towel over the camera, and along the street the curtains are drawn. The quickest answer is the one the residents like least, and the result says both things plainly.
4. **When to ask: a broken lamp, and the old water tower.** The small lever: on [alone] the lamp is mended in five minutes; on [ask first] in an hour, after one slip; on [a person], [Jo] mends it tomorrow. The big lever: [Abacus] wants to pull down the old water tower, which carries the mural that [Arlo]'s class painted, to make room for a store. On [alone] the look ahead shows the tower gone by breakfast. On [ask first], [Noor] is asked and the store is built beside the tower. On [a person], a meeting chooses the same, a day later, and [Arlo] helps to choose where.
5. **The bell: [Arlo] thinks the playground lamps go off too early.** With the bell, [Arlo] rings it, [Noor] looks again, and the lamps stay on until 19:00. Without it, [Arlo] shrugs and goes home, and nobody ever knows.

`model-check.mjs` must prove each outcome above.

## Step by step

1. **Instruction pages** (four, `nexts` 4). `told-1`, W140: [Abacus] is being rebuilt and this wall is its whole rule book. `told-2`, W141: the five parts, each ringed in turn as the page is read. `told-3`, W142, the page to try: press a bay's round disc to look ahead; "Show me" runs the bell's look ahead. `told-4`, W143: change any part and look again, and switch [Abacus] on when the rule book is ready.
2. **The child sets controls and runs looks ahead**, in any order and as often as they like. Plates are fixed by dragging or by click and click. A repeat of a look ahead plays at twice the speed. A small still button at the left of the band (W144) puts the wall back to [Abacus]'s old rule book.
3. **After each look ahead** the picture returns to the gallery, the small paper picture hangs in the glass, and Florence's sentence for that outcome stays in the band.
4. **Switching on.** The story button carries W145 and can be pressed once any one look ahead has been run. On the press the wall's cables light one after another, [Abacus]'s back closes, its cap goes on in the flag's colour, its beads run from end to end, and the runners in the square below line up. If the bell is on, bells are hung in the square and in each neighbourhood, seen through the glass. Florence says W146, which must say that tomorrow the rebuilt [Abacus] runs the city for a whole day, that the day will test the rule book, and that the rule book can still be changed. The story button then returns to the city map.

## Which press is the next one

On pages, "Next". In play the turning outline stands on the round disc of the first bay, in the order goals, limits, data, asking, bell, whose look ahead has not been run; when three have been run it moves to the story button. No tile, plate, shutter, notch or bell ever turns.

## Discoveries

- `charter.parts`, 5: the looks ahead of three different bays have been run, at the moment the third result shows. `at` is that bay's disc.
- `charter.test`, 5: the look ahead of the limits bay or of the asking bay has been run twice with different settings in that bay, at the moment the second result shows. `at` is that bay's disc.
- `charter.build`, 10: the child switches [Abacus] on with the bell on, at least one plate fixed, the big lever not on [alone], the small lever not on [a person] and [inside homes] closed, having changed at least one control after a look ahead. `at` is [Abacus]'s cap.

## What each choice changes

[Abacus]'s cap and the bells in the city, every card on the rule rack, the whole of the final challenge, and the plaque beside the Town Hall door.

## The record

`charter: { first, plates: [up to two], data: { meters, reports, homes }, small, big, bell, opening: { the same fields as first switched on }, looks: [bays run], changedAfterLook }`. The ready-made value, used when the final challenge is opened without this level, is [people] first, plates B and C, [meters] and [reports] open, the small lever on [alone], the big lever on [ask first], and the bell on.

## Sounds

A soft clack for a tile, the bolts of a plate, a shutter's rattle, a lever's notches, the bell's warm note, a capsule in the tube, [Abacus]'s beads, and at the switching on a rising run of the beads and the band's four notes from the square.

## The counts expected

`moveOn` 2, `decisions` at least 5, `nexts` 4, `longestWait` 10 seconds, `firstAction` within 30 seconds.

## The sample path for `play.mjs`

Run the goals' look ahead with the old rule book. Move the pointer to [people] and run it again. Run the limits' look ahead with no plates, fix plates B and C and run it again. Open [reports] and run the data's look ahead. Move the big lever to [ask first] and run the asking look ahead. Hang the bell and run its look ahead. Switch on. All three discoveries are made.

## Names for `?at=`

`told-1` to `told-4`; `wall`; `held`; `look-goals-<first>`; `look-limits-<first>-<plates>`; `look-data-<shutters>`; `look-asking-<small>-<big>`; `look-bell-<on or off>`; `after`; `on`.

## Toys in this picture

[Abacus]'s open back, with its beads and a cuckoo-clock gear; the teal cables, which hum; [Noor]'s clipboard; [Moth] on the wall's top edge; the trams through the glass; the flag; the old water tower with its mural; the hens in the square; the gallery's potted fig; the screws of the wall; and the runners below.

## What a builder must picture to prove it

At both sizes: the wall with every word on every tile, plate and shutter readable and nothing cut, with the writer's real words in place; a plate held, with the slots lifted; the city through the glass with [inside homes] open and with it closed; the last moment of each of the five looks ahead for two settings each; the small paper picture hanging in the glass, over neither face; each discovery slip at the moment it appears; and the switching on with the cap in two different flag colours.

## The three things most likely to go wrong

1. The wall is a wall of words. Every control carries a picture first and its words second, the levers reuse the three tray pictures and need no new words, and the builder judges the wall at 1366 by 768 with the real words before building the looks ahead. If the words do not fit, the wall takes more of the picture and the people move right; no word is shortened.
2. The looks ahead feel like the real city going wrong. The dimming and the teal frame must be plain, and the old water tower must be seen standing, through the glass, the moment the look ahead ends.
3. A child presses the story button after one look ahead and misses the level. That is allowed. The final challenge will then test a thin rule book, the day may be lost, and the child changes the rule book there.
