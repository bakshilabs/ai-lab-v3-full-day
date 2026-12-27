# Level 0: the opening

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. No sentence for a child is written in this brief. Every sentence, label and button has a number (W for sentences and buttons, N for names and labels) and is listed in `../../WORDS-NEEDED.md` with what it must say; the words come from the writer's file. About 3 minutes, of which about 1 is the title, the map, the briefing and the ride. Port 9461.

## What this level is for

The child arrives from Mars Base, sees the green dome open out of the red desert, meets the four people and Dibber, makes a first mark on the place, and plants the first four seedlings by hand. It ends with the reason for the whole hour: twelve people, packets running low, and a machine that has never grown anything.

## The title, the map, the briefing and the ride

These are built with the shared world module and follow section 6 of the direction exactly. This level builds no title, map or arrival of its own.

1. The title screen, made by `titleBeat({ name: 'Mars Farm', onStart })`.
2. The Mars map, with `arrive()` and `worldState('mfarm')`. Florence's sentence W1 is in her band from the first moment.
3. The approved mission briefing, exactly as the owner gave it (direction, section 6, item 3), in the shared briefing card if it exists and otherwise as a held sentence (`hold()`, name `briefing`). After "Next", the sign of Mars Farm is the next press.
4. The ride of 12 seconds on the seedling trolley through the tube, with W2 in the band for the whole ride and the skip button W3 for a child who has seen it before. The builder writes a route file for the journey engine in `../../../city-streets/journey/`, runs `checkPath()` and `compareCamera()` on it under Node, and reports the result.
5. Nothing of the scene below is built or started until the trolley has arrived.

Chapter 3 of the shared world module, with the map of Mars, is built by the map builder first (`../../../mars-chapter/AGREEMENT.md`, section 4), and this level builds no stand-in for it. `?at=arrive` starts at step 1 below without the module.

## Place, camera, time and light

- **Just inside the dome's west door, on sol 1 in the middle of the afternoon.** The sky through the glass is clear salmon, and the shadows of the ribs lie long across the tiled floor.
- **The camera** stands at a child's eye height one square inside the door and looks north-east across the dome. It does not move in this level after the arrival.
- **In the 1280 by 530 picture:** Yusuf stands at the left, from 110 to 330 pixels across, at least 360 pixels tall, turned half towards the child. Leila stands in front of him and to the right, from 380 to 520 across, at least 250 pixels tall, with her camera. Dibber hangs from its rail at the top centre, from 560 to 760 across and from 40 to 260 down, grey, with its eye closed and its chest display dark. Rack 1 runs across the lower right, from 700 to 1240 across and from 300 to 470 down, empty, with four planting holes that can each be seen clearly. The trolley with four seedlings in a row stands at the bottom centre, from 480 to 700 across and from 400 to 520 down. The Measure Frame hangs above the right, from 900 to 1060 across and from 30 to 170 down, with no card and no beads. The greenhouse tank is not in this picture: the camera is turned 6 degrees to the left of its first place so that the tank is wholly outside the right edge. Two flat trays of red lettuce seedlings stand on the low shelf under rack 1, from 760 to 1000 across and from 395 to 440 down, each tray 110 pixels wide with twelve seedlings about 30 pixels tall; they are toys and cannot be pressed. Each seedling on the trolley is at least 110 pixels tall. Pilar stands in the tunnel door at the far left, from 30 to 130 across, small, at least 150 pixels tall, until she walks in. (Changed by `dome/ANSWERS.md`, 22 December 2026.) Through the glass behind everything are the rust plain, the solar field and the far mesas.
- **The action place** is a strip above the band from 440 to 840 across and from 450 to 515 down. It holds the four colour swatches and nothing else.

## Step by step

1. **Arrival** (held with `hold()`, name `arrive`). The trolley stops. Yusuf lifts a hand. Yusuf's bubble: W11. Florence: W12. The next press is "Next".
2. **Meeting Dibber** (a page, name `dibber`). Dibber glides down a little, its eye opens, it looks at the child and then at the seedlings, and its chest shows a dash. Leila's bubble: W13. Florence: W14. `point()` rings Dibber.
3. **The child's colour** (a decision, name `colour`). Four swatches appear in the action place: teal, coral, violet and leaf green. None is yellow; each sits on a yellow raised tile so that it reads as pressable. A click paints Dibber's band in that colour with one spin, and the pennant seen through the glass at the airlock changes to match. The child can change the colour as often as they like. Florence: W15. No swatch has the turning outline, because this is the child's own choice. After the first choice the story button "Next" appears at the right end of the band and takes the outline.
4. **Planting** (a page that asks the child to try, name `plant`). `point()` rings the first seedling and then the first hole. Florence: W16. The child drags a seedling from the trolley to a hole in rack 1, or clicks a seedling and then a hole. The seedling drops in with a small bounce, white roots show in the clear pipe, and water starts to run past them. "Show me" plays a drawn pointer that carries the first seedling to the first hole. The page is complete when all four are planted, or when "Show me" has been watched and the child presses "Next", in which case Yusuf plants the rest.
5. **Why it matters** (held, name `why`). Pilar walks in from the tunnel with one silver packet in her hand and holds it up. Pilar's bubble: W17. Yusuf clips a blank care card to rack 1. Florence: W18.
6. **The end.** The story button at the right end of the band carries the words given by `?next`, or W19 when the level is opened by itself.

## Where the words wait, and which press is the next one

Nothing moves on by itself. The briefing, the two held places and the two pages wait for the child. One bubble is open at a time, and no bubble lies over the swatches, the seedlings, the holes or Dibber's face. The next press is: "Next" at each held place and page; nothing at the swatches until one is chosen; the first seedling that has not been planted on the planting page.

## Discoveries

None. The discovery glass is hidden until the trolley arrives and is shown from step 1.

## What each choice changes

The colour is Dibber's band, the pennant and the string of every paper tag for the rest of the game. The four seedlings are the child's tomatoes in Greenhouse Tuner.

## The record

Field `band`: `{ colour, planted }`. `colour` is one of `teal`, `coral`, `violet`, `leaf`. `planted` is how many of the four the child planted by hand. Ready-made value: `teal` and 4.

## Sounds

The trolley's wheels and the door sliding; the fans, the drip and the bees; Dibber's waking notes; a wet brush stroke and a spin for the colour; a soft pop and a glug for each seedling; the tune at the end. Flowerbed Fields plays, carried through from the map.

## The counts expected

Presses that only move on: 1. "Next" presses: 5 (the briefing, two held places and two pages). Decisions: 1, the colour. Longest wait: 12 seconds, the ride. First action: "Start" on the title.

## The sample path for `play.mjs`

Start, wait for the map, read the briefing and press "Next", press the sign, ride, then: "Next"; "Next"; choose coral, then violet, then "Next"; drag four seedlings; "Next"; finish. On every held place and page the script waits 30 seconds without the mouse and confirms that the words have not changed. `--again` uses the skip button for the ride and "Show me" on the planting page. `--size` takes `1366x768`.

## Names for `?at=`

`title`, `map`, `briefing`, `ride`, `arrive`, `dibber`, `colour`, `plant`, `why`, `end`.

## Finished when

- The door opening on the green dome is a picture to be proud of: red outside, white light and strong green inside, with Yusuf large at the left.
- Each of the four people and Dibber is at the size given, and no bubble covers a face that is speaking.
- The colour changes Dibber's band and the pennant at the same moment, and can be changed again.
- A seedling follows a drag exactly, a drop outside a hole returns it to the trolley with a kind sentence from Florence (W16b), and click-then-click works as well.
- The briefing is word for word the owner's.
- Nothing of the dome scene runs behind the title, the map or the ride.
- Every pointing ring rings its target and stays on the screen at both sizes.

## The three things most likely to go wrong

1. The reveal is weak because the tube is as bright as the dome. Keep the tube dim and red-lit and let the dome be the brightest thing in the game so far.
2. The four holes in rack 1 are too small to hit. Each is at least 70 pixels across, with a yellow ring.
3. Dibber looks like a lamp. Its eye, lid and band must read as a face and a body at a glance, and it must look at the child within the first second.
