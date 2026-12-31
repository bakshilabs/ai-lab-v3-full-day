# Immersive Worlds Studio: the direction

Immersive Worlds Studio is game 23 of the AI Lab, for children aged 8 to 12, designed mainly for children of 10 and 11. It is one of the six Future Careers Missions that the owner supplied on 31 December 2026 (`docs/briefs/part-3-future-careers-games-19-24.txt`, the record that begins "Game 23. Immersive Worlds Studio"). It is a standalone game with its own place. This document is the whole direction of the game. One director made every decision here: the story, the place, the cameras, the light, the activities, the numbers, the effects, the sound and the pace. Builders build what is written and make no design decisions of their own. The director has written no sentence for a child. Every sentence a child reads is written by the project's writer; `WORDS-NEEDED.md` lists each one with its place and what it must say. Names of buttons in square brackets, such as [walk it], are working names for the builders and are not words for the screen. This is a plan only. Nothing is built until the main session says so, and no picture was rendered for it.

If you are a builder, read this document, then `BUILDER-RULES.md`, then the brief of your own level in `levels/<n>-<name>/BRIEF.md`.

The plan follows the record as written, as `docs/redesign/CAREERS-DIRECTORS-BRIEF.md` asks: its five mini-games, its final challenge, its Discovery Points ledger with the record's own events and values, its three recap prompts in the record's own words, its mission briefing, badge, career sentence, creative exploration and postcard topic. Two rules are kept against the record: Florence is never wrong, never incomplete and never unsure, and the game is played with the mouse only on laptop screens. Section 3 says which machines can be mistaken. The owner's later instructions of 31 December 2026, that these six games must go beyond the Mars games in visual, interactive, special-effects and experiential design and in sound effects and music, are section 5, "Raising the level", and every level brief carries them through.

## 1. The idea of the hour

A world that people walk through has to understand the room it is in, has to understand the people in it, and has to work for people who are not its maker. The computer that holds a digital thing in a real place is estimating where that place is, and its estimate has to be checked by walking round. The computer that listens for a word or looks for a wave is estimating too, and a good designer gives people a plain second way when it is not sure. And a world that works for the person who built it has only been tested by one visitor.

At the end of the hour the child should be able to say, in their own words: "My world looked great, but the first visitor got lost. The room mapper lost my sign on the blank wall, so I moved it. The recogniser mixed up two words when it was noisy, so I gave people a button as well. Each visitor showed me something I had not thought of, and I tested my fix to see that it really helped."

The wrong idea that the game sets out to change is that a digital world is finished when it looks impressive to the person who made it.

The child never hears "multimodal", "user testing" or "inclusive design". The child plays them. One term of the record's recap prompts is taught, because the prompt is asked in the record's own words: "spatial computing", which Tunde explains once in Spatial Anchors at the moment Tack first maps the room. The plain words the game uses are ones a studio really uses: "anchor", "visor", "caption", "route" and "test visitor". Each is explained once, in one sentence, when it is first needed.

The teacher's question for the class is supplied by the writer (W-CL20): who was your world made for at the start, who could use it at the end, and what did a visitor show you that you could not have found alone?

## 2. The child's fantasy and the story

The child is the newest designer at Immersive Worlds Studio, an old tram shed where a small team makes walk-through worlds for schools and museums. The studio has one week until its Opening Day, when the town comes to walk through a new world, and that world does not exist yet. The child is given the Stage, the great empty hall, and builds the world that will stand on it.

On the first morning the child puts on a visor and sees, for the first time, a digital thing standing in a real room. Then the child grows a whole world on the Stage from a seed and lays its route, and sends a first visitor through it, who gets lost. In the Sample Room the child pins digital things to real walls and floors and walks round them to see which ones hold. In the Lab the child teaches the world to answer a word and a movement, turns up the noise, and watches the recogniser grow less sure. At the gate the child walks four visitors through the world, one at a time, and at each place where the world stops working for one of them the child fits another way in. From the Gallery the child runs a beta test with a group, reads their trails on the floor, and changes one thing. Then Opening Day comes, noisier and brighter than any test, and the child keeps the world working, uses the first visitors' notes to make one improvement, proves it, and opens the doors.

Nobody is ever hurt, frightened or blamed. A visitor who meets a barrier is never the problem: the barrier is a fault of the world, it is drawn on the world, and the visitor says plainly what got in the way. The world's tests can go badly, as the record asks, and are tried again at once.

The through-line the child can feel is **the child's own world on the Stage**. It begins as a bare grid. Every level adds something to it that stays: its route, its steady anchors, its words and movements with their buttons, its captions, bench and exit lights, its floor arrows. The second thing that repeats is **the Feedback Wall**, the brick wall beside the Stage where every visitor's note is pinned. It is empty on the first morning, and the Mission Debrief at the end is that wall.

## 3. Who can be mistaken, and what Florence does

**Florence is never wrong, never incomplete and never unsure.** In this game Florence is the part of the studio that makes the world respond: she starts the rain when the right word is recognised, she reads every measurement that the studio's machines make, she lays two test results side by side, and she states what they show. She never guesses, never says how sure she is, and never recommends an answer where the child is deciding. She says whose decision it is.

The record has three places where an estimate is wrong or unsure. Each belongs to a machine with its own name and look, and never to Florence.

- **Spatial Anchors.** The record says that "spatial systems estimate where things are and need checking". The estimating is done by **Tack**, the studio's room mapper. Florence reads out what Tack has mapped, as counts.
- **Gesture and Voice Lab.** The record says "a gesture may be confused with another movement and a spoken phrase may be missed in noise. The child sees confidence". The recognising is done by **Nod**, and the confidence is Nod's, shown as a percentage beside Nod's name with `sure()` of the shared shell. Florence says what was really said or done and what Nod reported.
- **The limits of simulated environments** (the record's AI-literacy focus). Florence states, as a fact and before Opening Day, that every test so far was run in a quiet hall under lamps, and that Opening Day will be louder and sunnier. Tack and Nod then behave differently in the new conditions. Nothing Florence said is contradicted.

The mission briefing in the record says "Florence can help the world respond to voices, gestures and movement, but will it work for everyone?" This does not make Florence wrong, and it is used word for word.

### The machines, by name

- **Tack** is the room mapper: a short tripod with a round head the size of a grapefruit, one large glass eye and a ring of small teal lamps. It sweeps a fan of teal light round a room and leaves a small dot on every point it can recognise again. It holds each digital thing in place by the dots near its anchor. Where it has few dots, on blank, shiny or moving surfaces, its estimate slips as the viewer moves. Tack is earnest and exact about what it knows: its screen always shows the count of dots it is using. It is this game's first mistaken machine.
- **Nod** is the recogniser: a slim stand with an ear (a small round grille) and an eye (a square lens) under one curved brow of lights. When it recognises a word or a movement it nods. When it is not sure it tilts its head. Its panel shows what it heard or saw, the nearest things it knows, and how sure it is as a percentage. It is this game's second mistaken machine.
- **Biscuit** is the studio's floor cleaner, a flat round robot that trundles about the real floor. It cannot see the digital layer, so it drives straight through digital trees. It is a toy and a running joke that shows, without a word, that digital things are not solid. It is never in the way of a target.

The human experts are Marisol and Tunde (section 4). The child is never asked to know how tracking or recognition works. The child's work is to place, to walk round, to test, to watch people, and to decide.

### How a barrier, a stop and a warning look (the same in every level)

- **A barrier** is a low red-orange bar with white stripes that rises from the floor of the world at the exact thing that is in the way, never on the visitor.
- **A machine that is not sure** tilts and shows its figure in red-orange with a triangle. Nothing flashes faster than twice a second.
- **Steady and working** is a teal circle with a dot.
- Results are evidence first: the child sees what happened in the world, then a sentence with a count of real things, and only then a tick, a dash or a cross. Meaning is never carried by colour alone.
- Nothing that only tells is yellow, because yellow means that a thing can be pressed.

### What is real behind the pictures

What the child chooses truly changes what happens, because each activity is decided by a small piece of plain code in `studio/`, not acted out: `visitor-model.js` (how a visitor walks a layout), `anchor-model.js` (how far a thing slips), `nod-model.js` (what Nod reports), `access-model.js` (where a visitor stops and which tools help), `crowd-model.js` (a group on the Stage) and `day-model.js` (Opening Day). Each brief gives the numbers and the results that must come out. The first builder writes `studio/model-check.mjs`, run by plain Node, which proves every one. If a result does not come out with the numbers in a brief, the builder changes the numbers by the smallest amount that makes all of them come out and writes the change in `QUESTIONS.md`. That is tuning, not design.

## 4. The place: one studio, built once

The studio is built once, in `studio/`, by one builder before any level is started, and every level uses it. No level builds its own room, person, machine, world piece, effect or sound.

### The shape

The studio is an old brick tram shed, long and low, with a saw-tooth roof of five skylights and two tall doors at one end. Rusted tram rails still run across its floor and out under the doors. A person is 1.8 units tall and a floor square is 1 unit.

- **The Stage** is the main hall, and the middle of it is a marked floor of 12 squares by 8 with thin pale lines, like the squares of the other games' maps. The Gate (the way in) is at the middle of the west side and the Way Out at the middle of the east side. The world stands here.
- **The Feedback Wall** is the brick wall along the north side of the Stage, with a long rail of pegs and paper notes.
- **The Lobby** is just inside the tall doors: a bench, coat hooks, a rack of visors and the studio's desk.
- **The Sample Room** opens off the south side: a pretend sitting room with three walls and no ceiling, where the team tries things out. It has a wooden floor, a patterned rug, a brick wall with a poster, a blank white wall, a wall with a large window and a mirror beside it, a curtain that moves in the air from a fan, a table with a lamp over it, a sofa and a doorway.
- **The Lab** is a glass booth on the north-east corner, raised three steps, with a bench, Nod on its stand, a wooden artist's figure with jointed arms, a large round noise dial and a window on to the Stage.
- **The Gallery** is an iron walkway along the east wall, up a spiral stair, from which the whole Stage is seen.
- **The Loft** is a small room under the roof at the west end, with a round window, where the Sandbox for the creative play stands.

`studio/studio.js` draws the whole building from outside and each place from inside, with the near wall removed.

### The real layer and the digital layer

This is the heart of the look, and every level depends on it.

- **Real things** are matt and warm: brick, timber, iron, worn concrete polished enough to hold soft reflections. They throw soft shadows. Dust drifts in the beams of the skylights.
- **Digital things** are made of the same blocks but they give out light. Each has a soft glow from inside, a thin bright rim, and a faint slow shimmer that runs up it. A digital thing throws coloured light on the real floor and is reflected in it, and it throws no shadow. It is never button yellow or gold: the digital colours are teal, leaf green, coral, magenta-pink, violet and white.
- **The visor** is how the child's view holds both layers. With the visor on, both are seen. With it off, only the real room is seen, and where a digital thing stands there is a faint outline of dots on the floor. The change is a soft wipe of light across the picture that takes half a second. The child's view has the visor on, except where a brief says otherwise.
- **A thing arrives** by materialising: a ring of grid lines opens on the floor, points of light rise from it, and the blocks fill in from the bottom to the top in about one second. It leaves by the same in reverse.
- Visitors wear light visors pushed up on the forehead or down over the eyes. Nobody wears a closed headset, and nothing in the game suggests that the child needs one.

### The three settings

The child chooses one of three worlds in World Builder, as the record asks. They are three sets of pieces on the same Stage with the same rules, so the levels do not change with the choice. The first builder builds the Rainforest whole and first; the other two follow the table.

| Piece | Rainforest | Museum of Giants | Volcano Lab |
|---|---|---|---|
| The landmark (2 squares by 2, 6 units tall, hides what is behind it) | the Great Tree | the Long-neck skeleton | the open Volcano |
| The listen stop (a guide that talks) | the Talking Macaw | the Talking Mammoth | the Talking Rock |
| The hands stop (catch with two hands) | the Butterfly Cloud | the Fossil Brush | the Crystal Catch |
| The lift stop (rises 4 units) | the Canopy Lift | the Time Lift | the Magma Lift |
| The reading board | "Layers of the forest" | "How big were they?" | "Inside a volcano" |
| Scenery (1 square each, short and tall) | ferns, vines, a pool | cases, columns, a footprint | rocks, steam vents, a lava stream |
| The three scene actions | rain, call the butterflies, lift | lantern light, wake the hatchlings, lift | rumble, call the sparks, lift |
| Glow colours | leaf green and teal | violet and white | coral and magenta-pink |

The names in the table are working names. The writer names what a child reads.

### The people

- **Marisol** is the lead designer: about forty, tall, a cloud of dark curls tied up with a pencil through them, a coral jumpsuit with rolled sleeves, a visor pushed up on her forehead. She thinks first about the visitor and asks who a thing is for.
- **Tunde** is the developer: about twenty-five, short twists of hair, round glasses, a teal hooded top, always carrying Tack's tripod or a coil of cable. He loves a big effect and says honestly when something he built does not work.
- **The test visitors** are fictional people of the town, as the record asks: **Lena**, 8, who runs to whatever is biggest and brightest; **Grandpa Emrys**, who walks slowly, follows signs and likes large writing; **Jun**, 11, who likes to know where the rests and the way out are before going far; **Hamza**, 10, who is deaf and reads what is said; **Ottilie**, 12, who explores sitting in her wheelchair and uses one hand; and **Odile**, 9, who does not see pictures well and listens instead, and who comes only on Opening Day. Each has a card in their own words about how they like to explore. A preference is stated plainly, by the visitor, and is never shown as a lack.
- **Florence** is with the child throughout, in her band.
- Every person has a face, arms and legs, looks at what is happening and reacts to what the child does. People are large: outside the wide views of levels 5 and 6 and the studio map, nobody the story is about is less than 150 pixels tall at 1280 by 720.

The names are the director's proposals. Section 15 lists them for the design agent who settles the six careers games.

### From outside, for a cover picture and a map sign

The tram shed at dusk, seen from the street at the height of a person: warm light in the tall open doors, the rails running in, and through the skylights of the roof the crown of a great glowing digital tree rising into the evening, solid blocks below and bare lines of light at the top where it is still being made. Three small people in visors stand in the doorway looking up. The map sign's small picture is a visor with a leaf of light across it.

## 5. Raising the level

The owner asked that these six games go beyond the Mars games in visual, interactive, special-effects and experiential design, and in sound effects and music. The director looked at the contact sheets of Space Station and the proud plans of the Mars games. Where they stopped is plain: their first levels act on the place itself, but their later levels become paper cards, lanes and strips laid over a still scene (Crew Combo, Station Expansion Day, the debriefs), their people stand still while the child reads, and their music is four borrowed pieces that do not change with the story. This game does the following that they did not.

### 5.1 Visual

- **Two kinds of light in every picture.** Warm real light through skylights with dust in the beams, and cool coloured digital light that is thrown on the floor, reflected in it and blooms a little. No Mars level had a second light source that the child controls.
- **Depth always.** Every camera has something near (a person's shoulder, a tripod, a rail), the action in the middle and the hall behind, with a little haze between. Near things soften slightly when the camera rests.
- **Materials** are brick with worn mortar lines, oiled timber, black iron with rivets, polished concrete with tram rails set in it, glass with reflections, and digital blocks with an inner glow.
- **Alive before the child does anything:** dust drifts through the beams; the beams move slowly across the floor as the hour passes; Biscuit trundles; cables sway; Tack's eye follows whoever moves; the digital world breathes with its slow shimmer, leaves turn, butterflies circle, lava creeps; the people shift their weight, talk to each other with small gestures and look where the child's pointer goes.
- **No flat scene with cards over it.** Evidence is drawn in the world wherever it can be: a visitor's route is a ribbon of light on the floor, a wait is a pool of light that widens, a slip is a pale ghost joined to the thing by a thread, what Nod heard is a ribbon in the air. Paper appears only for a person's own words and for the result lines.

### 5.2 Interactive

The child acts on the thing itself, in the scene. In no mini-game is choosing from cards the main action.

| Level | The main action | Its feel while the mouse moves |
|---|---|---|
| World Builder | Dragging across floor squares to lay a path of light, and dragging world pieces on to the floor | Each square lights and clicks as the pointer crosses it; a piece hovers, tilts toward the pointer and drops with a soft bounce; the visitor at the gate turns their head to follow the piece |
| Spatial Anchors | Dragging the floor ring to walk round the room while Tack holds the things | The whole room turns with the hand, with weight and a little glide; a poorly anchored thing slides away from its ghost as the view turns, and its thread stretches |
| Gesture and Voice Lab | Posing the jointed figure's arms, and turning the noise dial | The arms follow the hand and snap into a pose with a wooden click; as the dial turns the sound ribbon frays and Nod's figure falls, continuously |
| Access for Every Explorer | Dragging a tool from the trolley to the place a visitor has stopped | The tool swings on its cord as it is carried; places it could go lift; it unfolds where it is dropped |
| Beta Launch | Sliding the replay handle along the Gallery rail, and carrying a visitor's note out over the Stage | The crowd and their ribbons run forwards and backwards under the hand; the ribbon of the note's writer brightens as the note passes over it |
| Opening Day | All of these, live, as things arise | Each as above, against a running clock |

### 5.3 Special effects (made once, in `studio/fx.js`, and shared by every level)

| Effect | When | What it shows |
|---|---|---|
| Materialise and dematerialise | A digital thing arrives or leaves | That the thing is made of light, built from the floor up |
| The visor wipe | The visor goes on or off | Which things are real and which are digital |
| Tack's sweep | Tack maps a room | A fan of teal light crosses each surface and leaves dots where Tack can recognise it, many on the rug and almost none on the glass |
| The anchor pin and its roots | A thing is anchored | A pin with fine lines running to the nearest dots; few dots, few roots |
| The ghost and the thread | A thing slips as the view turns | A pale outline stays where the thing was meant to be, joined to the thing by a thread that stretches and shows the distance |
| The clip flare | A thing passes through a real thing | A red-orange line of sparks along the cut |
| The sound ribbon | Somebody speaks or the hall is noisy | A ribbon in the air from the speaker to Nod, in the shape of the words; noise is grey fuzz that frays it |
| The stick overlay | Nod looks at a movement | Thin lines and dots on the visitor's arms, as Nod sees them |
| The route ribbon and the waiting pool | A visitor walks | A ribbon of the visitor's colour on the floor; a pool that widens for every second they stand |
| The lost loop | A visitor comes to the same place twice | The ribbon crosses itself and the crossing glows red-orange |
| The barrier bar | The world stops working for a visitor | The striped bar rises at the thing in the way |
| The unfold | An access tool is fitted | Caption ribbons unroll, a speaker opens like a flower, a bench folds out, exit lights run along the floor |
| The glare patch | Sun crosses the floor on Opening Day | A bright shape that washes out Tack's dots as it passes |
| The bloom | The world is opened | Every piece brightens from the gate outwards, and the landmark's crown rises through the skylights |

Each brief names the effects of its own events: what is seen and heard when something is tried, when it goes well, when it goes badly and when a discovery is made. A discovery's own effect is the shared module's teal ring, flying dot and slip; in this game a short rising run of three glass notes plays with it and the nearest digital things brighten once.

### 5.4 Experience

- **An arrival that makes the child want the job.** The opening ends with the child's first press on the visor, at which a whale of light swims slowly down the length of the dusty hall above Marisol's head. That is the promise of the hour.
- **A camera that moves with purpose.** It walks in through the doors, sinks to a visitor's shoulder for every walk-through, turns with the child's hand in the Sample Room, pulls focus between Nod's panel and the visitor, rises up the spiral stair to the Gallery, and on Opening Day it flies the whole route once. It never moves while the child holds or drags anything, except in the walk-round, where the camera is the thing held.
- **Rising stakes.** One visitor, then one room, then one machine, then four visitors, then a group, then the town.
- **One moment in each mini-game that a child would tell a friend about** (each brief names its own): walking through your own world at a visitor's shoulder and losing the way; watching your sign slide off the wall as you walk round it; turning up the noise until the lift goes up when someone only asked about rain; seeing the world as each visitor finds it; running the crowd backwards with your hand; the tree growing through the roof.
- **The final challenge is the high point** in light, crowd, sound and music (section 10).

### 5.5 Sound effects and music

Every action, response and event has its own sound, chosen for a studio where a quiet real room holds a bright digital world. The world's sounds and music exist only in the digital layer: with the visor off the child hears the hall alone. Section 10 has the table of every sound and the music planned through the hour. Sound never carries alone something the child needs: every spoken phrase is also written, every noise is also drawn, and every result is also seen.

## 6. The arc of the hour and how the studio changes

The studio map shows all of these marks, and the Stage inside it always shows the child's own world.

1. The opening hangs the child's emblem, in the child's colour, on the Gate of the Stage and on the poster in the studio's front window.
2. World Builder grows the world: its setting, its route, its pieces and the star pennant on the stop that matters most.
3. Spatial Anchors puts three digital things from the world steady in the Sample Room, which is seen through its doorway from then on, and gives the world's pieces their anchor pins.
4. Gesture and Voice Lab gives each of the three scene actions its word and its movement, and stands a button post beside each one that has a fallback.
5. Access for Every Explorer leaves every tool the child fitted where it was fitted: captions, the text dial, speakers, the one-hand lever, the low button, the bench and the exit lights.
6. Beta Launch leaves the kept changes: floor arrows, a wider place, a second drum, a how-to picture.
7. Opening Day opens the doors: bunting on the rails, a queue in the street, the crown of the landmark through the roof.
8. My Immersive World adds whatever the child builds in the Sandbox in the Loft, kept apart from the recorded world.
9. The closing fills the Feedback Wall and lights the studio's windows in the evening.

Where a choice went badly and was left, the studio shows it honestly but kindly: a visitor's note on the wall that says where they turned back. Nothing is ever ruined, and going back into a level puts it right.

## 7. How the game begins and ends, and the studio map as home

**The beginning.** The game is standalone, so there is no journey from another game. The title is the cover picture of section 4 with the game's name in large white words and one yellow button, "Start", and nothing else. After "Start" the camera walks in through the tall doors for 8 seconds, along the tram rails, past the visor rack, to where Marisol and Tunde turn round. A child who has seen it gets a small still yellow button to skip it. Then the record's mission briefing is shown word for word on the shared briefing card (`briefing()` of `../explorer/briefing.js`). Where the six careers games stand on a map, what their chapter is called and how the child reaches the title are settled by one design agent for all six; this plan decides none of it. Nothing of a level runs behind the title.

**The studio map** is the joined game's home: the tram shed seen from the south side with its long wall removed, like an opened doll's house, in the light of the hour so far (morning at the start, evening at the end). Each level has a round plate at its own place: the opening at the Lobby, World Builder on the Stage floor, Spatial Anchors at the Sample Room, Gesture and Voice Lab at the Lab, Access for Every Explorer at the Gate, Beta Launch on the Gallery, Opening Day at the tall doors, My Immersive World at the Loft's round window, and the closing at the Feedback Wall.

- A plate that can be played is a yellow raised disc at least 72 pixels across with a small picture of its level. Its name stands beside it always, as white words of 18 pixels with a dark edge, and a click on the name does the same as a click on the plate.
- Only the first open level that has not been played has the turning outline. A plate that is not open is a flat white disc that rocks when clicked, and Florence says in a full sentence what has to be done first.
- The order is a line, because each level builds on the world of the one before: the opening, World Builder, Spatial Anchors, Gesture and Voice Lab, Access for Every Explorer, Beta Launch, Opening Day, then My Immersive World and the closing together. Any level that has been played can be played again. The closing never waits for the creative play.
- All nine plates are at least 110 pixels apart, centre to centre, at 1280 by 720, and none is within 110 pixels of the corner button, the row of small buttons or Florence's band. The builder proves it with a ringed picture and a real click on each plate at both sizes.
- Florence's band is never empty on the map, and her sentence is chosen from the record.
- At the top left is the one round yellow button that leaves for the map of the six careers games, when that exists (until then it goes to the title). At the top right is the row of small still yellow buttons: "My discoveries", "Start a new game" (only when there is something to start again) and the music button. In a level the corner holds only the round map button, made by `cornerButton()`.
- The Feedback Wall can be read from the map by clicking it.

**The end.** The core result is recorded at the end of Opening Day with `mission(id).complete(D)`. The ending then runs in the shared order with `closing()` of `../explorer/closing.js`: the creative play, the Mission Debrief, the three prompts, the reveal and the farewell. A finished mission shows the record's three choices, "Continue Creating", "Replay Mission" and "My Discoveries", with `finishedChoices()`.

## 8. The record

Levels read and write one record in `localStorage` named `immersive.v1`, inside small `try` blocks, through `studio/record.js`. A level writes only its own field and replaces it when played again. If a field is missing or broken, the level uses the ready-made value in its brief and still plays by itself. The fields are `gate`, `world`, `anchors`, `nod`, `access`, `beta`, `day` and `debrief`. Each level's field holds what the child chose, the result of the first try the child ever made there (written once), and the result on show when the child went on. The Sandbox is kept apart under `immersive.creative.v1`, the discoveries under `immersive.discovery.v1`, the list of finished steps under `immersive.game.v1` and the rewards under `immersive.rewards.v1`. The mission's id in the shared catalogue is proposed as `worlds` and its prefix as `immersive`; the agent who settles the six games adds it to `../explorer/catalogue.js`.

`studio/wall.js` makes the notes of the Feedback Wall from the record, in one place, so that the wall on the map, in Beta Launch and in the Mission Debrief always says the same thing. It chooses among whole sentences that the writer has written for each case; its builder writes none and never joins pieces of a sentence round a number.

## 9. Discoveries, the reveal, the Mission Debrief and the prompts

All of this is built with shared modules: `../discovery/` for the ledger, the glass and the book, `../debrief/` for the Mission Debrief and the prompts, and `../explorer/` for the record, the briefing card, the reveal, the three choices, the creative frame, the order of the ending and read-aloud. The child sees "discoveries" in Florence's discovery glass and never a number of points. Nothing in the game depends on a discovery.

### The ledger: `studio/discoveries.js`

The record's ledger, event for event: 5, 5 and 10 in each mini-game, 100 in all. The opening, the final challenge, the creative play and the closing have none. Each is made once in an attempt. The writer supplies for each one sentence in the past tense that begins "You" and one clue for the book (W-D1 to W-D30).

| Id | The record's event | Made when | What the child sees |
|---|---|---|---|
| `world.goal` | Inspect the visitor goal and scene layout | The landmark and the star pennant are on the Stage and the child has pressed [stand at the Gate], so that the picture is the chosen visitor's own view and their goal is in their bubble. | The camera sinks to the visitor's eyes; what the landmark hides cannot be seen. |
| `world.compare` | Compare two ways to organise the experience | Walk-throughs of both floor plans, the hub and the trail, have ended, and their two route ribbons stand side by side on the plan strip. | Two ribbons of different shape. |
| `world.revise` | Revise the layout after seeing where a visitor gets lost or misses the activity | A walk-through showed a lost loop or a missed star stop, the child then changed the layout, and the next walk-through reaches and uses the star stop with no lost loop. | The ribbon runs clean to the pennant, which lifts. |
| `anchor.map` | Inspect the room map and anchor indicators | The child has clicked Tack, its sweep has finished, and the child has clicked one anchor pin or one surface so that its count of dots is shown. | Dots on every surface and a count at the one clicked. |
| `anchor.second` | Test a second anchor or scale setting | A walk-round has ended for a thing whose anchor or size was changed since its last walk-round, so that two rows for that thing stand on the walk-round strip. | Two rows of three small views. |
| `anchor.fix` | Reposition an object after observing drift, clipping or an obstructed path | A walk-round showed a thing slipping, cutting through something or blocking the doorway, the child then moved or resized that thing, and its next walk-round shows none of the three. | The thread is gone and the pin's roots are many. |
| `nod.detected` | Inspect what input the system detected | A test has ended and the child has clicked Nod, so that its panel is open with what it heard or saw and how sure it was. | Nod's panel. |
| `nod.compare` | Compare two control phrases or gestures | The same example at the same noise has been tested with two different words, or two different poses, for the same action, and both rows stand on the test strip. | Two rows with different figures. |
| `nod.fallback` | Revise the control or add a fallback after observing a recognition error | A test ended with the wrong action or none, the child then changed the word, the pose or the switch on Nod's stand, and the same example at the same noise ends with the right action. | The right thing happens in the world. |
| `access.card` | Inspect a visitor's stated access preference | The child has clicked a visitor in the queue, before inviting them, so that their card is open. | The card in the visitor's own words. |
| `access.alt` | Test an alternative way to interact with the same scene | Two different tools have each been tested by a walk at the same stopping place, and both results stand on that visitor's card. | Two small results side by side. |
| `access.fix` | Revise the experience after a visitor identifies a barrier | A visitor stopped at a barrier, the child fitted a tool there, and on the next walk that visitor uses the stop and goes on. | The bar sinks and the visitor goes on. |
| `beta.traces` | Inspect visitor feedback and interaction traces | The child has dropped a visitor's note on the place where that visitor's ribbon has its largest waiting pool or its question mark. | The note pins itself and the ribbon brightens. |
| `beta.compare` | Compare two design changes | Two runs with two different changes have ended and their two rows stand under the first run's row. | Three rows of figures. |
| `beta.verify` | Revise the experience and verify that the visitor path or task becomes clearer | The child has kept a change whose run shows more visitors using the star stop, or fewer seconds of waiting, than the first run. | The kept change turns solid. |

**Rules the builders keep.** No discovery is made by a prompt in the closing, by speed, by repeating an action or by clicking round the picture. A testing discovery is made when the result is on the screen, not when the button is pressed. Every one can be made on a second play of its level. Every level uses `slip: 'top'` and keeps the top strip of its picture, from 100 to 540 across and down to 90, clear of pressable things. The first builder writes `studio/discoveries-check.mjs`, which plays each level's shortest path to each discovery and confirms that `found()` gave true once and false ever after.

### The postcard, the badge and the stamp

The closing calls `reveal()` of `../explorer/reveal.js`. The game gives it, in `game/rewards-data.js`:

- **The postcard's picture:** the child's own world on Opening Day, seen from just inside the tall doors at the height of a person, with the Gate in the child's colour and emblem in the foreground, visitors inside using the world in different ways, and the landmark's crown rising into the skylights. It is rendered from the game's own scene.
- **The badge:** "Immersive Experience Designer" (the record's proposal). The drawing proposed is a visor with a small doorway of light in its glass.
- **The career sentence** (the record's, word for word): "Immersive experience designers build interactive 3D worlds for learning, training and exploration, while accessibility specialists help make them usable by more people."
- **The stamp's fact:** the record's topic, "Practising a Spacewalk Without Leaving Earth", with the record's draft kept for proofreading and not rewritten here. Its small picture is the record's suggestion: an astronaut in a training headset inside a virtual spacewalk with a robot arm of light.
- **The Passport's label:** the record's, "Spatial computing and inclusive design".

Nothing in the reveal says that a child missed anything.

### The Mission Debrief

It is in the closing, built with `board()` of the shared debrief module, with the title "Mission Debrief" and the headings "What happened", "The important trade-off" and "What you did". The board is the Feedback Wall itself, in the evening light, never dimmed. Every note is a picture made from the child's record with one sentence under it and can be clicked to be seen large. The closing's brief gives every note.

### The three prompts

They are in the closing, built with `question()` of the shared debrief module, and are the record's, word for word and in its order. They are supportive and never block the way. Each stands beside a piece of the child's own evidence and has three answers by the writer; the closing's brief says what each must say. "Give me a hint" and the way to skip stand at the left of the band.

1. **"What does spatial computing need to understand about a room?"** beside Tack's map of the Sample Room and the child's walk-round strip.
2. **"Why might a voice or gesture be misunderstood?"** beside Nod's panel from one of the child's own tests that went wrong, with its sound ribbon.
3. **"How did testing with different visitors improve your world?"** beside two small pictures of the same stop in the child's world, before and after a tool was fitted, with the visitor's note.

### Read-aloud

Every essential text has the shared speaker button (`../explorer/speak.js`), started by the child: the briefing, each instruction page, each held sentence, each visitor's card, each result, each prompt and the postcard's fact. Every brief keeps a place 44 pixels wide for it in Florence's band, between her face and her sentence, and a place at the top right corner of every paper card.

## 10. Sound and music

All sounds but the three kit recordings are made in the browser, in `studio/studio-sound.js`, so that the game needs no sound file to be playable. Where a recording would be better than a made sound the table says so, and `QUESTIONS-FOR-OWNER.md` lists those for the owner, because new recordings must come from the owner or a source the owner approves. "Kit" means a recording in `docs/redesign/concepts/level-kit/sounds/`.

### The background

- **The hall, visor off:** a large quiet room. A low air hum, a far pigeon in the roof now and then, a creak of the iron walkway, Biscuit's small motor passing, footsteps with a little echo. Made in the browser.
- **The world, visor on:** the setting's own air, laid over the hall. Rainforest: soft insects, two birds that answer each other, drips. Museum of Giants: a deep slow hum, far footsteps of something large, a glassy chime. Volcano Lab: a low rumble, hiss of steam, small pops. It grows fuller as the child adds pieces, and each placed piece adds its own small voice. Made in the browser at first; recordings are asked of the owner.
- **Noise in the hall** (the dial in the Lab, the crowd on Opening Day): a wash of many murmuring voices without words, with a chair scrape and a laugh. It rises with the dial.

### Every sound

| Sound | When it plays | What it should sound like | Source |
|---|---|---|---|
| Press | Any button or plate | The kit's note | Kit: `note.mp3` |
| Good result | A check passes | The kit's ding | Kit: `ding.mp3` |
| End of a level | The level's last picture | The kit's short tune | Kit: `jingle.mp3` |
| Visor on | The digital layer appears | A soft rising whoosh into a held glass chord; the world's air fades in | New, made in the browser |
| Visor off | The digital layer goes | The chord falls and closes like a breath; only the hall is left | New, made in the browser |
| Materialise | A digital thing arrives | A run of small glass notes going up, one for each layer of blocks, ending in a soft bell | New, made in the browser |
| Dematerialise | A digital thing leaves | The same run going down | New, made in the browser |
| Path square | The pointer lights a floor square | A short marimba note; each square of one drag is a step higher, so a long path is a small tune | New, made in the browser |
| Path square off | A square is taken up | A soft wooden tap | New, made in the browser |
| Piece lifted | A world piece is picked up | A light upward hum that holds while it is carried | New, made in the browser |
| Piece dropped | A piece lands on a square | A soft thump and one note of the piece's own voice (a leaf rustle, a bone knock, a rock click) | New, made in the browser |
| Piece refused | A piece is let go where it cannot stand | A short low double tap, never a buzzer | New, made in the browser |
| Footsteps | A visitor walks | Soft steps on concrete at the visitor's own pace; wheels hum for Ottilie; a cane's light tap for Odile | New, made in the browser |
| Lost loop | A visitor comes to the same place twice | Two notes that turn back on themselves, and the steps slow | New, made in the browser |
| Stop used | A visitor uses an activity | The stop's own sound: the Macaw's squawk and babble, a flutter of wings, the lift's rising hum with a bell at the top | New; recordings would be better for the animals |
| Star stop reached | The chosen visitor uses the star stop | A bright rising three notes and the pennant's flap | New, made in the browser |
| Tack's sweep | Tack maps the room | A slow sonar-like sweep, with a tiny tick for every dot it leaves: a rush of ticks on the rug, almost none on the glass | New, made in the browser |
| Anchor set | A thing is pinned | A firm click and a short hum; the hum is steady on a strong surface and wavers on a weak one | New, made in the browser |
| Walk-round | The floor ring is dragged | A low smooth rolling that follows the speed of the turn, with a soft tick every 30 degrees | New, made in the browser |
| Slipping | A thing slides from its ghost | A thin string sound that rises in pitch as the thread stretches | New, made in the browser |
| Clip flare | A thing passes through a real thing | A short dry crackle | New, made in the browser |
| Blocked doorway | Tunde cannot get past | His step stops and a soft bump of two low notes | New, made in the browser |
| Pose snap | The figure's arm reaches a pose | A wooden click | New, made in the browser |
| A spoken phrase | A visitor says a word or sentence | Wordless sung syllables in the visitor's own voice, shaped like the written words, so that two words that look alike on the ribbon also sound alike | New, made in the browser |
| The noise dial | The dial turns | Heavy clicks as it turns, and the murmur of the hall rises and falls with it | New, made in the browser |
| Nod recognises | Nod is sure | Two round rising notes with its nod | New, made in the browser |
| Nod is not sure | Nod tilts | One note that bends down and up like a question | New, made in the browser |
| Nod's wrong action | The wrong scene action runs | The action's own sound, then Nod's question note again | New, made in the browser |
| The button post | A fallback button rises or is pressed | A soft pop as it rises; a full round thud when a visitor presses it | New, made in the browser |
| The scene actions | Rain, the call, the lift (and their equals in the other settings) | Rain: a hush that grows, with drips. The call: a rising flutter. The lift: a hum and a bell | New; recordings would be better |
| Barrier bar | The world stops working for a visitor | A low soft knock as the bar rises; the world's music thins to one instrument | New, made in the browser |
| Through a visitor's visor | The camera takes a visitor's view | For Hamza the world's sound is taken away to a low hum, and the ribbons show it; for the others a soft close-in hush | New, made in the browser |
| Tool carried | A tool is dragged from the trolley | A small rattle that swings with the cord | New, made in the browser |
| Tool fitted | A tool unfolds in place | Each its own: paper unrolling for captions, a dial's ratchet for the text, a horn opening for the speaker, a lever's clunk, a button's pop, a bench's creak and a run of small bells for the exit lights | New, made in the browser |
| Barrier gone | The bar sinks and the visitor goes on | The missing instruments come back and the visitor's own two happy notes | New, made in the browser |
| Replay handle | The handle is slid along the rail | A soft ratchet, and the crowd's steps run forwards or backwards with it | New, made in the browser |
| Waiting pool | A visitor stands waiting | A slow soft pulse that deepens the longer they wait | New, made in the browser |
| Note carried | A note is dragged over the Stage | Paper flutter; a clear chime when it is over its writer's ribbon | New, made in the browser |
| Note pinned | A note is dropped on its place | A pin's tap | New, made in the browser |
| A change made solid | A change is chosen | The materialise run, shorter | New, made in the browser |
| Glare patch | The sun reaches an anchored thing | A thin bright ringing that grows; Tack's hum wavers | New, made in the browser |
| The blind | The skylight blind is pulled | A cord's ratchet and canvas running | New, made in the browser |
| The doors open | The launch | Two heavy doors rolling on iron, then the street's voices coming in | New; a recording would be better |
| The bloom | The world opens | A long rising swell of glass notes from the gate outwards, ending as the crown breaks the roof line | New, made in the browser |
| A discovery | A discovery is made | Three rising glass notes with the shared module's ring | New, made in the browser |
| A toy | A thing that only plays is clicked | Its own small quiet sound, always quieter than a task sound | New, made in the browser |
| People | A person reacts | Two or three soft notes in each person's own voice; never words | New, made in the browser |

### Music through the hour

The built games reuse four pieces chosen for Eco Town. That is not the level asked for here. This game needs six pieces of its own, listed for the owner in `QUESTIONS-FOR-OWNER.md`. The music belongs to the digital layer: it is heard with the visor on and falls to a far, thin version with the visor off, which no built game does. Until the owner supplies or approves the pieces, the joined game uses the stand-ins named below and its notes say so.

| Part of the hour | Mood, pace and instruments | Where it changes | Stand-in until the owner chooses |
|---|---|---|---|
| Arrival: the title, the walk in, the opening | Curious and quiet. Slow. One soft piano and the room. At the first visor press a warm synthesiser pad and a glass bell join for the whale. | It ends when the studio map first shows. | Summer Sunday, quietly |
| Working: World Builder and Spatial Anchors | Light and busy, medium pace: marimba, plucked strings, a soft bass, hand claps. It gains one instrument each time the world gains a kind of piece, so the child hears the world filling. | It thins to the marimba alone during a walk-through or a walk-round, so that the test is heard, and returns after. | Flowerbed Fields |
| The Lab: Gesture and Voice Lab | Playful and a little electronic, medium pace: a soft drum machine, a rounded bass, short bright notes. It is turned down as the noise dial is turned up. | It stops for each test and returns after the result. | The eight-bit piece, quietly |
| People: Access for Every Explorer | Warm and close, slower: a nylon guitar, a clarinet, brushed drums. Each visitor adds a small phrase of their own instrument when they finish the route, and the four phrases fit together. | It thins to one instrument at each barrier and fills again when the barrier is gone. | Summer Park, quietly |
| Rising stakes: Beta Launch | The working piece's tune with a steady pulse under it and low strings, a little faster. | It runs backwards in pitch for a moment when the replay handle is pulled back. | Flowerbed Fields |
| The final challenge: Opening Day | The game's main tune at full size: drums, strings, brass, marimba and the glass bells, at the quickest pace of the hour, with the crowd's murmur under it. It holds back while the child works on a fault and comes forward when the fault is cleared. | Two seconds of silence before the doors open; then the celebration. | Summer Park at full loudness |
| The celebration: the bloom, the reveal | The main tune, broad and bright, with every visitor's phrase from the access level played together. | It settles into the quiet piece for the farewell. | The kit's tune, then Summer Sunday |
| Quiet creative play: My Immersive World | Open and calm, slow, no drums: long pads, a kalimba, far bells. The child's chosen sound theme changes its instruments. | None. It loops for as long as the child stays. | Summer Sunday |

Silence is used on purpose: the half second before the visor first goes on, the moment a visitor stops at a barrier, and the two seconds before the doors open.

## 11. Aliveness: everything responds

Everything a child sees answers the mouse with a small movement and a sound, even when it is not a button, and such things feel like toys and never look like buttons. `studio/alive.js` provides this once.

- **People** look at the pointer and, on a click, wave, pull the visor down and up, or do a small turn, with two soft notes.
- **Digital things** shimmer under the pointer and, on a click, play their own small trick: a butterfly loops, a fern unrolls, a fossil rattles, a vent puffs.
- **Real things** answer as real things: a cable swings, a tripod leg taps, a visor on the rack rocks, a skylight's beam flickers as a pigeon passes, the tram rail rings very softly.
- **Tack** turns its eye to the pointer and blinks its ring. **Nod** tilts and nods. **Biscuit** spins once and drives on through whatever digital thing is in front of it.
- **Labels, figures and Florence's portrait** give a very small nod and a soft tick and keep their plain flat look.

The limits: a toy never moves, hides or delays a target; nothing answers while the child is holding or dragging something; anything pressable wins over a toy at the same place; and the pointer becomes a hand only over yellow things.

## 12. Buttons and the furniture of the screen

Every level uses the level kit in `../level-kit/` without changing it. The rules for what can be pressed are the last section of `docs/redesign/CLICKABLE-AND-CLUTTER.md`, carried out with `../pressable/`. Instructions are built with `../instruct/`.

### The frame that every brief is designed in

Florence's paper band lies under the picture and is about 190 pixels high at both laptop sizes, so the picture above it is about 1280 by 530 at 1280 by 720 and 1366 by 578 at 1366 by 768. Every position in the briefs is given for a picture of 1280 by 524, measured from its top left corner, and is shared out over the true picture by `spot()` in `studio/layout.js` and checked at both sizes. The first builder measures the band on the built page and writes the true sizes in `studio/README.md`.

Four parts of the frame are kept for the same things in every level, so that nothing can cover anything:

- **The top left corner**, 100 by 100, belongs to the round map button.
- **The top strip**, from 100 to 540 across and down to 90, belongs to the discovery slip. Nothing pressable is placed there.
- **The evidence column**, the right-hand 300 pixels, is where strips, figures and a person's card stand. In this game it is narrow and mostly clear, because evidence is drawn in the world; a brief that puts pressable things there says exactly when.
- **The band** holds, from left to right: Florence's face with the discovery glass at her feet, the place for the speaker button, her sentence in up to three lines, and the tray of buttons. The yellow button that moves the story on is always the last thing at the right end.

### What can be pressed and what only tells

- Only the most likely next press has the turning outline. Every other pressable thing is yellow, raised and still. No level adds a glow, halo or sparkle to a button. The digital world glows, so no digital glow is ever yellow.
- **A real decision has no outline.** Where the child is choosing between answers that the evidence should decide, none has the turning outline, because the outline would be advice.
- Things in the picture that can be clicked or picked up stand on a yellow plate or carry a yellow ring at their foot, at least 56 pixels across. While the child holds a thing, the places it can go lift and their rings thicken.
- A thing that only tells has no pill, box, outline or shadow. Words on the picture are white with a thin dark edge. A button that cannot be used yet is not shown.
- There is no menu and no top bar. A notice never covers a pressable thing.

### Instructions, clear actions and recovery

- No sentence a child needs is replaced by a timer. A level's instructions are at most five pages in Florence's band, each one or two sentences about one thing, moved through with "Next" and "Back". Each mini-game has one page that asks the child to try its new action, with "Show me", which plays the action with a drawn pointer before the child is asked for it.
- Every drag also works as a click and then a click. The walk-round ring also has two round arrow buttons that turn the view by 30 degrees. Nothing must be held down, and nothing uses the wheel or the keyboard.
- Every action is answered within a fifth of a second. A click that misses gets a soft note and one plain sentence from Florence that says what to click.
- Nothing is final without the child saying so. Every level has its own button to try again, earlier tries stay on show, and the first result the child ever made stays pinned beside a later one. Repeats play at twice the speed.
- Every figure says what it counts and what it is out of.
- The camera never moves while the child holds or drags anything, except the walk-round ring. A held thing stays exactly under the pointer.
- Every page, held sentence and step can be opened alone with `?at=<name>`.

### Figures, clocks and "Pause"

The record follows Part 2, so figures are shown where they are evidence: centimetres of slip in Spatial Anchors, Nod's confidence as a percentage, visitors who used the star stop out of the group and seconds of waiting in Beta Launch, and the same on Opening Day beside a digital clock that runs from 10:00. Figures, gauges, Nod's confidence and "Pause" come from `../mars-chapter/shell/figures.js`. "Pause" stands at the left end of the tray whenever something moves by itself that the child must answer. There is no countdown, no money and no total score, because the record gives this game none. Discovery Points are never shown as a figure.

## 13. Every level, and why each differs

| Level | The place and who is beside the child | What the hand does | About |
|---|---|---|---|
| 0, the opening | The Lobby and the Stage, with Marisol and Tunde | Walks in, hears the briefing, puts the visor on and off, chooses a colour and an emblem for the Gate | 2 minutes of briefing with the walk in, then 2 minutes |
| 1, World Builder | The Stage at floor level, with Marisol, Tunde and one visitor at the Gate | Plants a seed, paints a path of light, drops pieces, then rides the walk-through at the visitor's shoulder | 8 minutes |
| 2, Spatial Anchors | The Sample Room, with Tunde and Tack | Pins digital things to real surfaces and turns the whole room with the floor ring | 8 minutes |
| 3, Gesture and Voice Lab | The Lab, with Nod, Marisol and a visitor on the mark | Poses a jointed figure, drops words into slots, turns the noise dial, sets a switch | 7 and a half minutes |
| 4, Access for Every Explorer | The Gate and the route, with four visitors | Walks each visitor through, sees the world as they find it, carries tools to where they stop | 7 and a half minutes |
| 5, Beta Launch | The Gallery above the Stage, with the Feedback Wall | Slides time along a rail, carries notes to places, makes one ghost change solid | 6 minutes |
| 6, Opening Day | The whole hall, live | Answers three things as they arise, makes and proves one improvement, opens the doors | 6 minutes |
| 7, My Immersive World | The Sandbox in the Loft | Builds freely and strolls inside it | about 9 minutes, free |
| 8, the closing | The Feedback Wall in the evening, everybody together | Reads the wall, answers the three prompts, receives the postcard and badge | 2 to 3 minutes |

**Inside this game** no two levels use the hand alike: painting and dropping; turning a room; posing and dialling; carrying a tool to a person; sliding time and matching notes; and all of them live.

**Against the built games.** The record names no built game that this one resembles, so the director compared it with the whole catalogue.

- World Builder places things on squares, as Community Planners and several creative plays do. It differs because what is laid is a route for one person's attention, and because the test is a walk through the child's own world at a visitor's shoulder, which no built game has.
- Spatial Anchors has no likeness in the catalogue: no built level lets the child turn the camera, and none has a thing that moves because of where it is seen from.
- Gesture and Voice Lab is near Mystery Sample of Space Station and the sensors of Mars Base in showing a machine's confidence. It differs because the child sets what the machine listens for, makes the conditions worse with a dial by hand, and decides what happens when the machine is not sure.
- Access for Every Explorer is near Resident Challenges of Community Planners in meeting people's needs. It differs because each person walks the child's own world, the child sees that world as the person finds it, and each fix is tested by the same person.
- Beta Launch is near Morning Rush of City Streets in watching a crowd, changing one thing and running again. It differs because the child's hand runs time forwards and backwards and matches each person's note to a place on their trail.
- Opening Day is near Station Expansion Day and Crisis Command in being live. It differs because nothing new is taught in it: every tool is one the child already has, in a hall that is no longer the quiet place where the tests were made.

**The time plan is the record's:** 2 minutes of briefing, 45 minutes of core, 9 minutes of creative exploration, 2 minutes of debrief, recap and reveal, and 2 minutes of the teacher's discussion. The core is the opening's tries (2 minutes), the five mini-games (8, 8, 7 and a half, 7 and a half, and 6 minutes) and the final challenge (6 minutes), which is 45 minutes. These are design targets and nothing enforces them.

## 14. The technical frame

- Everything is under `docs/redesign/concepts/immersive-worlds-studio/`. The shared place is in `studio/`, each level is built in the folder that holds its brief, and the joined game is in `game/`.
- **Shared modules are used and never changed:** `../level-kit/`, `../pressable/`, `../instruct/`, `../discovery/`, `../debrief/`, `../explorer/` and `../mars-chapter/shell/figures.js`.
- `studio/` gives: `layout.js` (the building and the Stage's squares as plain data), `studio.js` (the building outside and each place inside, with the light for a time of day), `layers.js` (the real and digital layers, the visor wipe and the reflections), `kit-rainforest.js`, `kit-museum.js` and `kit-volcano.js` (the three settings' pieces to one shape), `folk.js` (Marisol, Tunde and the six visitors, with visors), `machines.js` (Tack, Nod, Biscuit, the barrier bar, the button post and the access tools), `fx.js` (every effect of section 5.3), the six model files and `model-check.mjs`, `world.js` (builds the child's world on the Stage from the record, for every level and the map), `wall.js`, `discoveries.js` and `discoveries-check.mjs`, `click.js`, `alive.js`, `studio-sound.js`, `music.js` and `record.js`. It makes no camera, no activity and no interface.
- A level has `index.html`, its scripts, `play.mjs`, `mouse.mjs`, `pictures/` and `NOTES.md`. It puts `window.studio` on its page with `step`, `record()`, `counts` and what its brief lists. It honours `?speed=N`, `?at=<name>` and `?next=<words>`, and sends `{ immersive: 'end', part }` and `{ immersive: 'next', part }` to the page that holds it.
- The counts on `window.studio.counts`: `moveOn` at most 6, `decisions` at least 5 (the opening, the creative play and the closing say their own), `longestWait` at most 12 seconds, `firstAction` within 30 seconds of the level's own scene starting, and `nexts`, which each brief gives.
- **The models run on their own clocks**, never on the pictures drawn, because the cloud machine draws one or two pictures a second.
- The ports proposed are 9620 for the studio, 9621 to 9629 for levels 0 to 8 and 9630 for the joined game, inside a block of 9620 to 9639. The agent who settles the six games confirms the block.
- The order of work is in `BUILDER-RULES.md`: one sample scene at the full new level and the signature interaction with its effects, both judged against the Mars games, before anything else.

**The signature interaction** that section 4 of the record asks to be prototyped first is **the walk-round in Spatial Anchors**: the child drags the floor ring, the whole Sample Room turns with the hand, and a digital sign that Tack is holding on a blank wall slides away from its ghost on a stretching thread, while a thing on the patterned rug stays as if nailed down. It is the one thing in the game that only this job has, and nothing in the catalogue is like it.

## 15. For agreement with the other five careers games

- **People.** Marisol, lead designer. Tunde, developer. The visitors Lena, Grandpa Emrys, Jun, Hamza, Ottilie and Odile. None appears in a built game under these names as far as the director could find. The child is never seen and never named.
- **Machines.** Tack, the room mapper, and Nod, the recogniser, are this game's mistaken machines. Biscuit is the floor cleaner and a toy.
- **The place.** A brick tram shed in a town, with a saw-tooth roof and tram rails running in. From outside it is the picture of section 4. It needs nothing from another game and gives nothing to one.
- **Arriving and leaving.** The game opens on its own cover picture and "Start". "Finish" at the end of the closing, and the round button at the top left of the studio map, go wherever the six games' shared map turns out to be; until it exists they go to the title.
- **Shared parts wanted.** An entry in `../explorer/catalogue.js` (proposed id `worlds`, prefix `immersive`), the Passport's seventh page of entries, and a block of ports.
