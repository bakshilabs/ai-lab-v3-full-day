# Level 1: Workcell Designer

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` (W-C1 and so on) and come from the writer. Names in square brackets are working names of buttons. About 7 minutes. The third port of the game's block.

## What this level is for

The child arranges the assembly cell and decides which jobs the robot arm does and which the maker does. The pieces stand where the delivery crew dropped them, and in the first run the maker walks miles, crosses the robot's floor, and the robot stops every time. The child finds out by moving things that a robot needs a clear boundary, that a person and a robot should meet at one place on its edge, that the robot is best at the jobs that are the same every time, and that the fiddly job and the deciding stay with a person.

The record: "Arrange a compact factory workcell with a human workbench, collaborative robot, safety zone, inspection camera and parts tray. Assign routine repeatable tasks and leave exception decisions with a human." "Poor layout creates awkward hand-offs or unsafe crossings."

## Place, camera, time and light

- **The pad at 10:00**, bright even daylight. The camera stands at the near edge of the pad at the height of a child's eyes on a low step, 2.6 units up, looking down at about 35 degrees, so that the six squares by four are seen as a floor and every square can be clicked. This camera was settled on paper: the first builder proves with a test picture that every square is at least 84 pixels wide and 44 pixels deep on the screen at 1280 by 720 and that a piece on a near square never hides a square behind it by more than half.
- **Teo** stands at his bench on the pad, wherever the bench is, whole figure, at least 150 pixels tall on a far square and 200 on a near one. **Marit** leans on a column at the left edge of the picture, from the knees up, at least 280 pixels tall, watching.
- The camera does not move in this level except for one glide of 2 seconds to Twist and back at the first stop.

## The pad and its pieces

The pad's columns are A to F from the left and its rows are 1 to 4 from the back; row 4 is nearest the camera. Lamps leave the pad at the out trolley, which is fixed beyond the right edge beside F2 and is the start of Iris's belt.

| Piece | Size | What it is |
|---|---|---|
| Teo's workbench | 2 squares by 1 | A plywood bench. Teo stands on the square in front of its left half, on the camera's side. |
| Twist | 1 square | The arm on its round base. Its reach is the 8 squares round it. |
| The safety mat | 3 squares by 3 | A floor marking with a border of red-orange and white stripes. It may lie under other pieces. |
| Iris's post | 1 square | The camera on its bent arm, for this level a small cell camera. |
| The parts tray | 1 square | A rack of shells, lenses, clips and straps. |

**As the delivery crew left them:** the bench on A4 and B4, the tray on F1, Twist on C2, the mat on D1 to F3 (so it is not under Twist), and the post on A1.

## The six jobs and their flags

A job flag stands at the station where its job is done: a small round sign on a springy stalk, 56 pixels across, yellow because it can be clicked, showing either Teo's face or Twist's gripper. A click on the flag's face flips it to the other with a spring and a boing. A click on its stalk opens its job card on the swing screen (W-C8, six cards), which shows three facts as small pictures with one word each: whether the job is the same every time, whether it needs fingers for something soft, and whether somebody has to decide something.

| Job | Where it is done | Same every time | Soft | Deciding |
|---|---|---|---|---|
| 1. Pick a shell and a lens | The tray | Yes | No | No |
| 2. Press the lens into the shell | Twist's own jig, or the bench | Yes | No | No |
| 3. Fasten the two clips | Twist's own jig, or the bench | Yes | No | No |
| 4. Thread the soft strap | The bench | No | Yes | No |
| 5. Hold the lamp under the camera | The post | Yes | No | No |
| 6. Decide about a lamp the camera queried | The post | No | No | Yes |

**As the crew left them:** every flag shows Teo.

## The numbers, in `works/cell-model.js`

- A run is 60 seconds of the model, played in 20 seconds of real time, and at twice that speed on a repeat.
- **Twist** takes 2 seconds for each of jobs 1, 2, 3 and 5. It can do a job only at a station inside its reach. If a job is flagged for Twist and its station is out of reach, the job is not done and lamps wait there. Flagged for job 4, Twist tries three times, 2 seconds each, shows its stop sign with the plain reason, and that lamp goes to a crate marked as not finished. Flagged for job 6, Twist decides nothing: it sends every queried lamp on, and each is counted as sent on with nobody deciding. One lamp in four is queried.
- **Teo** takes 3 seconds for job 1, 5 for job 2, 6 for job 3, 4 for job 4, 3 for job 5 and 3 for job 6. He walks 1 second a square, by the shortest way between stations that does not cross a marked square, found by a search of the grid. If there is no such way, he waits at the stripe until Twist has finished its move, then crosses.
- **A hand-over** between Twist and Teo happens on the bench, if the bench's right half is inside Twist's reach. If it is not, Teo walks to the nearest square of Twist's reach to fetch or leave the lamp.
- **A stop.** Whenever Teo stands on a square inside Twist's reach while Twist is working, Twist stops for 4 seconds. That is counted as one stop. Teo's own standing square in front of the bench counts. A square of the reach that is not covered by the mat is an unmarked square: Teo does not walk round it, because nothing tells him to.
- **Waiting lamps.** Lamps arrive at the tray every 5 seconds. A lamp that reaches a station whose worker is busy waits there in a small pile.
- **The measures:** lamps finished, times Twist stopped, squares Teo walked, and the most lamps waiting at one place.

**Results that must come out** (`model-check.mjs`):

1. As the crew left the pad and the flags: at most 3 lamps finished, at least 2 stops, and Teo walks at least 40 squares.
2. With every flag on Twist: no lamp finished, and Twist's stop sign at job 4.
3. With Twist on jobs 1, 2, 3 and 5 and Teo on jobs 4 and 6, the mat under Twist, the tray and the post inside the reach, the bench's right half inside the reach and Teo's standing square outside the mat: at least 8 lamps finished, no stop, and Teo walks at most 8 squares. At least four different layouts give this result.
4. With that layout and Twist also on job 6: at least 8 lamps finished and at least 2 queried lamps sent on with nobody deciding.
5. With that layout and every flag on Teo: no stop and at most 4 lamps finished.

## Raising the level

- **Visual.** Daylight in shafts across the pad, the polished floor reflecting the pieces and Twist's teal joints, haze towards the far wall. Before the child does anything, Twist flexes and looks about, Teo sorts straps, the tray's parts glint, and the belt beyond the pad creeps.
- **Interactive: pieces have weight.** A click on a piece's yellow handle lifts it 6 centimetres on a cushion of air. It follows the pointer with a lag that depends on its weight (the bench most, at most 30 pixels; the tray least), leans a little into its movement, and when let go over a free square drops in with a thud, a small bounce and a ring of dust. Let go anywhere else, it slides back to where it was. A piece can also be moved by a click on its handle and then a click on a square.
- **Continuous response.** While any piece is in the air, the floor projector redraws at once, as the pointer moves: Twist's reach as a ring of light on its eight squares, hatched where no stripe covers it; Teo's whole route for one lamp as a trail of teal footprints; and at every place where the route enters the reach, a red-orange burn mark with a triangle. The child can see a layout get better before letting go.
- **Effects.** `project()` for the ring, the footprints and the crossings; the reach sweep like a radar when Twist is set down; `stopPulse()` when Twist stops, with the second of silence; small piles of lamps that totter; when a run ends with no stop, the mat's stripes give one run of light all the way round.
- **The moment to remember:** in the first run Teo steps over the stripe with a tray of parts, and Twist freezes in mid-swing with a lamp in its gripper, a hand's breadth of clear air between them, and the hall goes quiet.
- **Sound.** The air skate, rising with speed; the thud; the reach sweep; footprints; Twist's whirr, click, press and ratchets; Twist's stop and the silence; the clatter of a pile; the flag's boing. The working music is at full while the child arranges, and thins to its drum loop during a run.

## The arrangement in the picture of 1280 by 524

- Marit takes the left from 0 to 180 across and 150 to 524 down.
- The pad lies from 200 to 930 across and 150 to 500 down. The top strip is clear.
- The swing screen is away while the child arranges. It swings in at the end of a run with the run's strip, and for a job card. Before it swings in, any piece in the air is set back, so nothing pressable is ever under it.
- The tray in Florence's band holds, from the left: "Pause" (only during a run), [run the cell] (W-C10), [back to the first layout] (W-C11, a small still button, shown once something has been moved), and the story button at the right end.

## Step by step

1. **The pages `told-1` to `told-3`.** `told-1`: Marit's bubble says that the crew left everything where it landed, and that this is the cell where every Glowbug is put together (W-C1). `told-2`: Florence says what a workcell is, names Twist as a collaborative robot and says in the same sentence what that means, a robot built to work beside people (W-C2), with the teal ring on Twist. `told-3`: Florence says that the best way to see what is wrong is to run it once (W-C3). The last page's button is [run the cell].
2. **`first-run`.** The run plays as the crew left things. Teo fetches from F1, walks the length of the pad to his bench, crosses Twist's reach, and Twist stops. At the first stop the model pauses, the camera glides to Twist for 2 seconds, and Florence's held sentence states what happened: Twist stopped because Teo was inside its reach, and Twist will always stop for a person (W-C4). "Next". The run goes on to its end.
3. **`first-strip`, held.** The swing screen swings in with the strip of the run: a small plan of the pad with Teo's route drawn, a mark at each stop, a pile at the worst place, and the four measures as figures with their words (W-C9). Marit says what she saw, as a question to the child (W-C5). "Next".
4. **`arrange`, the page `told-4`.** The page to try: lift a piece by its handle, slide it and let it go; click a flag to change who does a job; click a flag's stalk to read the job (W-C6), with "Show me", which lifts the tray, slides it two squares and flips one flag. Then the child is free. Florence's sentence stays (W-C7).
5. **`looked`.** A click on Twist's striped ring makes the floor projector sweep the reach and write its size on the floor (W-C12, a label with a count of squares), and where the mat does not cover it, the hatching stays. A click on a flag's stalk opens its job card. The second of these two makes `cell.look`.
6. **`run`.** [run the cell] can be pressed at any time. The run plays. A stop pauses nothing after the first time; it is marked and counted.
7. **`strip`.** At the end of each run the swing screen shows the new strip beside the one before, and the first run's strip stays pinned small above them. Three result lines stand under the newest strip, each a short name of a check with its count and then its mark (W-C13 to W-C15): times Twist stopped, lamps finished, and jobs nobody could do or nobody decided. Florence's sentence is chosen from the run (W-C16, six cases). When two different runs have ended, `cell.compare` is made. When the conditions of the ledger are met, `cell.revise` is made.
8. **`keep`.** After any run, the tray shows [run the cell] again and the story button [keep this cell] (W-C17). The story button has the turning outline only after a run with no stop; before that it is yellow and still, and the child may keep a cell that still stops. If the cell being kept has a stop or an undone job, Marit says once, in a held bubble, exactly what the next levels will show because of it (W-C18), and the child presses "Next" or goes back.
9. **`kept`.** The camera rises a little; the mat's stripes run with light if the cell is clean; the first lamp of the day rolls to the out trolley. The level ends.

## Which press is the next one

While pages show, "Next". At `arrange`, [run the cell] has the turning outline until the first press; after a run nothing turns until a run with no stop, and then [keep this cell]. The flags and the pieces never have the outline, because they are the child's decisions.

## Discoveries (each once only)

- `cell.look`: step 5. `at` is Twist's ring.
- `cell.compare`: step 7, when the second different strip stands beside another. `at` is the swing screen.
- `cell.revise`: step 7, by the ledger's conditions. `at` is the mat.

A picture of each slip is needed at the moment it appears.

## What each choice changes

The kept cell is drawn in every later level and on the map. Its measures set how fast lamps are assembled in Factory Rush and whether Twist stops there. The Learning Shelf gains the plan of the first run and the plan of the kept run, each with a tag from `works/shelf.js` (W-SH1 and W-SH2).

## The record

`cell: { first, shown, layout, flags }`, where `layout` gives each piece's squares, `flags` gives each job's worker, and `first` and `shown` are `{ finished, stops, walked, waiting, undone, undecided }`. Ready-made: the layout of result 3 with the bench on C4 and D4, Twist on D2, the mat on C1 to E3, the tray on C1 and the post on E1; `first` as result 1.

## The counts expected

`moveOn` 5, `decisions` at least 5, `nexts` 6, `firstAction` within 30 seconds of `arrange`, `longestWait` 12 seconds apart from a run.

## The sample path for `play.mjs`

The pages; the first run; the strip; "Show me"; the mat moved under Twist; a run (stops remain); Twist's ring clicked; job 4's card opened; the tray and the post moved into the reach; the bench moved to the edge of the mat; flags 1, 2, 3 and 5 flipped to Twist; a run with no stop; [keep this cell]. `--careless` flips every flag to Twist, runs, keeps the cell at once and reads Marit's sentence.

## Names for `?at=`

`told-1` to `told-4`, `first-run`, `first-stop`, `first-strip`, `arrange`, `lifted`, `looked`, `card`, `run`, `strip`, `two-strips`, `keep`, `keep-warned`, `kept`.

## Finished when (each with a picture at both sizes)

1. Every square of the pad can be clicked and is at least 84 by 44 pixels at 1280 by 720.
2. With a piece in the air, the reach, the footprints and the crossings are all drawn, in three pictures as the piece moves.
3. At the stop, the gap between Twist and Teo can be seen, and the octagon is not yellow.
4. The swing screen never lies over the pad's pieces or a flag when it is in.
5. No flag and no piece ever has the turning outline.
6. A flag reads as Teo or as Twist by its picture, not only by colour.
7. `mouse.mjs` moves three pieces by dragging and two by click and click, and flips four flags.
8. The model's results come out.

## The three things most likely to go wrong

1. The rules of the pad may be more than a child of 8 can hold in mind. The live drawing on the floor is the answer: a child can slide pieces until no burn mark is left without knowing the rule. If the first test with a person shows that this is not enough, the director would fix the mat under Twist; a builder does not make that change.
2. A near piece may hide a far square. The test picture decides the camera's height.
3. Teo's route must look sensible. He never walks through a piece, and his footprints never cut a corner of the mat.
