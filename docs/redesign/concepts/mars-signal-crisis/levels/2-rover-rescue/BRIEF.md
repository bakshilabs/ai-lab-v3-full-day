# Level 2: "Rover Rescue"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads comes from the writer's file; this brief names each by its number in `../../WORDS-NEEDED.md` and says what it must say. About 8 minutes. Port 9483.

## What this level is for

The child stops two rovers from obeying false orders, and learns three things by doing them. Two orders can look equally official, and only where each came from tells them apart. Cancelling every order is not safe either, because the rover then does nothing and its real job is not done. And a message takes time to arrive, so a plan has to fit where the rover will be when the message gets there, not where it is now. Part 2: "Check source identity, compare with trusted mission data and intercept or override before the rover reaches danger."

Nobody rides on either rover.

**Revised on 22 December 2026: this level runs in real time and its rounds can be failed, as Part 2's record asks ("intercept or override before the rover reaches danger"; "acting too slowly is risky, but blocking every command can strand the rover"). This section wins over any older sentence below.**

- **There is no "Pause".** From the moment play begins in a round the rover rolls and does not wait while the child reads. It is held only while an instruction page or a held sentence is on the screen.
- **The hazard** is the soft sand: at C3 on the old canyon track and at D8 in the dune cut. A rover that reaches it sinks to its axles and stops with its tilt lamp lit. That is the rover reaching danger, and the round is failed.
- **A stranded rover** is the other failure: a rover left standing with no order it can carry out, so that its load does not arrive (both orders cancelled in round one; "stop and wait" in round two).
- **A failed round** shows its evidence strip as before, then the writer's sentence that names the failure (W2.25 for the sand, W2.26 for a stranded rover), then a cross. Idris tows the rover back to the start of the road, and the only button is W2.13, which runs the road again. "Next" (or "Finish") is shown only after a run that ends with a tick or a dash, or after the third failed run of that round, so that every child can go on.
- **The marks are now:** round one, a tick when the lens arrived by the ridge road without a turn back, a dash when Pebble took the wrong track and was turned back before the sand, and a cross for the sand or for a stranded Pebble. Round two, a tick when Tumble came back from the cut and took the marked road, and a cross for the sand or for a stranded Tumble. The lost first message is still never the child's failure.
- **A digital readout on the road strip**, which only tells, counts the posts left before the hazard on the rover's present road, in figures, and is hidden when the rover is on the safe road.

## Place, camera, time and light

- **Out on the plain at 16:10**, low sun from the left, long shadows, dust hanging behind wheels. The far cliffs and two masts are on the horizon.
- **The camera** is in the passenger seat of the chase buggy, which follows a few lengths behind the rover and keeps pace with it. The camera moves only with the buggy, along the road, and never while the child holds anything.
- **Idris** drives, at the left edge of the picture, in profile, at least 300 pixels tall, between x 0 and 240. His face shows through his clear visor.
- **The rover** rolls ahead in the middle of the picture, seen from behind and a little to one side, its body between x 560 and 900 and y 150 and 400. **The board on its back** is 240 pixels wide and 150 tall, at x 610 to 850 and y 180 to 330, and shows its two order cards side by side, each 110 by 130, each on a yellow plate. The rover's camera eyes look back at the buggy now and then.
- **The road ahead** is at the right, between x 900 and 1264: numbered marker posts, each with its figure on a white board large enough to read, the fork with a signpost, and the first posts of both branches. In round one the ridge road climbs to the left into sunlight and the old canyon track drops to the right into shadow. In round two the marked road goes on and the dune cut drops to the left.
- **The route history strip** is a strip of pale paper that opens at x 300 to 1000 and y 100 to 170 when an order card is clicked, and nowhere else: a chain of up to five small pictures of places, each with its name and its digital time. One strip at a time.
- **The dashboard** fills the bottom of the picture from y 400. From left to right on it:
  - **the route sheet**, Idris's clipboard, at x 260 to 430, on a yellow plate. A click enlarges it at x 20 to 330 and y 100 to 390, over Idris, and a second click puts it back. It is a small drawn map of today's roads with a bar across any road that is closed, and one line for each rover with a picture of its load, its destination and its road;
  - **the cancel stamp** on a yellow plate at (520, 465);
  - in round two, **three plan cards** on yellow plates at (640, 465), (760, 465) and (880, 465), each a picture with a few words: the rover taking the marked road at the fork; the rover stopping, turning round and coming back to the fork; the rover stopping and waiting;
  - **the send button** (W2.6) at (1040, 465);
  - **the Kite lamp** at (1160, 440), which only tells: a small picture of the sky with Kite's dot, and words that say whether Kite is overhead;
  - **the road strip** along the top edge of the dashboard, from x 600 to 1264 at y 400 to 430, which only tells: the posts as dots with figures, the fork and both branches, a small rover that moves with the real one, and the arrival ring.
- **The arrival ring** is a white dashed ring with a small bead in it. It shows, on the road strip and on the real road where that is in view, where the rover will be when a message sent now would arrive. It is never yellow and never teal.

## The numbers

Everything is decided by `ridge/rover-model.js`. A rover obeys the newest order on its board that carries the crest. After any message from the buggy it finishes what it was told and then waits at the next safe place for a person's go, which Idris gives with the buggy's horn.

**Round one, Pebble on the ridge road.**
- Posts 1 to 10; the fork is at post 10. On the old canyon track the posts are C1 to C4; the sand is soft at C3; the rockfall is beyond C4.
- Pebble is at post 2 when play begins and moves one post every 6 seconds.
- A message by the ground beam takes 12 seconds, which is two posts.
- Order A: take the old canyon track to the Cliff Station. Crest, heading "from the Signal House", 14:30, an urgent band. Route history: Canyon Mast's sky bowl with a question mark 14:30, Crater Mast 14:33, Rover Garage 14:34.
- Order B: take the ridge road to the Cliff Station. Crest, the same heading, 13:50, no band. Route history: Signal House 13:50, Crater Mast 13:51, Rover Garage 13:52.
- The route sheet: Pebble carries a spare lens to the Cliff Station by the ridge road; the old canyon track has a bar across it.

**Round two, Tumble on the north road.**
- Posts 1 to 10; the fork is at post 10. In the dune cut the posts are D1 to D8; the sand is soft at D8.
- Tumble is at post 4 when play begins and moves one post every 5 seconds.
- The first message the child sends in this round is always lost: a dust gust knocks North Mast's road dish as the bead reaches it. From then on the ground beam is down.
- Kite is overhead from the moment Tumble reaches post 8. A message by Kite takes 15 seconds, which is three posts, so no message can reach Tumble before D1.
- Order C: take the dune cut to the Ice Well. Order D: take the marked road to the Ice Well. **The two cards are alike in every part of their look**: crest, heading, the Signal House's style of order number, no band. C is timed 15:58 and D 15:40. Route history of C: Far Mast's sky bowl with a question mark 15:58, Ice Well 15:59, North Mast 16:00. Route history of D: Signal House 15:40, North Mast 15:42.
- The route sheet: Tumble carries filters to the Ice Well by the marked road; the dune cut is marked as soft sand.

**Results that must come out** (proved by `ridge/model-check.mjs`):
- Round one. A stamped and sent while Pebble is at post 7 or earlier: Pebble takes the ridge road and the lens arrives. A stamped and sent later: Pebble is on the canyon track when the message arrives, shows its question mark at once, and comes back when told. B stamped: Pebble follows A and stops itself at C3. Both stamped: Pebble stops where it is and the lens does not arrive. Nothing sent: Pebble follows A and stops itself at C3.
- Round two. Whatever is sent first is lost. The plan "come back to the fork", sent by Kite while Tumble is at D5 or earlier, turns Tumble round before D8 and it ends on the marked road. That gives the child at least 35 seconds after Kite rises. The plan "take the marked road at the fork", sent by Kite, always arrives after the fork, and Tumble shows its question mark and waits. The plan "stop and wait" leaves Tumble standing in the cut. Nothing sent: Tumble stops itself at D8.

## Step by step

### Round one: Pebble

1. **Three instruction pages** (`pages()`, `seen: 'marssignal.rover.told'`). The buggy is already rolling behind Pebble, which is held at post 2 while the pages show.
   - Page `told-1`. Idris's bubble (W2.1): it must say who he is, that this is Pebble, and that nobody rides on it. Florence (W2.2): it must say that Pebble is carrying a lens to the Cliff Station and that it has two orders on its board.
   - Page `told-2`. `point()` rings the board. Florence (W2.3): it must say that a rover obeys the newest order that carries the crest, and that a click on an order shows where it came from.
   - Page `try` (`tryIt`). `point()` rings the stamp. Florence (W2.4): it must say that the stamp cancels an order, that it is dragged onto a card or clicked and then the card is clicked, and that nothing reaches Pebble until the message is sent. "Show me" plays a drawn pointer that stamps a card and lifts the stamp off again. The page's button is "Next".
2. **Play begins.** Pebble rolls, in real time. Florence (W2.7), the standing instruction: it must say that the message takes time to reach Pebble and that the ring on the road shows where Pebble will be when it arrives.
3. **Looking.** A click on an order card opens its route history strip; a click on the route sheet enlarges it. Each stays until the child clicks something else. The first time the child has opened both route histories, Florence says once (W2.8): it must say where each order entered the network, and nothing about which to cancel.
4. **Stamping and sending.** The stamp can go on either card or on both; a stamped card shows a bold line through it in outline, and a click on the line lifts it off. This is a decision. The send button is yellow once a card is stamped. A press sends a bead in the child's colour: it leaves the dashboard aerial, crosses to the mast on the horizon and comes down to the rover, and the road strip shows it travelling. When it arrives, the line on the stamped card turns solid and the rover's lamp blinks.
5. **What Pebble does** follows from the model, in view: it takes the ridge road at the fork; or it rolls on down the canyon track, slows as its wheels sink at C3, stops, and lights its tilt lamp; or it stops at once with an empty board. A rover that cannot do what it has been told from where it stands lights a question mark and waits; a new button then stands at the stamp's plate (W2.9, it must say that it tells the rover to come back to the fork), and Florence says (W2.10) that Pebble cannot carry out the order from where it is. A rover stuck in sand is towed: Idris's button (W2.11) on the dashboard starts a tow that takes 3 seconds.
6. **The result, evidence first.** The buggy stops. Three small pictures stand side by side on a paper strip at x 300 to 1000 and y 100 to 230: the two orders with the first link of each route; what the child stamped and when it arrived; and where Pebble ended. Beside the third, a picture from the rover's own camera shows what lay down the road it did not take, or did take: the rockfall across the canyon track. Then Florence's sentence from the writer for the case (W2.12a to W2.12e, one for each result above). The mark comes last: a tick when the lens arrived by the ridge road without a turn back; a dash when Pebble turned back before the sand; a cross when Pebble reached the sand or was left stranded with no orders.
7. **Trying again.** On the dashboard: W2.13 (it must say: run this road again). At the right end of the band: "Next". Earlier tries stay listed under the strip. Repeats play at twice the speed (W2.14). The first result is written to the record once.

### Round two: Tumble

8. **A held sentence and a cut** (`hold()`, name `second`). Idris's bubble (W2.15): it must say that Tumble, on the north road, has a new order too. The picture fades through dust for one second to the north road behind Tumble, which is held at post 4. One instruction page, `told-3`: Florence (W2.16) must say that Tumble's two orders look the same in every way.
9. **Looking and stamping**, as in round one. The first time both route histories have been opened, Florence says once (W2.17) where each entered the network.
10. **The first message is lost.** When the child presses send, the bead leaves, and as it reaches North Mast a gust of dust crosses the picture from the left, the mast's lamp goes out, and the bead fades to nothing in silence. The same gust is seen far off, crossing the plain towards Crater Mast. Held (`hold()`, name `lost`): Idris's bubble (W2.18): it must say that the message never got there. Florence (W2.19): it must say that the gust knocked North Mast's road dish, that the ground beam is down, and that Kite can carry a message when it is overhead. While this is held, Tumble is held too. "Next".
11. **The plans.** The three plan cards rise onto the dashboard, and the Kite lamp shows that Kite is not yet overhead. A click on a plan card selects it and shows its preview: the arrival ring on the road where Tumble will be when a message sent now by Kite would arrive, and a pale ghost of Tumble at that place doing what the plan says (rolling on with a question mark over it, turning round, or standing still). Selecting a plan is a decision. While Kite is not overhead the send button is grey; clicked, Florence says why (W2.20). When Tumble reaches post 8 the Kite lamp changes and the send button turns yellow.
12. **Sending by Kite.** The bead goes up to Kite and comes down to Tumble in 15 seconds. Tumble does what the model says. A plan that cannot be done from where Tumble is gets the question mark, and the child may send another. A Tumble that has stopped itself at D8 can only be towed.
13. **Idris's go.** After any plan is carried out, Tumble waits. If the order left on its board is the false one, the route history of that order opens by itself beside the route sheet, Florence says (W2.21) that the order left on the board is the one that came from the sky bowl, and the stamp can be moved. When the order left is the true one, Idris sounds the horn and Tumble goes on.
14. **The result, evidence first**, as in round one, with Florence's sentence for the case (W2.22a to W2.22d). A tick when Tumble ended on the marked road by its own wheels; a cross when it reached the sand or was left standing. The lost first message is never counted against the child.
15. **Trying again**: W2.13, and "Finish" at the right end of the band.
16. **The end.** The buggy turns for home behind both rovers. Far off, Crater Mast's lamp flickers and one beam after another goes dark. Rafi's voice on the radio, his bubble on the dashboard (W2.23): it must say that the gust has blown Crater Mast's dishes out of line and that the Base and the garage have gone quiet. Florence, from the record (W2.24): it must say what the child did for the two rovers. The button at the right end is the words given by `?next`, or "Play again".

## Where the words wait, and which press is the next one

- Nothing a child needs is replaced by a timer. The pages and the held sentences wait, and the rover is held while they show.
- **The next press**: "Next" on pages and held sentences; on page `try` the stamp; in play, the first order card not yet opened, then the route sheet; **no card has the outline once the child holds the stamp, and no plan card has it**, because those are decisions; the send button when something is stamped or a plan is selected and it can be sent; after a result, W2.13 when the mark is not a tick, and "Next" or "Finish" when it is.
- **There is no "Pause".** Cards, the sheet and plan previews are opened while the rover rolls.
- **The slip of a discovery rises at the top** (`slip: 'top'`).
- **Review and recovery.** The stamp can be lifted until the message is sent. Each round can be run again as often as the child likes, and earlier runs stay listed.

## Discoveries

- `rover.check`: before the first press of the send button in a round, the child has opened the route histories of both orders, or one of them and the route sheet. `at` is the rover's board.
- `rover.plans`: in round two, the child has previewed two different plans, at the moment the second ring and ghost are on the road. `at` is the ring.
- `rover.adapt`: in round two, after the lost message, the child sent a plan that Tumble could carry out from where it was when the message arrived, and Tumble ended on the marked road. Made when Tumble is back on the marked road. `at` is Tumble.

## What each choice changes

On the ridge map Pebble and Tumble are parked at the garage with the child's pennants. A rover that was towed has a tow rope coiled on its back. The false orders are pinned to the garage door with a line through them. The closing's second question uses Pebble's board.

## The record

Field `rover`: `{ pebble: { opened: [..], stamped: [..], sentAt, first: { end }, last: { end }, tries }, tumble: { opened: [..], stamped: [..], previewed: [..], plans: [..], first: { end }, last: { end }, tries } }`. Ready-made value: Pebble stamped A at post 5 and took the ridge road; Tumble's first plan was "take the marked road", then "come back to the fork", and it ended on the marked road.

## Sounds

The buggy's hum and gravel; the stamp's thud; the bead's rising pings; the gust, then one second of silence; Kite's bright double blip; a rover's puzzled two notes for the question mark; the horn; the tow winch; the ding for a tick.

## The counts expected

Presses that only move on: 3. "Next" presses: 6 (three pages, the held cut, page `told-3`, the held loss). Decisions: at least 5 (a stamp and a send in each round and one plan). Longest wait: 12 seconds (the ground message in round one); the 15 seconds of Kite's message are broken by the rover's own movement on the road strip and may be counted as 12 if the child can still open cards meanwhile. First action: "Next" within 6 seconds.

## The sample path for `play.mjs`

(Timings in this path are by the clock, because nothing pauses.) Round one: turn the pages; open A, B and the sheet; stamp A at post 4; send; ridge road; tick; "Next". Round two: open C and D; stamp C; send (lost); "Next"; preview all three plans; select "take the marked road"; send when Kite is up (question mark); select "come back to the fork"; send; Tumble returns; Idris's go; tick; "Finish". The `--again` path stamps both in round one (dash), runs again and stamps B (cross and a tow), checks that "Next" is absent after the first and second failed runs and present after the third, and in round two selects "stop and wait" (dash).

## Names for `?at=`

`told-1`, `told-2`, `try`, `r1-look`, `r1-strip`, `r1-sheet`, `r1-sent`, `r1-sand`, `r1-question`, `r1-result`, `second`, `told-3`, `r2-look`, `lost`, `r2-plans`, `r2-preview`, `r2-kite`, `r2-question`, `r2-go`, `r2-result`, `end`.

## What a builder must picture to prove it

At both sizes: the buggy view with Idris, the rover and the fork all in one picture; the board with both cards readable; a route history strip; the enlarged sheet; the arrival ring on the road and on the road strip; the bead in flight; Pebble stopped in sand with its tilt lamp, plainly safe; the gust and the bead fading; the three previews with their ghosts; each result strip; each slip as it appears; the readout of posts left; a failed round with its cross and only the button that runs the road again.

## Finished when

- Orders C and D cannot be told apart by anything but their times, their order numbers and their route histories.
- The arrival ring on the road strip and on the real road always agree with where the rover is when the bead lands.
- A run that ends in the sand or with a stranded rover cannot be passed with "Next" until the third failed run, and the rover's timing is the same on every machine because it is worked out from the clock.
- No strip, sheet or slip covers the board, the stamp, a plan card or the send button.
- A rover in the sand reads as stopped and safe, never as crashed.
- Every result in the list above comes out in `model-check.mjs` and in a played run.

## The three things most likely to go wrong

1. The fork and its two branches cannot be read from the buggy seat. Let the land rise ahead so both branches show, make the post boards large, and keep the road strip agreeing with the road.
2. The lost message feels like the game cheating. Show the gust coming from the left before the bead reaches the mast, hold the moment, and let Idris and Florence say plainly what happened.
3. The dashboard becomes a row of seven controls. Bring the plan cards up only in round two, and keep the Kite lamp and the road strip plainly flat and not yellow.
