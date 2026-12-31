# Ocean Robotics Lab: the direction

Ocean Robotics Lab is game 19 of the AI Lab for children aged 8 to 12, designed mainly for children of 10 and 11. It is the first of the six Future Careers Missions that the owner supplied on 31 December 2026 (`docs/briefs/part-3-future-careers-games-19-24.txt`, from the line "Game 19. Ocean Robotics Lab"). This file is the plan of one director. It is a plan on paper: no picture has been rendered. Two small model scripts were run with plain Node and are kept in `model-drafts/`; every other number is untested and is marked so where it matters.

The game follows its record as written, with its figures, its dives that can go badly and its Discovery Points ledger. Two rules are kept against the record: Florence is never wrong, never incomplete and never unsure, and the game is played with the mouse only on laptop screens of 1280 by 720 and 1366 by 768.

## 1. The idea of the hour

A robot under the sea is the pilot's eyes, ears and hands in a place where nobody can go. It sees only as far as its lamps reach, it hears more than it can name, and its sonar draws shapes that can hide things behind them. The child learns to fly it, to put its different senses together, and to say honestly which parts of the picture were measured and which are still not known.

The one sentence a child should be able to say afterwards is: "I flew the robot, I put the camera, the sonar and the sounds together, and I left the parts I could not check marked as unknown."

## 2. The child's fantasy and the story

The child is the new pilot on the research ship Tern, on a two-day expedition to Saddle Rise, a hill under the sea whose far side nobody has ever seen. The ship's robot is called Puffin. The story runs through one day, one night and the next dawn, and the clocks in the control room show it in figures.

1. **06:10, The Launch (the opening).** Dawn on the wet back deck. The crew lower Puffin over the side and the child rides down the tether beside it, from sunlight into deep blue, until Puffin's lamps click on.
2. **08:30, ROV Pilot School.** The child takes the pilot's seat beside Mele and flies Puffin round the practice course by its own camera, and brings back a sample.
3. **11:00, Seafloor Mapper.** In the dry lab with Callum, the child slides Puffin round the unknown North Slope and its sonar paints a model of the seabed, with holes where the sound could not reach.
4. **14:30, Reef Repair Crew.** With Ama, the child works Puffin's claw at the Broken Garden, frees a lost net and sets down new homes for the reef.
5. **21:00, Ocean Sound Lab.** At night, with Callum, the child listens to what the underwater microphone has caught, and decides what each sound is, or that nobody can yet say.
6. **22:30, Expedition Command.** Round the chart table with everybody, the child plans tomorrow's dive to the Far Side with a string, pins and a battery that will not stretch.
7. **05:40, The Deep Dive (the final challenge).** The real dive. The child flies, maps, takes one sample, repairs one thing, meets a surprise and brings Puffin home.
8. **My Underwater Research Station (creative exploration)** and **08:00, the closing** on the sunny deck.

The stakes rise from "can I steer it" to "can I bring it home with what we came for, and tell the truth about what we found".

## 3. Who can be mistaken, and what Florence does

Florence is in her band under the picture in every level. She measures and reports exactly: how clear the camera is, how much battery is left, how much tether is out, which squares of the map were measured, how long a sound lasts. She never advises, never guesses and never says how sure she is. The one thing she cannot do is use hands.

### The machines, by name

| Machine | What it is | How it can be mistaken or limited |
|---|---|---|
| **Puffin** | The ship's remotely operated robot. A coral-red frame, a white float pack with a stripe in the child's colour, two round lamps like eyes with a glass camera dome between them, four black thruster pods, a folding arm with a two-fingered claw, and an orange tether from its back. | Puffin is never wrong. It does exactly what the pilot's hands tell it. Its camera clouds in silt, its lamps reach only a few metres, and its tether can catch. |
| **Plotter** | The map-drawing computer of the dry lab: a grey box with a pen arm, beside the sonar table. | Plotter fills each place the sonar could not reach with a guess copied from the nearest measured square, and draws it in dashed lines. Its guesses are sometimes wrong. In Expedition Command it also draws the shortest route, which treats unmeasured water as empty. |
| **Conch** | The sound sorter of the lab: a small cream box with a horn like a shell and a paper slot. | Conch gives every clip exactly one label and a confidence figure, however short or mixed the clip is. It is confident and wrong about three clips. |

Where the record says "Ask Florence to group them" and "Florence can offer a confident but incomplete guess" (Ocean Sound Lab), the child asks Florence to run Conch, and Florence reads out Conch's labels as Conch's. Where the record speaks of "a map feature that was based on incomplete coverage" (Seafloor Mapper), the feature is Plotter's dashed guess, and Florence says which squares were measured and which were not.

### What can never happen

Nobody goes into the water. No animal is touched, chased or hurt; an animal that Puffin comes near moves calmly away, and Puffin holds still for a large one. Nothing breaks for good. A dive that goes badly ends with the winch pulling Puffin home on its tether, calmly.

## 4. The place: one sea, built once

Everything is one place, built once in the folder `reef/` and used by every level.

- **The Tern** is a white research ship with a teal band, a stepped bridge, an A-frame crane at the stern and a teal container on the back deck, which is the control room. A second door leads to the dry lab and the chart room. From outside, for a cover picture and a map sign, the game is the Tern on a bright morning sea, cut away below the waterline to show the orange tether running down through blue water to red Puffin with its lamps on over a coloured reef. The map sign is the small ship, the line and the red robot.
- **Saddle Rise** is a stepped hill under the sea, built from broad terraces like the stepped roofs of the island. Its top is 60 metres down and its foot 140 metres down. On it are five places: the **Practice Course** of white pipe hoops at the top; the **North Slope**, which is the unknown ground of Seafloor Mapper, with the **Gateposts** (two tall rocks with a channel between), the **Blue Well** (a hole) and the **Hidden Ledge** (a shelf of living reef walled in on three sides); the **Broken Garden**, a damaged patch of reef with a lost net; the **Listening Post**, an underwater microphone on a tripod; and, across a low saddle to the west, the **Far Side**, which stays blank until the final dive.
- **The cage** hangs 50 metres under the ship. Puffin's tether runs from it. Every dive starts and ends there.
- **The chart table** in the chart room is a model of Saddle Rise that starts as blank grey paper blocks and fills in as the child works. It is the game's own map, opened by the round map button, and it shows the child's marks: the hoops flown, the squares measured in colour, Plotter's dashed guesses, the squares still blank, the reef homes in the child's colour, the pins of the sounds, and the string of the plan.

### The people

| Person | Role | Look |
|---|---|---|
| **Mele** | Robot engineer and pilot. She built Puffin and teaches the child to fly it. | About 30, brown skin, black hair in a bun, a red headset, a navy jumper with rolled sleeves. Quick smile, calm hands. |
| **Callum** | Ocean data scientist. He runs the sonar table and the listening desk. | About 40, pale freckled skin, ginger beard, round glasses, a green cardigan, a mug that is always nearly full. |
| **Ama** | Marine conservation technologist. She designs the reef homes and decides what may be touched. | About 50, dark brown skin, short grey curls, an orange waterproof jacket, a clipboard with a pencil on a string. |

Each is readable at 150 pixels and at 48 pixels. In every under-water level the person whose job it is appears in a round window at the picture's edge, at least 150 pixels across, lit by their screen, and reacts to what happens. The names are the director's and are kept in one file, `reef/names.js`.

### The look

The block style of the built games: big plain blocks, few colours, hard-edged forms, stepped shapes. The sea is never black. It is a deep teal blue that is lighter above and darker below, and far things fade into it.

- **Under water** the only general light is blue, so everything outside Puffin's lamps is blue, grey and dim, exactly as in the real sea. Inside the lamp cones the true colours appear: coral pink, orange, magenta, lilac, cream and sea green. This is the game's signature look and its first lesson: where the sensor points decides what can be seen. It is built with a blue ambient light and warm white spot lamps on ordinary materials, so it costs nothing extra.
- **Corals** are stepped domes, flat tables on stems, flat lattice fans and tube clusters. **Fish** are small wedge blocks in schools. Dead reef is pale grey rubble. Debris is drab olive and brown and is never pretty.
- **On the ship** the deck is wet and reflects the sky; the control room is dark with screens that light the faces; the dry lab has daylight through round windows; the chart room has one warm lamp.
- **Nothing in the place is the yellow of a button.** Real robots of this kind are often yellow; Puffin is coral red and its tether orange for this reason.

## 5. Raising the level

The owner asked that these six games go beyond the Mars games in visual, interactive, special effects and experiential design, and in sound and music. The Mars games' own proud plans show where they stopped: several levels ended as a still scene with cards laid over it, helmets and faces were small, far ground ended in a flat band, and the main action of several mini-games was choosing a card. This game goes beyond them as follows, and every level brief has a section "Raising the level here" that carries it through.

### 5.1 Visual

- **The water is a thing, not a backdrop.** Every under-water picture has six layers that move before the child does anything: shafts of light from the surface that sway; a rippling net of light on the top terraces; drifting specks ("sea snow") at three depths that slide past at different speeds; haze that thickens with distance; the lamp cones drawn as visible beams with specks shining inside them; and the bright round window of the surface seen from below.
- **Light does work.** Colour exists only inside the lamps, so every lamp move repaints the picture. Soft shadows from the lamps swing as Puffin turns.
- **Depth in every picture.** A near thing (a fan, the tether, a shoulder), the subject, and far terraces fading into blue. No picture ends in a flat band.
- **Richer materials.** Wet deck with reflections, glass with highlights, brushed metal on the console, paper with grain on the chart, glowing screens that light faces, and soft glow round lamps and screens.
- **The camera's own picture looks like a camera's.** Puffin's feed has rounded corners, a slight bulge, a soft dark edge, water specks that streak past, and it clouds brown-white with silt.
- **People are close.** In every ship scene a face is at least 220 pixels high, lit by what it is looking at.

### 5.2 Interactive

In every mini-game the child acts on the thing itself, and the thing answers continuously while the mouse moves.

| Level | What the hand holds | What it feels like |
|---|---|---|
| ROV Pilot School | The pilot's stick on the console | Puffin leans into turns, drifts on after the stick is let go, and is tugged by its tether |
| Seafloor Mapper | Puffin itself, slid along a rail | The sonar fan follows the hand and paints as it goes; too fast and the echoes come thin |
| Reef Repair Crew | The claw and its lift lever | The load swings more the faster the hand moves, and settles when the hand is still |
| Ocean Sound Lab | The playing head, a looking glass and sheets of tracing film | Sound plays under the hand at the hand's speed; a matching film clicks into place |
| Expedition Command | A string and pins | The string stretches like elastic and the battery bar shrinks as it stretches |
| The Deep Dive | All of them, one after another | The same hands, now with the battery running |

Choosing from cards is never the main action of a mini-game. Every drag also works as a click to pick up and a click to put down, so nothing must be held.

### 5.3 Special effects

Every effect shows a cause or a piece of evidence. One builder makes them once, in `reef/fx.js`, for the whole game.

| Effect | Shows | Used in |
|---|---|---|
| **Silt cloud**: brown-grey puffs that roll out from a thruster or a touch-down, hang, and thin over 20 seconds; on the camera feed, a brown-white veil whose thickness is the clarity figure | That speed and height stir the bed and blind the camera | 1, 3, 6, 7 |
| **Lamp reveal**: colour blooming outward from the lamp cone, with specks shining in the beam; glare when the lamps are on full in silt | What light can and cannot show | 0, 1, 3, 6 |
| **Sonar sweep**: a teal fan of sound from Puffin; rings that travel out, strike, and come back as bright dots that stack into columns layer by layer; a dark wedge behind each tall thing where no dot arrives | What was measured and where the sound could not go | 2, 5, 6 |
| **Guess and truth**: Plotter's dashed block shaking, breaking into dashes and falling away as the measured shape rises in its place | A guess being replaced by a measurement | 2, 6 |
| **Tether**: an orange line that sags, tightens, hums when taut and flashes white stripes where it rubs | How far the robot can go and why it stops | 0, 1, 6 |
| **Sway bubble**: a level bubble in the claw's wrist that slides with the swing and centres when steady | Whether it is safe to let go | 3, 6 |
| **Life arriving**: small fish in ones and twos swimming into a well-placed reef home; a fan opening | That careful work is good for the reef | 3, 6, 7 |
| **Sound ribbon**: a strip of sound drawn as rising and falling shapes, with a bright head that moves as it plays | What a sound is made of, with the sound off | 4, 6 |
| **Battery bar**: a row of cells that drain, with the reserve drawn as a hatched part that turns red-orange when entered | The cost of every choice | 1, 5, 6 |
| **Discovery**: the shared teal ring and flying dot, joined here by a ring of bubbles that rises from the thing and a three-note chime | That the child found something out | 1 to 5 |
| **Winch home**: the tether tightening, Puffin folding its arm and being drawn slowly up and away | A dive that ran out of battery, calmly | 5, 6 |

### 5.4 Experience

- **An arrival that makes the child want the job.** The opening is a ride down the tether: the hull overhead, the light failing, the blue closing in, and then Puffin's lamps clicking on and colour appearing.
- **A camera that moves with purpose.** Each level opens with one slow move of two to three seconds from the person to the work (from Mele's face to the screen, from Callum's hands to the table) and never moves while the child holds anything.
- **One moment in each mini-game to tell a friend about.** Pilot School: flying blind in your own silt cloud. Seafloor Mapper: the "ridge" falling apart into two rocks with a way through, and the hole that no side sweep can see into. Reef Repair Crew: fish moving into the home you set down. Ocean Sound Lab: the "whale" that was the ship's own anchor chain. Expedition Command: the string that will not reach. The Deep Dive: something very large passing overhead.
- **A final challenge that is the high point.** The Deep Dive is the darkest, deepest and most coloured scene, has its own music, and holds the game's largest effect: the child turns the lamps to full on the Far Side and a whole living reef that nobody has seen comes up in colour.
- **The hour ends in sunlight**, with Puffin back on deck dripping and the sample jar in the child's colour on the table.

### 5.5 Sound effects and music

Sound is planned as carefully as the pictures. The table of every sound is section 10. The principles are these.

- **Going under water changes everything that is heard.** As the camera passes the surface, the music and the deck sounds are muffled (high notes removed) and a slow deep hum of the sea comes in. In the control room the sea is heard only through Puffin's microphone, as a small speaker sound. This is done in the browser with a filter and needs no recording.
- **Every main action sounds while it happens**: thrusters whose pitch follows the stick, a sonar ping whose echo is bright and short from rock, soft and late from mud and missing from a shadow, a claw motor that follows the lift lever, sound clips that play under the playing head at the hand's speed, a string that creaks as it stretches.
- **Music changes through the hour** in six moods, listed in section 10, and new music is asked of the owner in `QUESTIONS-FOR-OWNER.md`.
- **Nothing depends on hearing.** Every sound that carries meaning also has a picture: the clarity veil, the dots of an echo, the sway bubble, the sound ribbon. Ocean Sound Lab can be played with the sound off.

## 6. How the game begins and the chart as home

The joined game opens with the shared offer of Game 0 (`offerStartHere()`), then the title beat of the world module with the cover picture and one "Start" button, then the opening level. The game is standalone, so there is no journey from another game. Where the six new games stand on the world map, what their chapter is called and how the Passport grows are not decided here; the round world button on the chart and "Finish" at the end go to the world map by whatever address the agreement of the six games gives.

The chart table is the game's map. It is made from the record every time it is shown. It has nine plates (the opening, the five mini-games, the final challenge, the research station and the closing), each at its own place on the model and at least 110 pixels from every other plate and from the corner. A plate that is not open yet answers a click with its full sentence. Names on the chart are always shown. Florence's band is never empty on it. When the mission is complete the three shared choices stand over it ("Continue Creating", "Replay Mission", "My Discoveries").

## 7. The record

Levels read and write one record on the device, `oceanlab.v1`, through `reef/record.js`, inside small try blocks. A level writes only its own field. If a field is missing or broken, the level uses the ready-made value in its brief and still plays by itself. The fields are `mark`, `pilot`, `map`, `repair`, `sound`, `plan`, `dive` and `debrief`. Each holds what the child chose, the result of the first try the child ever made (written once), and the result on show when the child went on. The list of finished levels is `oceanlab.game.v1`, the discoveries are `oceanlab.discovery.v1`, the questions are `oceanlab.quiz.v1`, and the research station is `oceanlab.creative.v1`.

The mission's id for the shared Explorer code is `ocean` and its prefix is `oceanlab`. **The shared catalogue (`../explorer/catalogue.js`) has no row for this game yet**, and `mission('ocean')` stops with an error until it has. Adding the six new rows is the work of whoever extends the shared parts for games 19 to 24, not of this game's builders. The Future Earth Explorer badge must go on counting the original eighteen only, as the record asks.

The core result is recorded at the end of The Deep Dive with `mission('ocean').complete(D)`, before the research station.

## 8. Discoveries, the reveal, the Mission Debrief and the questions

All of this is built with the shared parts and none of it is rebuilt: `../discovery/` for the discoveries, `../debrief/` for the Mission Debrief and the questions, and `../explorer/` for the briefing card, the order of the ending, the postcard reveal, the three choices, the creative frame and read-aloud. Clocks, gauges, confidence figures, "Pause" and the mark of a failed try come from `../mars-chapter/shell/figures.js`.

The child sees discoveries in Florence's discovery glass and never a figure of points. Every level uses `slip: 'top'` and keeps the top strip of its picture, from 100 to 540 pixels across and down to 90 pixels, clear of pressable things.

### The ledger: `reef/discoveries.js`

Fifteen events, three for each mini-game, with the record's own values of 5, 5 and 10. The opening, the final challenge, the research station and the closing have none. Each brief gives the exact action.

| Id | The record's event | Made when |
|---|---|---|
| `pilot.checks` | Inspect the camera, battery and tether indicators before the dive | Before the first leg starts, the child has clicked all three indicators; made when the third card opens. |
| `pilot.routes` | Test a slower or higher route against a faster route | Leg 1 has been flown twice, once by the gully and once over the ridge, and the two leg strips stand side by side. |
| `pilot.revise` | Revise the route or control setting after a visibility, tether or collision consequence | A leg that had a silt-out, a snag or a bump has been flown again with a different route or setting, and ends without that consequence. |
| `map.legend` | Inspect the legend and identify what a sonar return represents | The legend is open and the child has clicked a column of the map, at the moment its ping has travelled out and back on the screen. |
| `map.angles` | Compare two scan angles or overlapping passes | Sweeps from two different sides exist and the view that tints each sweep is on the screen. |
| `map.confirm` | Add a confirming scan and correct a map feature based on incomplete coverage | A scan chosen by the child measures a square that Plotter had guessed wrongly by two levels or more, at the moment the dashed block falls away. |
| `repair.markers` | Inspect habitat and no-disturbance markers before moving an object | Before the first piece is lifted, the child has clicked one living-reef marker and one striped keep-clear stake; made when the second card opens. |
| `repair.ways` | Test two placement approaches or tool settings | Two set-downs made with different approaches (from above, from the side) each have a result on the placement strip. |
| `repair.again` | Reposition or revise after observing disturbance or instability | A piece that rocked in the current test, or whose set-down raised silt or touched a marker, has been lifted and set down again, and passes the current test with no new disturbance. |
| `sound.look` | Inspect the waveform and listen to more than one segment | On one clip the child has moved the playing head through two different thirds of the ribbon and opened the looking glass once. |
| `sound.compare` | Compare two possible categories or replay at a different scale | Two different reference films have each been laid over the same clip, or one clip has been played at both scales; made when the second is on the screen. |
| `sound.unknown` | Revise or leave a classification uncertain when the evidence is not enough | The short clip or the strange clip is in the "Not known yet" tray when the child presses the button that finishes the sorting, or a clip that the child first put under Conch's wrong label has been moved to a different tray. |
| `plan.inspect` | Inspect the route, power reserve and habitat constraints | The child has clicked the string's cost tag, the reserve part of the battery bar and one keep-clear ring on the chart; made when the third opens. |
| `plan.order` | Test a different survey order or reserve level | Two rehearsals that differ in order or in reserve have been run and their strips stand side by side. |
| `plan.revise` | Revise the expedition so it completes a useful task and returns safely without unnecessary disturbance | After the current has appeared in a rehearsal, the child has changed the plan, and a rehearsal ends with the conservation task and at least one research stop done, the return at or above the reserve line, and no keep-clear ring crossed. |

No discovery is made by speed, by a question, by repeating an action or by clicking round the picture. Each can be made on a later play of its level from the chart. `reef/discoveries-check.mjs` plays the shortest path to each and confirms that `found()` gives true once and false ever after.

### The rewards

- **The briefing** is the record's, word for word, on the shared briefing card after the ride down: "Welcome to the Ocean Robotics Lab! Your underwater robot can see, hear and measure things people cannot easily reach. Can you use its sensors to explore a hidden reef and help protect it?"
- **The badge** is "Ocean Robotics Engineer". Its drawing is a round window holding Puffin's face (two lamps and the camera dome) over three sonar rings. Its notched edge is deep teal, `#0f6e78`.
- **The career sentence**, word for word: "Marine robotics engineers design and operate underwater robots that help scientists explore places that are difficult for people to reach."
- **The postcard**, "Robots in the Deep Sea": red Puffin with its lamps on and its arm out over a coloured reef, the orange tether leading up to the Tern's hull against the bright surface. It is a still picture from the game's own scene, with the stripe in the child's colour.
- **The stamp's fact** is the record's draft, kept for the writer's proofreading and the owner's source check, with a small picture of the ship, the cable and the robot.
- **The Passport's label** is the record's concept, "Ocean robotics and sensor fusion", unless the writer gives a plainer one.

### The Mission Debrief and the questions

The debrief is the shared `board()` laid on the chart table, which is never dimmed, with "What happened", "The important trade-off" and "What you did". The three prompts are the record's and are asked in its words: "What can an underwater robot do that is difficult for people to do directly?", "Why might a camera and sonar show different things?" and "When should you leave a result marked as unknown?" Each stands beside a piece of the child's own evidence and never blocks the way. The closing's brief gives the cards, the evidence and what each answer must say.

### Read-aloud

The shared speaker (`../explorer/speak.js`) stands in Florence's band beside her sentence, on the briefing card, on every card of the game's own that carries a sentence the child needs, and beside the fact.

## 9. Buttons and the furniture of the screen

Every level uses the level kit without changing it, and the rules of the last section of `docs/redesign/CLICKABLE-AND-CLUTTER.md`.

**The frame.** Florence's band lies under the picture and is about 190 pixels high, so the picture is about 1280 by 530 and 1366 by 578. Every position in the briefs is given for a picture of 1280 by 530 from its top left corner and is shared out over the larger size by `spot()` in `reef/layout.js`. The first builder measures the band and writes the true sizes in `reef/README.md`.

Four parts of the frame keep the same use in every level:

- The top left corner, 100 by 100 pixels, belongs to the round map button.
- The top strip, from 100 to 540 across and down to 90, belongs to the discovery slip. Nothing pressable is ever there.
- The evidence column is the right-hand 330 pixels. Gauges, strips and close looks stand there.
- The band holds Florence's face with the discovery glass, the speaker, her sentence in up to three lines, and the tray, with the yellow story button last at the right.

**What can be pressed.** Yellow fill is only for things that can be pressed: the stick's knob, lever handles, Puffin on its rail, the claw's ring, the playing head, the pins. Only the most likely next press has the turning outline, and a real decision has none. Things that only tell have no pill, box, outline or shadow, and words on the picture are white with a thin dark edge. A control that is not yet in use lies under a closed grey cover and cannot be pressed.

**Holding things.** A press picks a thing up and it follows the pointer; a second press puts it down. A press, drag and release does the same. The camera never moves while a thing is held.

**Instructions** are pages in Florence's band with "Next" and "Back", at most five to a level, each about one thing, with one "Show me" page for the level's new action (`../instruct/`). While pages show, nothing in the picture can be pressed but the map button. No tool can be used before its instructions have ended.

**Figures.** The record measures the child's work, and the figures are shown with their words: clarity of the camera in parts of 100, battery in parts of 100, tether in metres, bumps and snags as counts, squares measured out of 100, reef disturbed as a count, Conch's confidence in parts of 100. A stopwatch counts up in Pilot School and is shown, but no result line, sentence or mark rewards a shorter time, because the record says the judgement is not on speed. "Pause" stands at the left of the tray whenever something moves by itself that the child must answer.

**After every test** three things stand side by side before any tick, dash or cross: what the child set, what Puffin or the machine did, and what happened to the sea.

## 10. Sound and music

Sounds are made in the browser in `reef/reef-sound.js` unless the table says a recording is wanted. The kit's three recordings (`note`, `ding`, `jingle`) keep their uses. "New recording wanted" means the made sound will serve, and a recording would be better; these are listed for the owner.

| Sound | When it plays | What it sounds like | Source |
|---|---|---|---|
| Deck air | The opening and the closing | Slow wash of small waves on a hull, a flag flapping, one far gull | New recording wanted; made from filtered noise until then |
| Crane and winch | Puffin lowered or drawn home | A low electric whine that rises and falls, with a ratchet tick | Made |
| Splash and going under | The camera passes the surface | One soft splash, then every sound loses its high notes over one second | Made (filter) |
| The sea's hum | Every under-water view | A very low steady tone with slow swells, and faint far crackle | New recording wanted; made until then |
| Speaker sea | The control room | The sea's hum, thin and small, as from a little speaker | Made (filter) |
| Lamps on | Lamps click on or change | A relay click and a soft rising hum of half a second | Made |
| Thrusters | While the stick is off centre | A soft electric whirr whose pitch and loudness follow the stick; a rougher note at full | Made |
| Bump | Puffin touches a frame or rock | A dull knock and a short scrape, never a crash | Made |
| Silt | A silt cloud forms | A soft hush, like sand poured on paper | Made |
| Tether taut | The tether reaches its length or rubs | A low rising hum like a plucked rope; a dry rasp when it rubs | Made |
| Camera tilt, levers | Any lever moves a notch | A firm click, a different pitch for each lever | Made |
| Claw | The lift lever or wrist moves; the claw closes | A small motor that follows the lever's speed; two soft clacks | Made |
| Sonar ping | Each row of a sweep | A clear "ping"; its echo is short and bright from rock, soft and late from mud, and missing from a shadow | Made |
| Echo dots | Dots stack on the table | Quick soft ticks, higher for higher ground | Made |
| Guess falls | Plotter's dashed block falls away | A paper flutter and a soft thud | Made |
| Plotter's pen | Plotter draws a guess or a route | A scratchy pen with a small motor | Made |
| Touch-down | A reef home lands | Gentle: one soft tap. Hard: a thump with the silt hush | Made |
| Fish arrive | Life moves in | Three tiny rising notes, like drops | Made |
| Net comes free | A snag point is unhooked | A soft twang; the whole net, a long loose slither | Made |
| The seven clips | Ocean Sound Lab | Invented sounds: a long sliding call, an engine's steady drone, even sharp ticks, a drone with quick clicks over it, half a second of a low moan, a rising "whoop" that repeats, a crackle like frying | Made; no real recording of any animal or ship is used |
| Scrub | The playing head is dragged | The clip itself at the hand's speed and direction | Made |
| Film snaps | A reference film matches | A crisp paper click | Made |
| Conch | Conch labels a clip | A short hollow toot and a paper tick | Made |
| String | The route string stretches or snaps to a pin | A creak that rises with the stretch; a pluck on a pin | Made |
| Battery | A cell empties; the reserve is entered | A soft falling tick; two low notes for the reserve | Made |
| Current | A current begins | A slow rush, with the sea's hum bending lower | Made |
| The large animal | The Deep Dive | A very low, long call, first small through the speaker and then full | Made |
| Press, good result, end of level | As in every game | The kit's `note`, `ding` and `jingle` | Recordings exist |
| Discovery | A discovery is made | Three rising notes with a bubble sound under them | Made |
| A try that failed | The winch home, a lost piece | The shell's two falling notes | Shell |

**Music through the hour.** Six moods are wanted, and none of the four pieces chosen for Eco Town is right for the deep sea. Until the owner supplies or approves new music, the joined game reuses those four as section "Music" of the questions says, and its notes must say so.

| Mood | Where | Mood, pace and instruments | Changes to the next |
|---|---|---|---|
| **Arrival** | The title, the opening on deck, the closing | Bright and open, a walking pace; guitar or ukulele, light hand drum, a whistle or flute | Is muffled and fades under the sea's hum as the camera goes under |
| **Working** | Pilot School, Reef Repair Crew, the chart | Calm and curious, slow; marimba or soft keys, a plucked bass, small bells | Drops to bass and bells alone while a result is read |
| **Thinking** | Seafloor Mapper, Ocean Sound Lab | Sparse and quiet, very slow; long soft notes with room between them, so that pings and clips can be heard. Ocean Sound Lab has no music at all while a clip plays | Returns after the level's result |
| **Rising stakes** | Expedition Command | The working tune with a steady pulse added, a little faster; low strings | Stops for the rehearsal's last leg home, where only the battery ticks |
| **The dive** | The Deep Dive | Wide and deep, slow but strong; low strings, a deep drum far apart, a high clear voice or glass sound for the reveal. Silence for two seconds before the lamps go to full and as the large animal passes | Opens into the arrival tune when Puffin breaks the surface |
| **Making** | My Underwater Research Station | Gentle and playful, unhurried; soft keys, brushed rhythm, bubbles in time | Fades when the child leaves |

## 11. Aliveness: everything responds

Everything a child sees answers the mouse with a small movement and a sound and never looks like a button. This is made once, in `reef/alive.js`. A school of fish parts round the pointer and closes again. An anemone folds and opens. A crab runs sideways. A fan sways. Puffin blinks its lamps and nods its camera. A bubble pops. On the ship, a mug steams, Mele's headset lamp winks, Callum pushes up his glasses, Ama taps her pencil, a pin on the chart wobbles, and Plotter's pen twitches. Toys never move, hide or delay a target, never answer while something is held, are quieter than task sounds, and never have a yellow fill.

## 12. Every level, and why it differs from the others and from the built games

| Level | The place and the person | What the hand does | Time |
|---|---|---|---|
| 0, The Launch | The back deck at dawn, the whole crew | Chooses the colour, works the crane, rides down | 2 minutes |
| 1, ROV Pilot School | The pilot's seat beside Mele | Flies by stick and levers through Puffin's own camera | 8 minutes |
| 2, Seafloor Mapper | The sonar table beside Callum | Slides Puffin round the table and paints the seabed with sound | 8 minutes |
| 3, Reef Repair Crew | At the claw in the Broken Garden, with Ama in her window | Carries, turns, steadies and sets down | 8 minutes |
| 4, Ocean Sound Lab | The listening desk at night beside Callum | Scrubs, magnifies, overlays, and files | 7 minutes |
| 5, Expedition Command | The chart table with everybody | Threads a string through pins and runs the rehearsal | 6 minutes |
| 6, The Deep Dive | The pilot's seat, then the Far Side | All of the above, live, with the battery running | 7 minutes |
| 7, My Underwater Research Station | The child's own base on the seabed | Builds, furnishes and sends Puffin on loops | about 9 minutes, free |
| 8, the closing | The sunny deck | Reads the debrief, answers, receives the postcard | 2 to 3 minutes |

With half a minute of returns to the chart, the core is 45 minutes, as the record's time plan asks.

**How it differs from the built games.** The record names Wildlife Detective. That game is about telling which animal a camera has seen and whether a tracker's guess still holds. This game names no kind of animal anywhere: its sounds are sorted only into "animal", "ship", "equipment" and "not known yet", and its subject is working a robot and its sensors. The other near neighbours are these.

- **Sky Routes' Pilot Licence and Rescue Crew's Search Drone** are flown from outside and above. Pilot School is flown from inside the robot's own camera, with a tether, and the thing learned is that the pilot can blind the sensor.
- **Space Station's Cargo Catch** is a catch of a turning thing at the right moment. Reef Repair Crew has no moment to hit: it is about being still, and about putting down, not picking up.
- **Mars Landing's Sensor Fusion** asks which of three instruments has been fooled. Here no instrument is fooled: the sonar and the camera are both right and show different things, and the map-drawing machine guesses where neither reached.
- **Mars Landing's Terrain Trainer and Robot Farm's Training Table** teach a sorter with examples. Conch is not taught here; the child learns when a label should be refused.
- **Smart Port's Crane Scheduler and Space Station's Crew Combo** lay jobs on lanes. Expedition Command lays a route on a place, against one battery.

## 13. The signature interaction

**The pilot's desk**: the on-screen stick and levers that fly Puffin through its own camera, with the silt cloud, the lamp reveal and the tether. It is what the job is, it is the riskiest thing to get right with a mouse, and three levels depend on it. It is the first thing built after the sample scene, as leg 1 of Pilot School alone, and it is judged for feel by a person on a computer with a graphics card before anything else is built.

## 14. The technical frame

`reef/` holds: `layout.js`, `names.js`, `record.js`, the sea and Saddle Rise (`sea.js`, `rise.js`), the Tern and its three rooms, Puffin and its model of movement (`puffin.js`, `pilot-model.js`), the sonar model (`sonar-model.js`, from `model-drafts/sonar-draft.mjs`), the battery model (`battery-model.js`, from `model-drafts/battery-draft.mjs`), the claw model, the seven clips (`clips.js`), the three people, Plotter and Conch, `fx.js`, `reef-sound.js`, `alive.js`, `chart.js` (the chart table made from the record), `discoveries.js` with its check, `model-check.mjs`, and the pictures for the rewards. The models run on their own clocks and never on the pictures drawn. Puffin's camera feed is the same scene drawn a second time into the screen's rectangle.

Effects that need a graphics card (glow, soft shadows, haze, the light shafts) do not show on the cloud machine, which draws in software. The sample scene and the signature interaction must therefore be judged from pictures and play on a computer with a graphics card. Arranging that is the main session's.
