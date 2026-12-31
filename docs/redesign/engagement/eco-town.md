# Eco Town (game 1): where it can be more engaging

These are proposals only. No game file was changed. The owner has allowed only two kinds of change inside the levels of the live Eco Town so far (31 December 2026), so everything below that touches a level needs the owner's word first. The pictures named below are in `docs/redesign/concepts/game/pictures/small-faults-site/1280/`. The levels' code is in `docs/redesign/concepts/levels/`, the Homes level is in `docs/redesign/concepts/trial/`, and the map, the ending and the creative play are in `docs/redesign/concepts/game/`. "The kit" means `docs/redesign/concepts/level-kit/`. Where a proposal needs a new sentence, the writer supplies it.

## 1. What the game feels like now

Each level has its own place and weather, and each test is a real event: a storm, a shopping morning, a freezing night, a winter market, a moonlit town, a school bell. The strongest moment is in Power, where the child drags the sun across the sky and beads of light fly to homes and into the battery. Drawing the paths in Getting around and opening the front of the home are close behind. The flattest moments are the many single clicks on a yellow shape that is then simply there, in Homes and Food above all, and the notice board and questions at the end. The biggest lack is in sound: almost every action in the kit plays one recorded note at a different pitch (`beep()` in `level-kit/sound.js`), so mud, brick, timber, water and light all sound the same.

## 2. Proposals, level by level

### Every level

**1. Materials have sounds.** The moment is every action in every level, for example `3-homes/15-build-ground-walls.jpg`. Now the kit has three recordings (`note.mp3`, `ding.mp3` and `jingle.mp3`), and `beep()` changes the pitch of the first. Only Land has its own thud, splash and hiss, in `levels/land/sound.js`. Add a small set of sounds for wood, brick, soil, paving stone, water, cloth, metal and paper, made in the browser as `community-planners/yard/sounds.js` already makes its own, with a small random change of pitch each time. This is sound. A thing that sounds like what it is feels real in the hand. The work is medium once, and then small in each level. The volume must stay low for a room of thirty laptops.

**2. The yellow place answers before the click.** The moment is any yellow place, for example `1-land/18-break-home-2.jpg`. Now `hitBox()` in `level-kit/stage.js` only changes the pointer to a hand and tells the ring (`lure`) that it is near. While the pointer is over a place, show a pale copy of the thing that would go there, standing a little above the ground and rocking gently. This is an animation. The child sees the result before choosing and sweeps the pointer about to try places. The work is medium in the kit and small in each level. It must be a pale copy and not another yellow shape.

**3. The test button builds up.** The moment is the press on the test button, for example `1-land/04-plans.jpg`. Now the test begins with a camera move and a sentence. In the second before the event, let the music drop away, the light change by a shade, the people in the picture all turn to look the same way, and one sound arrive: far thunder, a shutter bolt, a kettle in the cold night. This is a camera and sound change. Waiting for something is half the fun of it. The work is medium, because `game/music.js` needs a way to go quiet that does not stop all sound (`hush()` now suspends everything).

**4. Second tries show the first one faintly.** The moment is the second plan in the town, for example `3-homes/41-what-changed.jpg`. Now the first result is kept as a small picture while Florence asks what changed. Let the child press and hold that small picture to see the first town over the second, and let go to come back. This is an interaction. Flipping between two versions of one place is absorbing, and it answers Florence's question by looking. The work is medium. It must stay optional.

### Land

**5. The storm hits the water.** The moment is the height of the storm (`1-land/06-test-rain.jpg`). Now 520 drops fall, the river rises past three stripes on its post, and the river itself is a flat surface with white dashes. Add small white rings where drops meet the water, a line of foam against the bank and the posts, and brown swirls below the place where the bank breaks. This is an effect. The storm is the whole evidence of the level, and the river should look dangerous rather than only high. The work is medium: one layer of rings that is moved about.

**6. One flash of lightning before the thunder.** The moment is just after `1-land/05-test-clouds.jpg`. Now `rumble()` plays twice with no light. Brighten the sky for a tenth of a second, once in each storm, about a second before each rumble. This is an effect. Children count the seconds between the flash and the thunder. The work is small. It must be a single soft flash and never a flicker, and it should be left out when the device asks for less movement.

**7. The bank falls with weight.** The moment is the bank breaking (`1-land/08-test-bank.jpg`). Now columns of earth drop one after another through `fall()` with a thud and a splash, and one hut tips. Add a crack that runs along the grass half a second before the first column goes, clods that jump out when each column lands, a wave that travels from it across the river, and a camera shake of three pixels on the first and last fall. This is an effect with a camera movement. It is the most dramatic event in the game and deserves a warning, a fall and an after-effect. The work is medium.

**8. The child's homes land and settle.** The moment is placing a home (`1-land/18-break-home-2.jpg`). Now `put()` makes the home pop up in 0.45 seconds, and four red pegs appear at once with a chime or a low note. Let the home come down from above, squash by a tenth, puff dust from its four corners, and then let the four pegs be knocked in one after another with four taps. This is an animation with sounds. Each home becomes a small satisfying event, and there are six of them. The work is small to medium.

**9. A home can be picked up and moved.** The moment is taking a home back (`1-land/19-break-home-taken-back.jpg`). Now a click makes the home vanish (`takeBack()`), and the child then clicks another place. Let the child drag a standing home. It lifts off its pegs, swings a little, the family inside look out of the window, and it settles where it is let go. This is an interaction. Arranging a village by hand invites one more try. The work is medium. A click should still take the home back, as now.

**10. The neighbour shows the mud.** The moment is a home in the low place (`1-land/18-break-home-2.jpg`). Now a sign says how high the mud came. Let the neighbour lift one boot out of the ground with a squelch, and let a brown line glow across the front of the home at the height of the mud. This is an animation with a sound. The reason is then seen on the home itself, and it is funny. The work is small.

**11. The flag flies.** The moment is the flag of the town green (`1-land/23-break-green.jpg`). Now the flag is a still block that changes colour. Let it run up the pole when it is placed, wave like cloth, stream hard during the storm and hang wet afterwards. This is an animation. It is the first thing that belongs to the child's own town. The work is small. School already has cloth that moves in `blow()`.

### Getting around

**12. Paving goes down with a rhythm.** The moment is drawing the path (`2-getting-around/21-play-first-drag.jpg`). Now `s.pen.move()` lays squares as the pointer passes, each with a note out of five pitches and petals beside the trees. Let each stone drop from a hand's height, squash and tilt a little before it sits flat, and let the stones run a rising scale while the child keeps drawing, ending on the home note when a home is joined. This is an animation with sound. Drawing one long path without lifting the hand becomes a pleasure in itself. The work is small: one short movement in `act()` and one counter for the pitch.

**13. A joined home celebrates along the path.** The moment is a home being joined (`2-getting-around/21-play-first-drag.jpg`). Now the gate opens, the family sets off, and two notes play (`react()` in `place.js`). Add a wave of light that runs along the new path from the shops to the gate, stone after stone, and then the gate swings and the family skip the first three steps. This is an effect. The child sees their path working from end to end. The work is small to medium. The wave must not be yellow, because the yellow squares are the ones to press.

**14. The car that comes out tells its story.** The moment is a path that is too long. Now the car appears outside the home with a low rough note. Let it cough twice, puff grey and rock on its wheels while Gran looks from the car to the path. When the child shortens the path, let the car reverse into its place and its lights go out. This is an animation. The wrong result is comic, and undoing it is satisfying. The work is medium.

**15. The child takes the postcard by hand.** The moment is the postcard of each morning (`2-getting-around/11-test-1-postcard.jpg`). Now one press on "Take the postcard" flashes and the card goes to the tray. Let the pointer carry a viewfinder frame over the picture, let the child choose what to catch, and let the picture shrink, turn and drop into the tray with a paper sound. This is an interaction. Each child's three postcards would then be their own. The work is medium. The three pictures must still show enough of the street to compare, so the frame should cover most of it.

### Homes

**16. The materials are made by the child.** The moment is the saw and the kiln (`3-homes/05-test-materials-1.jpg`). Now the log, the saw, the clay and the carts move by themselves while two meters fill (`s.run` in `trial.js`). Let the child hold the button down to run the saw. The blade speeds up, sawdust streams out to the side, and the boards drop on the cart one by one. Letting go slows it. Then the same press fires the kiln, its mouth glows brighter, and its chimney thickens while the meter climbs. This is an interaction with effects. The meter is then something the child caused, and the difference between the two is felt. The work is medium to large. Any words on the meter stay as the owner set them.

**17. Walls and floors arrive with weight.** The moment is building the storeys (`3-homes/15-build-ground-walls.jpg`, `20-build-floor-1.jpg`). Now `rise()` grows a wall upwards, and a floor slides down three units with one low note at the start. Let a frame be tilted up from the ground on ropes, as builders really do it, and drop the last little way with a wooden knock. Let each floor swing a hand's breadth on its ropes, land with a thud, shake dust from its edge and make the family below look up. This is an animation with sounds. There are about fourteen parts to place, and at present each one feels the same. The work is medium.

**18. Insulation is pushed in.** The moment is filling the walls (`3-homes/16-build-ground-insulation-1.jpg`). Now one click fills one wall and one person stops shivering. Let the child sweep the pointer along the wall with the button held, so that soft tufts puff out and fill the frame under the hand, with a muffled sound. The snowflake above the person melts as the wall fills. This is an interaction. Filling a shape by sweeping is one of the most satisfying things a mouse can do. The work is medium.

**19. The warm air is a creature of the house.** The moment is the heat rising through the home (`3-homes/22-build-floor-2.jpg`). Now a pale orange column rises as far as the next open top. Let it look for gaps: it curls towards a wall with no insulation, slips out as wisps, and is held back when the wall is filled, spreading into the room so that the family stretch and take off a scarf. This is an effect. Heat escaping is the idea of the level, and it should be something to chase. The work is medium.

**20. The roof lands as the high point.** The moment is lowering the roof (`3-homes/28-build-roof.jpg`). Now it comes down on ropes in 1.3 seconds with one long low note. Let the ropes creak, let the roof hang for a moment just above the walls, and then drop it with a deep thud, a ring of dust, a shiver of the whole house, birds leaving the trees and the family throwing up their arms. This is an animation with sound and a small camera shake. A house with its roof on is finished, and the child should feel it. The work is small to medium.

**21. The front wall is pulled open.** The moment is the dollhouse opening (`3-homes/33-home-opening.jpg`). Now a click opens the front, paper falls over the roof and the camera tours the rooms. Let the child drag the front wall open like a door, with light spilling out through the gap as it widens. After the tour, let every piece of furniture answer: lamps switch, the kettle steams, a bed bounces. This is an interaction. This is the best reward in the level, and opening it by hand makes it the child's. The work is medium, because `hm.setOpen(k)` already takes any amount between shut and open.

**22. Frost spreads on the cold home.** The moment is the cold night (`3-homes/08-test-night.jpg`). Now snow falls, and a sun or a snowflake shows how each home feels. Let frost grow across the windows of the home with no insulation, let icicles lengthen on its gutter, and let the windows of the warm home mist over so that somebody inside draws a smile in the mist. This is an effect. The difference shows on the houses before any mark appears. The work is medium.

### Food

**23. The water is poured.** The moment is watering the garden or filling the tank (`4-food/26-break-a-doing.jpg`). Now `tapOne()` waits for one click on the barrel, the tank or the switch, and then the water runs. In the garden, let the child hold the watering can and move it over the beds. The drops fall under the pointer, the soil darkens where it is wet, and each plant perks up as it drinks. In the indoor farm, let the child turn the tap and see the blue water run along each shelf in turn. This is an interaction with an effect. Watering is a favourite toy in every farming game, because the plants thank you at once. The work is medium for each plan.

**24. Plants stretch, and do not only appear.** The moment is the food growing (`4-food/29-break-ripe.jpg`). Now a plant is scaled up in steps. Let each one wobble as it grows, open its leaves one after another with small pops, and turn its fruit from green to its own colour, a wave travelling from the first bed to the last. This is an animation with sounds. The wave shows that all of it is the child's crop. The work is small.

**25. Picking has a tug.** The moment is picking (`4-food/30-break-picking.jpg`). Now a click sends a small cube in an arc to the crate (`fly()`). Let the pointer pull the fruit: the stem stretches, it comes away with a pop, the plant springs back, and the fruit follows the hand until it is dropped in the crate, where the pile grows and settles. A quick sweep over a bed should pick everything on it. This is an interaction. Stretch and release is a small delight that bears repeating. The work is medium. A click must still work for a child who does not drag.

**26. The harvester is driven.** The moment is the big farm's harvest. Now one click makes the harvester cross the field by itself. Let the child drag it along the rows, with chaff blowing out behind it, a short trail of cut stalks, and an engine that deepens as it works. This is an interaction. It is the one big machine in the level. The work is medium. The field must still be shown honestly as big and far away.

**27. The delivery meets the market.** The moment is the delivery (`4-food/32-break-delivery.jpg`). Now the handcart, bicycle or lorry runs to the market and boxes appear. Let the family run to meet it, let each crate be tipped so that the food rolls on to the stall, and let the first person take a bite with a crunch. In winter let their breath show. This is an animation with sounds. The food's journey is the point of the level, and a bite is its natural end. The work is medium.

### Power

**28. The sun and the moon have weight.** The moment is dragging the sun (`5-power/30-day-1-dragging.jpg`). Now `s.dragMove()` follows the pointer along the arc and springs back when it is let go too early. Add a short trail of light, long shadows that swing across the hill as it moves, birds that rise at dawn, and a soft warm chord that climbs with it. Let the moon be cooler, slower and accompanied by crickets. This is an effect with sound. This is the best action in the game, and a little more answer makes it unforgettable. The work is small to medium.

**29. Every home wakes up in its own way.** The moment is the beads arriving (`5-power/38-day-5-sent.jpg`). Now a bead flies over, the window lights and somebody waves. Let each home do one thing of its own when its light comes on: a cat jumps on the sill, music plays, two shadows dance, someone reads. This is an animation. Six homes make six small discoveries. The work is medium.

**30. The battery fills like a jar.** The moment is saving spare power (`5-power/29-day-1-saved.jpg`). Now cells light one by one with rising notes. Let each bead fall into the glass, bounce and settle on the others, let the whole battery hum a little lower as it fills, and let it breathe slowly at night. This is an effect with sound. Saving something for later should feel like filling a jar. The work is small to medium.

**31. The turbine is given its first push.** The moment is placing a turbine (`5-power/20-place-turbines.jpg`). Now it pops up and turns. Let it stand still until the child flicks its blades with the pointer, after which it turns faster and faster until the wind keeps it going, and its wire glows down to the town. This is an interaction. A flick with a mouse has a lovely follow-through. The work is medium. If the child does not flick it, the wind should start it after three seconds.

### School

**32. The walking bus gathers a tune.** The moment is each friend joining (`6-school/17-bus-joined-1.jpg`). Now each friend has a hop, a spin and one note of a scale. Let each friend bring one layer of the music: footsteps, then a hum, a clap, a whistle, and so on until the whole line walks in time. This is sound with a small animation. Six children together sound better than one, which is the point of the level. The work is medium, because the layers must be made in the browser or supplied by the owner.

**33. Leaves are kicked.** The moment is walking through the autumn leaves (`6-school/17-bus-joined-1.jpg`). Now leaves fall and lie. When the pointer sweeps over a pile, let it burst up and flutter down, and let the children in the line kick through it and jump the puddles. This is an interaction. The walk has stretches with nothing to do, and this fills them with play. The work is small to medium.

**34. The bell rope pulls back.** The moment is the rope (`6-school/38-bus-rope-pull.jpg`). Now the child drags the rope down, the bell rings, and rings of sound spread over the town. Let the rope resist, let it stretch and spring back so that the hand feels the weight, let each pull ring higher and wider than the last, and let shutters across the town rattle and pigeons take off. A steady rhythm of three pulls should make the whole roof shake. This is an interaction with an effect. A big bell on a rope is a toy that a child will not leave alone. The work is small to medium. After the first ring the level must move on by a button and not require more.

### The map and the ending

**35. The new place grows piece by piece.** The moment is the return to the town after a level (`1-town-after.jpg`). Now the plot vanishes, dust rises, the place stretches up in 1.3 seconds and a chime plays (`s.build()` in `town.js`). Let it go up in four beats, one for each stage of what the child did in the level, for example foundation, walls, roof and flag, with four sounds and then the chime. Then let the family run to it and one window light up. This is an animation. It happens six times, and it is the main reward of the hour. The work is medium.

**36. Evening lights are switched on by the child.** The moment is the finished town at dusk (`20-evening.jpg`). Now the town is lit already, `chime()` plays and the camera comes down. Let the town begin dark, and let the pointer light each window it passes over. A bead of light travels along the path to the next place, and when all six are lit the lanterns come on together, music swells and fireflies rise. This is an interaction with an effect. The child ends the hour by bringing their own town to life. The work is medium. `s.flash()` already finds every window. A button should light everything for a child who does not want to do it.

**37. The notice board becomes the town.** The moment is the Mission Debrief (`30-debrief.jpg`). Now small pictures on a board can be pressed to see them large. When the pointer rests on a picture, let the camera behind the board turn to that place and let its windows flash, so that the board points at the real town. This is a camera move. It breaks up the longest stretch of reading. The work is medium.

**38. The postcard is posted.** The moment is the postcard and badge (`50-postcard.jpg`). Now both simply appear on a white sheet, and only the stamp, if there is one, lands with a thud (`reveal()` in `explorer/reveal.js`). Let the picture of the child's town develop out of white like an instant photograph, let the badge spin down like a coin and settle with a ringing wobble, and let the stamp leave a small spatter of ink and make the card jump. This is an effect with sounds. This is the prize for an hour's work. The work is medium, and because the file is shared it would reach every game.

**39. In the creative town, things meet.** The moment is making the town your own (`20-three-trees.jpg`). Now visitors come when certain things are placed, each with a sound and a hop (`creative/world.js`). Let the visitors notice each other: the frog jumps in when the ducks pass, the rabbit runs to new flowers, the owl turns its head to the lantern. This is an animation. Finding which things bring which friends is a reason to go on making. The work is medium. No list of what is still missing should be shown, because that would turn a toy into a task.

### The scenery in every level

**40. The scenery answers, as it does in City Streets.** The moment is the first screen of a level, for example `1-land/01-job.jpg`. Now a few chosen things are toys, such as the frog, the duck and the rabbit in Land and the kite and the snowman in Power, and the rest of the picture is still. I clicked the trees, the bank and the river on the first screen of Land, and I saw nothing answer. Bring over the toy movements and sounds of City Streets (`city-streets/alive/moves.js` and `alive/sounds.js`), so that trees sway and drop a leaf, the river splashes and birds fly up. This is an interaction with sound. A child who tries the picture before pressing "Start" is rewarded at once, and the owner asked for this on 7 December in every game. The work is medium for each level. The toys must not look like buttons.

## 3. The ten that would change the game most

1. The postcard, badge and stamp as a true reward (38), because every game would gain from it.
2. Materials that sound like themselves (1).
3. Walls, floors and the roof that land with weight in Homes (17 and 20 together).
4. The child lights the finished town at dusk (36).
5. The watering can and the sweep of picking in Food (23 and 25 together).
6. Paving that drops in with a rising scale (12), which is small work for a large gain.
7. The pale copy under the pointer before a thing is placed (2).
8. The storm with rings, foam, one flash and a warning crack (5, 6 and 7 together).
9. Insulation that is swept into the wall (18).
10. The four-beat building of each place on the map (35).

## 4. What would suit a shared piece

- **The reward screen** in `explorer/reveal.js`: the developing picture, the badge that settles like a coin and the stamp with ink.
- **A landing helper**: a squash, dust from the corners and a sound for the material. `dust()` in `kit-v2.js` and the petals in Getting around are two beginnings that only their own files use.
- **A set of material sounds**, joined from `community-planners/yard/sounds.js` and `levels/land/sound.js`.
- **A thing in the hand**: a pale copy under the pointer, a lag and tilt while it is carried, and a snap when it is close.
- **A hush before a test**: the music falls and comes back, which needs one new function in `game/music.js`.
- **Water and weather**: rings, foam, rain that splashes and a single soft flash.
- **A stroke tool**: hold and sweep to fill, water, pick or light, with a click as the plain way to do the same.
