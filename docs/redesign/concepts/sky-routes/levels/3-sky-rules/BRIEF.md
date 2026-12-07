# Step 3: Sky Rules

Read `DIRECTION.md` and `SHARED-DISTRICT-BRIEF.md` first. Build in this folder. Your port is 8824. You make no design decisions.

## The goal

The child writes the rules that the autopilot flies by: where drones must not fly, how big a gap they keep, and what heights they use. The child then sends out eight flights and sees that loose rules bring close calls and trouble, and that rules that are too strict bring waiting and long ways round.

It takes about 9 minutes. It reads `colour` and `pads`, and writes `rules`. The town is built with `hour: 15`, the child's pads, people on.

## The camera and the sky in layers

**The camera** for building is low and slanted, from the south-west: eye (−110, 62, 96), looking at (0, 8, −6), field of view 40, with the high haze and the afternoon light. It does not move while the child paints. During each wave of flights it moves slowly on a circle about the point it looks at, 7 degrees towards the south, and comes back when the wave ends.

**The cells.** Thin white lines on the ground (0.15 wide, at 0.5 opacity) show every cell of the sky. The four cells that are always closed carry grey-red glass (`#b8707a` at 0.25) and one sign between them: "Always closed".

**The three areas** each carry a picture sign standing 34 units above the ground on a thin post, large enough to read from this camera, and a name sign beneath it: a bell and "The school"; a heron and "Heron Lake"; an aeroplane and "The aeroplanes' way in". Their cells are outlined on the ground with a white dashed line 0.4 wide.

**The people.** The teacher stands in the playground, the ranger on the jetty and the pilot by the hangar, each at 3 times their size so that they can be seen from this camera.

**The height sheets.** The heights in use are shown as very faint sheets of glass over the whole plot (`#8fc8f0` at 0.10): one sheet at 22, or two at 18 and 26.

Drones and taxis are drawn at size 2.5 in the fleet's colour.

## The three rules

The band holds three rule cards side by side. All three can be used at any time; there is no order.

**Card 1, "No-fly zones".** The child paints cells in the picture. Resting the pointer on a cell outlines it in yellow. A click paints the cell, or rubs it out if it is painted. Pressing and dragging paints every cell the pointer crosses, or rubs every one out, according to what the first cell of the drag did. A painted cell gets `noFly` glass, which rises in 0.3 seconds with the kit's note. The card shows "No-fly squares: {n}" and a button "Rub out all".

Some cells cannot be painted: the cell of the launch point (10, 5), the cell of the hospital (2, 5), the cells of the three taxi stops (2, 8), (10, 2) and (10, 8), the cells of the child's three pads, and the four cells that are always closed. A click on one shows a sign over it for 2.5 seconds: "Drones must be able to land here." If one of the child's pads is on site 2, 4 or 5, its cell is part of an area, and the area's name sign gains a second line: "A pad is here, so drones must fly here."

**Card 2, "Gap between drones".** A slider with three stops, each with a small picture of two drones that far apart and its words: "1 drone long", "5 drones long", "20 drones long". It starts at "1 drone long". In the picture, two drones hover above the Depot at height 30 that far apart (2, 10 or 40 units), with a thin line and the same words between them, and move when the slider moves.

**Card 3, "Heights".** Two picture buttons: "Everyone at one height" (a picture of drones passing each other on one line) and "Going out low, coming back high" (a picture of two lines with arrows). It starts at one height. The sheets in the picture change with it.

## The eight flights

The test is eight flights in three waves. The child sets off each wave.

| Flight | Craft | From | To | Wave | Leaves |
|---|---|---|---|---|---|
| 1 | Delivery drone | launch | the child's first pad | 1 | at 0 seconds |
| 2 | Sky taxi | launch | `stops.west` | 1 | at 0 |
| 3 | Sky taxi | `stops.west` | launch | 1 | at 0 |
| 4 | Sky taxi | launch | `stops.lakeside` | 2 | at 0 |
| 6 | Delivery drone | launch | `hospitalPad` | 2 | at 2 |
| 7 | Delivery drone | launch | the child's second pad | 2 | at 4 |
| 5 | Sky taxi | `stops.oldTown` | launch | 3 | so that it arrives at second 8 |
| 8 | Delivery drone | the child's third pad | launch | 3 | so that it arrives at second 8 |

**Ways.** Each flight flies the way `findWay` gives from its start to its end, with the painted cells closed. Flight 3 flies the way of flight 2 backwards. A flight for which there is no way does not fly. Every craft flies at 16 units a second in this level.

**Heights.** With one height, every flight flies at 22. With two heights, a flight that leaves the launch point flies at 18 and a flight that goes to the launch point flies at 26. Every flight rises and comes down straight, in 1 second each.

**Meetings.** Before a wave is shown, work out its meetings as if nothing waited. For each pair of flights in the wave that fly at the same height, find the least distance between them while both are in the air, looking every 0.1 seconds. If it is under 4 units, the pair has one meeting, at that place and time. It is a head-on meeting if the two are flying in directions more than 150 degrees apart at that moment, and a crossing meeting otherwise.

**What the gap rule does at a meeting.**

- **1 drone long.** Nothing waits. The two pass each other and it is a close call: both wobble, `whoosh()` plays, and a white pin with "!" is left standing at that place.
- **5 drones long.** There is no close call. At a crossing meeting the flight with the higher number waits 1 second: on the roof if the meeting is at its take-off, or hovering 10 units before the meeting place. At a head-on meeting both stop 10 units apart and pass round each other to the right on a half circle of radius 5, and each loses 3 seconds.
- **20 drones long.** There is no close call. At every meeting each of the two waits 3 seconds, hovering 40 units apart or on the ground. And in a wave, every flight that leaves from the same place as an earlier flight of that wave is held 2 seconds more on the ground.

A craft that is waiting carries a small sign with a clock picture and the word "Waiting".

**Late.** A flight is late when its waits come to 3 seconds or more, or when its way is more than 1.5 times as long as the straight line.

**The three areas.** A flight whose way passes through a cell of an area has flown over that area. The first flight of the whole test to enter each area sets off what happens there, and a pin is left:

- The school: the children cover their ears, `bell()` plays, and the teacher's speech sign says: "We cannot hear the lesson."
- Heron Lake: the herons fly up, `flap()` plays, and the ranger's speech sign says: "The herons have flown off their nests."
- The aeroplanes' way in: the aeroplane is coming in to land as the flight arrives there and climbs away, `alert()` plays, and the pilot's speech sign says: "I had to climb away from a drone."

**What to expect,** with pads on sites 1, 3 and 6. With nothing painted, flights 2 and 3 fly over the school, flight 4 over Heron Lake and flight 5 over the aeroplanes' way in. With the five cells of the three areas painted, nobody does. With one height there are meetings between flights 1 and 2 (taking off together), 2 and 3 (head-on) and 5 and 8 (landing together); with two heights the head-on meeting is gone. So the rules that are good on everything are: the three areas painted and nothing else in the way, a gap of 5 drones long, and two heights. Then all 8 flights are on time with no close call. Check this, and check that 1 drone long gives at least 2 close calls, that 5 drones long with one height gives 6 of 8 on time, and that 20 drones long gives 5 or fewer on time. If any of these is not so, do not change a rule: report it.

No wave may take longer than 12 seconds at normal speed. If the play script measures longer, raise the flying speed, and only that number, until none does.

## The steps

### `build` (the first screen)

The level opens with the three cards live and the picture ready to paint. Beside the cards is one button, "Send one sky taxi with no rules". It is a help, not a gate: the child may paint at once.

**"Send one sky taxi with no rules"** sends one sky taxi from the launch point straight to `stops.west` at height 22 in 6 seconds. It flies over the school; the children cover their ears and the teacher's speech sign shows. Florence says: "The autopilot took the shortest way. Nobody had told it about the school." The button can be pressed again.

**Florence.** Step title: "Sky Rules". Words when the level opens: "Drones in the sky today: 8. The autopilot will fly them all, and it will do exactly what your rules say." and "It can see buildings and flies round them by itself. It knows nothing about the school, the herons or the aeroplanes unless you tell it." and "Paint no-fly zones on the town, set the gap and the heights, and then send out the flights."

When the child first paints a cell: "Drones will not enter a red square. They will find a way round." When the gap is moved she says the fact: "Drones will now keep 5 drones' length apart." (with the number chosen). When the heights are changed: "Drones going out will fly low, and drones coming back will fly high." or "Every drone will fly at the same height."

**Button.** "Send the first 3 flights" (yellow).

### `test` (three waves, each under 12 seconds)

Pressing "Send the first 3 flights" plays wave 1. From 2 seconds after a wave has started, the button for the next wave is on show: "Send the next 3 flights", then "Send the last 2 flights". The child may press it while the wave before is still in the air. While flights are in the air the child can click any pin that has appeared to read what happened there.

Each craft shows its number on a small sign. Its way is drawn ahead of it as a thin line of the fleet's colour.

**Florence.** Step title: "Your rules in the sky". During a wave she says what is happening as it happens, one sentence at a time, from these: "Flights 2 and 3 are flying towards each other at the same height." (head-on at one height), "Two flights are waiting for each other." (a wait), "A drone could not find a way and stayed on the ground." (no way), and the sentence of an area when it is flown over: "A sky taxi is over the school.", "A sky taxi is over Heron Lake." or "A sky taxi is in the aeroplanes' way." (with "A drone" when the craft is a drone).

### `result`

When the last wave has landed, the camera is back in its place and the pins and speech signs stay. The band shows three result rows, the picture first.

| Check | Picture | Sentence and mark |
|---|---|---|
| Kept away | The bell, the heron and the aeroplane, each plain or with a small drone over it | None flown over: "No flight went over the school, Heron Lake or the aeroplanes' way in." Tick. Otherwise one sentence for each that was flown over: "A flight went over the school, and the lesson stopped." "A flight went over Heron Lake, and the herons flew off." "An aeroplane had to climb away from a flight over the meadow." Dash for one, cross for two or three. |
| Safe gap | One small "!" pin for each close call | None: "No two flights came too close." Tick. One: "Two flights came too close once." Dash. More: "Flights came too close {n} times." Cross. |
| On time | A meter of 8 boxes | All 8: "All 8 flights arrived on time." Tick. 6 or 7: "{n} of 8 flights arrived on time. The others had to wait." Dash. 5 or fewer: "{n} of 8 flights arrived on time. The others waited or went a long way round." Cross. If any did not fly, add: "{m} could not find a way and stayed on the ground." |

A click on a pin shows a sign with what happened there: "Flights {a} and {b} passed here with only 1 drone's length between them.", "Flight {a} flew over the school here.", "Flight {a} flew over Heron Lake here.", "Flight {a} met an aeroplane here.", "Flights {a} and {b} met head-on here and had to pass round each other.", or "Flight {a} waited here for {s} seconds."

**Florence.** Step title: "What happened". She says one sentence for each of these that is true, in this order, and no others:

- An area was flown over: "The autopilot flew over a place it should keep away from, because no rule told it not to."
- There were close calls: "The gap rule let flights come very close to each other."
- There were head-on meetings with a gap of 5 or 20: "Flights going out and flights coming back met at the same height."
- The gap is 20 and flights were late: "With a very big gap, flights spend a long time waiting for each other."
- A way was more than 1.5 times the straight line, or a flight had no way: "Some no-fly zones are where nobody needed them, so flights had a long way round."
- All three rows are ticks: "Every flight kept to your rules, and every flight was safe and on time. The autopilot flew them. You decided how."

**Buttons.** "Keep these rules" (yellow) and "Change my rules and test again".

### `end`

**Camera.** A 2 second glide to eye (−60, 30, 60), looking at (10, 20, −10), field of view 45. Six craft of the fleet fly their ways at the heights of the child's rules, past the red glass of the child's zones.

**Florence.** Step title: "Your Sky Rules". Words: "These are the rules of the sky over Sky Routes now. Every drone will follow them."

**Buttons.** "Play again", or the button of `?next=` (yellow), on show from the start of the glide.

## Trying again

"Change my rules and test again" goes back to `build` with every rule as the child left it. The child may do this as often as they like. From the second test on, every wave plays at twice the speed, and Florence says once: "The flights go by faster this time."

Under the result rows, the list "Rules you have tried" holds one button for each test: "First test", "Second test" and so on. Pressing one shows that test's painted cells, gap, heights, pins, speech signs and result rows again, without flying. Under the buttons one line gives the rules of the test on show, for example: "5 no-fly squares, a gap of 5 drones long, two heights". "Keep these rules" keeps the test on show. The list follows the rule for lists in `DIRECTION.md` section 10.

## The record

Reads `colour` and `pads`. Writes `rules` for the test on show: `painted`, the painted cells; `zones`, with `school`, `lake` and `planes` each true when every cell of that area is painted; `extra`, the number of painted cells outside the three areas; `gap` (1, 5 or 20); and `heights` (1 or 2).

## Counting for the lessons

Presses that only move the story on: "Keep these rules" and the last button. That is 2. The three "Send" buttons cause the flights and are not counted. Real decisions: each cell painted or rubbed out, each change of the gap and each change of the heights. The sample path makes 14. The longest wait is the longest wave, under 12 seconds, and the next wave can be sent from 2 seconds in. The first action is possible at once.

## The address and `window.sky`

`?at=result&paint=4.7,10.3,11.3,10.7,11.7&gap=5&heights=2` opens the result of those rules, with cells as `i.j`. `?tried=` takes earlier tests in the same form, separated by semicolons. `window.sky` also has `cellSpot(i, j)`, the place of a cell on the screen, and `test()`, which gives back the numbers of the result on show.

## The sample path for `play.mjs`

Press "Send one sky taxi with no rules"; picture at 4 seconds. Paint cell (4, 7); picture. Leave the gap and heights as they are. Send the three waves, with a picture 3 seconds into each. Picture of the result (the lake and the aeroplanes flown over, close calls, all on time). Click one pin; picture. Press "Change my rules and test again". Paint (10, 3), (11, 3), (10, 7) and (11, 7) by dragging across each pair, and also (7, 6), (7, 7), (8, 6) and (8, 7); set the gap to 20; set two heights; picture. Send the three waves; picture of the result (kept away, safe, but late). Press "Change my rules and test again". Rub out (7, 6), (7, 7), (8, 6) and (8, 7); set the gap to 5; picture. Send the three waves; picture of the result (three ticks) with the list of three tests. Press "Keep these rules"; picture of the end. With `--again`: before keeping, press "First test", take a picture, press "Third test", then keep. Click a cell that cannot be painted once, for a picture of its sign.

## How you will know it is finished

- The level opens with the picture ready to paint and the three cards live.
- Painting by click and by drag works, a painted cell can be rubbed out, and the cells that cannot be painted say why.
- The three areas can be found at a glance, and no sign covers a cell of an area or a person's face.
- The numbers under "What to expect" come out as written.
- Changing any rule changes what happens in the sky and in the result.
- Every close call, wait, head-on meeting and flight over an area leaves a pin that can be clicked.
- No wave is longer than 12 seconds at normal speed.
- Trying again works any number of times, earlier tests can be shown again, repeats are twice as fast, and no button in the list is cut.
- `play.mjs` prints `moveOn` 6 or fewer, `decisions` 5 or more, `longestWait` 12 seconds or less and `firstAction` under 30 seconds.
- The three rule cards and their words fit in the band at 1280 by 720, 1280 by 680 and 1024 by 768 with no text under 14 pixels. If they do not fit side by side, make the band taller for this level.
- Every sentence is word for word as written here.
- `play.mjs` and `play.mjs --again` run through with no page error.
