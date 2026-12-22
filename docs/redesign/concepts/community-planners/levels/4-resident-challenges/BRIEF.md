# Level 4: Resident Challenges

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. The words are W113 to W168 in `../../WORDS-NEEDED.md`. About 9 minutes. Port 9404.

## What this level is for

Part 2: "Fix short, concrete problems raised by people living in EcoTown." A year on, three neighbours each bring a problem and a quick fix of their own. The child stands at each door, sees the problem happen, sees whom each fix would touch, asks that neighbour, builds a fix, sees the reactions and changes it. The kind of play is visiting, asking and revising after a side effect. The AI moment is Part 2's: goal, suggestion, judgement, revision.

## What Florence does, and what "the first suggestion" is

At every door Florence lays out three cards. The first is always headed with the working words "What [the neighbour] asked for", and it is that neighbour's own quick fix, drawn faithfully. The other two are headed "Two other ways". Florence never ranks them and never calls the quick fix wrong. Every card shows, in a row headed "Touches", the face of each other neighbour the fix would touch. Florence is therefore complete from the start; what the child has to find out is how those neighbours feel, by asking them or by building the fix.

## Place, camera and light

Three doorsteps in the built neighbourhood, each seen at the eye level of a child standing in the street. The camera turns to follow a film and to visit a touched neighbour, and is still whenever the child can act.

| Door | When | Where | Light |
|---|---|---|---|
| 1. Halima's window | A spring day, 14:00 on the digital clock in her window | Her home, where the child placed it, looking south towards the Port Road | Bright afternoon, her curtains drawn |
| 2. The bank | 08:15 | The foot of the steps in the middle of the bank, with Wilf's flower border on the left of the steps and the twins' chalk game on the paving to the right | Fresh morning, long shadows |
| 3. The gate on bin day | Thursday, 07:30 | The Gate Corner of level 3, from inside the gate | Grey early light, the bakery's window glowing warm white |

The flower border, the chalk paving, the play gate at the top of the ramp, Wilf's bench by the Old Bus and the gate are fixed parts of the shared place, so every outcome below is the same whatever the child planned.

## The arrangement of the screen at 1280 by 720

- **The neighbour** stands at the left, from 60 to 330 across and 190 to 565 down, about 370 pixels tall, with a face about 90 pixels high, turned three quarters to the camera.
- **The problem** is in the middle distance, from 400 to 900 across.
- **Florence's three cards** stand on a folding table at the bottom right, from 830 to 1260 across and 395 to 562 down, each 132 by 160 with a yellow edge: a picture, the fix's name, a small calendar leaf for when it is ready (today, in a week, by next season), and the row of faces it touches. A face that can be asked has a yellow tab.
- **The result paper** is pinned at the top right, from 900 to 1265 across and 95 to 370 down.
- **Earlier tries** are small photographs along the top, from 420 to 880 across and 20 to 88 down.
- The story button is "Build it", then "Keep it". "See it happen" stands on a yellow ring on the problem itself.

## The three doors: `yard/doors-model.js`

**Door 1. Halima sleeps in the daytime, and the lorries on the Port Road wake her. She asks for a wall along the road.**

| Fix | Ready | Halima | Touches |
|---|---|---|---|
| A wall along the road, as she asked | Today | Glad | Amir is not happy: nobody on the road can see his bakery's sign, and loaves are left on his counter |
| The same wall with a gateway, which the child opens by dragging the ring in the wall's middle | Today | All right: some rumble comes through | Amir is all right |
| A hedge bank with young trees | By next season | All right now, glad when it has grown | Nobody. Birds come to it |
| A raised crossing with planters, so that lorries crawl | In a week | All right: the lorries still pass, slowly | Tovi is glad: he can cross to the river path |

**Door 2. Tovi's friends and the big green are up in the Top Yard. The steps are here, and the ramp is at the far end of the bank. He asks for a ramp straight down, right here.**

| Fix | Ready | Tovi | Touches |
|---|---|---|---|
| A straight ramp to the left of the steps, as he asked | Today | Glad | Wilf is not happy: it goes through the flower border he planted |
| The same ramp dragged to the right of the steps | Today | Glad | The twins are not happy: it covers their chalk game |
| A zigzag ramp that folds back beside the steps | In a week | Glad | Nobody |
| A smooth path and a signpost to the far ramp | Today | All right: it is still the long way | Nobody |

A straight ramp cannot be made shorter or steeper; if the child drags its foot anywhere else, it slides back and Greta says why in one kind sentence.

**Door 3. On bin day the wheeled bins stand in a row across the gate. Amir cannot get his bread cart out, and crows peck at his trays. He asks for the bins to be moved away from the gate.**

| Fix | Ready | Amir | Touches |
|---|---|---|---|
| The bins moved, as he asked, to one of three places the child chooses by dragging: beside the play gate, beside Wilf's bench, or under Halima's window | Today | Glad | Marta, Wilf or Halima is not happy, whichever is nearest |
| A bin store at the gate with doors and a roof of grass | In a week | Glad | Nobody |
| Less to throw away. If the compost corner or the sorting shed was built in level 3, there are three bins and not six, and a tidy rack for three fits beside the gate | Today | Glad | Nobody |
| Less to throw away. If neither was built, Florence offers to start a small compost bin here | By next season | All right now, glad then | Nobody |

Door 3 therefore has a best answer that the child earned by an earlier choice, and Florence says in one sentence which earlier choice made it possible.

## Step by step, the same at every door

1. **The neighbour speaks.** One bubble with the problem and one with their own idea (door 1: W113, W114; door 2: W127, W128; door 3: W141, W142). Both wait for "Next".
2. **"See it happen."** A film of six seconds: the lorry passes and Halima's curtain twitches; Tovi's trail of dots runs the long way round to the far ramp, counted as dots; the bins block the gate and a crow lands on a tray. Florence says what was seen (W115, W129, W143).
3. **The three cards.** Florence's sentence says that the first card is what the neighbour asked for and the others are two more ways, and that the faces show whom each would touch (W116, used at every door). A click on a card shows its fix in the street as a pale ghost.
4. **Ask a neighbour.** A click on a tabbed face turns the camera to that neighbour, who says in one sentence what the fix would mean for them (two or three sentences for each door; W117 to W119, W130 to W132, W144 to W146). "Back to the door" returns.
5. **"Build it."** A film of eight seconds: the crew builds the fix; a calendar leaf turns for a week or a season where the fix needs it; the neighbour at the door reacts; then the camera turns to each touched neighbour for three seconds.
6. **The result paper:** one row for each person involved, with a small figure, one whole sentence and then a tick, a dash or a cross (W120 to W124, W133 to W138, W147 to W152).
7. **Change it, or try another way.** A built wall has a yellow ring in its middle, a built ramp one at its foot, and moved bins one on the first bin; dragging it changes the fix as the tables say. "Try another way" puts the cards back and keeps the try as a small photograph at the top; a click shows it again. A repeated film plays at twice the speed.
8. **"Keep it."** If somebody is not happy, Florence says who and that the door can be visited again (W125). Then the next door, with one held sentence from Greta between them (W126, W139).
9. **The hand-over** after door 3. Florence says in one sentence what the three doors had in common, in the child's own doing: each quick fix touched somebody else, and looking and asking found another way (W153, in two forms: the child changed at least one fix; the child kept all three quick fixes). Greta says W154, held until "Next": everyone is meeting at the Old Bus on Saturday about the Square.

## The discoveries

- `door.look` (5): the first door at which, before anything has been built there, the child has watched "See it happen" to its end and has asked at least one touched neighbour. W155.
- `door.other` (5): the first time a second, different fix is built at a door in this visit. W156.
- `door.earlier` (15): the first door kept with nobody not happy, where the fix kept is not the quick fix as first drawn, and where the child had asked a touched neighbour or seen a touched neighbour's reaction at that door or an earlier one. W157.

## Where the words wait, and which press is the next one

The neighbour's two bubbles and Greta's sentences wait for "Next". The next press is: the ring of "See it happen"; then nothing, because which card to look at is the child's own; "Build it" while a ghost is shown; nothing after a result while somebody is not happy; "Keep it" when nobody is.

## What each choice changes

The wall, the hedge or the crossing on the Port Road; the ramp on the bank; the bins, the store or the rack at the gate. All three are on the map, in the Square's background in level 5, in My Dream Neighbourhood and in the photograph.

## How the child tries again

Without limit at each door. From the map the doorstep plate opens three rings, one for each door, and a door opens with its kept fix built and its cards on the table.

## The record

Field `doors`: `{ d1: { tries: [...], asked: [...], kept, changed, moods }, d2: { ... }, d3: { ... } }`. Ready-made value: door 1 tried the wall, asked Amir after building, kept the hedge; door 2 asked Wilf first, kept the zigzag; door 3 kept the rack for three.

## Sounds

A lorry's low rumble and a rattling cup; a wheelchair's tyres on paving and chalk on stone; wheeled bins, crows and the bakery's bell; a trowel on brick; a soft hush of leaves when the hedge has grown.

## The counts expected

Presses that only move on: at most 9. Decisions: at least 6. Longest wait: 8 seconds. First action within 30 seconds of each door opening.

## The sample paths for `play.mjs`

Careful: door 1, see it, build the wall, see Amir, open the gateway, try the hedge, keep the hedge; door 2, see it, ask Wilf, build the zigzag, keep; door 3, see it, move the bins to Wilf's bench, try the rack, keep. `--careless`: build the first card at every door without looking, drag every ring to its ends and outside, keep with somebody not happy at each. `--no-compost`: a record whose year has no bins upgrade, to show door 3's fourth row.

## Names for `?at=`

`d1-speaks`, `d1-see`, `d1-cards`, `d1-ask-amir`, `d1-wall`, `d1-amir`, `d1-gateway`, `d1-hedge-grown`, `d1-crossing`, `d2-speaks`, `d2-see`, `d2-ask-wilf`, `d2-straight`, `d2-right`, `d2-zigzag`, `d2-far`, `d3-speaks`, `d3-see`, `d3-moved-play`, `d3-moved-bench`, `d3-moved-window`, `d3-store`, `d3-rack`, `d3-compost`, `handover`.

## Finished when

- `model-check.mjs` proves that every row of the three tables comes out, and that every door has at least two fixes in which nobody is not happy.
- The neighbour at each door is 370 pixels tall and their face reads as glad, all right or not happy with the colours taken away.
- A ghost and a built fix cannot be confused, and nothing harmful looks attractive: the solid wall is plain grey, and the hedge, the crossing's planters, the zigzag ramp and the store's grass roof are the most inviting things in their pictures.
- The cards, the result paper and the photographs cover no ring, face or tab at either size.
- Each of the three doors looks and sounds like a different time and place.

## The three things most likely to go wrong

1. The cards read as a multiple-choice question. They are objects on a table, the fix appears in the street when one is clicked, and nothing marks one as right.
2. The camera's turn to a touched neighbour loses the child. Turn in under a second along the street, and show the neighbour at the same size and side as the neighbour at the door.
3. Halima's home is far from the Port Road in the child's plan and the wall looks unconnected. The door 1 camera always looks along a clear line to the road, and the lorry's rumble is drawn as rings on the ground that reach her window.
