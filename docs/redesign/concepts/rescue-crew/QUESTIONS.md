# Rescue Crew: questions from the builder of the valley

Where the plan was silent or could not be followed exactly, the builder of the shared place chose the smallest thing and wrote it here. Each item says what was chosen. The director or the owner may change any of them; none is a new design. The owner's own questions are in `QUESTIONS-FOR-OWNER.md` and are not repeated here.

1. **The station is longer than its squares.** The station is 17.6 units from west to east, a little more than the three squares the map gives it, so that the bays, the Call Room and the stair fit side by side. The tower stands over the middle of the building rather than at one end. Nothing else had to move.

2. **The tower's view cannot hold the bakery, the pond and the bridge at once.** From the lantern room the camera faces east-north-east, with the bakery on the left and the stone bridge on the right. Mill Pond lies behind the tower, so it is not in the opening picture. A level could turn the telescope towards it.

3. **The Call Room's glass front looks south, not east.** The station faces south down Beacon Hill towards the valley, as the map has it, so the Call Room's glass front looks south. The brief says east. The view through it still shows the yard, the road down the hill and the valley.

4. **The rails' names and numbers are painted on.** The names and numbers on the Call Room's rails are drawn into the picture. A level that needs them as words a child reads should put its own label on the page instead.

5. **The bus is teal-green and cream.** The plan gives the bus no colour, so it takes the green of the island's buses with a cream band and the crew stripe.

6. **The discovery sentences are empty.** The ledger in `valley/discoveries.js` has every event with its id, level, points and kind from the briefs, but its sentences (W50 to W81 in `WORDS-NEEDED.md`) are not written yet, so they are empty strings. The shared discovery module warns about empty sentences until the writer's `WORDS-WRITTEN.md` exists and the sentences are filled in. The module was not changed.

7. **The builder's port is 8911.** `valley/shoot.mjs` serves `docs/` on port 8911, as given in the builder's brief.

8. **Mill Lane's place.** The plan names Mill Lane and its fallen tree but does not say where it runs. It was put as the lane that leaves the road at square (14, 9), runs west along row 11 and ends at the mill and its wheel at square (7, 12), beside Mill Pond (`ROADS.mill` in `valley/layout.js`).

9. **Mrs Kaur and 3 Pine Row in Resource Board.** If nobody is sent to 3 Pine Row, Mrs Kaur fits the battery at 12:55. In `day.js` the place still counts as waiting at the end of the first hour, because nobody from the station helped it. The brief does not say which way to count it.

10. **The "poor" sample record.** `record.js` can make a sample record of a careless day (`sampleRecord('poor')`), for testing the closing level. Which answers make it up is the builder's reading of the closing's brief, not something the brief sets out.

11. **The rooms in the Crisis Command picture are smaller than asked.** The direction asks for each room to be about 600 by 250 pixels in that picture. For the whole station to fit at 1280 by 720, each room is about 370 to 570 pixels wide. A level could move closer to one room at a time.

12. **Some people may be smaller than the target sizes.** The picture area under the shell is about 530 pixels high, not 720, so a few people in the wider views are smaller than the heights the builder rules give.

13. **The tower's stove and windows.** The stove was moved to where the camera can see it, and the lantern room's windows were made almost floor-length (with a rail at hip height) so that the valley shows through them from the camera's height.

14. **The day book keeps ids.** In the record, each line of the day book keeps the ids of what it is about (places, people and slips), not words, so that the closing level can write its own sentences from them.

15. **The need card's windows wrap.** With the 14-pixel smallest text, the time windows on the need card at its smallest size wrap onto a second line rather than being shortened.

16. **Tally's dial.** Tally's gauge is round with a needle, so at a glance it looks a little like a clock face. It is a gauge, not a clock, so the digital clock rule does not apply, but the director may prefer a bar.

17. **The sample pictures of the final round were not rendered.** The Mac refused the last render command (see `HANDOVER.md`, item 3). The newest pictures are in `pictures/test4/`, made before the last changes to the cameras, the people's places, the haze, the snowflakes and the tower windows, and the cards sample has never been rendered.
