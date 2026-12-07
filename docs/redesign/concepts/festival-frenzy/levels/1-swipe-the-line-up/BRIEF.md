# Level 1: Swipe the Line-up

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every word in quotation marks below is a placeholder for the child's screen and is used exactly as written. About 7 minutes. Port 8902.

## What this level is for

The child teaches Tip their own taste without ever being asked a question. Tip learns only from what the child does. Then Tip chooses what comes next, and the child sees how quickly a few early actions turn the whole queue into one kind of thing.

The owner's document calls the action a "swipe". The games are mouse only, so here it is a fling with the mouse: press on the act, move sideways and let go. Two large buttons do the same for a child who prefers to click.

## Place, time and light

The Taster Turntable at 15:00. The camera stands at a child's eye height two steps from the turntable, looking west, and never moves in this level.

- **The turntable** fills the middle of the picture: a round timber stage whose top is at the child's waist height. The act on it is at least 380 pixels tall, with its face in view.
- **The wings on the left** are a striped canvas screen with an opening. The acts that are coming next wait there in a line, the nearest at least 220 pixels tall and each one behind a little smaller, up to six in view. Above the opening, in flat dark words on cream: "Coming next".
- **The far door on the right** is a second opening, in shade, under the flat words "Not picked for you". It is empty and closed by a curtain in round 1.
- **Tip** stands at the right front, at least 300 pixels tall, turned half towards the child, so that its five jars face the camera. Each jar is at least 30 pixels wide and 130 pixels high, with its kind's picture sign under it.
- **Marlo** leans on the turntable's rail at the left front, at least 300 pixels tall, enjoying the acts.
- **Your actions** is a shelf along the bottom edge of the picture, 56 pixels high, where one round token lands for everything the child does. It starts empty, with the flat words "Your actions" at its left end.
- Behind everything: the Long Walk with visitors strolling, bunting, and the Big Wheel turning against the sky.

## The twenty acts

Each attraction of the ground sends one performer or pair to the turntable to give a taster of 8 seconds, which loops. Each must be plainly of its kind at a glance, by what the person does and holds and by the kind's flag standing in a socket at the front of the turntable.

- Round 1, in this order, two of each kind: 1 the Drum Circle's drummer (music); 2 the Pizza Wheel's cook spinning dough (food); 3 the Goal Wall's goalkeeper diving (sport); 4 the Pixel Tent's two players with one giant controller (games); 5 the Pottery Wheel's potter (making); 6 the Brass Badgers' tuba player from the Main Stage (music); 7 Giant Chess, a player carrying a knight as tall as herself (games); 8 the Skipping Square's two skippers (sport); 9 the Ice Lolly Lab's maker with a tray of lollies (food); 10 the Kite Workshop's kite painter (making).
- Round 2 draws from the other ten: Luna Loop from the Little Stage and the Ukulele Tree's player (music); the Maze of Mirrors' guide with a wobbling mirror and the Robot Race's racer with a toy robot (games); the Noodle Cart's cook and the Fruit Kebab Bar's maker (food); the Climbing Wall's climber on a hand-hold frame and Hoop Lane's hoop spinner (sport); the Badge Bench's badge maker and the Paint Wall's painter (making). When a kind's two new acts have both been shown, its round 1 acts come back.

## The signals and the numbers

These are the direction's signals, through `ground/tip.js`. "More like this" adds 2 marbles to the act's kind. "Watch again" adds 1, and can be used twice for one act. Staying past the end of the first 8 seconds without deciding adds 1, once for one act. "Not for me" takes 1 away, and a jar never goes below empty. In round 2 Tip's "something new" setting is 0.

**Results that must come out:**
- A child who chooses "More like this" for acts 1 and 6 and "Not for me" for the other eight, deciding each within 8 seconds, ends round 1 with 4 marbles in music and none elsewhere, and every act in the round 2 queue is music: Luna Loop, the ukulele player, the tuba player, the drummer, Luna Loop, the ukulele player.
- A child who also chose "More like this" for act 2 and "Not for me" for act 9 ends with music 4 and food 1, and the queue is still all music, because 1 is less than half of 4.
- A child who chooses "More like this" for one act of every kind and "Not for me" for the other of each ends with 2 or 1 in every jar (2 where the liked act came second, 1 where it came first), and the queue holds every kind.
- A child who chooses "Not for me" for all ten ends with every jar empty, and the queue is the fixed order of the acts not yet shown: Luna Loop, the ukulele player, the mirror guide, the robot racer, the noodle cook and the kebab maker.

## Step by step

1. **The level opens live.** The drummer is already playing on the turntable. Florence: "Here comes the line-up. Fling an act to the right if you want more like it, or to the left if it is not for you. You can also use the two buttons." Two yellow buttons, each 150 by 64 pixels, sit on the turntable's front rail and never move: at the left "Not for me", with a small picture of a hand waving away, and at the right "More like this", with a small picture of a heart shape. Between them, smaller and also yellow, is "Watch again", with a picture of a looped arrow. The first action is possible within 4 seconds.
2. **Flinging.** The child presses on the act and moves sideways. The act and its small round stand slide with the pointer and stay exactly under it. Past 120 pixels to either side, a flat word appears over the act, "More like this" on the right or "Not for me" on the left, and letting go there sends the act off: to the right it bows and trots out past Tip, and to the left it shrugs, waves and leaves by the wings' back. Letting go nearer than 120 pixels puts it back. Each act that leaves is a decision.
3. **What Tip does with it.** Every action sends something visible to Tip. For "More like this" two marbles of the kind's colour, each carrying the kind's picture sign, fly in an arc from the act into the jar, with two tinks. For "Watch again" one marble flies and the act performs once more. For staying past 8 seconds, the act bows and waits, one marble flies, and a small eye-shaped mark shows on it. For "Not for me" one marble hops out of the jar and rolls away, if there is one. At the same time a token lands on the "Your actions" shelf: a round token with the kind's picture sign and one of four shapes on its rim, a heart shape for more like this, a looped arrow for watch again, an eye for stayed, and a turned-away hand for not for me.
4. **Florence names the signals, once each, the first time each happens.** For the first "More like this": "Tip saw that. Two marbles went into the music jar." (with the right kind's name). For the first "Watch again": "You watched it again. Tip counts that too." For the first stay: "You stayed to the end. Tip counts that as liking it. Tip cannot tell whether you were enjoying it or only thinking." For the first "Not for me": "Tip took a marble out." or, if the jar was empty, "That jar was already empty, so nothing changed." At other times in round 1 she says: "Tip is watching what you do. It never asks you a question."
5. **The end of round 1.** After the tenth act, the turntable stands empty for a moment and Tip rolls forward and turns its jars fully to the camera. Florence makes her sentence from the jars, for example: "Tip thinks it knows you now. Your fullest jar is music, with 4 marbles." or, if every jar is empty, "You sent every act away, so Tip still knows nothing about you." Yellow button in the action place at the left of the band: "Let Tip choose what comes next".
6. **Round 2: the queue.** Tip's arms swing towards the wings, and six acts walk into the "Coming next" line, chosen by `tip.js` from the jars. The curtain of the far door opens and the acts of the kinds that are not "for you" stand there in the shade as plain figures, each with its kind's flag. If every kind is "for you", the far door stays closed. Florence: "Look who is waiting in the wings. Tip chose them for you. Carry on, and watch the line."
7. **Round 2: playing.** The child plays six acts exactly as before. After every action the jars change and the queue is made again from the new jars: acts in the line change places or are swapped for others with a hop, in under one second, and never while the child is holding an act.
8. **Looking closer.** Throughout round 2 the jars on Tip and the line in the wings each carry a thin yellow ring and can be clicked. A click on either opens the why card: the jars with the marbles that mattered ringed, joined by a line to the queue. Florence's sentence is made from the jars, for example: "The music jar has 6 marbles. No other jar has even half as many. So Tip picks only music." or "Music has 4 marbles and food has 3. Both are full enough, so Tip picks music and food in turn." The card closes on a click anywhere.
9. **The far door.** Each figure in the far door stands on a yellow plate. A click on one calls that act onto the turntable in place of the next act in the queue, and it performs like any other. Florence, the first time: "You called in something Tip did not pick. Tip can only learn about what it shows you, unless you go and look for yourself."
10. **The question in the scene.** After the sixth act of round 2, Tip faces the camera with its arms pointing at the wings. Florence makes her words from the jars. If one or more kinds are not "for you": "Tip now shows you mostly music, and it has stopped showing you sport and making. On the shelf are all your actions. Click one that taught Tip to pick music." (with the right kinds). Every token on the shelf carries a yellow ring. A click on a token that added a marble to the fullest kind plays that marble's flight again, slowly, and Florence says: "Yes. Tip learned that from what you did. Nobody told Tip, and it never asked." A click on any other token plays what that one did, and Florence says what it was, for example: "That one took a marble out of the sport jar. It did not fill the music jar. Try another." If every kind is still "for you", Florence says instead: "Tip still shows you every kind, because you liked many kinds. Here is what happens when someone likes only one." Marlo's own shelf of ten tokens slides in above the child's, eight turned-away hands and two heart shapes on food, with Marlo's queue of six food acts beside it, and Florence asks: "Click an action of Marlo's that taught Tip to pick only food." The child may also press "Finish" without answering.
11. **Trying again.** In the action place in the band: "Start again with empty jars". At the right end: "Finish". Starting again empties the jars with a clatter, keeps a small picture of the earlier jars and queue in a list at the top left of the picture under the flat words "Jars you have filled", and plays both rounds again, with each taster 5 seconds long. Florence: "Tip has forgotten everything. Teach it a different way and see who comes next." Earlier tries can be clicked to be shown again.
12. **The end.** Tip rolls to the child with its jars full, and three visitors can be seen waiting behind it: Ines, Tariq and Wren. Florence, made from the last jars, for example: "Tip has learned what you do, and it picked music for you. Three visitors are waiting, and each of them is different." Button at the right end: "Play again", or the words given by `?next`.

## What each choice changes

- Every action changes the jars, and the jars decide every act in the queue, through `tip.js`.
- On the home view, the jars on Tip's home post hold the child's marbles, and each attraction the child chose "More like this" for carries a small pennant with the emblem.
- For You Festival opens by laying the child's own ribbon across the model from these jars.
- The finale's first question shows the child's own shelf of actions.

## Discovery Points

- **5, notice the pattern.** Earned the first time the child opens the why card (step 8) while at least three of the six acts in the queue are of one kind.
- **5, choose something unfamiliar.** Earned the first time the child calls an act from the far door and it stays on the turntable for at least 4 seconds.
- **10, explain the narrowing.** Earned the first time the child clicks a right token in step 10, on their own shelf or on Marlo's.

## The record

Field `lineup`: `{ actions: [ { act, kind, did: 'more' | 'again' | 'stayed' | 'not' } ... ], jars: { music, games, food, sport, making }, forYou: [kinds], called: true | false, first: { jars, queue }, last: { jars, queue }, tries: [ { jars, queue } ... ] }`. Ready-made value: the first result above (music 4, every other jar empty, a queue of six music acts, `called: false`).

## Sounds

The festival murmur and far brass; each act's own small sound from the direction (a drum tap, a blip, a sizzle, a bounce, a brush stroke) as it comes on; the whoosh as an act leaves; tinks rising with each marble; a marble rolling away; Tip's notes at the end of round 1; the hop of the queue changing; the kit's ding for the right token and its tune at the end.

## The four counts expected

Presses that only move on: 3 ("Let Tip choose what comes next", "Finish" and the last button). Decisions: at least 16 on the sample path. Longest wait: 3 seconds. First action: within 4 seconds.

## The sample path for `play.mjs`

Round 1 as in the second result above, with one "Watch again" on the drummer; open the why card on the queue; play two music acts; call the climber from the far door and choose "More like this"; play three more; click a turned-away-hand token, then a heart-shape token on music; start again with empty jars and choose "More like this" for one of every kind; finish.

## Names for `?at=`

`round1`, `jars`, `queue`, `why`, `fardoor`, `question`, `end`.

## Finished when

- Each of the twenty acts is plainly of its kind at a glance and has a face that can be read at the size given.
- The held act stays exactly under the pointer, the camera never moves, and the two buttons do exactly what the fling does.
- Every marble can be seen to leave the act and land in the right jar, and the number of marbles drawn in each jar equals the number in the record.
- The queue in the wings always equals what `tip.js` gives for the jars on show, and it never changes while an act is held.
- The four results that must come out are shown in pictures.
- No token, label or button lies over an act's face, a jar or a figure in either door.
- Florence's sentences in steps 5, 8 and 10 name the right kinds and counts for at least three different sets of jars, with a picture of each.

## The three things most likely to go wrong

1. The marbles are too small or too quick to be seen as the cause of the queue. Each marble is at least 16 pixels across, takes 0.7 seconds to fly, and the jar gives a small bounce when it lands.
2. The acts in the wings cannot be told apart, so the pattern is not noticed. Each waiting act holds its kind's flag upright, and the flags' five shapes must be readable in the line.
3. A child who reads slowly gets a "stayed" marble on every act and feels caught out. Florence's sentence in step 4 says plainly that Tip cannot tell enjoying from thinking; it must appear the first time and must not be cut.
