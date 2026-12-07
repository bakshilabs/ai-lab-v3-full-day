# Questions for the director

The builder followed `../ALIVE-PLAN.md`. Where the plan was silent, or could not be built exactly as written, the builder chose the smallest thing that keeps to its intent. Each such choice is listed here, so that the director can confirm it or ask for a change.

## Choices made while building

1. **Page toys move by a short Web Animation, not by a CSS class.** The plan describes the movements of labels, panels and Florence but not how they are played. Setting a CSS animation on those elements would replace the animations that the kit already gives them: the result cards fade in with their own animation, and the tappable signs nod with theirs. Replacing either would replay a card's fade or stop a sign's nod. The builder therefore plays each page toy's movement as a Web Animation that uses only `rotate` and `translate`, which leaves the kit's own animations alone and ends exactly at rest. The wordless nod of the yellow buttons is still the CSS class `alive-look`, as the plan says.

2. **The toys have their own sound context, and share only the start rule.** The plan asks the toys to share the page's one audio context or start rule with the music. The kit's sound and the music each keep their audio context private, and in the joined game the music plays in the outer page while each part runs in its own frame, so no context can be shared without changing the kit or the music. The module makes its own context only after the child's first press (in the part's page, or in the outer page of the joined game), and never plays anything before that. The toys use the loudness the plan sets (the recorded note at 0.20, where the kit plays it at 0.45, and the browser tones at a peak of 0.035), and hover sounds are quieter again. One number, `LEVEL.hover` in `sounds.js`, sets how loud a hover is; `LEVEL.toys` sets all of them.

3. **The district does not import the module.** The two additions to `district/district.js` write the tag directly with a three-line local helper, so that a part which has not yet been tagged does not switch the module on just because it builds the district.

4. **Things the district already builds as one group are tagged as that group.** The plan lists the terraces of homes, the school, the hospital, the depot, the Eco Town homes, the bridge, the bandstand, the park gate and every tree among the things to record in `things`. The district already builds each of these as one group (each home is its own group, and so is each tree), so the builder tagged those groups directly. Each home therefore reacts on its own rather than as a whole terrace, and every tree is a toy, wherever it stands. Only the things that really are loose blocks are recorded in `things`: the tall blocks, the office towers, the hedge (as its four sides), the two planters, the far hills, the charging posts, the school's roof bell, the river and the pond.

5. **An entry in `things` may lie inside a group.** The school's roof bell sits inside the school's group, so its entry carries the group it belongs to, and its blocks are collected only from that group. For the same reason the blocks of any recorded thing are collected only from the group that holds its empty tagged group, not from the whole scene.

6. **The tall blocks over the northern shops include the ground floor behind the shops.** That ground floor is a loose block under each tall block, and it has no thing of its own in the plan. Its tall block's box is drawn down to the ground so that the two move together.

7. **The bird is drawn larger when it is far away.** At the scale of the plan the bird that flies out of a tree in the distance was smaller than a pixel. Its size grows with the distance from the camera, up to three times.

8. **The hover movements that the plan does not give.** The plan gives the hover of some kinds as "a small shake", "a small swing" or "half a hop" without figures. The builder used half the click's amount over about two thirds of its time.

9. **A click on the ground puts its ring on the real surface.** Where the ground is raised (the hospital's rise, a pavement, a table top in a later part), the ring is placed where the click meets that surface, and otherwise on the plane at the part's `cur.aliveGround` height (0.1 by default).

10. **Water ripples again on hover at most every half second,** and only after the pointer has moved, so that resting the pointer on the river does not repeat endlessly.

11. **The opening's own props built as loose blocks** (the walking-figure sign and its post, the school's bell tower, the shop's boxes, the park bench, the bin, and the signpost to the school) are tagged with the same kind of empty group as the district's things. `district-things.js` gives a small helper, `looseThing`, for this.

12. **The scan holds a reaction in the middle to take its picture.** Software drawing in this container makes only a few pictures a second, so a reaction of half a second may not appear in a screenshot at all. In scan mode only, `aliveScan.freeze(share)` holds every reaction and every page animation at that share of its length while the picture is taken, and then lets them finish. "Measurably moved" is recorded when the module has really turned or lifted the thing's wrapper during the reaction.

## Questions

1. **The parked bus in the view from the bridge.** In that view the family's bus is mostly below the edge of the picture, so the bus itself can hardly be reached; the family on its top deck can. Should the bus answer when the child clicks the yellow rails that are still in view? At present the rails belong to the bus only where the family is not in front of them.

2. **The far hills are toys, but they are rarely reachable.** In most views of the opening the hills are behind the buildings or in the haze. They are tagged as the plan says. Nothing more is needed unless the director wants the sky behind them to keep its puff instead.
