# The Prize-Giving: builder's notes (16 December 2026)

## What the level does, step by step

1. The yard at half past eight at night. Ms Fizz holds up the board with the invention's name in the child's colour, the rosettes "Fastest" and "Soupiest" are on Juno and the soup stall, and the child's rosette ("Made for Pickle" on the sample record) is on the board. Ms Fizz says the fair is over and somebody is ready for bed; Pickle yawns. Florence asks the child to click the lantern on the invention, which has a turning ring round it on the tower.
2. The bedtime ride: the camera goes to the tower and the invention lifts Pickle to the loft by lantern light, and the loft window lights. If only Tin Pickle could ride, Gus carries Pickle up the stairs on a cushion, and Florence says that the invention is not ready for Pickle yet and is still the child's to change. The camera comes back, and Florence says "Let us look back over the day." with "Next".
3. The Mission Debrief hangs over the stage like a banner, in three columns (what happened, the important trade-off, what you did). Every card can be opened large. "Turn the page" shows the longer sentences, and "Turn back" returns.
4. Florence's questions (up to three, from what the child did): which rules Popper's idea would break, with the idea moving on toy stairs; where rain was written down before the rain test; and which of three people's changes could be made without breaking a rule. Each has "Give me a hint" and "Skip the questions"; after two other answers Florence shows the one she meant. They never block.
5. The fact card "The glue that failed" turns over (or, if none was earned, Florence says a card is still lying face down).
6. The photograph: everybody stands in a row in front of the stage with the name board, the child clicks the camera, the flash goes, and the print comes out with the name in the child's colour.
7. Juno passes an envelope "For later", Florence says good night, and the last button leads to the yard map (or the world map inside the joined game). The record field `closing` keeps the first answers and the photograph.

## The four questions

1. **Is it long enough?** Yes, for a closing. The script's straight play takes about 50 seconds with no reading; a child reading the debrief and thinking about three questions will take about six to eight minutes, which is what the brief asks for.
2. **Does it need more activities or scenes?** No. The brief gives a ride, a debrief, three questions, a card and a photograph, and all of them are built. Adding more would make the ending drag.
3. **Am I proud of it?** Not yet. The straight play passes and the debrief and questions read well, but the careless play and the pictures at 1366x768 have not been run since the Mac's safety check refused them, and two pictures are weaker than they should be (see below).
4. **Am I impressed by the experience?** Partly. The debrief built from the child's own record, and the questions showing their own tickets and photographs, feel like an ending made for that child. The opening picture is busy and the invention on the tower is small, so the first click does not feel as special as the rest.

## What is still wrong

- The careless play (`--again`) and the key screens at 1366x768 have not been run since the changes of the last round; the commands are in `../../HANDOVER.md` under "The Prize-Giving". The last whole play that passed is `pictures/r3/` (sheet: `pictures/r3/sheet.jpg`).
- In the opening picture the invention on the tower is only about 60 pixels high inside the turning ring, far behind the stage.
- The picture taken 2.6 seconds into the ride shows the tower from the new nearer place, but the ride has only been seen at that one moment and at its end; the whole film has not been looked at frame by frame.
- After "Skip the questions" Florence's box is empty while the fact card turns over (QUESTIONS.md item 94).
- Every run reports one missing page, `game/index.html`, because the joined game does not exist yet.
- `quiz-check.mjs`, a separate check of the questions against every ready-made record, was planned and not written.

## Change to the shared yard

`yard/discoveries.js`: the fact card's title "The glue that failed" and its words were filled in from WORDS-WRITTEN item 46, as the brief directs. The entries for the storm and build discoveries still have an empty `why` and `clue`; that is not this level's work and was left alone.
