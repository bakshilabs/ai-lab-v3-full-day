# Level 3: "Relay Repair"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads comes from the writer's file; this brief names each by its number in `../../WORDS-NEEDED.md` and says what it must say. About 9 minutes. Port 9484.

## What this level is for

The child mends the network after the gust, and learns four things by doing them. A mast can look perfectly healthy and still damage every message that passes through it. The nearest way is not always a safe way. Sending everything round by one mast, to be careful, can jam that mast. And a repair has not worked until a test message has gone through it and come out whole. Part 2: "Draw temporary routes, prioritise emergency traffic and avoid the damaged node."

## Place, camera, time and light

- **The edge of Signal Ridge at 18:30**, at the blue sunset. The sun is small and low at the left edge of the picture with a blue glow round it, the sky above is dusky rose, the first stars are out, and dust from the gust still hangs over the plain in pale bands. Mast lamps and dome windows are lit. This is the picture of the game.
- **The camera** stands on the ridge edge beside the Signal House, at a child's eye height, looking north over the whole plain and slightly down. It never moves.
- **The places on the plain**, each with a yellow ring 56 pixels across drawn on the ground at its foot, at these centres at 1280 by 720: Greenhouse (215, 315), North Mast (400, 300), Ice Well (470, 200), Far Mast (760, 190), Landing Field (960, 175), Cliff Station (1200, 215), Canyon Mast (1090, 270), Crater Mast (860, 340), Rover Garage (700, 410), the Base (930, 440). The Signal House is the place where the child stands; its roof aerial rises in the foreground with its ring at (640, 490). Near places are large and far places are small, but every ring is the same size. No two are closer than 84 pixels.
- **Beams** are threads of light across the dusk. A beam that works is steady. A beam that is down is not drawn at all; its two dishes hang askew and spark faintly.
- **Rafi** kneels at the bottom left beside the crate, between x 20 and 250 and below y 345, at least 185 pixels tall kneeling, his face towards the camera. **Three field dishes** stand on yellow plates in front of the crate at (300, 490), (390, 490) and (480, 490), each in the child's colour. A small hopper drone waits on the crate lid.
- **The close-up window** is round, 150 pixels across, with a dark rim, at x 20 to 170 and y 100 to 250. It opens when a place is clicked, and nowhere else. **Canyon Mast's switch** appears under it, at x 20 to 170 and y 258 to 314, only while Canyon Mast's close-up is open: a two-way switch drawn as a mast with a bead passing through it, or stopping at it.
- **The test button** (W3.8) is at (1090, 490) and **the evening button** (W3.12) at (1210, 490).
- **The arrival boards.** After a test, a small flat sign stands over each place with people, showing the three shapes that arrived there. It only tells and has no box.
- **The result strip** is pale paper at x 280 to 900 and y 100 to 138, shown only after the evening run.
- **The waiting lever** appears at (330, 370), beside North Mast, only when beads are waiting there.

## The numbers

Everything is decided by `ridge/route-model.js`.

- **After the gust**, Crater Mast's three large dishes are out of line, so its beams to the Signal House, to North Mast and to Canyon Mast are down. Its two small beams, to the Base and to the Rover Garage, still work. The Base, the Rover Garage and Crater Mast are cut off together.
- **Canyon Mast is damaged inside.** It is lit and steady. Every message that passes through it comes out with its middle shape changed to the next shape in the list (circle, triangle, square, star, moon, drop, and round again).
- **Which way a message goes.** A place uses its built beam whenever the mast at the other end is passing messages, and a field dish only when its built beam is down or that mast is switched off. From there a message takes the way with the fewest beams. So the Cliff Station goes on using Canyon Mast until the child switches Canyon Mast off.
- **Field dishes.** There are three. Each makes one new beam between two places that can see each other. The pairs that can are: Signal House and Crater Mast; North Mast and Crater Mast; Canyon Mast and Crater Mast; Signal House and the Base; Signal House and the Rover Garage; the Base and the Rover Garage; Far Mast and the Cliff Station; the Landing Field and the Cliff Station.
- **How much a beam carries.** The six places with people each send a steady stream of messages to the Signal House. The built beam from the Signal House to North Mast carries the streams of four places. A beam made with a field dish carries the streams of two. When more is sent along a beam than it carries, beads wait in a line at the mast where the beam begins.
- **Emergency messages.** The Base sends one kind of bead that matters more: a heating report, drawn as a bead with a small striped collar. The waiting lever at North Mast has two positions, drawn as pictures: beads go in the order they came, or collared beads go first.
- **Rafi's repair.** After the first evening run that ends with no damaged message anywhere, Rafi drives to Canyon Mast and changes a board. A pattern sent through the mast after this first repair still comes out changed. When the child has tested and seen that, Rafi finds a bent part and straightens it, and from then on a pattern comes out whole. If the child switches the mast on without testing, messages through it are still damaged.
- **A later play** from the ridge map: when the first evening run begins, Crater Mast's lamp goes out altogether, and it passes nothing more. The Base and the Rover Garage must then be reached another way. Part 2 asks for this: "Another relay can fail mid-puzzle."

**Results that must come out** (proved by `ridge/model-check.mjs`):
- At the start: the Base and the Rover Garage receive nothing; the Cliff Station receives the pattern with its middle shape changed; the Greenhouse, the Ice Well and the Landing Field receive it whole.
- One dish from Canyon Mast to Crater Mast and nothing else: the Base and the Rover Garage receive the pattern changed.
- One dish from the Signal House to Crater Mast, one from Far Mast to the Cliff Station, and Canyon Mast switched off: all six places receive the pattern whole and no bead waits.
- The same with the first dish from North Mast to Crater Mast instead: all six receive it whole, six streams are sent along a beam that carries four, and beads wait at North Mast; with the lever at "collared beads first" the heating reports do not wait and the others do.
- Canyon Mast switched off and no dish to the Cliff Station: the Cliff Station receives nothing.
- In the later play, with Crater Mast out: dishes from the Signal House to the Base, from the Signal House to the Rover Garage and from Far Mast to the Cliff Station, with Canyon Mast switched off, reach all six places whole and no bead waits.

## Step by step

### Part one: what is wrong

1. **Three instruction pages** (`pages()`, `seen: 'marssignal.relay.told'`).
   - Page `told-1`. Rafi's bubble (W3.1): it must say that the gust blew Crater Mast's big dishes out of line and that the Base and the garage are cut off. `point()` rings Crater Mast.
   - Page `told-2`. Florence (W3.2): it must say that the child's call sign is their test pattern, and that a pattern sent to a place shows what really arrives there. `point()` rings the test button. The three shapes show on the button.
   - Page `try` (`tryIt`). Florence (W3.3): it must ask the child to send the test pattern. "Show me" presses the button. A bead in the child's colour runs from the roof aerial to every place by the way its messages go, in 4 seconds, and an arrival board stands up over each of the six places: three shapes where it arrived, with a teal dashed ring round any shape that differs from what was sent, or an empty dashed board where nothing arrived. The page's button is "Next".
2. **Looking at a place.** A click on any place opens its close-up. Crater Mast's shows three dishes hanging askew. Canyon Mast's shows the mast with a pattern going in on one side and coming out on the other, the two side by side, with the changed shape plain; its switch appears beneath. Any other place's shows its lamp and dish in good order. Florence, the first time Canyon Mast's close-up is open (W3.4): it must say that the pattern that goes into Canyon Mast is not the pattern that comes out, and that the mast's lamp shows nothing wrong.

### Part two: new beams

3. **A field dish.** The first time the child clicks or picks up a dish, two pages show (`pages()`, `seen: 'marssignal.relay.dishes'`): page `dish-1`, Florence (W3.5): a field dish makes a new beam between two places that can see each other, by dragging from one place to the other or by clicking one and then the other; page `dish-2`, Florence (W3.6): there are three, and a place uses its own built beam when it can. While a dish is held, every place that could begin a beam lifts its ring; when the first end is chosen, a pale dashed line shows to each place it can see and those rings lift. Dropping on the second place is a decision: the hopper drone carries the dish out in 2 seconds and the beam lights in the child's colour. A beam is taken down by clicking its dish and then the crate, or by dragging it back. A small still yellow button by the crate (W3.7) brings all three dishes home.
4. **Canyon Mast's switch.** With the close-up open, a click on the switch stops the mast passing messages, or lets it pass them again. This is a decision. When it is off, the mast's lamp is ringed with a striped collar and its beams go pale.
5. **Testing.** The test button may be pressed at any time and as often as the child likes; each press sends the pattern again and renews the arrival boards. Florence after a test (W3.9a when all six are whole, W3.9b when some place received nothing, W3.9c when some place received a changed pattern): each must say what arrived, in a whole sentence, and W3.9c must not say which mast changed it.

### Part three: the evening's messages

6. **When every place has a board with something on it**, or after three tests, the evening button is yellow. Florence (W3.10): it must say that a single pattern is not the whole evening's messages and that the evening run sends everything every place has to say.
7. **The evening run**, 8 seconds. Beads stream from all six places towards the Signal House, each along its way. Collared beads leave the Base. Where a beam is asked to carry more than it can, beads visibly queue in a line beside the mast, and the waiting lever appears there. The first time beads wait, the run holds itself (`hold()`, name `waiting`) and Florence says (W3.11): it must say that more messages are being sent through this mast than its beam can carry, that the lever chooses which go first, and that another way in would share the load. "Next" lets the run go on. The lever is a decision.
8. **The result, evidence first.** The arrival boards show what each place received through the evening, and any queue stays standing. Then the result strip gives one whole sentence (W3.13a when all six places' messages arrived whole and none waited; W3.13b when all arrived whole and some waited; W3.13c when a place was not reached; W3.13d when a place received changed messages), and Florence says the strip's own words. The mark comes last: a tick for W3.13a, a dash for W3.13b and W3.13c, a cross for W3.13d.
9. **Trying again.** Beside the evening button: W3.14 (it must say: change the beams and run the evening again). At the right end of the band, when no place received changed messages: "Next". Earlier runs stay listed under the strip as small buttons with a small picture of the network. Repeats play at twice the speed (W3.15).

### Part four: the mended mast

10. **Rafi's repair** (held, `hold()`, name `mended`). Three seconds pass: the sky darkens a little, and a small lamp travels out to Canyon Mast and climbs it. Rafi's bubble, with the radio crackle (W3.16): it must say that he has changed a board in Canyon Mast and that he thinks it is mended. Florence (W3.17): it must say that the mast can be switched on again from its close-up, and that a pattern can be sent through it first. The close-up now has a second small yellow button under the switch (W3.18, it must say that it sends the pattern through this mast).
11. **Testing the repair.** The button sends the child's bead through Canyon Mast and shows the pattern going in and the pattern coming out, side by side. The first time, the middle shape is still changed. Rafi's bubble (W3.19): he has found a bent part and has straightened it. The second time, the pattern comes out whole, and the mast's striped collar turns to a plain ring.
12. **If the child switches the mast on without testing**, the Cliff Station's next board shows a changed pattern with the teal ring, and Florence says (W3.20) that the Cliff Station's messages are passing through Canyon Mast again and that the pattern has not been sent through it since the repair. Nothing else is said.
13. **The end** comes when Canyon Mast is switched on and a whole pattern has gone through it. Rafi waves his lamp from the mast. The first of the night's order cards drops onto Noor's rail, seen through the Signal House window at the right edge. Noor's bubble (W3.21): it must say that the network is back and that orders are arriving faster than she can read them. Florence, from the record (W3.22a when the child tested before switching on, W3.22b when the child switched on first and tested after). The button at the right end is the words given by `?next`, or "Play again".

## Where the words wait, and which press is the next one

- Nothing moves on by itself. The pages and the held places `waiting` and `mended` wait for the child.
- **The next press**: "Next" on pages; the test button on page `try`; then Canyon Mast, then Crater Mast, until both close-ups have been opened; then the first field dish; **no place has the outline while a dish is held, and neither the switch nor the lever ever has it**; the test button after each change to the beams or the switch; the evening button when it is yellow and a test has been made since the last change; after a result, W3.14 unless the mark is a tick; in part four, W3.18 until a whole pattern has gone through, then the switch.
- No "Pause": the 4-second test and the 8-second run are watched, and the run holds itself the first time beads wait.
- **The slip of a discovery rises at the top** (`slip: 'top'`). The result strip sits below it.
- **Review and recovery.** Every dish can be taken down, one at a time or all at once. The switch and the lever can be changed at any time. Earlier evening runs stay listed and can be shown again.

## Discoveries

- `relay.inspect`: the child has opened the close-ups of two failures, and one of them is Canyon Mast's with its two patterns side by side. `at` is the close-up.
- `relay.test`: the child has sent the test pattern after placing at least one field dish, at the moment the arrival boards are up. `at` is the nearest board that changed.
- `relay.verify`: after Rafi's repair, Canyon Mast is switched on and a whole pattern has been seen to come out of it. It is made whichever order the child did those in. `at` is Canyon Mast.

## What each choice changes

The child's field dishes and their beams stay on the ridge map and in the window of Colony Blackout. Canyon Mast wears its plain ring. The closing's third question is asked about this network exactly as the child left it.

## The record

Field `relay`: `{ play: 1 | 2, looked: [place ...], dishes: [ [a, b] ... ], canyonOff, lever, tests, first: { whole, waited, missed: [..], changed: [..] }, last: { ... }, runs, mended: { testedFirst, tests } }`. Ready-made value: dishes from the Signal House to Crater Mast and from Far Mast to the Cliff Station; `first` with the Cliff Station changed; `last` all whole and none waiting; `mended.testedFirst` true.

## Sounds

The thin evening wind; the hopper drone's buzz; a beam lighting with a soft rising hum; the bead's pings, each with a tiny sour bend when it has passed through Canyon Mast before the repair; a soft patter for beads joining a queue; the lever's clack; the radio crackle; a clean three-note chord when a pattern comes out whole.

## The counts expected

Presses that only move on: 2. "Next" presses: 7 (three pages, two dish pages, the held queue if it happens, the held repair). Decisions: at least 5 (two dishes, the switch, the switch again, and either the lever or a third dish). Longest wait: 8 seconds. First action: "Next" within 6 seconds.

## The sample path for `play.mjs`

Turn the pages and send the pattern; open Crater Mast and Canyon Mast; put a dish from Canyon Mast to Crater Mast; test (the Base and the garage changed); take it down; put dishes from North Mast to Crater Mast and from Far Mast to the Cliff Station; switch Canyon Mast off; test (all whole); run the evening (beads wait at North Mast); "Next"; set the lever to collared beads first; result with a dash; change: move the dish from North Mast to the Signal House end; run again (tick); "Next"; the repair; send the pattern through Canyon Mast (changed); send again (whole); switch it on; finish. The `--again` path plays the later variant, switches the mended mast on without testing and then tests, and brings all dishes home once.

## Names for `?at=`

`told-1`, `told-2`, `try`, `boards`, `closeup-crater`, `closeup-canyon`, `dish-1`, `dish-2`, `holding`, `beams`, `canyon-off`, `evening`, `waiting`, `lever`, `result`, `result-tick`, `mended`, `through-1`, `through-2`, `on-untested`, `end`.

## What a builder must picture to prove it

At both sizes: the sunset plain with every ring, Rafi and the crate; a dish held, with the dashed lines to the places it can reach; three beams in each of the four colours against the dusk; the six arrival boards with one changed shape ringed; Canyon Mast's close-up with its two patterns and its switch; a queue at North Mast with the lever; the result strip under a slip; the repair with Rafi's lamp on the mast; the darkest moment of the level with every label and face readable.

## Finished when

- Dragging and click-then-click both work for every dish, and a dish dropped where no beam can go returns to the crate with a soft sound and a sentence from Florence (W3.23).
- A changed pattern can be told from a whole one with the colours taken away, by the shape and the ring.
- The close-up, the switch, the lever, the boards and the strip never cover a ring or a button, and no arrival board has a box.
- Florence never says that Canyon Mast should be switched off, where a dish should go or how the lever should stand.
- The strip's sentence, the boards and the queue always agree, and `model-check.mjs` proves the results above.
- The blue sunset is in the picture and the yellow rings are the only yellow.

## The three things most likely to go wrong

1. Ten rings on a dusky landscape are hard to find. Keep each ring on the ground at the foot of its place with the place's lamp above it, and keep far places on a paler band of ground.
2. The queue of beads is too small to see. Draw waiting beads in a plain line, each at least 10 pixels across, standing out to one side of the mast.
3. The level runs long. The repair in part four must take no more than a minute and a half for a child who tests first.
