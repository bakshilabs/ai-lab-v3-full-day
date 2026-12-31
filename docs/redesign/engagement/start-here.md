# Start here (Game 0): where it can be more engaging

These are proposals only. No game file was changed. The pictures named below are in `docs/redesign/concepts/start-here/pictures/wrong-1280x720/`, and the code is in `docs/redesign/concepts/start-here/`. In this file "the kit" means `docs/redesign/concepts/level-kit/`. Where a proposal needs a new sentence, the writer supplies it.

## 1. What the game feels like now

It is a gentle five-minute story in one small park, and it explains well why a person has to tell Florence what is missing. The strongest moment is the shadow of the tree sliding over the grass until it covers the patch that Florence predicted, with Gran sitting in it. The wrong choices are the next best thing, because the park acts them out: Gran fans herself in the sun, and cyclists swerve round the bench. The flattest stretch is the opening, where the child presses three buttons in a row before touching anything in the park, and the closing, where three paper lines arrive slowly with nothing to do. In the whole game the child never moves the bench or the swing by hand; every main action is a press on a word or a card.

## 2. Proposals, scene by scene

### The opening (`hello()` and `goal()` in `level.js`)

**1. The bench is unloaded with weight.** The moment is "Build it" (`04-goal-build.jpg`). Now `hopTo()` moves the bench, the swing and the flower bed from the cart to their places in arcs, each with a squash of 16 per cent and the low thud `P.thud()`. Add a ring of eight small dust blocks that spreads from the feet of each thing and fades in half a second, a two-pixel dip of the picture when the heavy bench lands, and a small bounce of the cart as each load leaves it. This is an effect with a very small camera movement. A child enjoys heavy things landing, and this is the first thing that Florence builds for them. The work is small, because it all sits in `hopTo()`. The dip must stay tiny and must be left out when the device asks for less movement.

**2. The cart is something to unload by hand.** The moment is the same (`04-goal-build.jpg`). Now one press on "Build it" does everything, and the child watches. Let the press bring the cart in, and then let the child drag each of the three things from the cart to its ghost outline, or click it to send it there. The thing in hand hangs a little behind the pointer, tips the way it is pulled, and snaps into its outline when it is close. This is an interaction. The child would be doing something with their own hands within the first minute, which the opening lacks. The work is medium: one drag in one scene, with the outlines that `P.outline` already draws. It adds perhaps fifteen seconds to a game of five minutes.

**3. Florence notices the pointer.** The moment is the first screen (`01-hello.jpg`). Now Florence's picture stands or waves, and she waves for 1.8 seconds when she is clicked (`florence()` in `level.js`). Let her turn to face the side the pointer is on, and give a small hop on the first click. This is an animation. It makes her feel like a friend who is looking at the child. The work is small if the sprite is only mirrored, and it risks nothing.

**4. Her plan is drawn, not shown.** The moment is Florence's plan (`03-goal-plan.jpg`). Now the outlines for the things grow into place with `grow()`. Draw each outline as a line that runs round the shape, with a light pencil sound, before the outline fills. This is an effect with a sound. Children like watching a drawing appear, and it says "this is a plan, not yet real" without words. The work is small.

### The outcome (`outcome()`)

**5. The splash is worth seeing.** The moment is the ball going into the pond (`07-ball-in-pond.jpg`). Now `P.drop()` throws a ring of small drops up and two notes play. Add two pale rings that spread over the water, a wet ball that bobs three times and settles low, ducks that paddle quickly away and shake their tails, and a real splash sound in place of the notes. This is an effect with a sound. The mishap is the joke of the scene, and it should land as one. The work is small to medium: the drops are there, and `ring()` in `city-streets/alive/moves.js` already draws a ring on water.

**6. The heat can be seen on the bench.** The moment is Gran on the hot bench (`06-gran-too-hot.jpg`). Now a heat card and her fan show it, with the sun drawn above. Add three wavy lines of warm air over the bench, a glint that travels along the seat, and a quick hop up when she first sits down. This is an effect. The clue is then found by looking at the bench rather than by reading the card. The work is small.

**7. The child can fetch the ball.** The moment is after the splash (`08-why.jpg`). Now the ball stays in the pond while Florence asks why. Let the ball answer a click by rolling along the edge, with a small splash, as a toy. This is an interaction. It gives a curious child something funny to do while the question stands. The work is small. The ball must stay plain, with no outline, because it is not a step of the game.

### Finding the gap (`find()` and `clear()`)

**8. The clue is found by looking, not by a ring alone.** The moment is the clue about Gran (`09-clue.jpg`). Now a ring on Gran is clicked, and the camera glides close. While the pointer moves over the park, let the light follow it as a soft circle, as if the child were holding Florence's magnifying glass, and let the circle brighten when it reaches Gran. This is an interaction with an effect. It turns one click into a short search. The work is medium. It must not dim the rest of the picture so far that a child thinks the page is broken.

**9. The word drops into the gap.** The moment is the sentence with its gap (`10-gap.jpg`). Now a press on a word shows the result in the park at once. Let the chosen word lift, fly in a short arc and click into the gap, which stretches a little to take it, with one wooden click. This is an animation with a sound. The child sees that their word has gone into Florence's sentence, which is the idea of the whole course. The work is medium, and every game with word buttons could use it.

**10. A wrong place sends the bench on a trip.** The moment is the two other words (`11-wrong-sun.jpg`, `13-wrong-gate.jpg`). Now the bench hops to the place, and either the heat card and the fan or two cyclists with two high beeps show what goes wrong. Add skid marks and a wobble of the bench as the cyclists swerve, a real bicycle bell in place of the beeps, and one leaf blown off Gran's hat. When the bench comes back, let it shuffle back rather than hop, as if it were a little embarrassed. This is an animation with sounds. These scenes are already the ones a child will want to see all of, and more comedy rewards trying them. The work is medium. Nobody may look hurt or frightened.

**11. After the right answer, the other two can still be tried.** The moment is the success (`17-right.jpg`). Now a child who chooses the shade first never sees the other two scenes. Offer the two other places as small pictures that can be clicked, and leave "Next" as the outlined button. This is an interaction. It rewards playing about, and it costs a quick child nothing. The work is small, since the scenes exist. It needs one short line from the writer.

### The prediction and the clock

**12. The child turns the sun.** The moment is the clock running from morning to afternoon (`15-predict.jpg`, `16-clock-runs.jpg`). Now the five seconds play by themselves through `tw(5, … P.time …)` with a tick every twelfth. Let the child take hold of the sun and drag it along its arc. The shadow sweeps over the grass as fast as they pull, the digital clock spins with it, and it eases to rest if they let go. When the shadow meets the pale patch, the patch flashes once and the tune plays. This is an interaction. Moving the sun and watching the shadow answer is a wonderful thing to hold, and the child tests Florence's prediction with their own hand. The Power level of Eco Town already does this drag (`s.dragStart` and `s.dragMove` in `levels/power/level.js`). The work is medium. "Show me" should still run the clock alone.

**13. The match is a small event.** The moment is the shadow reaching the patch (`17-right.jpg`). Now the patch fades and `jingle()` plays while Gran waves. Let all sound drop away for the last half second, then let the edge of the patch glow once, a breath of wind go through the tree, a dozen leaves fall, and Gran lean back with a sigh. This is an effect with a sound. A short hush before a success makes the success feel larger. The work is small to medium.

### Choosing the place for the swing (`decide()`)

**14. The two places can be tried before choosing.** The moment is the two picture cards (`18-decide.jpg`). Now the outlines grow by 8 per cent when the pointer is over a card. When the pointer rests on a card, let a pale ghost of the swing stand in that place and sway, with Mina's ghost on it. This is an animation. It makes the choice something to look at in the park and not on a card. The work is small, because the outline is already there.

**15. The swing is pushed by the child.** The moment is Mina on the swing (`19-chosen-room.jpg`). Now the swing rides by itself. Let a click on the swing give it one push. It goes higher, the chains creak, Mina's hair lifts, and it slowly settles again. This is an interaction with a sound. A child will push it ten times, and nothing is lost if they do not. The work is small, because `ride()` already moves the seat. The swing must not carry a yellow ring, because it is only a toy.

### The closing (`closing()`)

**16. The three lines are pinned one by one by the child.** The moment is the closing (`20-closing-1.jpg`). Now three paper lines with photographs arrive by themselves, with waits of 2.6 to 4.2 seconds between them. Let each photograph lie face down on the grass and turn over when it is clicked, with a paper sound, and let it land with a small tilt. This is an interaction. The slowest part of the game becomes three quick surprises, and the child sets the pace. The work is medium.

**17. The park says goodbye.** The moment is the last screen (`21-bye.jpg`). Now a tune plays, and one button opens the mission. Let the family, the ducks and the two cyclists all wave, let the ball roll back to Joss, and let a handful of leaves blow across the picture in the direction of the next town. This is an effect. The introduction should leave a child eager for the first mission. The work is small to medium.

### Sound through the whole game

**18. The park has its own air.** The moment is every scene. Now the piece Summer Park plays quietly from the first press, and nothing in the park itself makes a sound unless something is clicked. Add a very quiet bed of birds and leaves, with ducks to the right, and let the music fall to half while the clock runs. This is sound. A place that can be heard feels real. The work is small; `bed()` in `community-planners/yard/sounds.js` already does this without any files.

## 3. The ten that would change the game most

1. The child turns the sun and tests the prediction (12).
2. The child unloads the cart by hand (2).
3. The three closing photographs are turned over by the child (16).
4. The chosen word flies into the gap (9).
5. The two other places can still be tried after the right answer (11).
6. The hush, the glow and the falling leaves when the shadow matches (13).
7. The swing is pushed by the child (15).
8. The splash with rings, a bobbing ball and hurrying ducks (5).
9. The comedy of the two wrong places (10).
10. Dust and weight when things land (1).

## 4. What would suit a shared piece

- **A landing.** One small helper that squashes a thing, sends dust from its foot and plays a sound for its material would serve this game, Homes and Land in Eco Town, the table in Community Planners and the bus stops in City Streets.
- **A word that flies into its gap.** Every game with word buttons builds its sentence with `sentenceRow()` in the kit, so one change there would reach them all.
- **A thing in the hand.** The same drag, with a lag, a tilt and a snap, is wanted here and in most games.
- **A match or success moment.** A hush, one effect in the scene and then the tune, in that order, could replace the bare tune in many places.
- **Quiet beds of sound** made in the browser, as Community Planners has them.
