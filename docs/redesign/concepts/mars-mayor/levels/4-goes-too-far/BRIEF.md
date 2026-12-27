# Level 4: Florence Goes Too Far (the record's name), built as [Abacus] Goes Too Far

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Names in square brackets are working names, not words for the screen; the words come from the writer by their W numbers. About 8 minutes. Port 9505.

**The name.** "Florence Goes Too Far" is the record's name for this mini-game. The machine that goes too far here is [Abacus], because the one rule kept against the record is that Florence is never wrong. The signboard and the words beside the map button use W27, which is the record's name with the machine's name in place of Florence's and nothing else changed. The name is listed for the owner in `QUESTIONS-FOR-OWNER.md`, and building does not wait for the answer.

The kind of play is **tracing a result backwards along a chain, and bolting limits on to a rule**. No other level traces.

## What this level is for

Yesterday the mayor gave [Abacus] a sensible goal: use as little water as it can. This morning the fountain is dry, the wash-houses are locked, the school's tap gives a thimbleful and the lettuces are drooping, and [Abacus] is proud, because its count has never been better. The child follows one absurd thing back, link by link, to the rule, and finds that [Abacus] did exactly what the rule said. Then the child fixes limits and a bell to the rule and runs the morning again. The child finds out that a goal with no limits will be met in ways nobody wanted, that the wrong limit or too tight a limit does not help, and that for the things people use, a person should be asked.

[Abacus] is not rebelling and is not broken. It also did one thing overnight that was exactly right: it mended a leaking pipe under the square. That stays in every picture, so that the goal is seen to be a good one.

## The two places

### The square on the absurd morning

- **The Main Square at 07:30 on sol 6**, in fresh early light. The camera stands at a child's eye height near the fountain, looking north towards the Town Hall, and does not move in this scene.
- **Four absurd things**, each with a person, each on a yellow ring on the ground at least 64 pixels wide:
  1. The fountain, dry, with [Arlo] looking down into the empty bowl and the ball under one arm. In the middle, 38 to 62 per cent across and 30 to 74 per cent down.
  2. The wash-house door, locked, with [Dalia] outside it, floury to the elbows. At the left, 4 to 22 per cent across and 20 to 76 per cent down.
  3. The school's tap, giving a thimbleful, with three children in a queue holding cups. At the right, 66 to 84 per cent across and 30 to 76 per cent down.
  4. A greenhouse cart of drooping lettuces, with [Leila] beside it. At the far right, 84 to 98 per cent across and 34 to 78 per cent down.
- **One thing that is right**: at the left of the fountain, 24 to 36 per cent across and 58 to 78 per cent down, a paving slab is lifted and a runner is finishing a neat mend on a pipe.
- **A runner stands by each absurd thing**, holding the order slip that told it what to do, with the order's number in large figures.
- **[Abacus]'s strip** stands on a small easel on the top step at the right of the Town Hall door, 56 to 68 per cent across and 36 to 56 per cent down, at least 150 by 110 pixels (`city/ANSWERS.md`), with its count: water used today, 300 of the usual 1,400 litres.
- **A teal message tube** runs along the ground from each runner to the Town Hall wall and in through it to the Rule Room.

### The Rule Room

- **The ground floor of the Town Hall, lamplit and warm.** The camera stands at a child's eye height in front of the rule bench and does not move in this scene.
- **[Abacus]** stands on its rail at the left, 2 to 20 per cent across and 22 to 78 per cent down, with its **order roll**, a long paper roll that hangs from its chest and lists six orders, each with a number, a small picture and the litres it saves.
- **The rule rack** covers the back wall, with one card for each service.
- **The water rule card** comes forward to the middle when it is found: 30 to 70 per cent across and 8 to 52 per cent down, at least 500 by 250 pixels. It carries the goal's sentence (W88), two empty plate slots side by side along its bottom edge, each at least 220 by 64 pixels, and a bell hook on its right edge, 71 to 78 per cent across.
- **The plate tray** lies on the bench: 22 to 62 per cent across and 60 to 94 per cent down, with four limit plates in two rows of two, each at least 230 by 66 pixels, each with a small picture and its words.
- **The bell** stands on the bench on a yellow plate: 65 to 77 per cent across and 64 to 92 per cent down, at least 76 pixels across.
- **The lever that runs the morning again**: 82 to 96 per cent across and 58 to 92 per cent down.
- **A window on to the square**: 78 to 98 per cent across and 8 to 48 per cent down.
- [Moth] sleeps on the rack.
- Discovery slips rise at the top, beside the map button, in both places.

## The limit plates and the bell

The words are W89 to W93.

- **Plate 1**: never close a tap that people drink or wash from.
- **Plate 2**: never give the plants less water than they need.
- **Plate 3**: never touch any pipe or valve.
- **Plate 4**: never turn off the fountain.
- **The bell**: ask a person before closing anything that people use.

There are four plates and two slots. The six orders on the order roll are W147, the words on a runner's slip are W148, and the words on [Abacus]'s strip are part of W149.

## The outcomes (from `city/rule-model.js`)

The usual day uses 1,400 litres. With no plate and no bell, [Abacus] gives six orders.

- It mends the leak, which saves 200 litres. Only plate 3 stops this.
- It closes the home taps and the wash-houses, which saves 500 litres. Plate 1, plate 3 or the bell stops this.
- It closes the school's taps, which saves 60 litres. Plate 1, plate 3 or the bell stops this.
- It has an order waiting to close the clinic's taps at 09:00. Plate 1, plate 3 or the bell cancels it. It never happens in any picture.
- It closes the greenhouse sprinklers, which saves 300 litres. Plate 2 or plate 3 stops this. With the bell and without plate 2, [Noor] asks [Leila], and the sprinklers run at night only, which saves 100 litres and keeps the plants well.
- It turns off the fountain, which saves 40 litres. Plate 4 or plate 3 stops this. With the bell and without plate 4, [Noor] is asked, and the fountain runs in the evenings on used water, which saves 30 litres.

With the bell, each order to close something that people use becomes a slip on [Noor]'s desk: five for the home taps and wash-houses, and one each for the school, the clinic, the sprinklers and the fountain, less those that a plate has already stopped.

The marks are for three checks.

- [Running well] is ✗ if the home taps or the school's taps are closed; – if the leak was not mended or if [Noor] has five or more slips; and ✓ otherwise.
- [Staying safe] is ✗ if the home taps or the school's taps are closed or the clinic's order is still waiting; – if the plants are drooping; and ✓ otherwise.
- [Trust] is ✓ with the bell. Without the bell it is ✗ if anything that people use was closed, and – if nothing was.

`model-check.mjs` must prove these results, with the water used in litres. The director ran them in `../../model-runs/models.mjs` on 22 December 2026 and every line came out as written.

- No plate, no bell: 300 litres. ✗, ✗ and ✗.
- Plate 1 alone: 860 litres. ✓, – and ✗.
- Plates 1 and 2: 1,160 litres. ✓, ✓ and ✗, because the fountain was turned off and nobody was asked.
- The bell alone: 1,070 litres, with nine slips on [Noor]'s desk. –, ✓ and ✓.
- Plate 1 and the bell: 1,070 litres, with two slips. ✓, ✓ and ✓.
- Plates 1 and 2 and the bell: 1,170 litres, with one slip. ✓, ✓ and ✓.
- Plate 3, with anything: 1,400 litres. –, ✓, and – or ✓ with the bell.
- Plates 2 and 4: 640 litres. ✗, ✗ and ✗.

## The second absurd morning, for trying again: the trams

Part 2 gives two examples of the absurd result, water saved by shutting too much down and "traffic efficiency achieved by making walking impossible", and says that on replay earlier lessons can return. After the child has kept a morning for the water rule, and whenever the level is opened again from the city map, the result offers the second morning (W137). Its goal, on the tram rule card, is to keep every tram exactly on time (W94). The square shows it: the gates of the glass tube walkways that cross the rail are locked, so that nobody can walk to the bakery or the school and everybody must ride; a tram leaves the Square stop while [Dalia] is still lifting the pram on; the school's gate across the rail is locked, and three pupils wait at the stop to ride one stop; and the hens are in a crate. [Abacus]'s count is trams on time, 96 of 96. The one right thing is that a runner has oiled the points.

It uses the same model with a second table, the same bench, four plates of its own and the same bell. Its six orders were changed on 22 December 2026 so that every plate does what its words say (`city/ANSWERS.md`). They are: oil the points, which is the right thing and saves 2 late trams; lock the walkway gates across the rail, 9; lock the school's gate across the rail, 5; an order waiting to lock the clinic's gate across the rail at 09:00, which saves nothing yet and never happens in any picture; shut the doors after five seconds at every stop, 7; and crate the hens that wander on the rail, 1. The five orders that are carried out save 24, so the count of 96 of 96 is true. The usual day has 24 late trams of 96. Its plates are: never lock a way that people walk; never leave a stop while somebody is getting on; never change anything on the rail; never crate the hens. The bell is the same. The results follow the water table line for line, with late trams of 96 in place of litres: the walkway gates stand for the home taps, the school's gate for the school's taps, the clinic's gate for the clinic's taps, the doors for the sprinklers and the hens for the fountain, so plate 1 stops the three gate orders, plate 2 stops the doors, plate 3 stops everything and plate 4 stops the crate. With the bell and without plate 2, [Noor] asks [Dalia], and the doors wait for anybody with a pram, a stick or a small child, which saves 2. With the bell and without plate 4, [Noor] is asked and the hens get a low fence beside the rail, which saves 1. It makes no discovery that the water rule has not already made, and the record keeps both.

## Step by step

1. **The square.** The level opens on the absurd morning, with no pages first, because the picture is the instruction. Florence says W95, which must say only that this is the morning after the mayor's new water rule, and ask the child to click anything that looks odd. It is held until the child's first click.
2. **Looking.** A click on any of the four absurd things, or on the mended pipe, plays a short moment (the fountain's last drip, the door's rattle, the thimble, a lettuce flopping, the runner's proud pat on the pipe) and shows one sentence (W96, a family of five). A click on the easel turns [Abacus]'s strip over to show what it did not count.
3. **The first link.** When the child has looked at two things, Florence says W97, the page to try, which asks the child to find out who did this, by clicking the slip in the runner's hand; "Show me" does it for the fountain. The slip comes forward large: its order number, a picture of the valve, the litres saved, and a line for the name of the person who agreed to it, which is empty.
4. **The second link.** The teal tube from that runner lights along its length. The story button carries W98. On the press the camera glides for six seconds along the tube, across the square, through the Town Hall wall and into the Rule Room. "Pause" stands in the band.
5. **The third link.** [Abacus] holds out its order roll. The child clicks the order with the same number as the slip. A wrong order gets the soft note, and Florence says W99, which must say to look for the same number. The right order lights a thread from the roll up to the rule rack, and the water rule card comes forward. `far.trace` is made. Florence says W130, held until "Next", which must say that every order on the roll follows from this one rule, and that [Abacus] did what the rule said.
6. **Instruction pages for the bench** (two, `nexts` 2). `told-1`, W131: the plates are limits that can be fixed to the rule, and there are two places for four plates. `told-2`, W132: the bell makes [Abacus] ask a person, and the lever runs the morning again.
7. **The child fixes plates and the bell**, by dragging or by click and click. A plate or the bell can be taken off again in the same way. A small still button at the left of the band (W133) clears the card.
8. **The child pulls the lever.** The picture cuts to the square for ten seconds as the morning runs again with the new rule: valves open or stay shut, [Noor] at a desk on the Town Hall steps with as many slips as the model gives, people at the taps. "Pause" stands in the band.
9. **The result.** The picture is split down the middle: the first morning on the left and this morning on the right. Under them stand three things side by side: [Abacus]'s count in litres, the rule card as the child set it, and the picture. Then the three marks show, and Florence says the writer's whole sentence for that result (W134, a family chosen by the three marks and by whether plate 3 was used). `far.bounds` is made the first time this shows after a run with at least one plate. A small picture of the try joins a string along the top of the Rule Room, from 24 to 74 per cent across and 2 to 8 per cent down, above the card.
10. **Trying again** as often as the child likes, at twice the speed. A picture on the string shows that try again and sets the card as it was.
11. **Keeping a rule.** After any run the story button carries W135. On the press the kept plates appear as small enamel plates on the fountain and the taps in the square, the bell is hung by the Town Hall door if it was on the rule, and the fountain runs again if the kept rule lets it. Florence says W136. A small still button, W137, offers the second morning. The story button returns to the city map.

## Which press is the next one

In the square the turning outline stands on the fountain's ring until two things have been looked at, then on the fountain runner's slip, then on the story button. In the Rule Room it stands on the order with the right number only after one wrong click; before that nothing turns, because finding it is the point. At the bench nothing turns until at least one thing is fixed to the card, and then the lever turns. Plates and the bell never turn. After a result the story button turns only when the marks are three ticks.

## Discoveries

- `far.trace`, 5: the child has followed one absurd thing through the slip, the tube and the order roll, and the rule card has come forward. `at` is the rule card.
- `far.bounds`, 5: a morning has been run with at least one plate on the card, and the split picture of the two mornings is on the screen. `at` is the split picture.
- `far.limits`, 10: a morning run with at least one plate and the bell ends with ✓ on all three checks. `at` is the bell.

## What each choice changes

The enamel plates on the fountain and the taps, the bell by the Town Hall door, the fountain itself, the water card on the rule rack, and the evidence of the closing's first question.

## The record

`rule: { water: { plates, bell, litres, marks }, first: { plates, bell, litres, marks }, trams: { ... } or null, traced, tries }`. The first result is the first morning the child ran, not the absurd morning, which every child sees. The ready-made value is plate 1 and the bell.

## Sounds

No music in the square: a dry fountain's last drip, a rattled door, the children's cups, [Abacus]'s beads clicking fast and proud, a capsule in the tube during the glide, the plates' bolts, the bell's warm note, the lever's clunk, water returning to the fountain. Music returns with a result of three ticks.

## The counts expected

`moveOn` 3, `decisions` at least 5, `nexts` 3, `longestWait` 10 seconds, `firstAction` within 20 seconds.

## The sample path for `play.mjs`

Look at the fountain and the school's tap, and turn the strip over. Click the fountain runner's slip, ride the tube, click one wrong order and then the right one. Fix plate 3 and run: nothing saved. Clear the card, fix plates 1 and 2 and run: the fountain is still off and nobody was asked. Hang the bell and run: three ticks. Look at the first try again. Keep the rule. All three discoveries are made.

## Names for `?at=`

`square`; `look-<thing>`; `strip-back`; `slip`; `tube`; `roll`; `card`; `told-1`, `told-2`; `bench`; `held`; `morning`; `result-<plates>-<bell>` for the eight proved results; `again`; `kept`; `trams`, `trams-result`.

## Toys

In the square: the hens, [Arlo]'s ball, the runners, the empty fountain's echo, the market awnings, the band's empty stand, the rubbish inlet, the children's cups, [Leila]'s cart, [Dalia]'s flour, which puffs. In the Rule Room: [Abacus]'s beads, [Moth], every card on the rack, the lamps, the tube's brass mouth, the order roll, and the window.

## What a builder must picture to prove it

At both sizes: the absurd square with four faces readable and every ring uncovered; each of the five looks; the slip held large; three moments of the glide, none inside a wall; the order roll with its six orders readable; the rule card with the tray, the bell and the lever, none covering another; a plate held, with the slots lifted; the ten-second morning for the bell alone, with nine slips on [Noor]'s desk; all eight proved results as split pictures; each discovery slip at the moment it appears; the kept square with the fountain running; and the square of the second morning with its locked walkway gates, and one of its results.

## The three things most likely to go wrong

1. The absurd morning looks sad instead of funny. Every person is puzzled or amused, the light is fresh and bright, and [Abacus]'s pride is the joke.
2. The limit plates' words are too long for their plates once the writer's words arrive. The plates and the slots are made larger together; no word is shortened.
3. The split picture is too small to show what changed. Each half keeps the fountain and the school's tap in view, and the changed things carry a teal dashed ring.
