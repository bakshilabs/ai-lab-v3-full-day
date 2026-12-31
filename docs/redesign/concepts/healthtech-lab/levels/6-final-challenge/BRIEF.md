# Level 6: the final challenge

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` and come from the writer. Names in square brackets are working names of buttons. About 5 and a half minutes. Port 9627.

The record gives this level no name. The writer proposes one (W-F1); the working name in this plan is "the final challenge".

## What this level is for

Ines and Bea each try their own hand on three everyday tasks of their own. Both hands start as the same first try. When a task does not go right, the person says what was wrong, in her own words, and the child works out which part of the whole system that is, carries the hand to that bench, changes one thing with that bench's own action, and tries again. One of Bea's tasks goes well the first time, and what she says then is "don't change a thing". At the end both people do all their tasks together, the Design Wall shows each thing a person said joined to the change that was made and to the result, and they leave with their hands.

The record: "Deliver an assistive device that completes a small set of everyday tasks for two different fictional users. Explain through visible results how the team adjusted it after listening to each person. The game must not score users or imply that one body or way of moving is the standard."

## Place, camera, time and light

- **The whole Lab in the late afternoon.** Long pale copper light comes through all three arched windows and lies across the floor and up the Design Wall. Everybody is here: Ines and Bea at the Showcase Table, Amara beside them, Kofi and Sam watching from the Fitting Corner's sofa.
- **Camera place W, wide:** the Lab map's own view, a little lower and closer, with the whole room in the picture: the Signal Bench and the Build Bench at the left, the Showcase Table in the middle, the Pattern Table behind it, the Fitting Corner at the right, and the Design Wall along the back. The hand is carried in this view.
- **Camera place T, the table:** at the Showcase Table at the height of a face, with the person who is trying in the middle and the other beside her.
- **Camera places S, B, P and F:** each bench's own close place from its mini-game, for the one change made there.
- **Camera place E, the end:** wide and low from beside the front door, looking down the room, with both people in the copper light and the whole wall behind them.
- Each glide takes two seconds. The camera never moves while the hand is carried.

## The arrangement in the picture of 1280 by 524

**Place T.** The person trying is from 440 to 840 across and 40 to 524 down, with her face at least 110 pixels across. Her three tasks stand on the table in front of her, from 300 to 980 across and 330 to 480 down, each a small scene of its own. The other person is at the right, from 900 to 1180 across. The Design Wall is soft behind, and a note pinned during this level is seen flying to it. The two people's rings for "you try" are at their shoulders. The tray holds the story button.

**Place W.** Four benches each have a landing plate, a yellow disc 80 pixels across that lies flat until the hand is picked up: the Signal Bench at 200 across and 300 down, the Build Bench at 420 across and 330 down, the Pattern Table at 700 across and 230 down, and the Fitting Corner at 1010 across and 320 down. Each has its name beside it always, as white words with a dark edge. The hand on its stand on the Showcase Table is at 640 across and 360 down, with a yellow ring. The person who spoke stands beside the table with her bubble still open, above 60 pixels and clear of every plate. The Design Wall runs from 300 to 1000 across and 110 to 190 down, and its new notes can be read as coloured squares with a thread. The tray holds the small still [put it back on the table].

## The numbers, in `lab/delivery-model.js`

Each hand has five things that can be changed, one or two at each bench, each by that bench's own action from its mini-game:

| Bench | What is changed there | Its positions | How |
|---|---|---|---|
| Signal Bench | The place of the middle sensor pad | 3, 4 or 5 | Slide the pad between three lit places |
| Build Bench | The second grip | pinch or flat | Pull one out and snap the other in |
| Build Bench | The control mode | hold or lock | Flip the switch on the wrist ring |
| Pattern Table | What a squeeze means while the hand is holding something | grip harder, let go or stay | Pose the ghost's fingertips |
| Fitting Corner | The sensitivity | low, middle or high | Slide the bead |

Both hands start the same, as the first try: pad at 5, pinch, hold, grip harder, middle.

| Person | Task | It goes right when | Otherwise | What she says |
|---|---|---|---|---|
| Ines | Lift her mug | Her pad is at 4 | The hand does not move | It did not feel her squeeze; her arm is not Bea's arm |
| Ines | Press the big button of her kiln | Her second grip is flat | The fingertip slides off | It cannot push flat |
| Ines | Hand a knitted rabbit to her niece, who has come to meet her | Her squeeze-while-holding is let go | With grip harder the rabbit is squashed; with stay the niece tugs and it does not come | When she is holding something, a squeeze means let go gently |
| Bea | Drink her tea | Her mode is lock, and her pad is at 5 | With hold she tires and puts the cup down half-way; with the pad moved the hand does not move | She has to keep squeezing, and her hand is tired |
| Bea | Open the garden door (the door on its stand is wheeled to the table) | Always | | Lovely: don't change a thing |
| Bea | Switch on her lamp | Her sensitivity is low | The hand jumps twice and the lamp goes on, off and on | It jumps when her hand wobbles |

Each person has her own hand, so a change made for Ines changes nothing for Bea. A change that was not needed stays unless the child changes it back, and may spoil a task that went right: if Bea's squeeze-while-holding is changed to let go, her teacup is set down as soon as she squeezes to steady it. After a task has failed twice more following changes, Amara points at the right bench with her pencil; she says nothing.

**Results that must come out** (`model-check.mjs`): at the start Ines has no task right and Bea has one; Ines's right hand is pad 4, flat, either mode, let go, any sensitivity; Bea's right hand is pad 5, either grip, lock, grip harder or stay, low; the two right hands differ in at least three of the five things; Ines's right hand fails two of Bea's tasks.

## Step by step

1. **The pages `told-1` and `told-2`.** `told-1`: both people are here to take their hands home, and each will try hers on her own three tasks (W-F2). `told-2` is the page to try: when something is not right, pick the hand up and carry it to the bench where that can be changed (W-F3), with "Show me", which carries the hand to the Build Bench and back. The last page's button is [start] (W-F4).
2. **`who`.** Place T. Ines and Bea each carry the "you try" ring. Neither has the outline. The child clicks one.
3. **`try`.** The person does her three tasks one after another, about four seconds each. A task that goes right ends with the good-hold ring. At the first task that does not go right, the tries stop there.
4. **`said`, held.** The person says what was wrong (W-F5 to W-F10, one for each task, in her manner). Her words are written on a note in her colour, and the note flies to the Design Wall and is pinned. "Next". For Bea's door, she says her sentence (W-F9), the note is pinned with a small teal dot on it, and her tries go on by themselves.
5. **`carry`.** Place W. The person has put the hand on its stand. The four landing plates lift and show. The child picks the hand up and carries it; a thread of light pays out behind it from the person's note on the wall. As it comes within 150 pixels of a bench, that bench's lamp comes on, its plate thickens and the people near it look up. The child puts the hand down on a plate. [put it back on the table] returns to `try` with nothing changed.
6. **`change`.** The camera glides to that bench's close place. The one or two things that can be changed there carry their yellow rings, and the present position is plain. The child changes one with the bench's own action. The thread of light, which has followed the hand, ties itself to a second note that writes itself with a small picture of the change. A small yellow button [try it again] shows with no outline. A child who has carried the hand to a bench and wants to change nothing presses [try it again] at once.
7. **`retry`.** Place T. The person tries the same task again. If it goes right, the thread runs on from the change's note to a photograph of the result, which is pinned third in the row, and all three light. If it does not, she says the same thing again more briefly (W-F11) and `carry` follows; the thread to the change that did not help stays on the wall, pale and without a photograph.
8. **`other`.** When a person's three tasks have each been tried, the other person's ring shows again. A person may be tried again at any time by clicking her.
9. **`ready`.** Once both people have tried, the tray shows [hand them over] (W-F12), still, and it gains the turning outline when both have three tasks right. A child may hand over with tasks not right; nothing is lost but the picture of them.
10. **`together`.** Place E. The music lifts. Ines and Bea each do their three tasks at the same time, on either side of the table, in the copper light, about twelve seconds in all; tasks that were left not right are done with Amara steadying the thing. On the Design Wall behind them the threads light one after another, from words to change to result, each with one note of the thread's sound. Ines's niece takes the rabbit. Bea's lamp comes on.
11. **`shake`.** The two Helper Hands, in their two colours, shake. Then each hand goes into its case on the shelf by the door with its owner's name; at that moment `mission('health').complete(DISCOVERIES)` is called and the core result is recorded. Florence's sentence is chosen from the record (W-F13, three cases). Two short lines stand under the picture, one for each person, each a count of her tasks done out of three (W-F14); nothing compares the two. [go on].

## Which press is the next one

While pages show, "Next". At `who`, nothing. At `said`, "Next". At `carry` and `change`, nothing: which bench and which change are the child's decisions. At `ready`, [hand them over] only when both have three right. At `shake`, [go on].

## Raising the level in this level

- **Visual.** The only level that shows the whole room and everybody in it, in the lowest and richest light of the day: copper beams with dust across the full width, long shadows of the window bars up the Design Wall, every glass jar and brass handle catching the light, the floor reflecting the windows. The two hands in their owners' colours are the brightest things in the picture. Alive before any click: all five people are doing something and looking at each other, the niece swings her legs on a stool, the printer is finishing a small open hand, Rivet is walking the length of the room towards the door.
- **Interactive.** The main action is carrying the hand across the room. It has weight: it hangs below the pointer and swings a little as the pointer changes direction, and its shadow crosses the floor under it. Each bench answers its coming. Then, at the bench, the child uses a hand-on action already learned (slide, snap, flip, pose, bead), so the final challenge is played with the whole hour's hands and not with a new control. Nothing here is chosen from a list.
- **Effects.** Threads of light are this level's own effect and its evidence: a fine bright line that pays out behind the carried hand from a person's note, ties itself to the change, and runs on to the result. By the end the wall carries up to five complete threads in two colours, and the child can read from the wall alone what each person said and what was done about it, which is what the record asks. A task that goes wrong is shown as it was in its own mini-game (the still hand of a missed signal, the sliding fingertip, the squashed rabbit, the jumping lamp). At `together`, both people's signal pulses are seen at once, and at `shake` a ring of light spreads from the two hands across the floor to the walls.
- **Experience.** This is the high point: the stakes are two people who are leaving today, the room is full, the light is at its finest and the music at its fullest. The moment to tell a friend about is `together` and the handshake. Bea's "don't change a thing" is the level's quiet joke and its second lesson. The room is silent for one second before `together` begins.
- **Sound and music.** Every bench's sounds return as the child uses it: the sensor slide and snap, the part snap, the switch, the ghost's tone and chime, the bead. The carry has its own: a soft servo hum from the hand as it swings, and each bench's lamp coming on with a low warm note, a different note for each bench, so that carrying the hand along the room plays a slow rising scale. The pin for each note. The thread of light's harp-like run, one note for each note it passes; at `together` the threads' runs fall in time with the music. The two hands shaking: two servo whirrs in harmony and one warm chord. The small voices of all five people, and the niece's laugh. The "final challenge" music: the hour's tune at its fullest, with strings, horn and marimba, and a glockenspiel that doubles each thread; it lifts at `together` and falls to the felt piano as the hands go into their cases.

## Discoveries

None. The ledger's fifteen events belong to the five mini-games.

## What each choice changes

The two cases on the shelf by the door, each in its owner's colour with the child's emblem on its lid. The Design Wall's threads stay lit on the Lab map and are the first card of "What you did" in the Mission Debrief and the evidence for the first question.

## The record

`delivery: { first, shown, ines: { hand, tasks, threads }, bea: { hand, tasks, threads }, order }`, where `hand` holds the five positions, `tasks` holds right or not for each of three, and `threads` is a list of `{ said, bench, change, helped }`. Ready-made: both with three right; Ines with three threads that helped and one that did not (the hand was first carried to the Build Bench for the mug); Bea with two threads that helped and the door's note with its dot.

## The counts expected

`moveOn` 5, `decisions` at least 8, `nexts` 7, `firstAction` within 30 seconds of the last page, `longestWait` at most 12 seconds (`together`).

## The sample path for `play.mjs`

The pages with "Show me"; Ines; the mug fails; "Next"; carry to the Build Bench, [try it again] with nothing changed (fails); carry to the Signal Bench, slide the pad to 4, [try it again] (right); the button fails; carry to the Build Bench, snap in flat; right; the rabbit is squashed; carry to the Pattern Table, pose let go; right; Bea; the tea fails; Build Bench, flip to lock; right; the door, "Next"; the lamp jumps; Fitting Corner, bead to low; right; [hand them over]; `together`; `shake`; [go on]. A second path, `--careless`, lets each person try once and hands over at once.

## Names for `?at=`

`told-1`, `told-2`, `who`, `try-ines`, `said-ines-1` to `said-ines-3`, `said-bea-1` to `said-bea-3`, `carry`, `carry-near-signal`, `change-signal`, `change-build`, `change-pattern`, `change-fitting`, `retry-right`, `retry-wrong`, `ready`, `together`, `shake`.

## Finished when (each with a picture at both sizes)

1. Place W shows all four benches, their plates and names, the hand on its stand and the Design Wall, with no plate within 110 pixels of another, of the map button or of the band.
2. The hand, carried half-way to a bench, hangs below the pointer with its shadow on the floor and its thread behind it, and the camera has not moved.
3. A complete thread on the wall can be followed by eye from words to change to result.
4. Each of the six tasks has a picture going right, and each of the five that can go wrong has a picture going wrong.
5. `together` is taken at three moments and is plainly the grandest picture of the game: both people, both hands, the wall with its threads lit, the copper light.
6. The two lines of `shake` each count one person's own tasks and nothing compares the two people.
7. `mouse.mjs` carries the hand to each of the four benches with the real mouse and makes each of the five changes.
8. The model's results come out, and `mission('health').isComplete()` is true after `shake` and not before.

## The three things most likely to go wrong

1. The wide view must hold nine people-sized things and four benches and still be readable. This arrangement could not be settled on paper: the builder proves place W with one test picture, with the plates ringed, before building anything else of this level.
2. A child may not connect a person's words with a bench. The words are written to name the part plainly (the squeeze not felt; cannot push flat; what a squeeze means; keep squeezing; jumps), each bench's plate carries its mini-game's own small picture, and Amara's pencil is the last help.
3. The threads could become decoration. A thread exists only when the child carried the hand after a person spoke, and it is complete only when the retry went right.
