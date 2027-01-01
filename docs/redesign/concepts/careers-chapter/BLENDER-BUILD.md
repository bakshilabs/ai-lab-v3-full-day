# Building games 19 to 24 with Blender: the common brief

## Owner's change, 1 Jan 2027: all light baked

Read this section first. It wins over everything below it that disagrees.

- **Cycles works out all the light of a place once, and the result is stored in the place's surfaces.** The sun, the moon or the main lamp is in the baked light too, with its sharp shadows. The browser works out no shadow of any kind: nothing is ray traced and nothing is shadow-mapped while the game runs.
- **Anything that moves, is pressed or is placed is still a live thing.** It is hidden while the light is baked, so it leaves no shadow behind when it moves.
- **A live thing is lit by a simple matched light:** light from above and below (a hemisphere light) and one directional light with the direction and the colour of the baked key light. Neither throws a shadow. The kit measures both from the same bake, so a builder never sets them by eye.
- **A soft dark patch lies under every live thing** where it touches a surface, and it fades as the thing is lifted. A large moving thing, such as a door or a robot arm, has its own soft patch too.
- **The light states of a place (day, dusk, night) remain separate bakes,** and the browser mixes from one to the next in the shader. The limits of section 2.4 and section 4 still hold.
- **Everything else in this brief stands:** the shared kit, block people made in code, the crisp picture, the sizes of files, the order of work, the proof scene and the checks.

What this replaces below: in section 1.2, the words about sunlight kept apart from the soft light; in section 2.2, the separate "key picture" and the key light put on in the browser; all of section 2.3 about a live light with shadows, the caster, the second shadow picture and the darkening of the key light only; in section 4.2, the live key light with shadows; in section 4.3, the words about never turning off the shadows of live things; in section 5.1, Grebe's two lamps as live lamps with shadows (they are live lamps without shadows); in section 8.1, the strip that proves live shadows. The strip is still made, and it now shows that a walking person is brighter in the sunlit part of the floor and dimmer in a baked shadow, and that the soft patch stays under the feet.

---

Written on 1 January 2027 by the design agent who sets the one common way of building Ocean Robotics Lab (19), HealthTech Lab (20), Climate Resilience City (21), Future Factory (22), Immersive Worlds Studio (23) and Orbit Rescue (24).

**Why this file exists.** The owner saw one Blender scene from each game and said: "i love the images you have created so far. go ahead and build the entire games". Earlier the owner said "i prefer block people", "I have high expectations for visual quality and expect a stunning free play experience in these 6 games", rejected the first code-built samples as "fuzzy and blurry", and said "download libraries instead of building your own people and objects in blender". Six builders now build six whole games. This file makes them build in one way, so that six builders do not write six loaders, six bakers and six kinds of people.

**Where this file stands.** A builder reads `CLAUDE.md`, then `AGREEMENT.md`, then `BUILDERS-COMMON.md`, then this file, then the game's own plan. `AGREEMENT.md` still wins on places, names, ids, ports and the shared shell. This file wins over `AGREEMENT.md`, over the shell's README and over every game's plan on four things only: how a place is made, what is baked and what is live, how sharp the picture is, and the sizes of files. Wherever a plan or the shell says "depth of field", "haze", "bloom" or "light shafts with dust", section 4.4 of this file replaces it, because the owner's words about fuzzy pictures came later.

**What was and was not checked.** I read the six test folders (`look-study/blender`, `blender-bench`, `blender-reef`, `blender-works`, `blender-studio`, `blender-lookout`): their notes, their scripts and their pages. I looked at every contact sheet and at the browser pictures of the Lantern Room, the Works and the Lookout. I read the place and level sections of the six plans. I rendered nothing, ran nothing and measured nothing. Every figure in this file that is not quoted from a test's notes is a target on paper, and section 8 says which builder proves it and when.

**Two kinds of builder.** One **kit builder** makes the shared kit of section 1 and proves it. Six **game builders** each build one game with it. A builder makes no design decision. Where this file and the plan are both silent, the builder stops and asks.

---

## 1. The pipeline

### 1.1 The steps, in one sentence each

1. A place is put together in Blender by a script, from downloaded models and photographed surfaces, and only what no library has is made by the script.
2. Cycles draws one still picture from each level's camera, and these pictures are the standard that the browser must meet.
3. Cycles works out the light of the place once and stores it in pictures ("baking").
4. A script thins the shapes, packs them and writes one `.glb` file, its pictures and one small data file.
5. The browser shows the place with three.js and the shared shell, and adds everything that moves as live things.

### 1.2 The base is the Lantern Room test

The kit is built from `look-study/blender/` (the Lantern Room), because it is the only test that did all of these: it bakes the light and the colour separately, it keeps metal and glass live, it renders the room's reflection picture and the view outside, it starts again by itself when the graphics card runs out of memory (`again.py`), it made a second light (dusk), and its browser picture came closest to its Cycles picture. Four parts are taken from other tests and joined to it.

| Taken from | What is taken | Why |
|---|---|---|
| `blender-reef/bake.py` and `blender-reef/web/index.html` | The writer of the `.glb` with small whole numbers, the thinning of each model by how large it is on the screen, one thinned shape shared by all its copies, and the sunlight kept apart from the soft light and put on in the browser | Its file had the smallest shapes for what it showed, and its sunlight could move |
| `blender-studio/web_export.py` | Light stored at the corners of small far things in place of a picture | It saves room in the light pictures |
| `blender-bench/web_export.py` | The search for shapes that were baked black and the turning of shapes that are inside out | Both faults were found and repaired there |
| `blender-works/compare.py` | The comparison of two pictures square by square | It is the check for unlit squares |

Nothing else from the six test folders is used as code. The test folders stay as a record and are not changed.

### 1.3 Where the kit lives and what it holds

The kit is one new folder, `careers-chapter/place/`. A game's builder uses it and changes nothing in it. A builder who needs something the kit lacks asks the kit builder, as with the shell.

**For Blender** (`careers-chapter/place/blender/`, run with Blender's own Python):

| File | What it does |
|---|---|
| `run.py` | The one way any Blender job is started. It takes the turn for the graphics card (section 6.6), starts Blender without a window, starts it again after a memory fault, and gives the turn back |
| `kit.py` | The small helpers of the Lantern Room's `kit.py`: placing a model, a block with a rounded edge, a photographed surface, a glass, a lamp |
| `fetch.py` | Downloads what a place's `manifest.json` lists, checks each file, and writes `LICENCES.md` (section 6) |
| `names.py` | Gives every object the name its `layout.json` gives it and refuses a name that ends in a number suffix such as ".011" |
| `shot.py` | Draws a still from a named camera of the place at 1280 or 2560, with the level's light |
| `bake.py` | Bakes the light of one light state (section 2) |
| `export.py` | Thins, packs and writes `place.glb`, the pictures and `place.json` into the place's `web/` folder, and prints the sizes against the budgets of section 4 |
| `check.py` | The checks of section 6.7: unlit squares, black baked shapes, names, sizes, see-through surfaces, the dark parts of the picture |
| `sheet.py` | One contact sheet of the stills of a place |

**For the browser** (`careers-chapter/place/`):

| File | What it does |
|---|---|
| `place.js` | The one loader. `await loadPlace(stage, '<address of web folder>')` gives the place as a scene of the level kit with its named things, its cameras, its lamps and its light states. It is a small reader of exactly what `export.py` writes, as the tests' pages were, because the copy of three.js in the repository (revision 169) has no reader of its own |
| `light.js` | The light states and the move between them, the live key light, the shadows of live things and the soft mark under them (section 2) |
| `folk.js` | The one maker of block people (section 3) |
| `shoot.mjs`, `compare.mjs`, `speed.mjs` | For builders: the browser picture from a named camera, its comparison with the Cycles still, and the speed measurement of section 4.3 |

The kit's code is written to be read: one statement on a line, a comment over each part, and no line longer than 160 characters. This holds for its shaders too. The tests' scripts and shaders were written as very long single lines, and nobody but their writer could repair them.

### 1.4 What a place's folder holds

A place lives in its game's shared place folder (`reef/`, `lab/`, `town/`, `works/`, `studio/`, `lookout/`), in a folder named by the place's id from section 5.

- `<place>/blender/`: `manifest.json`, `layout.json`, `build.py` and the builder's other scripts, `LICENCES.md`, and the folders `assets/` and `out/`, which are not committed.
- `<place>/web/`: `place.glb`, the pictures, `place.json` and `still.jpg`. This is what the game loads and what is released, so it is committed.
- `<place>/pictures/`: stills and sheets, not committed, except one sheet added by name.

**`layout.json` is the one list of where things stand.** Each game already has a `layout.js` that its level code reads. The kit gives `careers-chapter/place/layout-export.mjs`, which writes that file's positions, sizes and names as `layout.json`, and `build.py` places every station, bench and machine from it. A builder never types a position twice. This is how a bench in Blender and the hand that works at it in the browser stay in the same place.

**What stays of the code-built places.** The models behind each game (`pilot-model.js`, `signal-model.js`, `water-model.js`, `print-model.js`, `anchor-model.js`, `approach-model.js`), the names, the layouts, the sounds, the checks and the signature interactions stay. The files that drew the room in code (`room.js`, `mats.js` and the like) are no longer used for the picture and are left in place as a record.

---

## 2. What is baked and what stays live

### 2.1 The rule

**Baked:** the building, the ground, the fixed furniture, and every object that no plan ever moves, presses, opens, lights or changes.

**Live:** everything a child moves, presses or watches move. This is every block person and animal, every robot and machine part that moves, every door, blind, lid and drawer that opens, every thing that is carried or placed, every lamp that is switched, every screen, every thing of light (the Twin's water, the Signal Wall, the digital things of the studio, the paths on the Orbit Table), all water, rain and snow, and everything the child places in free play. A builder who is unsure treats the thing as live. A thing that is live in any level is live in all of them.

A live thing is never in the baked pictures, not even its shadow. Before a bake, `bake.py` hides every object marked live in `layout.json`, so that no shadow is left behind when the thing moves away. This is the fault every test warned of, and this is how it is made impossible.

### 2.2 How the light is split

The tests multiplied colour and light into one large picture for each group of things. That made the files heavy, fixed the light for ever, and lost the shine of wood and metal. The kit keeps them apart, as the reef test did.

- **The colour** of a surface stays its own photograph, which repeats across the surface and is shared by every place of the game.
- **The soft light** is baked: the sky, every lamp that is not the key light, and all light thrown back from other surfaces, the key light's too. It is smooth, so its pictures are small.
- **The key light** is one light for each light state: the sun by day, the moon or the main lamp by night. It is not in the soft light. How much of it reaches each point of the fixed place is baked as one grey picture (the "key picture"), which holds the sharp shadows of window bars and furniture exactly as Cycles drew them. The browser multiplies the key picture by the key light's colour and strength.
- **Shine** is live: fixed surfaces are ordinary three.js standard materials with the room's reflection picture, so waxed wood, brass and glass shine as the camera moves.

### 2.3 Live things: their light and their shadows

A live thing is lit by three things, and all three come from the place's own data, so that it matches the baked room without being tuned by eye.

1. **The key light**, as a real three.js light with the colour, strength and direction written in `place.json`. Its shadow picture holds a thinned copy of the fixed place (the "caster", at most 40,000 triangles: the window bars, the roof, the large furniture) and every live thing. A person who walks under the window is therefore crossed by the shadows of the bars, and a hand shadows the sleeve beneath it.
2. **The soft light**, as the room's reflection picture, made brighter or dimmer by a coarse grid of brightness that `bake.py` measures through the room (one value for each cubic metre where a person can stand). A person in a dim corner is dim.
3. **The lamps of the place**, as at most four live lamps without shadows, at the places and colours written in `place.json`.

The shadow that a live thing throws on the fixed place is made in two parts.

- **The shadow from the key light.** The fixed surfaces do not read the ordinary shadow picture, because their own shadows are already in the key picture. They read a second small shadow picture that holds the live things only, and it darkens only the key light. So where a person's shadow falls inside the baked shadow of a table, nothing is darkened twice, and where it falls in a patch of sun, the sun is cut out exactly.
- **The soft mark of contact.** Under every foot, wheel, leg and base, `light.js` lays a small soft dark mark on the surface below, which fades as the thing is lifted. This is what stops a thing from seeming to float, in sun and in shade alike.

`light.js` gives this to every live thing with one call, `live(thing, { on })`. A builder never adds a light or a shadow by hand.

**The proof that nothing slides over a baked shadow** is a strip of frames, made for every place, in which a person walks from a sunlit part of the floor through a baked shadow and out again. It is part of the place's first judgment (section 8).

### 2.4 Day, dusk and night

A **light state** is one soft-light set, and a key picture where the state has a key light. A place has **at most four** light states. A state after the first may add at most 1.5 MB.

- `light.to('dusk', 6)` mixes from one state to the next over six seconds in the shader. No file is loaded again and nothing flickers. Lamps coming on, a sunset and a dawn are made this way.
- Between the four states, an hour is made by live values only: the key light's colour and strength, the brightness of the whole picture, the sky picture in the windows, and which lamps are on. Section 5 says which four states each place has and which level uses which. A plan that names more hours than four is built on its four states with these live values, and the builder does not add a fifth.
- Rain, snow, cloud shadows, lightning and the weather the child chooses in free play are live effects over a state without sun. They need no bake.
- A lamp that the child switches in a level has its own small grey picture of where its light falls, which the browser adds. A place may have two of these.

---

## 3. Block people

**Decision: the people are made and moved in code, in the browser, by the one shared file `careers-chapter/place/folk.js`. They are not exported from Blender with bones.**

The reasons are these. A block person has no skin that bends: it is boxes that turn where two boxes meet, which code does exactly and which bones only imitate. The six games already have people in code that look at a place, reach with a hand, and change their faces (`future-factory/works/folk.js` is the most complete, and the shared file is made from it). A person made in code weighs nothing to download, can be given any colours, and can be changed by a builder without Blender. The people in the six Blender pictures were still figures; not one of them had been made to move.

What the shared file must keep from the Blender pictures, because it is why the owner liked those people:

- Each box has a rounded edge of about one centimetre, so that light draws a thin line along it.
- Each surface is one flat colour with the faint uneven shine of painted wood, and no pattern.
- The colours are a little calmer than pure colours.
- A person has a real person's height beside the furniture: 1.8 units for an adult, and the rail, the table and the chair reach them where they reach a real person.
- Feet stand exactly on the floor, with the soft mark of section 2.3 under them.

How a game uses it: `person(parent, look, { at, turn })`, where `look` is a row of the game's own table of colours, hair and clothes, kept in the game's `folk.js`, which holds nothing else. It gives back `look()`, `reach()`, `mood()`, `walk()` and `sit()`. Animals (Rivet, Bolt, Tawny, the fish) are made the same way by the game.

Three rules of pose, from faults seen in the tests:

- A hand made of boxes is clear only from the side, so a pose that matters is planned for the level's camera.
- A face has a plain area behind it. A face in front of bookshelves is hard to read.
- No arm or hand passes through clothing or a table. The builder looks at a still of every pose a level holds for more than two seconds.

A person in a Cycles still (for a cover or a postcard) is the same person: `careers-chapter/place/blender/folk.py` builds the figure from the same table of looks and the same proportions, so a still and the game never show two versions of one person.

---

## 4. Budgets

The tests were 36 to 89 MB for one room. That is too heavy for forty children opening a game at once. These are the limits.

### 4.1 Download

| What | Target | Hard limit |
|---|---|---|
| One place with its first light state (`place.glb`, pictures, `place.json`) | 12 MB | 15 MB |
| Each further light state | 1 MB | 1.5 MB |
| A piece of a place that is loaded separately (section 5) | 2 MB | 3 MB |
| What must arrive before the first level can be played | 12 MB | 15 MB |
| All the place files of one game | 35 MB | 45 MB |
| The still shown while a place loads (`still.jpg`, 1280 wide) | 0.3 MB | 0.4 MB |

The means, in the order in which `export.py` uses them:

1. **What the child never sees is left out.** Faces that no camera of any level can see are removed, as the Lantern Room test did, but measured from every camera of the place and not from one.
2. **Thinning by size on the screen.** Each model is thinned to the triangles it needs at the largest size at which any camera of the place shows it. A thing that is more than 200 pixels across at 1280 by 720 in any level is not thinned below what looks whole in a still at 2560; the builder looks at it. The reef's "melted" brain coral was a near thing thinned as if it were far.
3. **Copies share one shape.** Forty books, fifty corals and a wall of spools are one shape drawn many times.
4. **Small whole numbers.** Positions, directions and picture positions are stored as 16-bit and 8-bit whole numbers, which the reef's writer already does. This alone makes shapes about a third of the size that Blender's own exporter writes.
5. **Pictures.** Every picture is WebP, which every browser the games run on reads without help. A repeating surface is at most 1024 wide, and 2048 for one or two surfaces that a level shows close. A small object's own picture is at most 512, and 1024 only if a level shows it close. A surface keeps its colour picture; it keeps its picture of fine relief only where a level shows it close. Soft-light pictures are at most 2048 for the floor and walls together and 1024 for the other things. A key picture is grey, at most 4096 for the floor and main table tops and 2048 for the rest.
6. **Shared pictures.** The surfaces of a game (its oak, its brick, its plaster) live once in `<place folder>/tex/` and every place of the game uses them.
7. **Meshopt, if it can be had.** The kit builder tries once to add the meshopt packer and its reader from the package registry into `AI-Lab/tools` and into the kit as local files, so that no page ever asks another host for them. If the install is refused or the reader does not work with the repository's three.js, the builder reports it and the kit stays with means 1 to 6. The targets above are set to be reached without meshopt. Draco and KTX2 are not used: each needs a second program fetched by the page and a tool that is not on the Mac.

### 4.2 Triangles and pieces

| What | Limit |
|---|---|
| Triangles in one place file | 250,000 |
| Triangles drawn in any one view, with every live thing | 350,000 |
| Triangles of all live things in one level | 60,000 |
| Separately drawn pieces in one view | 150 |
| All pictures of one place held by the graphics card | 48 million dots in all |
| Live lights | The key light and four lamps |

### 4.3 Load time and speed

- **A still first.** Every place has `still.jpg`, its Cycles picture from its first camera. The game's cover is the Cycles picture of section 1.4 of `AGREEMENT.md`. The place loads behind the still, and the picture changes from the still to the live place with a half-second mix from the same camera. A child never looks at an empty screen or a bar.
- **Later places load while the child plays.** When a level starts, `place.js` begins fetching the place of the next level.
- **Time.** On the Mac from its own disk, a place is ready within 2 seconds. Over a connection held to 20 megabits a second, the first place is ready within 8 seconds of the cover appearing.
- **Sixty pictures a second on a classroom Windows laptop.** No such laptop is on the Mac, so the builder measures a stand-in with `speed.mjs`: at 1366 by 768, on the Mac's graphics card, drawing one picture of the busiest view of each level must take 4 milliseconds or less, which leaves a laptop four times slower inside its 16 milliseconds. This is a stand-in and not a proof. Question 5 at the end asks the owner for a real laptop.
- If a view is too slow, the builder lowers triangles and pieces. The builder never lowers sharpness and never turns off the shadows of live things.

### 4.4 Sharpness

The owner rejected the first samples as "fuzzy and blurry". `look-study/NOTES.md` found the five causes. These rules hold in every level, every free play and every still.

- **No focus blur, ever, while the child can act.** It is allowed in no level. (The Quality Vision brief says the hall behind is "soft and out of focus"; it is made dimmer instead.)
- **No haze indoors.** Outdoors and under water a tint of distance may begin beyond everything the child works with, and never lies over a thing the child reads.
- **Glow only on lamps, screens and things of light**, weak, and never on skin, paper or pale cloth. The studio's digital things and the Orbit Table's paths glow by being bright, with a thin rim, not by a wide soft halo.
- **No beam of light and no drifting specks across the part of the picture where the child works.** One thin beam may stand elsewhere in a picture where the plan asks for it.
- **The dark frame round the picture is 0.1 or less.**
- **The picture is drawn at the screen's full sharpness**, at up to twice 1280 by 720 where the screen has the dots, with smoothed edges.
- The kit builder makes these the defaults of `careers-chapter/shell/look.js`, taking the values from `look-study/crisp.js`, so that a level is crisp unless somebody works to make it soft.

**The test of sharpness** is the same for every place: the browser picture and the Cycles still from the same camera are set side by side at 2560 wide, and a reader must not be able to tell from sharpness alone which is which. `compare.mjs` also measures them square by square: no square of 32 dots may differ by more than 15 parts in 100 of full brightness, and the mean difference must be under 6.

---

## 5. The places of each game

A place is built once and every level that can use it does, with its own camera and its own light state. The cameras below are the plan's, stated as where the camera stands; the exact figures are in each level's brief and the game's `layout.js`, and the builder takes them from there. **Every camera frames its picture above Florence's band.** Each still is drawn with the band's area marked, so that nothing the child works with lies under it. In every level the camera stands at the height of a face among the people.

Nineteen places in all: four, two, three, three, four and three.

### 5.1 Ocean Robotics Lab (19): four places, in `reef/`

| Place | What it is | Light states |
|---|---|---|
| `deck` | The Tern's back deck with the A-frame, the container door and the open sea | Dawn; bright day |
| `below` | The three working rooms side by side: the control room in the container, the dry lab with the sonar table and the listening desk, and the chart room | Day; night |
| `rise` | Saddle Rise. One base of stepped rock for the whole hill, and three pieces loaded when needed: the Practice Course, the Broken Garden and the Far Side. The North Slope, the Gateposts, the Blue Well, the Hidden Ledge and the Listening Post are part of the base | Deep water only. The soft light is dim blue, and the key light is not baked: Grebe's two lamps are live lamps with shadows, so true colour appears only inside their cones, as the plan asks |
| `shelf` | A shallow sunlit shelf of sand beside living reef, for free play and the cover | Bright day, with the moving net of sunlight as a live effect |

| Level | Place and state | Camera |
|---|---|---|
| 0, The Launch | `deck`, dawn, then down into `rise` | Among the crew on the deck, looking aft to Grebe on the crane; then the ride down the tether through the surface in one move |
| 1, ROV Pilot School | `below`, day, and `rise` with the Practice Course | At the pilot's seat with Mele's face at one side; the main picture is Grebe's own camera |
| 2, Seafloor Mapper | `below`, day | At the edge of the sonar table, across from Callum, the table filling the lower middle |
| 3, Reef Repair Crew | `rise` with the Broken Garden | Just behind and above Grebe's claw; Ama is a live person in a round window, drawn by a second small view |
| 4, Ocean Sound Lab | `below`, night | At the listening desk beside Callum, his face lit by the screen |
| 5, Expedition Command | `below`, day | At the near edge of the chart table, everybody on the far side |
| 6, The Deep Dive | `below`, then `rise` with the Far Side | The pilot's seat, then Grebe's own camera |
| 7, My Underwater Research Station | `shelf` | Low over the sand at a child's eye, and riding with Grebe on its loops |
| 8, the closing | `deck`, bright day | Among the crew, looking along the sunny deck |

**Grebe is not the research vehicle of the test.** The test used a real research robot from a library, with a working arm and a busy front. Grebe is the small friendly coral-red robot of the plan, on an orange tether. No library had one, so it is made by script from the shapes of `reef/grebe.js`, and it is live. Corals are the Smithsonian and Sketchfab models of the test; museum scans whose licence could not be confirmed are not used.

**First free play piece:** on `shelf`, the child sets down one dome of the station and one lamp mast, switches the lamp on, and sends Grebe on a loop past them. **Stunning means:** the net of sunlight runs over the sand and over the new dome; the lamp's cone brings out the true colours of the coral it touches as it is turned; a school of fish parts round each thing that is set down and closes again; bubbles rise from the dome; and the child can ride Grebe's own camera round what was built.

### 5.2 HealthTech Lab (20): two places, in `lab/`

| Place | What it is | Light states |
|---|---|---|
| `room` | The Old Reading Room whole, as `AGREEMENT.md` section 1.3 gives it: cream plaster over honey-oak panelling, a waxed oak floor in a herringbone pattern, three tall arched windows, a glass lantern along the ridge, and every station | Morning, with low sun through the arched windows; midday without sun, for the shower; late afternoon, with long pale sun; evening, with the lamps on |
| `street` | The street corner outside: the cream hall, the plum door with its ramp and planters, the sign, the bench and the tree that is dropping leaves | Autumn morning; dusk, with the windows glowing |

| Level | Place and state | Camera |
|---|---|---|
| 0, the opening | `street`, morning, then `room`, morning | From across the street; in through the plum door in one move; then at the Showcase Table with Nia, Paloma and Edie on its far side |
| 1, Signal Studio | `room`, morning | At the Signal Bench, at the height of the bench top and to one side of Edie, so that her forearm with the band and its pads lies across the lower middle, her face is at one side, and the Signal Wall stands behind the band |
| 2, Build the Assistive Hand | `room`, morning with the sun high and white | At the Build Bench beside Paloma, the test stand and lever in the lower middle |
| 3, Pattern Partner | `room`, midday without sun, rain on the lantern as a live effect | At the Pattern Table beside Dayo, the ghost hand over the glowing table |
| 4, Comfort and Access Test | `room`, late afternoon with the Fitting Corner's lamps | In the Fitting Corner, facing the person being fitted, the device at the middle |
| 5, Everyday Life Trial | `room`, late afternoon | In the Everyday Corner beside Edie; the corner's light box is a live lamp that runs its own day |
| 6, the final challenge | `room`, late afternoon | Wide across the room from the street side, then close at each bench the hand is carried to |
| 7, Assistive Design Studio | `room`, evening | At the Showcase Table, close on the hand, the lamps and the deep blue windows behind |
| 8, the closing | `room`, evening, then `street`, dusk | Along the Design Wall; then from the street, the post rider on the cargo tricycle passing |

**The Signal Bench camera is changed from the test.** In the block picture of the test, Edie's body fills the right half and the band, which is what the child works with, is small and half hidden by her own arm. The camera above puts the band first. The arm rests of the wheelchair are not cut away: the camera is moved until the arm is seen over the rest.

**First free play piece:** at the Showcase Table in the evening, the child gives the Helper Hand a colour and a wrap, and the hand then follows the pointer: it waves, closes round a cup and lifts it. **Stunning means:** the colour and the wrap change at once under the pointer, as real painted metal, pearl, cork or woven cloth, and the lamps and the three arched windows are reflected in them; the fingers move as smoothly as the mouse does; and whatever the hand lifts has weight and casts its shadow on the table.

### 5.3 Climate Resilience City (21): three places, in `town/`

| Place | What it is | Light states |
|---|---|---|
| `lantern` | The Lantern Room with its ring of glass, the balcony outside its glass door, and the table that carries the Twin | Clear morning, with the bars of the glazing across the floor; overcast; golden hour from the west; night, with the room's lamps |
| `quay` | Willow Quay itself, built from the same grid as the Twin. One far model of the whole town, river and hills, which stands outside the Lantern Room's glass as real shapes and not as a painted picture, and the pieces at street height that Model Checkpoint visits, one for each street its brief names, loaded one at a time | The far model keeps its light at its corners for the same four states. The street pieces have the overcast state only, because it is raining |
| `wharf` | The Old Timber Wharf at walking height, with the river, the far bank and the town behind | Calm day with sun; overcast |

The Twin itself (its pins, buildings, water, layers and the staff) is live and is drawn by the game's own `twin.js` on the baked table. The town's water, its lamps and its rain are live.

| Level | Place and state | Camera |
|---|---|---|
| 0, the opening | `quay` far model from the ferry, then `lantern`, clear morning | From the ferry on the harbour; then at the south edge of the table at a ten-year-old's eye, looking north across the Twin |
| 1, Build the Digital Twin | `lantern`, clear morning | The south edge of the table, Kwesi on the far side |
| 2, Rainfall Simulator | `lantern`, overcast, cloud shadows as a live effect | The same edge; Marisol and Mrs Okafor at the far side and one end |
| 3, Nature vs Concrete | `lantern`, golden hour | The same edge, between Cedric and Marisol at the two ends |
| 4, Model Checkpoint | `quay`, the street pieces, overcast with live rain | At walking height in each street, the staff and the water in the lower middle, Marisol beside |
| 5, Storm Response Planner | `lantern`, mixing from golden hour to night | The south edge of the table, Cedric and Fergus opposite |
| 6, the final challenge | `lantern`, night, with live rain and lightning, then a mix to the clear morning for the dawn | The south edge; the fly-out through the glass to the town and back in one move |
| 7, My Resilient Waterfront | `wharf`, either state, with the weather live | At walking height on the bank, looking along it with the river at one side |
| 8, the closing | `lantern`, the balcony, clear morning with a dawn sky | On the balcony among the people, the wet town below |

**The view outside is real shapes, not a curved picture.** The test's town was one curved picture that looked right from one spot only, so the camera could not go to the window. The far model is real shapes out to the hills, and only the sky and what lies beyond the hills is a picture. The trees are of several kinds and sizes; the test's were copies of one tree.

**First free play piece:** on `wharf`, the child paints one strip of reed bed along the bank, plants three trees, and presses the rain. **Stunning means:** real water rises up the bank, runs and stands where the ground is hard and sinks in where the child planted; the sky changes from sun to rain and back in two seconds with the puddles reflecting it; every thing the child places stands in the wet light at once with its reflection; and the child can walk the camera along what was made.

### 5.4 Future Factory (22): three places, in `works/`

| Place | What it is | Light states |
|---|---|---|
| `hall` | The hall of Glowbug Works with the whole line, the mezzanine and the archway | Frosty morning, with low cold sun; even daylight; the short low rose sun; blue dusk, with the hall's lamps on |
| `hall2` | Hall 2: empty, swept and lit | Morning; afternoon; night, with lamps. The child's button mixes between them |
| `yard` | The building from outside, the cobbled yard, the path of pale paving, the bicycle rack, the street and its tree | Winter morning; blue dusk, with the eaves lamps on and wet cobbles |

| Level | Place and state | Camera |
|---|---|---|
| 0, the opening | `yard`, morning, then `hall`, frosty morning | Before the teal roller door as it rises; in through it in one move; then among Marit, Teo and Hana |
| 1, Workcell Designer | `hall`, even daylight | At the near edge of the cell pad, low, among Teo and Twist, the pad's squares across the lower middle |
| 2, Print It Layer by Layer | `hall`, even daylight, the hall a little dimmed | Close at Stacker's cabinet beside Marit, the bed and the part in the middle |
| 3, Quality Vision | `hall`, even daylight, the hall dimmed and Iris's ring of lamps live | At the belt under Iris, then at Hana's look table |
| 4, Fix the Line | `hall`, even daylight, cooler and lower, with live snow on the roof glass | Along the line with Marit, moving to each station by one glide |
| 5, Factory Rush | `hall`, mixing from even daylight through the rose sun to dusk | At the mezzanine rail beside Marit, over the whole hall |
| 6, the Dusk Order | `hall`, dusk, then `yard`, dusk | Along the line; then out of the door to the riders |
| 7, Factory Studio | `hall2` | At walking height on the floor, and a ride along the line the child built |
| 8, the closing | `yard`, dusk, looking in at the Learning Shelf by the door | By the open door, the hall glowing behind |

**The building is the one in `AGREEMENT.md`, not the one in the test.** The test built an old brick hall with arched windows under brick arches. `AGREEMENT.md` section 1.3 settled this: Glowbug Works is a new building with walls of pale timber panels on thick curved timber ribs, on a base of dark grey brick, under one roof that slopes a single way, cut by three long bands of north-facing glass. It has no saw-tooth roof, no arched windows, no red brick and no tram rails. From the test the builder keeps the machines, the spool wall, the belt, the bench things and the two people, and builds the shell again. The right-hand side of the test was dark; the new hall's right-hand end is lit by the hall's own lamps in every state.

**First free play piece:** in `hall2`, the child sets down a printer, a belt and an arm, and presses run. **Stunning means:** a Glowbug is printed layer by layer with the bead glowing, rides the belt, is lifted by the arm, and lights; its coloured light falls on the pale timber and the floor; the child's button turns morning to night in two seconds and every lamp the factory has made glows in the dark hall; and the child can ride along the line at the height of the belt.

### 5.5 Immersive Worlds Studio (23): four places, in `studio/`

| Place | What it is | Light states |
|---|---|---|
| `shed` | The tram shed: the Stage with its marked floor, the Feedback Wall, the Lobby, the Gallery and the glass Lab | Summer morning, with sun through the five skylights; afternoon; evening, with the lamps on; the blind pulled, for Opening Day |
| `sample` | The Sample Room, a separate piece, because the child turns the view round it and every side is seen | Afternoon only |
| `loft` | The Loft under the roof with its round window and the Sandbox table | Afternoon; evening |
| `street` | The shed from the street with its two tall doors and the rails | Summer sunset, apricot to lilac |

Every digital thing is live and throws no shadow. Each is bright, with a thin rim, and its coloured light on the real floor is one of the four live lamps. The three world settings are three sets of live pieces on the same Stage; the Rainforest is built whole and first.

| Level | Place and state | Camera |
|---|---|---|
| 0, the opening | `street`, then `shed`, morning | Along the rails to the doors; in through them in one move; then in the Lobby with Noemi and Tunde |
| 1, World Builder | `shed`, morning | At floor level at the Gate looking across the Stage; then at the visitor's shoulder on the walk-through |
| 2, Spatial Anchors | `sample` | Inside the room at standing height; the child's floor ring turns the view, and the two arrow buttons do the same |
| 3, Gesture and Voice Lab | `shed`, afternoon | Inside the glass Lab at the bench, Nod and the jointed figure in the middle, the Stage seen through the glass |
| 4, Access for Every Explorer | `shed`, afternoon | At the Gate, then beside each visitor where they stop |
| 5, Beta Launch | `shed`, afternoon | From the Gallery over the Stage, the Feedback Wall along one side |
| 6, Opening Day | `shed`, the blind pulled, then the doors opening | Wide across the hall at standing height |
| 7, My Immersive World | `loft` | At the Sandbox table; then inside the child's world at life size |
| 8, the closing | `shed`, evening | Along the Feedback Wall with everybody together |

**First free play piece:** in `loft`, the child drops three pieces on the Sandbox, they arrive in light, and the child strolls inside. **Stunning means:** each piece builds itself from the bottom up in about a second and throws its colour on the real table and the real walls; the stroll is one move in which the table becomes the ground and the child stands inside a world as tall as a hall; and the whale of light, which the owner saw, passes over once.

### 5.6 Orbit Rescue (24): three places, in `lookout/`

| Place | What it is | Light states |
|---|---|---|
| `room` | The control room: the Orbit Table, the Sky Board, Sweep, the great window, Peek's corner, the shift desk and the hand-over board | Dusk; deep night; sunrise. The rain on the window from 02:00 is a live effect |
| `ridge` | Lookout Ridge from outside: the dish, the dome, the long low building, the road and the sea | Late dusk; sunrise |
| `sky` | Orbit. Nothing here is baked: the Earth is a live globe with the day, night, cloud and city-light pictures of the test at a smaller size, lit by a live sun, and Herald, Lodestar, Postie, Lapwing, Tin Drum, Peek and the others are live models made in Blender | Live only |

The Earth in the table, the lanes, the paths, the band and every tracked thing are live, and the table and `sky` are one scene at two sizes, as the plan asks.

| Level | Place and state | Camera |
|---|---|---|
| 0, the opening | `ridge`, late dusk, then `room`, dusk | The shuttle's ride up; in through the door; then at the great window with all three people |
| 1, Orbit Watch | `room`, deep night | Along the Sky Board beside Farah, the board filling the picture above the band |
| 2, Close-Approach Predictor | `room`, deep night, then `sky` | Across the Orbit Table from Rafael, the time rail on the near rim; the dive through the glass |
| 3, Robot Inspection Mission | `sky` | At Peek's shoulder, Lapwing ahead, the Earth below |
| 4, Repair, Reuse or Retire | `room`, deep night, the lamp over the table lowered, then `sky` | The far side of the table, with Ingrid and Farah |
| 5, Orbital Control Room | `room`, deep night, every screen lit | Wide across the room at face height |
| 6, Dawn Watch | `room`, mixing from deep night to sunrise, and `sky` | The table, the sky, then the hand-over board |
| 7, My Space Sustainability Yard | `sky` | Beside the child's yard, with a control that turns the day and night |
| 8, the closing | `room`, sunrise, then `ridge`, sunrise | The hand-over board; then the open door, the sea bright |

**The table is solid.** In the browser picture of the test the wooden rim and body of the table were see-through bands. Only the glass top is see-through (section 7). Farah's raised hand was partly behind a path of light; the people stand where no path crosses a face or a hand.

**First free play piece:** in `sky`, the child sets a dock, a helper craft and one satellite on a lane and sets them going. **Stunning means:** the real Earth turns below with its clouds; the child's control turns day to night and the city lights come up; at each sunrise a glint runs across every solar wing the child has placed; and the helper craft flies its loop and docks with small live jets.

### 5.7 What "stunning" means in every free play

The six lists above are each game's own. These hold for all six, and the independent reviewer judges them in the first free play piece.

1. Within five seconds of the child's first click, something large and beautiful happens in answer to it.
2. Everything the child places is lit by the place and lights the place: it has its shadow, its soft mark of contact and, where the surface shines, its reflection, from the moment it is set down.
3. One control changes the whole picture live in two seconds or less: the time of day, the weather, or the lamps.
4. The child can go inside or ride along what was made, in one camera move without a cut.
5. Nothing placed is ever wrong, empty or broken, and there is no blank starting state: the place is already beautiful before the first click.
6. The picture stays crisp and holds its speed with forty things placed. A thing the child can place has at most 3,000 triangles.

---

## 6. Rules

### 6.1 Models and licences

- **Only CC0 and CC BY models and pictures are used.** Nothing marked for no commercial use, for no changes, "royalty free", "editorial" or with no licence stated is downloaded. A model whose licence cannot be confirmed on its own page is not used, as the six museum scans of the reef test were not.
- **Libraries, in this order:** Poly Haven (CC0), the Smithsonian's open collection (CC0), NASA's own pictures of the Earth (public domain, used without any NASA mark), then Sketchfab limited to downloadable CC0 and CC BY models. **BlenderKit is not used.**
- **The Sketchfab token** is read by `fetch.py` from `/Users/arpan.bakshi/Documents/AI-Lab/.sketchfab-token`. No script prints it, writes it to another file, puts it in a log, a manifest or an address that is stored, or passes it on a command line. No builder opens that file to read it.
- **A site that refuses a request is not asked again** and is not approached another way. The builder writes the refusal in the place's notes and chooses another model.
- **`manifest.json`** lists, for every download: its name in the place, the page it came from, the address of the file, the author, the licence, the date, the size and a checksum. `fetch.py` writes `LICENCES.md` from it. A model that is downloaded and then not used is taken out of the manifest.
- **Credits.** Each game keeps `game/CREDITS.md`, written by `fetch.py` from the manifests of its places: for every CC BY model that is in a released file, the title, the author, the page, the licence and the words "changed" where it was. Question 3 at the end asks the owner where a child's leader can read it.
- **No model that looks like a scan or likeness of a real person.** No lifelike person is used at all; people are the block people of section 3.
- **No printed words, brand marks, flags or logos on any model.** The script removes or paints over them, and the builder looks at a close still of every downloaded object that has a label, a screen or a box. The small printed signs on the studio test's cardboard box count as marks and are removed. Words a child reads are added live, by the writer.
- **No file that contains a weapon**, shown or hidden. The small printer model of the Works test, which also held toy gun shapes, is not used.
- **What no library has is made by script** and is listed in the place's notes as made here: the buildings, the Twin's table, Grebe, the Helper Hand's stand, Stacker and the Glowbug, the Orbit Table, Herald and the other craft.

### 6.2 What is committed, and how a place is built again

- **Committed:** every script, `manifest.json`, `layout.json`, `LICENCES.md`, `CREDITS.md`, the place's `web/` folder (the files the game loads), one contact sheet for each place added by name, and the notes.
- **Not committed:** `blender/assets/` (the downloads), `blender/out/` (Blender files, raw bakes, logs) and `pictures/`. The kit builder puts a `.gitignore` with the lines `assets/` and `out/` into `careers-chapter/place/blender/`, and each game builder puts the same file into each place's `blender/` folder before the first download.
- **To build a place again** on a machine that has none of the downloads, four commands are run in order: `fetch.py` with the place's manifest, `build.py`, `bake.py` for each light state, and `export.py`. The place's notes give the four commands in full. A place is not finished until its builder has written them.
- **Downloads stay within 400 MB for one place.** Several tests went over. Files that are not used are taken out of the manifest; nobody deletes a file from another builder's folder.
- Builders do not commit or push. The main session does.

### 6.3 Commands

- Every command is one plain command on one line, with full paths, and nothing is passed through a shell variable, a loop or a command inside a command.
- A Blender job is always: `python3 -I /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/run.py <full path of the script> <words for the script>`.
- A browser job is always: `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <full path of the script> <words for the script>`, on the builder's own port from `AGREEMENT.md` section 3.
- **If the Mac refuses a command or asks for permission, the builder stops at once** and hands the exact command to the main session in its report. The builder does not reword it, retry it, split it or reach the same end another way. If the Mac refuses the main session too, the command is left and the owner is told.
- A builder stops only the processes it started, never deletes a half-made folder, and writes a new run to a new folder.

### 6.4 The words

A builder writes no sentence that a child or a leader reads. No Blender model carries words. A still for a cover or a postcard has no words in it; `titleBeat()` adds them.

### 6.5 Yellow

Nothing in a place is the yellow of a button: no lamp, no sunlit patch, no brass in strong light, no sticker. Sunlight is pale peach or pale cream. The builder looks at one still of each light state for this before baking it.

### 6.6 A queue for the graphics card

The tests found that when two Blenders shared the card, one of them could finish with the sunlight missing from square parts of the picture and still report success. So `run.py` lets only as many Blenders use the card at once as its value `COUNT` says. That is one, until trial bakes side by side have shown that more are safe. Only the main session has it changed.

- **A slot is a lock on a small file** in `/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/.bake-slots/`. `run.py` takes a slot before it starts Blender. The system lets the lock go when the job and its Blender have ended, whether they ended well or badly, so no slot is left behind and nobody has to remove anything.
- If no slot is free, `run.py` waits, looks again every five seconds, and prints once a minute who holds the slots. The job that has waited longest goes first.
- Every Blender job goes through `run.py`. `prepare.py`, `export.py`, `check.py` and `sheet.py` need no slot, and neither does a script that is given `draws=no`, which must then not use the card.
- The wait and the bake together can take longer than ten minutes, so a bake is started in the background.
- A builder asks for one job at a time and makes each job short: one still, or one light state of one place. Nobody holds a slot for an hour.

### 6.7 The checks that `check.py` makes on every picture and every place

1. **Unlit squares.** Every still and every baked picture made on the graphics card is compared, in squares, with a small quick picture of the same thing made on the processor. A square that differs by more than 8 parts in 100 fails, and the job is run again. The builder also looks at the whole picture.
2. **Black baked shapes.** Any island of a baked picture whose mean is nearly black is baked again, as the bench test learned to do.
3. **Inside-out shapes** are turned before baking.
4. **Names.** No object in `place.glb` has a name that ends in a number suffix, and every live thing named in `layout.json` is present under that name.
5. **See-through surfaces.** Only a material whose name begins with `glass-` is written as see-through. Everything else is solid.
6. **Dark parts.** The still of each level camera is divided into twelve parts, four across and three down. No part that holds something the child works with, or a person's face, may be darker on average than 12 parts in 100 of full brightness. A night place is lit by its lamps until it passes.
7. **Sizes** against section 4, printed as a short table, with every figure over its target marked.

---

## 7. Faults seen in the six tests that every builder must avoid

| Fault, and where it was seen | The rule |
|---|---|
| The camera hides what the child works with: at the Signal Bench the band is small and half behind Edie's arm, and at the Lookout a hand is behind a path of light | Each level's brief names what the hand works on. In the level's still that thing lies in the middle of the picture above the band, is at least 300 dots across at 1280 wide, and no person, arm or prop covers more than a tenth of it. The builder moves the camera or the person, never the thing's size |
| A real research robot where a small friendly one is planned (the reef) | A named machine of the story is made to its plan by script. A library model is never a stand-in for a character |
| The right-hand side is dark (the Works' bins and bench, the Lookout's coast) | Check 6 of section 6.7, and a lamp of the place where the plan has one |
| The table is see-through in the browser (the Lookout) | Check 5 of section 6.7, and the browser picture compared with the still |
| Names with ".011" suffixes | `names.py` and check 4. Code finds a thing by the name its layout gives it |
| Shaders and scripts written as one long line | Section 1.3: one statement on a line, a comment over each part |
| A near thing thinned until it melted, and flat white discs for lamps (the reef in the browser) | Section 4.1, means 2. A lamp keeps its glass and is live |
| The picture outside looks right from one spot only (the Lantern Room) | Real shapes outside to the farthest thing the plan names; a picture only beyond that |
| The town in the windows is pale and washed out (the bench) | The brightness of the view outside is set in the still so that roofs and trees keep their colour, and the browser is matched to it |
| Thin dark lines where pieces of a ceiling meet, and a black inner edge on a thin tray | Baked pictures have a margin of 16 dots round each island, and thin pieces are given their light at the corners |
| Speckled sunlight where light passed through two sheets of glass (the studio) | Glass is hidden from the key light while the key picture is baked |
| Colours in the browser differ from the still: redder wood, paler sea, nearly black window bars | The test of section 4.4, on every place and every light state |
| A pencil floats above a sketchbook; forearms pass through a vest | Every object rests on what is under it by script, and section 3's rule on poses |
| A forearm 0.93 metres long and a body stretched to fit a layout (the bench's first version) | People keep the proportions of `folk.js`. The camera and the furniture move to suit the person |
| Copies of one tree in a row | At least three kinds, turned and sized differently |
| The graphics card reported success with the light missing | Sections 6.6 and 6.7 |
| Nothing moved in any test, so no test shows a live thing in baked light | Section 2.3, and it is the first thing the kit builder proves |
| A brick tram shed for Future Factory, and brick arches at the Signal Bench | `AGREEMENT.md` section 1.3: pale timber and glass under one sloping roof for Glowbug Works; cream plaster and oak for the Old Reading Room. Only Immersive Worlds Studio is a brick tram shed |

---

## 8. The order of work, and what is judged when

A judgment is made by an independent design agent who did not build the thing, from contact sheets first and full-size pictures where a sheet shows something to check. A builder's own yes is never the judgment. The standard in every judgment is the set of pictures the owner loves, in `look-study/for-owner/`.

### 8.1 The kit builder, first and alone

1. Builds `careers-chapter/place/` from the Lantern Room test, with the four parts of section 1.2, and makes the shell crisp by default (section 4.4).
2. Proves it on the Lantern Room itself, as the place `lantern`, with these pictures: the browser picture beside the Cycles still at 2560; a strip of a block person walking through the shadows of the glazing bars and out again; a strip of the mix from the clear morning to the night; the sizes against section 4; and the speed figure of section 4.3.
3. **Judgment 1, the kit.** The reviewer answers four questions. Is the browser picture as sharp as the still? Does the person belong in the room's light, with no shadow left behind and none doubled? Is the place within 15 MB? Is one picture drawn in 4 milliseconds or less? If any answer is no, the kit builder repairs it, and no game builder bakes anything until all four are yes.

If the split of light in section 2 cannot be made to pass, the kit builder stops and reports. The fallback is not chosen by a builder.

### 8.2 Each game builder, at the same time as the kit builder

These steps need Blender only, so they do not wait for the kit's browser part. They need `run.py`, `kit.py`, `fetch.py` and `shot.py`, which the kit builder delivers first.

1. Writes `layout.json` for the game's main place with `layout-export.mjs`, and the manifest; downloads; writes `LICENCES.md`.
2. Builds the main place in Blender, with every level's camera as a named camera and every light state. The main places are `below` for 19, `room` for 20, `lantern` for 21, `hall` for 22, `shed` for 23 and `room` for 24.
3. Draws one still from each level's camera at 1280 with the band marked, and one at 2560 from the first camera, and makes one contact sheet.
4. **Judgment 2, the stills.** The reviewer looks at the sheet for the faults of section 7, above all the first row, and for whether the place is at the level of the owner's pictures. The builder repairs what the reviewer names.

### 8.3 Each game builder, after Judgment 1

5. Bakes and exports the main place, and shows it in the browser from every level's camera, with the game's people standing and moving in it. Makes the comparison pictures, the walking strip and the sizes.
6. Builds the free play's place in the same way (`shelf`, `room`, `wharf`, `hall2`, `loft`, `sky`), and then the first free play piece of section 5, playable with the mouse.
7. **Judgment 3, the first place and the first free play.** This is the judgment the owner's words turn on. The reviewer judges the main place in the browser against its stills, and the first free play piece against section 5.7 and the game's own list. No level is built before this judgment is passed.
8. Moves the signature interaction, which already exists in code, onto the place. It is judged once for feel by the main session on the Mac.
9. Builds the other places as their levels need them, then the levels in order from 1 to 6, the opening, the rest of the free play, and the closing. Each level uses its place, its camera and its light state from section 5 and adds only live things.
10. Joins the game, and hands over the commands for a whole play at 1280 by 720 and at 1366 by 768, one play with the sound off, and the speed figure for every level.
11. **Judgment 4, the whole game**, by the proud test, as for every earlier game.

### 8.4 What a builder hands over at each judgment

Twelve sentences or fewer, as `BUILDERS-COMMON.md` asks: what exists, the exact commands for the main session, the paths the sheets will have, the table of sizes, anything short of this file, and anything that could not be done.

---

## 9. Questions only the owner can answer

Builders follow the recommendation until the owner answers.

1. **The reef: bright or deep?** The picture the owner loved is a bright, shallow, sunlit reef. The plan puts Saddle Rise 60 to 140 metres down, dim and blue, with true colour only inside the robot's lamps, because that is the game's first lesson. **Recommendation:** the levels keep the plan's deep blue water, made clear and never murky, with the lamps bringing out the colour; the cover and the free play are on a bright shallow shelf like the picture the owner loved.
2. **Future Factory's building.** The picture the owner loved shows a brick hall. `AGREEMENT.md` made Glowbug Works a new building of pale timber and glass, so that three of the six games are not all brick tram sheds. **Recommendation:** keep the pale timber, and show the owner the first still of the new hall before anything else of that game is built.
3. **Credits for the makers of models.** CC BY models must name their maker where the game is shown. **Recommendation:** allow CC BY models, keep one credits list for each game, and show it from a small "Credits" button on each game's map screen and on the start page, with its words by the writer. The other choice is CC0 models only, which needs no credits and gives fewer models, above all fewer fish, corals and machines.
4. **Things made by script although the owner asked for libraries.** No library has Grebe, Stacker and the Glowbug, the Orbit Table, Herald, the Twin's table, or the six buildings to their plans. **Recommendation:** these are made by script, and everything a library does have is downloaded.
5. **A real classroom laptop.** The speed of 60 pictures a second can only be stood in for on the Mac. **Recommendation:** when the kit's first place passes Judgment 1, the owner or a leader opens one test page on a real classroom Windows laptop and says how it runs, before all nineteen places are baked.
6. **The size of the games.** Each game will be about 35 MB of places, against a few hundred kilobytes for an earlier game, and a first wait of up to 8 seconds behind the cover picture. **Recommendation:** accept this as the price of the look, with the still picture shown while a place loads.
7. **The Mac's time.** Nineteen places with up to four light states each are about sixty bakes, one at a time, of roughly twenty minutes each when the card is free, and several hundred stills. **Recommendation:** the Mac is left awake and plugged in while this runs, and the owner says when Blender must not be running.
8. **A copy of the downloads.** The downloads are not in the repository, and a library can take a model away. **Recommendation:** the downloads stay on the Mac in each place's `assets/` folder, and the owner keeps one copy of those folders somewhere else; the game itself does not need them once a place is exported.
9. **NASA's pictures of the real Earth in Orbit Rescue.** The clouds are those of one real day. **Recommendation:** use them, at a smaller size, with no NASA mark and no claim that NASA is connected with the game.
