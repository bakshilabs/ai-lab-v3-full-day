# Space Station: what the builders could not decide, and what was tuned

This file is for the director. Nothing in it is shown to a child.

## Tuned numbers (the smallest change that made the brief's results come out)

1. **Cargo Catch, the loose strap.** The strap flaps every 2 seconds and the times between turns are `[3.9, 5.9, 5, 5.6, 3.2, 6, 3.3, 3.2, 4, 5.8, 4.4, 4.3]` in `station/cargo-model.js`. Each new try starts four flaps later in the list, so the pattern comes round again on every fourth try. With this list Reach's repeat misses the strap crate every time, by 43 to 46 degrees.
2. **Docking Duel, a bump.** Backing out after a bump takes 4 seconds on the trainer and 8 seconds on the real approach. The brief gives no time for the trainer.
3. **Docking Duel, a late take-over.** A child who takes over nearer than 12 metres first backs out to 12 metres, where Autodock itself would hold. Without this, some late take-overs had no time left to be flown.
4. **Docking Duel, Florence's guidance.** Her plan allows for the time that a child takes to click each diamond, so that her guidance works for a slow child too.
5. **Station Expansion Day.** The matched plan gives the brief's times (12, 30, 40, 65, 47 and 80 minutes) when each job is given as soon as it arises. When a child sorts the jars before unloading, the robots' order changes and the times change with it.
6. **Mystery Sample, other samples.** The generator goes through a fixed list and skips a combination that is the same as a known kind. It gives six different samples and then starts again.

## Where the plan's measures could not be kept, and what was done

1. **The picture is 1280 by 530 and 1366 by 578,** not 524 and 572, because the shared kit gives the empty band 190 pixels. The places in the briefs still hold: positions down are shared out in proportion.
2. **The wide view.** Rooms 12 units long with people 1.8 units tall cannot give both the places of 120 by 110 pixels and the people that the briefs ask for. The wide view is therefore built like a dolls' house: every room is one place wide, and people in it are drawn larger, about 100 pixels tall.
3. **The Hub** is drawn wider for the docking and supper views, so that the round window shows beside the screen and the board.
4. **The spacewalk view** leaves out the lower beam of the truss, because it hid the Earth.
5. **The station map.** Some places are nearer to each other than the 110 pixels that their plates need. Those plates stand a little off their place, with a thin white line to it.
6. **The Garden's emblem** stands above the middle window on the coloured band, on both sides of the Garden. DIRECTION.md does not say where it goes, and beside the windows it covered one of them.

## For the director to decide

1. **The opening.** In the sample picture Zara stands in front of the claw's picture at the head of the Crew Board. The level's builder can move her when the board is in use, but the brief gives her that place.
2. **The Crew Board late in the game.** The astronauts' column holds five cards by the end, so each card is about 40 pixels high on the board when all the cards are shown at once.
3. **The names of the seven jobs** are longer than the brief's picture assumed. Three names stand on the other side of their ring or above it in the sample picture, so that they do not cover a person or a room.
4. **The docking score cards.** A count of approaches for the take-over is in the record, but W-B6 has no form for the child who asked Zara to fly. The board then says that the child took over.
5. **W-B2 and the ready-made record.** The sentence for more than one miss reads "missed it 2 times", as written.

## Level 1, Cargo Catch (added by its builder)

1. **The catch by hand is left at the first setting,** 22 degrees and 0.6 units. A reckoning with ordinary errors of the hand (the click 0.12 seconds out and the claw 20 pixels out) catches about 86 of 100 steady crates and 83 of 100 strap crates; with a slower hand (0.18 seconds and 28 pixels) it is about 55 of 100, and about 82 of 100 with "Steady the claw" on. No child has tried it yet, and the cloud machine cannot show the movement smoothly, so the feel has still to be judged by a person.
2. **The press is judged at the moment the button goes down,** and at the time the browser gives it, so a computer that draws slowly does not spoil a good catch.
3. **The harder row has twelve crates: ten steady ones and two with loose straps.** Both ways of catching are open from the start, because the child already knows them. The written lines are filled from the record, so the count reads "of 10" there and "of 8" in the first row.
4. **The sentences for two strap crates are written** (L1-2 and L1-3) and are chosen by the record of the play.
5. **A third or later miss** now has its own sentence with the number of misses (L1-4).
6. **The marks at the rack.** The brief says that each result line has its mark but not the rule. The builder used a tick for eight of eight repeated and a dash for fewer, a tick for no bumps and a dash for any, and a tick for the strap crate, because the child always catches it in the end. No line gets a cross.
7. **The dome's window stands half a unit to the right and the rack is 218 pixels wide,** not about 310, because the dome's struts and the edge of the picture hid three of the twelve tags at the larger size.
8. **The record counts the strap crate by itself,** as the ready-made record does (3 by hand, 8 repeated and the strap crate). The sentences the child reads count it with the crates caught by hand, so that the sum is twelve.
9. **The longest wait** counts only the time in which nothing can be done: no crate is free and no button is offered. While Reach repeats its catch four times, about 16 seconds pass with no press needed, which is the brief's own four seconds for each crate.
10. **The level is probably shorter than the brief's seven minutes.** The level's clock read about four minutes in the sample runs, held pages left out, on a machine that slows it. The builder did not add crates or slow the crossing, because that would be a design decision.

## Level 2, Spacewalk Fix (added by its builder)

1. **The diagram's bolts.** `station/walk-model.js` lists eight bolts and the brief asks for four corner bolts. The level follows the brief and shows four. Bobbin's count is then six: three old bolts out and three new ones in.
2. **"Mend it again"** changes only the place of the broken bolt, as L2-1 says, and it goes to and fro between two corners. The bracket and the bent corner stay as they are.
3. **Florence's sentence "after several stops"** (W-S29) is used when two or more pairings stopped.
4. **Zara is drawn a little smaller at the right and top handholds** than at the left one, because at full size she covers the corner she works on.
5. **"Try it" and "Shake it"** have the turning outline, because each is the only next step once the choice is made. They are not counted among the presses that only move on.

6. **The close look of the corner stands at the foot of the evidence column.** The proud plan does not say where in the column it goes. At the top it hid half of Zara's helmet.
7. **When Bobbin measures the corner** it stands at the plan's place for "Hold" (700, 286). At its old place on Zara's right the new card hid its figure. The plan does not speak about "Measure".

## Level 3, Docking Duel (added by its builder)

1. **The third result line** has a dash when Autodock never touched the port, because the child took over in time or asked Zara to fly.
2. **"Practise again"** keeps the child's own choice for "Guide me".
3. **The first told page** has Zara's bubble (W-K1) with W-K2 in the band, because the band may not be empty.

## Level 4, Mystery Sample (added by its builder)

1. **The first told page** has Noor's bubble (W-L1) with W-L2 in the band, for the same reason.
2. **The jar in the Lab window** cannot be seen at the end, because the test card stands in front of that window. The result line says where the jar is.
3. **"Another sample"** uses the sentence for a test result (W-L9) when it comes back from a drawer, because W-L11 and W-L13 describe the first sample and would not be true. W-L10 and W-L12 are left out for the same reason.
4. **The cells under the magnifying glass carry words,** because four features cannot be told apart in one small picture.

## Level 5, Crew Combo (added by its builder)

1. **"One orbit" (W-R24) is not shown.** The strip already carries "Night" and "90:00", and a third word did not fit beside them at a readable size.
2. **The first run of the day lasts 18 seconds and later ones 9 seconds,** so that the child does not wait as long for a second try.
3. **A card in a lane.** Decided on 23 December 2026 by `game/PROUD-PLAN.md` and carried out: it keeps its picture and its name.

## Level 6, Station Expansion Day (added by its builder)

1. **The pin bar in Zara's job** meets the marks every four seconds and accepts 17 degrees on either side. The brief gives no number.
2. **"Run the day again"** has the same order of jobs and the same jars as the first time. WORDS-WRITTEN.md has no sentences for another order.
3. **The clock stands still** only for "Pause" and for the places where the child is asked to read or choose.
4. **The five sunrises** are shown as five small Suns on the clock strip.
5. **Florence's sentence after the choice about the hose** is only the name of the choice, "Do it now" or "After a sleep", while Zara does the job or the crew sleeps. This was the case until 23 December 2026. Decided on 23 December 2026 by `game/PROUD-PLAN.md` and carried out: the band now has a sentence for each of them (PP-D3 and PP-D4).
6. **The hose takes 15 minutes by day and by night.** Decided on 23 December 2026 in round 2 of `game/PROUD-PLAN.md`: the model, the level and Florence's sentences now use one figure. The brief still says 20 minutes in the dark.

## Level 7, Space Station Studio (added by its builder)

1. **Rooms that can be clicked in the picture have no yellow on them,** because a yellow ring on every room hid the child's own colours. The pointer changes over them. This departs from the rule that everything pressable stands out, so the director should decide. Decided on 23 December 2026 by `game/PROUD-PLAN.md` and carried out: a small yellow plate with a paint brush stands on every room in the "Rooms" tool.
2. **Taking away a room** also takes away any room that would then touch nothing.
3. **The Lab and the "Second lab" hold a Sorter already,** and the child can place another.

## The opening (added by its builder)

1. **"Skip the ride" and "Go on"** are borrowed from other levels' written words.
2. **At the hatch the band keeps W-O3,** and at the end it shows the first sentence of W-O27, because no other sentence is written for those moments.

## The closing (added by its builder)

1. **The band during the Mission Debrief.** Decided on 23 December 2026 by `game/PROUD-PLAN.md` and carried out: it shows PP-CL1 and PP-CL2.
2. **The second question's row** describes the child's first way of sorting the mystery sample, even when a later try went differently. The cargo cards also use the first row when the last one played was the harder row.
3. **The crystal's screen in the second question** is drawn 174 pixels wide, so that every word on it is at least 14 pixels.

## The joined game (added by its builder)

1. **Music.** The owner has not chosen pieces for this game, so it reuses the ones chosen for Eco Town.
2. **When the game opens and everything is finished,** the three choices stand over the station map. The plan does not say whether they come back on every visit.
3. **After a replay that changes the Garden's colour or picture,** the Studio asks whether to start from the new station (G-1, in use since 23 December 2026). A yes removes everything the child made in the Studio, and a no keeps it and does not ask again for the same Garden.
4. **The separate fact card of the discovery book is not dealt in this game,** because the fact stands on the back of the postcard. The fact can still be opened from "My discoveries".
5. **The Mission Debrief's card about the Garden (W-CL6) has no written form for a fourth or later orbit.** It now uses "in orbit {n}", the form of W-E21. The writer confirmed it on 23 December 2026.
6. **No screen opens the Crew Board's card for the day (W-B9).** `DIRECTION.md` says that the board gains it, but the board on the map and the one in Crew Combo have only the columns of the astronauts, the robots and Florence. A child therefore never sees this card. The director decides where it goes, or whether it is needed.
