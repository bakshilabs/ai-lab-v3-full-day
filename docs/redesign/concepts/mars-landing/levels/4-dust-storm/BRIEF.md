# Part 4: Dust Storm

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads is listed in `../../WORDS-NEEDED.md` under the numbers given here and comes from the writer. A name in square brackets is a working name for a button and is not its label. About 8 minutes. Port 9145.

## What this part is for

Petrel leaves the ship and glides down under its wide fabric wing. A wall of dust arrives sooner than expected. The dust makes everything pale and smooth, which is exactly what Beady learned to call safe, so Beady becomes very sure about a rock field, then about ground it could not read at all this morning. The child sees Beady's lamps change for a reason that has nothing to do with the ground, changes who guides Petrel or where it is going, and watches the glide come right. This is the specification's "AI can fail when reality differs from the conditions it learned from" and "the previously highest-confidence option may become the least trustworthy".

The mistaken machine is Beady. Ping sees through dust and finds the beacons that the Bouncers laid. Florence reports what each shows.

The glide is the reason this part can be changed and tested honestly: a wing costs no fuel, turns gently and can circle.

## Place, camera, time and light

- **Petrel's cabin at 12:40**, under the glide wing, from 6,000 metres down to 1,000.
- **The camera** sits inside the cabin behind and between the two front seats and never moves.
- **The bubble window** fills the picture from 22 to 82 per cent of the width and from 4 to 62 per cent of the height. Through it lies Copper Basin, seen forward and down, with a slightly curved horizon near the window's top, the crates, both flags and both blinking beacons, and every Bouncer where it stopped.
- **Zara** sits in the left seat, from 3 to 20 per cent of the width, and **Tomas** in the right, from 84 to 98 per cent. The seats are turned a little inward, so both are seen in three-quarter view through large clear visors, heads at least 10 per cent of the picture's height and below the corner kept for the map button. Zara holds the two glide bars. They look out while Petrel glides and turn to the child at each stage. **Dr Amina** sits behind the camera; her speech bubble rises from the bottom middle of the window with its tail pointing down.
- **The console** runs under the window, from 64 to 96 per cent of the height. On it: **Beady's screen** from 24 to 41 per cent of the width, **the guide lever** from 44 to 56 per cent, and **Ping's screen** from 59 to 76 per cent.
  - Beady's screen shows the basin as Beady sees it, with Beady's mark and lamps beside each of the places it can see.
  - Ping's screen shows the same basin as a plain grey-green picture of bumps and flats that the dust does not change, with each beacon as a bright blinking dot.
  - The guide lever has three notches, each marked with a small drawing: a lens, a lens and a dish together, and a dish. It starts at the middle notch.
- **Three weather pictures** from the ship are clipped above the window at the right, from 60 to 82 per cent of the width and 4 to 15 per cent of the height: the basin from orbit at 12:40, 12:50 and 13:00, each with its time in figures. They are paper cards with a yellow edge and can be opened.
- **In the window**: the place the child is aiming at carries the **aim ring**, a white dashed circle with a small pennant in the child's colour, which is not a button. The first choice and the second choice each carry a yellow ring and can be pressed to aim at them. The glide's track is a dotted line in the child's colour on the ground.
- **The height** stands as a white figure with a dark edge at the window's top middle, and the mission clock beside it.
- **The light**: a clear salmon sky at the start. As the dust arrives, the part of the basin under it turns milk-tea pink and loses every shadow, and by the last stage the whole window is pale and flat with only the nearest ground showing through. The dust is never yellow or orange, and the window is never a blank: the horizon line, the nearest ridge and the aim ring can always be made out.

## The storm and the rules of the glide

The data are in `basin/glide-model.js`. The storm crosses the basin towards the child's first choice. If the first choice is Striped Shelf the dust comes from the west and covers Crate Flats first; if it is Pale Pan the dust comes from the east and covers Longridge first. The table is written for both, mirrored. "The neighbour" below means Crate Flats or Longridge.

| Stage | Height at its start | The dust | What Beady's screen shows | What Ping's screen shows |
|---|---|---|---|---|
| Pages | 6,000 m | None | Each place as in part 2; Longridge, which part 2 did not ask about: not safe, two lamps | Bumps at the neighbour, flats at both choices, two beacons |
| 1 | 4,500 m | Over the neighbour | The neighbour: safe, three lamps. The rest unchanged | Unchanged |
| 2 | 3,000 m | Over the neighbour and the first choice | The first choice: safe, three lamps, whatever it was before. The dust wall's front edge: safe, three lamps | Unchanged |
| 3 | 1,500 m | Thick over both; thin haze beyond | The same, and Beady's own "safest ground" marker now stands on the dust wall | Unchanged |

The three weather pictures show the dust where it is at 12:40 and where it will be at the starts of stages 2 and 3.

Where the aim ring ends a glide, judged by the dust at the stage it arrives at:

| The aim is | The lever is at | The aim ring |
|---|---|---|
| In clear air | Any notch | Stays on the aim |
| Under dust | The dish (Ping alone) | Stays on the aim, held by the beacon |
| Under dust | The lens and the dish (both) | Slides 1,000 metres towards the dust wall's front edge |
| Under dust | The lens (Beady alone) | Slides 2,000 metres towards the dust wall's front edge |

The second choice is in clear air at every stage. Wherever the ring slides to is rough ground on Ping's screen. Petrel does not go below 1,000 metres unless its ring is over ground that Ping shows as flat: if stage 3 ends with the ring off the aim, Zara turns Petrel in one wide circle, which climbs nothing and costs nothing, and stage 3 is glided again. "Pause" stands in the band while Petrel glides.

## Step by step

1. **Four instruction pages at 6,000 metres in clear air** (`pages()`, `seen: 'marslanding.storm.told'`). Petrel drops away from the ship and the striped wing opens with a soft boom.
   - `told-1`. `point()` rings the aim ring on the first choice, then the two beacons. Florence W4.1 (we are gliding to your first choice; the wing lets us turn and circle without using fuel).
   - `told-2`. `point()` rings Beady's screen, then Ping's. Florence W4.2 (Beady finds the place by how it looks, and Ping finds it by its shape and by the beacon).
   - `told-3`, the page that asks the child to try. `point()` rings the guide lever. Florence W4.3 (this lever chooses who guides Petrel: Beady, both together, or Ping). The page is ready when the child has moved the lever to another notch. "Show me" plays a drawn pointer moving it. The lever is moved by a click on a notch or by a drag. On "Next" the lever returns to the middle notch.
   - `told-4`. Tomas taps the weather pictures; at the edge of the window a pale line has appeared on the horizon. `point()` rings the horizon line. Tomas's bubble W4.4 (that dust was not due until tonight). Florence W4.5 (you can change the guide or the aim at any time, and then glide on). The page's button is [Glide on] (W4.6).
2. **Stage 1** (`?at=s1`). Petrel has glided to 4,500 metres. The dust lies over the neighbour, and on Beady's screen the neighbour's mark has changed to safe with three lamps. Held sentence W4.7: Florence reports what Beady says now about the neighbour and what Ping still shows there, without saying which is right. Dr Amina's bubble W4.8 (she recognises the rocks, or the ridge, that the child saw this morning). "Next".
3. **At every stage the child may, in any order:**
   - **Open a weather picture.** On a click the card swells to fill the upper middle of the window, clear of both faces, and shrinks back on a second click or a click elsewhere. The pale band of dust is drawn on it with the two flags. Florence reports where the dust is on that card and at what time (W4.9, three cards, two storm directions). The first time either of the later two cards is opened earns `ds-sky`.
   - **Move the guide lever.** Florence says who guides now (W4.10, three notches).
   - **Aim at the other choice** by clicking its yellow ring. The aim ring glides across to it over one second and the dotted track bends. The ring that is now the aim is no longer yellow; the other is. Florence W4.11 (two cases: now aiming at the first choice, now aiming at the second).
   - **[Compare the two plans]** (W4.12) is shown in the band once the child has moved the lever from the middle notch or changed the aim. On the press two tracks are drawn in the window for five seconds: the plan as it stood at the start, a white dotted line to the first choice with the lens and dish drawing at its end, and the plan as it stands now, in the child's colour with its own drawing. Each ends in a small ring where that plan's aim ring would be at 1,000 metres by the table above. Florence reports where each would end (W4.13, by case). The first press earns `ds-two`.
4. **[Glide on]** stands at the right of the band with the turning outline. On the press Petrel glides down 1,500 metres over eight seconds. The dust in the window thickens to the next stage's amount, the aim ring stays or slides as the table says, and the dotted track is drawn behind it. If the ring slides, Beady's screen shows Beady's marker pulling it, and Ping's screen shows bumps coming under the ring with the warning triangle and two soft notes.
5. **Stage 2** (`?at=s2`). Held sentence W4.14, from one result object, in the cases: the ring stayed on the aim; the ring slid and Ping shows rough ground under it. In the second case Florence also reports what Beady's marker is standing on (the dust). "Next". The child may change anything as in step 3.
6. **Stage 3** (`?at=s3`), as stage 2, with held sentence W4.15.
7. **The last glide to 1,000 metres.** If the ring is on the aim, the part goes on to the result. If it is not, Zara's bubble W4.16 (we do not go lower until Ping shows flat ground under us), Petrel turns one wide circle over six seconds, and stage 3 opens again with everything as the child left it; a repeat of the glide plays at twice the speed and Florence says so (W4.17).
8. **The result** (`?at=result`). The window shows the whole track from 6,000 metres on the ground below, and Beady's screen and Ping's screen each show two small pictures side by side: the aimed place at the pages and the same place now. Three rows appear, one for each of the three glides after the pages (to 3,000 metres, to 1,500 metres and to 1,000 metres), each with its evidence first (a piece of the track, straight or bent, with the drawing of who was guiding) and its mark after: a tick where the ring ended the stage on the aim, a dash where it slid. The rows' short names come from the writer (W4.18). Florence W4.19, from one result object: what the child changed and at which stage, where Petrel is now, and what Beady's lamps said about the first choice at the start and say now. The first time a glide that arrives at stage 2, at stage 3 or at 1,000 metres ends with the ring on the aim, after the child changed the lever or the aim at stage 1 or later, earns `ds-adapt`.
9. **Trying again.** [Glide it again] (W4.20) starts again at stage 1 with the lever at the middle notch and the aim on the first choice. In the story Zara circles up on the rising warm air at the edge of the storm, which a glider can do; the picture shows the height figure climbing during one wide circle. The first result stays in the record and is shown as a thin white track beside the new one. The child may glide again without limit, and the last glide is the one that stands.
10. **The end** (`?at=end`). Petrel circles at 1,000 metres in the haze. The mission clock runs forward to 16:20 while the dust thins and the shadows on the ground grow long. Zara's bubble W4.21 (we circled until the thickest dust had gone by). Tomas folds the weather pictures away. Florence W4.22 (the wing comes off now, and the engine takes us down). "Next" goes to Final Descent.

## Where the words wait, and which press is the next one

| Step | The turning outline is on | Other things that can be pressed |
|---|---|---|
| 3 | [Glide on] | The three weather cards, the lever's three notches, the one yellow ring, [Compare the two plans] |
| 7 | "Next" after the circle | |
| 8 | "Next" | [Glide it again] |

In the band, from the left: "Pause" while gliding; [Compare the two plans]; and [Glide on] at the right. Discovery slips rise at the top. The yellow rings in the window are placed by `layout.js` so that neither lies in the top left corner, under a weather card or under the height figure; the builder pictures both storm directions to prove it.

## Discoveries

| Id | The exact action | The state required | What the child sees |
|---|---|---|---|
| `ds-sky` | Opening the 12:50 or the 13:00 weather picture for the first time | Any stage | The dust band drawn over the flags at a later time |
| `ds-two` | The first press of [Compare the two plans] | The lever or the aim differs from the start | Two tracks and where each ends |
| `ds-adapt` | The first glide arriving at stage 2, at stage 3 or at 1,000 metres that ends with the ring on the aim | The child changed the lever or the aim at stage 1 or later in this glide | The track straight where the other plan's would bend |

## What each choice changes

The aim at the end is where Petrel lands: `A` or `C`. The track of the glide, with a small mark at each change, is drawn on the Landing Chart. Whether the child stayed with the first choice or turned to the second decides how far the landing is from the crates.

## The record

`storm.dir` (`west` or `east`); for each glide, for each stage: the lever, the aim, the cards opened, whether the plans were compared, where the ring ended; `storm.first` (the first result, never replaced); `storm.aim` (`A` or `C`); `storm.circles` (how many times stage 3 was glided again).

## Sounds

The wing's boom and its steady kite hum; the lever's three clicks; fine dust on the window like light rain, growing; Beady's happy chirp when it calls the dust safe, which should sound a little too pleased; Ping's steady ping on the beacon; two soft notes for the triangle; a long creak in the circle.

## The counts expected

`nexts` 4 on the pages and 4 after, `decisions` at least 4 (three presses of [Glide on] and at least one change), `moveOn` 4, `longestWait` 8 seconds.

## The sample path for `play.mjs`

With `?first=C`: the pages with "Show me"; at stage 1, open the 12:50 card, [Glide on]; at stage 2 (the ring has slid), move the lever to the dish, [Compare the two plans], [Glide on]; at stage 3, [Glide on]; the result; "Next". With `--careless`: [Glide on] three times without touching anything, the circle, then the lever to the dish and [Glide on]. With `--again` and `?first=A`: [Glide it again], and at stage 1 aim at the second choice and leave the lever alone.

## Names for `?at=`

`told-1` to `told-4`, `s1`, `s2`, `s3` (each with `&lever=beady`, `both` or `ping`, `&aim=first` or `second`, `&card=1`, `2` or `3`, `&compare`), `circle`, `result`, `end`. `?first=A` or `C`.

## Finished when

- `model-check.mjs` reproduces both mirrored tables.
- Each stage is pictured for both storm directions, at each of the three notches and both aims, at both screen sizes: Beady's lamps and marker are as the table says, and Ping's screen is the same in every one.
- In the thickest dust the horizon, the nearest ridge, the aim ring, both faces and every word can still be made out, and nothing in the window reads as yellow except the one ring that can be pressed.
- The lever works by a click on a notch and by a drag, and the camera never moves while it is held.
- An opened weather card covers neither face, neither screen, the lever nor the band.
- A child who never touches anything reaches the result by way of the circle, with nothing lost and nobody scolded.
- The three slips are pictured at the moment they appear.
- The play script runs all three paths to the end.

## The three things most likely to go wrong

1. The dust makes a dull, empty picture. Keep the nearest ground and the cabin sharp and warm, let the dust move in soft block-shaped billows, and let fine streaks cross the window.
2. The child cannot tell that Beady's lamps changed. When a place's reading changes on Beady's screen, its lamps click on one at a time with Beady's chirp, and the place's earlier reading stays for two seconds as a faint copy beside the new one.
3. The aim ring's slide is too small to see from 3,000 metres. A slide of 1,000 metres must cross at least 8 per cent of the window's width at stage 2; `layout.js` places the camera's look so that it does.
