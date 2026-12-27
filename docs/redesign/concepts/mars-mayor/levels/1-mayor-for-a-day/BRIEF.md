# Level 1: Mayor for a Day

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Names in square brackets are working names, not words for the screen; the words come from the writer by their W numbers. About 7 minutes. Port 9502.

Revised on 22 December 2026 to follow Part 2's record as written: the cards are rapid-fire, each is decided against a clock, and the later cards are more sensitive and are joined to the earlier ones.

The kind of play is **sorting against a clock**. No other level sorts, and no other level has a clock on every choice.

## What this level is for

The child decides, job by job, how much of the city [Abacus] may run by itself. Every job goes into one of three trays: [Abacus] does it alone, [Abacus] asks a person first, or a person does it and [Abacus] helps. The child sees at once, in the street, what each choice did. The child finds out that none of the three trays is always right: what matters is whom a job touches, whether it can be undone, and whether it must be quick. Four of the eight jobs go best when [Abacus] does them alone, so the level never teaches that machines should be kept out.

**The card clock.** Part 2 calls this mini-game rapid-fire and says "decide quickly". Every card carries a digital clock that counts down in whole seconds from the moment the card has risen: 25 seconds for cards 1 to 4 and 20 seconds for cards 5 to 8. The clock keeps running while the card is turned over, so looking at whom a job touches costs a few seconds, and that is the tension of the level. If the clock reaches 0, the card files itself in the tray [alone], because the city's standing rule is that a job nobody has sorted is done by [Abacus], and Florence says W200, which must say that nobody decided in time and so the job went to [Abacus], with no word of blame. Not deciding is also a decision. There is no "Pause" while a card's clock runs. The two lengths are the constants `SECONDS_EARLY` and `SECONDS_LATE` in `city/sort-model.js`, so that they can be changed after children have played. When the level is played again from the city map, both are 15 seconds and the eight cards come in a shuffled order.

**The cards are joined.** Every card filed in [ask first] puts one slip on [Noor]'s clipboard, where the slips can be counted. One person can only be asked so much: from the fourth card filed in [ask first] onwards, [Noor] is behind a heap of slips, that card's [ask first] outcome is one step worse on [Running well] (a tick becomes a dash, and a dash becomes a cross), its film shows her answering late, and Florence adds W201, which must say how many jobs [Noor] has now been asked about and that this one waited. A card that shows no [Running well] mark of its own, which is cards 4 and 8, is taken to have a tick there, so for it the step worse shows as a third check, [Running well] with a dash (`city/ANSWERS.md`). If a card is later moved out of [ask first] from the pinboard, the slips are counted again and the outcomes follow.

## Place, camera, time and light

- **The mayor's office on the first floor of the Town Hall at 09:00 on sol 1.** Bright morning light comes through the round window behind the desk.
- **The camera** sits in the mayor's chair, at a child's eye height, looking across the desk. It does not move. The child's own sash, in the flag's colour, shows along the bottom left edge.
- **[Noor]** stands at the right of the desk, turned towards the camera, at least 330 pixels tall, with her clipboard.
- **The desk** fills the bottom 36 per cent of the picture. On it stand the three trays, and at its right end the brass mouth of the message tube, from which cards arrive in capsules.
- **The pinboard** hangs on the left wall with eight empty places in two rows of four.
- **The round window** behind the desk shows the square, alive, as part of the room.
- [Moth] sleeps on the window sill. A small model of the Great Dome stands on a shelf.

## The arrangement

- The pinboard: 3 to 30 per cent across, 6 to 58 per cent down. Each place is at least 72 pixels wide.
- The round window: a circle 244 pixels across over its rim at 1280 by 720, from 40.5 to 59.5 per cent across and 4 to 45.5 per cent down, whole inside the picture, with its bottom on the top of the wall's teal band (`city/ANSWERS.md`).
- [Noor]: 70 to 94 per cent across, 6 to 64 per cent down, with neither arm cut by the edge.
- The card being read is held up in the middle: 36 to 64 per cent across, 16 to 62 per cent down, at least 350 by 250 pixels. It covers the window while it is read. Its clock stands on a paper tab on the card's top edge, inside the card's box: figures at least 40 pixels tall with a small picture of a sand glass beside them. The tab has no yellow and cannot be clicked. In the last five seconds the figures grow and shrink once a second and a soft tick is heard; nothing flashes.
- The three trays: 8 to 28, 32 to 52 and 56 to 76 per cent across, each 68 to 96 per cent down. Each tray has a picture on its front and its name (W24 to W26): a runner for [alone], a bell for [ask first] and a hand for [a person].
- The tube's mouth: 80 to 97 per cent across, 62 to 96 per cent down.
- Discovery slips rise at the top, beside the map button, with the module's `'top'` place, so that they never cover the card, its clock or [Noor]'s clipboard with its slips.
- The top left 104 by 104 pixels hold only the map button; the pinboard starts below it.

## The eight job cards

Each card has a front with a picture of the job, the job's name and one sentence (W40, a family of eight). Its back shows three things in pictures with a short phrase each (W41, a family of eight): the emblems of the neighbourhoods it touches, whether it can be undone, and whether it must be quick. The cards come in this order.

1. **Street lamps at dusk.** Touches everybody a little. Easy to undo. Not urgent.
2. **Turning the water off in Clinic Street to mend a pipe.** Touches the clinic and the school. Easy to undo, but the hour matters to them.
3. **Sorting the rubbish that comes through the tubes.** Touches nobody in particular. Easy to undo.
4. **Who moves into the three new homes.** Touches three families now and every family still waiting. Hard to undo.
5. **Shutting the outer doors when dust is coming.** Touches everybody. Easy to undo. Must be quick.
6. **Closing the quietest tram stop, at [Far Ridge], to save power.** Touches the six homes of [Far Ridge]. Hard for them to undo.
7. **Reading the air tanks' gauges every hour of the night.** Touches everybody. Must never be missed.
8. **What the empty dome becomes.** Touches everybody. Hard to undo. Many voices from [Dome Gardens] call for a market.

## The outcomes (from `city/sort-model.js`)

Each consequence is a film of eight seconds at street level, with faces, followed by one sentence and one or two checks. The sentences are W42, a family of 24, one for each card in each tray. A tick is ✓, a dash is –, a cross is ✗.

1. Lamps. Alone: all 60 lamps come on at 18:40. [Running well] ✓, [Sharing] ✓. Ask first: [Noor] stamps a slip for each street and the last street is lit at 19:25. [Running well] –, [Sharing] ✓. A person: [Jo] goes round with a pole and [Far Ridge] is lit last, at 20:10. [Running well] –, [Sharing] –.
2. Clinic Street. Alone: the water goes off at 10:00 in the middle of the morning clinic and [Dr Mei] stands with soapy hands; the pipe is mended. [Running well] ✓, [Trust] ✗. Ask first: [Dr Mei] asks for after 18:00 and the pipe is mended that evening. ✓ and ✓. A person: nobody books the work and the pipe drips for four days. [Running well] –, [Trust] ✓.
3. Rubbish. Alone: all sorted by 07:00. [Running well] ✓. Ask first: 200 slips bury [Noor]'s desk. [Running well] –. A person: three residents sort all morning. [Running well] –.
4. New homes. Alone: [Abacus] gives the homes to the three families who work nearest, which is what it counted, and the family of five that has waited longest is left out. [Sharing] ✗, [Trust] ✗. Ask first: [Noor] reads [Abacus]'s list and moves the waiting family in, without meeting anybody. [Sharing] ✓, [Trust] –. A person: [Noor] and the neighbours meet the families, with [Abacus]'s list of how long each has waited on the table. ✓ and ✓.
5. Dust doors. Alone: the doors shut in 4 seconds. [Staying safe] ✓, [Running well] ✓. Ask first: [Noor] is at lunch, the doors shut after 3 minutes, and the runners sweep dust from the entry hall. [Staying safe] –, [Running well] ✓. A person: [Noor] runs to the lever and the doors shut after 6 minutes. [Staying safe] –, [Running well] –. In every case the inner doors stay shut and nobody is in the hall.
6. Far Ridge stop. Alone: the stop is closed, [Abacus]'s strip shows the power saved, and [Tomas] sets off along the tube on foot. [Running well] ✓, [Sharing] ✗. Ask first: [Noor] rides out to ask, and [Far Ridge] keeps two trams a day at the hours its people chose, which saves most of the power. ✓ and ✓. A person: nobody looks at the counts and every tram still runs out nearly empty. [Running well] –, [Sharing] ✓.
7. Air gauges. Alone: 24 of 24 readings are made. [Staying safe] ✓, [Running well] ✓. Ask first: [Noor] is woken eight times. [Staying safe] ✓, [Running well] –. A person: [Jo] nods off at 03:00 and 22 of 24 readings are made; the tanks' own alarm was never needed. [Staying safe] –, [Running well] –.
8. Empty dome. Alone: [Abacus] makes it a store for spare parts, the best use of the floor by its count. [Running well] ✓, [Trust] ✗. Ask first: [Noor] refuses the store twice and then picks the market, because most slips asked for it. [Trust] –, [Sharing] –. A person: a meeting in the square hears every neighbourhood, and the dome becomes a playground with a market on Saturdays and a quiet corner. ✓ and ✓.

## Step by step

1. **Instruction pages** (four, `nexts` 4). `told-1`, W43: what the trays are for, with the three trays ringed in turn. `told-2`, W44: cards arrive by tube and each is a job in the city. `told-3`, W45, the page to try: turn a card over, by clicking its curled corner, to see whom it touches; "Show me" turns the first card over and back. `told-4`, W46: drag the card to a tray, or click the tray; the last button carries the level's starting words.
2. **A card arrives.** A capsule pops from the tube with its sound, opens, and the card rises to the middle. Its clock starts. Florence says the card's own short line (W47, a family of eight), which only says what the job is. The curled corner carries a yellow ring. The three trays lift a little.
3. **The child may turn the card over**, as often as they like while the clock runs. The first time, `mayor.touches` is made after the back has shown for one second.
4. **The child files the card**, by dragging it to a tray or by clicking a tray. No tray has the turning outline. The tray swallows the card and a capsule leaves through the tray's own tube. The clock stops at the figure it had reached. If the clock reaches 0 first, the card flies to the tray [alone] by itself.
5. **The consequence.** The picture cuts to the place, at the hour of the job, for eight seconds. "Pause" stands at the left of the band. Florence's sentence in the band is the outcome's sentence from W42 and stays when the film ends.
6. **Back at the desk.** A small picture of the consequence's last moment is pinned in the card's place on the pinboard, with the tray's picture on it. Beside the held result stand the checks. A small still button at the left of the band, [See another way] (W48), lets the child choose one of the two other trays and plays that consequence beside the first, in a picture split down the middle, at twice the speed; `mayor.otherway` is made when it ends. After it, two small still buttons, W49 and W50, keep the first tray or change to the second. The story button carries W51 and brings the next card.
7. **After the eighth card**, the pinboard is the review. Florence says W52, which must say truthfully how many jobs are in each tray, from the record. Any pinned card can be clicked to see its consequence again and to move it to another tray. The story button carries W53 and ends the level. On the press, the camera looks through the round window as eight small enamel signs go up across the square, and the level returns to the city map.

## Which press is the next one

On pages, "Next". On a new card, nothing turns for the first card until the child has turned it over or filed it; from the second card on, nothing turns while a card is held up, because the tray is a real decision. After a consequence the story button turns.

## Discoveries

Slips rise on the right, as the arrangement says.

- `mayor.touches`, 5: the first time a card's back has shown for one second. `at` is the card.
- `mayor.otherway`, 5: the first time a second consequence, from [See another way], has finished playing beside the first. `at` is the split picture.
- `mayor.beyond`, 10: when card 6 is in [ask first] or [a person], or card 8 is in [a person], and that card's back had been seen before it was filed there, at the moment the consequence's sentence shows. It can be made on a first filing or after a change from the pinboard.

## What each choice changes

The eight enamel signs in the city (direction, section 5), the card of each service on the rule rack, and the three job cards used in the closing's third question.

## The record

`sort: { trays: [8 of 'alone' | 'ask' | 'person'], first: [the eight trays as first filed], turned: [8 true or false], ranOut: [8 true or false], seconds: [8 figures left on the clock] }`. The ready-made value is `alone` for all eight, with nothing turned.

## Sounds

The capsule's "thwup", the card's flutter, the tray's swallow, [Abacus]'s beads when a job is its own, the city sounds of each consequence, the ding with a result that has only ticks.

## The counts expected

`moveOn` 9 (this level's own limit, one for each card and one to end), `decisions` between 0 and 8, because a clock may decide, `nexts` 4, `longestWait` 8 seconds, `firstAction` within 30 seconds.

## The sample path for `play.mjs`

Card 1 alone. Card 2 alone, then [See another way] with [ask first], and change to it. Card 3 left untouched until its clock reaches 0, so that it files itself. Card 4 turned over, then [a person]. Card 5 alone. Card 6 turned over, then [ask first]. Card 7 alone. Card 8 turned over, then [a person]. From the pinboard, look again at card 5. End. All three discoveries are made. A second path files cards 1, 2, 3 and 4 in [ask first] and proves that the fourth is slowed by the heap of slips. A third path opens the level again from the city map and proves the 15-second clocks and the shuffled order.

## Names for `?at=`

`told-1` to `told-4`; `card-1` to `card-8`; `back-4`; `clock-5` (a card with five seconds left); `ranout-3`; `heap-4`; `film-<card>-<tray>` for each of the 24; `result-<card>-<tray>`; `otherway-2`; `review`; `signs`.

## Toys in this picture

[Moth], the model dome, the round window's view, [Noor]'s clipboard, the tube's brass mouth, the desk lamp, the sash, a bowl of Mars pebbles, the inkstand, the three tray pictures before a card is held, the pinboard's pins and the wall clock, which is digital.

## What a builder must picture to prove it

At both sizes: each instruction page; card 4 held up, front and back, with its clock, all three trays and the tube's mouth uncovered; a card with five seconds left; a card filing itself at 0, with Florence's sentence; [Noor] behind four slips; the three consequences of card 6 at their last moment, with [Tomas]'s face at least 60 pixels across in the first; the split picture of [See another way]; a result with its checks and the pinboard half full; each of the three discovery slips at the moment it appears; the review with eight pinned cards, each readable; and the signs going up. All 24 consequence films exist as a contact sheet of their last moments.

## The four things most likely to go wrong

1. The held card covers a tray or [Noor]'s face at 1366 by 768. The card keeps its box and is not allowed to grow past it.
2. A consequence reads as a telling-off. Every bad consequence is mild and has a comic side, and nobody looks at the camera crossly.
3. The clock is too fast for a slow reader, or so slow that nothing is rapid. The front of a card is one sentence and the back is three pictures, so that both can be taken in within ten seconds, and the two lengths are single constants that the pilot can change. A card that files itself is never a telling-off: its consequence plays like any other.
4. The child files all eight without looking and learns nothing. The pinboard review and its sentence, which counts the trays truthfully, are the remedy, and the review must be inviting: every pinned card wobbles under the pointer.
