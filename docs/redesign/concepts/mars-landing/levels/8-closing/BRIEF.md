# Part 8: the closing, "Blue at sunset"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads is listed in `../../WORDS-NEEDED.md` under the numbers given here and comes from the writer. A name in square brackets is a working name for a button and is not its label. About 4 minutes: two for the debrief, the questions and the reveal, as the specification asks, and two for the leader's question to the group. Port 9149. Revised on 22 December 2026 to `docs/redesign/MARS-REVISION-BRIEF.md`: the three questions are the record's three recap prompts word for word, the debrief tells of failed tries, and the stand-in for the postcard, the badge and the stamp is specified.

## What this part is for

The child looks back over the day, sees what their own choices showed, answers three questions that never block, and receives the postcard and the badge. The order is the specification's: creative exploration, then the Mission Debrief and the recap, then the postcard and badge, then the leader's discussion. The last picture hands the story to game 15.

This part can be reached straight from Touchdown by a child who skipped the creative exploration, and from the Landing Chart at any later time. Nothing in it depends on the creative exploration.

## Place, camera, time and light

- **The landing place at 18:30.** Petrel stands with its ramp down. The flag stands where the child put it. Trundle is parked by the ramp. Far off to the west, small, are the three white crates, if the landing place is Striped Shelf; if it is Pale Pan, Longridge lies between and a small teal lamp on its gap marks the way.
- **The camera** stands at a child's eye height, eight paces from the ramp, looking west past the crew to the sunset. It does not move until the last step.
- **The crew** sit on the ramp, helmets on, visors clear, facing three quarters towards the child with the sunset behind and beside them: Zara at 28 per cent of the width, Tomas at 46 per cent, Dr Amina at 64 per cent, heads at least 10 per cent of the picture's height and lit from the front by Petrel's hatch lamp so that the faces are not dark shapes. Beady, unclipped from Petrel's nose, sits on the ramp's edge at 80 per cent of the width and watches the sun.
- **The sky** is grey-rose, darkening upwards to plum, and round the small white sun, low at 12 per cent of the width, is a wide soft glow of blue. Shadows are very long. Nothing in the sky is yellow, orange or gold.

## Step by step

1. **Arrival** (`?at=arrive`). Trundle rolls up and stops, or, if the creative exploration was skipped, is already parked. Held sentence W8.1 (the sun is going down on landing day; let us look back at it). "Next".
2. **The Mission Debrief** (`?at=debrief`), made with `board()` from the shared debrief module. The board's first page holds, from the record, one line for each of the six parts and one line for the day's trade-off. Each line has a small picture from the child's own play on its left: the kept shelf; the two flags on the basin; the Bouncers where they stopped; the track of the glide; the track of the descent; the flag by Petrel. The seven sentences are W8.2 to W8.8, each with the variants the record needs, listed in `WORDS-NEEDED.md`. Where a part was not played, its line is left out; the board is never padded. A line whose part had failed tries says so plainly and says what the next try changed (a plan that failed on the slope, a drop that missed its flag, an approach that failed, a descent that was called off, a feeler strike). The record's "compare Florence's suggestion only where meaningful" is met by comparing the child's choices with the two recommendations Florence passed on: Beady's pick against the child's first choice, and the guide's heading at the third gate against what the child did.
   - "Turn the page" leads to the second page, which holds three short statements of what the child's day showed about machines that learn (W8.9 to W8.11): what Beady was sure about and why; what happened to that sureness when Mars changed; and what made the landing safe all the same. Each stands beside one small picture from the record. This page says in plain words what the hour was about, and it is the only place in the game that does.
   - Both pages offer the way on, "Go on", at the right of the band.
3. **Florence's opening words before the questions** (`?at=ask`) are the sentence already written for Eco Town, used as it stands, which names the "Give me a hint" button and says there is no score.
4. **The three questions** (`?at=q1`, `q2`, `q3`), each on the shared one sheet made with `question()`: the question at the top, the evidence on the left at its natural size, the answers on the right, Florence's reply beside them, "Skip the questions" and "Give me a hint" at the left of the band and the yellow way on at the right. They are set out below.
5. **The postcard and the badge** (`?at=reveal`). This is the record's reveal: every child who completed the mission receives the illustrated completion postcard and the role badge "Mars Navigator", with the career sentence beside the badge; a child who completed it with 75 or more Discovery Points in that attempt also receives the Discovery Stamp, which lands on the same postcard and reveals the fact "The Planet with Blue Sunsets". It belongs to the shared rewards frame that `docs/redesign/part-2-audit/SHARED-SYSTEMS.md` proposes in its section 4, which does not exist yet.
   - **What this part hands that frame when it exists:** the postcard's picture, which is this very scene rendered without the crew's speech and with Petrel, Trundle and the flag dark against the blue glow; the badge title "Mars Navigator"; the career sentence "Planetary robotics engineers design machines that navigate and explore unfamiliar planets."; the Passport's short label "Adapting to new information"; the discovery topic "The Planet with Blue Sunsets" with the record's selected draft; whether the mission is complete; and the points of this attempt.
   - **The stand-in, which the builder of this part makes in `levels/8-closing/reveal-standin.js` and nowhere else:** a postcard, 56 per cent of the picture's width and in the proportion 3 to 2, rises in the middle of the picture above Florence's band. Its face is the postcard's picture. Under the picture, on the card's white lower edge, stand the badge and the career sentence: the badge is a round white disc with a teal rim, 9 per cent of the picture's width across, holding the dark outline of Petrel and a small pennant in the child's colour, with the title "Mars Navigator" beside it and the career sentence under the title. Florence says one celebratory sentence (W8.12). Then, only if the mission is complete with 75 points or more: after one second a round stamp, 12 per cent of the card's width across, comes down onto the card's top right corner over half a second with a soft thud and no flash; the stamp is golden, as the record asks ("a brief golden Discovery Stamp animation"): a metal-gold disc with an engraved ring and a small sun in a blue glow, shaded like a coin, with none of a button's signs (no flat yellow fill, no dark edge, no hard shadow, no turning outline), and while it is on the screen the only button, "Go on", stands far from it in the band; the card then turns over once and its back shows the fact as text (the record's selected draft until the writer's proofread version arrives, W8.17) beside a small copy of the picture. [Skip] (W8.18) in the band ends the stamp's movement at once, and the movement is not played at all where the browser asks for reduced motion: the stamp is simply there. With fewer than 75 points nothing else happens: there is no empty place for a stamp, no padlock and no word about anything missed. One yellow button, "Go on", stands at the right of the band throughout. The stand-in stores `rewards.postcard`, `rewards.badge` and, where earned, `rewards.stamp` under `marslanding.rewards.v1`; an earned stamp is never removed by a later attempt. The present discovery module's `factCard()` is not called.
   - The builder builds no Passport.
   - During the reveal the crew behind the card turn to look at the real sunset, and Beady's lens goes wide.
6. **The leader's question** (`?at=class`). The picture returns to the crew. In Florence's band stands one question for the whole group to talk about, W8.13, which is the owner's debrief question for this game: what changed between the pictures Beady learned from and the real Mars. It is marked as a question for the group by a small drawing of three heads, and it has no answers to press. "Next".
7. **The hand-over** (`?at=handover`). The sun touches the horizon. Dr Amina stands and points west, to the crates or to the lamp on the gap. On the nearest crate a small lamp comes on by itself. Dr Amina's bubble W8.14 (tomorrow we open those). Florence W8.15 (a base is more than one machine, and that is the next story). The camera rises slowly, once, until Petrel is a small white shape on the dark plain with the blue glow fading and the first two stars out; one of them is pale blue, and Zara's bubble W8.16 says, quietly, what it is.
8. **The end** (`?at=end`). "Finish" returns to the chapter's map, where Mars Landing shows as finished.

## The three questions

The three questions are the record's three recap prompts, used word for word as the question at the top of each sheet: "Why can sensors disagree?", "What changes confidence?" and "Why adapt the landing plan?". They are supportive and never block. Each sheet shows evidence from the child's own play, so that the prompt is about something the child saw, and offers three answers from the writer.

Common to all three: the first answer clicked is stored under `marslanding.quiz.v1`; any answer lets the child go on; after two other answers Florence shows the answer she meant and the evidence moves to show why; the three answers stand in an order drawn when the sheet opens; marks that would give an answer away are hidden until the child has answered; and where the part a question draws its evidence from was not played, the evidence is the model's own first-set pictures and Florence's reply is the variant for "not played".

### Question 1: "Why can sensors disagree?"

- **Evidence on the left**, from `fusion.first` and the model: two small pictures of the camera screen during a swing at the first moment, with the dark patch to the left in one and to the right in the other, and under each the same flat line from Ping. These are shown whether or not the child used [Swing].
- **Kind:** picture rows.
- **The three answers** (W8.q1a to q1c), each a small picture with a sentence of the same length:
  - A parachute with its shadow on the ground: each sensor measures in its own way, and one of them can be fooled by something that is not the ground, as the camera was by the Bouncer's own shadow. This is the answer Florence is looking for.
  - A hole in the ground: sensors disagree when the ground is bad. This is what Beady said, so it tempts; the evidence rules it out, because a hole does not swing with the Bouncer.
  - A broken screen: sensors disagree only when one of them is broken. It tempts, because it sounds sensible; the evidence rules it out, because the camera was working and showed a real shadow.
- **Florence's reply** (W8.q1r, four variants by the record): the child set the camera aside and the Bouncer landed on its flag; the child set another instrument aside and the drop failed, and the swing shows why; the decision height came with nothing set aside; the part was not played.
- **The clue before answering** (W8.q1c1): look at what moves between the two pictures and what does not. **The hint after another answer** (W8.q1h, one for each of the two).
- **The movement after the right answer:** the two pictures play as a swing, three times.

### Question 2: "What changes confidence?"

- **Evidence on the left**, from `storm.dir` and the model: in a top row, Beady's screen of the neighbour of the first choice (the rock field or the ridge) in clear air with Beady's confidence figure as it was, and Beady's screen of it under dust with "safe 97"; in a bottom row, Ping's screen of the same place at the same two times, which are identical and show the same bumps.
- **Kind:** word buttons.
- **The three answers** (W8.q2a to q2c), of the same form and length:
  - How much what Beady sees looks like its practice pictures. This is the answer Florence is looking for.
  - How safe the ground really is. It tempts, because confidence sounds like a measure of the ground; the evidence rules it out, because Ping's two pictures are the same and the rocks are still there.
  - How many instruments are switched on. It tempts, because the child moved a lever; the evidence rules it out, because nothing but the dust differs between the two columns.
- **Florence's reply** (W8.q2r, five variants by the record): the child moved the lever to Ping; the child turned to the second choice; the child did both; the first approach failed and the child changed something on the next; the part was not played. Each says that the dust looked like Beady's safe practice pictures, so Beady's confidence went up although the rocks were still there.
- **The clue before answering** (W8.q2c1): compare Ping's two pictures. **The hint after another answer** (W8.q2h, one for each).
- **The movement after the right answer:** the dust slides on and off Beady's picture twice, and its figure counts up and down with it, while Ping's picture stays as it is.

### Question 3: "Why adapt the landing plan?"

- **Evidence on the left**, from `descent.first` and the model: three small columns, one for each gate of the first set. Each column shows the spot the guide was heading for at that gate, Beady's confidence in it above (97, 97 and 98), and Ping's side view of it below: flat, flat, and a slope of 14 degrees with Petrel's outline tilted.
- **Kind:** word buttons.
- **The three answers** (W8.q3a to q3c), of the same form and length:
  - Because new evidence showed that the plan was no longer safe. This is the answer Florence is looking for.
  - Because Beady's confidence had dropped. It tempts, because low confidence sounds like a warning; the evidence rules it out, because the figures are 97, 97 and 98.
  - Because a person should always overrule a machine. It tempts a child who took over early; the evidence rules it out, because Ping shows flat ground in the first two columns, where the guide was right.
- **Florence's reply** (W8.q3r, five variants by the record): the child carried on twice and took over at the third; the child took over earlier and Ping showed what was under that spot; the child let the guide carry on and met the ground alarm; a descent was called off and the next one landed; the part was not played. Each says that the guide was as good as Beady, that Beady had never practised on this light, and that the plan was changed when the evidence showed danger and not before.
- **The clue before answering** (W8.q3c1): look along the bottom row. **The hint after another answer** (W8.q3h, one for each).
- **The movement after the right answer:** in the third column the sun's shadow lengthens across the spot and Petrel's outline tips to 14 degrees.

The sheets always use the first results, which are always of the first sets.

## Where the words wait, and which press is the next one

The turning outline is on "Next", "Go on", "Next question" or "Finish" throughout; on a question sheet it comes to the way on only after an answer. On the debrief, "Turn the page" is pressable and still. The reveal's card and its shade stop above Florence's band, so that her sentence can be read beside it: the fault of games 7 to 12 must not return. The discovery glass is hidden on the question sheets.

## Discoveries

None.

## How the child tries again

Every question can be answered again without limit. The debrief can be opened again from the Landing Chart at any time and always shows the first results, with later tries beside them where the record has them.

## The record

`marslanding.quiz.v1` (the first answer to each question); `marslanding.rewards.v1` (the postcard, the badge and, where earned, the stamp); `closing.seen`; and the finished part 8 in `marslanding.game.v1`, which is what the chapter's map and the start page read as "finished".

## Sounds

The thin evening wind; a page turning; a soft note for each answer and a warmer one for the answer Florence meant; a slow rising chord for the postcard; one small click as the crate's lamp comes on. The calm piece of music returns at the debrief and ends with the last picture.

## The counts expected

`nexts` 5 outside the questions, `decisions` 3 (the answers), `moveOn` at most 6.

## The sample path for `play.mjs`

"Next"; the debrief, "Turn the page", "Go on"; question 1, the broken screen answer, the hint, the shadow answer, "Next question"; question 2, "Give me a hint", the right answer; question 3, two other answers so that Florence shows the answer she meant; the reveal; "Next"; "Next"; "Finish". With `--skip`: "Skip the questions". With `--bare`: a record that holds only Terrain Trainer, so that the board has one line and each question shows the model's pictures and the "not played" reply. With `--failed`: a record with two failed plans, three failed drops, one failed approach, one descent called off and a feeler strike, so that every debrief line shows its failed-try variant.

## Names for `?at=`

`arrive`, `debrief`, `debrief-2`, `ask`, `q1`, `q2`, `q3` (each with `&answer=a`, `b` or `c`, `&hint`, `&shown`), `reveal` (with `?points=0`, `70`, `75` and `100`, and `&back` for the card turned over), `class`, `handover`, `end`. `?aim=A` or `C`.

## Finished when

- `quiz-check.mjs --one-sheet` passes every state of the three sheets at both screen sizes.
- Each question's evidence is on its own sheet and is enough to rule out both other answers; someone who has not played the game is shown each sheet and can say why.
- The debrief is pictured for a full record with each landing place, for the record of failed tries, and for the bare record.
- The reveal is pictured with 0, 70, 75 and 100 points: the postcard, the badge and the career sentence are in all four; the stamp and the fact are only in the last two; and in none does anything cover Florence's sentence or speak of something missed.
- The golden stamp cannot be taken for a button when shown to someone who has not read this brief; [Skip] ends its movement; with reduced motion it does not move.
- The three questions at the top of the sheets are exactly the record's three prompts.
- The sunset is blue round the sun and grey-rose elsewhere, the three faces can be read against it, and no part of the sky reads as yellow.
- The badge title and the career sentence are exactly the owner's words.
- "Finish" reaches the chapter's map with Mars Landing shown as finished.
- The play script runs all three paths to the end.

## The three things most likely to go wrong

1. Faces against a sunset become dark shapes. The hatch lamp lights them from the front; check each face.
2. Question 3's three columns are too small to read at 1280 by 720. Each column is at least 150 pixels wide, and the sheet's evidence takes the left 55 per cent of the width for this question.
3. The blue glow looks like a mistake in the colours. It must be soft, wide and centred exactly on the sun, and it must fade smoothly into the grey-rose.
