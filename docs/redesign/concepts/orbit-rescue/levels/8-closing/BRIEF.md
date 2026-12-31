# Level 8: the closing

Read `../../BUILDER-RULES.md` and `../../DIRECTION.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names. About 2 to 3 minutes. Port 9649.

## What this level is for

The child sees the whole night as their own work, answers Florence's three questions with their own evidence beside each, receives the postcard and the badge, and leaves through the open door into the morning with a sky on the table that will still be clear in fifty years.

The order is the shared one, run by `closing({ id: 'orbit', D, steps })` of `../../../explorer/closing.js`: the creative play (level 7), then here the Mission Debrief, the questions, the reveal and the farewell. The record itself says to test whether these fit two minutes and to shorten the presentation and not the learning, so only four places wait for a press.

## Place, camera, time and light

- **Sunrise.** The room is bright for the first time: the lamps are out, the door stands open, and a bar of rose and pale copper light lies across the floor, the table's rim and the hand-over board. The dish outside is at rest. The sea is bright. Blink is asleep on the rail.
- **The Mission Debrief and the questions** are at the hand-over board, as at the end of level 6: the board from 250 to 1030 across and 40 to 480 down, Priya at the left.
- **The reveal** is the shared sheet over the room.
- **The farewell** is seen from just outside the door, looking back in: the three people in the doorway, each at least 220 pixels tall, with mugs, and behind them the table running fifty years of a clear sky as rings of light.

## Step by step

1. **`debrief`.** `board()` of `../../../debrief/` on the hand-over board itself, which is never dimmed, with the title "Mission Debrief" and three headings. Every card is a picture made from the child's record with one sentence under it (W-CL1 to W-CL8, each in the cases the record can hold) and can be clicked to be seen large.
   - **"What happened"**: (1) the Sky Board with the child's flags and dashed rings, and how many tracks met their next dot; (2) the child's two bands for C4, before and after the look, or the one band if no look was aimed; (3) 05:45, the storm picture arriving at Tern Island, or Priya on the telephone.
   - **"The important trade-off"**: (4) from level 2, a satellite moved against a look taken first: the minutes of work lost beside how long before the pass the team knew; (5) from level 4, the child's plan for Moth beside the other good one: years of useful work beside the year the lane was clear.
   - **"What you did"**: (6) Pip's photographs, how many are clear and how near Pip came; (7) the shift's strip with the moment Pip was stopped, or the moment it backed away; (8) the child's hand-over, with what the day shift does first.
   - "Turn the page" opens the longer notes, one line for each mini-game (W-CL9, five lines in their cases), and that page offers the way on.
2. **`question-1` to `question-3`.** `question()` of the shared debrief module, on its one-sheet layout. The three prompts are the record's, word for word and in its order. Each stands beside the child's own evidence, and its three answers come from the writer. "Give me a hint" and "Skip the questions" stand at the left of the band. After two other answers Florence shows the one she meant and the evidence moves to show why. Nothing is counted and nothing blocks the way.
   - **"What kinds of objects can become space debris?"** The evidence is three small pictures from the child's night: Moth, Tin Drum, and Pip's photograph of the cracked panel with flecks of paint drifting from it (the ready-made photograph if the child's was not clear). The answers must be: only large old satellites; old satellites, used rocket parts and tiny pieces such as flecks of paint, which is the one meant; only tiny pieces. When Florence shows the answer she meant, a ring goes round each of the three pictures in turn. The word "debris" was taught in level 1.
   - **"Why does an orbital prediction change when new observations arrive?"** The evidence is the child's two bands, the wide one pale and the narrow one inside it, with the observation's point of light between them. The answers must be: the object changes its path when it is looked at; each new observation shows more exactly where the object is, so the range of where it can go becomes smaller and can move, which is the one meant; the first prediction was a mistake. When Florence shows the answer she meant, the narrow band is seen to lie wholly inside the wide one, and the true pass inside both.
   - **"How can today's space decisions affect future missions?"** The evidence is two year strips: one in which Moth and Tin Drum are only watched (the child's own if they ran one, the ready-made one if not) and the child's last one. The answers must be: an old thing left in a lane can keep a new mission out of it for years, which is the one meant; old things come down by themselves within a year or so; a new mission can fly safely through a lane that has old things in it. When Florence shows the answer she meant, the Garland's mark is ringed in both strips.
3. **`reveal`.** `reveal({ ...REWARDS, stamped, onDone })` of `../../../explorer/reveal.js`. Every child sees the postcard and the badge "Space Sustainability Engineer" with the record's career sentence and Florence's celebrating sentence (W-CL10). A child with three quarters of the ledger also sees the stamp land and the fact "Space Junk Can Be Tiny" (W-CL11 for its title; the record's draft for its text). Nothing says that anything was missed.
4. **`farewell`.** The camera goes out through the door and turns to look back. Priya, Mateo and Ingrid stand in the doorway in the sunrise and lift their mugs. Behind them the table runs fifty years: the lanes as rings of light, the Garland flying, and whatever the child did with Moth, Tin Drum and the Sleeper. Florence's last sentence is chosen from the record (W-CL12, three cases). The question for the class stands under it for the leader to read out (W-CL13). "Finish" has the outline.

## Which press is the next one

"Turn the page" and then the way on; nothing on a question until an answer is chosen, then "Next question"; the reveal's own button; "Finish".

## Discoveries

None.

## The record

`debrief: { seen, answers }`, with the child's first answers under `orbitrescue.quiz.v1` as the shared module keeps them.

## What the first builder supplies for the reveal

`game/rewards-data.js` in the shape that `docs/redesign/PART-2-SHARED-PLAN.md`, section 9.1, gives, with: `id: 'orbit'`; the badge's slug `space-sustainability-engineer`, its title and career sentence from the record, word for word, its colour `#3b3f8f`, and its picture (a small globe inside one clean ring with Pip on the ring); the postcard and the fact's picture as `DIRECTION.md`, section 9, describes them, rendered from the game's own scene; `concept: 'Space sustainability and orbital safety'`; the record's briefing; and `creative: { key: 'orbitrescue.creative.v1', invite: 'rewards/invite.jpg', line, challenge: null, fromMission: false }`.

## Raising the level here

- **Visual.** The room in daylight is a reward in itself after an hour of lamps: the timber is warm, dust turns in the bar of light from the door, the table's glow is pale now and the sea is bright in the window. The debrief's cards are pictures from the child's own scenes, pinned on real cork with pins of the child's colour, and the board is seen at a slight angle with Priya beside it, not as a flat sheet over the game.
- **Interactive.** A card lifts off the board when clicked and comes close, and goes back to its pin. In each question the evidence itself moves when the answer is shown: rings go round, a band slides inside another, a mark in a strip pulses.
- **Effects.** The stamp landing on the postcard is the shared reveal's. The game adds the fifty years on the table in the farewell, and one small thing: as the camera goes out through the door, Blink opens one eye.
- **Experience.** The ending has weight because nothing in it is new work. The camera's last move, out through the door and round, is the only time in the hour that the child leaves the room on foot.
- **Sound and music.** The celebration turn of the theme for the reveal, once. Before and after it, morning: birds, a light wind, the dish silent, mugs. The fifty years have the run's soft whirr, very quiet. The last sound is the wind on the ridge.

## The counts expected

`moveOn` 5, `decisions` 3, `nexts` 2, `longestWait` 6 seconds.

## The sample path for `play.mjs`

One card opened large; "Turn the page"; the way on; one answer that is not the one meant, a hint, then the one meant; the second answered at once; the third skipped with "Skip the questions"; the reveal with the stamp; the farewell; "Finish". A second path plays with a record that has no stamp, and a third with the ready-made record alone.

## Names for `?at=`

`debrief`, `card-large`, `notes`, `question-1`, `question-1-shown`, `question-2`, `question-2-shown`, `question-3`, `question-3-shown`, `reveal`, `reveal-stamp`, `farewell`.

## Finished when (each with a picture at both sizes)

1. Every card on the board is a picture from the child's own record, shown by changing each level's field in turn and taking the board again.
2. Each question's evidence, its three answers and the hint button are on one screen with nothing covered.
3. The evidence of each question moves as described when Florence shows the answer she meant.
4. The reveal is shown with and without the stamp, and neither says that anything was missed.
5. The last picture is taken at both sizes before the rest of the level is built: three faces readable in the doorway, the table's rings visible behind them, nothing cut by a corner, "Finish" clear of everyone.
6. Florence's band is never empty.

## The three things most likely to go wrong

1. The evidence pictures need each level's record. The level must play alone from the ready-made values.
2. The sunrise behind three people in a doorway may leave their faces dark. A soft fill of light from the camera's side is allowed, and the builder shows the faces close.
3. Two minutes is short. If the first play takes more than three, the debrief's second page is the first thing to be folded behind its button, and the builder says so.

## Words this level needs

W-CL1 to W-CL13 and the nine answers W-Q1 to W-Q9 with their hints W-Q10 to W-Q12, as listed in `../../WORDS-NEEDED.md`.
