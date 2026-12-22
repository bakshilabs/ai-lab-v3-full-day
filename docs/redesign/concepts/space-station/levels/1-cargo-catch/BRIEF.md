# Level 1: Cargo Catch

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` (W-C1 and so on) and come from the writer. Names in square brackets are working names of buttons. About 7 minutes. Port 9402.

## What this level is for

The child catches spinning crates with the robot arm by hand, which is hard and satisfying, and then lets the arm repeat one exact catch, which is quick and perfect. Then one crate arrives whose turn never repeats, and the arm makes the same miss again and again. The child finds out that a robot is best at a job that is the same every time, and that the one odd job in the row wants a person's eye, after which the robot can have the rest back.

Part 2: "Use robot arm for precise work in zero gravity", "Automation excels at stable repeatable tasks".

## Place, camera, time and light

- **Inside the Dome in full daylight**, with the camera close to the great window, so that the window is the picture. Its struts cross the picture as thin white lines, and the Earth's bright sea and cloud fill the lower two fifths.
- **Tomas** is at the arm desk in the left foreground, head and shoulders, turned three quarters towards the window, at least 300 pixels from the bottom of the picture to the top of his head. He watches the claw and reacts to every catch and bump.
- **Reach** comes into the picture from the top right, from its rail, with its elbow in view. Its claw is 110 pixels across and has two fingers that close sideways. Its camera, a round lens beside the claw, turns to look at whatever the claw is near.
- **The crates** drift from right to left along one gentle curve through the middle of the picture. A crate is at least 90 pixels across. Each has one handle bar, 60 pixels long, painted with red-orange and white stripes so that its turning can be read.
- **The cargo rack** is outside at the lower right: an open frame with twelve places.
- **The camera never moves** in this level.

## The arrangement in the picture of 1280 by 524

- Tomas takes the left from 20 to 250 across and 130 to 524 down.
- The catch zone is from 300 to 930 across and 100 to 440 down. Crates enter at 950 and leave at 300, at a height between 200 and 330.
- The evidence column on the right holds the three measures as figures with their words from 100 to 150 down (precision, speed and collisions), the catch strip from 160 to 290 down, and shows the cargo rack below it from 300 to 510 down. Neither can be pressed. A crate's look card opens over the catch strip and closes with the crate.
- The tray in Florence's band holds, in fixed places from the left: "Pause", then [by hand] and [repeat], then the small still button [steady the claw], then the story button at the right end.

## The numbers, in `station/cargo-model.js`

- **A steady crate** crosses the catch zone in 9 seconds and turns once every 4 seconds. Its handle lines up with the claw's fingers twice in each turn, for half a second each time (within 22 degrees). Steady crates differ in size (three sizes) and in speed (9, 8 and 7 seconds to cross); all of them turn steadily.
- **By hand.** The claw follows the pointer at up to 3 units a second, so it trails a fast pointer slightly. A click closes the fingers. The crate is caught if the claw's middle is within 0.6 units of the handle's middle and the handle is lined up. Otherwise the fingers bump the crate, which wobbles, drifts away at one and a half times its speed and comes round again 8 seconds later. A crate that leaves the zone untouched also comes round again. A bump is a collision: it is counted, and the 8 seconds it costs are on the stopwatch.
- **Florence's marks.** For a steady crate she draws two small teal ticks on the crate that travel towards each other and meet at the exact moment the handle is next lined up. They are always exact.
- **Repeat.** Florence gives Reach the turn she has measured, and Reach makes one move: it goes to the place where the crate will be, closes at the moment the handle will be lined up, and carries the crate to the rack. It takes 4 seconds a crate and never bumps a steady crate, whatever its size or speed, because Florence measures each one's speed as it arrives.
- **The strap crate** has a loose strap. Each time the strap flaps, the crate's turn changes, between once every 3 seconds and once every 6, on a fixed list of twelve values so that every play is the same. Reach's repeat closes where a steady handle would be and is between 40 and 70 degrees out every time. By hand it can be caught when the handle is within 30 degrees.
- **The row of crates.** Part one has three steady crates. Part two has nine: four steady, then the strap crate, then four steady. The eight steady crates of part two are, in order, small at 9 seconds, middle at 8, large at 7, middle at 9, then small at 8, large at 9, middle at 7 and small at 7, so that any four of them have at least two sizes and two speeds.
- **Help for a child who is stuck.** After three bumps on one crate by hand, the drawn pointer shows the catch once, and that crate's lining-up widens to 35 degrees.

**Results that must come out** (`model-check.mjs`): Reach's repeat catches every steady crate of all three sizes and speeds with no bump; it misses the strap crate on each of its first six tries, by the same angle on tries that start from the same flap; a hand catch of the strap crate is possible in every 8-second pass.

## Step by step

1. **The pages `told-1` to `told-4`.** `told-1`: Tomas and the cargo (W-C1), with his bubble. `told-2`: how a crate moves, and its striped handle (W-C2), with the teal ring on the first crate's handle. `told-3` is the page to try: move the claw over the crate and click when the two teal ticks meet (W-C3), with "Show me". `told-4`: a click on a crate that is still free looks at it more closely (W-C4). The last page's button is [start catching] (W-C5).
2. **`hand`.** Three steady crates come, one at a time. The child catches each by hand. Each caught crate is carried to the rack with a small tag that shows a hand. The catch strip's upper row fills with one mark for each crate and a small dot for each bump. Florence's sentence stays the same throughout (W-C6). There is no next press with an outline while a crate is free, because the catch is the child's.
3. **`looked` (at any time a crate is free).** A click on a free crate, away from the moment of a catch, stops nothing: the crate carries on, and Florence draws its path as a thin line ahead of it and its turn as small marks round it, and a card in the evidence column gives its size, the seconds it takes to cross, and whether its turn is steady, as words and small pictures (W-C7). This makes `cargo.look`. To tell a look from a catch, a click is a look when the claw is more than 1.5 units from the crate, and a catch when it is nearer.
4. **`asked`, held.** With three crates on the rack, Tomas says in a bubble that nine more are coming and that Reach can repeat a catch (W-C8). Florence says that every crate she has measured turns once every 4 seconds and that she can give Reach that move (W-C9). "Next". Then [by hand] and [repeat] show in the tray with no outline.
5. **`nine`.** Nine crates come. In [repeat] Reach catches each steady crate in 4 seconds, and its tag shows a claw; the catch strip's lower row fills. In [by hand] the child catches as before. The child can change mode between crates at any time.
6. **`strap`.** The fifth crate is the strap crate. In [by hand], Florence draws no ticks and states the fact about its strap (W-C10), and the child catches it by watching the stripes. In [repeat], Reach makes its move and bumps the crate, which comes round again. On the second try a pale copy of the first miss is drawn over the second, so that the child sees that the two are the same.
7. **`missed`, held, after Reach's second miss.** Reach shows its stop sign. Florence says that Reach has made the same move twice and states the fact about the strap (W-C11). "Next". Then [by hand] and [repeat] show with no outline, and the crate carries a yellow ring to be looked at. If the child chooses [repeat], Reach misses in the same way once more and this step returns. If the child chooses [by hand], the child catches the crate.
8. **`rest`, held, when the strap crate is on the rack.** Tomas ties its strap in a knot. Florence says that four crates are left and that each turns steadily (W-C12). "Next". [by hand] and [repeat] show with no outline.
9. **`rack`.** With twelve crates on the rack, the claw folds away. The evidence is the rack itself, with its twelve tags, and the full catch strip. Three result lines show beside it, each a short name of a check with its count and then its mark (W-C13 to W-C15): steady crates caught by repeating, crates caught by hand with their bumps, and the strap crate. Florence's sentence is chosen from the record (W-C16, four cases). The tray shows [catch again] (W-C17), still, and the story button [go on] with the outline.
10. **`again`.** [catch again] offers the same row or a harder one (W-C18): the harder row has smaller and faster steady crates and two strap crates, and the edge of a solar wing hides every crate while it is between 520 and 700 across, so that its handle cannot be seen there. Florence's two ticks for a steady crate are drawn on the wing as the crate passes behind it, and they are still exact. The first result stays pinned as a small strip beside the new one.

## Which press is the next one

While pages show, "Next". While a crate is free, nothing. At every held place, "Next", and after it nothing, because the mode is a decision. At `rack`, [go on].

## Discoveries (each once only)

- `cargo.look`: step 3, when the path and turn are drawn. `at` is the crate.
- `cargo.modes`: when the upper and lower rows of the catch strip each hold at least one caught crate. `at` is the strap.
- `cargo.choose`: at step 9, if Reach's repeat missed the strap crate at least once, the child then caught it by hand, and at least three crates were caught by repeating. `at` is the rack.

The slips rise at the top, beside the map button. A picture of each is needed at the moment it appears, with a crate in the catch zone.

## What each choice changes

The twelve tags on the rack stay on the station for the rest of the game and show on the station map. The Crew Board gains one card under the robot (what Reach's repeat did) and one under the astronaut or the child's hand (the strap crate), from `station/board.js` (W-B1 and W-B2, each in the cases the record can hold).

## The record

`cargo: { first, shown, tags, looked }`, where `first` and `shown` are `{ hand: { caught, bumps }, repeat: { caught, misses }, strap: { repeatMisses, caughtBy } }` and `tags` is the list of twelve. Ready-made: three by hand with two bumps, eight by repeating, the strap crate missed twice by repeating and caught by hand.

## Sounds

No music. The fans' hum; Reach's whirr, which rises and falls with the claw's speed; a neat click on a catch; a soft dull bump on a miss, never a clang; the two falling notes of a stop; Tomas's small sounds of two notes.

## The counts expected

`moveOn` 5, `decisions` at least 5, `nexts` 7, `firstAction` within 30 seconds of the last page, `longestWait` at most 12 seconds.

## The sample path for `play.mjs`

The pages with "Show me"; three crates by hand with one bump; a look at the second crate; [repeat]; four catches; two misses on the strap crate; a look at the strap crate; [by hand] and a catch; [repeat]; four catches; the rack; [go on]. A second path, `--careless`, stays in [repeat] for four misses and then stays by hand to the end.

## Names for `?at=`

`told-1` to `told-4`, `hand`, `looked`, `asked`, `nine`, `strap`, `missed`, `rest`, `rack`, `again`.

## Finished when (each with a picture at both sizes)

1. A crate in the catch zone is at least 90 pixels across and its stripes can be read as it turns.
2. Tomas is at his size and nothing covers his face.
3. Florence's two ticks meet at the moment a catch succeeds, shown in three pictures a quarter of a second apart.
4. Reach's second miss shows the pale copy of its first.
5. The catch strip and the look card never lie over the catch zone, and the top strip is clear.
6. The mode buttons never have the turning outline, and the one in use looks pressed in and carries a mark, not only a different colour.
7. `mouse.mjs` catches three crates by hand with the real mouse.
8. The model's results come out.

## The three things most likely to go wrong

1. The catch may be too hard or too easy for a child of 8 with a laptop's touchpad. The half second and the 22 degrees are a first setting; the builder tests with the real mouse at normal speed and tunes them, and says so.
2. On the cloud machine the picture is drawn once or twice a second, so the model must run on its own clock and not on the pictures drawn.
3. A click meant as a look may be taken as a catch. Keep the rule of 1.5 units and show it on page `told-4`.

## The measures, the stopwatch and Florence's steadying (Part 2's record)

The record says that "precision, speed and collision count matter" and that "Florence can stabilise or predict motion, but the child still controls the operation". These are in the level as follows, and they win over anything above that disagrees.

- **Three measures stand as figures at the top of the evidence column, each with its word (W-C20), from the first crate to the rack.** Precision is the distance between the claw's middle and the handle's middle at the moment of each catch, in centimetres, where one unit of the model is 50 centimetres; the figure shown is the average of the catches so far. Speed is a stopwatch in seconds, as figures, which runs while a crate is free and stops while a held place waits; it also shows the seconds for each crate. Collisions is the count of bumps. Each measure is kept separately for catching by hand and for Reach's repeat.
- **A crate can be knocked away.** A bump sends the crate out of the catch zone, it is counted as a collision, and the crate is back 8 seconds later with the stopwatch still running.
- **[steady the claw].** While it is on, Florence holds the claw beside the free crate, moving with it at the crate's own speed, 0.4 units from the handle, so the child only has to make the last small move and time the grip. It can be turned on and off at any time when the child is catching by hand, it shows in words whether it is on, and it never has the turning outline. The first time it is pressed Florence says what she is doing (W-C21). Catches made with it on carry a small teal mark on the catch strip. For the strap crate she still steadies the claw beside the crate and still draws no ticks.
- **The word "automation"** is explained once, by Florence, in W-C9, because the closing's first prompt uses it.
- **At `rack` the measures stand side by side** in two short rows above the three result lines: by hand, and Reach's repeat, each with its precision in centimetres, its seconds for each crate and its collisions. With the ready-made record they read: by hand, 14 centimetres, 11 seconds a crate and 2 collisions; repeat, 0 centimetres, 4 seconds a crate and 0 collisions on the eight steady crates, and 2 collisions on the strap crate.
- **[catch again]** keeps the first run's two rows pinned above the new ones, so that the child can beat their own figures.

**More results that must come out** (`model-check.mjs`): Reach's repeat has a precision of 0 centimetres and 4 seconds a crate on every steady crate; a bump adds exactly 8 seconds; with [steady the claw] on, a click at the moment the ticks meet always catches a steady crate.

**More names for `?at=`:** `steady`, `rack-figures`, `again-hidden`.

**Also finished when:** the three measures can be read as figures with their words at both sizes during a catch; the two rows at `rack` match the record; a crate behind the solar wing shows Florence's ticks on the wing.

## Words this level needs

- **W-C1.** Page `told-1`, with Tomas's bubble. It must say that the week's cargo is drifting past, that every crate is turning, and that Reach will catch them.
- **W-C2.** Page `told-2`. It must say that nothing stops by itself up here, so a crate keeps drifting and turning, and that the claw must close on the striped handle.
- **W-C3.** Page `told-3`, the page to try. It must ask the child to move the claw over the crate and click when the two marks meet.
- **W-C4.** Page `told-4`. It must say that clicking a crate from further away shows how it is moving.
- **W-C5.** The last page's button. Working name [start catching].
- **W-C6.** Step `hand`, the live instruction. It must say the same as W-C3 in fewer words and that a crate that gets away comes round again.
- **W-C7.** The look card. Three short labels with their values: size, seconds to cross, and whether the turn is steady or changing.
- **W-C8.** Tomas's bubble at `asked`. It must say that nine more are coming and that Reach can do the same catch again and again.
- **W-C9.** Florence at `asked`. It must say that every crate she has measured turns once every 4 seconds, and that she can give Reach that move to repeat. It must also use the word "automation" once and say in the same sentence or the next what it means: a machine doing a job by itself, the same way each time.
- **W-C10.** Florence at the strap crate, by hand. It must state that this crate has a loose strap and that its turn changes each time the strap flaps. It must be a fact and must not say that she cannot do something.
- **W-C11.** Florence at `missed`. It must say that Reach has made exactly the same move twice, and state the same fact about the strap.
- **W-C12.** Florence at `rest`. It must say that four crates are left and that each one turns steadily.
- **W-C13 to W-C15.** Three result lines, each a short name of a check with a place for its count: crates caught by repeating, crates caught by hand and how many bumps, and the strap crate.
- **W-C16.** Florence at `rack`, four cases: the child used both modes well; the child did everything by hand; Reach kept missing the strap crate and the child let it; a mixture. Each must say only what happened, with counts.
- **W-C17.** The button [catch again].
- **W-C18.** The choice of the same crates or harder ones. Two short labels.
- **W-C19.** The two mode buttons. Working names [by hand] and [repeat]. The words must be short and must not use the word "automatic".
- **W-B1 and W-B2.** Two cards for the Crew Board, in the cases of the record: what Reach's repeat did, and what happened with the strap crate.
- **W-C20.** The words for the three measures and their units, for the figures in the evidence column and the two rows at `rack`: precision in centimetres, speed in seconds, and collisions.
- **W-C21.** The button [steady the claw], with its words for on and off, and Florence's sentence the first time it is pressed. The sentence must say that she is holding the claw beside the crate and that the grip is still the child's.
