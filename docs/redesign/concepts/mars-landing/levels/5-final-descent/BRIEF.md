# Part 5: Final Descent

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads is listed in `../../WORDS-NEEDED.md` under the numbers given here and comes from the writer. A name in square brackets is a working name for a button and is not its label. About 9 minutes. Port 9426. Revised on 22 December 2026 to `docs/redesign/MARS-REVISION-BRIEF.md`: the descent is live, the fuel is a figure that falls, each gate has a window of seconds, and a descent that runs short of fuel is called off and flown again.

## What this part is for

Petrel comes down on its engine from 1,000 metres to 30, in real time. Its landing guide, an automatic pilot, flies it to the spot in which Beady's confidence is highest. At three gates the child decides whether to let the guide carry on or to take over, and has a window of seconds to decide. Twice the guide is right, although something looks alarming. The third time the storm has made the landing so late that the sun is low, every pebble throws a long shadow, and Beady, which only ever practised on midday pictures, turns the guide away from good ground towards a shaded slope. The child who looks at Ping's side view sees it and takes over. Every second and every move costs fuel, so a child who takes over for no reason, or who lets the guide fly to the slope and back, can run the fuel down to the landing line; then the descent is called off and flown again. This is the record's "a tense real-time descent with terrain, fuel, confidence and alternative landing options", "intervention should improve safety, not be arbitrary" and "overriding AI without evidence can be as risky as trusting it blindly".

The mistaken machine is Beady, and through Beady the landing guide. The record's "Florence's recommendation" is the guide's heading, which Florence passes on as the guide's. Florence reports Beady's confidence in each spot and what Ping shows under it. She never says whether to take over.

## Place, camera, time and light

- **Above the landing place at 16:20**, which is Pale Pan or Striped Shelf by `storm.aim`. A thin pink haze hangs in the air and the sun is low on the left, small and white.
- **The camera** flies beside Petrel, a little above and behind it, and comes down with it smoothly. Nothing that can be pressed lies in the moving picture: every pressable thing is on the two instrument screens, which are fixed to the screen's left edge, or in Florence's band, except the three ground rings after [Take over], and while those are shown the camera holds still.
- **Petrel** fills the right of the picture, from 58 to 92 per cent of the width and from 10 to 60 per cent of the height, engine bell down, pale blue-white flame below it. Through its bubble window **Zara, Tomas and Noor** can be seen in their helmets, heads at least 6 per cent of the picture's height. During the instruction pages and at the result the picture pushes in on the window so that their heads are at least 11 per cent. It does not push in during the live descent.
- **The ground** fills the left and the bottom of the picture and comes nearer through the part. Above 150 metres the drawn height is pressed together so that the three spots can be told apart; the height figure is always the true height, and the ground comes visibly nearer in every leg. On it are three spots, each 30 metres across:
  - **Spot 1** at the flag: flat, with a slope of 2 degrees and no rock above 10 centimetres. On Striped Shelf it lies on the widest pale stripe.
  - **Spot 2**, 300 metres north: a pale, smooth, pretty patch. It is a hollow filled with fine dust over rocks 70 centimetres high.
  - **Spot 3**, 250 metres east: the foot of a low bank. It is smooth and slopes at 14 degrees.
- **The guide's heading** is shown by a white dashed ring on the ground with a small drawing of Beady's lens on a post beside it, and by a thin white line from Petrel to the ring. It is not a button.
- **Two instrument screens** stand at the left edge: **Beady's reading** from 2 to 24 per cent of the width and 20 to 50 per cent of the height, which shows the three spots from above as Beady's camera sees them, each with Beady's mark, confidence figure and lamps; and **Ping's side view** from 2 to 24 per cent of the width and 54 to 90 per cent of the height, which is dark until it is opened and then shows the ground under one spot from the side, with a small outline of Petrel standing on it at the tilt it would have, the figure of the slope or of the tallest rock, and the 10 degree mark.
- **The fuel** stands at the top right as a figure in per cent, at least 22 pixels high at 1280 by 720, over a bar. A thick white line crosses the bar at 20 per cent, the **landing line**, with a small drawing of Petrel's feet beside it: the fuel below it is what the last thirty metres need. The bar is white above the line and plum below it and is never yellow. When the fuel is within 10 of the line the figure pulses slowly and two soft notes sound once. The short labels of the fuel, the height and the landing line are W5.29 to W5.31.
- **The height** stands beside the fuel as a white figure with a dark edge, the same size, and counts down, with the mission clock under it.
- **The window of a gate** is shown as seconds in figures in the middle of Florence's band, over a thin bar that shortens.
- **The light**: late afternoon, plum shadows. Until the third gate the haze softens every shadow. At the third gate Petrel drops below the haze and the shadows become sharp and long.

## The gates and what each instrument shows

The data are in `basin/descent-model.js`, which must give exactly the answers of `../../reference/descent-model.mjs`. The landing guide always heads for the spot in which Beady's confidence in "safe" is highest, and for the nearest of them if two are equal.

On the first attempt (`?set=1`, long shadows):

| Gate | Height | What looks alarming | Beady on spot 1 | Beady on spot 2 | Beady on spot 3 | The guide heads for | Ping under spot 1, 2, 3 |
|---|---|---|---|---|---|---|---|
| 1 | 800 m | A dust devil wanders across beside spot 1 and off again | Safe 97 | Safe 82 | Not safe 80 | Spot 1 | Flat, 2 degrees; rocks of 70 cm; a slope of 14 degrees |
| 2 | 400 m | Petrel's own shadow crosses spot 1, and Beady's confidence in it drops to 78 for three seconds | Safe 97 (78 while the shadow crosses) | Safe 82 | Not safe 80 | Spot 1 | The same |
| 3 | 150 m | Below the haze every pebble on spot 1 throws a long black shadow | Not safe 96 | Not safe 79 | Safe 98, because the foot of the bank lies wholly in the bank's shade and shows no shadows at all | Spot 3 | The same |

Ping's side view never changes, because the ground has not changed.

On a later attempt the condition that Beady never practised on is different, as the record asks, and gates 1 and 2 are unchanged. With `?set=2`, the storm has left a thin sheet of fresh pale dust over everything: at gate 3 Beady reads all three spots as safe 98 and the guide heads for the nearest to Petrel's drift, which is spot 2. With `?set=3`, dark twisting tracks left by dust devils cross spot 1: at gate 3 Beady reads spot 1 as not safe 95, spot 2 as safe 84 and spot 3 as not safe 80, as it did at gates 1 and 2, and the guide heads for spot 2 (spot 3 added by `basin/ANSWERS.md`, 22 December 2026). The attempts use the sets in the order 1, 2, 3, 1 and so on.

## The rules of the descent

- **Fuel is time.** The fuel starts at 100 per cent and falls by a quarter of one per cent every second the engine burns, whatever Petrel is doing.
- **The legs.** From 1,000 to 800 metres takes 20 seconds, from 800 to 400 takes 40, from 400 to 150 takes 30, and from 150 to 30 takes 30. Sixty metres is reached 22.5 seconds into the last leg.
- **A gate's window.** At each gate Petrel slows and hangs for up to 20 seconds, counted down in figures. The child may decide at once. If the window ends with no decision, the guide carries on by itself to its own heading. [Hover] adds 20 seconds to the window each time it is pressed, at the same quarter of one per cent a second.
- **A move.** Sliding Petrel across to another spot costs 6 per cent, whoever orders it, the guide or the child.
- **The ground alarm.** Petrel does not go below 60 metres unless Ping shows flat ground under it. If Petrel reaches 60 metres over spot 2 or spot 3, the warning triangle stands on Ping's side view, which opens by itself, and Zara climbs back to 150 metres. The climb costs 8 per cent. The third gate's window then opens again, with the guide's heading still on the spot Petrel is over.
- **The landing line.** If the fuel reaches 20 per cent before Petrel is at 30 metres over spot 1, the descent has failed. Zara calls it off, the four climb engines light, and Petrel rises out of the top of the picture and back to the ship. Nobody is in danger: the climb engines have their own fuel.
- **Pause** stands in the band whenever the fuel is falling.
- A descent that lands ends at 30 metres above spot 1 with 20 per cent or more.

Paths that `model-check.mjs` must reproduce, in every set (run with `../../reference/descent-model.mjs` on 22 December 2026; "wait" is the part of each window used):

| What the child does | The result | Fuel at the end | Ground alarms |
|---|---|---|---|
| Lets the guide carry on at gates 1 and 2 after 10 seconds, takes over to spot 1 at gate 3 after 10 seconds | Lands | 62.5 | 0 |
| Lets every window run its 20 seconds, presses [Hover] once at gate 3, then takes over to spot 1 | Lands | 50.0 | 0 |
| Does nothing until the ground alarm, then takes over to spot 1 within 10 seconds | Lands | 26.9 | 1 |
| Does nothing at all | Called off in the second return to gate 3 | 19.3 | 2 |
| Takes over to spot 2 at gate 1, lets the guide carry on at gates 2 and 3, takes over to spot 1 after the alarm | Lands | 23.6 | 1 |
| Takes over to spots 2, 3 and 2 at the three gates, then to spot 1 after the alarm | Lands | 27.4 | 1 |
| Takes over to spot 1 at every gate within 5 seconds | Lands | 66.3 | 0 |

## Step by step

1. **Five instruction pages at 1,000 metres** (`pages()`, `seen: 'marslanding.descent.told'`). The glide wing folds and falls away, and the engine lights with a rumble that swells over one second. The clock and the fuel are stopped during the pages, and the picture is pushed in on the window.
   - `told-1`. `point()` rings the white dashed ring on spot 1 and Beady's lens beside it. Florence W5.1 (Petrel's landing guide flies us to the spot Beady is most confident about, and that heading is the guide's recommendation).
   - `told-2`. `point()` rings Beady's reading, then the dark screen below it. Florence W5.2 (Beady's reading is always on; Ping's side view opens when you ask for it).
   - `told-3`, the page that asks the child to try. `point()` rings spot 2 on Beady's reading. Florence W5.3 (click a spot on Beady's reading to see Ping's side view of the ground under it). The three spots on Beady's reading have yellow rims. The page is ready when the child has opened Ping's side view of any spot. "Show me" plays a drawn pointer clicking spot 2.
   - `told-4`. `point()` rings the fuel figure, then the landing line. Florence W5.4 (the fuel falls every second, and every move to another spot uses more; if it reaches the line before we are down, we go back up and fly the descent again).
   - `told-5`. `point()` rings the seconds in the band. Florence W5.24 (at three gates the guide waits a short time for you: let it carry on, or take over). The page's button is [Begin the descent] (W5.5).
2. **The descent is live** from that press (`?at=live`, with `&t=` seconds). Petrel comes down, the height and the fuel count down, and nothing stops except for "Pause".
3. **Gate 1** (`?at=g1`), at 800 metres. A dust devil crosses beside spot 1; Noor points and Zara's shoulders rise. The window's 20 seconds begin to count. Florence's sentence W5.6 stands in the band from the first second and stays through the window: the height, where the guide is heading and Beady's confidence in that spot. Zara's bubble W5.7 (carry on, or take over: you say).
4. **During every window the child may, in any order:**
   - **Open Ping's side view** of any spot by clicking that spot on Beady's reading. Florence reports what Ping shows under it, with its figure (W5.8, three spots).
   - **[Show both ways]** (W5.9), in the band. For five seconds two lines are drawn from Petrel: the guide's line to the spot it is heading for, with Beady's confidence in that spot at its end, and a line in the child's colour to the spot whose side view the child opened last (spot 1 if none), with Ping's small side view at its end. Under each line stands the fuel it would cost to go that way, in figures. Florence reports the two ends side by side (W5.10). The first press earns `fd-both`.
   - **[Hover]** (W5.25), in the band: twenty more seconds, shown at once on the seconds and paid for at the ordinary rate.
   - **[Let the guide carry on]** (W5.11), in the band. The window ends, Petrel slides to the guide's spot if it is not over it, and goes on down.
   - **[Take over]** (W5.12), in the band. The camera holds still and the three spots on the ground gain yellow rings; the window goes on counting. On a click on one, the line from Petrel swings to it in the child's colour, Ping's side view of it opens by itself, and [Go on down] (W5.13) appears at the right of the band with the turning outline, with [Hand back to the guide] (W5.14) beside it. The child may click another spot first. On [Go on down] the window ends, Petrel slides over to that spot at the cost of a move if it is not the one Petrel is over, and goes on down. From then on the child's spot stands until the next gate, where the guide offers its own heading again. If the window ends after [Take over] with no spot confirmed, the guide carries on.
   - Neither [Let the guide carry on] nor [Take over] carries the turning outline, because neither is more likely than the other.
5. **Gate 2** (`?at=g2`), at 400 metres. Petrel's shadow slides across spot 1 and Beady's confidence in it drops to 78 and comes back to 97. Florence's sentence W5.15 reports the figure dropping and returning, and what crossed the spot. Then as step 4.
6. **Gate 3** (`?at=g3`), at 150 metres. Petrel drops out of the haze. The light sharpens over two seconds and long shadows spring from every pebble. On Beady's reading the three spots' figures count to their new values, and the guide's white line swings from spot 1 to its new heading. Tomas turns sharply to his screen. Florence's sentence W5.16 reports that Beady's confidence in every spot has changed, where the guide is heading now, and what is in this afternoon's light that was in none of Beady's practice pictures. She does not say that Beady is wrong. Then as step 4. Opening Ping's side view of any spot during this window, before the window ends, earns `fd-look`.
7. **Below gate 3.**
   - If Petrel is heading for spot 1, it comes down to 30 metres and the part goes on to the result.
   - If it is heading for spot 2 or spot 3, the ground alarm stops it at 60 metres (`?at=alarm`, with `&over=2` or `3`). Florence's sentence W5.17, two cases: Ping shows a slope of 14 degrees under us; Ping shows rocks of 70 centimetres under the dust. Zara's bubble W5.18 gives the rule and she climbs to 150 metres over six seconds, while the fuel figure drops by 8. The third gate's window opens again as step 4, with [Let the guide carry on] still offered: a child who presses it flies to the alarm a second time.
8. **A descent that is called off** (`?at=calledoff`). The fuel figure reaches 20, three slow falling notes sound, and Zara's bubble W5.19 says that they are at the landing line and going back up. The climb engines light with a deep hum, Petrel rises out of the picture over five seconds, and the ground falls away. A cross stands beside the fuel figure. The picture cuts to the track of the descent from above, with every gate, every move and every climb marked on it and the fuel that each cost in figures. Florence W5.26, from one result object, reports where the fuel went: how many moves, how many climbs after a ground alarm, how many seconds of hovering, and at which gate the guide's heading changed. She blames nobody. [Fly the descent again] (W5.27) is the only way on and carries the turning outline. The next attempt starts at 1,000 metres with 100 per cent, on the next pass, with the next set; Florence says that the conditions are new (W5.23). The mission clock reads 16:20 again, and the game does not say which day it is.
   - On the third attempt and every later one, Ping's side view of the guide's heading opens by itself at gate 3, as a picture and without a new sentence.
9. **The result** (`?at=result`), hanging at 30 metres over spot 1 with the engine low and dust beginning to stir below. The fuel figure stops. The picture pushes in on the window. The whole descent is shown as a dotted track in the child's colour with the three gates marked on it, and any called-off descent beside it as a thin white track with its cross. Three rows appear, one for each gate, each with its evidence first (Beady's confidence in the spot Petrel left the gate heading for, beside Ping's side view of that spot, and the fuel that the gate's choice cost) and its mark after: a tick if Petrel left the gate heading for ground that Ping shows flat, without a move that changed nothing; a dash for a move from flat ground to flat ground or back; a cross if it left heading for ground that brought the alarm. The rows' short names come from the writer (W5.20). A last line shows the fuel left in figures. Florence W5.21, from one result object, in the cases: carried on twice and took over at the third; took over earlier, to spot 2 or spot 3, and what Ping showed there; let the guide carry on at the third and met the ground alarm; took over to spot 1 at every gate. In every case she reports the fuel left, how many descents were called off first, and what changed between the practice pictures and this afternoon. A descent that lands after [Let the guide carry on] at gates 1 and 2 and [Take over] to spot 1 at gate 3 earns `fd-right`.
10. **The end** (`?at=end`). Zara's bubble W5.22 (thirty metres; nearly there). "Next" goes to Touchdown, which begins with the fuel this descent left.
11. **Opening this part again after the landing.** The descent has then been flown in the story. Tomas offers it as a descent on Petrel's practice screen, drawn with thin teal edges round every shape so that it reads as practice, with the next set, and Florence says so (W5.28). A practice descent runs by all the rules above, can be called off, earns discoveries not yet earned in this attempt at the mission, and never replaces the first result in the record or the fuel carried into Touchdown.

## Where the words wait, and which press is the next one

| Step | The turning outline is on | Other things that can be pressed |
|---|---|---|
| The pages | [Begin the descent] on the last page | A spot on Beady's reading, on page 3 |
| A window, before [Take over] | Nothing | The three spots on Beady's reading, [Show both ways], [Hover], [Let the guide carry on], [Take over], "Pause" |
| A window, after [Take over] | [Go on down] once a spot is clicked | The three ground rings, the three spots on Beady's reading, [Hover], [Hand back to the guide], "Pause" |
| Between gates | Nothing | The three spots on Beady's reading, "Pause" |
| 8 | [Fly the descent again] | |
| 9 and 10 | "Next" | |

In the band, from the left: "Pause"; [Show both ways]; [Hover]; the seconds of the window in the middle; [Take over] and [Let the guide carry on] side by side; and the way on at the right. The band is wide enough for these at 1280 by 720 only if Florence's sentence keeps to two lines during a window; the writer is told so, and the builder pictures the fullest band at both sizes. The three ground rings are placed by `layout.js` so that none lies under Petrel, under either screen or in the top left corner at any of the three gates. Discovery slips rise at the top and never over the fuel or the height.

## Discoveries

| Id | The exact action | The state required | What the child sees |
|---|---|---|---|
| `fd-look` (5) | Opening Ping's side view of any spot at gate 3 | During the first window of gate 3 in an attempt, before it ends | The flat ground or the slope, with Petrel's outline on it and its figure |
| `fd-both` (5) | The first press of [Show both ways] | Any window | Two lines with Beady's confidence at one end, Ping's side view at the other and the fuel each would cost |
| `fd-right` (10) | Reaching the result | In this descent: [Let the guide carry on], or a window left to end, at gates 1 and 2, and [Take over] to spot 1 at gate 3 with no ground alarm | A straight track with one turn of the line at gate 3, and three ticks |

## What each choice changes

The track of the descent is drawn on the Landing Chart with a mark at each gate where the child took over, and any called-off descent is drawn beside it. The fuel left, between 20 and about 66 per cent, is carried into Touchdown as its starting figure.

## The record

`descent.attempts` (each descent in order: its set; for each gate the side views opened, whether both ways were shown, the hovers, the seconds of the window used, the choice (`guide`, `own` with the spot, or `ranout`), and the spot Petrel left the gate heading for; the ground alarms; the fuel at the end; `landed` or `calledoff`); `descent.first` (the first attempt, never replaced); `descent.fuel` (the fuel of the landing attempt); `descent.practice` (each practice descent).

## Sounds

The engine's low rumble, a little higher while Petrel hangs at a gate; a soft tick for each of the last five seconds of a window; a soft swish for the dust devil; Beady's chirps as its figures change, three falling notes in a row at gate 3; Ping's ping when a side view opens; a short puff of side jets when Petrel slides; two soft notes for the triangle and for fuel near the line; three slow falling notes and the deep hum of the climb engines when a descent is called off. The music stops at gate 3 and only the engine and the wind are heard from there.

## The counts expected

`nexts` 5 on the pages and 2 after, `decisions` at least 3, `moveOn` 3, `longestWait` 6 seconds (the climb after an alarm); the descent itself is live play and is not a wait.

## The sample path for `play.mjs`

The pages with "Show me"; at gate 1, [Let the guide carry on] after 10 seconds; at gate 2, open spot 1's side view, [Let the guide carry on]; at gate 3, open spot 3's side view, [Show both ways], [Take over], click spot 1, [Go on down]; the result with 62.5 per cent or a little less; "Next". With `--careless`: [Take over] to spot 2 at gate 1; [Let the guide carry on] at gates 2 and 3; the ground alarm; [Take over] to spot 1; the result. With `--passive`: nothing pressed; two ground alarms; called off; [Fly the descent again] with `set=2`, nothing pressed, called off; [Fly the descent again] with `set=3`, Ping's side view opens by itself at gate 3, [Take over] to spot 1. With `--again`: the practice descent after the landing.

## Names for `?at=`

`told-1` to `told-5`, `live` (with `&t=`), `g1`, `g2`, `g3` (each with `&left=` seconds of the window, `&view=1`, `2` or `3`, `&both`, `&own=1`, `2` or `3`), `alarm` (with `&over=2` or `3`), `calledoff`, `result`, `end`. `?set=1`, `2` or `3`, `?aim=A` or `C`, `?fuel=` to start a state with a given figure, `?practice`.

## Finished when

- `model-check.mjs` reproduces the three sets and every row of the table of paths, to one decimal place.
- At gate 3 of the first attempt, spot 1 from above looks rough and dangerous and spot 3 looks smooth and calm, and Ping's side views show the opposite. Both are pictured side by side at both screen sizes for both landing places.
- The fuel, the height and the seconds of the window can each be read at a glance at both screen sizes, and none is yellow.
- A window left alone ends at 0 and the guide carries on; [Hover] adds exactly 20 seconds and costs exactly 5 per cent.
- A child who presses nothing is called off as the table says, and the picture of where the fuel went shows two climbs and one move.
- Being called off is calm: Petrel rises whole, the faces are tense and not frightened, there is no red wash and no siren, and the sentence reports and does not scold.
- The third attempt opens Ping's side view by itself at gate 3.
- The camera holds still whenever the ground rings can be pressed, and "Pause" stops the fuel, the height and the seconds and dims the picture.
- The fullest band (a window after [Take over]) is pictured at both sizes with every button whole and Florence's sentence readable.
- The three slips are pictured at the moment they appear and cover no button and no figure.
- The practice descent cannot be mistaken for the real one.
- The play script runs all four paths to the end.

## The three things most likely to go wrong

1. The long shadows at gate 3 are not striking enough for the child to see why Beady changed. The change of light must be the most dramatic two seconds of the part: every pebble on spot 1 gains a black shadow at least six times its own length.
2. Twenty seconds are too short to read a sentence, look at a side view and decide, and the child feels rushed and not tense. Florence's sentence at a gate is at most 22 words; [Hover] is always in the same place; and the first numbers to measure with children are the window and the cost of a move.
3. The band is crowded during a window. If the fullest band does not fit at 1280 by 720 with every label whole, the builder stops and reports; the builder does not shorten a label or drop a button.
