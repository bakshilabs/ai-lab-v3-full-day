# Part 3: Sensor Fusion

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads is listed in `../../WORDS-NEEDED.md` under the numbers given here and comes from the writer. A name in square brackets is a working name for a button and is not its label. About 9 minutes. Port 9424. Revised on 22 December 2026 to `docs/redesign/MARS-REVISION-BRIEF.md`: the instruments are live and the Bouncer keeps falling, each moment has a decision height, and a drop can fail and is then sent again.

## What this part is for

Two small probes, the Bouncers, go down ahead of the crew to lay a landing beacon at each chosen place. Each Bouncer carries a camera that Beady reads, Ping the radar and a height gauge. Three times the instruments disagree. Twice the child can find out which one has been fooled by poking the probe and watching what changes. The third time nothing shows which is right, and the good answer is to hold still and look again before deciding. The Bouncer does not wait: at each moment it goes on sinking towards a decision height, and a Bouncer that reaches it with no instrument set aside trusts the instrument that is shouting loudest, which is the fooled one. This is the specification's "robust AI systems often need multiple sources rather than one input stream" and "respond appropriately to uncertainty rather than force a false answer".

The mistaken machines are, in turn, Beady's camera, Ping and the height gauge. Florence reads out what each shows and what each check changed.

The Bouncers are the reason this part can fail and be tried again honestly: there are always more in the rack, a fooled Bouncer bounces and rolls far from its flag, that drop has failed, and another is sent. Every one stays on Mars where it stopped.

The record's "choose whether to gather more evidence or adjust the landing plan" is here the choice between [Swing], [Ping twice] and [Hold and check], which gather evidence, and the doubt peg, which changes which instruments the Bouncer steers by.

## Place, camera, time and light

- **The instrument console of the chart room at 10:15.** The camera faces the console at a child's eye height and never moves.
- **Three instrument screens** stand in a row, each 21 per cent of the picture's width and from 18 to 58 per cent of its height: the camera screen from 16 to 37 per cent of the width, Ping's screen from 39.5 to 60.5 per cent, the height gauge from 63 to 84 per cent. Each is dark glass in a thin grey frame. Its small drawing (a lens, a dish, a ruler) and its name from the writer (W3.1 to W3.3) stand in white inside the top of the screen, in its top 14 per cent, because the porthole leaves no room above (changed by `basin/ANSWERS.md`, 22 December 2026). The porthole may be a flat oval.
  - **The camera screen** shows the ground straight below the Bouncer, moving and growing as it falls. Along its lower edge are Beady's mark, confidence figure and lamps for what it sees, and a small arrow for the way Beady would steer.
  - **Ping's screen** shows the ground below from the side as one bright line, with the Bouncer as a dot above it, the height of the dot above the line in figures of metres, and a small arrow for the way Ping would steer.
  - **The height gauge** shows one large figure in metres and a column that empties as the Bouncer falls. During a moment a white line across the column marks the **decision height**, with its figure, and the seconds left until the Bouncer reaches it stand beside the line in figures.
- **The ground strip** is a long shallow glass under the three screens, from 16 to 84 per cent of the width and 60 to 70 per cent of the height. It is dark until [Lay them together] is pressed.
- **Three small hooks** hang under the three screens, at 71 per cent of the height, for the doubt peg.
- **The desk** runs along the bottom, from 72 to 96 per cent of the height. On it, from the left: the doubt peg on its rest at 20 per cent of the width; the lever [Swing] at 40 per cent; the round button [Ping twice] at 56 per cent; the plate [Lay them together] at 74 per cent.
- **The porthole** is a round window above the middle screen, from 44 to 56 per cent of the width and 2 to 16 per cent of the height, with Mars in it and the Bouncer's small parachute as a speck. When a Bouncer lands, the porthole's picture swells to fill the area of the three screens for the bounce and then shrinks back.
- **Tomas** sits at the left end of the desk, from 1 to 14 per cent of the width, head between 20 and 34 per cent of the height. **Zara** leans in at the right, from 86 to 99 per cent of the width. Their heads are at least 10 per cent of the picture's height, and both watch the screens and turn to the child at each disagreement.
- Low console light; the screens and the faces are the brightest things.

## The Bouncer's fall and the three moments

The data are in `basin/bouncer-model.js`. A Bouncer leaves the ship at 9,000 metres on the gauge. While the instruments agree, the fall from one moment to the next plays in about twelve seconds. A moment is live: the Bouncer goes on sinking under its parachute, every screen goes on moving, and the child has until the decision height.

| Moment | Opens at | Sinks at | Decision height | The window |
|---|---|---|---|---|
| 1 | 2,400 m | 10 m a second | 1,800 m | 60 seconds |
| 2 | 3,000 m | 10 m a second | 2,400 m | 60 seconds |
| 3 | 300 m on the gauge (a true 120 m) | half a metre a second | 280 m on the gauge (a true 100 m, where the bags must blow up) | 40 seconds |

- If the doubt peg hangs on a hook and the child presses [Carry on down], the Bouncer goes on at once and does not wait for the decision height.
- If the Bouncer reaches the decision height with the peg hung, it carries on by itself as if the button had been pressed.
- If it reaches the decision height with no peg hung, it trusts the instrument whose arrow or figure is asking for a change (the fooled one) and follows it. That drop will fail.
- [Hold and check] at moment 3 fires the Bouncer's puff jets, which hold it still for five seconds. The jets have one charge, so there is one hold for each Bouncer, and the five seconds do not count against the window.
- "Pause" stands in the band whenever a Bouncer is falling.

On the first play:

| Moment | Bouncer and height | What each instrument shows | [Swing] shows | [Ping twice] shows | The one that was fooled |
|---|---|---|---|---|---|
| 1 | The first Bouncer, to the first choice, at 2,400 m | Camera: a dark round patch in the middle; Beady: not safe 96 (three lamps); Beady's arrow points away. Ping: a flat line; no arrow. Gauge: 2,400, the same as Ping's figure. | The dark patch swings from side to side in step with the Bouncer. The ground round it does not. | Two echoes, both the same flat line. | The camera: the patch is the parachute's own shadow |
| 2 | The second Bouncer, to the second choice, at 3,000 m | Ping: a spike 40 m tall straight below; Ping's arrow points away. Camera: smooth ground with a small pale disc on it; Beady reads the ground as it did in part 2. Gauge: 3,000. | The disc does not swing with the Bouncer; it grows smaller. | The second echo's spike is lower and to one side of the first. | Ping: the echo comes from the Bouncer's own shell, which is falling below it |
| 3 | The second Bouncer, at 300 m on the gauge | Gauge: 300. Ping: 120. Camera: plain ground with nothing to measure by. | Nothing changes. | 120, then 119. | The gauge has drifted, and nothing shows it until [Hold and check] |

At moment 3, [Hold and check] makes the puff jets hold the Bouncer still for five seconds: Ping's figure stops changing, the camera's picture stops growing, and the gauge goes on counting down by half a metre each second, a fall that is not happening.

On a replay (`?set=2`) the fooled instruments change: moment 1 is Ping's echo from the shell; moment 2 is a camera picture that has stuck, which [Swing] shows because nothing on the camera screen swings at all while Ping's dot does; moment 3 is Ping reading 60 against the gauge's 150, and the hold shows the gauge steady at 150 while Ping flickers 60, 150, 60, because a thin layer of blown dust is sending a second echo.

What happens after each choice:

| Moment | The doubt peg hung under | What the Bouncer does | Where it stops |
|---|---|---|---|
| 1 | The fooled instrument | Goes straight down | On the flag |
| 1 | Another instrument | Follows the arrow of the fooled one and drifts aside | 600 metres from the flag, in the direction `layout.js` gives |
| 2 | The fooled instrument | Goes straight down to moment 3 | |
| 2 | Another instrument | Drifts aside, then to moment 3 | 600 metres from the flag unless sent again |
| 3 | The fooled instrument, after or without a hold | Blows up its bags at a true 100 metres; three bounces | On the flag |
| 3 | The other one | Blows up its bags late; one very high bounce and a long roll | 900 metres from the flag |

A Bouncer always lands whole, opens and raises its beacon, wherever it stops. **A Bouncer that stops off its flag is a failed drop.** The mission needs a beacon on each flag, so another Bouncer is sent to the same flag and meets the same moment or moments again, with everything the child found still on the ground strip. The fall between moments plays at twice the speed on a repeat; the windows are never shortened. At the third Bouncer for the same flag, the ground strip lights by itself at the moment, as a picture and without a new sentence.

## Step by step

1. **Five instruction pages** (`pages()`, `seen: 'marslanding.fusion.told'`). Tomas lifts a Bouncer from the rack, in the child's colour, and drops it into a chute.
   - `told-1`. `point()` rings the porthole. Florence W3.4 (a Bouncer goes down first to put a landing beacon on each flag).
   - `told-2`. `point()` rings the three screens in turn. Florence W3.5 (it carries three instruments, and each tells us about the ground in its own way).
   - `told-3`. The first Bouncer falls from 9,000 to 6,000 with the three instruments in step. `point()` rings Ping's figure and the gauge's figure together. Florence W3.6 (while they agree, there is nothing to do).
   - `told-4`, the page that asks the child to try. `point()` rings the lever [Swing]. Florence W3.7 (you can poke the Bouncer from here; pull the lever to make it swing). The page is ready when the child has pulled the lever and seen the whole picture on the camera screen swing once. "Show me" plays a drawn pointer pulling the lever. The clock is stopped during the pages, and Florence's page W3.30 says that from here the Bouncer will not wait, with `point()` on the decision line of the gauge; this is a fifth page, `told-5`.
2. **Moment 1** (`?at=m1`). The fall slows. The warning mark, the red-orange triangle, appears between the camera screen and Ping's screen with two soft notes. Tomas and Zara turn to the child. Florence's sentence W3.8, from the model's data, stands in the band from this second and stays until the child acts: what the camera shows and what Beady says of it with its confidence, what Ping shows, and that they do not agree. There is no "Next"; the window is already running, and its seconds count down beside the decision line.
3. **The child looks into it**, for as long as the window lasts. Four things on the desk can be pressed, in any order and as often as the time allows. None is required. Each of [Swing] and [Ping twice] takes three seconds of the window to play.
   - **[Lay them together]** (W3.9). The ground strip lights. Each instrument's account of the ground straight below is drawn on the same strip in that instrument's own line: the camera's as a dotted outline, Ping's as a solid line, the gauge's as a height mark at the strip's left end. Where two accounts are the same their lines run together; where they differ they part, and the triangle stands in the gap. Florence reports which two agree and which one stands apart (W3.10, by moment). The first press earns `sf-lay`.
   - **[Swing]** (W3.11). The Bouncer swings three times. Each screen shows what the table gives. Florence reports only what moved and what did not (W3.12, by moment). The first use of [Swing] or [Ping twice] during any moment earns `sf-test`.
   - **[Ping twice]** (W3.13). Two pings go out, each drawn as a ring on Ping's screen, and the two echoes are laid one over the other. Florence reports whether they are the same (W3.14, by moment).
   - **The doubt peg** (W3.15 is the name on its rest). It is a plum-coloured wooden peg with a paper tag that carries a question mark. It is carried to a hook by a drag or by two clicks, and can be moved to another hook or back.
4. **[Carry on down]** (W3.16) appears at the right of the band as soon as the peg hangs on a hook, with the turning outline. Florence, before the press, says only which instrument is set aside for now (W3.17, three cases). On the press the screen above the peg dims a little, the Bouncer follows the other two, and the fall goes on.
5. **The landing of the first Bouncer** (`?at=land-1`). The porthole's picture swells: the shell drops away, the bags blow up in the child's colour, the Bouncer bounces and rolls to a stop on the flag or 600 metres from it, opens like a flower, and its beacon mast rises with a blinking teal lamp. Tomas laughs or winces. The distance from the flag stands in figures of metres beside the Bouncer, and half a second later a tick (on the flag) or a cross (off it). Florence reports where it stopped and why, from one result object (W3.18: on the flag after setting the camera aside; off the flag after following Beady's arrow away from a shadow; off the flag because the decision height came with nothing set aside). If the drop failed, [Send another Bouncer] (W3.19) is the only way on: it stands at the right of the band with the turning outline, and moment 1 comes again as the rules above say.
6. **Moment 2** (`?at=m2`), with the second Bouncer to the second choice, runs as steps 2 to 4, with Florence's sentence W3.20 and its own window of 60 seconds.
7. **Moment 3** (`?at=m3`). The triangle appears between Ping's screen and the gauge. Florence's sentence W3.21 (the gauge says 300 and Ping says 120, and the camera cannot help here) stands in the band; the window of 40 seconds is running. Now a fifth control is shown: the button **[Hold and check]** (W3.22) in the band, to the left of the way on. It does not carry the turning outline; nothing does until the peg hangs.
   - If the child presses [Hold and check], the hold of the table plays, and Florence reports the three readings during the hold (W3.23). If the peg is not yet on a hook, this earns `sf-hold`. After the hold the button is not shown again for this Bouncer.
   - If the child hangs the peg without holding, nothing stops them. [Carry on down] appears as before.
8. **The landing of the second Bouncer** (`?at=land-2`), as step 5, with the late bags and the one very high bounce if Ping was set aside or the decision height came with nothing set aside. Florence W3.24, cases: on the flag after a hold; on the flag without a hold, where she reports that the landing was good and that nothing had yet shown which instrument was right; 900 metres off after following the gauge; off the flag after the drift of moment 2. A failed drop is sent again with [Send another Bouncer], from moment 2.
9. **The result** (`?at=result`). The three screens show, in place of live readings, one small picture for each moment: what disagreed, what the child's check showed, and the peg. Under the screens the ground strip shows the basin from above with each Bouncer where it stopped and its flag. There is one row for every Bouncer sent, the failed drops too, each with its distance from the flag in figures and its mark after its picture: a tick on the flag, a cross off it. The rows' short names come from the writer (W3.25, W3.26). Florence W3.27 says which instrument was fooled each time and that it was a different one each time.
10. **Trying again.** [Send two more Bouncers] (W3.28) plays the part again with `set=2`, at ordinary speed, because the moments are new. The first result stays in the record and its Bouncers stay on Mars.
11. **The end** (`?at=end`). In the porthole two teal lamps blink on the basin. Zara puts on her helmet. Zara's bubble W3.29 (the beacons are down; now it is our turn). "Next" goes to Dust Storm.

## Where the words wait, and which press is the next one

| Step | The turning outline is on | Other things that can be pressed |
|---|---|---|
| 3 | Nothing | The four things on the desk, the three hooks |
| 4 | [Carry on down] | The same, and at moment 3 [Hold and check] |
| 5 and 8 | [Send another Bouncer] if the drop failed, otherwise "Next" | |
| 9 | "Next" | [Send two more Bouncers] |

Discovery slips rise at the top; the screens begin at 18 per cent of the height so that a slip never lies over them. The warning triangle is never yellow and never the only sign: the two notes and the faces turning go with it.

## Discoveries

| Id | The exact action | The state required | What the child sees |
|---|---|---|---|
| `sf-lay` (5) | The first press of [Lay them together] | A moment is open | The three accounts on one strip, with the gap marked |
| `sf-test` (5) | The first use of [Swing] or [Ping twice] | A moment is open | What moved and what did not |
| `sf-hold` (10) | [Hold and check] at moment 3 | The peg is not on a hook | Ping steady, the picture still, the gauge still counting |

## What each choice changes

Each Bouncer stays where it stopped for the rest of the game, on the Landing Chart, in the window of Dust Storm, on the ground in Final Descent and in the country of the creative exploration. The part ends with a beacon on each flag, which gives Ping a clear mark to steer by in Dust Storm. The Bouncers of failed drops still blink where they stopped.

## The record

`fusion.set`; for each moment `fusion.m1`, `m2`, `m3`: the checks used in order, whether the strip was laid, the hook chosen, the seconds of the window used, whether the decision height came with nothing set aside, and for `m3` whether the hold came before the peg; `fusion.bouncers` (each one sent: the place, where it stopped, its distance from the flag, failed or not); `fusion.first` (the first result, never replaced).

## Sounds

The chute's thump; the console's hum; Ping's ping and echo, doubled when it is fooled; two soft notes for the triangle; the lever's click and a creak of parachute lines; the peg's wooden tap; the bags' puff, the bounces, the hiss and the beacon's chime.

## The counts expected

`nexts` 5 on the pages and 4 after, `decisions` at least 6 (three pegs, three presses of the way down), `moveOn` 4, `longestWait` 12 seconds (the fall between moments).

## The sample path for `play.mjs`

The pages with "Show me"; at moment 1, [Lay them together], [Swing], the peg under the camera, [Carry on down]; at moment 2, [Ping twice], the peg under Ping, [Carry on down]; at moment 3, [Ping twice], [Hold and check], the peg under the gauge, [Carry on down]; "Next" to the end. With `--careless`: at moment 1 the peg under Ping at once and [Carry on down] (the drop fails), [Send another Bouncer], nothing touched until the decision height (the drop fails), [Send another Bouncer] (the strip lights by itself), the peg under the camera; at moment 3 the peg under Ping without a hold (the drop fails), then again with a hold. With `--again`: [Send two more Bouncers] and the three moments of set 2.

## Names for `?at=`

`told-1` to `told-5`, `m1`, `m2`, `m3` (each with `&strip`, `&swing`, `&ping`, `&peg=cam`, `ping` or `gauge`, and for `m3` `&hold`), `land-1`, `land-2` (with `&off`), `m1&ranout` and `m3&ranout` (the decision height reached with nothing set aside), `result`, `end`. `?set=2`, `?first=A` or `C`.

## Finished when

- `model-check.mjs` reproduces both sets of three moments and every row of the table of choices.
- At every moment, each of [Swing] and [Ping twice] is pictured on all three screens, and the thing that the table says moves can be seen to move in a strip of five pictures.
- The ground strip's three lines can be told apart without colour: dotted, solid and a height mark.
- The peg works by drag and by two clicks, and the camera never moves while it is held.
- Every window runs out as the table says: leave moment 1 untouched and check that at 1,800 metres the Bouncer follows Beady's arrow and the drop fails; leave moment 3 untouched and check that the bags blow up late.
- The seconds left and the decision line can be read at a glance at both screen sizes, and "Pause" stops every screen and dims the picture.
- A failed drop is followed only by [Send another Bouncer]; the third Bouncer for one flag lights the strip by itself.
- The swollen porthole covers no button, and the band's buttons are not shown during a bounce.
- A Bouncer that rolls away is funny and whole, its cross comes after its roll, and Florence's sentence about it reports and blames nobody.
- The three slips are pictured at the moment they appear.
- The play script runs all three paths to the end.

## The three things most likely to go wrong

1. The parachute's shadow on the camera screen does not read as a mystery, or reads as a hole so strongly that the swing does not persuade. The patch must be soft-edged and exactly centred, and during the swing it must move a third of the screen's width.
2. Three screens, a strip, a peg and four controls are too much to take in. At each moment only the two screens that disagree are at full brightness, and the third is slightly dimmed until the child touches something.
3. The numbers 300 and 120 mean little to a child. On Ping's screen and on the gauge the same small outline of a house stands beside the scale at 10 metres, so that both heights can be pictured.
