# Signal Chase: the designer's answers

Written on 23 December 2026 by a design agent that did not build the level. It was judged from the four final picture folders (the sample path at 1280 by 720 and at 1366 by 768, the careless route and the later play), with twelve pictures of the sample path opened at full size. Nothing was played, so movement, sound and timing are not judged here. Every pixel figure is for the picture 1280 wide and 530 tall, as in the brief.

The builder carries out part 2 and part 4 exactly, makes no other change, and writes no sentence that a child reads.

## 1. The proud test

1. **Is the level long enough?** Yes, for one of five mini-games. A child who reads and wanders takes about the seven minutes of the brief. A quick child who always follows the earliest copy reaches Canyon Mast in three clicks and is done in about three minutes after the pages; that child has still done the whole lesson, and the later play is there for more. Nothing is to be added for length.
2. **Does it need more activities or scenes?** No. Pulling a tape, following a copy, planting the flag and playing it forward are four different actions in one place, and the test is a real proof. One more scene would thin it.
3. **Am I proud of it?** Not yet, but it is close. The faces, the tapes, the pins and the test are good work. What stands in the way is listed in part 2: a button called "Next" that ends the level after a failed test; a tape that names places the child cannot find on the table without hunting with the pointer; two times that stand over the wrong tape; a large empty tray during the proof; a loop drawn through a place that is not part of it; a question mark that does not hang where the message came in; and a table that is the same brown as the model on it.
4. **Am I impressed by the experience?** By the test, yes: the message runs out from the flag, each place shows its tape time beside the replay time, and a wrong flag fails for a reason the child can see. By the ending, not yet: the picture does not show clearly that the message came from the sky and that nobody yet knows who sent it. Faults F5 and F9 repair that.

**What is good and must not be lost:** the two large faces and the window with the real masts; the tape lines with a large time, bars and a ragged or smooth line; the blue trail and numbered pins; the paper tag and dark clock tag side by side at each place during a test; teal dashed rings for "look again"; Kite's timetable in Noor's hand.

## 2. Faults, each with its exact change

### F1. The finishing button says "Next" after a failed test (pictures 18 and 27)

After "2 of the 11 places matched", a large "Next" stands at the right end of the band, where "Next" has stood on every page. A child presses it from habit and the level ends without the entry point found (the careless route's picture 12 shows this). This is the worst fault.

- The finishing button reads **"Finish"**, the shared word that already exists, until the writer's W1.19 arrives; then W1.19.
- After a result with fewer than 11 matched it has no turning outline (as built) and is drawn at the small button size, 40 pixels tall. After a result with all 11 it is the full size and has the turning outline (as built).
- "Next" is used only on the three pages and the held sentence.

### F2. A tape names places that the child cannot find on the table (pictures 7, 10, 13)

A tape line says "Crater Mast" or "Ice Well", but only the place whose tape is out has its name on the table. The others show a name only under the pointer.

- While a tape is in the tray, the name of **each place named on its lines** also stands under that place's ring, in the same white words with a thin dark edge, 16 pixels. That is at most four names at once.
- While the pointer is over a tape line, the ring of the place it came from thickens from its usual width to 6 pixels and the thread between the two places brightens to full white. This shows every line the same way and advises nothing.
- **Whose tape it is** is also written at the top of the tray: the place's small picture (20 pixels) and its name, white with a thin dark edge, 18 pixels, in a strip 26 pixels tall at y 300 to 326. Each line below is 58 pixels tall with 6 pixels between, so three lines end at y 512. The smallest word on a line stays 16 pixels.
- A place whose tape has been read keeps a small paper stub, 16 by 12 pixels, `#f7f1e1` with a 1 pixel `#1d2433` edge, at the ring's centre plus (26, 10). It is not pressable and has no yellow.

### F3. The two times stand above the tray, over another place's tape (pictures 10 and 11, and 9 of the later play)

The pair shows Crater Mast's two times while the tray below holds North Mast's tape, and it covers Rafi's chin and scarf.

- The pair no longer stands above the tray. It stands **at the place whose tape the two lines are on**, at the same anchor the test uses for that place's two tags.
- Each of the two is a paper tag, `#f7f1e1`, with the time in 22 pixels bold and the small picture of the place the copy came from at 20 pixels; no dark clock tag, because both times are tape times. The earlier time is on the left.
- If the two tags side by side would cover any ring, pin or button, they stand one above the other, earlier on top. If they still cover one, stop and report.
- That place's name stands under its ring while the pair stands. The pair stays until the child's next click on a place or a line.
- **The loop** uses the same two tags at the place the trail came back to (the one whose two pins rock), with the arrow pictures as built.
- `chase.compare` has `at` the pair, as before.

### F4. The tray stands empty during and after a test (pictures 17, 18, 24 to 28)

It is a large dark panel, and W1.11 ("This place's own tape shows the message arriving from somewhere else") speaks of a tape that is not in the picture.

- When a test starts, **the flagged place's own tape** rolls into the tray, with the heading of F2, and stays through the result and through "earlier try" views (each earlier try shows the tape of its own flag).
- During the test and the result its lines are plain paper: no yellow edge, no lift, no pointer response beyond a toy nod. They become yellow plates again when the child presses W1.12.
- After "Take off every pin and the flag" the tray may be empty, as on the pages.

### F5. The ending does not show where the message came from (pictures 28, and 12 of the careless route)

The question mark card hangs at about (840, 150), beside the trail and over the Landing Field. In the not-found ending it hangs over Far Mast, a place that the test has just shown to be wrong.

- **Found:** the card hangs on the sky rail at the top end of the blue thread that rises from the sky bowl pin, centred on that thread's x (898 for Canyon Mast) at y 88, so that the trail visibly ends in the question mark. It must not touch Kite's timetable; if it would, the timetable moves right by the overlap plus 12 pixels.
- **Not found:** the card hangs at the middle of the sky rail, (640, 92), over no place.
- **The tray at the end** holds the flagged place's tape (F4) and, under it, the Signal House's empty sent drawer with its hour, as drawn on the Signal House's tape. Found or not found, both are true of the logs.
- **The table clock** shows the replay minute only during a test and its result. At the end it goes back to 14:40 (09:22 on the later play, by the same rule as W1.16's "ten minutes ago" after 09:12; if the writer's file gives another time, stop and report). Picture 28 shows 14:34 and picture 12 of the careless route shows 14:40; they must agree.

### F6. The loop is drawn through the Ice Well (picture 11)

The doubled thread bulges out as far as the Ice Well's ring, so the Ice Well seems to be part of the loop.

- The loop is a narrow lens round the straight thread between the two places: each side bulges at most 26 pixels from the straight line, and no part comes within 12 pixels of any other place's ring.

### F7. The sent drawer has no word on it (picture 13)

Florence says "sent drawer" and the picture shows a dark tray with "14:00–15:00".

- The writer's one-word label W1.20 stands on the drawer's left half, white with a thin dark edge, 16 pixels. Until it arrives the drawer stays as built.
- The hour on the drawer is 16 pixels (it measures about 14).

### F8. The flag stands between two places (pictures 16 to 18)

On North Mast the flag's yellow plate is at about (455, 312), 45 pixels left of North Mast's ring and 82 from the Greenhouse's.

- The plate's centre is 22 pixels left of the flagged ring's centre and 4 below it, so that the plate overlaps the ring. If that hides the place's pin, the pin moves to the right of the ring.

### F9. Brown table under a brown model (every picture)

The model's ground is cocoa-brown `#6b4636` by the chapter's agreement and stays. The fault is the table: its top `#8a5f3f` and rim `#a9764c` are the same family, so the model does not read as a model on a table, and the right-hand third of the picture is one bare brown field. The beams are also thin. The change is in `ridge/` and is permitted in part 4.

### F10. Small things

- **The numbers under the earlier tries** measure about 13 pixels: 16 pixels. At most the latest four tries are listed; Florence's sentence wraps at x 820 on result screens so that it never runs under them.
- **"Take off the last pin" and "Take off every pin and the flag":** 16 pixel words; leave their places.
- **Steady lamps after a match** are dots of about 12 pixels: 18 pixels across, `#fff3c4`, with the existing lamp glow.
- **After a result**, the pointer over a place shows that place's two times again (the paper tag and the clock tag) for as long as it is over it, as a toy response, so the evidence can be read again.

### Leave it

- **Rafi at about 220 pixels and Noor at about 230.** Leave it. Both faces are about 170 pixels wide, sharp and near, and the brief's purpose (two people at the table's edge, not a diagram from above) is met. Moving them would cost the table.
- **The size of the table and the two heads.** Leave it. The model fills x 290 to 1020, which is what the brief asks.
- **The tape lines.** Leave their size. At full size the time is 22 pixels and the names 16, and they read well.
- **Eleven yellow rings alike.** Leave it: all eleven can be clicked, and which ones matter is the child's decision. F2 gives the help that is allowed.
- **The result board's size.** Leave it. It cannot grow without covering the Signal House's ring, its words measure about 17 pixels, and Florence's band says the same sentence at 22.
- **The time tags of the test.** Leave them. Paper for the tape and a dark face for the replay clock are drawn things, not pills.
- **Paper tape lines with a yellow edge.** Leave it; make the edge 4 pixels.
- **The longest wait of 6.6 seconds.** Leave it.

## 3. The fifteen points of QUESTIONS.md

1. **Two lines of one tape.** Keep what was built: the first click follows its copy, and the second line clicked on the same tape, when the child comes back, shows the two times and follows that copy. Show the pair as F3 says. The ready-made record stays as written, although the sample path pins in another order.
2. **The pin after a loop.** Keep it: a new pin beside the old one, both rock, the new one lifts off.
3. **Florence on the first page.** Keep W0.11. It is true of the picture.
4. **The finishing button.** "Finish" now, W1.19 when written (F1).
5. **Earlier tries.** Keep them in Florence's band, left of the finishing button, the latest four (F10).
6. **The two buttons that take pins off.** Keep their places.
7. **Whose tape is in the tray.** Keep the name under the ring and add the heading on the tray (F2).
8. **The later play.** Keep the time put into W1.2 for now; the writer is asked to confirm a form (W1.2b). Keep W1.16 unchanged and keep W1.5 waiting for the next tape with two copies at different times.
9. **When the later play comes.** Keep it.
10. **Mismatched times stay until the board.** Keep it, and add the pointer response of F10.
11. **Kite's model low at the left end.** Keep it; it is true of the timetable.
12. **Faces towards the near side.** Keep it. It may move into `ridge/` as part 4 allows.
13. **The unreachable form of W1.17b.** Leave it in the code.
14. **Double clicks.** Keep it in this level. Later levels do the same in their own code; the shared kit is not changed.
15. **The opening title beside the map button.** Keep it.

**Proofs still owed by the builder,** none of them a design matter: one picture of a tape with a 1-bar line and a 4-bar line with all colour removed, at both sizes; `mouse.mjs` at 1366 by 768; and every picture the brief lists, again, after the repairs.

## 4. Permitted changes to `ridge/`

Only these, only in the map table of `tableRoom` in `ridge/sets.js`, and nothing that changes any other view.

1. **The table.** The table top changes from `#8a5f3f` with boards to plain slate `#56616e`, and its rim from `#a9764c` to `#7b8794`. The model's ground, the tray's wood and the flag plate stay. **First make one test picture only, the `tape` step at 1280 by 720, and a second with the top `#cdb38f` and rim `#dcc7a6` (pale birch), and stop for the main session to choose between the two and the picture as built.** The slate is the designer's first choice. The one to keep is the one on which the model, the yellow rings and the yellow buttons stand out most while the faces still look warm.
2. **The beams on the table.** Width from 0.9 to 1.4 and strength from 0.75 to 1. The weak beam stays dashed.
3. **The people's look.** The rule that keeps the two people's eyes on the near side of the table may become an option of the table view, off by default.

`ridge/README.md` gains one line for each change made.

## 5. For every later level

- A button that ends a level or leaves a result never says "Next". "Next" only turns instruction pages.
- When a card, tape or gauge names a thing in the picture, that thing's name stands on the picture at the same time, and the pointer over the one answers on the other.
- Evidence stands at the place where it happens: two values to compare are two tags side by side on the thing they belong to, paper for what was written down and a dark clock face for what the replay shows.
- When Florence's sentence speaks of a tape, a log or a gauge, that thing is in the picture while the sentence stands.
- A tray, board or panel never stands large and empty during a test or a result: it holds the piece of evidence the result is about.
- A drawn loop, arc or path never passes within 12 pixels of a thing it does not concern.
- A mark that the child plants overlaps the thing it marks, and never stands between two things.
- A sign that carries a conclusion to the next level (here the question mark) hangs exactly where the evidence ends, and over nothing when the child did not find it.
- A clock shows a replayed time only during the replay and its result, and the scene's own time otherwise.
- After a result, the pointer over any judged thing shows its evidence again.
- Nothing a child reads is under 16 pixels on a card, tag or button; 14 is the floor only for a figure on a pin.
- Keep the faces where the shared view puts them when they are at least 160 pixels wide and near; do not shrink the working area to reach a figure for height.
- A change to a shared colour is tried in one test picture first and judged before anything else is made.
- For each level, the builder owes one picture without colour of anything told apart by strength, state or kind, and the pointer check at both sizes.
