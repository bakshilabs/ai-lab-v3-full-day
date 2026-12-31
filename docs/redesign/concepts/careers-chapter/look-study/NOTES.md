# Look study for games 19 to 24: blocks with solid colours, or a photorealistic look

Written on 31 December 2026 by the design agent for the look study. The owner asked for both looks to be explored in pictures before the six new games are built. These notes say what the pictures show, what each look would cost, and what I recommend.

**These notes were written before I had seen the pictures.** I wrote the scenes and the picture script, and the main session runs the script. The recommendation at the end is my judgement from the code and from the earlier samples, and it should be checked against the sheet `pictures/compare-1280.jpg` when it exists.

## What the pictures are

Two moments are each drawn in three looks, with the same camera, the same people and the same things.

- **Moment 1** is Edie at the Signal Bench of HealthTech Lab, close up: her arm band, the three pads, the Signal Wall and her mug. The page is `m1.html`.
- **Moment 2** is the Lantern Room of Climate Resilience City by day, a wide view with the Twin on its table, three people and the town in the windows. The page is `m2.html`. Its camera is the camera of the game's own sample page.

The three looks are these.

- **A, blocks and solid colours.** Every thing is a plain box in one flat colour, and shadows have hard edges. The people are made as the people of games 1 to 18 are made: a box for the head, two dark eyes, a mouth and cheeks. In moment 1 everything was built again from boxes. In moment 2 the room that is already built was kept and every surface was turned into one flat colour, and the three people were replaced by the block people of the earlier games.
- **B, as near to real as code alone reaches.** The people have a real person's proportions. Each head is a ball of about nineteen thousand points pushed into the shape of a skull with a brow, eye sockets, a nose, cheeks, lips and a chin. The skin has pores and fine lines, the eyes have an iris, a pupil, a wet surface and lids, and the clothes are woven or knitted cloth. The wood, glass, brass and cloth round them are the detailed materials the builders had already made. No outside model, texture or photograph was used.
- **C, the middle way already built.** This is what the first builders of the new games made without being asked: smooth rounded toy people (HealthTech Lab) or soft block people (Climate Resilience City) with rich materials. It is shown unchanged, apart from being made crisp.

A fourth picture, **D**, is being made in Blender by another builder. The script adds it to the sheet for moment 2 when the file `blender/pictures/lantern-d-1280.jpg` exists.

Two things in the pictures are not alike between the looks, and the reader should know why.

- In look B of moment 1 Edie's arm band is shorter than in A and C. A real forearm is short beside a real head: the toy Edie's forearm is more than twice as long as her head is tall, and a real one is hardly longer than the head. I drew Edie 1.9 times life size so that her face is as large in the picture as the toy's face, and even so the band has about half the room. The eight places and the three pads are therefore smaller and closer together. This is a true cost of realistic proportions and not a fault of the picture.
- In look B of moment 2 the town in the windows is still the block town. Code alone has no real houses, trees or hills to put there. That gap is what picture D is for.

## Why the first samples looked fuzzy

The owner said the first samples "look fuzzy and blurry". The cause was not the shapes or the materials. It was five effects of the shared shell (`careers-chapter/shell/look.js`), which the builders had turned up because the brief asked for a higher level.

1. **Focus blur.** The Signal Bench sample set `blur: 27` with a sharp range of only 0.83 units. Everything behind Edie's arm, and the mug and the jar in front of it, was drawn out of focus. In a film this guides the eye. In a game a child looks wherever they like, and anything soft reads as a fault.
2. **Haze, and its glow towards the sun.** The same sample set `haze: 0.014` with `sunGlow: 0.7`. This lays a pale veil over the whole room and lowers the contrast of every edge.
3. **Bloom.** It was set to 0.5 with a threshold of 1.12, so anything only a little brighter than white, such as a pale sleeve, a cheek in the light or a sheet of paper, was given a soft halo.
4. **Beams of light.** Three beams from the windows at a strength of 0.34 put a bright mist in front of the far half of the room.
5. **Drifting specks.** Two thousand specks, each drawn large and twelve times brighter than white, became soft bright discs once the focus blur and the bloom had passed over them. These are the pale blobs in the first picture of Edie.

Soft reflections in the waxed floor and bench, soft-edged shadows and a dark vignette added a little more softness, but they were not the main cause.

In this study every look is drawn crisp by `crisp.js`: no focus blur, no haze, no beams, no specks, bloom at 0.1 with a threshold of 1.6 so that only real lamps glow, and almost no vignette. Each picture is drawn at 2560 by 1440 and brought down to 1280 by 720, so every edge is clean. The last row of the sheet shows the two built samples as they were first shown, so that the difference can be seen.

**What the shell's defaults should become,** if the owner agrees:

- Focus blur is off, and a level may not turn it on while the child can act. It may be used only in a short scripted moment in which nothing can be pressed, and never above about 6.
- Haze is off indoors. Outdoors it may be used only for things that are truly far away, and never over anything the child reads.
- Bloom is 0.1 with a threshold of 1.6. Only lamps, screens and signal lights glow. Skin, paper and pale cloth never do.
- Beams and specks are off by default. A level may use one beam for one scripted moment.
- The vignette is 0.1 or less.
- Every page is drawn at the screen's full sharpness. I have not checked whether the shell's own passes work at full size inside; that should be checked in the code before the defaults are changed.

## What each look costs across six games and thirty-six levels

These are estimates from the work done so far. They are not measurements.

**A, blocks and solid colours.** This is the cheapest look and the best known. Everything is boxes, the kit of games 1 to 18 already makes them, and a builder can make a new thing in minutes. A person is about forty boxes. Files are tiny, because there are no pictures or models to download: a level is a few tens of kilobytes of code. It runs fast on any computer. Its cost lies elsewhere: small detailed things, such as a sensor pad or a cable, are hard to make readable from boxes alone, and a builder must make them larger than life.

**C, the middle way.** The first samples took one builder most of a working session for each game's shared place, with two rounds of judging. The people are the costly part: Edie alone is about 250 shapes with eyes that turn, lids, brows and a mouth that changes. Each game has between three and six named people, so the six games need perhaps twenty-five people at that level. Files stay small, because every surface is drawn by code. It is slower to draw than A, but the Mac draws it at full speed; the picture script prints the pictures a second for each look.

**B, as near to real as code alone reaches.** One realistic person took me about a third of this study to write, and the result is a still figure. It does not yet blink, turn its eyes, smile, speak or move its fingers convincingly. Giving it a face that moves well is the hard part, and it is weeks of work for one person, not hours. Each new person needs their own face shape, and each must be judged for the uncanny look described below. Across six games I would expect B to cost three to five times what C costs, and most of that would go on faces.

**D, made in Blender.** I have not built this and another builder is making the sample, so what follows is general knowledge and not a measurement. Blender can make real-looking rooms and places, with free textures, skies and lighting from the libraries the owner mentions. There are two ways to use it in a browser game.

- *Pictures made in Blender, used as backgrounds.* The room is drawn once in Blender as a finished picture, and the game lays its people and its pressable things over it. This gives the most real-looking places for the least speed cost. But the camera cannot move, the light cannot change with the child's choices unless each state is drawn again, and every game in games 19 to 24 has places that change (the Twin's water, the reef's silt, the factory's line). Each level would need several pictures of about 300 to 800 kilobytes each.
- *Models made in Blender, drawn live by the game.* The room is sent to the browser as a model with its textures and its light already worked out and stored in pictures. This keeps a moving camera. A room of this kind is commonly between 5 and 30 megabytes, against a few tens of kilobytes now. Thirty-six levels could therefore come to several hundred megabytes, which matters on a school's connection and on Cloudflare, where large files already have to be kept in a separate store. Things that the child changes still have to be lit by the game, and they then look different from the stored light round them unless care is taken.

In both ways the people remain the problem. A real-looking person who moves needs a sculpted model with bones and a face that can be posed. Free ones exist, but they come with their own licences, they rarely match each other, and they bring the uncanny look with them. Every free texture, sky or model must also have its licence recorded, as the sounds already do.

## What each look does for a child of 8 to 12

**Reading faces.** A child reads a face from three things: where the eyes look, the shape of the mouth and the brows. In A these are three or four large flat shapes with strong contrast, and they read from across a room. In C they are large and they also move. In B they are small, as they are on a real person: at the same head size the eyes are about a third as wide as the toy's eyes, and the mouth is a thin line. A realistic face tells a child less at a glance, not more.

**The uncanny look.** A face that is almost real but not quite is felt as wrong, and children are sensitive to it. A figure made in code, with skin that is too even, eyes that do not quite converge and a mouth that does not move with the cheeks, falls in that gap. Block people and toy people do not, because nobody takes them for real.

**Reading evidence.** These six games ask a child to read small things: a bump in a ribbon, a pad at place 5, ten centimetres of water on a model town. In A and C the builders are free to make such things twice their real size, because nothing claims to be real. In B a pad of real size on an arm of real size is a few pixels wide, as moment 1 shows. A realistic look fights the first rule of these games, which is that the evidence must be easy to see.

**Clutter.** Detailed surfaces add small contrasts everywhere: wood grain, weave, pores, reflections. The owner has already said, for every game, that what can be pressed must stand out and clutter must be minimal. Flat colours make that easy, because one yellow thing on plain colours is seen at once. On detailed surfaces the same yellow thing has to compete.

## How each sits beside games 1 to 18

A is the same family as games 1 to 18, and a child who goes from Mars Mayor to Ocean Robotics Lab would know they are in the same world. C is a cousin: the shapes are still simple, but the people have changed from boxes to toys, and it would be noticed. B and D are a different product. If games 19 to 24 were photorealistic, the first nineteen games would look old beside them, and the owner would sooner or later face the question of redoing them.

## The risks

- **B: the uncanny look of near-real people.** This is the largest risk, and code alone cannot remove it.
- **B and D: time for each level.** Every new thing in a level needs a detailed model. A builder can no longer make a prop from five boxes in a few minutes.
- **D: file size and loading.** See above. The games now load almost at once.
- **D: things that change.** Stored light does not follow the child's choices.
- **D: licences.** Every downloaded texture, sky and model needs its licence recorded and checked.
- **C: drift between games.** Three builders made three different kinds of people in the first samples. If C is chosen, one way of making a person must be written down and shared before any level is built.
- **A: small things.** Fine detail does not fit in boxes. The builders must be allowed to use a few round shapes where a thing cannot be read otherwise, such as a dial, a cable or a lens.
- **All looks: softness.** Whichever look is chosen, the crisp settings above should be made the rule.

## My recommendation

I recommend **keeping the block look with solid colours for games 19 to 24, drawn crisp, and raising its level through light, movement and response, and not through realism.** In short this is look A, with three things taken from C.

1. People stay block people, but their faces move as Edie's does: eyes that turn to what happens, lids that blink, brows and a mouth that change. This is what made the toy Edie likeable, and none of it needs round shapes.
2. A few materials may shine where that tells the child what a thing is: glass, water, polished metal, a lit screen. Everything else is one flat colour.
3. Small things that carry evidence may use round shapes and may be larger than life.

My reasons are these. The games are about reading evidence, and flat colours with large simple shapes serve that best. A child reads a block face faster than a real one. It keeps one world across all the games. It is the cheapest to build thirty-six levels in, so the effort can go on what the owner has asked for most often: things that respond, clear targets and less clutter. And it carries no risk of the uncanny look.

I do not recommend B. Code alone does not reach a real-looking person, and the nearer it comes, the more the faults show.

If the owner likes picture D, I would use Blender for one purpose only: **far backgrounds that the child never acts on**, such as the town seen through the Lantern Room's windows, the sea beyond the reef or the Earth below Orbit Rescue. These can be single pictures of modest size, they need no people, and they would give each place a sense of the real world behind the play, while everything the child reads and presses stays in clear blocks. That decision should wait until D can be seen beside A.

## What is not proved

- I have not seen any of these pictures. The scenes passed a check of their grammar only. A scene may fail to open, or a shape may sit in the wrong place, until the script has been run and the pictures looked at.
- The realistic people in look B have never been drawn. Their faces may look worse, or better, than I describe.
- Look A of moment 2 keeps the polished floor and the Twin's own water and land as they are built, because they have shaders of their own.
- The costs in these notes are estimates.
- Movement, sound and how each look feels to play were not studied. Only still pictures were made.
