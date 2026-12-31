# Level 3: Pattern Partner

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` and come from the writer. Names in square brackets are working names of buttons. About 7 minutes. Port 9624.

## What this level is for

Pip, the hand's pattern reader, recognises the shape of a movement and suggests what the hand should do. It suggests the same thing for the same shape every time. The child finds out that the same squeeze can mean "pick it up" at one moment and "let go gently" at the next, and that only the person knows which. The child shows Pip what the person means, by taking hold of Pip's suggestion and changing it. In the last case the child meets a second person for whom Pip's first suggestion was right all along.

The record: "Florence analyses short simulated movement patterns and suggests a control response. The child compares her suggestion with the task card and the user's own stated preference, then accepts, edits or rejects it." "A repeated movement may be misread when the context changes. The game visibly separates the sensor signal, Florence's suggestion and the person's choice." In this game the suggesting is Pip's (`DIRECTION.md`, section 3): Florence draws the signal and names its shape, Pip suggests, and the person says what they want.

## Place, camera, time and light

- **The Pattern Table at midday, under a passing shower.** The room is dim and soft. Rain runs down the skylight and throws slow moving light on the floor and the table. The light-table glows plum from underneath and lights Kofi's face and the hand from below.
- **Camera place A:** at the table's edge, at the height of Kofi's face. Kofi sits at the right wearing the hand on his right arm, which lies on the table reaching towards the middle. The thing of the present case is in the middle. Soft and near at the lower left: Kofi's headphones and a drumstick. Behind: the Design Wall, soft, and one rainy arched window.
- **Camera place B:** a slow push in of about 15 per cent towards the hand and the thing for the two seconds before a real action runs, and back out afterwards. The camera never moves while the ghost is held.

## The arrangement in the picture of 1280 by 524

- Kofi: from 860 to 1200 across and 40 to 524 down, with his face at least 100 pixels across. His shoulder ring for asking is at 900 across, 230 down.
- His forearm lies from 880 to 700 across at 360 down. The band is on it with its ring for "make the movement" at 800 across, 330 down.
- Pip is in the hand's wrist ring at 690 across, 340 down, drawn large enough for its eight lights to be counted (at least 44 pixels across).
- The real hand is from 520 to 690 across and 260 to 430 down, at or holding the thing of the case, which stands from 400 to 540 across.
- **The ghost** appears beside the real hand, shifted up and to the left by 40 pixels so that both can be seen, and when the child takes hold of it, it lifts a further 30 pixels clear. It carries four yellow grips, each a ring 56 pixels across: on the fingertips (pull apart or together), on the wrist (turn), and on the palm (press).
- **The signal** is a short ribbon that hangs in the air above the band, from 720 to 880 across and 150 to 230 down, with the movement's shape on it. A click on it opens the close look in the right-hand sheet.
- **Three small pictures stand over the three things they belong to**, as white words with a dark edge and no box: over the ribbon the word for the signal, over the ghost the word for what Pip suggests, over Kofi the word for what Kofi wants (W-P1). This is how the three are kept visibly apart.
- Pip's rule book is an open paper book on the table at the left, from 80 to 330 across and 300 to 480 down. It is not pressable until `book`.
- The bench camera is at 370 across, 460 down; photographs are pinned along the table's back edge from 380 to 840 across and 95 to 160 down.
- The tray holds the small still [put the ghost back], and [let the hand do this]; the story button is at the right end.

## The six cases, in `lab/pattern-model.js`

The ghost's poses are six: **stay** (the ghost as it first is when put back: the hand stays exactly as it is), **let go** (fingers eased open), **grip** (fingers closed on the thing), **grip harder** (fingers closed tight), **turn** (the wrist turned a quarter) and **ask** (palm pressed: the hand does nothing and Pip asks the person). The fingertip grip slides along four notches, in this order from open to closed: let go, stay, grip, grip harder. The wrist grip has two: straight and turned. The palm grip is on or off. The pose is read as: ask if the palm is on; otherwise turn if the wrist is turned; otherwise the fingertip notch.

| Case | Who and what is going on | The movement | The shape Florence names | Pip suggests | The person's wish | The right pose | What the wrong ones do |
|---|---|---|---|---|---|---|---|
| 1 | Kofi; the hand is empty, beside a ball | A squeeze | One squeeze | grip | Pick it up | grip | grip harder dents the ball; the others leave it on the table |
| 2 | Kofi; the hand is holding a carton of juice with a straw | A squeeze | One squeeze, the same shape as before | grip harder | When he is already holding something, a squeeze means let go gently | let go | grip harder squirts juice up the straw on to the table; grip and stay keep hold, and Kofi tugs |
| 3 | Kofi; the hand is on a door handle on a small stand | A turn | One turn | turn | Open it | turn | the others leave the handle where it is |
| 4 | Kofi; the hand is holding a full cup of water | A turn | One turn, the same shape as before | turn | Ask him first whenever there is a drink in the hand | ask | turn pours the water into a tray under the cup; the others do nothing and Kofi sighs |
| 5 | Kofi; the hand is holding a drumstick | Two quick opens | Two opens close together | let go | Two quick opens is his sign for "stop where you are" | stay | let go drops the stick, which rolls off the table; grip harder and grip do no harm but are not what he asked |
| 6 | Bea; the hand, on her chair, is holding her small watering can | A squeeze | One squeeze | grip harder | When she squeezes she wants it tighter, because the can is heavy | grip harder | let go sets the can down with a slop of water into its tray; stay lets it sag |

After `ask` is the pose, the real hand does nothing, Pip's ring shows a question mark of lights, and the person answers by a nod and their own small movement; the action they wanted then runs. Each case's result is one of: as the person wished; not as the person wished; nothing happened.

**Results that must come out** (`model-check.mjs`): accepting Pip's suggestion in every case gives three cases as wished (1, 3 and 6) and three not (2, 4 and 5); the pose that is right in case 2 is wrong in case 6; every case has exactly one pose that gives "as the person wished", except that `ask` also gives it in every case, one step slower.

Because `ask` always works, a child could ask every time. That is allowed and is not wrong. After the third case in which the child chose `ask`, Kofi says once, kindly, that he does not want to be asked about everything (W-P12), and nothing else happens.

## Step by step

1. **The pages `told-1` to `told-3`.** `told-1`: Kofi, Pip and what Pip does (W-P2), with Pip spinning its ring. `told-2`: the three things that are kept apart, with the teal ring on each in turn: the signal that Florence draws, what Pip suggests, and what Kofi wants (W-P3). `told-3` is the page to try: take hold of the ghost's fingers and move them (W-P4), with "Show me". The last page's button is [start] (W-P5).
2. **`case-n`.** The thing of the case is set down. Florence's sentence says what is going on (W-P6, one for each case). The band's ring has the turning outline. The child clicks it; the person makes the movement; the ribbon draws; pulses run to Pip; Florence names the shape (W-P7, one for each case, always exact); Pip chimes and the ghost appears and acts out Pip's suggestion in a slow loop with its see-through consequence.
3. **`look` (at any time in a case).** A click on the ribbon opens the close look: the movement's shape large, with the shape of the last case beside it where the two are the same (W-P8). A click on the person's shoulder ring: they say what they want, in a bubble that stays until the case ends (W-P9, one for each case), and they mime it once with their own other hand. Doing both before the real action runs makes `pattern.look`.
4. **`pose`.** The child takes hold of one of the ghost's grips and moves it. The ghost's loop stops while it is held, and plays the new pose's consequence when it is let go. [put the ghost back] returns it to Pip's suggestion. Nothing has the turning outline once the ghost is on show, because the pose is a decision.
5. **`real`.** [let the hand do this] runs the pose that the ghost now shows. The ghost sinks into the real hand, the camera pushes in, the room is quiet for one second, and the real hand acts. The person reacts. The bench camera prints a photograph.
6. **`after`.** One result line with its mark (W-P10, three cases). If the result was not as the person wished, the tray shows [try this one again] (the thing is put right, the case starts from the ghost) and the story button [next] without the outline. If it was as wished, Pip spins its ring and the story button has the outline.
7. **`book`, after each case.** A row is written into Pip's rule book by itself: a small drawing of what was going on, the movement's shape, and the pose that was used, with Pip's own mark if it was Pip's suggestion and the child's emblem if the child changed it. The book can be clicked to be read large once it has a row.
8. **`bea`, held, before case 6.** Kofi goes to fetch his drumsticks, and Bea rolls up to the table with her watering can. Florence says that Pip has now learned Kofi's rule for a squeeze while holding something (W-P11). "Next". Case 6 then runs with Bea. Pip, having been taught in case 2, does not apply Kofi's rule to Bea: its suggestion for Bea is its own first one, grip harder, because rules are kept for each person. If the child did not teach Pip in case 2, the sentence W-P11 has a second form.
9. **`done`.** After case 6, the rule book lies open with its six rows, and Florence's sentence is chosen from the record (W-P13, three cases). [go on].

## Which press is the next one

While pages show, "Next". At the start of a case, the band's ring. From the ghost's appearing until `real`, nothing. At `after`, the story button only when the result was as wished.

## Raising the level in this level

- **Visual.** The dim room, the rain's moving light and the plum glow from the table make this the most different picture of the hour. The ghost is the level's star: teal and see-through, with a bright rim, a slow shimmer that travels from wrist to fingertips, and a soft teal light that it throws on the table and on Kofi's sleeve. Alive before any click: rain runs down the skylight and its light moves on the floor, a drop falls now and then into a bucket by the door, Pip's ring breathes, Kofi taps a rhythm on the table edge with his free fingers and the pads on his band flicker in time, Rivet sits under the table out of the wet.
- **Interactive.** The ghost is light and springy. Its fingertips follow the pointer along their track and settle into the nearest notch with a soft chime, overshooting a little and coming back, like a jointed toy. The wrist turns with the pointer round its centre and settles. The palm gives under a click. While a grip is held, the see-through consequence follows it continuously: as the fingers close on the carton, ghost juice rises up the ghost straw; as they open, the ghost carton sinks towards the table; as the wrist turns, ghost water tips towards the cup's rim. The person's face answers the pose the whole time: Kofi's eyebrows go up as the fingers tighten on his juice.
- **Effects.** Signal pulses run from the band to Pip at each movement. Pip's eight lights spin once and then show a tiny picture of its suggestion (closed, open, turned). When the child changes the pose, a fine line of plum light writes itself from the ghost to the rule book. At `real`, the ghost sinks into the hand and its rim light runs down the real fingers as they move. Real consequences: juice arcs up the straw and lands in a neat splash; water pours into its tray; the drumstick rolls, drops off the table edge and is caught by Kofi's other hand on the second bounce. A result as wished ends with the good-hold ring and Pip's learned spin.
- **Experience.** The stakes rise from things to a person's wishes: for the first time a machine can get somebody wrong. The moment to tell a friend about is bending a ghost and seeing the real hand do exactly that. The surprise is case 6. The rain thins through cases 4 and 5 and has stopped, with the first weak sun on the table, by the time Bea's case ends.
- **Sound and music.** Rain on the skylight from the first moment, with one soft roll of far thunder at the start of case 4, and a drip into the bucket; the rain stops during case 6. The signal tone of each movement, and the same tone again when the shape is the same as before, so the child can hear that Pip is hearing the same thing. Pip suggests (three rising notes); Pip learns (the same three and a fourth that resolves them) when the child's pose gave what the person wished. The ghost's breathy glass tone while it moves, and its chime at each notch, a different note for each of the six poses. The servo whirr at `real`. The juice's squirt and splat, the water's pour, the stick's roll and two bounces, the can's slop. Kofi's and Bea's small voices. The "Thinking" music: felt piano and clarinet.

## Discoveries (each once only)

- `pattern.look`: when, in one case, the close look at the signal has been opened and the person has been asked, both before `real`. `at` is the person.
- `pattern.compare`: when, in one case, the ghost has played Pip's suggestion and then a different pose that the child made (the pose has been let go and its consequence has played once). `at` is the ghost.
- `pattern.revise`: at `after` of case 2, 4 or 5, when the child's pose was not Pip's suggestion and the result was as the person wished. `at` is the rule book's new row.

## What each choice changes

A page of Pip's rule book is pinned on the Design Wall with its six rows (W-W5, in the cases of the record), and it is the card of the Mission Debrief that compares what Pip suggested with what the child showed it.

## The record

`pattern: { first, shown, cases: [ { pip, pose, result, looked, asked } × 6 ] }`. Ready-made: cases 1, 3 and 6 accepted; case 2 first accepted (juice), then let go; case 4 ask; case 5 stay.

## The counts expected

`moveOn` 6, `decisions` at least 6, `nexts` 4, `firstAction` within 30 seconds of the last page, `longestWait` at most 6 seconds.

## The sample path for `play.mjs`

The pages with "Show me"; case 1, the movement, [let the hand do this]; case 2, the movement, [let the hand do this] (juice), [try this one again], open the close look, ask Kofi, pull the fingertips to let go, [let the hand do this]; case 3 accepted; case 4, ask Kofi, press the palm, [let the hand do this]; case 5, ask Kofi, move the fingertips to stay, [let the hand do this]; "Next"; case 6, ask Bea, [let the hand do this]; [go on]. A second path, `--careless`, accepts every suggestion and never asks.

## Names for `?at=`

`told-1` to `told-3`, `case-1` to `case-6`, `ghost-2`, `pose-2-held`, `real-2-juice`, `real-2-letgo`, `real-4-pour`, `real-5-drop`, `bea`, `book`, `done`.

## Finished when (each with a picture at both sizes)

1. The real hand, the ghost and the ribbon are three plainly separate things in one picture, each under its own word.
2. Three pictures of the fingertip grip held at three places along its track show three states of the ghost juice.
3. The ghost can be told from the real hand at a glance by a child, with the room at its dimmest.
4. Kofi's face is at its size and its reaction differs between the pose grip harder and the pose let go in case 2.
5. The juice, the pour and the dropped stick each have a picture at their telling moment.
6. The four yellow grips never overlap each other, the band's ring or Kofi's shoulder ring, at both sizes.
7. `mouse.mjs` poses the ghost with the real mouse, by dragging and by click and click.
8. The model's results come out, and the rule book's rows match the record.

## The three things most likely to go wrong

1. A see-through teal ghost over a dim plum picture may be hard to see. Its rim must be bright and the real hand must be dimmed by a fifth while the ghost is on show. This arrangement could not be settled on paper: the builder proves it with one test picture before building the cases.
2. Four yellow rings on one small ghost may crowd. If they cannot be kept 56 pixels across and apart at 1280 by 720, the ghost is drawn 20 per cent larger than the real hand while it is lifted clear, and the builder says so.
3. The level could slide into reading and choosing. No pose is ever offered as a named button or a list; the only way to change the suggestion is to move the ghost.
