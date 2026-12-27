# Level 7: the creative activity, "Network Builder" (working name)

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every word a child reads comes from the writer's file; this brief names each by its number in `../../WORDS-NEEDED.md`. The activity's name on its signboard is W9.1. It is designed for about 9 minutes and the child may leave it at any moment. Port 9488.

## What this is, and what it is not

Part 2's approved direction is: "Interplanetary Network Builder. Build and personalise communications facilities on the surface of Mars and position simplified orbital relay satellites; connect remote settlements and research stations. Show coloured animated signals travelling along the routes. Allow switching between the surface view and a wider view of Mars, satellites and Earth. Optional simulated interruption, such as a damaged relay, shows alternate network routes if available; no compulsory objective, score or failure penalty. No text-message composition, open chat or security-bypass instructions. Reuse existing network and signal assets where possible."

This brief carries that out and adds nothing to it. There is no aim, no result, no mark, no tick, dash or cross, no discovery, no question and no sentence that judges what the child built. The discovery glass is hidden. Florence says very little. Nothing the child does here changes the mission's record, the badge, the postcard or the stamp. Every piece comes from `ridge/`; this level draws nothing new except the wide view of the two planets.

It is built inside the shared creative shell that Part 2's stage 2 will add (`docs/redesign/part-2-audit/SHARED-SYSTEMS.md`, section 7), which gives the invitation, undo, the reset with a confirmation, saving after every change, and coming back to it with "Continue Creating". If that shell does not exist when this level is built, the builder builds the stand-in that `BUILDER-RULES.md` section 10 specifies and nothing more.

## Place, camera, time and light

- **A new, empty stretch of the plain at 07:00**, clear morning light, butterscotch sky. It is not the settlement: it is a fresh piece of Mars of the same size, with a ridge, a crater, a canyon and far cliffs, and six small places already standing on it so that there is something to connect: two little settlements of three domes, a greenhouse, a research station by the canyon, an ice well and a landing pad. They cannot be removed, but they can be painted.
- **The surface view.** The camera is on the ridge, a little higher than in Relay Repair, looking over the plain. The child can turn it a quarter-turn left or right with two small still yellow arrow buttons at the bottom corners of the picture, in steps, each step taking one second. It never moves while the child holds anything.
- **The wide view.** Mars as a ball at the left with the child's plain as a bright patch on it, three thin rings round it for orbits (low, middle and high), Earth small and blue at the far right with its own dish, and stars. The child's satellites ride the rings. A digital clock beside Earth shows the delay, 20 minutes each way.
- **The view button** at the top right, below the top strip, switches between the two views in one eased move of a second and a half. It is yellow and still and carries a picture of the view it leads to, and its words are W7.2.
- **The shelf** is a wooden shelf along the bottom of the picture, above the band, 90 pixels tall. In the surface view it holds, on yellow plates 84 pixels apart: a mast, a field dish, a big dish, a sky bowl, a small relay station, the paint brush, the signal pot and the dust cloud. In the wide view it holds: a satellite, the paint brush, the signal pot and the solar flare.

## What the child can do

Each of these is done by dragging from the shelf, or by clicking the thing on the shelf and then clicking the place. Everything answers within a fifth of a second.

1. **Put up a mast, a dish, a sky bowl or a relay station** anywhere on open ground. Up to twelve pieces may stand at once; when the twelfth is placed the shelf's building pieces go grey and flat, and Florence says once that the plain is full (W7.5). A piece is moved by dragging it and removed by dragging it back to the shelf.
2. **Beams join by themselves.** Any two pieces or places that can see each other and are within a mast's reach are joined by a beam at once, and a beam goes dark again when a piece is moved out of reach. A sky bowl joins to any satellite that is over its side of the planet. The child does not draw beams here; in this activity the child shapes the network by where things stand. A pale ring on the ground shows a piece's reach while it is held.
3. **Paint.** The brush opens a small palette beside the shelf: eight colours (none of them the button yellow) and four patterns (plain, stripes, checks, spots). A click on any piece, place or satellite paints it. A mast's lamp takes the colour too.
4. **Choose the signal.** The signal pot opens the same palette and three shapes of bead (round, star, drop). The choice is the look of the next signals sent.
5. **Send a signal.** A click on any place or piece, and then on another, sends a bead in the chosen look from the first to the second along the way with the fewest beams, with its rising pings. If there is no way, the bead travels as far as it can, stops at the last piece, gives a soft fizz and fades; nothing says that this is wrong. A click on a place and then on Earth, in either view, sends a signal to Earth: in the wide view it crosses the gap slowly while the two clocks count, and it takes 20 seconds of the child's time to show the 20 minutes.
6. **Keep signals running.** A double click on a place makes it send a bead to every other place every few seconds until it is double-clicked again, so that the whole network can be watched alive.
7. **Launch a satellite** in the wide view by dragging it onto one of the three rings. Up to five may fly. It then circles, quickly on the low ring and slowly on the high one, and beams appear between it and any sky bowl it can see. A satellite on the high ring can see half the planet and Earth.
8. **The dust cloud and the solar flare** are Part 2's "optional simulated interruption". The dust cloud is dragged onto one mast or dish: that piece goes dark for 20 seconds, with dust swirling round it, and signals find another way if there is one. The solar flare is dragged onto one satellite, which sleeps for 20 seconds. A click on the dark piece wakes it at once. Nothing is lost and nothing is marked.
9. **Undo, and start again.** The shell's undo takes back the last change, as many times as the child likes. The shell's reset clears the child's pieces, paint and satellites, after asking once, and leaves the six places.

## Florence, and the optional idea

- When the activity opens, Florence gives one sentence (W7.1): it must say that this stretch of Mars is the child's to build a network on, in any way they like.
- One small still yellow button in the band, W7.3 (it must say that Florence has an idea to try), gives the optional challenge when it is pressed and never otherwise. The idea (W7.4) is Part 2's: can a signal still reach the research station by the canyon when any one mast is dark? Florence gives the idea once and says no more about it. Nothing checks whether the child did it, and nothing is said if they did.
- When the child is idle for 30 seconds, nothing is said. When the child leaves, Florence says nothing about the network.
- The way out is the round map button in the corner at all times, and the yellow button at the right end of the band (W7.6, it must say that the child has finished building for now), which goes on to the closing.

## Saving

The network is plain data: the pieces with their kinds, places, colours and patterns; the paint on the six places; the satellites with their rings and colours; the signal's look; which places are sending. It is saved under `marssignal.creative.v1` after every change and restored when the child comes back. Replaying the mission does not touch it.

## Which press is the next one

Nothing in this activity has the turning outline except, when it first opens, the mast on the shelf, and that stops for good the first time the child places anything.

## The record

The activity writes nothing to `marssignal.v1` except `{ creative: { opened: true } }`, so that the ridge map can show its signboard as visited. The closing reads none of it.

## Sounds

The morning wind; a piece settling with a soft thump; a beam's rising hum when it joins; the brush's swish; each bead's pings, tuned so that a busy network makes a gentle tune and never a din (no more than eight beads sound at once); the dust's hiss; a satellite's quiet blip as it passes overhead. The eight-bit piece plays softly.

## Names for `?at=`

`open`, `shelf`, `placed-3`, `reach`, `paint`, `signal`, `sent`, `no-way`, `running`, `full`, `wide`, `satellites`, `to-earth`, `dust`, `flare`, `idea`, `reset-ask`, `come-back`.

## What a builder must picture to prove it

At both sizes: the empty plain with its six places and the shelf; a network of twelve pieces in several colours and patterns; a signal part-way along a route; a signal that found no way, to prove that nothing on the screen calls it wrong; the wide view with five satellites, Earth and the clocks; a signal crossing to Earth; a dark mast in its dust with a signal going round it; the palette open; the reset's question; and the same network after leaving and coming back.

## Finished when

- A child who has read nothing can put up a mast and see a beam join within ten seconds of the activity opening.
- Every piece can be placed, moved, painted and removed by drag and by click.
- No screen shows a tick, a dash, a cross, a count, the discovery glass or any sentence about how well the child built.
- Undo, the confirmed reset, saving and coming back all work, and replaying the mission leaves the saved network alone.
- The child cannot type anything, and no message with words is composed anywhere.
- The level runs smoothly with twelve pieces, five satellites and every place sending.

## The three things most likely to go wrong

1. Open play with nothing happening. Make beams join by themselves and let one place already be sending a slow signal to nowhere when the activity opens, so that the first mast the child places catches it.
2. The shelf of eight things reads as a menu. Keep the pieces as small models of themselves standing on their plates, with no words on the shelf at all; each shows its name only under the pointer.
3. The wide view becomes a second game. Keep it to rings, satellites, Earth and the clocks, with the same shelf and the same hand.
