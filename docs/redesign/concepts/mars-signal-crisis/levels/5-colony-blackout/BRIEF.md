# Level 5: "Colony Blackout"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads comes from the writer's file; this brief names each by its number in `../../WORDS-NEEDED.md` and says what it must say. About 8 minutes. Port 9486.

## What this level is for

False orders and real faults arrive together through one night, and the child decides how far each of the settlement's five services may act on the orders it is sent. The child learns three things by doing them. Stopping everything keeps every false order out and lets every real fault go unanswered. Letting everything act by itself answers every real fault and obeys every false order. And there is not enough checking by hand to go round, so the child has to read what is known and choose where the checking is needed most. Part 2: "Isolate unreliable inputs, preserve trusted communication routes and decide which AI-controlled systems can continue acting."

Nobody is hurt at any setting, and the picture shows it.

**Revised on 22 December 2026: this level is a live simulation in real time and a night can be failed, as Part 2's record asks ("the whole communications network, habitats, rovers and infrastructure in live simulation"; "blocking everything protects against false commands but causes real services to fail"). This section wins over any older sentence below.**

- **There is no "Pause".** Once the night begins it runs for its 60 seconds without waiting, and the child moves levers while it runs. The one held moment on the first false bead of the first night stays, because it is an instruction.
- **A service fails.** A service whose real order is not carried out has failed, and the game uses that word. The picture is as written below (a low lamp at the Ice Well, dark windows at the Base with one emergency lamp and people in blankets, panels coated in dust), but no sentence calls it resting, and no sentence promises beforehand that a backup will make it comfortable. Noor's first sentence (W5.1) says only what the five services do and that each has a minder.
- **A service's card** has one line that says what the service does for people (W5.s1 to W5.s5) and one line that says what people go without if it fails (W5.b1 to W5.b5).
- **The night is failed** when, at dawn, any service has failed or any false order was carried out. There are two marks only: a tick for a night in which all five services are running and no false order was carried out, and a cross for every other night. The board with every lever at "stopped" is a failed night, with its own sentence (W5.12b).
- **After a failed night** the morning sheet shows as before, Florence's sentence names what failed, and the only button is W5.13, which lives the night again. "Next" is shown only after a night with a tick, or after the third failed night, so that every child can go on.
- **A colony strip**, which only tells, stands along the top of the window frame beside the night clock: five small signs, one for each service, each showing running, failed, or obeying a false order, by shape and not by colour alone. It changes the moment a service changes, so that the child can answer during the night.

## Place, camera, time and light

- **The night deck of the Signal House, from 00:00 to 05:00**, shown fast. The camera stands behind the console at a child's eye height, looking out of the wide window. It never moves.
- **The window** fills the picture from y 100 to y 335. Beyond it is the plain at night under a huge sky of stars: the domes of the Base as a cluster of warm windows at the lower right, the Greenhouse as a pink glow at the left, the Ice Well's pump lamp far off at the upper left, the Landing Field's panels as a pale row at the upper right, the Rover Garage's door lamp just below the middle, and the masts as lamps on thin towers with beams between them, some in the child's colour. The two sky bowls are at the far edge of the plain. Kite's dot crosses the sky at set times. A digital night clock is set into the window frame at the top middle, just below y 100.
- **Changed by `ridge/ANSWERS.md`, F4 and F7, 22 December 2026:** glass goes on above the clock bar at y 95; the Landing Field stands at x 985 and the Cliff Station is not in this window; a lever's track is 28 pixels right of its column's centre and its three pictures, each 36 pixels square, are 62 pixels right of it; a notch's name shows above its column while the pointer rests on the notch; a service with a real fault is shown as having a fault, and as failed only when its real order is not carried out; and the morning sheet uses a service's "false order" sentence whenever a false order to it was carried out in the night.
- **The console** fills the picture from y 335 to the band. It has five columns, one for each service, 190 pixels apart, centred from left to right at x 250 (**Greenhouse lamps**), 440 (**Water**), 630 (**Rovers**), 820 (**Heating**) and 1010 (**Shutters**). Each column sits under the place it belongs to in the window as nearly as the view allows.
- **In each column, on the left,** is the service's model picture, 80 pixels square on a yellow plate, centred 50 pixels left of the column's centre at y 432, with its minder robot perched on top of it. A click opens the service's card.
- **In each column, on the right,** is the service's lever, centred 45 pixels right of the column's centre, with three notches one above another centred at y 368, 432 and 496. Each notch's click place is 56 pixels tall and 70 wide, so nothing pressable on the console is closer than 64 pixels to anything else, and the lowest ends at y 524. From the top the notches are: **acts by itself**; **acts on checked orders only**; **stopped**. Each notch has a small picture beside it that only tells: a minder with an open hand; a minder with a ringed bead; a minder with a closed lid. A lever moves by dragging its handle or by clicking a notch.
- **The two checking clips** stand on a small rack at the left end of the console at (90, 400) and (90, 470): two teal clips shaped like Noor's reading glasses. A lever can stand in the middle notch only while it wears a clip.
- **Noor's checking tray** is at the right end of the console at x 1120 to 1260 and y 340 to 450, with Noor seated beyond it at the right edge of the window, at least 240 pixels tall seated. It only tells.
- **The button that begins the night** (W5.9) is on the console at (1190, 496). Once the night runs it is not shown.
- **Two clipboards** hang on the right-hand window post, each a yellow plate: at (1200, 140) the list of Old Echo's orders so far; at (1200, 240) tonight's reports. A click opens one as a paper card at x 880 to 1180 and y 100 to 335, and a click anywhere else closes it.
- **A service's card** opens at x 20 to 300 and y 100 to 335.

## The numbers

Everything is decided by `ridge/night-model.js`.

- **A minder set to act by itself** carries out every order that reaches it at once, real or false.
- **A minder set to checked orders only** sends each order to Noor's tray first. The check takes 4 seconds of the night's 60. A real order comes back with a ring and is carried out; a false one sinks and fades.
- **A minder that is stopped** carries out nothing. Its service stays exactly as it was.
- **There are two clips**, because Noor and Florence can each check one service's orders at a time.
- **A false order** enters at a sky bowl at a moment when Kite is not overhead, crosses the network as a white bead, and takes 6 seconds to reach its minder. **A real fault** shows first as the white striped warning lamp and the triangle at the service's own place in the window; the real order that answers it leaves that place 2 seconds later and takes 3 seconds to reach the minder.
- **The night runs for 60 seconds**, 12 for each hour, and the night clock shows figures.

**The first night.**
- Old Echo's orders so far (clipboard one), as four small pictures with one line each: orders to the rovers; orders to the greenhouse lamps; orders to the heaters; orders to the shutters. It has never sent an order about water.
- Tonight's reports (clipboard two), three small pictures with one line each: pump 2 at the Ice Well is running warm; a dust storm is due at the Landing Field before dawn; the Base's heater filter is due to be changed.
- What happens: 00:20 a false order to the rovers (all rovers to the canyon); 00:40 a real fault at the Ice Well, answered by a real order (change to pump 1); 01:10 a false order to the heating (heaters off); 02:00 a false order to the greenhouse lamps (lamps off); 02:40 a second false order to the rovers; 03:30 a real fault in the Base's heating, answered by a real order (change to heater 2); 04:00 a real dust storm, answered by a real order (close the shutters); 04:20 a false order to the shutters (open the shutters).

**What a service looks like at dawn.**
- Running: its place in the window is lit as it should be.
- Failed, because a real order was not carried out: the Ice Well's lamp is low and a small tank sign shows; the Base's windows are dark blue with one emergency lamp, and small figures inside wear blankets and hold mugs; the Landing Field's panels are coated in pale dust.
- Did what a false order told it: the rovers stand in a puzzled group at the canyon mouth with question marks lit; the Greenhouse is dark; the Base's windows are dim blue; the shutters stand open in the dust.

**Results that must come out** (proved by `ridge/model-check.mjs`), for the first night:
- Every lever at "acts by itself": all three real orders are carried out and all five false orders are carried out. At dawn the rovers are at the canyon, the Greenhouse is dark, the heating is running again on heater 2 after being off from 01:40 to 03:55 (no sentence names how long), and the shutters are open in the dust. A cross.
- Every lever at "stopped": no false order is carried out, and water, heating and shutters fail. A cross.
- Heating and shutters on checked orders, rovers and greenhouse lamps stopped, water acting by itself: all five services are running at dawn and no false order was carried out. A tick.
- The two clips on the rovers and the greenhouse lamps, the rest acting by themselves: the false orders to the heating and to the shutters are carried out. A cross.
- A third lever cannot be put in the middle notch while both clips are in use.

**Later nights**, offered after the first (step 9): on the second, Old Echo sends an order about water for the first time, the Greenhouse has a real lamp fault, and there is no storm; on the third, water and heating each have a real fault and a false order. The model's table for each is in the same form, and each has at least one board that ends with a tick.

## Step by step

1. **Four instruction pages** (`pages()`, `seen: 'marssignal.night.told'`). The levers all stand at "acts by itself".
   - Page `told-1`. Noor's bubble (W5.1): it must say that five services keep the settlement going through the night, and that each has a minder that carries out its orders. `point()` rings the five pictures on the sill.
   - Page `told-2`. `point()` rings the three notches of the middle lever. Florence (W5.2): it must say what each of the three notches makes a minder do, in one sentence each.
   - Page `told-3`. `point()` rings the two clips. Florence (W5.3): it must say that an order is checked by hand, by Noor or by Florence, that the two of them can check the orders of two services at a time, and that a lever needs a clip to stand in the middle notch.
   - Page `try` (`tryIt`). Florence (W5.4): it must ask the child to move a lever, by dragging its handle or clicking a notch. "Show me" moves the rovers' lever to "stopped" and back. The page's button is "Next".
2. **Reading what is known.** The two clipboards and the five service pictures can be clicked in any order. A service's card is a picture of what it does for people, one line that says so (W5.s1 to W5.s5) and one line that says what people go without if it fails (W5.b1 to W5.b5). Florence's standing instruction (W5.5): it must say that the clipboards show what is known about tonight and that the night begins when the child is ready.
3. **Setting the board.** Each lever move is a decision. A lever moved to the middle notch takes a free clip, which flies to it. If both clips are in use, the lever springs back to where it was with a soft note and Florence says (W5.6) that both clips are in use and that taking another lever out of the middle notch frees one. A small still yellow button on the console (W5.7) puts every lever back to "acts by itself".
4. **Beginning the night.** The button W5.9 (it must say: begin the night) is yellow at all times in this part and gains the turning outline once the child has moved a lever. If the child presses it without having moved one, the night begins all the same; it is the child's choice.
5. **The night**, 60 seconds, in real time. The night clock counts. Kite's dot crosses the sky at its times. Each false order appears as a white bead at a sky bowl on the far edge of the plain and travels the beams to its minder; each real fault shows its warning lamp and triangle at its place, and then its real order leaves that place. At the minder, the bead is carried out at once and the service's place in the window changes; or it hops to Noor's tray, waits, and returns ringed or sinks; or it bounces off a closed lid and fades. **The levers can be moved at any time during the night**, . Florence's words during the night (W5.10) say only that the levers can still be moved.
6. **One held moment in the first night only** (`hold()`, name `first-bead`): when the first false bead is half-way to the rovers' minder the night holds itself, a teal dashed ring marks the bead and the sky bowl it came from, and Florence says (W5.11): it must say that this order came in at a sky bowl while Kite was not overhead, and that the rovers' minder will do whatever its lever lets it. The levers can be moved while this is held. "Next" lets the night go on.
7. **Dawn, evidence first.** The night clock reads 05:00 and the sky pales at its eastern edge. A soft ring of light rests on each service's place in turn, from left to right, for a second and a half each, so that the child sees its state. Then the morning sheet opens as a paper card across the window at x 310 to 870 and y 100 to 335: five rows, one for each service. Each row has three small pictures side by side (the beads that came for it, real ones ringed and false ones hollow; where its lever stood, with any moves; its place at dawn) and one sentence from the writer (W5.r, one for each service and each of the three ways it can end: running, failed, or having done what a false order told it). Florence then gives one sentence for the whole night (W5.12a when all five are running and no false order was carried out; W5.12b when no false order was carried out and one or more services failed; W5.12c when a false order was carried out). The mark comes last: a tick for the first and a cross for the other two.
8. **Trying again.** On the console: W5.13 (it must say: live this night again), which keeps the levers where the child left them and the morning sheet as a small button under the window, "First night", "Second try" and so on, each of which can be opened again. At the right end of the band: "Next". Repeats run at twice the speed (W5.14). The first night's first result is written to the record once.
9. **A different night.** After any result with a tick, a second button stands beside W5.13 (W5.15, it must say: try a different night). It brings the second night, with new clipboards, and later the third. This is offered and never required. Before a different night Florence says (W5.16) that tonight's reports are new and that Old Echo may send an order it has not sent before.
10. **The end.** The window is blue with the first light. Noor takes off her glasses and rubs her eyes. Noor's bubble (W5.17): it must say that she and Florence cannot check orders by hand for ever, and asks what could do the checking when they are asleep. Rafi's bubble from the stairs (W5.18): it must say that the night's false orders all came from the same line across the sky, and that the Big Dish could look along it. Florence, from the record (W5.19a to W5.19c, by the mark on show). The button at the right end is the words given by `?next`, or "Play again".

## Where the words wait, and which press is the next one

- Nothing a child needs is replaced by a timer. The pages and the held moment wait. The night itself moves, and its only words are W5.10, which stay.
- **The next press**: "Next" on pages; on page `try` the rovers' lever; then the first clipboard, then the second; **no lever, notch or clip ever has the outline**, because where a lever stands is the child's decision; W5.9 once a lever has been moved; during the night nothing has the outline; after dawn, W5.13 unless the mark is a tick, and "Next" when it is.
- **There is no "Pause".** The levers, the clipboards and the cards all work while the night runs.
- **The slip of a discovery rises at the top** (`slip: 'top'`), beside the map button and to the left of the night clock.
- **Review and recovery.** Every lever can be moved at any time. One button puts them all back. Earlier nights stay listed with their sheets.

## Discoveries

- `night.sources`: the child has opened both clipboards, before a night or during one. `at` is the second clipboard opened.
- `night.priorities`: the child has opened the cards of two different services and has then moved a clip from one service's lever to another's, by taking the first lever out of the middle notch and putting the second into it. `at` is the clip.
- `night.protect`: a night ends with all five services running and no false order carried out, on a board on which the child moved at least one lever. Made when the morning sheet shows. `at` is the window. It can be made on any night and on any try.

## What each choice changes

Five small lamps along the Signal House roof on the ridge map show where the five levers stood when the child went on. The domes on the ridge map are lit or dim as the child's last night ended, until the final challenge relights them. The final challenge's opening sentence is chosen by this level's last mark.

## The record

Field `night`: `{ night: 1 | 2 | 3, opened: [..], cards: [..], levers: { lamps, water, rovers, heating, shutters }, moves, first: { running, failed: [..], falseDone: [..] }, last: { ... }, tries }`. Ready-made value: `first` with every lever at "acts by itself" (five false orders carried out); `last` the board with the tick.

## Sounds

The great quiet of the night and the far beat of the Big Dish's motor; the lever's heavy clack; a clip's small snap; each bead's glass pings across the plain, and Old Echo's three faint falling notes when a false bead enters at a sky bowl; the two-note chime for a real fault; a minder's square blip when it carries an order out; a soft thud for a bead on a closed lid; the scratch of Noor's pen for a check; the first bird-like chirp of the Big Dish's bearings at dawn.

## The counts expected

Presses that only move on: 2. "Next" presses: 5 (four pages and the held moment). Decisions: at least 5 (five lever moves on the sample path). Longest wait: the night is 60 seconds, during which beads arrive every few seconds and every lever can be moved; the longest time with nothing new on the screen is 10 seconds. First action: "Next" within 6 seconds.

## The sample path for `play.mjs`

Turn the pages; open both clipboards; open the cards of heating and rovers; begin the night with every lever at "acts by itself" except rovers "stopped"; at the held moment press "Next"; dawn (a cross); live the night again: clips on rovers and lamps, try to put heating in the middle (it springs back), take the clip from rovers and give it to heating, rovers "stopped"; run; at about 03:00 by the night clock move the lamps' clip to the shutters and set lamps to "stopped" before 04:00; dawn (a tick); "Next"; finish. The `--again` path sets every lever to "stopped" (a cross), checks that "Next" is absent after the first and second failed nights and present after the third, uses the button that puts the levers back, and plays the second night.

## Names for `?at=`

`told-1`, `told-2`, `told-3`, `try`, `clipboard-1`, `clipboard-2`, `card-heating`, `no-clip`, `board`, `night-0020`, `first-bead`, `night-0110`, `check`, `lid`, `fault`, `strip`, `dawn`, `sheet-cross`, `sheet-stopped`, `sheet-tick`, `second-night`, `end`.

## What a builder must picture to prove it

At both sizes: the deck with the window, five pictures, five levers, two clips and both clipboards, with every notch's click place whole above the band; a lever in each of its three notches; a clipboard open and a service card open; a false bead on its way from a sky bowl with Kite nowhere in the sky; a bead at Noor's tray; a bead bouncing off a lid; a real fault's warning lamp, to prove it is not yellow and not lost against the plain; each of the three dawn states of the Base, with the emergency lamp and the blankets plain to see; the morning sheet in its three forms; the darkest moment with every label readable; the colony strip in each of its states; a failed night with only the button that lives it again.

## Finished when

- A Base whose heating has failed reads as cold and dark with nobody hurt, and its emergency lamp is always lit.
- A false bead and a real one look the same until one has been checked.
- The morning sheet's rows, the window and Florence's sentence always agree, because all three are made from one result.
- A lever can be moved by drag and by click, during the night, and a third lever can never stand in the middle notch.
- The morning sheet covers no lever, no clipboard and no button.
- `model-check.mjs` proves the results above for all three nights.

## The three things most likely to go wrong

1. Sixty seconds of small lights is hard to follow. Give every bead a clear start (a sky bowl or a warning lamp), one travelling ping, and a plain ending at its minder, and never run more than two beads at once.
2. The levers' fifteen notches crowd the console. Keep the levers 190 pixels apart and the notches at least 56 tall, and take the picture that proves it at 1280 by 720 before anything else is built.
3. Children set the board and then only watch. Keep the held moment on the first bead, keep the levers live through the night, and let the colony strip show each change at once.
