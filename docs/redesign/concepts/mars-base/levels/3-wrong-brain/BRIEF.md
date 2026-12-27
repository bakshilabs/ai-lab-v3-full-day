# Level 3: Wrong Brain

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads comes from the writer's file; the numbers W71 to W101 are in `../../WORDS-NEEDED.md`. About 9 minutes. Port 9443.

## What this level is for

Part 2: "Choose the right model or decision rule for a specific base problem." Keeper has three brain cards and three jobs, and in the hurry of unpacking each card went into the wrong slot. The data is now correct. The child slots cards into jobs, runs a day, and sees the same correct data produce different decisions. The child finds that each brain is good at one kind of job, that a brain can look excellent on easy days and fail on the real one, and that a good brain may still need its rule set properly. The kind of play is an experiment at a bench: change one thing, run it, compare the strips.

## Place, camera, time and light

Sol 2, 13:00, in the Control Room under the clear dome, in bright noon light. Through the wide window behind the table are the solar field and, on the far horizon, a thin brown band of dust haze. The camera stands at the long light table at a child's eye height and looks across it at Keeper, and does not move in this level.

## Who is there

Keeper is the left third of the picture. Commander Noor and Idris lean on the far side of the table at the right, seen from the waist up, 170 pixels tall. Idris winces and grins at each result. Scoot waits by the door with its lamp turned towards the bench.

## The three brain cards

Each card is 110 pixels wide and 150 tall in the rack, with a picture on its front and its rule on its back. The backs are pictures with one sentence each (W74 to W76).

- **The Line brain.** Front: a dial with one line across it. Rule: it acts when the number crosses the line that somebody has set.
- **The Pattern brain.** Front: two matching zigzags. Rule: it acts when the readings make a shape it has seen before.
- **The Tomorrow brain.** Front: a line of dots that carries on as a dotted arrow. Rule: it looks at how the number has been moving and works out where it will be later.

## The three jobs

- **Warm the Bunk Room** (heat, orange triangle). The day to run is "Last night".
- **Make the battery last the night** (power, violet star). The days to run are "A sunny day", "A calm night" and "Today".
- **Look after the pump** (water, blue drop). The day to run is "This morning".

As found: the Pattern brain is in the heat job, the Line brain is in the power job with its line at 3, and the Tomorrow brain is in the pump job. The Line brain's line for heat, when the child first puts it there, stands at 8.

## The arrangement of the screen at 1280 by 720

- **Keeper's rack** is from 40 to 330 across and 100 to 520 down: three slots one above another, each 290 wide and 130 high. On the left of each slot is the job's picture with its shape, 100 pixels; on the right is the socket with its card. Keeper's two eye lamps and digital clock are above the rack between 90 and 100 down, to the right of the area kept clear for the slip.
- **A job is chosen** by clicking its picture, which has a yellow ring. The chosen job's slot stands forward.
- **A card is lifted** by a click or the start of a drag. While it is lifted its back is shown as a pale note beside it, 260 by 150 pixels, to the right of the rack. A click on a slot, or a drop on it, puts the card there, and the card that was there goes to the lifted card's old slot.
- **The day strip** is a sheet of paper on the light table from 360 to 900 across and 100 to 330 down. It shows the day's readings as a drawn line from left to right with the hours in figures along the foot. When a day runs, a marker moves along it for six seconds, and each decision of the brain drops onto the line as a small white flag with a picture of what it switched. With the Line brain, the line itself is drawn dashed across the strip with a yellow handle at its right end, which the child drags up or down in whole steps, or sets by clicking a mark on the scale.
- **The days** are yellow buttons in a row from 360 to 900 across and 340 to 378 down, one for each day of the chosen job.
- **Earlier strips** stand below as three slim strips from 385 to 525 down, each 45 pixels high, with the card's picture at the left, the day's name, the outcome sentence, and at the right the mark. A click on one puts it back on the table. The newest three for the chosen job are kept in view, and a small still button, "Older tries", shows the rest.
- **The window on the base** is a square window in the right wall, from 930 to 1250 across and 100 to 400 down, through which the room concerned is seen as a small live view while the day runs. It is part of the scene and cannot be pressed.
- **"Run the day"** is the story button at the right end of Florence's band, with "Pause" at the left while a day runs.

## The results that must come out (`hab/brain-model.js`)

**Warm the Bunk Room, "Last night".** The night outside cools the room towards 6 degrees.

| Card | What happens | Mark |
|---|---|---|
| Pattern brain | The heater is switched on and off 14 times. The room swings between 12 and 24 degrees. Idris wakes four times. | Cross |
| Tomorrow brain | The heater comes on early and goes off late. The room swings between 15 and 25. | Dash |
| Line brain, line at 6 to 14 | The heater first comes on at the line (at 8 degrees as found). The room stays within two degrees above the line all night, which is too cold. | Cross |
| Line brain, line at 15 to 17 | The room stays within two degrees above the line. Idris sleeps in a hat. | Dash |
| Line brain, line at 18, 19 or 20 | The room stays within two degrees above the line. The heater is on for 5, 6 or 7 hours. Idris sleeps. | Tick |
| Line brain, line at 21 to 24 | The room is too hot. Idris kicks his covers off. | Dash |

**Make the battery last the night.** The battery holds 10. Night lasts from 19:00 until dawn at 06:30. The base uses 1 an hour at night and half that while it is saving power. A battery filled by a sunny day starts the night at 10.

| Card | "A sunny day" | "A calm night" | "Today" (the sun fades from 13:00, and the battery starts the night at 6) |
|---|---|---|---|
| Line brain, line at 2 to 5 (3 as found) | Passes | It starts saving at 02:00 and has a little left at dawn. Passes | It starts saving at 22:00. The battery is empty at 04:00. The lights are out for two and a half hours before dawn and the crew find their torches. Cross |
| Line brain, line at 6 to 10 | Passes | It starts saving at 23:00 or earlier, hours before it is needed, and it would do so every ordinary night: the rooms are dim all evening. Dash | It starts saving at 19:00 and has a little left at dawn. Tick |
| Line brain, line at 1 | Passes | It starts saving too late and the battery is empty before dawn. Cross | The battery is empty before dawn. Cross |
| Pattern brain | Passes | It saves from 02:00, as on every ordinary night it has seen. Passes | Today looks like no day it has seen, so it does nothing. The battery is empty at 01:00. Cross |
| Tomorrow brain | Passes | Passes | At 15:00 it works out that the battery would be empty by 01:00, and starts saving at 19:00. There is a little left at dawn and no light goes out. Tick |

**Look after the pump, "This morning".** The pump gave three small knocks and a pause, again and again, for an hour, and then jammed.

| Card | What happens | Mark |
|---|---|---|
| Line brain | No knock is big enough to cross its line. The pump jams and Emeka frees it with his wrench. | Cross |
| Tomorrow brain | The shaking is not growing, so it expects no trouble. The pump jams. | Cross |
| Pattern brain | It knows the three knocks and the pause, and sends Scoot with the oil can after ten minutes. The pump runs on. | Tick |

Nobody is in any danger in any of these: a cold night, a dark hour with torches and a jammed pump are the worst that happens, and the window shows each as a small comedy.

## Step by step

1. **Three pages** (W71 to W73). The first says that Keeper's three cards are three different brains and that Idris plugged them in without labels. The second is a page to try: the child lifts a card and sees its back, with "Show me". The third says that the bench can run a day again with any card, and that nothing on the bench changes the real base until the child keeps it.
2. **Warm the Bunk Room.** It is the chosen job. The child runs "Last night" with the card as found, swaps cards, and drags the line. After each run Florence says what the card decided and what happened in the room, from the strip (W77 to W82). She says once that engineers call each of these brains a model (W83).
3. **Keep or go on.** When a run has a tick, "Keep this card here" appears in the band. The child may go on trying. On keeping, the real Bunk Room is seen in the window with its heater glowing steadily (W84).
4. **Make the battery last the night.** Commander Noor's bubble (W85) points at the haze and says that a dust storm is on its way. The three days are offered, with "A sunny day" first. Florence's sentences are W86 to W91. The first time a card that passed both easy days fails "Today", the two passing strips and the failing strip are held together on the table for the child to look at, with a held sentence (W92).
5. **Look after the pump.** One card and one slot are left. The child may simply keep them, and may also run "This morning" with any card (W93 to W95).
6. **The rack as the child leaves it.** Keeper's bubble (W96) reads out its three cards and jobs. If any job is kept with a card that did not earn a tick, nothing blocks the child: Florence lays that job's strip beside the best strip the child ran (W97) and the band offers "Change a card" and "Go on".
7. **The hand-over.** The window shows the Common Room at supper time. The lights go out on the crew, and Scoot's lamp is seen at the switch (W98).

## The discoveries

- `brain.assume` (5): the first time the child lifts a card and its back has been shown for one second. W99.
- `brain.real` (5): the first time the child runs "Today" with a card that the child has already run on a sample day in the power job. W100.
- `brain.revise` (10): after a run of a real day ("Last night", "Today" or "This morning") that ended with a cross, the child changes the card or the line in that job, runs the same day again, and it ends with a tick. Its slip's sentence is W101.

## Where the words wait, and which press is the next one

The pages, W83 and W92 wait for "Next". The next press is: a card on the page to try; "Run the day" whenever the card, the line or the day has changed since the last run; "Keep this card here" after a tick; the next job's picture after a keep; "Go on" at the end. Cards, days and the line's handle are yellow and still.

## What each choice changes

Keeper's rack shows the child's three cards in every later picture, and the next two levels use them: a job kept with an unsuitable card behaves in the story as its strip showed, in small ways that harm nobody. The Bunk Room's wall display shows the child's line. If the Tomorrow brain is in the power job, the battery's glass tube in the Storeroom is seen nearly full on the storm afternoon.

## How the child tries again

Everything on the bench can be run again without limit, every strip is kept, and a day that has been run before plays in three seconds. After keeping a job, a click on its picture opens it again.

## The record

Field `brains`: `{ heat: { card, line, runs }, power: { card, runs, sawEasyFail }, pump: { card, runs } }`. Ready-made value: `{ heat: { card: 'line', line: 19, runs: 4 }, power: { card: 'tomorrow', runs: 5, sawEasyFail: true }, pump: { card: 'pattern', runs: 1 } }`.

## Sounds

Each card has its own two notes when it seats. The marker's soft tick along the strip. The heater's tick in the window; a small "pop" when the lights go out; the pump's three knocks and a pause, which is a real rhythm the child can hear; Scoot's oil can.

## The counts expected

Presses that only move on: at most 5. "Next" presses: 5. Decisions: at least 6. Longest wait: 6 seconds. First action within 30 seconds.

## The sample path for `play.mjs`

Turn the pages; lift the Pattern brain; run "Last night" as found; put the Line brain in the heat job and run (line at 8); drag the line to 19 and run; keep; power job: run "A sunny day" and "A calm night" with the Line brain; run "Today"; read the held sentence; put the Tomorrow brain in and run "Today"; keep; keep the pump's card after one run; go on. A second path, `--careless`, keeps the heat job with the line at 8 and goes on. A third, `--all`, runs every card on every day and checks every result against the tables.

## Names for `?at=`

`told-1`, `told-2`, `told-3`, `heat-found`, `heat-line-8`, `heat-line-19`, `heat-kept`, `power-sunny`, `power-today-line`, `power-held`, `power-today-tomorrow`, `pump`, `rack`, `rack-poor`, `handover`.

## Finished when

- Every row of the three tables comes out of `hab/brain-model.js`, for every card and every whole step of the line from 6 to 24.
- The three cards can be told apart by their pictures alone at 110 pixels, and no card is drawn as cleverer, newer or shinier than another.
- A decision's flag always stands on the strip at the hour it was made, and the window shows the same thing at the same moment.
- The marker, the flags and the window never disagree with Florence's sentence, which is made from the same result.
- With three strips held together in step 4, each can be read and nothing covers the rack.
- The haze on the horizon is not yellow, and nothing in the picture is yellow except the rings, the handle and the buttons.
- Noor and Idris are never covered by a strip or a note, and Idris reacts to every result.

## The three things most likely to go wrong

1. The strip reads as a school graph. Draw it as a pen line on paper with pictures for the decisions, keep only the hours along the foot, and let the window carry the meaning.
2. The child swaps cards without looking at a result. The band offers "Run the day" as the next press after every change, and "Keep this card here" only after a run.
3. The lesson becomes "the Tomorrow brain is the best". Make the pump job's result for the Tomorrow brain as plainly poor as the power job's result for the Pattern brain, and let Keeper's last bubble name each card with its own job.
