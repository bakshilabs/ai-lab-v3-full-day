# Level 4: Access for Every Explorer

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` and come from the writer. Names in square brackets are working names of buttons. About 7 and a half minutes. Port 9625.

## What this level is for

Four visitors come to the Gate, each with their own way of exploring. The child walks each one through the world. At one place the world stops working for that visitor, and the child sees the world as that visitor finds it, carries a tool from the trolley to that place, and walks the visitor on to test whether the tool truly helps. The child finds out that the same stop can be used in more than one way, and that a fix is only a fix when the person it is for has tried it.

A visitor is never the problem. The barrier is drawn on the world, at the thing that is in the way, and the visitor says plainly what got in the way.

The record: "Invite fictional visitors with different sensory, movement and interaction preferences. Add captions, audio descriptions, adjustable text, simplified controls, alternative input and clear rest/exit points." "The child sees each visitor's feedback and tests whether the alternatives actually help."

## Place, camera, time and light

- **The Stage in mid-afternoon.** The beams from the skylights have moved to the left side of the hall and are longer and warmer. The child's own world stands on the Stage as it was kept, with its pins and its controls.
- **The queue view.** The camera stands just inside the Gate, at the height of a child's eyes, looking back at the four visitors waiting in a line with the tall doors and daylight behind them: Hamza, Grandpa Emrys, Ottilie and Jun, each at least 170 pixels tall, the child's Gate arching over them in its colour.
- **The tour view.** When a visitor is invited, Marisol leads them through the world from stop to stop: the listen stop, the reading board, the hands stop, the lift stop and the Way Out. The camera travels beside them, 5 units away and 1.4 units up, moving at their pace along a straight line parallel to theirs, so that the visitor is always left of the middle, at least 220 pixels tall, with Marisol a step ahead and the world passing behind them in depth. The camera stops when they stop. It never moves while the child holds a tool.
- **Through a visitor's visor.** At a barrier the child may take the visitor's own view, from behind their eyes, for as long as they like.

## What is alive before the child does anything

In the queue Hamza and Jun talk in signs and Jun laughs; Grandpa Emrys polishes his glasses; Ottilie spins her chair a quarter turn and back. The world glows and moves behind the camera and throws its colours on their faces. In the tour, leaves turn as people pass, Biscuit crosses the path through a digital fern, and the visitor looks about and points at things.

## The arrangement in the picture of 1280 by 524

- **Queue view.** The four visitors at 250 to 390, 420 to 560, 590 to 730 and 760 to 900 across, 120 to 420 down. A clicked visitor's card opens in the evidence column.
- **Tour view.** The visitor at 280 to 480 across and 150 to 470 down; Marisol at 500 to 640; the stop they have come to at 660 to 930 across.
- **The trolley** is pushed in by Tunde when a visitor stops, and stands at 690 to 940 across and 395 to 515 down. Six tools hang from its rail on short cords, in two rows of three, each on a yellow plate 64 pixels across: the caption reel, the text dial, the speaker, the one-hand lever, the low button, and the bench with its exit lights (two halves that are carried separately, so seven things in all; the bench and the exit lights share the last place, one above the other, each 56 pixels).
- **The evidence column**, 980 to 1270 across: the visitor's card from 100 to 300 down, which is paper with their small portrait, their own words and the speaker button; under it, from 310 to 500, one small result for each tool tested for this visitor, each a picture 120 pixels wide with its mark after it.
- **The tray:** [invite] in the queue view; [see it their way] and [walk on] at a barrier; and the story button at the right end.

## The numbers, in `studio/access-model.js`

| Visitor | Stops at | What is in the way | Tools that help there |
|---|---|---|---|
| Hamza | the listen stop | The guide's facts are only spoken. | the caption reel |
| Grandpa Emrys | the reading board | The writing is small. | the text dial, or the speaker |
| Ottilie | the hands stop | The catch asks for two raised hands, above the height of a seat. | the one-hand lever, or the low button |
| Jun | the reading board, which is the middle of the tour | No place to rest and no way out can be seen from here. | the bench and the exit lights, both |

- A tool can be fitted at any of the four stops. A tool that does not help the visitor who is stopped there does no harm and stays until the child carries it back.
- For Jun, the bench alone lets him rest and go on, and he stops again at the hands stop, looking for the way out. The exit lights alone are followed at once: he leaves by them, calmly, without reaching the star stop if it comes later in the tour. With both he finishes the tour.
- At the lift stop every visitor uses whichever of the Lab's two ways suits them, the word or the movement, so the lift stop never has a barrier. Ottilie uses its word.
- A tool already fitted for one visitor is there for the next. Captions help anybody, and the model lets Grandpa Emrys read them too.
- **A stop has two ways** when it can be used by at least two of: its first way and each tool fitted there that helps somebody. The lift stop has two from the start.

**Results that must come out** (`model-check.mjs`): each visitor with no tools stops where the table says; each helping tool lets that visitor go on; the speaker does not help Hamza and the caption reel does not help Ottilie; Jun's three cases come out as written; with the caption reel, the text dial, the speaker, the one-hand lever, the bench and the exit lights fitted where they help, four of four visitors finish the tour and four of four stops have two ways.

## Step by step

1. **Pages `told-1` and `told-2`.** `told-1`: Marisol's bubble (W-AX1) says that the world worked for the first visitor, and that four more people are at the Gate who explore in their own ways. `told-2`, the page to try: Florence (W-AX2) asks the child to click a visitor to hear how they like to explore. "Show me".
2. **`queue`.** A click on a visitor opens their card with their own words (W-AX3 to W-AX6) and stands [invite] (W-AX7) in the tray. The first card opened makes `access.card`. No visitor has the outline: whom to invite first is the child's choice.
3. **`tour`.** The invited visitor comes through the Gate, which chimes, and Marisol leads them. The camera travels beside them. At each stop that works for them they use it, with delight, in their own way. A tour to the first barrier takes 8 to 14 seconds; "Pause" is in the tray.
4. **`barrier`.** At the stop in the table the visitor tries, and cannot. The music thins to one instrument. The striped bar rises from the floor at the thing in the way. The visitor turns to Marisol and says what got in the way, in a bubble, in their own words (W-AX8 to W-AX11). Florence states the fact about the stop (W-AX12 to W-AX15), never about the person. [see it their way] (W-AX16) has the outline.
5. **`their-way`.** The camera goes behind the visitor's eyes in half a second, and stays until the child presses the button again.
   - **Hamza:** the guide's beak moves and ribbons of sound pour out of it, but the world's sound has sunk to a low far hum and the ribbons carry no words.
   - **Grandpa Emrys:** the board fills the view, and its small writing is soft and cannot be made out; he leans in and it is no clearer.
   - **Ottilie:** the view is from the height of a seat. The butterflies circle well above, and the picture that shows how to catch them is two raised hands. One of her hands is on her wheel.
   - **Jun:** the path ahead runs on a long way, and seems to lengthen as he looks. There is no seat in sight and the Way Out cannot be seen.
6. **`fit`.** Tunde wheels the trolley in. Florence (W-AX17) says that a tool can be carried to the stop. The child drags a tool by its plate: it lifts off its hook and swings a little on its cord as it is carried; the four stops lift and their rings thicken; it is dropped on a stop and unfolds there. Each tool, while the pointer rests on it on the trolley, shows its name as white words (W-AX18).
7. **`walk-on`.** [walk on] (W-AX19) has the outline once a tool is at the stop. The visitor tries the stop again.
   - If the tool helps, they use the stop their own way: Hamza reads the captions that unroll under the guide and signs something to Marisol, who signs back; Grandpa Emrys turns the dial and the writing grows until he reads it aloud to himself, or closes his eyes and listens to the speaker; Ottilie pulls the lever, or presses the low button, and the butterflies come down to her hand; Jun sits on the bench for a moment, looks along the exit lights and nods. The bar sinks, the music fills again and adds that visitor's own small phrase, and the tour goes on to the Way Out. A small result joins the card. This makes `access.fix`.
   - If it does not help, the visitor tries, shakes their head in a friendly way and says what is still in the way (W-AX20 to W-AX23). A small result joins the card. The trolley stays.
8. **`another`.** When a visitor has passed a stop, that stop carries a small still yellow ring with two arrows, [another way] (W-AX24), for the rest of the level. Pressing it brings the trolley and the same visitor back to that stop, and the child may fit a second tool, which the visitor tries. When two different tools have each been tried at one stop by the same visitor, whether or not the first helped, `access.alt` is made.
9. **`queue` again.** After each tour the camera returns to the queue. Visitors who have finished stand inside the Gate, watching, and wave. Each stop that has two ways shows two small signs above it in the world.
10. **`result`.** When two visitors have finished the tour, [ready for the beta] (W-AX25) stands in the tray, still; it has the outline when all four have. Two result lines show with their counts and then their marks (W-AX26 and W-AX27): visitors who finished the tour, out of 4, and stops that can be used in two ways, out of 4. Florence's sentence is chosen from the record (W-AX28, three cases).

## Which press is the next one

"Next" on pages. Nothing in the queue until a card is open, then [invite]. [see it their way] at the first barrier only; at later barriers nothing until a tool is at the stop, then [walk on]. [ready for the beta] when all four have finished.

## Effects and sounds, by event

| Event | Seen | Heard |
|---|---|---|
| A visitor comes through the Gate | The Gate brightens in the child's colour | The Gate's chime; their steps, wheels or pace |
| A stop is used | The stop plays in full, close to the camera | The stop's own sound and the visitor's two happy notes |
| The barrier | The striped bar rising at the thing; the world's shimmer slowing | A low soft knock; the music thinning to one instrument |
| Their view | The cut to behind their eyes; for Hamza silent ribbons, for Grandpa Emrys soft small writing, for Ottilie the low view, for Jun the lengthening path | For Hamza the world's sound taken down to a far hum; for the others a close hush |
| A tool is carried | It swings on its cord; the stops lift | The small rattle |
| The caption reel is fitted | Ribbons of paper light unroll under the guide and words run along them as it speaks | Paper unrolling |
| The text dial | A brass dial on the board's post; the writing grows as it turns | A ratchet |
| The speaker | A horn opens like a flower beside the board and rings of sound leave it | The horn opening; a calm voice of sung syllables |
| The one-hand lever | A lever folds up beside the stop at the height of a seat | A clunk |
| The low button | A wide button rises to the height of a seat | A pop |
| The bench | A real-looking bench of light folds out, with a leaf sign above it | A creak |
| The exit lights | Small lights run along the floor from the stop to the Way Out | A run of small bells |
| The barrier is gone | The bar sinks; the stop and the visitor brighten | The instruments return with the visitor's own phrase; the kit's ding |

## The moment a child would tell a friend about

Standing behind Hamza's eyes while the Macaw talks and talks in ribbons with nothing in them, and then unrolling the captions and seeing him laugh at what it says.

## Discoveries (each once only)

- `access.card`: step 2. `at` is the visitor.
- `access.alt`: step 8. `at` is the stop.
- `access.fix`: step 7. `at` is the visitor.

## What each choice changes

Every tool stays where it was fitted, in the world on the Stage, for the rest of the game, on the studio map and on the postcard. Each visitor who finished pins a note to the Feedback Wall in their own words; a visitor who did not finish pins one that says where they stopped (`studio/wall.js`).

## The record

`access: { invited, fitted, finished, twoWays, first, shown }`, where `fitted` is a list of `{ stop, tool }` and `first` and `shown` are `{ finished, twoWays }`. Ready-made: all four invited; the caption reel at the listen stop, the text dial and the speaker at the board, the one-hand lever at the hands stop, the bench and the exit lights at the board; first result 0 and 1; shown result 4 and 4.

## The counts expected

`moveOn` 5, `decisions` at least 6, `nexts` 2, `firstAction` within 30 seconds, `longestWait` at most 14 seconds (a tour to its first barrier, with "Pause").

## The sample path for `play.mjs`

The pages; Hamza's card; [invite]; the barrier; [see it their way] twice; the speaker to the listen stop; [walk on]; the caption reel; [walk on]; Grandpa Emrys; the text dial; [walk on]; [another way] at the board, the speaker moved to the board; Ottilie; the one-hand lever; Jun; the exit lights alone, then the bench; [ready for the beta]; the story button. A second path, `--careless`, invites two visitors, hangs every tool on the lift stop, drops a tool off the Stage, and leaves after two tours.

## Names for `?at=`

`told-1`, `told-2`, `queue`, `card`, `tour`, `barrier-hamza`, `barrier-emrys`, `barrier-ottilie`, `barrier-jun`, `their-way-hamza`, `their-way-emrys`, `their-way-ottilie`, `their-way-jun`, `fit`, `helped`, `not-helped`, `another`, `result`.

## Finished when (each with a picture at both sizes)

1. The queue at the Gate: four people who can be told apart at a glance, each with a readable face, lit by the world's colours, with daylight behind.
2. The tour view with the visitor at 220 pixels or more, Marisol beside them and depth behind.
3. Each of the four barriers, with the bar at the thing and not at the person.
4. Each of the four views through a visitor's visor. Each must be understood without words and without sound; the builder shows them to the main session before going on.
5. Each of the seven tools unfolded in place, and one tool mid-carry on its cord.
6. A tool that did not help, with the visitor's friendly shake of the head and the bar still up.
7. The trolley never covers the visitor, Marisol or the stop, and the top strip is clear.
8. `mouse.mjs` opens a card, invites, carries a tool and walks on with the real mouse.
9. The model's results come out.

## The three things most likely to go wrong

1. The views through a visitor's visor could read as making a show of a person. They show the world's fault from where the person stands, for as long as the child chooses, with no label and no sad face; if a picture reads otherwise the builder stops and asks.
2. In the child's own layout a stop may stand where the tour's camera line passes through the landmark. The camera's line shifts sideways, before the tour starts, to the side of the path with the clearer view, and the builder pictures the hub and the trail.
3. Seven tools at 56 to 64 pixels crowd the trolley at 1280 by 720. If any two plates are nearer than 8 pixels, the trolley grows to the left, over empty floor.
