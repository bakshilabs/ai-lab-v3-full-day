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
3. **The harder row has two crates to be caught by hand first and then ten.** The written line W-C13 counts "of 8", so the harder row keeps exactly eight steady crates in the part where Reach can repeat. Its crossing times are 6 to 7 seconds and its crates are small or medium. The numbers are at the top of `level.js`.
4. **Two strap crates have no sentences of their own.** In the harder row the line about the strap crate (W-C15) shows twice, once for each, and Florence says the "mixture" form of W-C16, which is true for any row.
5. **W-C11 says "twice".** If the child lets Reach repeat again, the step returns after the third, fourth and later misses with the same sentence, because no other is written.
6. **The marks at the rack.** The brief says that each result line has its mark but not the rule. The builder used a tick for eight of eight repeated and a dash for fewer, a tick for no bumps and a dash for any, and a tick for the strap crate, because the child always catches it in the end. No line gets a cross.
7. **The dome's window stands half a unit to the right and the rack is 218 pixels wide,** not about 310, because the dome's struts and the edge of the picture hid three of the twelve tags at the larger size.
8. **The record counts the strap crate by itself,** as the ready-made record does (3 by hand, 8 repeated and the strap crate). The sentences the child reads count it with the crates caught by hand, so that the sum is twelve.
9. **The longest wait** counts only the time in which nothing can be done: no crate is free and no button is offered. While Reach repeats its catch four times, about 16 seconds pass with no press needed, which is the brief's own four seconds for each crate.
10. **The level is probably shorter than the brief's seven minutes.** The level's clock read about four minutes in the sample runs, held pages left out, on a machine that slows it. The builder did not add crates or slow the crossing, because that would be a design decision.
