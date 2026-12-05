# Step 6, the closing: Your Rule Book

Read `DIRECTION.md` and `SHARED-DISTRICT-BRIEF.md` first. Build in this folder. Your port is 8827. You make no design decisions.

## The goal

The child sees the town at night flying by their own rules, reads those rules on one page, sorts five cards into what people decide and what the autopilot decides, and sends a drone on to the next town.

It takes about 3 minutes. It reads the whole record and writes `whoDecides` and `done`. Where `fleet` holds copies of the rules, the path and the pads, use those; otherwise use `rules`, `way.path` and `pads`. The town is built with `hour: 20`, `night: 1`, the child's pads and people on.

## The steps

### `night` (the first screen; the child can act at once)

**Camera.** High over the town at night, circling slowly: the eye is on a circle of radius 150 round (−3, 0, −3) at a height of 95, looking at (−3, 6, −3), field of view 40, once round in 120 seconds, starting due south.

**On screen.** Thirty craft with glowing lights and trails in the child's colour fly their ways as in Thirty in the Sky, at the heights of the child's rules, round the faint red glass of the child's zones, to the child's pads, whose landing lights shine. The line of the child's first flight (`licence.path`) hangs over the town as a thin glowing line of the fleet's colour, with a sign at its middle: "Your first flight". If the path is empty, leave the line out.

Six things in the town carry a yellow ring, and the child can click them in any order, or none: a pad, a no-fly zone, the line of the first flight, the Depot, the hospital roof and the Sky Tower. A click opens a sign there with one sentence made from the record:

- A pad: "You put a landing pad here, at {site name}."
- A no-fly zone: "You closed {n} squares of the sky to drones." If nothing is painted, this ring is not shown.
- The first flight: "You flew this way yourself, with {n} close calls." (or "with no close calls", or "with 1 close call").
- The Depot: "Your fleet is {colour}."
- The hospital roof: "For an emergency, the others clear {path}." with "no path", "a narrow path", "a wide path" or "the whole sky".
- The Sky Tower: "Thirty craft flew all day by your rules."

**Florence.** Step title: "Sky Routes at night". Words: "It is 8 o'clock at night, and your sky is still at work. Every light up there is following your rules." and "Click the yellow rings to see what you made. Then open your rule book."

**Button.** "Open my rule book" (yellow), on show from the first moment.

### `book`

A paper page opens over the middle of the picture, 720 pixels wide at 1280 and never taller than the picture; the town goes on turning behind it. It is the child's rule book, with a band of the fleet's colour along its top and a small picture of a drone in that colour.

Title: "The Sky Rules of Sky Routes". Under it: "Written by the town's sky planner."

Then one numbered line for each rule, made from the record:

1. Pads: "Drones land at {site}, {site} and {site}."
2. Zones: "Drones do not fly over {list}." where the list is made of "the school", "Heron Lake" and "the aeroplanes' way in" for each zone that is on. If none is on: "Drones may fly anywhere."
3. Gap: "Drones keep a gap of {1, 5 or 20} drones' length."
4. Heights: "Drones going out fly low, and drones coming back fly high." or "Every drone flies at the same height."
5. Emergency: "For an emergency drone, the others clear a wide path." (or "a narrow path", or "the whole sky"), or "For an emergency drone, nobody moves aside."
6. Parcels: "When lots of parcels come at once, drones go out in small groups." (or "every drone goes out at once", or "drones go out one at a time"), or, with no rule, "When lots of parcels come at once: no rule yet."
7. Wind: "When the wind is strong, drones fly slowly and leave a bigger gap." (or "drones keep flying as usual", or "every drone lands until the wind drops"), or "When the wind is strong: no rule yet."
8. Closed pad: "When a pad is closed, drones go to the next nearest pad." (or "drones wait in the air above it", or "drones take the parcel back to the Depot"), or "When a pad is closed: no rule yet."
9. Sensor: "When a drone's sensor breaks, it lands on the nearest pad and calls for help." (or "it keeps flying", or "it stops and stays in the air"), or "When a drone's sensor breaks: no rule yet."

At the foot of the page, side by side, two small boards with the four counts of `fleet.first` and `fleet.last`, each count with its small picture: "Your first day" and "Your last day", each reading "Close calls: {n}", "Journeys finished: {n} of 30", "Late flights: {n}", "Noisy moments: {n}".

**Florence.** Step title: "Your rule book". Words: "These are the rules you gave the autopilot. It flew every drone. You decided how."

Under her words, in large letters in the band, the question for the class, with the small heading "To talk about together": "Which rules did you give the autopilot, and what happened when a rule was missing?"

**Button.** "Next" (yellow).

### `who`

The page closes. The camera stops turning. Two large boxes stand in the lower half of the picture, side by side, each 40 per cent of the picture's width: the left one is headed "People decide" with a picture of a person, and the right one "The autopilot decides" with a picture of a drone. Five paper cards lie in a row above them, each with a yellow edge:

1. "Where drones must not fly"
2. "How big the gap between drones must be"
3. "What drones do when a pad is closed"
4. "Which way to turn to go round a tower"
5. "When to slow down to keep the gap"

**The child** drags each card into a box, or clicks a card and then a box. Any box is accepted for any card. When a card is placed, Florence says what happened in Sky Routes, the same sentence whichever box was chosen, and if the card is in the other box from the one her sentence names, it slides gently across to that box.

1. "In Sky Routes, you decided that. You painted the no-fly zones."
2. "In Sky Routes, you decided that. You set the gap."
3. "In Sky Routes, you decided that. You gave the autopilot a rule for a closed pad."
4. "In Sky Routes, the autopilot decided that. It found its own way round the towers, inside your rules."
5. "In Sky Routes, the autopilot decided that. It slowed each drone at the right moment to keep your gap."

Cards 1, 2 and 3 end in "People decide", and cards 4 and 5 in "The autopilot decides". There is no mark, count or score.

**Florence.** Step title: "Who decides?". Words at the start: "Some things in the sky were decided by people, and some by the autopilot. Put each card where you think it belongs." When all five are placed: "People decide what matters and set the rules. The autopilot makes thousands of small choices inside them."

**Button** when all five are placed: "Next" (yellow).

### `jobs` and the hand-on (one screen)

**Camera.** A 2.5 second glide to the Hill Top green at night: eye (−48, 12.5, −40), looking at (−90, 9, 0), field of view 50, which looks south-west out of the town. The family stands on the green at (−58, 9, −34), (−56.4, 9, −34.6) and (−59.4, 9, −34.8), seen from behind and to the side, with the grandmother beside them. Far off to the south-west, beyond the town, a few small lit barns and a windmill stand on the dark land. A delivery drone of the child's colour stands on the pad or the grass in front of the family with a box of seeds under it, and carries a yellow ring.

In the band, three small cards, side by side, under the heading "People who do this work":

- "Air traffic controller. Watches the sky and keeps aircraft safely apart."
- "Drone pilot. Flies a drone and looks after it."
- "Town planner. Decides where things like landing pads should go."

**The child** clicks the drone. It takes off, the family waves, and it flies away to the south-west towards the far lights, growing small, in 6 seconds.

**Florence.** Step title: "On to Robot Farm". Words before the click: "The farm robots at Robot Farm have asked for help. They need to learn what a ripe tomato looks like. Click your drone to send them a box of seeds." After the drone has gone: "Well done, sky planner. Sky Routes is flying by your rules."

When the drone has gone, `done: true` is written and the short tune plays.

**Buttons.** "Play again", or the button of `?next=` (yellow), on show once the drone is clicked.

## The record

Reads everything. Writes `whoDecides`, the five boxes the child first chose, in the order of the cards, and `done`.

## Counting for the lessons

Presses that only move the story on: "Open my rule book", "Next" after the book, "Next" after the cards and the last button. That is 4. Real decisions: the five cards. This step is a closing and not one of the five mini-games. The longest wait is the 6 seconds of the drone flying away. The first action is possible at once.

## The address

`?at=book`, `?at=who` and `?at=jobs` open that step. `?record=sample` uses the ready-made record whatever is stored, and `?record=poor` uses this one, to check the other sentences: pads 2, 5 and 8, nothing painted, gap 1, one height, no path, and "No rule yet" on all four surprise cards.

## The sample path for `play.mjs`

With the ready-made record: picture of the night; click the pad's ring and the first flight's ring, with a picture after each; press "Open my rule book"; picture; press "Next"; picture of the cards; drag card 1 to "People decide", card 4 to "People decide" (it slides across), and cards 2, 3 and 5 to their own boxes, with a picture after the second and after the fifth; press "Next"; picture of the hill; click the drone; pictures at 2 seconds and at the end. Then, with `--at` and `?record=poor`, one picture of the rule book.

## How you will know it is finished

- The level opens on the night town with rings to click and the button ready.
- Every craft, pad, zone and line in the night picture is the child's own, from the record, in the child's colour.
- The rule book shows nine lines and two boards, every line reads as a full sentence for every value, and the whole page fits at 1280 by 720, 1280 by 680 and 1024 by 768 with no text under 14 pixels.
- The class question is in large letters and is not cut.
- Any box is accepted for any card, nothing is marked right or wrong, and a card slides to the box that Florence's sentence names.
- The drone flies south-west and grows small, and the far lights can be seen.
- `play.mjs` prints `moveOn` 6 or fewer, `longestWait` 12 seconds or less and `firstAction` under 30 seconds.
- Every sentence is word for word as written here.
- The messages to the joined game are sent, and "Play again" does not show inside a frame.
- `play.mjs` runs through with no page error.
