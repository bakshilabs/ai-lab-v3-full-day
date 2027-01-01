# Smart Port: questions from the engagement round (1 January 2027)

These are the points where section 2.10 or 2.19 of `docs/redesign/engagement/BUILD-PLAN.md` did not fit the game as it is. In each one the nearest thing the plan clearly intends was built, and the point is for the design agent. The older questions of this game are in `../QUESTIONS.md` and keep their numbers.

1. **SP-2, turning the box.** The plan names the shared piece `turn()` with `coast: 90`. That piece measures the angle of the pointer round a centre on the screen, as for a wheel, but the child turns this box by dragging sideways across it. The sideways drag was kept, and the same rules were applied to it: the box goes on by its own weight for at most a quarter turn after a quick drag, and it rests on the nearest side within half a second with a creak.

2. **SP-3, the size of the round picture.** Twice its size would be 440 pixels. In the window of 1280 by 720 the canisters in the rack begin below that height, so a circle of 440 pixels would cover their caps. The circle grows to about 400 pixels, which is as large as it can be without covering a canister or a flag. When an agent's note opens under it, the circle first shrinks to about 330 pixels to make room. When the medicine is late, all eight canisters and their notes are already on the page, and the circle is about 300 pixels.

3. **SP-3, an agent settling something during the medicine's picture.** In the third hour Tally swaps two boxes five minutes after the medicine arrives on time. When the medicine is late, Rumble lets a lorry load in the same minute as it arrives. Before this round that event took the round picture away from the hospital after less than two seconds, which would have cut off the lighting of the windows. The hospital now keeps its 4.5 seconds, and the agent's note, canister and sentence come at the same moment as before without their own round picture. When the kind of event is set to "Ask me first", the child's question comes at once and takes the round picture, as before.

4. **SP-4, how often the gust is heard.** The plan asks for a run of drops every half second and a whoosh at half loudness with each gust. Every half second the whoosh would be one long noise, so it is played with every fourth run of drops, which is every two seconds. The drops themselves come every half second. The shared burst `drops` takes the light of the scene and was almost invisible against the evening, so the drops are made with the shared `sparks`, which need no light, in pale blue.

5. **SP-5, the opening: the beam while Atlas is working.** The level teaches that Atlas works only where the light is. If the beam followed the pointer away while Atlas had a box in its arms, the picture would show it working in the dark. The beam therefore follows the pointer before the first click and whenever Atlas has nothing to do at the lit place, and it stands on the clicked place while Atlas works there. It is a picture only and changes nothing in the result.

6. **SP-5, the goodnight: which ships can answer.** Only Kittiwake and Sea Otter stand inside the picture of the lamp step. The hospital boat is far outside it, so "every ship" means those two. Sea Otter shows only her front part at the left edge.

7. **SP-5, the goodnight, when both ships have answered.** The lamp's three flashes begin one second after the last answer, so that the last ship's lamps and note are seen and heard first.

8. **Music, Hand-off Debugger has none.** The level was made without a piece of music because its fog has its own sound. It takes the short held breath before the message is sent, but "low", "full" and "bright" cannot be heard there.

9. **Music, Crane Scheduler's run.** The run is made of hours that follow one another. The held breath comes before the first hour only, because a breath in front of each hour would break up the running clock.

10. **Music, Container Sort.** While the child sorts the boxes the music stays at the fullness of the whole game and is not made "low", because the sorting is the level's main play and not a plan made before it. It is "full" while the sorted boxes are tested.

11. **Music in the ending.** The closing's own short tune is played when Beacon has answered and the ships have left, several screens away from the postcard's tune, so it was kept.

12. **The hospital's sign and one window touch.** On the hospital's wall the blue cross overlaps the edge of the third upper window by less than half a unit, and the two flicker against each other there. This is how the port's own file (`port/port.js`) was built and it was hardly seen before; the round picture now shows it at twice the size. It was left as it is, because moving the sign or the window is a change of the place.

13. **The round picture of Agent Jobs is very heavy, and was before this round.** While the trial hour runs and the round picture is on the page, the browser builds about 24 of the scene's drawing programs again on every frame (15 for the large picture and 9 for the round one). On the cloud machine, which has no graphics card, one frame then takes about half a minute, in the unchanged copy as well. On the MacBook the third trial hour once took 80 seconds at double speed (`../QUESTIONS.md`, item 124), which is probably the same fault. The cause was not found, because it is not part of this round. It is worth a repair, because it may make the trial hour stutter on a real computer.
