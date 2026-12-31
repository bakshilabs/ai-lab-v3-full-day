# Level 1: Signal Studio

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` and come from the writer. Names in square brackets are working names of buttons. About 7 minutes. Port 9622.

**This level holds the game's signature interaction** (sliding a sensor pad along Bea's band while the ribbon and the hand of light answer at every pixel). It is the first thing built after the sample scene, and it is judged before anything else is built (`BUILDER-RULES.md`, section 1).

## What this level is for

The child finds out with their own hand that a machine only knows what its sensors tell it. A pad in the wrong place misses a movement altogether. A pad strapped loosely sends fuzzy news, and the hand twitches when Bea is not moving at all. A filter can comb the fuzz away, but too heavy a filter also smooths away a small quick movement. The child tunes the band until a hand made of light copies everything Bea does.

The record: "Connect simulated movement sensors to a digital hand. View simple signal traces as a fictional user opens, closes or turns their hand. Adjust sensor position and filtering to make the movement signal clearer."

## Place, camera, time and light

- **The Signal Bench, mid-morning.** The room's sunbeam has moved to the floor behind. The Signal Wall is the main light: sky blue, on Bea's face, on her sleeve and on the wood of the bench.
- **Camera place A, working:** close and low at the bench. Bea's right forearm lies along a padded rest across the lower middle of the picture, with her hand at the left end. Bea is at the right, turned three quarters to the wall, head and shoulders, with her face at least 110 pixels across. The Signal Wall fills the picture behind and above the arm. Soft and near at the lower right: the edge of Bea's chair arm and her mug.
- **Camera place B, testing:** pulled back and a little left, in a two-second glide, so that the whole Signal Wall, Bea, and the real Helper Hand on its stand beyond the bench are all in the picture.
- The camera never moves while a pad, a strap or the dial is held.

## The arrangement in the picture of 1280 by 524 (place A)

- The Signal Wall: from 120 to 880 across and 95 to 285 down. The hand of light is at its left, from 130 to 330 across. The three ribbons run from 350 to 870 across, one above another, each 50 pixels high, in sky blue, coral and leaf green, each ending at the right in a small picture of its pad.
- Bea's arm: from 330 to 900 across and 300 to 430 down. Her hand is from 330 to 450. The band lies along the forearm from 470 to 870, with eight places drawn as small stitched circles at 490, 540, 590, 640, 690, 740, 790 and 840 across, numbered 1 to 8 from the wrist.
- The three sensor pads sit on the band. Each has a yellow ring 56 pixels across and a strap tab above it with a small yellow ring of its own.
- Three movement plates stand on the bench in front of Bea's hand, at 300, 370 and 440 across and 475 down: yellow discs 56 pixels across with a picture of a hand opening, closing and turning.
- The filter dial stands on the bench at the lower left, from 150 to 250 across and 400 to 500 down, with a yellow rim and three marked positions.
- Bea: from 900 to 1180 across and 50 to 300 down. Her shoulder ring for asking is at 930 across, 250 down.
- The bench camera that prints the instant photographs sits at 1090 across, 430 down, and its photographs are pinned in a row along the bottom of the Signal Wall in place B.
- The tray in Florence's band holds [try all three], the small still [undo] and [start again], and the story button at the right end.

## The numbers, in `lab/signal-model.js`

- **Where Bea's movements can be felt.** Open is felt best at place 2, close at place 5 and turn at place 7. A pad at the best place reads a strength of 1.0, a pad one place away reads 0.5, and a pad further away reads 0.1. The hand reads each movement from whichever pad reads it most strongly.
- **Fuzz.** A snug pad has a fuzz of 0.15 and a loosely strapped pad has 0.6.
- **The filter** has three positions. Off leaves everything as it is. Light multiplies fuzz by 0.4. Heavy multiplies fuzz by 0.1, multiplies the strength of open and close by 0.7, and multiplies the strength of turn, which is a short quick movement, by 0.4.
- **Copied or missed.** A movement is copied when its strength after the filter is 0.6 or more, and missed otherwise.
- **A twitch.** While Bea rests, the hand twitches if any pad's fuzz after the filter is 0.3 or more. A copied movement read from such a pad is copied with a shake, and counts as a twitch too.
- **The start.** The pads are at places 2, 4 and 8, all with the filter off, and the pad at place 4 is loosely strapped.
- **Ines's band, for the second go.** Open at place 1, close at place 4, turn at place 6, and her turn is small: 0.8 at its best place. The pads start at 2, 5 and 7 (where Bea's ended), and two of them are loose.

**Results that must come out** (`model-check.mjs`): at the start, open is copied, close and turn are missed, and the hand twitches at rest. With the pads at 2, 5 and 7 and the loose strap pulled snug, all three are copied with no twitch on filter off and on light. With the pads at 2, 5 and 7 and the loose strap left loose, light gives no twitch and off gives a twitch. On heavy, turn is always missed. On Ines's band, the pads at Bea's places miss all three, and heavy misses her turn at every place.

## Step by step

1. **The pages `told-1` to `told-3`.** `told-1`: the band, its three pads, and the word "sensor" explained once (W-S1). `told-2`: the ribbons on the wall are the "signal" from each pad (W-S2), with the teal ring on the first ribbon; during this page Bea opens her hand once and the bump runs along the top ribbon. `told-3` is the page to try: slide a pad along the band and watch its ribbon (W-S3), with "Show me". The last page's button is [start] (W-S4).
2. **`free`.** The child clicks a movement plate, and Bea makes that movement and keeps making it every two seconds until another plate, or the same plate again, is clicked. While she moves, the child slides pads, pulls straps and turns the dial, and everything answers at once (see "Raising the level"). Florence's sentence stays the same (W-S5). Nothing has the turning outline.
3. **`felt` (at any time).** A click on a pad without dragging it opens that pad's fan: three thin bars rise from the pad itself, one for each movement, as high as the pad feels it where it now sits, each with its small hand picture (W-S6). The fan closes when the pad is moved or clicked again. Opening it during two different movements makes `signal.look`.
4. **`filter`, held, the first time the dial is turned.** Florence explains the word "filter" in one sentence (W-S7). "Next".
5. **`loose`, the first time the child clicks the loose pad's fan or its strap tab.** Florence states as a fact that this pad is strapped loosely and that its signal is fuzzy (W-S8). It is not held.
6. **`test`.** [try all three] glides the camera to place B. Bea opens, closes, turns and rests, two seconds each. The hand of light copies or does not. After each, the bench camera prints an instant photograph of the hand of light at that moment, and the four are pinned in a row under the wall. Bea reacts to each and says one thing in a bubble (W-S9, three cases: a movement was missed; the hand moved when she did not; everything was copied).
7. **`result`.** Three result lines stand under the photographs, each a short name of a check with its count and then its mark (W-S10 to W-S12): movements copied out of three, movements missed, and twitches. Florence's sentence is chosen from the result (W-S13, four cases). The tray shows [change the band] (back to `free` at place A, with this row of photographs kept on the wall, smaller) and, once any test has run, the story button [go on].
8. **`together`, when a test copies all three with no twitch.** The real Helper Hand on its stand beyond the bench lights its joints and copies too. Bea plays both hands like puppets for four seconds and laughs. Then `result` as above, with [go on] carrying the turning outline.
9. **`again`.** After `result`, the small still button [try Ines's arm] (W-S14) is offered beside [go on]. Ines sits down in Bea's place with the band on her left forearm, the wall's picture mirrors, and her bubble says that her arm is not Bea's arm (W-S15). The same play follows with her numbers. Bea's best row of photographs stays pinned above.

## Which press is the next one

While pages show, "Next". In `free`, nothing. At `filter`, "Next". At `result` after a miss or a twitch, nothing; after a clean test, [go on].

## Raising the level in this level

- **Visual.** The Signal Wall is dark glass with depth: the ribbons glow inside it and are reflected faintly in the bench top. Its light on Bea's face flickers very slightly when a ribbon is fuzzy. The band's fabric shows its weave, and each pad has a small light that beats with the signal. Alive before any click: pulses run along the three cables from pads to wall in time with Bea's resting pulse of small movements, the ribbons crawl slowly from right to left like a real recorder, Bea shifts and looks at the child, steam rises from her mug, and the room moves softly behind.
- **Interactive: the signature interaction.** A pad drags along the band with light friction: it follows the pointer at up to 400 pixels a second and lags a fast pointer slightly. Within 12 pixels of a place it is drawn in and seats with the magnetic click; between places it can be held anywhere, and the ribbon shows what it feels there, so the child sees the bump grow as the pad comes towards the right place and shrink as it leaves. The bump on the ribbon and the fan's bars follow the pad at every picture drawn. A strap is pulled upwards through three ratchet steps and resists more at each; the fuzz on that ribbon thins step by step as it goes. The dial turns with the pointer round its centre and drops into each of three positions. The hand of light answers all of it at once: it trembles and sheds flecks while a fuzzy pad is being read, steadies the moment the strap comes snug, and shows a faint outline of the movement it failed to make when a movement is missed.
- **Effects.** Signal pulses whose size is strength: at a wrong place a movement sends a few tiny beads that fade before they reach the wall. A loose pad sends a ragged spray. The heavy filter visibly melts the sharp bump of a turn into a low hump. A copied movement ends with the good-hold ring round the hand of light's wrist. A missed movement dips the wall's light for a second. At `together`, pulses run from Bea's wrist to the wall and on along a second cable to the real hand, and both hands move in time.
- **Experience.** The stakes are the lowest of the hour on purpose: nothing can be spilt, so the child plays freely with the pads. The moment to tell a friend about is `together`. The camera's glide to place B is the level's one big move and happens only for a test.
- **Sound and music.** Each pad has its own signal tone, three notes of one chord; a clean copy sounds the pure note, a fuzzy one the same note with a rasp, and a miss is silent, so a clean test of all three plays the chord and the child can hear the fault as well as see it. The sensor slide, whose pitch rises with speed; the sensor snap; the strap's ratchet; the dial's click, after which on heavy the tones turn dull. The hand of light's glassy shimmer and, when it trembles, its crackle. The servo whirr of the real hand at `together`. Bea's small voice. The instant photograph. The "Working" music, which drops to bass and brushes while a test runs and returns with the result.

## Discoveries (each once only)

- `signal.look`: at `felt`, when a pad's fan has been open during two different movements. `at` is the pad.
- `signal.compare`: when a second row of photographs is pinned from a test whose set-up differs from the first in a pad's place, a strap or the filter. `at` is the wall.
- `signal.revise`: at `result`, when an earlier test of this visit had a miss or a twitch, the set-up was changed after it, and this test copies all three with no twitch. `at` is the hand of light.

The slips rise at the top, beside the map button. A picture of each is needed at the moment it appears.

## What each choice changes

The band on its stand keeps the child's three places for the rest of the game. Two rows of photographs, the first and the best, are pinned on the Design Wall (W-W1 and W-W2, in the cases of the record), and they are the evidence for the second question in the closing.

## The record

`signal: { first, shown, places, straps, filter, tests, inesTried }`, where `first` and `shown` are `{ copied, missed, twitches, places, filter }`. Ready-made: first, one copied, two missed and a twitch at places 2, 4 and 8; shown, three copied, none missed and no twitch at places 2, 5 and 7 on filter off with every strap snug.

## The counts expected

`moveOn` 4, `decisions` at least 5, `nexts` 4, `firstAction` within 30 seconds of the last page, `longestWait` at most 10 seconds (a test run).

## The sample path for `play.mjs`

The pages with "Show me"; [turn]; open the fan of the pad at place 8; [close]; open the fan of the pad at place 4; [try all three] (one copied); slide the pad from 8 to 7 and from 4 to 5; turn the dial to heavy; "Next"; [try all three] (turn missed); the dial to off; pull the loose strap snug; [try all three] (clean, `together`); [go on]. A second path, `--careless`, tests three times without changing anything and goes on.

## Names for `?at=`

`told-1` to `told-3`, `free`, `felt`, `filter`, `loose`, `test`, `result-first`, `result-clean`, `together`, `again`.

## Finished when (each with a picture at both sizes)

1. Three pictures of one pad dragged from place 8 to place 7, at the start, half-way and seated, show the bump on its ribbon at three different heights.
2. A loose pad's ribbon and a snug pad's ribbon can be told apart at a glance, and the hand of light is visibly trembling in the first.
3. On heavy, the turn's bump is a low hump and the open's bump is not.
4. Bea's face is at her size and nothing covers it; the blue light of the wall is on it.
5. The four instant photographs and the three result lines do not cover a pad, a plate, the dial or the tray.
6. At `together`, Bea's hand, the hand of light and the real hand are all in the picture in the same pose.
7. `mouse.mjs` drags a pad, pulls a strap and turns the dial with the real mouse, and does each again by click and click.
8. The model's results come out.

## The three things most likely to go wrong

1. The continuous answer is the whole point and is the easiest thing to lose. The ribbon must be drawn from the model at the pad's present position on every picture, not only when the pad is let go.
2. On the cloud machine the picture is drawn once or twice a second. Bea's movements and the ribbons must run on their own clock, and the proof pictures of a drag are taken at fixed positions of the pointer.
3. Eight places 50 pixels apart leave little room for three rings of 56 pixels. Two pads may never share a place, and a pad's ring shrinks to 48 pixels while another pad is within one place of it. If that still crowds at 1280 by 720, the builder says so and the band is drawn longer before anything else is changed.
