# Step 5: Thirty in the Sky

Read `DIRECTION.md` and `SHARED-DISTRICT-BRIEF.md` first. Build in this folder. Your port is 8826. You make no design decisions.

## The goal

This is the final challenge. Thirty craft fly for a whole day and the child cannot steer any of them. The child sets off the morning, the afternoon and the evening, sees what goes wrong when the day brings something no rule covers, gives the autopilot the missing rules, and runs the parts again until the day goes well.

It takes about 10 minutes. It reads `colour`, `pads`, `rules` and `way`, and writes `fleet`. The town is built with the child's pads and people on, and the clock and the light move through the day.

## The camera

The camera circles the town slowly, high up: its eye is on a circle of radius 150 round the point (−3, 0, −3), at a height of 95, looking at (−3, 6, −3), field of view 40. It starts due south and moves east, a quarter of the way round in each part of the day, so the three parts are seen from three sides. It stands still whenever nothing is flying. When the child clicks a pin, it does not move; the pin's sign opens where it is.

Craft are drawn at size 2.5 in the fleet's colour, with trails 8 units long. The child's no-fly zones show as faint red glass. From 16:00 the light turns towards dusk, and windows and craft lights begin to glow.

## The thirty craft

All fly to and fro all day at the heights of the child's rules, by the way `findWay` gives with the child's zones closed, and stop 3 seconds at each end.

- Delivery drones 1 to 12 fly between the launch point and the child's three pads, four to each pad.
- Delivery drones 13 to 16 fly between the launch point and `hospitalPad`.
- Delivery drones 17 to 20 fly between the launch point and the points (−12, −48), (6, −36), (60, −18) and (66, −3).
- Sky taxis 21 and 22 fly between the launch point and `stops.west`; 23 and 24 between the launch point and `stops.lakeside`; 25 and 26 between the launch point and `stops.oldTown`; 27 between `stops.west` and `stops.oldTown`; 28 between `stops.lakeside` and `stops.oldTown`.
- Emergency drone 29 stands on the hospital roof and flies to `stops.oldTown` at 17:30. Emergency drone 30 stands on the hospital roof all day.

Delivery drones fly at 4.5 units a second and sky taxis at 3.5. Craft number k starts 0.4 × k seconds after its part begins, from where it was. Clicking a craft at any time shows a sign over it: "Drone {k}. The autopilot is flying it by your rules." or "Sky taxi {k}. The autopilot is flying it by your rules."

## The day in three parts

A part plays in 10 seconds the first time it is run, and the Sky Tower's clock runs through its hours evenly. The child sets off each part.

| Part | Clock | What the day brings |
|---|---|---|
| The morning | 8:00 to 12:00 | At 10:00 it is market day: thirty extra parcels arrive at the Depot at once. A pile of parcels appears on the Depot roof and a sign stands over it: "Market day: lots of parcels at once". |
| The afternoon | 12:00 to 16:00 | From 12:00 to 13:00 a strong wind blows from the west: pale streaks cross the picture, trees lean, the windsock stands out, `wind(true)` plays, and a sign stands at the top of the picture: "Strong wind". From 14:00 to 15:00 one of the child's pads is closed for repair: two crew members and four cones stand on it under a sign, "Closed for repair". On the first run of the afternoon it is the child's first pad, on the second run the second pad, and so on in turn. |
| The evening | 16:00 to 19:00 | At 16:00 the sensor of Drone 17 breaks: an orange light flickers on it and a sign follows it, "Drone 17: sensor broken". At 17:30 the emergency drone flies from the hospital to Old Town. |

## The rules

There are eight rule cards in two groups. The first group holds the rules the child made before, as they stand in the record. The second holds four rules for surprises, and each of those begins as "No rule yet".

**Rules you made before**

| Card | Choices |
|---|---|
| "No-fly zones" | Three switches, each on or off: "The school", "Heron Lake", "The aeroplanes' way in". Each starts as `rules.zones` has it. If one of the child's pads is on site 2, 4 or 5, that area's switch is off and cannot be turned on; beside it stand the words "A pad is here, so drones must fly here." and a button, "Move the pad". Pressing it moves that pad to the first free site of 3, 6, 7 and 1 for the school, of 6, 7, 1 and 3 for the lake, and of 7, 1, 3 and 6 for the meadow; the pad is seen to move in the town; and the switch turns on. If `rules.extra` is 6 or more, a fourth line reads "Extra no-fly squares: {n}", with a button "Take them away". |
| "Gap between drones" | "1 drone long", "5 drones long", "20 drones long" |
| "Heights" | "Everyone at one height", "Going out low, coming back high" |
| "Make way for an emergency" | "No path", "Narrow path", "Wide path", "The whole sky" |

**Rules for surprises**

| Card | Choices after "No rule yet" |
|---|---|
| "When lots of parcels come at once" | "Send every drone at once", "Send one drone at a time", "Send drones in small groups" |
| "When the wind is strong" | "Keep flying as usual", "Everyone lands until the wind drops", "Fly slowly and leave a bigger gap" |
| "When a pad is closed" | "Wait in the air above it", "Go to the next nearest pad", "Take the parcel back to the Depot" |
| "When a drone's sensor breaks" | "Keep flying", "Land on the nearest pad and call for help", "Stop and stay in the air" |

With "No rule yet" the autopilot does what the first choice of that card says, because that is what it does when nobody has told it anything else. Once the child has chosen, "No rule yet" cannot be chosen again.

**Where the cards are.** The cards are on a paper board that fills the picture, in two columns, one for each group, each card showing its title and its choices as buttons with the chosen one marked by a thick outline and a tick shape. The board is open whenever nothing is flying and the child presses "My rules", and it closes with "Back to the sky". Under the title of each surprise card, once its part of the day has been run, one line says what happened last time under that rule, for example "Last time: 3 close calls." or "Last time: nothing went wrong." A change of rule takes effect in the next part that is set off.

## What happens: the table of the day

Everything that goes wrong comes from this table and from nowhere else. Each line is one thing that happens, at a clock time and a place, and leaves a pin there. There are three kinds: a close call (two craft pass very close, wobble, a white ring opens, and the pin carries "!"), a late flight (a craft hovers with a "Waiting" sign, and the pin carries a clock picture) and a noisy moment (a craft hovers low, the people below cover their ears, and the pin carries an ear). To show one, steer the nearest craft of a fitting kind smoothly to that place over the 2 seconds before, and let them return to their ways afterwards. A click on a pin shows its sentence.

| When this is so | Part | What happens (time; place; kind) | The pin's sentence |
|---|---|---|---|
| The school switch is off | Morning | 8:40; the school; noisy | "A drone flew over the school during a lesson." |
| The school switch is off | Afternoon | 15:10; the school; noisy | "A drone flew over the school during a lesson." |
| The lake switch is off | Morning | 9:20; Heron Lake; close call (the herons fly up) | "A drone met the herons over Heron Lake." |
| The aeroplane switch is off | Morning | 11:00; (39, 15); close call (the aeroplane climbs away) | "An aeroplane had to climb away from a drone." |
| Gap 1 | Morning | 8:10 at (39, −9) and 10:30 at (18, 0); close calls | "Two drones came very close. The gap rule let them." |
| Gap 1 | Afternoon | 14:20 at (6, −30); close call | the same |
| Gap 1 | Evening | 16:40 at (−20, 0); close call | the same |
| Gap 20 | Morning | 8:30 at (39, −9), 9:50 at (0, 10), 11:30 at (−30, −5); late | "This drone waited a long time for a very big gap." |
| Gap 20 | Afternoon | 13:40 at (40, 20), 15:30 at (20, −30); late | the same |
| Gap 20 | Evening | 16:50 at (−40, 20); late | the same |
| One height, and gap 1 | Morning; Afternoon | 9:40 at (−10, 5); 15:50 at (20, −10); close calls | "Two drones met head-on at the same height." |
| One height, and gap 5 or 20 | Morning; Afternoon; Evening | 9:40 at (−10, 5); 12:40 at (20, −10); 16:20 at (−25, 10); late | "Two drones met head-on and had to pass round each other." |
| Extra no-fly squares, 6 or more | Morning; Afternoon | 10:10 at (0, −40); 14:50 at (−45, 5); late | "This drone had a long way round your no-fly zones." |
| Parcels: no rule, or every drone at once | Morning | 10:05 and 10:15 at (39, −9), close calls; 10:20 at (36, 6), noisy | "Thirty drones took off together and came very close." and, for the noisy one, "A crowd of drones was very loud over Market Row." |
| Parcels: one at a time | Morning | 10:20, 10:40, 11:00, 11:20, 11:40 at (39, −9); late | "This parcel waited a long time for its turn." |
| Parcels: small groups | Morning | nothing | |
| Wind: no rule, or keep flying | Afternoon | 12:10 at (0, −30), 12:30 at (−40, 10), 12:50 at (45, 20); close calls | "The wind pushed a small drone sideways towards another." |
| Wind: everyone lands | Afternoon | 12:05 at (39, −9), 12:15 at (−57, −33), 12:20 at (36, −45), 12:30 at (−60, 27), 12:40 at (36, 27), 12:45 at (−57, −9), 12:55 at (6, −36); late | "This drone sat on the ground until the wind dropped." |
| Wind: slowly, with a bigger gap | Afternoon | nothing; every craft flies at half speed with twice the gap while the wind blows | |
| Closed pad: no rule, or wait above it | Afternoon | 14:10 and 14:40 at the closed pad, noisy; 14:20, 14:30 and 14:50 at the closed pad, late; four drones hover in a ring above the pad for the hour | "Drones waited in the air above the closed pad, and it was loud below." and, for the late ones, "This drone waited for the closed pad to open." |
| Closed pad: next nearest pad | Afternoon | nothing; drones for the closed pad land on the nearest other pad or at the Depot, and a walker carries the parcels across | |
| Closed pad: back to the Depot | Afternoon | 14:15, 14:25, 14:35 and 14:45 at (39, −9); four journeys are not finished | "This drone took its parcel back to the Depot. It was not delivered." |
| Sensor: no rule, or keep flying | Evening | 16:10 at (−30, −20), 16:25 at (−5, −5), 16:45 at (20, 10); close calls, each with Drone 17 | "Drone 17 could not tell what was ahead of it, and came very close to another." |
| Sensor: land and call for help | Evening | nothing; Drone 17 lands on the nearest pad, a crew member walks to it, and another drone takes its parcel on | |
| Sensor: stop and stay in the air | Evening | 16:15, 16:25, 16:35 and 16:45 at (0, −5); late; Drone 17 hovers there until 17:00 | "Drone 17 stopped in the middle of the sky, and others had to wait behind it." |
| Emergency: no path | Evening | 17:40 at (−10, 9); late | "The emergency drone had to stop for others. It took 14 minutes." |
| Emergency: narrow path | Evening | 17:40 at (−10, 9); late | "The emergency drone had to fly slowly. It took 10 minutes." |
| Emergency: wide path | Evening | nothing; the path opens and closes behind the drone | |
| Emergency: the whole sky | Evening | 17:35 at (39, −9), 17:40 at (−60, 27), 17:45 at (36, −45), 17:50 at (6, −36), 17:55 at (60, −18); late | "Everything stopped for the emergency drone, and this flight was late." |

**The four counts.** They are counted over the latest run of each part and shown live in the band of the page, each with a small picture, and each can be clicked to make its pins pulse:

- "Close calls: {n}". A tick for 0, a dash for 1 or 2, a cross for 3 or more.
- "Journeys finished: {n} of 30". It counts up evenly through the day to 30, less 4 if the closed-pad rule is "back to the Depot". A tick for 30, a dash for 27 to 29, a cross for 26 or fewer.
- "Late flights: {n}". A tick for 0 or 1, a dash for 2 to 4, a cross for 5 or more.
- "Noisy moments: {n}". A tick for 0, a dash for 1 or 2, a cross for 3 or more.

The marks show only on the day board at the end of the evening, after the counts.

With the ready-made record and no surprise rules, the first day gives 8 close calls, 30 journeys, 3 late flights and 3 noisy moments. With the four good surprise rules it gives 0, 30, 0 and 0.

## The steps

### `morning` (the first screen)

The level opens on the town at 8:00 from the south, with the thirty craft standing on their pads and stops, and the button ready.

**Florence.** Step title: "Thirty in the Sky". Words: "Craft in the sky today: 30. Nobody can steer thirty by hand, so the autopilot flies them all by your rules." and "Today will bring things your rules have not met yet. Start the morning and watch what the autopilot does." and "You can open your rules at any time when nothing is flying."

**Buttons.** "Start the morning" (yellow) and "My rules".

Each part, when set off, plays for 10 seconds. While it plays, Florence says each thing as it happens, one sentence at a time: at 10:00 "It is market day. Thirty extra parcels have just arrived."; at 12:00 "A strong wind has started to blow."; at 14:00 "A landing pad has been closed for repair."; at 16:00 "The sensor on Drone 17 has broken. It cannot tell what is ahead of it."; at 17:30 "An emergency drone is taking off." And when something from the table happens: "A close call.", "A flight is late." or "It is loud down there."

### Between the parts

When a part ends everything hovers or stands where it is, the camera stops, and the pins of that part stay. Florence says what the part brought, in one sentence, from these: "A calm morning. Your rules were ready for everything." or "The morning brought {n} things that went wrong. Click a pin to see what happened." (and the same with "afternoon" and "evening"). If any surprise card that the part used still says "No rule yet", she adds: "The autopilot had no rule for that, so it did the simplest thing. You can give it a rule."

**Buttons** after the morning: "Start the afternoon" (yellow), "Run the morning again" and "My rules". After the afternoon: "Start the evening" (yellow), "Run the afternoon again" and "My rules". After the evening: "See the whole day" (yellow), "Run the evening again" and "My rules".

### `day`

"See the whole day" opens the day board in the band: the four counts, each with its picture, its sentence and then its mark. The sentences are: "There were {n} close calls." (or "There were no close calls."), "{n} of 30 journeys were finished.", "{n} flights were late." (or "No flight was late."), and "It was too loud {n} times." (or "It was never too loud."). All pins of the day are on show.

**Florence.** Step title: "The whole day". If all four are ticks: "Thirty craft flew all day. Nobody steered them, and nothing went wrong, because your rules covered everything the day brought." Otherwise: "That was the day. Each pin shows where a rule was missing, too loose or too strict. You can change your rules and run any part again."

**Buttons.** "Keep this day" (yellow), "Run the whole day again" and "My rules". Under them stand three more quiet buttons, "Run the morning again", "Run the afternoon again" and "Run the evening again".

### `end`

"Keep this day" writes the record. The camera glides in 2.5 seconds to eye (−66, 12.5, −36), looking at (12, 14, −18), field of view 50, at 19:00: the family on the Hill Top green in the foreground, looking out at the lit Sky Tower and thirty moving lights.

**Florence.** Step title: "Your sky". Words: "You are not flying any of them. You wrote the rules, you watched, and you added a rule when one was missing. That is your job, and the autopilot cannot do it."

**Buttons.** "Play again", or the button of `?next=` (yellow), on show from the start of the glide.

## Trying again

Any part can be run again at any time when nothing is flying, as often as the child likes, with the rules as they then stand. "Run the whole day again" runs the three parts one after another, and the child still sets off each. Every run of a part after its first plays in 5 seconds, and Florence says once: "This part goes by faster now."

The day board keeps every run. Under the four counts stand three rows, "Mornings", "Afternoons" and "Evenings", each holding one button for each run of that part: "First", "Second" and so on. The latest run of each part is the one that counts, and it is outlined. Pressing an earlier button shows that run's pins and, on one line, its rules and what it brought, for example: "Second afternoon. Wind: fly slowly and leave a bigger gap. Closed pad: wait in the air above it. 2 noisy moments, 3 late flights." It does not change what counts. The rows follow the rule for lists in `DIRECTION.md` section 10.

## The record

Reads `colour`, `pads`, `rules` and `way`. Writes `fleet` when "Keep this day" is pressed: `rush`, `wind`, `pad` and `sensor` as they stand (`'none'` for "No rule yet", and then, in the order of the choices on each card, `'all'`, `'one'`, `'groups'`; `'fly'`, `'land'`, `'slow'`; `'wait'`, `'next'`, `'depot'`; `'fly'`, `'land'`, `'hover'`); `runs`, the number of parts run; `first`, the four counts when "See the whole day" was first pressed; `last`, the four counts on show; and this level's own copies `rules` (`zones`, `extra`, `gap`, `heights`), `way` (the path name) and `pads`, as the child left them here. It does not change the fields `rules`, `way` or `pads` of the record.

## Counting for the lessons

Presses that only move the story on: "See the whole day", "Keep this day" and the last button. That is 3. "Start the morning", "Start the afternoon", "Start the evening" and every "Run … again" cause the sky to fly and are not counted; "My rules" and "Back to the sky" open and close a tool and are not counted. Real decisions: every choice made on a rule card. The sample path makes 5. The longest wait is 10 seconds, and craft and pins can be clicked during it. The first action is possible at once.

## The address and `window.sky`

`?at=day&rush=groups&wind=slow&pad=next&sensor=land` opens the day board for those rules, and the same names with `?at=afternoon` and `?at=evening` open the town before that part. `window.sky` also has `rule(card, choice)` to set a rule as a click would, `pinSpot(n)`, the place on the screen of the n-th pin, and `day()`, the four counts on show.

## The sample path for `play.mjs`

Picture of the first screen. Press "Start the morning"; pictures at 3 and 6 seconds; picture when it ends. Click the first pin; picture. Press "My rules"; picture of the board. Choose "Send drones in small groups". Press "Back to the sky". Press "Run the morning again"; picture when it ends (a calm morning). Press "Start the afternoon"; pictures at 2 and 7 seconds; picture when it ends. Press "My rules"; choose "Fly slowly and leave a bigger gap" and "Take the parcel back to the Depot"; picture. Press "Back to the sky", "Run the afternoon again"; picture when it ends (four journeys not finished). Press "My rules"; choose "Go to the next nearest pad"; "Back to the sky"; "Run the afternoon again"; picture. Press "Start the evening"; pictures at 2 and 6 seconds; picture when it ends. Press "My rules"; choose "Land on the nearest pad and call for help"; "Back to the sky"; "Run the evening again"; picture. Press "See the whole day"; picture (four ticks, with the rows of runs). Press "Keep this day"; picture of the end. With `--again`: before keeping, press "First" in "Afternoons" for a picture, then "Run the whole day again" and set off its three parts, with one picture at the end.

## How you will know it is finished

- The level opens with "Start the morning" ready; there is no screen of words before it.
- Thirty craft can be counted in the picture, in the child's colour, flying to the child's pads and round the child's zones.
- No part plays for longer than 10 seconds at normal speed, and the child sets off every part.
- Every line of the table can be made to happen by its rule, at its time and place, and leaves a pin with its sentence; nothing else ever goes wrong.
- The numbers for the ready-made record come out as written, with no surprise rules and with the four good ones.
- A change of rule changes what happens in the next part that is run.
- The rule board fits, with all eight cards and every choice in full, at 1280 by 720, 1280 by 680 and 1024 by 768, with no text under 14 pixels and nothing cut.
- Any part can be run again without limit; every run stays in its row and can be shown again; repeats take 5 seconds; no button in the rows is cut.
- "Move the pad" moves the pad in the town and turns the switch on.
- `play.mjs` prints `moveOn` 6 or fewer, `decisions` 5 or more, `longestWait` 12 seconds or less and `firstAction` under 30 seconds.
- Every sentence is word for word as written here.
- `play.mjs` and `play.mjs --again` run through with no page error.
