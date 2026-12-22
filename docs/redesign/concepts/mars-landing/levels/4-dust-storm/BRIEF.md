# Part 4: Dust Storm

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads is listed in `../../WORDS-NEEDED.md` under the numbers given here and comes from the writer. A name in square brackets is a working name for a button and is not its label. About 8 minutes. Port 9145. Revised on 22 December 2026 to `docs/redesign/MARS-REVISION-BRIEF.md`: the glide is one continuous descent in real time, the dust comes on gradually, Beady's confidence is shown in figures, and an approach can fail and is then flown again.

## What this part is for

Petrel leaves the ship and glides down under its wide fabric wing. A wall of dust arrives sooner than expected. The dust makes everything pale and smooth, which is exactly what Beady learned to call safe, so Beady becomes very confident about a rock field, then about ground it could not read at all this morning. The child sees Beady's confidence change for a reason that has nothing to do with the ground, changes who guides Petrel or where it is going, and watches the glide come right. This is the specification's "AI can fail when reality differs from the conditions it learned from" and "the previously highest-confidence option may become the least trustworthy".

The mistaken machine is Beady. Ping sees through dust and finds the beacons that the Bouncers laid. Florence reports what each shows.

The glide is the reason this part can fail and be flown again honestly: a wing costs no fuel, turns gently and can ride the rising air at the storm's edge back up. The record's "switch between sensors, lower reliance on visual classification and reconsider the selected landing zone" are the guide lever's three notches and the click on the other choice.

## Place, camera, time and light

- **Petrel's cabin at 12:40**, under the glide wing, from 6,000 metres down to 1,000.
- **The camera** sits inside the cabin behind and between the two front seats and never moves.
- **The bubble window** fills the picture from 22 to 82 per cent of the width and from 4 to 62 per cent of the height. Through it lies Copper Basin, seen forward and down, with a slightly curved horizon near the window's top, the crates, both flags and both blinking beacons, and every Bouncer where it stopped.
- **Zara** sits in the left seat, from 3 to 20 per cent of the width, and **Tomas** in the right, from 84 to 98 per cent. The seats are turned a little inward, so both are seen in three-quarter view through large clear visors, heads at least 10 per cent of the picture's height and below the corner kept for the map button. Zara holds the two glide bars. They look out while Petrel glides and glance at the child whenever Florence's sentence changes. **Dr Amina** sits behind the camera; her speech bubble rises from the bottom middle of the window with its tail pointing down.
- **The console** runs under the window, from 64 to 96 per cent of the height. On it: **Beady's screen** from 24 to 41 per cent of the width, **the guide lever** from 44 to 56 per cent, and **Ping's screen** from 59 to 76 per cent.
  - Beady's screen shows the basin as Beady sees it, with Beady's mark, confidence figure and lamps beside each of the places it can see. A figure that changes counts up or down to its new value over one second, so that the change is seen.
  - Ping's screen shows the same basin as a plain grey-green picture of bumps and flats that the dust does not change, with each beacon as a bright blinking dot.
  - The guide lever has three notches, each marked with a small drawing: a lens, a lens and a dish together, and a dish. It starts at the middle notch.
- **Three weather pictures** from the ship are clipped above the window at the right, from 60 to 82 per cent of the width and 4 to 15 per cent of the height: the basin from orbit at 12:40, 12:50 and 13:00, each with its time in figures. They are paper cards with a yellow edge and can be opened.
- **In the window**: the place the child is aiming at carries the **aim ring**, a white dashed circle with a small pennant in the child's colour, which is not a button. The first choice and the second choice each carry a yellow ring and can be pressed to aim at them. The glide's track is a dotted line in the child's colour on the ground.
- **The height** stands as a white figure with a dark edge at the window's top middle, at least 22 pixels high at 1280 by 720, and counts down all through the glide, with the mission clock beside it. Under it a thin white scale of the glide from 6,000 to 1,000 metres shows where Petrel is and where the dust will reach the first choice.
- **The light**: a clear salmon sky at the start. As the dust arrives, the part of the basin under it turns milk-tea pink and loses every shadow, and by 1,500 metres the whole window is pale and flat with only the nearest ground showing through. The dust is never yellow or orange, and the window is never a blank: the horizon line, the nearest ridge and the aim ring can always be made out.

## The storm and the rules of the glide

The data are in `basin/glide-model.js`. The storm crosses the basin towards the child's first choice. If the first choice is Striped Shelf the dust comes from the west and covers Crate Flats first; if it is Pale Pan the dust comes from the east and covers Longridge first. The table is written for both, mirrored. "The neighbour" below means Crate Flats or Longridge.

**The glide is live.** From the press of [Begin the glide] at 6,000 metres Petrel sinks 25 metres every second and reaches 1,000 metres 200 seconds later. Nothing waits for the child. The dust thickens gradually between the heights below, never in a jump.

| Height | Seconds into the glide | The dust | What Beady's screen shows | What Ping's screen shows |
|---|---|---|---|---|
| 6,000 m | 0 | None; a pale line on the horizon | Each place as in part 2; Longridge, which part 2 did not ask about: not safe 86 | Bumps at the neighbour, flats at both choices, two beacons |
| 4,500 m | 60 | Over the neighbour | The neighbour: safe, rising from its clear-air figure to 97 over ten seconds. The rest unchanged | Unchanged |
| 3,000 m | 120 | Over the neighbour and the first choice | The first choice: safe 98, whatever it was before. The dust wall's front edge: safe 99 | Unchanged |
| 1,500 m | 180 | Thick over both; thin haze beyond | The same, and Beady's own "highest confidence" marker now stands on the dust wall | Unchanged |
| 1,000 m | 200 | The same | The same | Unchanged |

The three weather pictures show the dust where it is at 12:40 and where it will be when Petrel is at 3,000 metres and at 1,500 metres.

**How the aim ring moves**, worked out every second:

| The aim is | The lever is at | The aim ring |
|---|---|---|
| In clear air | Any notch | Stays on the aim |
| Under dust | The dish (Ping alone) | Is pulled back towards the aim at 50 metres a second and then held there by the beacon |
| Under dust | The lens and the dish (both) | Slides towards the dust wall's front edge at 1,000 metres a minute |
| Under dust | The lens (Beady alone) | Slides towards the dust wall's front edge at 2,000 metres a minute |

- The second choice is in clear air all through the glide. Petrel can still reach it from above 2,000 metres; below that its yellow ring is no longer shown, and Zara says so once (W4.23).
- Wherever the ring slides to is rough ground on Ping's screen. While the ring is off the aim, Ping's screen shows bumps under it with the warning triangle and two soft notes.
- **At 1,000 metres the approach is judged.** If the ring is within 200 metres of the aim, the approach is good. If it is not, the approach has failed: Petrel does not go lower over rough ground.
- "Pause" stands in the band all through the glide.

Some glides that `model-check.mjs` must reproduce, for a first choice under dust from 120 seconds:

| What the child does | Where the ring is at 1,000 m | The approach |
|---|---|---|
| Nothing | 1,333 m off the aim | Fails |
| Lever to Beady alone at the start | 2,667 m off | Fails |
| Lever to Ping at any time before 180 seconds | On the aim | Good |
| Lever to Ping at 185 seconds (the ring is 1,083 m off) | 333 m off | Fails |
| Aim at the second choice at any time above 2,000 m | On the second choice | Good |

On a replay (`?set=2`) the dust intensity and the light differ, as the record asks: the storm is faster and thicker and the sun is lower. The dust reaches the neighbour at 5,000 metres and the first choice at 4,000 metres (80 seconds), the lever at "both" slides the ring as fast as Beady alone, and the window is dimmer and more grey-rose. `?set=3` is the first storm with a thin second band of dust that crosses the second choice between 3,000 and 2,000 metres, so that turning to the second choice needs the dish as well.

## Step by step

1. **Four instruction pages at 6,000 metres in clear air** (`pages()`, `seen: 'marslanding.storm.told'`). Petrel drops away from the ship and the striped wing opens with a soft boom.
   - `told-1`. `point()` rings the aim ring on the first choice, then the two beacons. Florence W4.1 (we are gliding to your first choice; the wing lets us turn and circle without using fuel).
   - `told-2`. `point()` rings Beady's screen, then Ping's. Florence W4.2 (Beady finds the place by how it looks, and Ping finds it by its shape and by the beacon).
   - `told-3`, the page that asks the child to try. `point()` rings the guide lever. Florence W4.3 (this lever chooses who guides Petrel: Beady, both together, or Ping). The page is ready when the child has moved the lever to another notch. "Show me" plays a drawn pointer moving it. The lever is moved by a click on a notch or by a drag. On "Next" the lever returns to the middle notch.
   - `told-4`. Tomas taps the weather pictures; at the edge of the window a pale line has appeared on the horizon. `point()` rings the horizon line, then the height figure. Tomas's bubble W4.4 (that dust was not due until tonight). Florence W4.5 (from here Petrel keeps sinking and nothing waits; you can change the guide or the aim at any time on the way down). The page's button is [Begin the glide] (W4.6). The clock is stopped during the four pages.
2. **The glide** (`?at=glide`, with `&t=` seconds). From the press nothing stops except for "Pause". Petrel sinks, the height counts down, the dust comes on as the table says, and the aim ring moves as the rules say. The glide's track is drawn behind it on the ground.
3. **All through the glide the child may, in any order and as often as they like:**
   - **Open a weather picture.** On a click the card swells to fill the upper middle of the window, clear of both faces, and shrinks back on a second click or a click elsewhere. The pale band of dust is drawn on it with the two flags. Florence reports where the dust is on that card and at what time (W4.9, three cards, two storm directions). The glide goes on behind the card. The first time either of the later two cards is opened earns `ds-sky`.
   - **Move the guide lever.** Florence says who guides now (W4.10, three notches).
   - **Aim at the other choice** by clicking its yellow ring. The aim ring glides across to it over one second and the dotted track bends. The ring that is now the aim is no longer yellow; the other is, while it can still be reached. Florence W4.11 (two cases: now aiming at the first choice, now aiming at the second).
   - **[Compare the two plans]** (W4.12) is shown in the band once the child has moved the lever from the middle notch or changed the aim. On the press two tracks are drawn in the window for five seconds, while the glide goes on: the plan as it stood at the start, a white dotted line to the first choice with the lens and dish drawing at its end, and the plan as it stands now, in the child's colour with its own drawing. Each ends in a small ring where that plan's aim ring would be at 1,000 metres by the rules above, with its distance from the aim in figures. Florence reports where each would end (W4.13, by case). The first press earns `ds-two`.
4. **What Florence and the crew say on the way down.** Each sentence appears in the band at its height and stays until the next one; none stops the glide and none has a "Next".
   - At 4,500 metres (`?at=glide&t=60`): W4.7. Florence reports what Beady's confidence in the neighbour is now and what Ping still shows there, without saying which is right. Dr Amina's bubble W4.8 (she recognises the rocks, or the ridge, that the child saw this morning).
   - At 3,000 metres (`&t=120`): W4.14, from the state at that second, in the cases: the aim is in clear air or held by Ping; the dust has reached the aim, Beady's confidence in it is 98, and the ring has begun to slide.
   - At 1,500 metres (`&t=180`): W4.15, in the cases: the ring is on the aim; the ring is off the aim by a distance she gives in metres, Ping shows rough ground under it, and Beady's own marker is standing on the dust.
   - No sentence tells the child what to change. The turning outline is on nothing during the glide.
5. **At 1,000 metres** the height figure stops.
   - **A good approach** goes on to the result.
   - **A failed approach** (`?at=failed`): the warning triangle stands on Ping's screen, a cross appears beside the height figure half a second after Ping's bumps have been shown under the ring, and Zara's bubble W4.16 gives the crew's rule (we do not go lower over ground that Ping shows as rough). Florence W4.24 reports where the ring ended, in metres from the aim, who was guiding, and what Beady's confidence was in the place the ring slid to. [Fly the approach again] (W4.20) is the only way on and carries the turning outline. Zara rides the rising air at the storm's edge back up; the picture shows one wide circle and the height figure climbing to 4,500 metres over eight seconds; and the glide runs again from 4,500 metres, with the dust over the neighbour as at 60 seconds, the lever and the aim as the child left them, and the failed track kept on the ground as a thin white line with its cross.
   - After two failed approaches, the next glide opens the 13:00 weather picture by itself at 4,500 metres for five seconds, as a picture and without a new sentence.
6. **The result** (`?at=result`). The window shows the whole track from 6,000 metres on the ground below, with every failed track beside it, and Beady's screen and Ping's screen each show two small pictures side by side: the aimed place at the pages and the same place now, Beady's with its two confidence figures. One row appears for each approach flown, each with its evidence first (its track, straight or bent, with the drawing of who was guiding at 1,000 metres and the ring's distance from the aim in figures) and its mark after: a tick for the good approach and a cross for each failed one. The rows' short names come from the writer (W4.18). Florence W4.19, from one result object: what the child changed and at what height, how many approaches failed first, where Petrel is now, and what Beady's confidence in the first choice was at the start and is now. The first good approach in which the child changed the lever or the aim after the dust reached the neighbour earns `ds-adapt`.
7. **Trying again.** [Glide it again] (W4.25) on the result flies the whole glide again from 6,000 metres with `set=2`, and then `set=3`, at ordinary speed, because the storm is a new one. The first result stays in the record. The last good approach is the one that stands.
8. **The end** (`?at=end`). Petrel circles at 1,000 metres in the haze. The mission clock runs forward to 16:20 while the dust thins and the shadows on the ground grow long. Zara's bubble W4.21 (we circled until the thickest dust had gone by). Tomas folds the weather pictures away. Florence W4.22 (the wing comes off now, and the engine takes us down). "Next" goes to Final Descent.

## Where the words wait, and which press is the next one

| Step | The turning outline is on | Other things that can be pressed |
|---|---|---|
| The pages | [Begin the glide] on the last page | The lever on page 3 |
| 2 to 4 | Nothing | The three weather cards, the lever's three notches, the one yellow ring, [Compare the two plans], "Pause" |
| 5, failed | [Fly the approach again] | |
| 6 | "Next" | [Glide it again] |

In the band, from the left: "Pause" while gliding; [Compare the two plans]; and nothing at the right until the glide ends. Discovery slips rise at the top. The yellow rings in the window are placed by `layout.js` so that neither lies in the top left corner, under a weather card or under the height figure; the builder pictures both storm directions to prove it.

## Discoveries

| Id | The exact action | The state required | What the child sees |
|---|---|---|---|
| `ds-sky` (5) | Opening the 12:50 or the 13:00 weather picture for the first time | During a glide or its pages | The dust band drawn over the flags at a later time |
| `ds-two` (5) | The first press of [Compare the two plans] | The lever or the aim differs from the start | Two tracks and where each ends, in metres from the aim |
| `ds-adapt` (10) | The first good approach | In that glide the child changed the lever or the aim after the dust reached the neighbour | The track straight where the other plan's would bend, and a tick |

## What each choice changes

The aim at the end is where Petrel lands: `A` or `C`. The track of the glide, with a small mark at each change, is drawn on the Landing Chart. Whether the child stayed with the first choice or turned to the second decides how far the landing is from the crates.

## The record

`storm.dir` (`west` or `east`); `storm.set`; for each approach: every change of the lever and the aim with its height, the cards opened, whether the plans were compared, the ring's distance from the aim at 1,000 metres, good or failed; `storm.first` (the first result, never replaced); `storm.aim` (`A` or `C`); `storm.failed` (how many approaches failed).

## Sounds

The wing's boom and its steady kite hum; the lever's three clicks; fine dust on the window like light rain, growing; Beady's happy chirp when it calls the dust safe, which should sound a little too pleased; Ping's steady ping on the beacon; two soft notes for the triangle; a long creak in the circle.

## The counts expected

`nexts` 4 on the pages and 2 after, `decisions` at least 1 (a change of the lever or the aim), `moveOn` 3, `longestWait` 8 seconds (the climb before a second approach); the glide itself is 200 seconds of live play and is not a wait.

## The sample path for `play.mjs`

With `?first=C`: the pages with "Show me"; [Begin the glide]; at 5,000 metres open the 12:50 card; at 2,800 metres (the ring has begun to slide) move the lever to the dish; [Compare the two plans]; a good approach; the result; "Next". With `--careless`: [Begin the glide] and nothing else; the approach fails; [Fly the approach again] and nothing else; it fails again; [Fly the approach again], the 13:00 card opens by itself, the lever to the dish; a good approach. With `--again` and `?first=A`: [Glide it again] with `set=2`, and at 5,500 metres aim at the second choice and leave the lever alone.

## Names for `?at=`

`told-1` to `told-4`, `glide` (with `&t=` seconds from 0 to 200, `&lever=beady`, `both` or `ping`, `&leverAt=` seconds, `&aim=first` or `second`, `&card=1`, `2` or `3`, `&compare`), `failed`, `climb`, `result`, `end`. `?first=A` or `C`, `?set=1`, `2` or `3`.

## Finished when

- `model-check.mjs` reproduces both mirrored tables, the table of glides and the three sets.
- The glide is pictured at 0, 60, 120, 180 and 200 seconds for both storm directions, at each of the three notches and both aims, at both screen sizes: Beady's confidence figures and marker are as the table says, and Ping's screen is the same in every one.
- A strip of pictures one second apart from 55 to 70 seconds and from 115 to 130 seconds shows the dust coming on gradually and Beady's figure counting up, with no jump.
- The height figure and the seconds can be read at a glance; "Pause" stops the glide and dims the picture.
- In the thickest dust the horizon, the nearest ridge, the aim ring, both faces and every word can still be made out, and nothing in the window reads as yellow except the one ring that can be pressed.
- The lever works by a click on a notch and by a drag, and the camera never moves while it is held.
- An opened weather card covers neither face, neither screen, the lever nor the band.
- A child who never touches anything fails two approaches, is shown the 13:00 picture by itself on the third, and can then finish; every failed track stays on the ground with its cross, and no sentence scolds.
- The three slips are pictured at the moment they appear.
- The play script runs all three paths to the end.

## The three things most likely to go wrong

1. The dust makes a dull, empty picture. Keep the nearest ground and the cabin sharp and warm, let the dust move in soft block-shaped billows, and let fine streaks cross the window.
2. The child cannot tell that Beady's confidence changed. When a place's reading changes on Beady's screen, its figure counts to the new value, its lamps click on one at a time with Beady's chirp, and the place's earlier figure stays for two seconds as a faint copy beside the new one.
3. The aim ring's slide is too small to see from 3,000 metres, or 200 seconds feel empty. A slide of 1,000 metres must cross at least 8 per cent of the window's width at 3,000 metres; `layout.js` places the camera's look so that it does. Something changes in the window at least every ten seconds: a billow, a streak, a figure counting, a face turning.
