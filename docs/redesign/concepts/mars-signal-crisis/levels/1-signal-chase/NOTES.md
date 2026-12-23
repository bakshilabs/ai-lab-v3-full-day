# Signal Chase: the builder's notes

## What was checked
- `words-check.mjs`: all 26 sentences are the writer's. `ridge/model-check.mjs`: all 192 passed. `ridge/discoveries-check.mjs`: all passed.
- Whole plays at 1280 by 720 and 1366 by 768: the sample path (a failed try from North Mast, 2 of 11, then Canyon Mast, 11 of 11), the later play, and the careless route (double clicks, the flag dropped on nothing, finishing without finding the place). The last run of each reports no faults.
- Every ready-made step (`?at=`) at both sizes, with no faults.
- `mouse.mjs` at 1280 by 720 only: the middle of all 11 rings, three tape lines and the flag answers, and 15 living things nod to the pointer.
- After the plays of the careless and later routes at 1366 by 768, only the place of the question card for three flags and the time at which the play script takes its pictures were changed.

## Counts (sample path)
1 press only to move on during the play and 1 on the last button, 2 in all as the brief asks, 4 presses of "Next" in all, 13 decisions. The longest wait was 6.6 seconds at normal speed. The final sample plays ran slowed down so that the test could be pictured, so their waits read longer.

## Finished when
1. Tray, side-by-side times, timetable and board cover no ring, flag plate or button: the play scripts found none covered.
2. Weak and strong copies differ by the number of bars and by a ragged or smooth line: yes, by drawing. No picture without colour was made.
3. Dragging and click-then-click both work, and a flag dropped elsewhere goes back with W1.18: yes, played.
4. Florence never says which copy to follow or where the flag goes: yes, her words are the writer's.
5. The board's count equals the steady lamps on every try: yes, checked in every play.
6. Faces and the window: not fully met. The window shows the plain. In the 1280 by 720 pictures about 220 pixels of Rafi and about 230 of Noor can be seen above the tray and the table's rim, and the brief asks for at least 280 and 300. The people stand where the shared table view puts them.

## The proud test, round 1
- Is the level long enough? Probably. The brief asks for about 7 minutes. How many minutes a child takes has not been measured.
- Does it need more activities or scenes? No. Tracing, comparing, planting the flag and testing are four different actions.
- Are you proud of it? Yes, with one reservation: once a test begins, the tape tray stands empty, a large brown panel at the left.
- Are you impressed by the experience? Yes for the test, where the message runs out along the beams and each place shows its two times. Movement and sound have not been judged by a person.

# Round 2: ANSWERS.md carried out (23 December 2026)

- F1 to F8 and F10 are built. F9 is built as written (slate top and rim, beams 1.4 wide at strength 1, in `ridge/sets.js`), but it changes only a thin edge of the picture; see point 16 of `QUESTIONS.md`, which holds everything the answers left open.
- W1.16 (new), W1.19, W1.20 and W1.2b are copied from the writer's file. `words-check.mjs`: all 29 sentences are the writer's.
- The pictures of this round are in `pictures/round2-…`; the two test pictures of the table are in `pictures/table-test/`; the pictures without colour are in `pictures/grey-…`.
- The counts, the waits and the "Finished when" list of round 1 stand, except that weak and strong copies are now also proved in a picture without colour, at both sizes.
