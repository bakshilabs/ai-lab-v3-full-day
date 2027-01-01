# The joined game: questions from the builder

`PROUD-PLAN.md`, section 3, answered these on 24 December 2026, and points 1, 2 and 7 were then built. They stay here as a record.

Each point says what the plan left open or what did not come out, and what was done for now.

1. **Florence's words in the base view** are the sentences of the Mission Debrief's cards, made from the child's own record. When only the opening is finished she says W4, and after the closing she says W253. No sentence was written for the base view itself.
2. **Plates without a name.** The flagpole (which opens the choice of the stripe and the flag again) and the backup (which opens the choice of the backup again) show no name when the mouse is over them, because no words exist for them.
3. **Wrong Brain and Fault Chase** are both in the Control Room. Its plate opens Fault Chase after Wrong Brain is finished, and a small plate beside it opens Wrong Brain again.
4. **The studio and the closing** both open after The Night Fault, in either order. The turning outline is on the studio first, as the order of the parts has it.
5. **The end of the closing** goes to the map of Mars. When the child opens the game again after that, the three choices stand in front of the base.
6. **The haze of the title** has straight edges with bare stripes between them. It is drawn by `../../world/mars/arrive3.js`, which belongs to the map and was not changed.
7. **The words that are still missing** are in `NEW-WORDS.md`. Only W300 shows as a number in square brackets. The others have a written sentence standing in for them.

# The engagement round: points where the plan did not fit

These come from `docs/redesign/engagement/BUILD-PLAN.md`, sections 2.15 and 2.19, built on 1 January 2027. Each point says what was done for now. What was built and how it was checked is in `ENGAGE-NOTES.md`.

8. **The music in the six levels cannot be heard yet.** The plan gives the rooms the mood `low`, and the storm the mood `thin` with a pulse, a silence and then the full piece. `DIRECTION.md`, section 10, says that no music plays in the levels, where the chord of the base takes its place, and the game stops the piece there (`want()` in `game.js`). That rule was left as it is. Every level sends the moods of the plan, so they will be heard as soon as the rule is changed. Until then the quiet after the storm is the quiet of the storm's own hiss and of the base's hum. Should the piece play in the levels?
9. **No room trembled in the storm before.** The plan says that a mended room stops trembling. A very small tremble, of one or two pixels, was therefore added to the three rooms whose systems are not mended, and it stops as each one is mended. The yellow rings do not move with the rooms. Nothing trembles when less movement is asked for.
10. **The stamp in Fault Chase is not a thing of the scene.** The shared landing works only for things in the 3D scene, and the stamp is drawn on the page. The stamp rises 20 pixels, comes down in a tenth of a second and is squashed by a tenth, in the same times as the shared landing, with the level's own stamp sound.
11. **A burst on the page has no direction.** The dust of a stroke on the sensor's glass should fly the way the stroke goes. The shared burst on the page flies out evenly, so each burst is placed a little ahead of the hand, in the direction of the stroke.
12. **Landings are silent pieces with the level's own sound.** The plan asks for the shared landing with the existing clip sound. The shared landing would play its own sound as well, so it is given no material, and the clip, the drop and the stamp are heard once.
13. **The rooms are darker before the wave.** After the third system is mended the lamps fall to a fifth of their strength during the silence, so that the wave of light can be seen. Before, they flickered at a little over half strength. The plan gives no figure for it.
14. **The bead of light in the last repair.** In the storm the bead runs only in the room that the child is looking at. When the third system is mended the base comes into view at once, so that last bead is cut short by the view of the base.
