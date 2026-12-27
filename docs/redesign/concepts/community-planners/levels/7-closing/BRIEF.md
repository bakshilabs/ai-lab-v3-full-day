# Level 7: the closing

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. The words are W215 to W252, W271 and W272 in `../../WORDS-NEEDED.md`. The record's target is two minutes for the debrief, the questions and the reveal together, and two more for the leader's discussion. The director expects the first part to take nearer four (question 8). Build it to be as quick to move through as it can be without cutting a question: every held sentence is one sentence, and every film here is four seconds at most. Measure the time of a careful play and write it in `NOTES.md`. Port 9407.

## What this level is for

It shows the child the whole of what they made, says plainly what their actions showed about working with Florence, asks Florence's questions, and gives the reward. The order is Part 2's: the mission debrief and the recap, then the postcard and the badge, then the facilitator's discussion.

The closing is reached from "I have finished" in level 6, from "Go to the photograph" at the end of level 5, or from the map once level 5 is done. A child who skips or leaves the creative level still gets all of it.

## Step by step

1. **The photograph.** That evening, low golden light. The camera is the map camera on the deck. Greta sets a camera on a tripod at the rail and runs down to join the others. Every neighbour and a dozen of the families gather in the street below, at 380 to 900 across and 330 to 560 down, the five neighbours in front at about 160 pixels tall with their feet at 562 down, nobody behind them, six families in two groups of three beside them (from 250 to 400 and from 880 to 1030 across, about 120 pixels tall), the other six families waving from the doors and windows of their own homes, and every head in the street below 400 down, and wave up at the child. The whole neighbourhood from the record stands behind them. Florence's sentence W215 is held until the child presses the story button "Take the photograph". A shutter sound, a white frame, and the picture becomes a photograph with a paper edge.
2. **Then and now.** The photograph slides to the right half of the picture, and the opening's picture of the grey yard appears on the left half, from the same camera. Florence says one sentence (W216). "Next".
3. **The Mission Debrief,** from `../../debrief/`, with its three headings filled as section 9 of the direction says. Its three small pictures are made from the record: the painted plan, the built neighbourhood and the Square. The longer notes are on a second page reached with "Turn the page", which also offers the way on.
4. **What this showed about Florence.** One held sentence from Florence, chosen from three whole sentences by what the record holds (W220 to W222): the child added to a goal and her plan changed; the child changed a quick fix after seeing whom it touched; or the child decided whose wish would wait. It says what the child did, in the past tense, and what that shows about working with an AI helper. It does not say that Florence can be wrong.
5. **Florence's questions,** on the shared one-sheet, with "Skip the questions" and "Give me a hint" at the left of the band and the way on at the right. They never block, and there is no "Try again".

   **Question 1, for Part 2's "How did Florence help?"** Evidence, on the left: two small pictures of the Top Yard from the child's record, Florence's plan for the notice alone and her plan for the fullest slip the child gave her, each with its slip drawn above it. If the child never added a card, the two pictures are the notice plan and the ready-made plan for all five wishes. The question asks why the second plan is so different from the first (W223). The three answers (W224 to W226) are: Florence was given more of what people need; Florence had longer to think; Florence stopped following the goal. The first is the one Florence meant. The other two are things a child might really believe about an AI helper, and her reply to each says kindly what the two slips show (W227 to W229). The hint points at the two slips (W230).

   **Question 2, for "Which town needs conflicted?"** Evidence: two pictures of the Top Yard side by side, six frames of two floors with a small green, and five frames with the big green, each with its five results. They are the child's own Saturdays where the record holds one of each, and ready-made ones otherwise. The question asks which two wishes could not both be fully met in nine plots (W231). The answers are picture rows (W232 to W234): front doors on the ground and a green big enough for a game; birds from the river and sun on every home; homes for all twelve families and a green big enough for a game. The first is the one Florence meant; the evidence shows the third pair both ticked in one picture, and the second pair both ticked in both. Replies W235 to W237, hint W238.

   **Question 3, for "How did you improve a suggestion?"** This is built only from a door in level 4 where the child built the quick fix, saw somebody not happy and then kept something else. Evidence: the two photographs of that door, the quick fix and the kept fix, each with its result rows. The question asks what the child found out between the first picture and the second (W239, one form for each door). The answers (W240 to W242, one set for each door) are: the quick fix touched a neighbour, who is named; Florence had drawn the quick fix badly; the neighbour who asked had changed their mind. Replies W243 to W245, hint W246. If no door in the record fits, the question is built from the Square instead, with Florence's first proposal and the kept Square as its two pictures (W247 to W250); if that does not fit either, it is left out, and the game asks two questions.

   After two other answers Florence shows the answer she meant and the evidence moves to show why: the second slip's cards pulse one by one; the row of front doors and the green are outlined in turn; the touched neighbour's row is outlined.
6. **The reward,** from `game/reward.js`, the game's own stand-in for the shared reveal that does not exist yet. The section "The reward, exactly" below says what it shows. The shared module's `factCard()` is never called.
7. **Goodbye.** The camera goes back to the deck at dusk. Lights come on in the windows, and in the child's own lamps if there is a dream neighbourhood. Greta waves from the hut's door. Florence's sentence W251 is the last, and the story button "Back to the world map" opens the shared world map as it stands. This game is shown finished there only once an agent who is allowed to has added the town `plan` to the shared map; until then the map simply opens. The line for the leader's discussion, W252, is one question shown small under Florence's sentence; it is Part 2's own design that the facilitator asks one focused closing question.

## The reward, exactly: `game/reward.js`

One function, `showReward({ record, stamp, into })`, which resolves when the child presses the way on. It is the only way in, so that the shared reveal can take its place later. It is built by the builder of the opening and the closing, and `game/my-discoveries.js` draws the same postcard and badge from the same file.

**The order is the record's:** first the postcard and the badge for every child who finished, then the stamp and the fact only if they were earned.

1. **The postcard** slides up from Florence's band to the middle of the picture: a card of pale paper, 520 by 330 pixels, centred at 500 across and 270 down, turned two degrees, with a white border of 14 pixels. Its picture is the photograph of step 1, made again from the copy of the record in `planners.rewards.v1`, so that it is the child's own neighbourhood. Along the bottom border, in dark words on the paper, is the neighbourhood's name and the game's name. The top right corner of the picture is where a stamp would go; it is plain picture, with no outline, slot or mark.
2. **The badge** drops in beside it one second later, at 960 across and 200 down: a round cloth badge 170 pixels across, with a stitched edge in teal, a cream ground, and on it three stepped roofs with a pencil and a set square crossed above them, in brick red and leaf green. Under it, on paper, are the badge's name, "Town Designer", and the career sentence, both exactly as the record gives them. Nothing on the badge is button yellow, and it has no ring, so that it does not read as a button.
3. **Florence's sentence** is one short celebratory line (W271), the same for every child.
4. **If the stamp was earned** (`planners.rewards.v1.stamp`), then after one second and a half a round stamp, 96 pixels across, comes down on the top right corner of the postcard's picture with one soft thud, and stays, turned eight degrees. It is deep bronze ink on the paper: a raindrop over a leaf inside a ring of small dots. It does not flash, shine or glow. The postcard then turns over in half a second to show the fact: on the left, a picture 230 by 250 pixels in the game's block style, a cutaway of a street in rain, with paving that lets water through, a rain garden with reeds, a tank of water under the ground and a pipe from the tank to a tree; on the right, the title "The City That Drinks Rain" and the fact, in the writer's proofread words (A4), at 16 pixels or more. Florence's sentence changes to W272. "Turn the card over" is a small still button that shows the photograph side again.
5. **If the stamp was not earned,** nothing more happens, nothing is left empty and nothing is said about it. Florence's sentence stays W271.
6. **The way on** is the story button at the right end of the band, from the first moment: the reveal can be skipped at any point, and a press shows everything at once in its final state before going on at the next press. With reduced motion set on the device, everything appears in place without sliding, dropping or turning.
7. `planners.rewards.v1.shown` is set. The place for the speaker button beside the fact is kept empty.

## What this game gives each of the record's parts

| Part | In this game |
|---|---|
| Mission briefing | The record's approved briefing with only the name in its first sentence changed (W10). |
| Badge | "Town Designer", exactly, with the stand-in badge above. Its final artwork is a production task for the owner. |
| Career sentence | "Urban planners design towns and neighbourhoods around the needs of the people who live there.", exactly. |
| Postcard picture | The photograph of step 1, made from the child's record. |
| Discovery Stamp and fact | "The City That Drinks Rain", in the record's selected draft, proofread and not rewritten, with the cutaway picture described above. No level of this game is about rain, so the fact is new to the child. |
| Passport label | "Working with AI", shown on the "My Discoveries" sheet. |
| Three choices on a finished mission | `game/finished.js`, section 9b of the direction. |
| Read-aloud | Not built: no voice exists. The speaker button's place in Florence's band and beside the fact is kept empty. |

## The discoveries

None are earned here. The glass is hidden on the question sheets and shown again at the goodbye.

## Where the words wait, and which press is the next one

W215, W216 and step 4 wait for a press. The next press is: "Take the photograph"; "Next"; the debrief's way on; on a question nothing until an answer is clicked, then "Next question" or "Go on"; "Back to the world map".

## The record

`planners.quiz.v1` keeps the child's first answer to each question. Level 7 is added to the finished steps at the goodbye.

## Names for `?at=`

`gather`, `photo`, `then-and-now`, `debrief`, `debrief-page-2`, `showed-goal`, `showed-fix`, `showed-wait`, `q1`, `q1-other`, `q1-shown`, `q2`, `q2-shown`, `q3-door1`, `q3-door2`, `q3-door3`, `q3-square`, `reward-postcard`, `reward-badge`, `reward-stamp`, `reward-fact`, `reward-no-stamp`, `goodbye`.

## Finished when

- The photograph is a picture to be proud of at both sizes: every neighbour's face is readable, the child's own buildings can be recognised, and the light is warm.
- The grey yard and the photograph, side by side, are plainly the same place from the same spot.
- `game/quiz-check.mjs --one-sheet` passes every form of every question, including the forms built from ready-made pictures and the case of two questions.
- Every sentence made from the record is true of that record: prove it with three different ready-made records.
- The postcard, the badge and its two lines of words all stand above Florence's band at both sizes, and Florence's sentence is whole.
- With the stamp earned, the stamp lands on the same postcard and the fact can be read whole; with it not earned, the picture shows no place for a stamp and no sentence mentions one. Prove both with one picture each at both sizes.
- The badge, the stamp and the postcard are not yellow and do not look pressable.
- A stamp once earned is still there after "Replay Mission" and a new attempt with fewer discoveries.
- Florence's band is never empty, from the gathering to the world map.

## The three things most likely to go wrong

1. The crowd hides the neighbourhood. Keep the people in the lower third and the camera high enough that First Street's roofs and the Top Yard are clear above their heads.
2. A question's two pictures are too small to read. Each is at least 300 pixels wide, and the result rows under it are drawn at their natural size.
3. A sentence about what the child did is untrue for an unusual record, such as a child who asked Florence nothing. Every case has its own whole sentence, and a case with no sentence shows nothing.
