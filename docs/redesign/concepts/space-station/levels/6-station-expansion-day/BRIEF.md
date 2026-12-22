# Level 6: Station Expansion Day, the final challenge

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` (W-E1 and so on) and come from the writer. Names in square brackets are working names of buttons. About 7 minutes. Port 9407.

## What this level is for

The Garden arrives and is fitted to the station in one orbit, while the cargo, the jars and the gauges still need doing. The jobs arise one by one, and the child, as Station Commander, gives each to an astronaut, a robot or Florence. In the middle one job goes strange and a machine stops, and the child steps in with their own hand. At the end there is one choice that no machine can be given, because it is about how a person is. Part 2's final challenge: "Assign the right actor to precision work, unfamiliar problems and human judgement."

Nothing here has a tick or a cross that depends on the last choice, and whatever the child does, the Garden is fitted and lit.

## Place, camera, time and light

- **The whole station through one orbit.** The station is seen from the side with its near walls removed, as in the rehearsal of Crew Combo, with the Earth below. The light runs through the orbit with the clock: a pink sunrise at the left edge of the sky at 00:00, white noon, a copper sunset at the right edge at 60:00, blue night with city lights below, and the next sunrise at 90:00. One orbit is 90 minutes, as in the rehearsal.
- **The camera** holds this view for the whole level, except for the one close view in step 6 and the last picture in step 10.
- **People in the wide view** are small, at least 48 pixels tall, each with a bold outline of colour. This is allowed here because **the porthole** shows them large: a round close view, 220 pixels across, at the top of the evidence column, which shows whichever teammate was last given a job, at work, with their face at least 150 pixels tall for a person.
- **The Garden** arrives at 15:00 on the orbit clock from the upper right: a white drum with the child's colour in one broad band, the child's emblem, and three round windows, dark until the end.

## The arrangement in the picture of 1280 by 524

- The station takes the picture from 20 to 930 across and 150 to 510 down. The Garden waits at the upper right of that area until it is carried.
- The orbit clock is drawn in the sky at the top middle, from 560 to 760 across and 100 to 140 down, as figures with its word.
- A job shows as a yellow ring 64 pixels across at its own place, with its picture inside and its name beside it in white words: the crates at Swift's hatch, the path at the arm desk in the Dome, the jars at the Lab's window, the carrying at the Garden, the latch at the cover of the Bunkhouse port, and later the bolts and the hose at the same port. No two rings that show at the same time are less than 110 pixels apart, centre to centre.
- The evidence column on the right holds the porthole from 100 to 320 down and the day's strip from 330 to 504 down: three lanes, as in the rehearsal, whose bars grow as the day runs. A lane with nothing to do shows a pale hatched bar for its idle minutes, and a job that is waiting for a busy teammate shows as a pale card queued at the end of that lane, so that a bottleneck can be seen as it forms.
- The tray in Florence's band holds "Pause", then the three teammate buttons [astronaut], [robot] and [Florence], and the story button at the right end. The three teammate buttons are the record's "switchable astronaut, robot and Florence-assisted modes": they are in the tray for the whole day, and the one whose teammate the porthole is showing looks pressed in and carries a mark. Pressing one with no job selected switches the porthole to that teammate and rings every job that teammate is doing or queued for.

## How the child plays

A click on a job's ring selects it: the ring lifts and a small paper card beside it says what the job needs, in the same words as the back of a job card in Crew Combo where the job is the same. The three teammate buttons show in the tray. A click on one gives the job to that teammate, who goes to it and begins, and a plain teal ring round the job's place fills as the work is done. A job can be given to someone else at any time by clicking its ring again.

**The orbit does not wait.** The record says that the tasks "all compete for attention" and that "bottlenecks appear if one role is overused". The orbit clock runs from [begin the day] and stops only for "Pause" and at the three held places (`spill`, `hose` and `result`). A job that has arisen and has nobody, or has stopped, waits while the Sun moves on, and its ring pulses with the turning outline. When a job has waited 5 minutes of the clock, Florence names it in her band (W-E26). The only thing that makes the day longer is who was given what and how soon.

## The numbers, in `station/day-model.js`

One minute on the orbit clock is 1.5 seconds of play, and half that from the second orbit on. As in the rehearsal, the astronauts do one job at a time, the robots do one job at a time, and Florence does all her jobs at once.

| Job | Arises | By the astronauts | By the robots | By Florence |
|---|---|---|---|---|
| 1. Unload twelve crates from Swift | 00:00 | 70 minutes | 20 minutes, with the stop below | no hands |
| 2. Work out the Garden's path | 00:00 | 60 minutes | they stop | 5 minutes |
| 3. Sort twenty jars | 00:00 | 50 minutes | 10 minutes | no hands |
| 4. Bring the Garden in along the path and dock it at the port | 15:00, and needs job 2 | they stop: Zara says that it is far too heavy to steer by hand | 25 minutes | no hands |
| 5. Free the stuck latch on the cover | 15:00 | 25 minutes | they stop: no diagram | no hands |
| 6. Bolt the Garden on, sixteen bolts | when 4 and 5 are done | 45 minutes | 15 minutes | no hands |
| 7. Join the soft air hose | when 6 is done | 15 minutes, or 20 in the dark | they stop: the hose flops about and matches no diagram | no hands |

- **The job that goes strange.** When the robots are unloading, the seventh crate comes out with its lid open, and a bag inside it has spilled ten small things into Swift's hold. Reach stops. A new job arises at Swift's hatch, "gather the spilled things". By the astronauts it takes 10 minutes; by the robots, Bobbin goes to the places its diagram gives, finds one thing and stops; Florence has no hands. When it is done, the robots' unloading carries on. If the astronauts are unloading, they meet the same spilled bag at the seventh crate and gather it as part of their work.
- **The plan that matches the rehearsal**, with every job given within 5 seconds of arising and the grip of step 7 made at the first pass, gives jobs 1, 3, 4 and 6 to the robots, job 2 to Florence, and job 5, the spill and job 7 to the astronauts. With it, the spill is at 12:00, the unloading ends at 30:00, the jars at 40:00, the carrying at 65:00, the latch is free at 47:00, and the Garden is bolted on at 80:00, in the night of the first orbit, ten minutes before the Sun rises again.
- **A slow plan** runs into a second orbit, and a third if need be. The clock carries on past 90:00, each orbit has its day and its night, and work carries on under lamps at night. Nothing is lost.

**Results that must come out** (`model-check.mjs`): the plan above bolts the Garden on at 80:00; every minute that a job waits unassigned moves everything that depends on it by a minute; a missed grip adds exactly 2 minutes; every plan in which each job is in the end given to a teammate who can do it reaches the end; a plan with every job given to the astronauts where they can do it bolts the Garden on in the third orbit; no order of clicks leaves the day unable to go on.

## Step by step

1. **The pages `told-1` and `told-2`.** `told-1`: it is Expansion Day, the Sun is rising, and the child is the Commander (W-E1), with all three of the crew in the porthole. `told-2` is the page to try: click a job's ring, then choose who does it (W-E2), with "Show me" on a practice ring that asks who should water Noor's plant. The last page's button is [begin the day] (W-E3).
2. **`morning`.** The clock shows 00:00 and the Sun's edge is on the Earth's rim. Three rings show: the crates, the path and the jars. The first not yet given has the outline. Florence's sentence says that three jobs have arisen and that the clock is running (W-E4). The child gives each to a teammate. The teammate buttons never have the outline.
3. **A stop, at any time.** A teammate who cannot do a job stops at once, with the stop sign at the job and a bubble in the porthole (W-E5 to W-E9, one for each kind of stop). Florence states what stopped (W-E10, one pattern). The job's ring returns with the outline, and the clock runs on while the job waits.
4. **`running`.** When all three are given, the clock runs. The day's strip grows. Reach lifts crates from Swift to the rack, the Sorter chatters, Florence's thin teal line draws the Garden's path across the sky from the upper right to the Bunkhouse port.
5. **`spill`, held.** At the seventh crate the lid floats open and the things drift out. If the robots are unloading, Reach stops. Florence states the fact (W-E11): the bag has spilled, ten things are drifting in Swift's hold, and this is not in Reach's move. "Next". A new ring shows at Swift's hatch, with the outline.
6. **`gather`.** If the child gives the spill to the astronauts, the picture cuts to a close view inside Swift's hold, with Tomas at least 260 pixels tall, and ten things drifting and turning: socks, two oranges, a spoon, a toy rocket, pouches. Florence asks the child to catch six by clicking them (W-E12), and Tomas catches the other four. This is the same hand-work as the bag in the opening, and it takes about 20 seconds. Then the wide view returns and Reach carries on. If the child gives the spill to the robots, Bobbin tries and stops, as in the opening (W-E7). If the astronauts were unloading all along, the same close view comes at the seventh crate.
7. **`garden`.** At 15:00 the Garden drifts in at the upper right and holds there. Two rings show: the carrying and the latch. If the path has not been worked out, the carrying's card says that it needs the path first (W-E13). The child gives each to a teammate. When the carrying is given to the robots, the child works Reach for one grip, in the robot's mode: the porthole shows the Garden's grapple pin turning once every 8 seconds with Florence's two teal ticks on it, as in Cargo Catch, and one yellow button [grip] stands in the tray with the outline (W-E25). A press when the ticks meet takes hold. A press at any other moment is a miss, which costs 2 minutes of the clock, and the pin comes round again. The carrying, by Reach along Florence's teal line, is the longest and grandest movement in the game: the Garden crosses the whole picture slowly, turning a quarter turn, in the child's colour, in full sunlight.
8. **`bolts`.** When the Garden is at the port and the cover is off, the music and the hum fall away for two seconds as the two rims meet. One ring shows: the sixteen bolts. The child gives it to a teammate. On the robots' lane, Bobbin does all sixteen in 15 minutes of the clock, each to the same turn.
9. **`hose`, held.** One job is left: the soft air hose between the station and the Garden, which has to be joined by hand, outside. Florence states the facts (W-E14): the job takes an astronaut 15 minutes; Zara is the one trained for it; how many minutes the astronauts have already worked today, from the day's strip, and that Zara has been outside once already; that it is night outside now; and that the plants inside are safe either way. Her last sentence says that this choice is about a person and so belongs to the Commander (W-E15). "Next". The porthole shows Zara with her helmet off, drinking from a pouch, with a yellow ring: a click on her brings one bubble in which she says honestly how she is (W-E16). The tray shows two buttons with no outline: [do it now] and [after a sleep] (W-E17). The robots and Florence are not offered, and a click on the hose's ring says why in one sentence (W-E18).
10. **`lit`.** On [do it now], Zara suits up and goes out with Bobbin holding the hose's end, takes 20 minutes because she is working by lamp, and comes in tired and smiling as the Sun rises. On [after a sleep], the crew eat together in the Bunkhouse and get into their sleeping bags, and while they sleep the Sun rises and sets five times in the windows, in about 10 seconds of play, with a small plain count of the sunrises in the sky; then Zara goes out fresh in daylight and takes 15 minutes. Either way the hose is joined, the hatch between the Bunkhouse and the Garden opens, green and pink light floods through, the Garden's three windows light, and the camera moves in for the one last picture: the crew floating in the Garden among the first plants, each at least 190 pixels tall, with Bobbin, the knitted kestrel and the Earth in a round window. Florence's sentence is chosen from the record (W-E19, four cases).
11. **`result`.** The day's strip stands whole in the evidence column. Above them stand the day's figures with their words (W-E27): the time on the orbit clock at which the Garden was bolted on, the minutes that jobs waited for somebody, and the idle minutes of each of the three lanes. Three result lines show (W-E20 to W-E22): jobs that stopped and were handed on, with their count; the orbit in which the Garden was bolted on, as "the first", "the second" or "the third"; and the hose, which says only whether it was joined at once or after a sleep, with no mark at all beside it. The first two carry a tick or a dash. **The mission is recorded as complete at this moment.** The tray shows [run the day again], still, and the story button [go on] with the outline. On [go on] the level ends and the station map shows the Studio's plate with the outline and the closing's plate open beside it.

## Which press is the next one

A job's ring that has not been given has the outline, one at a time, in the order of the table. The teammate buttons, [do it now] and [after a sleep] never have it.

## Discoveries

None. Part 2's ledger gives the final challenge no events. The glass stays in the band.

## What each choice changes

The Garden is on the station from now on, in the child's colour, on the station map, in the Studio, in the closing and on the postcard. The Crew Board gains the day's strip. The Mission Debrief reads the record of this level for "What happened" and for "The important trade-off", which here is the choice between finishing at once and sleeping first.

## How the child tries again

Inside the day, any job can be given to someone else at any time. [run the day again] plays the day from sunrise with the jobs arising in a different order and a different job going strange (the jars: the twentieth jar is one the Sorter marks "3 of 4"), as Part 2's replay asks; the first day's strip stays pinned small. A second day does not change the recorded completion.

## The record

`day: { first, shown }`, each `{ given: [...], stops, spill: { by, caught }, boltedBefore, asked, hose }`. Ready-made: the plan that matches the rehearsal with one stop (the carrying given to the astronauts first), the spill by the astronauts, bolted on in the first orbit, Zara asked, the hose after a sleep.

## Sounds

Summer Park. Each machine's own sound, quietly; the orbit clock has no tick here. The two falling notes of a stop. The two-second quiet as the rims meet, then the double click of latches sixteen times over as one soft roll. A long warm chord and the short tune at `lit`.

## The counts expected

`moveOn` 4, `decisions` at least 10, `nexts` 4, `firstAction` within 30 seconds of the last page, `longestWait` at most 25 seconds of watched work between decisions with the plan that matches the rehearsal (the carrying), with "Pause" in reach. The builder reports how the waits feel at normal speed.

## The sample path for `play.mjs`

The pages; the crates to the robots, the path to Florence, the jars to the robots; the spill to the astronauts and six catches; the carrying to the astronauts (stops), then to the robots, with one missed [grip] and one that holds; the latch to the astronauts; the bolts to the robots; a click on Zara; [after a sleep]; the last picture; [go on]. A second path, `--careless`, gives every job to the astronauts first, clicks the hose's ring, and chooses [do it now] without asking.

## Names for `?at=`

`told-1`, `told-2`, `morning`, `stop-robot`, `stop-astronaut`, `stop-florence`, `running`, `spill`, `gather`, `garden`, `grip`, `carry`, `waited`, `queued`, `bolts`, `hose`, `hose-asked`, `now`, `sleep`, `five-sunrises`, `lit`, `result`.

## Finished when (each with a picture at both sizes)

1. Every ring that shows is whole, has its name beside it, and is at least 110 pixels from every other.
2. The porthole shows the right teammate, large, within half a second of a job being given.
3. The clock and the Sun move on while a job waits, proved by two pictures ten seconds apart, and they stand still on "Pause" and at the three held places.
3a. The five sunrises of the sleep can be counted in pictures.
4. Each kind of stop shows its sign, its bubble and Florence's sentence.
5. The Garden wears the colour and emblem from the record, tried with two different records.
6. The carrying is seen at its start, middle and end, in sunlight.
7. Both endings of the hose reach the last picture, and neither has a tick or a cross for that choice.
8. The last picture has all three of the crew at their size.
9. The mission is recorded as complete at `result`, proved by reading the stored value.
10. `mouse.mjs` plays the day with the real mouse, including the six catches.

## The three things most likely to go wrong

1. The wide view can turn into small things and labels. Only the rings of jobs that have arisen show names; every other name appears under the pointer only.
2. A running clock must not hurry a child into random clicks. The pulsing ring, Florence's naming of a job that has waited, and "Pause" are what keep it fair, and each must be seen in a picture.
3. The choice at the hose must not feel like a trap. Both buttons look the same, both endings are warm, and nobody praises one over the other.

## Words this level needs

- **W-E1.** Page `told-1`. It must say that it is Expansion Day, that the Sun is rising, that the Garden will arrive, and that the child is the Station Commander who decides who does each job.
- **W-E2.** Page `told-2`, the page to try. It must ask the child to click a job's ring and then choose who does it.
- **W-E3.** The button [begin the day].
- **W-E4.** Florence at `morning`. It must say that three jobs have arisen, that the clock is running, and that "Pause" stops it.
- **W-E5.** A robot's bubble when it has no diagram for a job (the latch, the hose).
- **W-E6.** Reach's bubble when a job is not a move it has been given (the path, the spilled bag).
- **W-E7.** Bobbin's bubble when the spilled things are not where its diagram puts them.
- **W-E8.** Zara's bubble when asked to carry the Garden by hand. It must say, with good humour, that it is far too heavy to steer by hand.
- **W-E9.** Florence when given a job for hands. The opening's sentence W-O13 is used again unchanged.
- **W-E10.** Florence after a stop. One pattern of whole sentences that names the job and what stopped, and says that it is waiting for somebody else.
- **W-E11.** Florence at `spill`, held. It must state that a bag has come open, that ten things are drifting in Swift's hold, and that this is not in Reach's move.
- **W-E12.** Florence at `gather`. It must ask the child to catch six of the drifting things by clicking them.
- **W-E13.** The carrying's card when the path is not worked out. It must say that the path has to be worked out first.
- **W-E14.** Florence at `hose`, held. Four facts as two or three sentences, with places for the figures: the job takes 15 minutes by hand outside; the astronauts have already worked a number of minutes today and Zara has been outside once; it is night outside now; the plants are safe either way.
- **W-E15.** Florence's last sentence at `hose`. It must say that this choice is about a person, so it is the Commander's. It must not say or hint which to choose.
- **W-E16.** Zara's bubble when asked. Two cases, by the day's strip: if the astronauts have worked less than 60 minutes of the clock, she is a little tired and would be glad to finish; if they have worked 60 minutes or more, she is tired, her hands are slow, and she could do it but would be glad of a sleep. Both must leave the choice open.
- **W-E17.** The buttons [do it now] and [after a sleep].
- **W-E18.** Florence when the hose's ring is clicked. One sentence: the hose is soft and never lies the same way twice, so there is no diagram for it, and it needs hands.
- **W-E19.** Florence at `lit`, four cases: done at once or after a sleep, each with Zara asked first or not. The case of a sleep must say that the Sun rose five times while the crew slept. Each must say what was chosen and what happened, with no praise or blame for the choice.
- **W-E20 to W-E22.** Three result lines: jobs that stopped and were handed on; the orbit in which the Garden was bolted on; the hose, joined at once or after a sleep.
- **W-E23.** The names of the seven jobs and of the spill, for the rings, and one line of what each needs for the cards. Where a job is the same as in Crew Combo, the same words are used.
- **W-E24.** The buttons [run the day again] and [go on], and the question on the practice ring of page `told-2`.
- **W-E25.** The button [grip], and Florence's sentence when the grip is the child's. It must say that the Garden's pin is turning, and to press when the two ticks meet.
- **W-E26.** Florence when a job has waited 5 minutes of the clock. One pattern of whole sentences that names the job and says that it has nobody yet.
- **W-E27.** The words for the day's figures: the time the Garden was bolted on, minutes that jobs waited, and minutes with nothing to do for each lane.
