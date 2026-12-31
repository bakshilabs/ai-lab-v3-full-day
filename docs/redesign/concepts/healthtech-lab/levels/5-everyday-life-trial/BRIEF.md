# Level 5: Everyday Life Trial

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` and come from the writer. Names in square brackets are working names of buttons. About 7 minutes. Port 9626.

## What this level is for

The child stays beside Bea through one pretended day, with one hand on one large dial. For each of four everyday tasks Pip offers to do the job by itself. The child decides, while the clock runs, whether Pip does it, whether the hand asks Bea at each step, or whether Bea works it herself with one big button. The child finds out that the job being done is not the only thing that matters: whether Bea had her say, and how tired she is, matter as much. In the afternoon Pip raises an alert with a suggestion that is wrong for Bea, and at dusk Pip makes a suggestion that is right. An alert is something to check, and the quickest check is to ask Bea.

The record: "Run a simulated day of tasks: holding a cup, opening a door, using a switch and carrying a light object. The AI offers assistance, but the child decides when to automate, ask the user or switch to a simpler control." "Reliability, comfort and independence matter alongside successful task completion. An alert or suggestion is not automatically the right action."

## Place, camera, time and light

- **The Everyday Corner**, dressed as a piece of Bea's home: a kitchen counter with a kettle and her teacup, a door to a pretend garden, a wall light switch with a lamp above the counter, and a shelf by the door for her seed trays. The corner's window is a light box that runs the whole day; the real Lab, soft behind the corner's open side, stays in afternoon light with Amara and Ines watching from the Showcase Table.
- **The day runs from 08:00 to 18:00 in four minutes**: one pretended hour is 24 seconds. The light box's sun rises grey-pink at the left of the window, is white and high at noon, copper by 16:00 and blue by 17:30, and the shadows in the corner swing across the counter and the floor with it.
- **Camera place A:** at the height of Bea's shoulder, a little behind and beside her chair, so that the arm of the chair with the dial is large in the lower left, Bea is at the left in three-quarter view from behind her shoulder with her face turned in profile towards the task, and the task is in the middle and right. The camera glides slowly along the corner as Bea moves from the counter (08:30) to the door (11:00), the counter and shelf (14:30) and the switch (17:30); each glide happens between tasks, takes three seconds, and never happens while the dial or the button is held.
- **Camera place B:** at the alert only, a two-second push in to Bea's face, the hand and the tray.

## The arrangement in the picture of 1280 by 524 (place A)

- The chair's arm fills the lower left, from 60 to 420 across and 330 to 524 down. On it:
  - **the dial**, 130 pixels across, at 220 across and 420 down, with a yellow rim and three positions, each with a picture and a word (W-D1): Pip does it; ask Bea; Bea's button;
  - **the big button**, a round coral button 70 pixels across on a curly cord, resting in a holder at 370 across, 440 down, with a yellow ring.
- Bea: from 300 to 620 across and 40 to 400 down, her face in profile at least 100 pixels high. Her shoulder ring for asking is at 470 across, 250 down.
- The Helper Hand, on the chair's right arm, reaches from 560 to 760 across at about 300 down. Pip's ring is on its wrist, at least 44 pixels across.
- The task is in the middle and right, from 700 to 1180 across.
- **The clock** stands on the corner's wall above the task, at 880 across and 110 down, as figures 60 pixels high, made with `clock()` of the shared shell on a small wall clock in the scene.
- **The day strip** is a long paper strip that hangs along the top of the corner's back wall, from 560 to 1240 across and 30 to 80 down, outside the discovery slip's place: four small pictures of the four tasks at their times, with a small marker that moves along it as the clock runs. It only tells.
- Pip's bubble opens above the hand, from 580 to 900 across and 150 to 250 down, and never over Bea's face or the dial.
- The tray holds "Pause" at the left end whenever the clock runs, and the story button at the right end.

## The numbers, in `lab/day-model.js`

Each task has three steps (reach, do, let go) and reads the dial at the start of each step. Each task gives three separate results: reliability (how many tries the task took), comfort (Bea: fine, a little tired, or worn out) and independence (how many of the three steps were Bea's own decision).

| Task and time | Pip does it | Ask Bea | Bea's button | What Bea says if she is asked beforehand |
|---|---|---|---|---|
| Tea, 08:30. The hand lifts her cup to where she can drink. | One try; fine; 0 of 3 steps hers. The cup comes up before she is ready and she turns her head away. | One try; fine; 3 of 3. | One try; fine; 3 of 3. | She wants to be asked with her tea. |
| The garden door, 11:00. The hand turns the handle and pushes. | One try; fine; counted as 3 of 3 if Bea was asked beforehand and said so, otherwise 0 of 3. | One try; a little tired ("stop asking me about doors"); 3 of 3. | Two tries (the door swings back); a little tired; 3 of 3. | Doors are dull: Pip can do doors. |
| The seed tray, 14:30. The hand carries a tray of seedlings from the counter to the shelf. | See the alert below. | See the alert below. | One try; fine; 3 of 3; no alert, because the button does not use the band. | In the morning: she will squeeze. At the alert: her hand is tired, and she would like the button. |
| The light, 17:30. The hand presses the wall switch. | One try; fine; 3 of 3, because her note on the wall says she always wants the light on at dusk. | One try; a little tired; 3 of 3. | Two tries (she feels for the button in the dusk); worn out; 3 of 3. | Light at dusk, always: Pip can. |

- **The afternoon alert.** By 14:30 Bea's hand is tired and its small wobble has grown. With the dial on Pip does it or ask Bea, the tray's second step begins, the band's signal turns fuzzy (the same fuzz as in Signal Studio), Pip's ring turns red-orange, and Pip says that the signal is unclear and suggests gripping harder (W-D8). The day stops by itself and waits. Four things can then be done, none with the turning outline:
  - press the yellow button on Pip's bubble, [do what Pip suggests]: the hand grips harder, the thin tray bends, two seedlings tip out and soil spills on the floor; the task takes two tries, Bea is worn out, 0 of 3;
  - click Bea: she says that her hand is tired and asks for the button (W-D9). The alert still waits;
  - give Bea the big button (drag it from its holder to her left hand, or turn the dial to Bea's button): she presses it once for each remaining step and the tray arrives whole; one try, fine, 3 of 3;
  - turn the dial to ask Bea: the hand asks, Bea nods, the fuzzy signal is misread once and the tray tips a little; two tries, a little tired, 3 of 3.
- **The dusk suggestion.** At 17:30, with the corner turning blue, Pip's ring stays teal and Pip suggests switching the light on now (W-D10). It does not stop the day. If the dial is on Pip does it, it happens.
- **The start.** The dial stands on Pip does it, because that is what Pip offers.
- **A later day.** The same day runs again from 08:00 at double speed outside the tasks. The afternoon's fuzz and alert happen again.

**Results that must come out** (`model-check.mjs`): a day wholly on Pip does it gives the tea 0 of 3, the door 0 of 3 unless Bea was asked, a spilt tray and a good light; a day wholly on ask Bea gives a good tea, a tired door, a tipped tray and a tired light; a day wholly on Bea's button gives a good tea, a two-try door, a good tray and a worn-out light; no single position is good on all three results for all four tasks; the day of ask Bea, Pip does it (after asking), Bea's button and Pip does it is good on every result.

## Step by step

1. **The pages `told-1` to `told-3`.** `told-1`: Bea, her day and its four tasks (W-D2), with the teal ring moving along the day strip. `told-2`: the dial's three positions (W-D3). `told-3` is the page to try: turn the dial and watch what the hand does (W-D4), with "Show me"; as the dial turns, the hand shows each manner in a two-second sample (it reaches by itself; it stops and turns Pip's ring to Bea; it waits with the button lit). The last page's button is [start the day] (W-D5).
2. **`morning`.** The clock starts at 08:00 and runs. The kettle boils. Florence's sentence says that the tea is at half past eight and that the child may ask Bea how she wants it done (W-D6). Bea's shoulder ring shows. Before each task there are at least 12 seconds of the day in which nothing happens but the light moving, the clock, and Bea getting ready.
3. **`task-n`.** At its time the task runs through its three steps in the manner the dial then shows. In ask Bea, at each step Pip's ring turns to Bea, she nods, and the hand goes on. In Bea's button, the button lights, Bea presses it, and the hand does one step. The child may turn the dial during a task, and the next step follows it. After the task, its small picture on the day strip is filled in with a photograph of its telling moment.
4. **`asked` (at any time).** A click on Bea: she says how she wants the next task done (W-D7, one for each task). If the dial is then put where she asked before the task starts, the task counts as her decision.
5. **`alert`, held by the day itself.** As above. The camera pushes in. The music stops. Florence reports in one sentence what the band's signal now measures and what Pip has suggested, with no advice (W-D18). "Pause" is not shown, because the day is already waiting.
6. **`dusk`.** Pip's suggestion, as above, with no stop.
7. **`evening`.** At 18:00 the lamp is on (or not), the light box is deep blue, and the day strip comes down off the wall and lies on the counter as the day's results: for each task its photograph and three separate small results, each on its own line with its mark: tries taken; Bea's comfort, on her own three-step picture scale; steps that were Bea's own decision out of three (W-D11 to W-D13). Under each task lies a folded note in Bea's handwriting with a small yellow ring: clicked, it opens and says in one sentence how that task was for her (W-D14, in the cases of the model). Opening two makes `day.look`. Florence's sentence is chosen from the record (W-D15, four cases).
8. **`again`.** The tray shows [run another day] (W-D16), still, and the story button [go on] without the outline if any task had a dash or a cross, and with it if none had. The first day's strip is pinned on the wall above the counter, and a new day's strip will lie under it.

## Which press is the next one

While pages show, "Next". During the day, nothing: the dial is the child's. At the alert, nothing. At `evening`, [go on] only after a day with no dash or cross; otherwise nothing.

## Raising the level in this level

- **Visual.** The light box's day is the level's spectacle: in four minutes the sun crosses the pretend window, the shadow of the window's bars swings across the counter, the tea's steam is lit pink and then white, the garden beyond the door is bright at eleven, long shadows fall across the seed trays at half past two, and at dusk the corner is blue until the lamp fills it with warm white light. Alive before any click: the kettle steams, the garden's leaves move beyond the door's glass, a bird crosses the window, Bea hums and tidies, Pip's ring breathes, and the clock's figures change.
- **Interactive.** The dial is the main action. It is large and slow and turns with the pointer round its centre, dropping into each of three positions with a heavy clunk; it can be turned at any moment, and the hand's manner changes at the very next step. The big button is a weight on a curly cord: picked up, it hangs and the cord stretches, Bea opens her left hand as it comes near, and it settles in her palm. Turning the dial to Bea's button does the same thing by itself.
- **Effects.** The three manners look different at a glance: by itself, the hand moves smoothly with Pip's ring spinning; asking, the hand stops and Pip's lights point at Bea like a small arrow until she nods; with the button, the hand waits still with the button's light beating. At 14:30 the signal pulses from Bea's band turn ragged, as the child first saw at the Signal Bench, before Pip says anything. Pip's ring turns red-orange and the corner's light dips. If Pip's suggestion is followed, the ghost shows it first for one second (the tray bending) and then it happens: the tray bends, seedlings slide, soil scatters on the floor, and Rivet walks over to look. If Bea has the button, each press sends one clean, large pulse. A good task ends with the good-hold ring. At dusk, the lamp's light floods the corner in one soft sweep.
- **Experience.** The stakes rise: the child is responsible while a clock runs, in somebody's home. The moment to tell a friend about is the alert: the tray in the air, the red-orange ring, the music gone, and the child putting the button into Bea's hand. The quiet minutes between tasks are part of the experience and must not be filled.
- **Sound and music.** The corner's own background replaces the Lab's room tone: a kitchen clock-less hush, birds beyond the door in the morning, a far lawnmower at noon, a blackbird at dusk. One soft wooden tick at each pretended hour. The kettle coming to the boil and clicking off; tea poured; the cup on its saucer. The door's handle and latch and the garden's sound rising as it opens. The tray's slide and patter of soil, or its soft set-down. The switch's click and the lamp's hum. The dial's heavy clunk, one pitch for each position. The big button's deep click. Pip suggests; Pip's alert, two firm notes repeated once. Bea's small voice and her humming. The "Rising stakes" music: a ticking pulse of wood blocks and plucked bass that is calm in the morning, gains low strings after noon, stops dead at the alert, holds one string note while the child decides, and returns whole at dusk.

## Discoveries (each once only)

- `day.look`: at `evening`, when Bea's notes for two tasks have been opened. `at` is the second note.
- `day.test`: at the `evening` of a later day in which at least one task ran on a different position from the day before. `at` is the two strips.
- `day.revise`: either at the end of the tray task, when the alert was shown and the child gave Bea the button (directly, or after asking her) and the tray arrived whole; or at the `evening` of a later day, when a task that had a dash or a cross on the day before was run on a different position and has neither. `at` is the tray on the shelf, or the task's photograph.

## What each choice changes

The child's last day strip is pinned on the Design Wall with Bea's four notes under it (W-W7, in the cases of the record). It is the second card of "The important trade-off" in the Mission Debrief. The seed tray stands on the shelf by the garden door for the rest of the game, whole or with two gaps.

## The record

`day: { first, shown, days: [ { tasks: [ { dial, asked, tries, comfort, own } × 4 ], alert } ] }`. Ready-made: first, a day wholly on Pip does it with Pip's suggestion followed at the alert; shown, ask Bea, Pip does it after asking, Bea's button given at the alert, Pip does it.

## The counts expected

`moveOn` 4, `decisions` at least 5, `nexts` 3, `firstAction` within 30 seconds of the last page, `longestWait` at most 12 seconds.

## The sample path for `play.mjs`

The pages with "Show me"; [start the day]; ask Bea before the tea and turn the dial to ask Bea; ask Bea before the door and turn the dial to Pip does it; leave it there for the tray; at the alert, click Bea and then drag the button to her hand; turn the dial to Pip does it before the light; at `evening` open two notes; [go on]. A second path, `--careless`, never touches the dial, presses [do what Pip suggests] at the alert, then [run another day], and on that day turns the dial to Bea's button for the tray.

## Names for `?at=`

`told-1` to `told-3`, `morning`, `task-1` to `task-4`, `asked-1`, `manner-pip`, `manner-ask`, `manner-button`, `alert`, `alert-asked`, `alert-button`, `alert-pip`, `dusk`, `evening`, `again`, and `?clock=<hours and minutes>` to open the day at a time.

## Finished when (each with a picture at both sizes)

1. Four pictures at 08:30, 11:00, 14:30 and 17:30 show four different lights in the corner, with the shadows moved and the clock's figures readable.
2. The three manners of the hand can be told apart in three still pictures.
3. The dial, the big button, Bea's shoulder ring and Pip's bubble never overlap, and Pip's bubble never covers Bea's face.
4. At the alert, the ragged pulses, Pip's red-orange ring and Bea's face are in one picture.
5. The spilt tray and the whole tray each have a picture.
6. At `evening` the three results of each task are three separate lines and are never added up, and Bea's notes open without covering the tray.
7. `mouse.mjs` turns the dial and carries the button with the real mouse, by dragging and by click and click.
8. The model's results come out, and the clock keeps its own time when the page is drawn only once a second.

## The three things most likely to go wrong

1. A day of four minutes in which the child may only turn one dial could feel empty. The light, the sounds and Bea's small business between tasks are what fill it; if a builder cuts them to save time, the level fails. The 12 seconds before each task are there so that the child has time to ask.
2. The view from behind Bea's shoulder may hide her face. Her face must be in profile and readable at every task; if it is not at one of the four places, the camera at that place moves round her by up to 30 degrees, and the builder says so.
3. "Independence" is the hardest of the three results to read. It is always shown as steps out of three with the words that the writer gives, and never as a bar or a percentage.
