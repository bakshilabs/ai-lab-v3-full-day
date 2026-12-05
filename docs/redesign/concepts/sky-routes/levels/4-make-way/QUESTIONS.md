# Make Way!: questions for the owner and the lead designer

Each point below is a place where the brief was silent, or where its numbers could not all be met. In each case the builder did the smallest thing and wrote it down here. Nothing here is a design decision that has been settled; each can be changed.

## The table "What to expect" cannot all be met

The model (`model.js`) works out when each of the five crossers meets the emergency line, one by one, so that each meets it at the moment the brief asks. The emergency drone flies at 6 units a second and at 2 units a second when it slows down. With those numbers `node check.mjs` prints the following.

- "No path" takes 11 minutes, with nobody made to wait. The brief wants 13 to 16 minutes. The line is 99.7 units long, which takes 6 minutes with nothing in the way, and the stops the crossers cause add only 5 minutes. No slow speed brings "No path" into its range without also pushing "Narrow path" out of its range, so the slow speed was left at 2.
- "Narrow path" with Taxi 7 clicked takes 10 minutes, with 5 made to wait. This is inside the range.
- "Wide path" with Taxi 7 clicked takes 6 minutes, with 7 made to wait. This is inside the range.
- "Wide path" without clicking Taxi 7 takes 6 minutes, with 6 made to wait. The brief wants 7 to 9 minutes. Under the wide path Taxi 7 crosses the line before the emergency drone gets there, so not clicking it costs nothing. Should Taxi 7 cross later, so that missing it slows the emergency drone?
- "The whole sky" with Taxi 7 clicked takes 7 minutes, with all 24 made to wait. This is inside the range.

Is it acceptable that "No path" takes 11 minutes, or should the line be longer, the crossers more, or the slow speed different?

## The model

- All distances are measured on the ground, in two dimensions, without the height of the craft. When crosser 4 is sent down by hand just before it meets the line, the emergency drone passes 2 units from it on the ground, but by then it is far below. Should the rule "never touches another craft" be measured in three dimensions?
- The minutes are counted until the emergency drone is above the Old Town stop, not until it touches down.
- Seen from straight above, craft at the brief's size overlap one another even when their centres are 4.5 units apart. The sizes in the brief and the gaps between craft do not quite fit together.
- An earlier run opened from the address with `?tried=` is worked out as if Taxi 7 had been clicked.

## The path and its handles

- Each yellow handle sits just outside its edge of the path. "The whole sky" is drawn 40 units to each side of the line. The width snaps to "No path" under 2 units, "Narrow path" under 9.5, "Wide path" under 27.5, and "The whole sky" beyond that.
- A handle can also be clicked, and then a place clicked, as the click alternative to dragging.
- The sign that names the width sits on the south side of the path, 30 per cent of the way along, so that it covers neither the emergency drone nor its line.

## The picture

- The Sky Tower's digital clock cannot be seen from the camera on the hospital roof.
- The craft grow from 1 to 2.5 times their size while the camera rises to the sky screen. Craft that come within 14 units of the roof camera are left out of the picture, so that none flies through it.
- The nurse stands to the left of the emergency drone on the roof, so that she does not hide it.
- The craft fly while the child chooses a path. When "Send the emergency drone" is pressed they glide back to their starting places, so that every flight begins in the same way.
- The small picture of the Old Town green is drawn with a second renderer. The man and his gate are built from the kit's blocks.

## The run

- The "Waiting" sign has a small digital clock picture beside the word. The count "Waiting" shows the craft that are waiting at that moment.
- Only craft that wait in the air carry a "Waiting" sign. Under "The whole sky" the craft come down to wait, and 23 signs covered the picture, so craft that came down have no sign; the count "Waiting" still counts them.
- The yellow handles and the sign that names the width show only while the child chooses a path. During a run and on the result they are hidden, because they cannot be used then and yellow is only for things that can be clicked.
- The emergency drone has a red and white ring under it on the sky screen, so that it can be told from the other craft at a glance. The brief did not say how it should stand out.
- The run being shown again in the list is marked in pale blue, not yellow, because it cannot be clicked.
- A craft that has already come down cannot be clicked, so under "The whole sky" only Taxi 7 can be clicked.
- Under "The whole sky" the craft that came down dim their lights. No other craft dim.
- Florence says one sentence at a time during a run: the latest thing that happened, except that her warning about Taxi 7 comes first while the ring is on. "The flight goes by faster this time." is said only during the first 3 seconds of the second run.
- When the child changes the width, Florence says the fact about that width and then the second paragraph of the instruction again.

## The words

- One minute is written "1 minute".
- Florence's sentences about Taxi 7 are left out after a run with no path, because there is no path for Taxi 7 to leave.
- In "You sent {n} craft down by hand", the number leaves Taxi 7 out.

## The look and feel upgrade (Part B)

- The level passes `traffic: false` to `buildDistrict`. The district's notes do not yet describe a `traffic` option, so the town is built as before; if the option arrives and should be on in this level, that is a one-word change.
- The district has no `ambience` sound yet, so the level plays none. It plays the district's `hum` for the emergency drone during a run, `whoosh` when a craft is sent down, `thud` when a handle is dropped, and the kit's beeps.
- Part B asks for a disturbed place to react (B3.2), for a wrong drop to spring back, for pad lights at the far end, for the drone's shadow to close up on landing and for flags to lift in the closing wave. This level has no place to disturb, no wrong drop, no pads at Old Town, the landing is seen only in the small picture, and the district gives no flags, so those were left out. B4.4 and B5.5 belong to the joined game.
- Slow motion on a close call lasts 0.8 seconds, during which the run moves at 0.4 of its speed, and a second close call within 2 seconds is not slowed. Each close call therefore adds about half a second to a run, which never brings a wait near 12 seconds, so slow motion was kept. A run with "The whole sky" has no close call.
- The emergency drone does not brighten when the pointer is over it; its red and white ring brightens instead, because a brighter drone washed out its red crosses.
- The four moments of wonder are the ones Part B names for Make Way!. The small lights of the dusk sky behind the nurse are 90 points of light above the roofs to the south-west; the sweep starts 12 units out from the Sky Tower so that it does not make a bright spot on the tower; the craft leave the carpet with their trails, but the trails do not visibly curl; the blue light is a soft disc drawn on the roofs under the emergency drone.
- When a picture fades in, the page starts as plain sky blue, so that nothing flashes white.

## The play script

- `play.mjs` holds the level's own clock while it clicks a moving craft, because software drawing in the test browser draws only about one picture a second.
