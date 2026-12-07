# Level 6: the closing, "Towards the red light"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every word in quotation marks below is a placeholder for the child's screen and is used exactly as written. About 5 minutes. Port 8967.

## What this level is for

The child looks back at what they did and hears it said plainly: the Mission Debrief, a three-question recap with Florence that cannot be failed, the discovery card if it has been earned, and three real jobs. Then the game, and with it the chapter, ends by looking up. Everything in this level is made from the child's own record, so no two children read quite the same debrief.

## Place, camera, time and light

- **The roof terrace of Launch Control at 06:35 on day three**, just after sunrise. (If the launch was on the next morning, the time is the same and nothing else changes.) The light is low, clear and pink-gold from the right. The sky is pale blue and wide, and the white trail of the launch rises from behind the empty, steaming pad on the left, curves across the upper part of the picture and thins away to the upper right. The sea is calm and bright.
- **The camera** stands on the terrace at a child's eye height, close to the people, looking north-east and a little up, so that the trail is over their heads. It moves only in step 9.
- **The people** stand and sit along the rail, close and large, in a loose row with gaps between them: Captain Imani in the middle with a clipboard, at least 360 pixels tall; Gus on her left with a mug and his cap pushed back; Priya on her right with her hard hat under her arm; Wen at the far right, looking up; Flop and Flump propped on two folding chairs at the far left, each with a paper flag in a mitten; Tick on its trolley beside them, printing a long curl of paper that says "Lift-off" over and over. Each person is at least 300 pixels tall. A small radio stands on the rail.
- **On a folding table** in front of Imani lie the four test cards from the Evidence Wall and the row of pinned decision cards, brought up from the room.
- Booster walks along the top of the rail. The five flags fly on the lawn below in a light morning breeze.

## Step by step

1. **The level opens live.** The radio crackles and a small round picture of the capsule's window opens above it: Zara and Tomas floating a little in their straps, with the curve of the Earth behind them. Zara, in a bubble: "Launch Control, this is Kestrel. Everything is working, and the view is wonderful." Imani turns to the child. Imani: "Before anything else, we do what every launch team does. We go through what happened. It is called the debrief." Florence: "Captain Imani has three pages. Click the clipboard to read the first." The clipboard carries a yellow ring. The first action is possible within 8 seconds.

2. **The Mission Debrief, page one: "What happened".** The clipboard comes forward and fills the middle of the picture as one large page, with the people still visible on either side. The page has five lines, one for each test, each with its badge and one sentence made from the record. For example: "Engine Fire: one warning was a loose sensor and one was a loose pipe clamp. Both were found by easing back and looking." "Shake Test: the bolt ring only came loose when the rocket was shaken both ways together. You braced it." "Navigation: Compass was led astray by a drifting gyro and a closed route. With two troubles at once it said it could not tell, and Zara flew." "Emergency drill: all six drills ended safely, and five flights went on." "Launch morning: the high wind was 95 and Kestrel was tested to 50. You waited twice and said Go at 35." Where a test was finished by the team, its line says so. Button at the right end of the band: "Next page" (moving on).

3. **Page two: "The important trade-off".** One picture and two sentences, made from what the child chose on launch morning.
   - If the child waited: a picture of the clock at "holding" beside the balloon panel. "Waiting kept the chance to launch today, but nobody could promise the wind would drop. You gave up being on time to be sure."
   - If the child chose No-Go: a picture of the rocket made safe at dawn. "No-Go cost a whole day, but it was certain to be safe. You gave up today to be sure."
   - If the fail-safe stopped the count: the clock at "Fail-safe" is shown first. "You said Go while the wind was stronger than anything Kestrel had been tested in, and the fail-safe stopped the clock. Then you chose to be sure."
   A third sentence, the same for everyone: "In the emergency drill there was a trade-off too: Escape always kept the crew safe, and always lost the flight." Button at the right end: "Next page" (moving on).

4. **Page three: "What you did".** Three lines, each beginning "You", chosen by `base/evidence.js` from the record in this order of preference, taking the first three that are true: "You eased back and looked when a gauge went strange." "You found a fault that only showed when the rocket was shaken both ways at once." "You asked Priya to measure when you could not tell by eye." "You changed one thing, flew again, and let the flight prove it." "You handed over to a person when Compass could not tell." "You changed your fail-safe board after a drill showed you something." "You pinned evidence under your decision." "You stopped the clock when the evidence said stop." If fewer than three are true, the page shows those that are and adds: "You tested a rocket before anybody sat on top of it." Under the lines, Imani signs the page with a flourish and the child's patch is stamped beside her name. Button at the right end: "Close the debrief" (moving on).

5. **The recap with Florence.** The clipboard goes back to Imani. Florence: "Three quick questions, just between us. There is no score. You can skip any of them." Each question is shown in Florence's band with three answer cards in the picture, in a row across the lower middle, each a yellow card at least 200 pixels wide with a small picture and a sentence. A fourth, smaller yellow button at the right end of the band says "Skip this one". Each question starts from something the child did, taken from the record; if that thing is not in the record, the general form in brackets is used. The order of the three cards is mixed in a way fixed in the code.

   **Question 1.** "When Heat 2 went strange, you eased back and looked. What should an unusual reading make us do?" [General form: "What should an unusual reading make us do?"]
   - "Look closer, and compare it with other evidence." This is the one that matches the game.
   - "Ignore it, because gauges are often wrong."
   - "Stop everything for good, straight away."

   **Question 2.** "Kestrel passed the long launch shake at strength 2. What did that test prove?" [General form: "What does passing a test prove?"]
   - "That it can take what we tested, and nothing beyond it." This is the one that matches the game.
   - "That nothing can ever go wrong with it."
   - "That Tick's list was long enough."

   **Question 3.** If the child waited or chose No-Go: "You stopped the clock at 95. Why can stopping be the right answer?" If the child only said Go: "The fail-safe stopped the clock at 95. Why can stopping be the right answer?" [General form: "Why can No-Go be the right answer?"]
   - "Because the evidence did not show it was safe yet." This is the one that matches the game.
   - "Because launching is always too risky."
   - "Because Tick said so."

   **How an answer is met.** When the child clicks the card that matches, the person the question is about answers in the picture (Gus lifts his mug, Priya taps her gauge, Wen points at the sky), the card gleams, and Florence says one sentence of agreement that repeats the idea in other words, for example: "Yes. A warning is a reason to look, not a reason to panic and not a thing to ignore." When the child clicks another card, nothing is marked wrong: the card tilts, and Florence gives a hint that points back at what happened, for example: "Think of the first firing. Heat 2 was wrong, and the engine was fine. But in the second firing, the warning was real. How did you tell them apart?" The three cards stay and the child may choose again, or skip. After any answer or a skip, the next question follows by itself after one second; no button moves it on. Each answered question is a decision.

6. **The Discovery trail.** The small rocket on the trail at the top right lifts off its line and flies down into the picture, drawing the trail large for a moment across the sky beside the real one. If the record holds 75 points or more, the envelope on the trail opens and a card slides out, turns over and comes to rest in the middle of the picture: **the fact card**. It is an illustrated card, 420 by 300 pixels at least, with a picture in two halves: below, a rocket on a pad beside a flag hanging limp in sunshine; above, far up, long streaks of cloud racing sideways with arrows drawn through them. Its words, 52 in all, are a placeholder:

   "A launch can be called off on a perfectly calm, sunny day. High above the ground, rivers of fast wind can blow harder than a storm at the surface. Launch teams send up balloons to measure them. If the wind up there is too strong for the rocket, everybody waits, however good the weather looks."

   Florence: "You looked closely enough to earn a discovery card. This one is true of real launches." The card can be clicked to turn it over and back. If the record holds fewer than 75 points, the envelope stays shut and gives a small shake, and Florence says, kindly: "There is a discovery card in that envelope for looking a little closer. You can open any test again from the map and see what else there is to find." Button at the right end: "Go on" (moving on).

7. **Three jobs.** Three of the people step forward in turn, each with a card that rises beside them, 2 seconds each: Gus, "Rocket engineer. Builds engines and rockets, and finds out why something went wrong."; Priya, "Test engineer. Tries to make a machine fail on the ground, so that it cannot fail when people depend on it."; Wen, "Weather forecaster. Measures the sky and says what it is likely to do next." Florence: "These are real jobs. People do them at every launch." The cards stay up. Button at the right end: "Go on" (moving on).

8. **The radio, once more.** The round picture of the capsule opens again. Tomas is pointing at something outside his window. Zara: "There is a small red light ahead of us, a long way off. We are going to need a good team when we get there." Imani looks at the child and raises her eyebrows. Wen, without looking down: "That is Mars."

9. **Looking up.** The camera lifts slowly from the faces, up the white trail, for 4 seconds. The world of twelve games is seen for a moment far below, small and whole, every one of its twelve places lit, with the words "Chapter 2: Bring the City to Life" and under them "All six games finished" on a plain pale band that is not yellow. Then the camera goes on up into a sky that deepens from blue to dark blue, with stars, and settles on one small reddish disc. Florence: "You built a city, you brought it to life, and you made its first rocket safe to fly. The next chapter is up there." One line appears under the red disc on a plain band: "Chapter 3 is coming." Button at the right end: "Finish", or the words given by `?next`. On "Finish", when the level is opened by itself, it returns to step 1.

## What each choice changes

Nothing here changes the base. The answers to the three questions are kept in the record so that the leader's page can show, later, which ideas a group met with ease; they are never shown to the child as a score.

## How the child tries again

Each question can be answered again after a hint, as often as the child likes, or skipped. The debrief pages can be turned back with a small yellow "Page before" button at the left end of the band. The whole closing can be opened again from the base map.

## The record

Field `debrief`: `{ pagesRead, quiz: [ { question, firstChoice, tries, skipped } ... ], card: true | false, seen: true }`. This level gives no Discovery Points. Ready-made record for playing this level by itself: every ready-made value of the other six fields, and `points` holding every event except `shake.compare`, `nav.compare`, `abort.timing` and `count.compare`, which is 80 points.

## Sounds

A light morning breeze, the flags, the sea and gulls; radio crackle and notes for the capsule; a page turning for the clipboard; Imani's pen; the kit's note for each answer card; a small warm chord for an answer that matches and a soft "hm?" for a hint, never a buzzer; a paper slide and a bright ding for the fact card; and, as the camera rises, the sounds of the base fading until there is only a single soft held note. The tune at the end. Summer Sunday belongs to the joined game and plays quietly here until the camera rises.

## The four counts expected

Presses that only move on: 6 ("Next page" twice, "Close the debrief", "Go on" twice, and "Finish"). Decisions: 3 (the three questions). Longest wait: 6 seconds (the three jobs). First action: within 8 seconds.

## The sample path for `play.mjs`

Click the clipboard; read three pages; answer question 1 with the matching card; answer question 2 with another card, read the hint, then the matching card; skip question 3; see the fact card and turn it over; go on through the jobs; the radio; look up; finish. The `--again` path starts from a record with 60 points and a No-Go, so that the envelope stays shut and page two shows the No-Go trade-off. A third path, `--failsafe`, starts from a record in which the fail-safe stopped the count.

## Names for `?at=`

`radio`, `page1`, `page2`, `page3`, `quiz1`, `hint`, `card`, `no-card`, `jobs`, `red-light`, `up`.

## Finished when

- Every sentence on the three debrief pages is true of the record it was made from, for the ready-made record, for the two other sample records, and for a record in which every test was left unfinished.
- The three questions use the child's own events where the record holds them and the general form where it does not.
- No answer is ever marked wrong, no question blocks the way, and "Skip this one" always works.
- The fact card's words are whole, at least 16 pixels, and can be read without the card covering Florence's band.
- The Discovery trail is never shown with a figure, and the child is never told a number of points.
- The people are at the sizes given, are not hidden by the clipboard, the answer cards or the fact card, and react to every answer.
- The rise in step 9 never passes through a person, the rail or a building, and the world below shows all twelve places.

## The three things most likely to go wrong

1. The debrief turns into three screens of small text. Each page has at most five lines, each line at least 18 pixels, with its badge beside it, and the people stay in view at the sides.
2. A sentence made from the record reads oddly for an unusual record, such as "You waited 0 times". Write each sentence as a whole for each case in `base/evidence.js`; never join pieces with a number dropped into a gap.
3. The answer cards cover the faces. Keep the row of three cards in the lower middle, below shoulder height, and check the picture with the longest answer wrapped onto three lines.
