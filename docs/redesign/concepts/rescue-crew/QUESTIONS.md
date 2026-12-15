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

## Triage Desk (levels/1-triage-desk), from its builder

Where the brief was silent, the builder chose the smallest thing. Each choice is listed here so that the director can keep it or change it.

1. **Ringing back B and D on the second morning.** The sample path rings back B and D after "Try the morning again", but step 10 says the answers learned in the first morning stay on the cards. After the sample's first morning, B and D have no question marks left, so the tokens go back to the rack and Florence says W7 ("...click a token or a card."). Only the tree (E) has its own sentence from Sam. Which should win: the sample path or step 10?
2. **"Start over" (W84).** WORDS-NEEDED describes W84 as starting the level again, but the brief uses it for taking all six cards back to the desk. The builder used it for the cards, as the brief says.
3. **When the third discovery is given.** `triage.need` is given at the result when 3 Pine Row and Brook House are both on the Now rail and both cards were without question marks when the crew left (rung back, or learned on an earlier morning).
4. **The Day Book lines.** The level writes one line for each place in the order reached: `{ time, answer: null, about: <letter> }`. The brief names the Day Book but not its fields.
5. **Where Mr Finch's car stands for its round picture.** Bea's car is moved to the edge of Eco Town for that picture and put back afterwards; the map has no drive for Mr Finch.
6. **Mr Ade's ring-back.** The answer is shown with Mr Ade's own portrait, because the sensor lamp has no caller.
7. **The look of the six ringing things.** The shared station's telephones, radio and lamps are small and plain. The level stands them where their cards will lie and sizes each to about 104 pixels wide; the three on the step read as telephones, but the radio and the two lamps close to the seat look like dark boxes with brown domes. The shared valley could give them more shape.
8. **The tries buttons.** Each earlier try is a small still yellow button with a drawing of its three rails; its rails are shown as six small cards, with 3 Pine Row and Brook House in a warm colour. The brief does not say how the rails are drawn.
9. **Blankets.** Brook House's "blankets" state cannot be shown in the round picture because the shared people have no blanket; the lounge is only darker.
10. **The rails frame.** The level hangs its cards on a frame of its own on the page at the right of the picture (400 pixels wide), and hides the shared 3D rails, because the cards must be read on the rails.

## Search Drone (levels/2-search-drone), from its builder

Where the brief was silent, the builder chose the smallest thing. Each choice is listed here so that the director can keep it or change it.

1. **The flying camera.** Scout is seen from behind and above, about 22 degrees down, 27 units back and turned 13 degrees, and Scout's model is drawn 2.3 times its size so that it reads at that distance.
2. **Heron Hut is the level's own.** The shared valley had no hut at mark 3, so the level builds one (stepped roof with snow, chimney, a lit window, three pairs of boots and a sledge by the door). It also adds the deer, the heron by the warm pipe, the scarecrows and compost heap, and Jas and Ravi's sledge.
3. **The rings over the marks** are page elements placed over the 3D picture. When a mark is behind a hill or a building (tested against the scene every few frames) or off the picture, its ring becomes a yellow arrow along the bottom edge. Mark 4's ring is still drawn over a building near the car park in the opening view, because that building is not caught by the test.
4. **Lines over the trees.** Scout's order line, the footprints line and the tracks on the result map are drawn over the trees so that they can be seen, except the footprints line on the ground. The sled team's tracks are in the crew's colour from the record.
5. **Stop times on the result map** are the time the team arrived at each place (the time it was back, less half the trip).
6. **The heat picture stays on during the sled team's trips** if the child had it on when they pressed "Send the sled team here".
7. **The footprints ring** shows in both the camera picture and the heat picture.
8. **The photographs** are pinned down the left of the screen as small pictures. Only the newest one shows its line of words; the others show theirs when the pointer is over them.
9. **"Change the order"**, the third answer on the slip, needed a step in the shared `valley/day.js` (`{ change: n }`); see the report.
10. **The family scene.** The family stand in front of the door and the sled team stops beside them, seen from a little higher than the low look at the hut. This was the last change and has not been seen in a picture (see HANDOVER.md).
11. **The end.** The camera looks at Grandma Bea's car, with Bo moved beside it, before the last button.
