# Level 5: Crew Combo

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` (W-R1 and so on) and come from the writer. Names in square brackets are working names of buttons. About 6 minutes. Port 9406.

## What this level is for

It is the evening before Expansion Day, and the crew rehearse it. The child lays six jobs on three lanes, one for the astronauts, one for the robots and one for Florence, and runs the rehearsal through one orbit. A plan that gives everything to the robots stops at three jobs. A plan that gives everything to the astronauts runs out of orbit long before the work is done. The child changes the plan and runs it again until all six jobs are done before the Sun rises again, and finds that this only happens when each teammate has the jobs that suit it.

Part 2: "Coordinate astronaut, robot and Florence", "Systems combine strengths". Part 2 gives this mini-game a second name, "Station Expansion Day"; in this plan, as the revision brief allows, that name belongs to the final challenge, which is level 6.

## Place, camera, time and light

- **The Hub at supper**, in warm lamp light, with food pouches and an orange floating, and the Earth's night side in the hatch window.
- **The planning view.** The camera floats in front of the Crew Board, which now carries a planning sheet over its lower part: three lanes across. Tomas is in the left foreground, at least 280 pixels tall in the picture, with Zara behind him and Noor above, the other way up; all three look at the board and at the child's cards. Bobbin hovers at the board's corner.
- **The rehearsal view.** The camera cuts to the whole station seen from the side with its near walls removed, like a dolls' house, with the Earth below. During the run the Sun crosses from the left edge of the sky to the right edge and sets, the station passes through blue night over city lights, and the run ends as the Sun rises again. The crew and the robots are small figures at their jobs. This is one of the three places in the game where people may be smaller than 150 pixels; each is at least 40 pixels tall and is drawn with a bold outline of colour so that it can be found.
- The camera cuts between the two views and never moves while the child holds a card.

## The arrangement in the picture of 1280 by 524

**The planning view.**
- The three people take the left from 10 to 280 across, and none of them is in the top left corner.
- The planning sheet is from 290 to 930 across and 96 to 396 down. Each lane is 92 pixels high (`../../station/ANSWERS.md`, fault 3). At the left end of each lane is its head, a round picture 76 pixels across with a yellow ring: an astronaut's helmet, a claw, and Florence's mark. The rest of the lane, 540 pixels long, takes job cards.
- The six job cards stand in a row under the sheet from 290 to 930 across and 404 to 516 down. Each is a yellow card 100 pixels wide and 112 high, with a picture 40 pixels high above its name in dark words of 14 pixels in up to three lines. A card in the row always shows its name; a card laid in a lane shows its picture, and its name when the pointer is on it.
- The evidence column on the right, from 950 across and 100 to 504 down, shows a column of the Crew Board when a lane's head is clicked, and the rehearsal strips after a run, one above the other, each 190 pixels high.
- The tray in Florence's band holds [clear the plan], [run the rehearsal] and the story button at the right end.

**The rehearsal view.**
- The station takes the picture from 20 to 930 across. The orbit clock is drawn in the sky at the top middle, from 560 to 760 across and 100 to 140 down, as figures with its word. The evidence column shows the three lanes as bars that grow while the run plays.
- The tray holds "Pause".

## The numbers, in `station/crew-model.js`

One orbit is 90 minutes on the orbit clock. The Sun rises at 00:00, sets at 60:00 and rises again at 90:00, which is the end of the orbit and of the run. A run plays in 18 seconds the first time and in 9 seconds after that.

**The lanes.** The astronauts work as a pair and do one job at a time. Tomas minds one robot at a time, so the robots do one job at a time. Florence does all of her jobs at once.

| Job | By the astronauts | By the robots | By Florence |
|---|---|---|---|
| A. Unload twelve crates from Swift | 70 minutes | 20 minutes | she has no hands |
| B. Sort twenty jars | 50 minutes | 10 minutes | she has no hands |
| C. Work out the Garden's path to its port | 60 minutes | they stop: it is not a move they have been given | 5 minutes |
| D. Watch all forty gauges for the whole orbit | 90 minutes | 90 minutes: Bobbin goes round them one at a time | the whole orbit, beside her other work |
| E. Free the stuck latch on the port's cover | 25 minutes | they stop: there is no diagram | she has no hands |
| F. Look into a jar that the Sorter marked "3 of 4" | 30 minutes | the Sorter puts it in a drawer in 1 minute, and it is not looked into | she has no hands |

- A job that a lane cannot do stops at once with its stop sign and stays unfinished; the jobs after it in the lane carry on.
- A job given to Florence that needs hands is not accepted: the card springs back to the row and Florence says that she has no hands.
- A job is finished if it ends by 90:00, before the Sun rises again. Job F by the robots ends but is not counted as finished, and its bar is hatched.
- The only plan that finishes six of six is: the robots take A and B, Florence takes C and D, and the astronauts take E and F, in any order within a lane.

**Results that must come out** (`model-check.mjs`): the plan above finishes six of six, with the robots free from 30:00 and the astronauts free from 55:00; no other plan finishes six, whatever the order of the cards in a lane; a plan with every job on the robots' lane finishes at most two (A and B); a plan with every job on the astronauts' lane finishes at most two before 90:00.

## Step by step

1. **The pages `told-1` to `told-4`.** `told-1`: tomorrow is Expansion Day, and tonight the crew rehearse it (W-R1), with Tomas's bubble. `told-2`: the three lanes, that the astronauts work as a pair, that Tomas minds one robot at a time, and that Florence can do her jobs at once (W-R2). `told-3` is the page to try: drag a job card to a lane, or click the card and then the lane (W-R3), with "Show me". `told-4`: a click on a job card turns it over to show what the job needs, and a click on the picture at the head of a lane shows what that teammate did this week (W-R4). The last page's button is [make the plan] (W-R5).
2. **`plan`.** The six cards are in the row and the lanes are empty. The child lays the cards. A card on a lane keeps its size and shows no minutes yet, because the minutes are what the rehearsal finds out. A card can be dragged back or moved to another lane at any time. A click on a card turns it over: its back has a small picture and one line saying what the job needs (W-R6 to W-R11). A click on a lane's head opens that column of the Crew Board in the evidence column, with the child's own cards from the week; the third different head opened makes `crew.strengths`. Florence's sentence asks the child to give every job to a lane (W-R12). Nothing has the outline until all six cards are on lanes; then [run the rehearsal] has it (W-R13).
3. **`run`.** The camera cuts to the rehearsal view. The orbit clock runs from 00:00 to 90:00, through day and night. Each teammate does its jobs in order: Reach lifts crates out of Swift, the Sorter chatters in the Lab window, the astronaut pair work at the port's cover or at the bench, and Florence's work shows as thin teal lines running from the gauges and from the Garden's path. A job that stops shows its stop sign and a short bubble (W-R14 for a robot with no diagram, W-R15 for a robot with no such move). A teammate with nothing to do is plainly idle: the astronauts play catch with the orange, Reach folds its claw, Bobbin drifts in a slow circle. Jobs waiting behind a long job show as cards stacked at their place. At 90:00 the Sun rises again and the run stops.
4. **`result`.** The camera cuts back. In the evidence column the run's strip shows the three lanes as bars to scale, each with its minutes as figures, a shaded part from 60:00 to 90:00 for night, a line at 90:00 for the end of the orbit, a stop sign on each stopped job and hatching on each unfinished one. Three result lines show under it, each a short name of a check with its count and its mark (W-R16 to W-R18): jobs finished in one orbit, jobs that stopped, and minutes that a teammate had nothing to do. Florence's sentence is chosen from the result (W-R19, five cases), and it states what happened without saying which card to move. The tray shows [change the plan] (W-R20) and the story button [go on]. [change the plan] has the outline unless six of six were finished; then [go on] has it.
5. **`change`.** The planning view returns with the cards where the child left them and the last strip pinned small in the evidence column. The child moves cards and runs again. When two runs with different plans have been made, their two strips stand one above the other, and Florence states one difference between them (W-R21); this makes `crew.compare`.
6. **`six`.** The first time a run finishes six of six, the three people cheer slowly so as not to spin, `crew.combined` is made, and Tomas pins the plan to the Crew Board (W-R22, his bubble).
7. **`end`.** On [go on], whatever plan is on show is pinned to the Crew Board. Noor, in a bubble, says that it is late and that the Sun will rise again in half an hour (W-R23).

## Which press is the next one

Named in each step. While the child is laying cards nothing has the outline. Where to put a card is the decision.

## Discoveries (each once only)

- `crew.strengths`: step 2. `at` is the third head.
- `crew.compare`: step 5. `at` is the two strips.
- `crew.combined`: step 6. `at` is the planning sheet.

## What each choice changes

The plan on show when the child goes on is pinned to the Crew Board for the rest of the game, with its count of jobs finished. Its ready-made robots-only strip is evidence for prompt 3 of the closing. Station Expansion Day does not depend on it.

## How the child tries again

[change the plan] as often as the child likes; every earlier strip can be reached by clicking the small pinned one, which opens a row of all of them. [clear the plan] puts all six cards back in the row.

## The record

`crew: { first, shown, runs }`, where `first` and `shown` are `{ plan: { A, B, C, D, E, F }, finished, stopped, idle }`. Ready-made: a first plan with every job to the robots except C and D to Florence, which finishes four, and a shown plan of six of six.

## Sounds

Summer Sunday, quietly. A soft card sound for a placement; in the run, the orbit clock's slow tick, each machine's own sound very quietly, the two falling notes of a stop, a soft low chord at sunset and a warm chord at the new sunrise. The ding only for six of six.

## The counts expected

`moveOn` 4, `decisions` at least 6 (the six cards), `nexts` 4, `firstAction` within 30 seconds of the last page, `longestWait` 18 seconds for the first run, which is watched with "Pause" in reach, and at most 12 otherwise. The first run is the one place in this game where the wait is longer than 12 seconds, and the builder reports how it feels.

## The sample path for `play.mjs`

The pages with "Show me"; three job cards turned over; every job to the robots; the run (two finished, two stopped, and two not finished by the end of the orbit); all three heads opened; [change the plan]; C and D to Florence, E and F to the astronauts; the run (six of six); [go on]. A second path, `--careless`, drops a card on Florence that needs hands, runs with every job to the astronauts, and goes on at once.

## Names for `?at=`

`told-1` to `told-4`, `plan`, `plan-full`, `card-back`, `column`, `run`, `run-45`, `run-stop`, `result`, `change`, `two-strips`, `six`, `end`.

## Finished when (each with a picture at both sizes)

1. All six cards and all three lanes are whole on the screen with the evidence column clear of them.
2. Every card's back can be read.
3. In the rehearsal view each teammate can be found at 00:00, 45:00 and 75:00, in day and in night, and the Sun is rising again at 90:00.
4. A stopped job, a waiting job and an idle teammate can each be seen in one picture.
5. The strip's bars are to scale and carry their minutes as figures, and two strips fit one above the other.
6. The orbit clock shows figures.
7. Florence's sentence after a run never says which card to move.
8. `mouse.mjs` lays the plan by drag and by click-then-click with the real mouse.

## The three things most likely to go wrong

1. This is the one level whose activity is a board and not a place. The people beside the board must be large and must react to every card, and the rehearsal must be a pleasure to watch, or the level will feel like a worksheet.
2. Six cards of 100 pixels and their names are a tight fit. Clear words come first: if a job's name does not fit, the card grows taller and the sheet's lanes shrink to 90 pixels, and the builder shows the result.
3. A child may not see why a robots-only plan stopped. Each stop must have its sign, its bubble and its place in Florence's sentence.

## Words this level needs

- **W-R1.** Page `told-1`, with Tomas's bubble. It must say that the Garden arrives tomorrow and that tonight the crew rehearse the day on the board.
- **W-R2.** Page `told-2`. It must say that there are three lanes; that the astronauts work as a pair on one job at a time; that Tomas minds one robot at a time, so the robots do one job at a time; and that Florence can do all her jobs at once. Two pages may be used if it needs them.
- **W-R3.** Page `told-3`, the page to try. It must ask the child to drag a job card to a lane, or click the card and then the lane.
- **W-R4.** Page `told-4`. It must say that clicking a card turns it over, and that clicking a picture at the head of a lane shows what that teammate did this week.
- **W-R5.** The button [make the plan].
- **W-R6 to W-R11.** The names of the six jobs for the fronts of the cards, and one line for the back of each saying what the job needs: the same move twelve times; twenty jars of kinds the Sorter knows; a path worked out from many numbers; forty needles watched all at once, all orbit; a latch that nobody has seen stuck before; a sample that matches no kind fully.
- **W-R12.** Florence at `plan`. It must ask the child to give every job to a lane, and say that the rehearsal will show how long each takes.
- **W-R13.** The button [run the rehearsal].
- **W-R14.** A robot's bubble when it has no diagram for a job.
- **W-R15.** Reach's bubble when a job is not a move it has been given.
- **W-R16 to W-R18.** Three result lines, each a short name of a check with a place for its count: jobs finished in one orbit, jobs that stopped, minutes with nothing to do.
- **W-R19.** Florence at `result`, five cases: six of six; some jobs stopped; one lane ran past the end of the orbit while another was idle; both; a job sorted but not looked into. Each must state what happened with its counts and must not say which card to move.
- **W-R20.** The buttons [change the plan], [clear the plan] and [go on].
- **W-R21.** Florence with two strips. A pattern of whole sentences that states one difference between two runs, for example that a job took 70 minutes on one lane and 20 on another.
- **W-R22.** Tomas's bubble at six of six. It must say that this is the plan for tomorrow.
- **W-R23.** Noor's bubble at the end. It must say that it is late, and that up here the Sun will rise again in half an hour whether anybody sleeps or not.
- **W-R24.** The names of the three lanes and the words for "night", "one orbit" and "minutes" on the strip, and the orbit clock's word.
