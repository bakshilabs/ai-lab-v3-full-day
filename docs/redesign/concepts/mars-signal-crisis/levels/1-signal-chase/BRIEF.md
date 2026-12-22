# Level 1: "Signal Chase"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads comes from the writer's file; this brief names each by its number in `../../WORDS-NEEDED.md` and says what it must say. About 7 minutes. Port 9482.

## What this level is for

The child follows a strange order backwards through the network to the place where it first came in, and learns three things by doing them. A message has a trail, and the trail is in the logs. When two copies of a message reach a place, the stronger and clearer copy is not the truer one; the earlier one is. And a guess about where a message came from can be tested by playing it forward and seeing whether it explains every log. Part 2: "Follow the signal backwards, compare timestamps and identify the first suspicious entry point."

## Place, camera, time and light

- **Inside the Signal House at 14:40**, at the map table. Warm lamp light on the faces; behind them a wide window with the real plain, bright and salmon, and the real masts small in it, so that the model on the table and the land outside can be seen to be the same thing.
- **The camera** stands at the near edge of the table at a child's eye height, looking across it and slightly down. It never moves.
- **The map table** is a round table with a relief model of the plain on it: the ridge at the near edge, each place a small model with a lamp, each beam a thin thread of light, and beads of light that travel along the threads. In the picture at 1280 by 720 the model fills x 330 to 970 and y 150 to 500. The eleven places stand at these centres, each with a yellow ring 56 pixels across: Greenhouse (373, 270), North Mast (501, 307), Ice Well (543, 197), Far Mast (714, 197), Landing Field (842, 160), Cliff Station (970, 233), Canyon Mast (885, 307), Crater Mast (714, 380), Rover Garage (629, 417), the Base (799, 453), Signal House (586, 480). No two are closer than 84 pixels.
- **Rafi** leans on the table's far left edge, at least 280 pixels tall, between x 20 and 300 and above y 250. **Noor** stands at the far right, at least 300 pixels tall, between x 1010 and 1264 and above y 380, holding a clipboard. Mop sleeps on the window sill.
- **The tape tray** is a shallow wooden tray on the near left rim of the table, at x 16 to 310 and y 300 to 520. A place's log tape rolls out into it when the place is clicked, and nowhere else. A tape is pale paper with up to three lines. Each line shows a digital time, a small picture and the name of the place the copy came from, and the strength of that copy as one to four upright bars with a wavy line that is ragged for a weak copy and smooth for a strong one. Each line is at least 56 pixels tall.
- **The flag plate** is on the near right rim at (1090, 440): one small flag in the child's colour on a yellow plate. **The button that plays it forward** (W1.9) is on the rim at (1180, 500). **The result board** is a paper strip along the table's front rim between x 330 and 970, below y 505, shown only after a test.
- **The table clock** is a small digital clock set into the far rim, drawn on the table, which shows the minute being replayed during a test.
- **The sky rail** is a thin arc of wire over the far side of the table, with a small model of Kite on it.

## The numbers

Everything is decided by `ridge/net-model.js`. A message enters at one place at one minute. Each place passes on the first copy it receives, once, to every neighbour except the one it came from, and the copy arrives after that beam's travel time. Every place writes every copy that arrives on its tape.

- **Travel times in minutes:** Signal House to North Mast 2; Crater Mast to Canyon Mast 3; every other beam 1.
- **Strength in bars:** Signal House to North Mast 4; Signal House to Crater Mast 4; North Mast to Crater Mast 4; North Mast to the Greenhouse 3; North Mast to the Ice Well 3; Crater Mast to the Base 3; Crater Mast to the Rover Garage 2; Crater Mast to Canyon Mast 1; Canyon Mast to the Cliff Station 2; Canyon Mast to Far Mast 2; Far Mast to the Landing Field 3; Far Mast to the Ice Well 3; a sky bowl 2.
- **The first play.** The message entered at Canyon Mast's sky bowl at 14:30. The tapes then read:
  - Rover Garage: 14:34 from Crater Mast, 2 bars.
  - Crater Mast: 14:33 from Canyon Mast, 1 bar; 14:34 from North Mast, 4 bars.
  - North Mast: 14:33 from the Ice Well, 3 bars; 14:34 from Crater Mast, 4 bars; 14:36 from the Signal House, 4 bars.
  - Ice Well: 14:32 from Far Mast, 3 bars.
  - Far Mast: 14:31 from Canyon Mast, 2 bars.
  - Canyon Mast: 14:30 from its sky bowl, 2 bars.
  - Signal House: 14:34 from Crater Mast, 4 bars; 14:35 from North Mast, 4 bars. Its "sent" drawer for 14:00 to 15:00 is empty.
  - The Base and the Greenhouse: 14:34. The Cliff Station: 14:31. The Landing Field: 14:32.
- **Kite's timetable** for the afternoon: overhead from 13:05 to 13:25 and from 15:05 to 15:25.
- **A later play** from the ridge map: the message entered at Far Mast's sky bowl at 09:12, and the model gives the tapes.

**Results that must come out** (proved by `ridge/model-check.mjs`):
- The tapes above come out of the model exactly.
- Played forward from Canyon Mast at 14:30, the first line of all 11 tapes is matched.
- Played forward from any other place at that place's own first time, at least one tape is left unmatched, and Canyon Mast's is always one of them. From Crater Mast 4 of 11 match; from Far Mast 5; from the Ice Well 3; from North Mast 2; from the Signal House 1.
- In the later play, only Far Mast at 09:12 matches all 11.
- On neither play does any place on the trail from the Rover Garage hold two copies with the same time.

## Step by step

1. **Three instruction pages** (`pages()`, `seen: 'marssignal.chase.told'`). A white bead sits blinking on the Rover Garage.
   - Page `told-1`. Noor's bubble (W1.1): it must say that the table shows every place and every beam of the network, and that each place keeps a tape of every message that reached it. `point()` rings the whole model.
   - Page `told-2`. Florence (W1.2): it must say that the strange order reached the Rover Garage at 14:34 and that its heading says it is from the Signal House. `point()` rings the Rover Garage.
   - Page `try` (`tryIt`). Florence (W1.3): it must ask the child to click a place to pull out its tape. "Show me" plays a drawn pointer that clicks the Rover Garage. The page is ready when a tape is in the tray. Its button is "Next".
2. **Reading a tape and following a copy.** A click on any place rolls its tape into the tray, and the place's lamp brightens. Florence (W1.4), the standing instruction of this step: it must say that each line shows when a copy arrived, where it came from and how strong it was, and that a click on a line follows that copy back. Each line on the tape is a yellow plate. A click on a line is a decision: a numbered pin in the child's colour drops on the place that line came from, the thread between the two places lights in the child's colour, and that place's tape rolls into the tray next.
3. **Two copies.** The first time a tape with two or three lines is in the tray, Florence says once (W1.5): it must say that more than one copy reached this place, which is the strongest and which is the earliest, and nothing else. When the child has clicked two lines of one tape, the two lines lift out side by side above the tray with their times large, and stay until the next tape.
4. **A trail that goes round in a circle.** If the child follows a line to a place that already has a pin, the thread doubles back in a visible loop and both pins rock. The two times lift out side by side: the time this place passed the message on, and the time this copy came back to it. Florence (W1.6): it must say that this copy came back to a place it had already left, so it is the same message coming round, and it gives no figure. The last pin lifts off and the child chooses again.
5. **The sky bowl.** At Canyon Mast the tape's one line shows the sky bowl. A click on it puts a pin on the bowl, and Noor holds up Kite's timetable beside the sky rail, where it stays. Florence (W1.7): it must say that Kite was not overhead at 14:30 and that the log does not show which satellite sent the message.
6. **The Signal House's own tape** can be read at any time. It shows the two copies that arrived, and under them the "sent" drawer, drawn as an empty tray with its hour printed on it. Florence, once (W1.8): it must say that the Signal House received the message and that its sent drawer is empty for that hour.
7. **The flag.** From the first pin onward the flag stands on its plate. The child drags it to any place, or clicks it and then clicks the place; while it is held, the eleven rings lift and thicken. This is a decision. The first time the flag is picked up, one held sentence (W1.9a) says what the flag means: this is where the message came into the network. A small still yellow button on the rim (W1.14) takes the last pin off, and another (W1.15) takes every pin and the flag off.
8. **Playing it forward.** When the flag stands on a place, the button W1.9 (it must say that it plays the message forward from the flag) is yellow and is the next press. The test takes 6 seconds. The table clock starts at the flagged place's own first time and counts up a minute at a time. A pale bead spreads out from the flag along the threads at the model's speed. When it reaches a place in the same minute as that place's first tape line, the place's lamp turns steady and its small tape tag and the bead's time stand side by side for a moment, alike. When the bead reaches a place later than the place's first line, or the place received the message before the test began, the place gets the teal dashed ring that means "this deserves another look", and its two times stand side by side, different.
9. **The result, evidence first.** The lamps and rings stay. Then the result board shows the count as a whole sentence from the writer (W1.10a when all 11 places are matched; W1.10b when some are not, which names how many of 11 were matched), and Florence says the board's own words. The mark comes last: a tick when all 11 are matched, a dash otherwise. There is no cross in this level. If the flag stood on a place that received its first copy from another place, Florence adds (W1.11): it must say that this place's own tape shows the message arriving from somewhere else.
10. **Trying again.** Two buttons. On the rim: W1.12 (it must say: move the flag and play it forward again). At the right end of the band: the button that finishes. Earlier tries stay listed under the board as small buttons, each with a small picture of the table with its flag and its count, and each can be shown again without running. Repeats play at twice the speed and Florence says so (W1.13). The first result is written to the record once.
11. **The end.** Noor hangs a card with a question mark on the sky rail above the place where the message came in. Rafi's bubble (W1.16): it must say that the garage has just called, and that Pebble left with that order ten minutes ago. Florence, from the record (W1.17a when the entry point was found, W1.17b when it was not): it must say what the child's trail showed. The button at the right end is the words given by `?next`, or "Play again".

## Where the words wait, and which press is the next one

- Nothing moves on by itself. The three pages and the held sentence wait for the child. W1.5, W1.6, W1.7 and W1.8 appear when the child does the thing that calls for them and stay until the child's next click.
- **The next press**: "Next" on the pages; the Rover Garage on page `try`; after that **no line on a tape and no place has the outline while the child is tracing**, because which copy to follow and where to plant the flag are the child's decisions; W1.9 when the flag stands on a place; after a result, W1.12 when fewer than 11 matched and the finishing button when all 11 did.
- No "Pause": the six-second test is only watched.
- **The slip of a discovery rises at the top** (`slip: 'top'`). The side-by-side lines of step 3 sit above the tray and below y 100.
- **Review and recovery.** Any tape can be read again at any time. Pins come off one at a time or all at once. Earlier tests stay listed.

## Discoveries

- `chase.inspect`: the child has read the tapes of two different places and one of them is the Signal House. `at` is the tape tray. The child can see the empty sent drawer.
- `chase.compare`: at a place whose tape holds two or more copies, the child has clicked two lines so that their times stand side by side. `at` is the pair. The child can see the two times.
- `chase.trace`: a test from the child's flag matches all 11 places. Made when the board shows. `at` is the flag. The child can see eleven steady lamps.

## What each choice changes

The flag and the pins stay on the map table, which shows through the Signal House window on the ridge map. The question mark stays in the sky above the place the child flagged. The final challenge uses the entry point from this level as the first of its marks on the sky; if the child never found it, the final challenge uses the ready-made one and Florence's sentence there says that the night's logs showed it.

## The record

Field `chase`: `{ play: 1 | 2, read: [place ...], pins: [place ...], loops, flag, first: { flag, matched }, last: { flag, matched }, tries }`. Ready-made value: `pins` Crater Mast, North Mast, Ice Well, Far Mast, Canyon Mast; `first` `{ flag: 'north', matched: 2 }`; `last` `{ flag: 'canyon', matched: 11 }`.

## Sounds

The room's hum; the dry chatter of a tape; a pin's soft knock; the glass pings of the replay bead rising along the route; a low double note for a loop; the ding for a tick; the radio crackle at the end.

## The counts expected

Presses that only move on: 2. "Next" presses: 4. Decisions: at least 6 (five lines followed and the flag). Longest wait: 6 seconds. First action: "Next" within 6 seconds.

## The sample path for `play.mjs`

Turn the pages, waiting 30 seconds on each; read the Rover Garage; follow to Crater Mast; click both lines; follow the North Mast line; at North Mast follow the Crater Mast line (a loop); follow the Ice Well line; read the Signal House's tape; plant the flag on North Mast and play it forward (2 of 11); move the flag; follow Far Mast, Canyon Mast and the sky bowl; plant the flag on Canyon Mast and play it forward (11 of 11); finish. The `--again` path plays the later variant, uses "Skip the instructions" and "Show me", and clears all pins once.

## Names for `?at=`

`told-1`, `told-2`, `try`, `tape`, `two-copies`, `loop`, `sky`, `house-tape`, `flag`, `test`, `result`, `result-all`, `end`.

## What a builder must picture to prove it

At both sizes: the table with all eleven rings and both people; a three-line tape in the tray with every word whole; two lines side by side; a loop; Kite's timetable held up; the test half-way; a result with teal rings and one with eleven steady lamps; each slip at the moment it appears, one of them with a tape in the tray.

## Finished when

- The tray, the side-by-side lines, the timetable and the board never cover a ring, the flag plate or a button.
- A weak copy and a strong copy can be told apart with the colours taken away, by the number of bars and the ragged or smooth line.
- Dragging the flag and click-then-click both work, and a flag dropped anywhere else goes back to its plate with a soft sound and a sentence from Florence (W1.18).
- Florence never says which copy to follow or where the flag should go.
- The board's count equals the number of steady lamps on every try, and `model-check.mjs` proves the results above.
- Faces are at the sizes given and the window shows the real plain.

## The three things most likely to go wrong

1. The table reads as a flat diagram seen from above. Keep the camera low, keep the two people's faces and hands at the table's edge and keep the bright window behind them.
2. The tapes are too small to read. Keep the tray at the size given, 16 pixels for the smallest word on a tape, and one tape at a time.
3. The test looks like a film and not like proof. Make each match and each mismatch show its two times side by side at the place where it happens.
