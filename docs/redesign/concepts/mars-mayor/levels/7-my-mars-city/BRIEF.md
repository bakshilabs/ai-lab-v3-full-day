# Level 7: My Mars City, the creative exploration

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Names in square brackets are working names, not words for the screen; the words come from the writer by their W numbers. About 9 minutes on the first visit, and as long as the child likes on later visits. Port 9508.

This level carries out the owner's approved creative direction, "My Mars City", from Part 2: a small settlement that already works and can be changed, not an empty plain; neighbourhoods, amenities and public spaces to add; the look of buildings and the city's identity to make one's own; simple familiar pieces from Mars Landing, Mars Base, Mars Farm, Mars Signal Crisis, Power City and Eco Town; simple service rules, priorities for facilities and transport, and energy sources, with the residents' answers seen at once. It has no goals that must be met, no checks, no ticks or crosses, no discoveries, no score and nothing that helps or hinders the mission's completion or rewards. Every child has all of it, whichever games they have played.

The kind of play is **building freely**.

## What this level is for

After an hour of deciding carefully, the child makes a place that is simply theirs. It is a change of pace. It also lets the hour's idea be played with lightly: a child who sets a rule here sees residents answer, and nothing is marked.

## The shared shell

Part 2's creative play needs a frame that every game shares: the invitation, leaving at any moment, undo, a confirmed reset of the creative world only, saving after every change under its own key, resuming, and the three choices on a finished game. That shell is the shared shell of the Mars chapter (`../../../mars-chapter/shell/`; agreement, sections 5.3 and 5.5): this level calls `creativeFrame()` and builds none of those things itself, so that the creative world is saved after every change and resumed.

This level supplies its world as plain data: the list of placed pieces with square, turn and paint; the flag, emblem and name; the three service rules; the two priorities; and the time of day. It is saved in `marsmayor.creative.v1` and is never touched by the mission's record, by replaying the mission or by starting a new game.

## Place, camera, time and light

- **A plot of 14 by 10 squares on the red plain beyond the landing pad**, with the ridge behind it and the city's Great Dome small on the horizon at the left. The squares are the same size as the city's.
- **The camera** looks down at the plot from a gentle height, from the south, so that buildings are seen from the side and the front, people can be seen as people, and the horizon and sky fill the top fifth of the picture. Two small still yellow buttons at the bottom right of the picture turn the view by a quarter turn to the left or the right, with a smooth turn of one second. Two more bring the view nearer or further in three steps, whose cameras are given in `city/ANSWERS.md`, section 4: the far step shows the whole plot, the level opens on the middle step, and the near step is for looking at people. A square that is off the picture at one step is reached by going a step further out. Nothing needs the mouse wheel, and the camera never moves while the child holds a piece.
- **The light** is the child's choice of morning, noon or the blue evening, from three small still yellow buttons beside the view buttons.
- **The starting settlement** is alive when the level opens: one small dome with a garden and a bench, three homes, one greenhouse, a landing pad with a rover, a relay mast with its dish, a solar field of four squares, a water tank, one tram stop on a short piece of rail with a tram, and twelve residents going about their morning. The town flag, with the child's own colour and emblem from the opening, flies beside the dome.

## The arrangement

- At the far step the whole plot lies inside 20 to 98 per cent across. At the middle step, on which the level opens, the starting settlement fills 24 to 96 per cent across and 30 to 90 per cent down, and a resident is at least 40 pixels tall (`city/ANSWERS.md`).
- **The tray** stands down the left side, from 1 to 18 per cent across and 16 to 96 per cent down, below the map button: a paper sheet with five tabs at its top, each at least 56 pixels across, and under them the pieces of the open tab, each on a yellow plate at least 64 pixels across, in two columns. If a tab has more pieces than fit, the tray has its own two arrow buttons; nothing scrolls.
- **The view and light buttons** stand in one row at the bottom right of the picture, from 58 to 98 per cent across and 88 to 97 per cent down: seven buttons, each at least 56 pixels across, with 16 pixels between them and 32 between the four of the view and the three of the light.
- **In the band**: Florence, her words, and at the left under her words three small still buttons: undo (W171), the reset, which asks once before it clears (W172 and W173), and the invitation cards (W174). At the right, the button that leaves (W175). The discovery glass is hidden.
- A piece that is selected shows a small ring of three yellow buttons above it: move, paint and remove.

## What the child can do

Everything is a click and then a click, or a drag. Every change can be undone, one step at a time, back to the start of the visit.

### The five tabs of the tray

1. **Homes and neighbourhoods**: a single home, a terrace of three homes, a round dome home and a tall home of three floors. Each is in the simple block shapes of Mars Base. A group of three or more homes that touch becomes a neighbourhood, and the child may give it one of five emblems.
2. **Places for everybody**, as in Eco Town: a garden dome with trees, a playground, a market, a fountain, a bandstand, a school, a clinic, a library and a bench.
3. **Growing and making**, as in Mars Farm and Power City: a greenhouse, an orchard dome, a solar field, a wind mast, a battery store, a water tank and an ice works.
4. **Getting about and keeping in touch**, as in Mars Landing and Mars Signal Crisis: a landing pad with a rover, a tram stop, a piece of tram rail, a glass tube walkway, a relay mast and a dish. Rail pieces that touch join by themselves, and a tram runs on any rail that joins two stops. Tube walkways that touch join in the same way.
5. **Making it yours**: five paints for walls, five for roofs, three roof shapes, the flag's colour and emblem, and the city's name on the two word wheels of the opening. None of the paints is the button yellow.

A piece that is picked up lifts every square where it can stand, and those squares show a thick teal edge. A piece dropped where it cannot stand goes back to the tray with the soft note and Florence's sentence W176.

### The three service rules and two priorities

They stand on a small signpost at the front edge of the plot, as five yellow arms that can each be clicked to turn to their next choice. Their words are W177, a family of five arms with their choices.

- **The trams go** to every stop, or only to the busiest stops.
- **At night the lamps are** bright, soft or off.
- **Water goes first to** the gardens, the homes, or everybody in turn.
- **The runners look after first** the places for everybody, the homes, or the farms.
- **Power comes first from** the sun, the wind, or the battery store.

### What the residents and the settlement do in answer

Nothing here is marked, counted or judged. The answers are things to see.

- Residents appear as homes are added, two for each home, up to sixty. They walk the tubes, ride the tram, queue at the market, sit on benches, play in the playground and garden in the greenhouses. They go to whatever is near.
- A place for everybody that has homes near it fills with people. One that stands far from every home stays quiet, with one resident walking a long way to it.
- With trams only to the busiest stops, people at a quiet stop wait, look along the rail, and set off on foot.
- With the lamps off at night, people carry small lamps of their own; with bright lamps, some homes draw their curtains; with soft lamps, people sit out.
- With water first to the gardens, the gardens are lush and the people at a home's tap wait a moment; with water first to the homes, the gardens are a little pale; with turns, both are nearly as good.
- With more buildings than the solar fields, wind masts and battery stores can power, the lamps of the last buildings placed are dim, and a resident points at the nearest empty square. With plenty, everything glows. In the blue evening the sun's power fades, and what the wind and the batteries give keeps the lamps on.
- A relay mast sends a teal point of light to every dish, and a dish that cannot see a mast shows none.
- The rover drives round the outside of whatever has been built.

### The invitation cards

Part 2 allows optional challenges where they fit. Here they are three postcards from residents, which the child may open or ignore (W178, a family of three, each asking for something in a resident's own voice): somewhere to play near the homes furthest out; a way for the people of the tall homes to get to the greenhouse without a long walk; and a settlement that is still bright in the blue evening. A card is never ticked off. When the settlement happens to answer a card, the resident who sent it comes to the front of the plot and waves, and that is all.

## Step by step

1. **The invitation.** The level opens on the settlement, alive, with Florence's sentence W179, which must say that this place is the child's own to build as they like, that nothing here is checked, and that it is kept for next time. The story button carries W180.
2. **One page to try** (`nexts` 1): W181 asks the child to pick up a piece from the tray and put it on a lit square; "Show me" places a bench.
3. **Free building**, for as long as the child likes. Florence speaks only when something new answers for the first time, with one sentence each (W182, a family of about ten, one for each kind of answer listed above), and otherwise her band holds W183, a quiet sentence that says what can be done here.
4. **Leaving.** The button at the right of the band leaves at any moment, without a question, because everything is already saved. It goes to the closing if the closing has not been seen in this attempt, and otherwise to the city map.

There is no timer and no moment at which the game ends the play. The teacher ends it. For that, the leader's notes need one sentence (W184) saying that the play is saved and that the button at the right leads on to the Mission Debrief.

## Returning

When a finished game is opened again, "Continue Creating" opens this level as it was left. "Replay Mission" does not change it. If the child finishes the mission again, the shared shell asks once whether to keep this settlement or begin a new one, and the default is to keep it (W185).

## The record

`marsmayor.creative.v1: { pieces: [{ kind, x, y, turn, walls, roof, shape, emblem }], flag, nameA, nameB, rules: { trams, lamps, water, runners, power }, light, view }`. The first visit begins from the starting settlement with the flag and name of the record's `flag`.

## Sounds

The calmest of the owner's pieces of music; a soft block sound for placing, a brush for painting, a pop for removing, the tram, the rover, residents' two-note greetings, the fountain, hens, and at the blue evening a low warm hum of lamps.

## The counts expected

None of the mission's counts apply. The builder reports instead: the number of squares that can be built on, the number of kinds of piece, the time to place the first piece from the invitation (within 30 seconds), and the frame time with sixty residents and eighty pieces on the cloud machine and, when it is possible, on a laptop.

## The sample path for `play.mjs`

Place a terrace of three homes, a playground beside it and a tube walkway to the dome. Paint the terrace's roof. Add two rail pieces and a second stop. Turn the trams' arm to the busiest stops and back. Add a wind mast. Change to the blue evening. Turn the view a quarter turn. Undo twice. Leave, open again, and prove that the settlement is as it was left. Reset, say no, and prove that nothing changed; reset, say yes, and prove that the starting settlement is back and that the mission's record and the discoveries are untouched.

## Names for `?at=`

`invite`; `try`; `start`; `held`; `tab-1` to `tab-5`; `ring`; `signpost`; `cards`; `evening`; `turned`; `full` (eighty pieces and sixty residents); `reset-ask`; `back`.

## Toys

Everything that is placed is a toy as well: a home's door opens, the fountain jumps, the bandstand plays, the playground's swing swings, the greenhouse lights, the dish nods, the wind mast spins faster, the rover toots, the hens flap, and a resident waves.

## What a builder must picture to prove it

At both sizes: the invitation with the starting settlement; each of the five tabs open with every piece readable; a piece held, with the lit squares; the ring of three buttons above a selected piece, covering no other piece's ring; the signpost with the writer's real words on its five arms; a full settlement at morning, at noon and in the blue evening, from all four sides; the dim lamps of a settlement with too little power; a quiet stop with residents setting off on foot; the three invitation cards open; the question before a reset; and the settlement after leaving and returning.

## The three things most likely to go wrong

1. The tray, the plot, the signpost and the view buttons crowd one another at 1280 by 720. The plot is made smaller before any button is, and the builder proves the arrangement in the city's sample picture before building the pieces.
2. The residents' answers read as marks. No answer carries a tick, a cross, a face in a bubble or a colour of right or wrong, and Florence's sentences describe and never judge.
3. Nine minutes is not long enough to place more than a few pieces if each takes several clicks. A piece stays in the hand after it is placed, so that a row of homes or of rail is a row of single clicks, until the child clicks the tray or clicks a small still yellow button in the band that puts the piece down (W171 gives its words with the undo button's); the single-click way must be the one the page to try shows.
