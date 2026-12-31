# Notes on carry.js, hand.js, toy.js and lamp.js (batch 0, builder B)

What each file does is said at its top. This page says what the plan left open and what was chosen. The check is `node test-b.mjs`, on the page `test-b.html`, and the contact sheet is `pictures/b-sheet.jpg` (made with `python3 test-b-sheet.py <folder> <sheet>`).

## carry.js

- The point given to `to(p)` is in the object's own parent, as `object.position` is. For the page kind it is the place of the middle of the picture, in page pixels.
- The tilt is at its full when the hand moves at eight of the thing's own widths in a second, so that it does not depend on the scale of the scene. The lean towards a place is added to the tilt.
- Options that the plan does not list: `material` and `burst` for `drop()`; `lift`, the height of a full lift, for the shadow (without it, the thing's own height, or the greatest height it has had); `flat: false`, for places that stand above one another, because the distance to a place is measured along the ground otherwise.
- The shadow is moved only when it has the same parent as the thing. It is made and coloured by the level.
- `drop()` first glides over the place in 0.16 seconds (the plan gives no time for this), and then falls the last 8 per cent. `land()` falls only when `at` is given and the thing is still above it; otherwise the thing is already down, and only the squash and the sound play.
- The squash also widens the thing by 5 per cent. Without a material, wood is taken, or stone for a heavy thing.
- `carryDom` has no shadow, because the plan's interface has none. It uses the page style's own `translate`, `rotate` and `scale`, and leaves `transform` alone. After `drop()` the picture stays where it landed until `stop()`.
- The measured lag at 60 pictures a second is 0.032, 0.062 and 0.152 seconds. It is half a picture less than the plan's 0.04, 0.07 and 0.16, because the hand is read once in each picture.

## hand.js

- Every function also takes `idle`, `autoSec`, `next()`, `onHint(k)` and `sound`. The plan names `idle` for `hold` only, and `onHint` without a place in the interface, but part 2 has a do-nothing path for pulls and turns too, and automatic plays that last longer than 0.6 seconds (the sun in Start Here, the landing in Mars Landing).
- The second value given to `onProgress` and `onAngle` is `{ held, shake }`. The level draws the tremble, because the piece does not own the handle. `held` tells the child's own movement from a coast (Smart Port asks for this).
- The pull follows the plan's rule, so the pointer travels 1.39 times the line to reach the very end. With `enough: 1` the handle stays where it is let go (option `stay`), because Start Here asks for that, although the general rule says that it springs back.
- A pull that reaches the very end finishes while it is still held.
- With notches the lever goes on working after each move, and a plain click takes it to the next notch and round to the first. `at` gives the notch it starts from.
- The ticks of a pull use `ratchet`, quietly. The plan names no sound for them.
- Angles are 0 at the top and grow clockwise. The settling after a drag may go either way round, whichever is shorter.
- With `turns`, small circles count wherever they are drawn. In one press, going back takes nothing away. A second go in the other direction also counts, so that nobody can be stuck.
- `turn` by a click takes 0.5 seconds for each turn (at least 0.4), or 0.3 seconds to the next stop. The plan gives no time.
- `rub` starts on a press anywhere on `view`, and marks only once the hand has moved, so that a plain click still reaches the level.
- After a real drag or a long press, the click that the page would send is stopped, so that a level does not take the same action twice. If a level has its own click on the handle, give `click: false`.

## toy.js

- `respond()` also takes `at` (the point under the pointer), `camera` (to work out 2 pixels) and `pivot`. Without `at` a plant leans to the right, and a person hops without turning the head.
- The strong answer is 1.6 times the plain one, and has a larger burst where there is one. The plan gives no number.
- A lamp or a head is found as `object.userData.lamp` or `.head`, or as a child with that name.
- Under less movement, glass and water give only their sound (with the four small drops that burst.js allows), and a weightless thing does not drift.

## lamp.js

- `lamp()` puts its light into the scene at once, with no strength, because a new light makes three.js build all materials again. Make it while the level loads.
- A thing glints when the light comes within three quarters of `radius` of it, and can glint again once the light has gone past 1.1 times `radius`.
- Glints that come at the same moment share one `plink`.
- The 35 per cent limit is for the level to keep. Nothing in the piece lowers a light.

## What a person must still judge

The feel of the lag and of the heavier pull, the tremble, all the sounds, and how the lamp follows. The pictures of short movements were taken with the pieces slowed by `setSpeed`, because one picture takes this machine about half a second.
