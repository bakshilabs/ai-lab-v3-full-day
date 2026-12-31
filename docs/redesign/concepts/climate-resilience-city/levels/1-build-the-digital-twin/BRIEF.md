# Level 1: Build the Digital Twin

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names of buttons. About 7 minutes. Port 9642.

## What this level is for

The Twin is a flat grey table. The child lays seven map layers on it and it becomes the town. Three patches of the ground layer have no measurements and one layer is not on the rack at all. A short test shower shows what the Twin can and cannot do with what it has. The child finds out that a model is built from layers of information, that it is more useful when the important ones are there, and that where information is missing or old the Twin shows a gap and does not pretend.

The record: "Layer a simplified 3D town map using ground height, rivers, roads, buildings, drains, trees and paved areas. Toggle the layers and place a few missing measurement markers." "Missing or old information is shown as a visible gap rather than silently filled in."

## Place, camera, time and light

Day 1, 10:30, bright. The Lantern Room, the standing camera. Kofi is at the west end of the table beside the layer rack, at least 240 pixels tall from the table's edge. Marisol is at the north side with a mug. The real town is sharp and sunny in the windows.

## The arrangement in the picture of 1280 by 524

- **The Twin** takes 300 to 960 across and 150 to 500 down.
- **The layer rack** stands at the left, 20 to 270 across and 100 to 500 down: an upright wooden rack that holds glass sheets on edge like plates. Six sheets stand in it at the start, each 60 pixels apart, each with its picture and name on a tab at its top edge and a yellow ring round the tab: ground height, rivers, roads, buildings, drains, and a clipped pair of paved sheets. The drains sheet's tab carries the year 2009 and the two paved sheets carry 2012 and 2024.
- **Kofi's map tube** leans on the rail at 290 across and 100 to 200 down, with a green band. It carries a yellow ring from step 4 on. The trees sheet is inside it.
- **The layer switches** are a row of seven small brass tumbler switches on the near rim of the table, 320 to 940 across and 470 to 510 down, each 80 pixels wide on a yellow plate with its layer's picture. A switch shows only when its layer is on the table.
- **The survey markers** are three small poles with the child's flag in a pot on the rim at 980 across and 430 to 500 down, on a yellow plate, from step 3 on.
- **The side column**, 980 to 1270 across and 100 to 420 down, holds only the picture from Kofi's camera (step 3) and the two brook staffs side by side (step 5).
- **The tray** in Florence's band holds [pour a test shower], and the story button at the right.

## The layers, and what each does to the Twin

| Sheet | What rises or appears | What a test shower does without it |
|---|---|---|
| Ground height | The pins rise into High Wood, the knoll, the river's valley and Sandy Rise, in a wave from where the sheet touched | The water lies as one flat film and goes nowhere |
| Rivers | The Wend, Mill Brook and the harbour fill with still teal light | Water runs to the valley and stays as a long puddle |
| Roads | Warm grey ribbons, and the tiny bus begins its round | No change to the water; Florence says so, because not every layer changes every answer |
| Buildings | White blocks rise on their pins, the five key places with an accent colour | Water crosses the squares where houses are |
| Drains (2009) | Small round lids along Low Street, the Quay and New Meadow, each with a fine line to the river | Puddles stay on Low Street and the Quay |
| Paved (2012 or 2024) | Pale flat tiles; in 2024 New Meadow's drives and a second car park appear | Less water runs off New Meadow |
| Trees | Green cones over High Wood and along the brook | Mill Brook rises to 40 centimetres at its staff; with the sheet, to 25 |

**The three gaps** in the ground height sheet are Brook Meadow (3 to 5, 3), Marsh Field (17 to 21, 11 to 14) and the west end of Sandy Rise (2 to 6, 14). Their pins stay flat and are hatched, and no water is drawn on them.

**Results that must come out** (`model-check.mjs`): a test shower of 20 millimetres in 30 minutes on damp ground gives 40 centimetres at the brook staff (6, 7) without the trees layer and 25 with it; with the paved sheet of 2012 the water at the school gate (8, 11) is 0, and with 2024 it is 5; each gap, while unmeasured, widens the range at the nearest key place by at least 5 centimetres.

## Step by step

1. **The pages `told-1` to `told-3`.** `told-1`: Kofi, the rack, and that each sheet is one layer of facts about the town (W-T1), with Kofi's bubble (W-T2). `told-2` is the page to try: carry a sheet to the table (W-T3), with "Show me", which carries the rivers sheet half way and puts it back. `told-3`: a sheet can be held up to the window first to see what it maps (W-T4). The last page's button is [build the Twin] (W-T5).
2. **`rack`.** The child takes any sheet by its tab. Held, the sheet hangs from the pointer and swings. While it is over the windows (above 150 down), the things it maps are ringed in teal in the real town behind it, seen through the glass sheet: every road for the roads sheet, the river and brook for rivers, and so on. That is the close look that makes `twin.layers`, on the fourth different sheet. Carried over the table, the sheet is pulled square in the last 60 pixels and laid. The layer appears as the table above says. Florence states in one sentence what the layer is and what the Twin can now show (W-T6, one for each of the seven layers). Sheets may be laid in any order. The clipped paved pair is laid as one, with 2024 on top.
3. **`gaps`.** When the ground height sheet is down, its three hatched patches show. Kofi says that nobody has measured there (W-T7, a bubble), and Florence states that the Twin shows a gap where it has no measurement (W-T8), held. The marker pot appears. The child takes a marker and plants it on a hatched patch. The side column shows Kofi's camera: the real place, with Kofi walking in with the survey pole, planting it with the child's flag, and holding up his thumb. Then the patch's pins rise in a small wave, the hatching goes, and Florence states what was found (W-T9, one for each patch: Brook Meadow is a shallow bowl, Marsh Field is the lowest land in the town, Sandy Rise is higher than its neighbours). A patch may be left; the level never forces it.
4. **`free`.** With at least five sheets down, [pour a test shower] shows in the tray, still. The map tube gets its ring. Nothing has the outline, because what to do next is the child's own choice: pour, measure, switch a layer off and on, wipe the paved sheets, or open the tube. Florence says what can be done (W-T10).
5. **`shower`.** On [pour a test shower], the Twin rains for 8 seconds and the water moves. A staff rises at the brook, at (6, 7), with its figure. The side column keeps a small picture of the Twin at the end of each shower with the brook's figure, the newest two side by side. Florence states the brook's depth and which layers were on (W-T11, a pattern with the figure). Marisol looks from the Twin's High Wood to the real one in the window and says in a bubble, the first time a shower is run without the trees sheet, that the hill outside is covered in trees (W-T12).
6. **`tube`.** The child clicks the map tube. Kofi slides out the trees sheet and stands it in the rack with a ring (W-T13, a bubble). The child lays it, and High Wood turns green. The next shower ends with two brook staffs side by side, 40 and 25, which makes `twin.add`. Florence states the two figures and the one thing that changed (W-T14), held.
7. **`wipe`.** When the paved sheet is on the table, a brass slider shows on the table's east rim at 965 across, 200 to 420 down, on a yellow plate. Dragged up and down, it wipes the Twin between 2012 and 2024 along a line that crosses the table: on one side of the line New Meadow is fields, and on the other it is drives and a car park. Both years' tabs stand at the two ends of the slider. When the slider has been at each end once, `twin.versions` is made, and Florence states what is different between the two years (W-T15). Two yellow buttons then stand at the slider's ends, [use 2012] and [use 2024], with no outline, and the chosen one's tab lifts. The child can change it at any time.
8. **`switches`.** Any layer can be switched off and on with its tumbler. Off, the layer sinks or fades in a wave and its switch tilts down. A shower runs with whatever is on.
9. **`done`.** [go on] shows in the tray from the moment the ground height, rivers and buildings sheets are down, still, and has the outline when all seven are down. Pressed, three result lines show in the side column, each a short name of a check with its count and its mark (W-T16 to W-T18): layers on the Twin, out of 7; gaps measured, out of 3; and which year's paved sheet is in use. Florence's sentence is chosen by the record (W-T19, three cases: complete; some gaps left; a layer left off). She states, where it applies, that the Twin will show a wider range near a gap.

## Which press is the next one

Named in each step. In `rack` the next sheet in the rack's own order has the outline until the first sheet is laid, and after that no sheet has it. In `free`, `wipe` and `switches` nothing has it.

## Discoveries (each once only)

- `twin.layers`: the fourth different sheet held up to the window. `at` is the ringed things in the window.
- `twin.versions`: the slider has been at both ends. `at` is New Meadow on the Twin.
- `twin.add`: step 6, the second brook staff. `at` is the two staffs.

## Raising the level here

- **Visual.** The table begins as a flat sea of 384 pale pins with window bars of sunlight across them, and ends as a white town with a teal river, lit from below. Each glass sheet refracts the window light as it is carried and throws a faint coloured shadow of its picture on the floor. The real town is in sharp sun behind every sheet.
- **The feel of the main action.** A sheet hangs from its top edge and swings behind the pointer with a tenth of a second of lag. Over the table it is caught and pulled square, as if by a magnet. The pins under it begin to rise while it is still 40 pixels above them, so the town seems to grow towards the child's hand.
- **Effects.** The pin wave for every layer, travelling outward from where the sheet first touched. The teal rings in the real town, seen through the held sheet. The wipe line, which crosses the table with a bright edge and leaves a different year on each side. Hatching that does not move, among everything that does.
- **The moment.** The hills rising under the ground height sheet.
- **Sound and music.** The working piece. Each of the seven layers lands with its own chime, and the seven are one chord, so a complete Twin sounds finished and one with a layer off sounds open. The pin wave is a run of wooden ticks that crosses the speakers with it. The wipe slider has a soft glassy sweep. The test shower is the Twin's glass-bead rain, eight seconds. Kofi's radio crackles and gives two notes when a pole is planted.

## What each choice changes

The Twin keeps exactly these layers, gaps and year in every later level and on the map. Three survey poles with the child's flag stand in the real town where gaps were measured. A layer left off stays off, and its consequences follow: without the drains layer the Twin's later forecasts for Low Street are deeper, and Florence states which layer is off whenever a forecast is given.

## How the child tries again

Everything in this level can be undone and redone: a sheet can be lifted off by its tab, a switch turned, the year changed. A shower can be run as often as the child likes, and repeats take 4 seconds.

## The record

`twin: { layers: [...], gaps: [...measured], paved: 2012 | 2024, showers: n, first, shown }`. Ready-made: all seven layers, all three gaps measured, 2024.

## The counts expected

`moveOn` 4, `decisions` at least 5, `nexts` 5, `firstAction` within 30 seconds of the last page, `longestWait` at most 10 seconds.

## The sample path for `play.mjs`

The pages with "Show me"; ground height held to the window, then laid; rivers, roads and buildings each held up and laid; drains; paved; one marker on Marsh Field; a shower; the tube; trees; a shower; the slider to both ends; [use 2024]; the other two markers; [go on]. A second path, `--careless`, lays three sheets and presses [go on].

## Names for `?at=`

`told-1` to `told-3`, `rack`, `held`, `height`, `gaps`, `marker`, `free`, `shower`, `tube`, `two-staffs`, `wipe`, `switch-off`, `done`.

## Finished when (each with a picture at both sizes)

1. A held sheet shows the real things it maps ringed in the window behind it.
2. The pin wave is seen in three pictures a quarter of a second apart.
3. The three hatched gaps can be told from measured ground at a glance and carry no water in a shower.
4. Kofi and the pole can be seen in the side column's camera picture, with the child's flag.
5. The two brook staffs show 40 and 25 with their words.
6. The wipe line crosses the table with a different year on each side.
7. No sheet, ring, staff or slip lies over a switch, the marker pot or the tray.
8. `mouse.mjs` lays every sheet by drag and by click, then click, with the real mouse.

## The three things most likely to go wrong

1. The level could become ticking seven boxes. Each layer must change the Twin so plainly that the child wants to see the next one.
2. Seven tabs in a rack are small. Each tab has a click area 56 pixels wide and lifts under the pointer.
3. The teal rings in the window may be lost behind the people. Kofi and Marisol stand where the plan puts them, and the rings are drawn on the glass side of them.
