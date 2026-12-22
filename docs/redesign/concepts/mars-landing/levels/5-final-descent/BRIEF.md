# Part 5: Final Descent

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads is listed in `../../WORDS-NEEDED.md` under the numbers given here and comes from the writer. A name in square brackets is a working name for a button and is not its label. About 8 minutes. Port 9146.

## What this part is for

Petrel comes down on its engine from 1,000 metres to 30. Its landing guide, an automatic pilot, flies it to the spot Beady is most sure about. At three gates the child decides whether to let the guide carry on or to take over. Twice the guide is right, although something looks alarming. The third time the storm has made the landing so late that the sun is low, every pebble throws a long shadow, and Beady, which only ever practised on midday pictures, turns the guide away from good ground towards a shaded slope. The child who looks at Ping's side view sees it and takes over. This is the specification's "intervention should improve safety, not be arbitrary" and "overriding without evidence can be as risky as trusting blindly".

The mistaken machine is Beady, and through Beady the landing guide. Florence reports what Beady says about each spot and what Ping shows under it. She never says whether to take over.

## Place, camera, time and light

- **Above the landing place at 16:20**, which is Pale Pan or Striped Shelf by `storm.aim`. A thin pink haze hangs in the air and the sun is low on the left, small and white.
- **The camera** flies beside Petrel, a little above and behind it, and comes down with it. It moves only between gates and is still whenever anything can be pressed.
- **Petrel** fills the right of the picture, from 58 to 92 per cent of the width and from 10 to 60 per cent of the height, engine bell down, pale blue-white flame below it. Through its bubble window **Zara, Tomas and Dr Amina** can be seen in their helmets, heads at least 5 per cent of the picture's height. At each gate the picture pushes in on the window for the held sentence so that their heads are at least 11 per cent, and pulls back before anything can be pressed.
- **The ground** fills the left and the bottom of the picture and comes nearer through the part. On it are three spots, each 30 metres across:
  - **Spot 1** at the flag: flat, with a slope of 2 degrees and no rock above 10 centimetres. On Striped Shelf it lies on the widest pale stripe.
  - **Spot 2**, 300 metres north: a pale, smooth, pretty patch. It is a hollow filled with fine dust over rocks 70 centimetres high.
  - **Spot 3**, 250 metres east: the foot of a low bank. It is smooth and slopes at 14 degrees.
- **The guide's choice** is shown by a white dashed ring on the ground with a small drawing of Beady's lens on a post beside it, and by a thin white line from Petrel to the ring. It is not a button.
- **Two instrument screens** stand at the left edge: **Beady's reading** from 2 to 24 per cent of the width and 20 to 50 per cent of the height, which shows the three spots from above as Beady's camera sees them, each with Beady's mark and lamps; and **Ping's side view** from 2 to 24 per cent of the width and 54 to 90 per cent of the height, which is dark until it is opened and then shows the ground under one spot from the side, with a small outline of Petrel standing on it at the tilt it would have, and the 10 degree mark.
- **The fuel** is a clear tank on Petrel's side with eight marked parts above a thick line and a hatched part below the line. The hatched part is the fuel the ship's rule keeps back for the landing itself. The tank carries no figures.
- **The height** stands as a white figure with a dark edge at the top right, with the mission clock.
- **The light**: late afternoon, plum shadows. Until the third gate the haze softens every shadow. At the third gate Petrel drops below the haze and the shadows become sharp and long.

## The gates and what each instrument shows

The data are in `basin/descent-model.js`. The landing guide always heads for the spot with the most of Beady's lamps for "safe", and for the nearest of them if two are equal.

On the first play (`?set=1`, long shadows):

| Gate | Height | What looks alarming | Beady on spot 1 | Beady on spot 2 | Beady on spot 3 | The guide heads for | Ping under spot 1, 2, 3 |
|---|---|---|---|---|---|---|---|
| 1 | 800 m | A dust devil wanders across beside spot 1 and off again | Safe, three lamps | Safe, two lamps | Not safe, two lamps | Spot 1 | Flat; bumps of 70 cm; a slope of 14 degrees |
| 2 | 400 m | Petrel's own shadow crosses spot 1, and Beady's lamps for it drop to two for three seconds | Safe, three lamps (two while the shadow crosses) | Safe, two lamps | Not safe, two lamps | Spot 1 | The same |
| 3 | 150 m | Below the haze every pebble on spot 1 throws a long black shadow | Not safe, three lamps | Not safe, two lamps | Safe, three lamps, because the foot of the bank lies wholly in the bank's shade and shows no shadows at all | Spot 3 | The same |

Ping's side view never changes, because the ground has not changed.

On a replay the condition that Beady never practised on is different, and gates 1 and 2 are unchanged. With `?set=2`, the storm has left a thin sheet of fresh pale dust over everything: at gate 3 Beady reads all three spots as safe with three lamps and the guide heads for the nearest to Petrel's drift, which is spot 2. With `?set=3`, dark twisting tracks left by dust devils cross spot 1: at gate 3 Beady reads spot 1 as not safe with three lamps and spot 2 as safe with two, and the guide heads for spot 2.

The rules of the descent:

- Between gates Petrel comes down by itself in about fifteen seconds. At a gate it hangs on the engine's slow setting, which uses none of the eight parts, for as long as the child likes. "Pause" stands in the band whenever Petrel is moving.
- Moving Petrel to another spot uses one of the eight parts, whoever orders it, the guide or the child.
- **The 60 metre rule.** Petrel does not go below 60 metres unless Ping shows flat ground under it. If Petrel reaches 60 metres over spot 2 or spot 3, it hangs there, Ping's side view opens by itself with the warning triangle, and that uses one part. The child then chooses again.
- **The kept-back rule.** If the eight parts are used up, the ship's rule takes over: Petrel flies itself to the flattest ground Ping can find, which is spot 1, on the fuel below the line, and goes on to Touchdown. This cannot be lost, and nobody is in danger at any moment.
- The part always ends at 30 metres above spot 1.

## Step by step

1. **Four instruction pages at 1,000 metres** (`pages()`, `seen: 'marslanding.descent.told'`). The glide wing folds and falls away, and the engine lights with a rumble that swells over one second.
   - `told-1`. `point()` rings the white dashed ring on spot 1 and Beady's lens beside it. Florence W5.1 (Petrel's landing guide flies us to the spot Beady is most sure about).
   - `told-2`. `point()` rings Beady's reading, then the dark screen below it. Florence W5.2 (Beady's reading is always on; Ping's side view opens when you ask for it).
   - `told-3`, the page that asks the child to try. `point()` rings spot 2 on Beady's reading. Florence W5.3 (click a spot on Beady's reading to see Ping's side view of the ground under it). The three spots on Beady's reading have yellow rims. The page is ready when the child has opened Ping's side view of any spot. "Show me" plays a drawn pointer clicking spot 2.
   - `told-4`. `point()` rings the tank. Florence W5.4 (moving to another spot uses one part of the fuel; the part below the line is kept for the landing and cannot be used up). The page's button is [Begin the descent] (W5.5).
2. **Gate 1** (`?at=g1`). Petrel comes down to 800 metres. A dust devil crosses beside spot 1; Dr Amina points and Zara's shoulders rise. The picture pushes in on the window. Held sentence W5.6: Florence reports the height, where the guide is heading and what Beady says of that spot. Zara's bubble W5.7 (carry on, or take over: you say). "Next". The picture pulls back.
3. **At every gate the child may, in any order:**
   - **Open Ping's side view** of any spot by clicking that spot on Beady's reading. Florence reports what Ping shows under it (W5.8, three spots).
   - **[Show both ways]** (W5.9), in the band. For five seconds two lines are drawn from Petrel: the guide's line to the spot it is heading for, with Beady's lamps for that spot at its end, and a line in the child's colour to the spot whose side view the child opened last (spot 1 if none), with Ping's small side view at its end. Florence reports the two ends side by side (W5.10). The first press earns `fd-both`.
   - **[Let the guide carry on]** (W5.11), in the band. Petrel goes on down towards the guide's spot.
   - **[Take over]** (W5.12), in the band. The three spots on the ground gain yellow rings. On a click on one, the line from Petrel swings to it in the child's colour, Ping's side view of it opens by itself, and [Go on down] (W5.13) appears at the right of the band with the turning outline, with [Hand back to the guide] (W5.14) beside it. The child may click another spot first. On [Go on down] Petrel slides over to that spot, the tank loses one part if the spot is not the one Petrel is over, and Petrel goes on down. From then on the child's spot stands until the next gate, where the guide offers its own choice again.
   - Neither [Let the guide carry on] nor [Take over] carries the turning outline, because neither is more likely than the other.
4. **Gate 2** (`?at=g2`), at 400 metres. Petrel's shadow slides across spot 1 and Beady's lamps for it drop to two and come back. Held sentence W5.15: Florence reports the lamps dropping and returning, and what crossed the spot. "Next". Then as step 3.
5. **Gate 3** (`?at=g3`), at 150 metres. Petrel drops out of the haze. The light sharpens over two seconds and long shadows spring from every pebble. On Beady's reading the three spots' marks change, one lamp at a time, and the guide's white line swings from spot 1 to spot 3. Tomas turns sharply to his screen. Held sentence W5.16: Florence reports that Beady's readings have all changed, where the guide is heading now, and that the sun is lower than in any of Beady's practice pictures. She does not say that Beady is wrong. "Next". Then as step 3. Opening Ping's side view of any spot at this gate before pressing [Let the guide carry on] or [Go on down] earns `fd-look`.
6. **Below gate 3.**
   - If Petrel is heading for spot 1, it comes down to 30 metres and the part goes on to the result.
   - If it is heading for spot 2 or spot 3, the 60 metre rule holds it. Held sentence W5.17, two cases: Ping shows a slope of 14 degrees under us; Ping shows rocks of 70 centimetres under the dust. Zara's bubble W5.18 gives the rule. Then as step 3, with [Let the guide carry on] not shown if the guide's spot is the one Petrel is hanging over.
   - If the tank's eight parts are used up, Zara's bubble W5.19 gives the kept-back rule, and Petrel flies itself to spot 1 and down to 30 metres.
7. **The result** (`?at=result`), hanging at 30 metres over spot 1 with the engine low and dust beginning to stir below. The picture shows the whole descent as a dotted track in the child's colour with the three gates marked on it. Three rows appear, one for each gate, each with its evidence first (Beady's lamps for the spot Petrel headed for, beside Ping's side view of that spot) and its mark after. A row has a tick if Petrel left the gate heading for ground that Ping shows flat without a move that changed nothing, and a dash otherwise. The rows' short names come from the writer (W5.20). Florence W5.21, from one result object, in the cases: carried on twice and took over at the third; took over earlier, to spot 2 or spot 3, and what Ping showed there; let the guide carry on at the third and was held at 60 metres; the kept-back rule brought Petrel in. In every case she reports what changed between the practice pictures and this afternoon. The first descent in which the child pressed [Let the guide carry on] at gates 1 and 2 and took over to spot 1 at gate 3 earns `fd-right`.
8. **The end** (`?at=end`). Zara's bubble W5.22 (thirty metres; nearly there). "Next" goes to Touchdown.
9. **Trying again.** The descent itself cannot be flown twice in the story. When this part is opened again from the Landing Chart, Tomas offers it as a descent on Petrel's practice screen, drawn with thin teal edges round every shape so that it reads as practice, with `set` 2 and then 3 and then 1 again, and Florence says that this is practice and that the condition is a new one (W5.23). A practice descent earns discoveries not yet earned and never replaces the first result in the record.

## Where the words wait, and which press is the next one

| Step | The turning outline is on | Other things that can be pressed |
|---|---|---|
| 3, before [Take over] | Nothing | The three spots on Beady's reading, [Show both ways], [Let the guide carry on], [Take over] |
| 3, after [Take over] | [Go on down] once a spot is clicked | The three ground rings, the three spots on Beady's reading, [Hand back to the guide] |
| 7 and 8 | "Next" | |

In the band, from the left: "Pause" while Petrel moves; [Show both ways]; [Take over] and [Let the guide carry on] side by side in the middle; and the way on at the right. The three ground rings are placed by `layout.js` so that none lies under Petrel, under either screen or in the top left corner at any of the three gates. Discovery slips rise at the top.

## Discoveries

| Id | The exact action | The state required | What the child sees |
|---|---|---|---|
| `fd-look` | Opening Ping's side view of any spot at gate 3 | Before [Let the guide carry on] or [Go on down] at that gate | The flat ground or the slope, with Petrel's outline on it |
| `fd-both` | The first press of [Show both ways] | Any gate | Two lines with Beady's lamps at one end and Ping's side view at the other |
| `fd-right` | Reaching the result | In this descent: [Let the guide carry on] at gates 1 and 2, and [Take over] to spot 1 at gate 3 | A straight track with one turn of the line at gate 3 |

## What each choice changes

The track of the descent is drawn on the Landing Chart with a mark at each gate where the child took over. The tank's remaining parts are carried into Touchdown as a picture only; Touchdown uses the fuel below the line.

## The record

`descent.set`; for each gate: the side views opened, whether both ways were shown, the choice (`guide` or `own` with the spot), and the spot Petrel left the gate heading for; `descent.holds` (how many times the 60 metre rule held Petrel); `descent.keptBack` (true if the kept-back rule brought Petrel in); `descent.parts` (parts left); `descent.first` (the first result, never replaced); `descent.practice` (each practice descent).

## Sounds

The engine's low rumble, a little higher at each gate's slow setting; a soft swish for the dust devil; Beady's chirps as its lamps change, three falling notes in a row at gate 3; Ping's ping when a side view opens; a short puff of side jets when Petrel slides; two soft notes for the triangle. The music stops at gate 3 and only the engine and the wind are heard from there.

## The counts expected

`nexts` 4 on the pages and 5 after, `decisions` at least 3, `moveOn` 4, `longestWait` 15 seconds between gates (the one place in the game where a wait longer than 12 seconds is allowed, because the ground coming nearer is the picture).

## The sample path for `play.mjs`

The pages with "Show me"; at gate 1, [Let the guide carry on]; at gate 2, open spot 1's side view, [Let the guide carry on]; at gate 3, open spot 3's side view, [Show both ways], [Take over], click spot 1, [Go on down]; the result; "Next". With `--careless`: [Take over] to spot 2 at gate 1; [Let the guide carry on] at gates 2 and 3; held at 60 metres; [Take over] to spot 1. With `--kept`: take over to another spot at every chance until the tank's eight parts are gone. With `--again`: the practice descent with `set=2`.

## Names for `?at=`

`told-1` to `told-4`, `g1`, `g2`, `g3` (each with `&view=1`, `2` or `3`, `&both`, `&own=1`, `2` or `3`), `hold60` (with `&over=2` or `3`), `kept`, `result`, `end`. `?set=1`, `2` or `3`, `?aim=A` or `C`, `?practice`.

## Finished when

- `model-check.mjs` reproduces the three sets and proves that every path ends at 30 metres over spot 1.
- At gate 3 of the first play, spot 1 from above looks rough and dangerous and spot 3 looks smooth and calm, and Ping's side views show the opposite. Both are pictured side by side at both screen sizes for both landing places.
- The faces in the bubble window meet the sizes given in the wide view and in the pushed-in view.
- The camera is still whenever anything can be pressed.
- The tank reads as a tank of fuel with a kept-back part, carries no figure, and is never yellow.
- Leaving a gate open for five minutes changes nothing.
- A child who takes over at every gate reaches Touchdown by the kept-back rule, and the sentence about it reports and does not scold.
- The three slips are pictured at the moment they appear and cover no button.
- The practice descent cannot be mistaken for the real one.
- The play script runs all four paths to the end.

## The three things most likely to go wrong

1. The long shadows at gate 3 are not striking enough for the child to see why Beady changed. The change of light must be the most dramatic two seconds of the part: every pebble on spot 1 gains a black shadow at least six times its own length.
2. Two buttons of equal weight leave the child with no idea what to do. Zara's bubble at gate 1 says that both are allowed, and Beady's reading with its yellow-rimmed spots is the only other pressable thing in the picture, so the eye goes to the evidence.
3. The pushed-in view of the window and the wide view of the ground fight each other. The push-in happens only during held sentences, takes one second each way, and no button is shown until the wide view is still.
