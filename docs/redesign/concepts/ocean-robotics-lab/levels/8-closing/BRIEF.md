# Level 8: the closing

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Sentences are named by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names. 2 to 3 minutes, with only four places that wait for the child. It has no discoveries.

## What this level is for

The child sees what happened, answers three supportive questions beside their own evidence, and receives the postcard and the badge. The order is the shared one, run by `closing({ id: 'ocean', D, steps })` of `../../../explorer/closing.js`: the creative play (level 7), the Mission Debrief, the questions, the reveal and the farewell. This level supplies the last four steps. A child who skipped or left the research station still gets all of them.

## Place, camera, time and light

- **The back deck of the Tern at 08:00**, in full morning sun: blue sky, bright sea, the deck drying in patches. Puffin stands on its cradle in the middle, dripping, with its stripe in the child's colour, and the sample tube stands in a rack on a crate beside it.
- **The chart table has been carried out on deck** and stands at the right. The Mission Debrief is laid on it.
- **Mele, Callum and Ama** stand round it with mugs, faces at least 220 pixels high in the first view.
- The camera starts close on Puffin's wet lamps, which blink once, and draws back to the deck in two seconds. For the debrief it moves to the table; for the farewell it rises above the ship.

## Step by step

1. **`deck`.** Florence's sentence is chosen from the record of the dive (W-Z1, three cases: home by its own power above the reserve, home inside the reserve, home by the winch). The story button [see what happened] (W-Z2).
2. **The Mission Debrief**, built with `board()` on the chart table, which is not dimmed. Its title is "Mission Debrief" and its three headings are "What happened", "The important trade-off" and "What you did". Every card is a picture made from the record with one sentence under it, and can be clicked to be seen large.
   - **What happened:** the chart of Saddle Rise as the child left it, with measured, blank and guessed squares (W-Z3, with the counts); Puffin's battery at the cage against the reserve line (W-Z4, three cases); the count of reef disturbed (W-Z5, three cases).
   - **The important trade-off:** the child's kept plan as its string, beside the part of the Far Side it left out or the reserve it ran down (W-Z6, three cases: the whole Far Side with a thin reserve; half of it with a safe one; a plan that was turned for home).
   - **What you did:** the sample tube with its place (W-Z7); the homes and the job in the child's colour (W-Z8); the seven sound tickets with the child's trays, and beside them Conch's labels, as the one comparison with a machine (W-Z9, two cases: the child left at least one clip as not known yet; the child labelled every clip).
   "Turn the page" opens the longer notes, one line for each mini-game from its record (W-Z10 to W-Z14, each in two or three cases), and offers the way on.
3. **The three questions**, built with `question()` on its one-sheet layout. Each is the record's prompt, word for word, beside a piece of the child's own evidence, with three answers written by the writer. "Give me a hint" and "Skip the questions" stand at the left of the band and the way on at the right. After two other answers Florence shows the one she meant and the evidence moves to show why. Nothing is counted. The first answers are kept in `oceanlab.quiz.v1`.
   - **"What can an underwater robot do that is difficult for people to do directly?"** The evidence is the dive's log from level 6 as a picture: the depth in metres, the long line of the tether, and the child's own signed plan beside it. The answers must say: (a) it can stay very deep for a long time and send back what it sees, hears and measures; (b) it can decide by itself what the expedition is for; (c) it can see clearly through cloudy water. The one meant is (a). The plan signed by the child speaks against (b), and a picture of the silted feed against (c). The hint (W-Z16) points at the depth figure.
   - **"Why might a camera and sonar show different things?"** The evidence is the two pictures of the Gateposts from level 2, side by side: the camera's four metres of colour with the net, and the sonar's whole shape without it. The answers must say: (a) the camera uses light, which shows colour and small things close by, and sonar uses sound, which shows shape far away and in the dark; (b) one of the two must be broken; (c) the sonar looks from the ship and the camera from the robot. The one meant is (a). When it is shown, the lamp cone is drawn on the camera's picture and the fan on the sonar's. The hint (W-Z18) points at the net.
   - **"When should you leave a result marked as unknown?"** The evidence is clip 5 from level 4: its half second of ribbon with three films fitting it, Conch's slip at 91, and the longer clip under it. The answers must say: (a) when the evidence fits more than one answer, or there is too little of it; (b) when a machine's figure is under 90; (c) when checking would take a long time. The one meant is (a). Conch's 91 speaks against (b). The hint (W-Z20) points at the three films.
4. **The reveal**, the shared `reveal({ ...REWARDS, stamped: m.stamped(), onDone })`: the postcard "Robots in the Deep Sea" and the badge "Ocean Robotics Engineer" with the career sentence, for every child; and, for a child who holds the stamp, the Discovery Stamp landing on the same postcard with the record's fact and its speaker. Florence's line is W-G2. Nothing says that anything was missed.
5. **The farewell.** The camera rises above the Tern as it turns for home in bright sun, with the orange tether coiled on deck and the three crew waving, and the sea below shows, for three seconds through clear water, the pale shape of Saddle Rise with a small patch of colour where the child's homes stand. Florence's last sentence (W-Z21). The story button [finish] (W-Z22) goes to the world map.

## The last picture

It is taken at both sizes before the closing is built: the Tern in the middle third, the patch of colour under the water within 200 pixels of the middle, no face or flag cut by a corner, and the story button clear of the ship.

## Raising the level here

- **Visual:** full sun after the dark, a drying deck with reflections in its puddles, the board laid on the child's own chart, and a last look down through clear water at the child's mark on the sea.
- **Interactive:** every debrief card opens large on a click; the questions' evidence moves to show the answer that was meant.
- **Effects:** water dripping from Puffin and its lamps blinking; the stamp's landing from the shared reveal; the lamp cone and the sonar fan drawn onto the two pictures.
- **Experience:** the hour ends where it began, in daylight, with the robot home and something in the child's colour left on the seabed.
- **Sound and music:** the arrival music, full; deck air; one soft ding for each debrief card as it is laid; the kit's jingle at the reveal; the sea's hum for the three seconds of the look down.

## The record

`debrief: { seen }`, and the first answers in `oceanlab.quiz.v1`.

## Pictures to prove it

At both sizes: the deck; the board in each case of its first card; one card opened large; each question with its evidence, and with the meant answer shown after two others; the reveal with and without the stamp; the last picture.

## Finished when

The debrief, the questions and the reveal fit in three minutes of play with four waits; every card and evidence picture is made from the record and changes when the record is changed; no question can block the way; Conch's figure is never shown as Florence's; nothing in the reveal says that a child missed anything; the last picture meets its conditions at both sizes; the band is never empty.
