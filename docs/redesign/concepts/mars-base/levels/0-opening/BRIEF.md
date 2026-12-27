# Level 0: the opening

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads comes from the writer's file; the numbers W1 to W12 are in `../../WORDS-NEEDED.md`. Where a sentence has not arrived, the place stays empty and you list it in `game/NEW-WORDS.md`. About 2 minutes. Port 9440.

## What this level is for

The child arrives at a home on Mars, makes it their own with a stripe and a flag, meets the four people, Keeper and Scoot, and learns one thing: Keeper is sure that the Bunk Room is warm, and Idris is standing in it in a blanket. The child sees the Chain once, as a real line in the base, before anything is asked of them.

## Place, camera, time and light

- **The title screen** comes from `../../../world/title.js`: the game's name and one "Start" button. Nothing of this level runs behind it.
- **The chapter's map** is shown next if a shared Mars map exists (direction, section 6). If it does not, go straight to the ride.
- **The ride** is on the plain at 16:40 on Sol 1. The camera sits behind and above the rover's back seat, a little to the left, so that Idris's shoulders and hands on the wheel are in the lower left of the picture and the plain, the cliff and the base are ahead. The sun is behind the camera. The lander stands 120 pixels tall at the start, behind the rover in a first backward look of two seconds, and is then left behind.
- **The arrival view** is the base view of section 7 of the direction, which the ride ends in without a cut.
- **The Bunk Room view** is the last picture: the camera is inside the Bunk Room at a child's eye height, looking along the room from its doorway towards the round window. Idris stands in the middle of the picture wrapped in a blanket, 300 pixels tall, with breath showing. The heat sensor is on the wall to his right at the height of his shoulder, 70 pixels across, and its window shows 21 in figures.

## Who is there

Idris drives. Commander Noor, Emeka and Mei stand in the open Airlock door as the rover arrives, each 110 pixels tall in the base view, and wave. Mei holds Gerald. Scoot rolls out to meet the rover. Keeper is seen through the dome.

## The arrangement of the screen at 1280 by 720

- Florence's band and the round map button are as section 12 of the direction gives them. The map button is not shown during the title, the map or the ride.
- **The briefing sheet** (step 4) is a pale paper sheet 520 pixels wide, standing at the left of the picture from 60 to 580 pixels across and from 90 to 430 down, so that the base's Control Room dome and the east half of the base stay in view to its right. It holds the approved mission briefing in words of at least 20 pixels. It has no dark edge and no yellow.
- **The stripe tins** (step 5) are five paint tins, each 84 pixels across, in a row on the ground in front of the base from 370 to 910 pixels across at 470 down, with yellow rings. **The flag cards** (step 6) are four cards, each 110 by 110 pixels, in the same place.
- **The Chain** (step 7) is drawn in the base itself: the heat line lights up from the Bunk Room's sensor, down to the Crawl Way, along to the Control Room, through Keeper, and out to the Bunk Room's heater. The five pictures of the Chain stand above the five places as white pictures with a dark edge, each 56 pixels, and appear one at a time.

## Step by step

1. **Title.** The child presses "Start".
2. **The map of Mars.** It comes from `../../../world/mars/`, which the map builder makes first (`../../../mars-chapter/AGREEMENT.md`, section 4): Mars Landing shows as finished and the base rises under the cliff. The sign "Mars Base" pops and is the next press. Florence's sentence W1 is in the band from the start of the arrival.
3. **The ride,** 20 seconds, with "Skip the ride" in the band. Florence's sentence W2 is in the band for the whole ride. The windows of the base come on one at a time, from the Common Room westward, each with one note of the base's chord.
4. **The briefing.** The sheet stands in the picture with the approved mission briefing (W3: the owner's words with the one change of item A1 in `WORDS-NEEDED.md`, which gives the deciding to the base's computer so that Florence is never the one misled). Florence's band holds W4, which tells the child who she is in this game. The child presses "Next".
5. **The stripe.** Five tins: teal, coral, sky blue, leaf green and violet. A click on a tin paints the base's stripe at once, with a roller's squeak. The child may change it as often as they like, and then presses "That is my base".
6. **The flag.** Four emblems: a fern, two moons, a rover wheel and a mountain. A click raises that flag on the dome. The child presses "Go on".
7. **The Chain, once.** Commander Noor's bubble (W5) says that Keeper looks after the air, the heat and the water. The heat line lights up along its five places, one place for each "Next" the child presses, with the picture and the stage's name above each place and Florence's one sentence for each (W6 to W10). These are five held sentences. At the third, Florence says once that engineers call a brain a model.
8. **The cold room.** The camera goes into the Bunk Room. Keeper's bubble from the wall speaker (W11) says that the Bunk Room is at 21 degrees and that all is well. Idris, in his blanket with his breath showing, looks at the sensor and then at the child. Florence's sentence W12 says what the sensor shows and what can be seen in the room, side by side, and gives no verdict. The child presses "Go on" and arrives at the base view, where Sensor Hunt's plate is the next press.

## Where the words wait, and which press is the next one

Nothing moves on by itself except the ride, which can be skipped. The next press is "Start"; the sign; none during the ride; "Next" on the briefing; none of the tins, because the colour is the child's own, and then "That is my base" once a tin has been clicked; "Go on" once a flag has been clicked; "Next" on each of the five held sentences; and "Go on" in the Bunk Room. No discovery is made in this level. There is no "Pause", because nothing is played against a clock.

## What each choice changes

The stripe and the flag are drawn on the base in every outdoor picture of the game, on Scoot's tray, on the crew's jumpers, in the studio's first module and on the postcard.

## How the child tries again

The stripe and the flag can be changed as often as the child likes before each is confirmed. From the base view, a click on the dome's flagpole opens this choice again at any time in the game.

## The record

Field `mark`: `{ stripe, flag }`. Ready-made value: `{ stripe: 'teal', flag: 'fern' }`.

## Sounds

The thin wind and the crunch of wheels; one note of the chord for each window; the roller; a small flap for the flag; Keeper's two wooden notes; the kit's note for each choice. Inside the Bunk Room the chord is missing its low note, because the heater is off.

## The counts expected

Presses that only move on: 5 ("Start", the sign, "That is my base", "Go on" twice). "Next" presses: 6. Decisions: 2. Longest wait: 20 seconds (the ride, which can be skipped). First action: "Start" at once.

## The sample path for `play.mjs`

Press "Start"; press the sign if the map is there; ride; wait 30 seconds on the briefing without the mouse, to prove that it waits, and press "Next"; choose coral, then teal; confirm; choose the fern; go on; press "Next" five times; go on. A second path, `--early`, uses "Skip the ride".

## Names for `?at=`

`title`, `map`, `ride`, `briefing`, `stripe`, `flag`, `chain-1` to `chain-5`, `cold`, `end`.

## Finished when

- The title shows only the name and "Start", and the ride has not started behind it.
- The ride never reverses, jumps or changes scale, and ends in the base view without a cut.
- The briefing sheet's words are whole at both sizes and are exactly the words of item A1 as the writer returns them.
- The stripe and the flag change on the real base at once and can be seen plainly behind the tins and cards.
- Each of the five places of the heat line is inside the picture and is not covered by a bubble, and each picture of the Chain stands over its own place.
- In the Bunk Room, Idris's face, his breath, the frost on the window and the figure 21 can all be read in one picture, at both sizes.
- Nothing in any picture that cannot be clicked is yellow, including the low sun, the lamps and the rover.
- Only one thing has the turning outline in every picture, and nothing glows.

## The three things most likely to go wrong

1. The base looks like a model on a table because nothing gives its size. Keep the rover, Scoot and the three waving people in front of it, and keep the cliff's foot in the picture.
2. The heat line cannot be followed because the rooms are busy. Dim everything else to two thirds while the line is lit, and make the travelling triangle at least 14 pixels.
3. The cold cannot be seen. The breath must be a pale puff at least 40 pixels wide that rises and fades every three seconds, and the frost must cover a third of the round window.
