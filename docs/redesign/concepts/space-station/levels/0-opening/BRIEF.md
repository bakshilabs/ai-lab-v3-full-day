# Level 0: the opening, "Three small jobs"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` (W-O1 and so on) and come from the writer; a builder writes none. Names in square brackets are working names of buttons. The ride, the hatch and the pages are the 2 minutes of introduction and briefing in the record's time plan; the first tries and the Garden, from `jobs` onward, are 2 and a half minutes of the core. Port 9401.

## What this level is for

The child arrives, hears the owner's mission briefing, and in two minutes tries three very small jobs with their own hand. Each job turns out to suit a different member of the team: a robot for the job that is the same every time, a person for the job that is a muddle, and Florence for the job that is all numbers. The child also chooses the colour and emblem of the Garden, which will arrive on Station Expansion Day wearing them.

## Before the level's own scene

The title screen, the world map with twelve finished towns, the sign in the sky and the 12-second ride up from Rocket Base are section 6 of the direction and are made with the shared world module. Chapter 3 of that module, with the sign in the sky, is built by the map builder first (`../../../mars-chapter/AGREEMENT.md`, section 4.3), and this level builds no stand-in for it. Florence's band holds W-O1 from the first moment of the arrival, W-O2 from the moment the sign pops, and W-O3 for the whole ride. Nothing of the Hub is built or run until the capsule has latched.

## Place, camera, time and light

- **Inside the Hub at orbital noon.** The round fore hatch has just opened behind the camera. The room is white with teal straps and rails. Bright blue-white light comes up through the down hatch from the Dome's window, and the Earth can be seen through it.
- **The camera** floats at the height of a face, just inside the fore hatch, looking aft across the room. It moves once, for 3 seconds, as the child floats in (name `hatch`), and then never moves in this level.
- **The people.** Tomas floats on the left beside a wall panel, at least 210 pixels tall. Zara floats in the middle, further back, at least 190 pixels tall, with a closed net bag on a cord. Noor floats on the right, the other way up, at least 190 pixels tall, beside the gauge wall. Bobbin hovers between Tomas and Zara. Through a small round window above Zara, Reach's claw can be seen outside; it opens and closes once when the child arrives.
- **Zara's exact place** (`../../station/ANSWERS.md`, decision 1): her middle is at 583 across, the top of her head is no higher than 272 down, and she is at least 200 pixels tall. She has Rocket Base's short curly hair and no ponytail, so her head stays below the round pictures at the head of the Crew Board. All three round pictures are whole in every picture of this level.
- **The Crew Board** is on the back wall behind Zara, empty, with its three small pictures at the head of three columns.
- **The knitted kestrel** floats on its string beside the fore hatch, at the left edge.

## The arrangement in the picture of 1280 by 524

- The bolt panel is on the left wall from 60 to 330 across and 150 to 420 down. It has twelve bolts in three rows of four, and each bolt's face is 56 pixels across.
- The net bag and the eight things that drift from it use the middle, from 380 to 900 across and 100 to 430 down.
- The gauge wall is on the right from 940 to 1250 across and 120 to 420 down: forty small round gauges in five rows of eight, each 34 pixels across. In this level nothing opens in the evidence column, so the gauge wall may stand in it.
- The result strip stands along the bottom of the picture from 436 to 516 down. No pressable thing enters it.
- The three teammate buttons, when they show, stand in the tray in Florence's band, in the fixed order [astronaut], [robot], [Florence], each with a small picture as well as its word.

## The numbers, in `station/float.js` and the level's own small table

- **Bolts.** A click turns one bolt home in half a second. Bobbin turns a bolt home in half a second and every one ends with its slot exactly upright. Tomas turns one in 2 seconds, and two of every eight end with the slot a little off upright. Florence has no hands.
- **The bag.** Eight things leave the bag at 0.4 units a second in eight fixed directions, each turning, and bounce softly off the walls. A click on one sends it to the bag in 1 second. Zara gathers five in 6 seconds. Bobbin flies to the five places where its diagram of a tidy bag says the things belong, finds one thing there by chance, and stops after 10 seconds with one of five.
- **The gauges.** One gauge, in row 3, place 6, moves its needle by one small step every 2 seconds. The others are still. Florence rings it at once. Noor finds it in 12 seconds, moving her finger along the rows. Bobbin looks at the gauges one at a time in order and reaches it in 22 seconds.

## Step by step

1. **`hatch`.** The hatch wheel turns, the door swings, and the camera floats in. Noor waves, the other way up. The music and hum fall away for two seconds as the Earth shows in the down hatch. No words are needed during the move; W-O3 is still in the band.
2. **The pages `told-1` to `told-4`.** `told-1` is the owner's approved mission briefing, word for word (W-O4). `told-2` says who the three astronauts are (W-O5), and each waves at their name. `told-3` says who Reach and Bobbin are (W-O6), with the teal ring on Bobbin. `told-4` is Florence on what she does on the station and that she has no hands (W-O7). The last page's button is [try the jobs] (W-O8).
3. **`jobs`.** Three yellow rings show in the picture: on the bolt panel, on the net bag and on the gauge wall. The child may take them in any order. The ring on the bolt panel has the turning outline first, then the first of the others that is not yet done. Florence's sentence asks the child to try each job (W-O9).
4. **`bolts`.** The child clicks the panel's ring. Four of the twelve bolts carry yellow rings, and the child turns them home one by one. Then Florence asks who should turn the other eight (W-O10), and the three teammate buttons show with no outline. On [robot], Bobbin does the eight in 4 seconds and Florence says what happened (W-O11). On [astronaut], Tomas does them in 16 seconds, two end off upright, Bobbin straightens them, and Florence says what happened (W-O12). On [Florence], nothing moves and she says that she has no hands (W-O13), and the buttons stay. After a result, a small still yellow button [see another] puts the eight bolts back so that another teammate can be tried.
5. **`bag`.** The child clicks the bag's ring. Zara opens the bag, eight things drift out, and Florence asks the child to catch three (W-O14). Any three clicks on drifting things do it. Then she asks who should catch the other five (W-O15). On [astronaut], Zara gathers them in 6 seconds (W-O16). On [robot], Bobbin tries its tidy places, catches one, stops with its stop sign, and shows its diagram beside the muddle on its screen (W-O17); Zara then gathers the rest. On [Florence], she has no hands (W-O13 again). [see another] lets the things out again.
6. **`gauges`.** The child clicks the gauge wall's ring. Florence says that one of the forty needles is moving and asks the child to find it (W-O18). A click on a still gauge makes it nod with the soft note. After a right click, or after three other clicks, or after 10 seconds, she asks who should watch all forty (W-O19). On [Florence], the ring is on the moving gauge at once (W-O20). On [astronaut], Noor finds it in 12 seconds (W-O21). On [robot], Bobbin finds it in 22 seconds (W-O22). [see another] is offered as before.
7. **`board`.** When all three jobs have a result, the Crew Board's three columns each take one small card: the bolts under the robot, the bag under the astronaut, the gauges under Florence. The cards say only what the child saw; they are W-O23 to W-O25. The story button [go on] shows (W-O26). A child who chose a slower teammate each time still gets the same three cards, because the cards record what each teammate did best when it was tried; a teammate the child never tried at a job gets its card from the ready-made result, shown as a short replay on the card when it is clicked.
8. **`garden`.** Noor turns the right way up and holds out a small model of the Garden, 220 pixels across, in the middle of the picture. Florence says what the Garden is and asks the child to choose its colour and emblem (W-O27). Five colour swatches stand in a row under the model: teal, red-orange, deep blue, green and pink. Four emblems stand under them: a leaf, a star, a wave and a sunrise. None is yellow. A click on a swatch or an emblem changes the model at once. Nothing has the turning outline until the child has clicked one of each; then [keep it] has it (W-O28).
9. **`end`.** Tomas, in a bubble, says that the week's cargo has arrived and is drifting past the Dome (W-O29). The level ends and the joined game returns to the station map.

## What each choice changes

The colour and emblem are written to the record and are on the Garden in Station Expansion Day, on the station map, in the Studio and on the postcard. The three cards on the Crew Board stay there for the whole game.

## How the child tries again

[see another] in each job, as often as the child likes. From the station map, the opening's plate opens the level at `garden`, without the ride, so that the colour and emblem can be changed at any time.

## The record

`garden: { colour, emblem }`, ready-made `{ colour: 'green', emblem: 'leaf' }`. `opening: { tried: { bolts: [...], bag: [...], gauges: [...] } }`, the teammates the child tried at each job, in order.

## Discoveries

None. The glass shows in the band from `told-1` onward.

## Sounds

The hatch wheel and the swing of the door; the fans' hum; a small ratchet for a bolt and a neat click as it seats; Bobbin's puffs and three round notes; the two falling notes of a stop; soft bumps of things on walls; a single clear note when Florence rings the gauge.

## The counts expected

`moveOn` 3, `decisions` 5, `nexts` 4, `firstAction` within 30 seconds of `hatch`, `longestWait` at most 12 seconds except Bobbin's 22 seconds at the gauges, which the child chose and can leave with [see another].

## The sample path for `play.mjs`

The ride skipped with `?at=hatch`; the four pages; bolts with [robot]; bag with [robot], then [see another] and [astronaut]; gauges with one wrong click, then [Florence]; [go on]; deep blue and the wave; [keep it]; the end.

## Names for `?at=`

`title`, `map`, `ride`, `hatch`, `told-1` to `told-4`, `jobs`, `bolts`, `bolts-asked`, `bolts-robot`, `bolts-astronaut`, `bolts-florence`, `bag`, `bag-asked`, `bag-astronaut`, `bag-robot`, `gauges`, `gauges-asked`, `gauges-florence`, `gauges-astronaut`, `gauges-robot`, `board`, `garden`, `end`.

## Finished when (each with a picture at both sizes)

1. The sign in the sky is on the screen when W-O2 asks for a click, and not before.
2. The ride is one move from the pad to the latch, with W-O3 in the band throughout.
3. All three people are at their sizes and Noor is the other way up.
4. Each of the nine results (three jobs by three teammates) shows what the numbers above say, and the strip under it gives the seconds as a count.
5. Bobbin's stop at the bag shows its stop sign and both pictures on its screen.
6. The model of the Garden changes with every swatch and emblem, and no swatch is yellow.
7. The teammate buttons never have the turning outline.
8. No pressable thing is in the top strip or the bottom strip, and the map button is clear.

## The three things most likely to go wrong

1. The gauges are small. They are not targets that the game depends on, but a click must still land: give each a click area of 38 pixels and test it with the real mouse.
2. The drifting things may drift under the map button or into the bottom strip. Keep them inside the middle area with soft walls.
3. Three jobs with the same three buttons can feel like a worksheet. Keep each job's own hand-work first and quick, and make each result a small piece of comedy with its own timing.

## Words this level needs

- **W-O1.** World map, Florence's band, from the first moment of the arrival. It must say that the city has finished its twelve pieces of work and that Kestrel flew from Rocket Base. It must not ask for a click.
- **W-O2.** World map, Florence's band, when the sign pops. It must ask the child to click the sign "Space Station" to follow Kestrel up.
- **W-O3.** The ride, Florence's band, for all 12 seconds. One sentence: the child is in Kestrel with Zara and Tomas, on the way to Lantern Station, which goes round the Earth.
- **W-O4.** Page `told-1`. Part 2's approved mission briefing, word for word, and not rewritten: "Astronauts, robots and Florence all have important jobs on the space station. They each have different strengths. Can you create a team that works brilliantly together?"
- **W-O5.** Page `told-2`. It must name Zara (pilot, goes outside), Tomas (works the robot arm) and Noor (the scientist, who has lived here for six months), in one or two sentences.
- **W-O6.** Page `told-3`. It must name Reach, the long robot arm outside, and Bobbin, the small flying helper, and say that each does exactly what it has been shown.
- **W-O7.** Page `told-4`. Florence says that she reads every gauge on the station at once and works things out from the numbers, and that she has no hands. It must sound like a plain fact and not a sorrow.
- **W-O8.** The button on the last page. Working name [try the jobs].
- **W-O9.** Step `jobs`. It must say that there are three small jobs and ask the child to try each.
- **W-O10.** Bolts, asked. It must say that the child turned four bolts and ask who should turn the other eight.
- **W-O11.** Bolts by Bobbin. It must say that Bobbin turned eight bolts in 4 seconds and that every one is exactly the same.
- **W-O12.** Bolts by Tomas. It must say that Tomas took 16 seconds, that two bolts were a little off, and that Bobbin straightened them, with no blame.
- **W-O13.** Florence when given a job for hands. One sentence: she has no hands, and she asks the child to choose someone who has.
- **W-O14.** Bag, opened. It must ask the child to catch three of the floating things by clicking them.
- **W-O15.** Bag, asked. It must ask who should catch the other five.
- **W-O16.** Bag by Zara. It must say that Zara caught five things in 6 seconds, although every one was somewhere different.
- **W-O17.** Bag by Bobbin. It must say that Bobbin went to where its diagram says each thing belongs, that the things were not there, that it found one of five, and that it stopped. A short bubble for Bobbin is also needed, saying that this does not match its diagram and that it is stopping.
- **W-O18.** Gauges. It must say that one of the forty needles is moving and ask the child to click it.
- **W-O19.** Gauges, asked. It must ask who should watch all forty gauges.
- **W-O20.** Gauges by Florence. It must say that she reads all forty at once and that the moving one is ringed.
- **W-O21.** Gauges by Noor. It must say that Noor found it in 12 seconds, looking along each row.
- **W-O22.** Gauges by Bobbin. It must say that Bobbin looked at one gauge at a time and found it in 22 seconds.
- **W-O23 to W-O25.** Three cards for the Crew Board, one sentence each: what the robot did with the bolts, what the astronaut did with the bag, what Florence did with the gauges. Each must be a fact with its count, not praise.
- **W-O26.** The story button. Working name [go on].
- **W-O27.** The Garden. It must say that a new room called the Garden is on its way, that food for the journey to Mars will be grown in it, and ask the child to choose its colour and emblem.
- **W-O28.** The button. Working name [keep it].
- **W-O29.** Tomas's bubble at the end. It must say that the cargo has arrived and is drifting past the Dome, and that he could use a hand.
- **W-O30.** The three teammate buttons, used in the opening and in Station Expansion Day. Working names [astronaut], [robot] and [Florence].
- **W-O31.** The button [see another]. It must say that the child can see another teammate do the same job.
