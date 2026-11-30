# Redesign the Street: notes

These notes were brought up to date after the critique and the one round of improvements. Every word that a child reads in the part is a placeholder, and the page says so.

## What the part is

It is the part of City Streets for minutes 27 to 37. The child stands with the family at the foot of the bridge and looks along Cross Street to the clock tower. The street is six spaces wide between the two rows of shops.

1. Florence shows the street that she once suggested when the town asked for fast cars: four car lanes with a pavement on each side. The child runs one busy lunchtime on it.
2. The child clears the street and lays six of ten strips (four car lanes, a bus lane, a cycle lane, two pavements, a row of trees and a row of parking), by clicking a strip and then a glowing space, or by dragging. Clicking a strip on the street takes it back, and dragging it to another space moves it.
3. The child runs that street, and a small card keeps the earlier streets in view.
4. The child asks Florence to arrange the street so that cars go fastest, so that the most people get through, or so that the air stays cleanest. Florence lays her street, the child runs it, and the child may ask again or change her street by hand.
5. The child keeps one of the streets that were run, places the crossing at one of three places, chooses a colour for the crossing lights and the bus shelter, and the family crosses to meet the friend.

The kept street is written to the record `citystreets.v1` as `street`, six words from north to south.

## How the result is worked out

`model.js` holds one small model with no chance in it. It takes the six strips that are really on the street and gives the people who got through by car, by bus, by bicycle and on foot, the number of waiting lamps before the family can cross, the pollution out of 10, and how fast people could come by car, out of 5. The order of the strips matters in two ways: a bus lane beside a pavement gets a bus stop, and trees beside a pavement give shade and benches. Without parking, the delivery van stops in a traffic lane.

Florence's streets are not written by hand. She keeps a pavement along each row of shops and searches every way of filling the other four spaces for the street that does best on her one goal. Of the 7,155 streets a child can lay, none gets a tick on all four checks, so every street gives something up.

## How to run it

Serve `docs/redesign` and open `concepts/city-streets/redesign-the-street/index.html`. Adding `?speed=3` plays the animations faster, for checking only. `node play.mjs` plays the sample path and saves a picture of every step in `pictures/play/`. It uses port 8814.

Inside another page, `index.html?next=Go%20on` adds a button with those words to the last screen. The part then sends the page that holds it `{ cityStreetsPart: 'end' }` and `{ cityStreetsPart: 'next' }`, each with the kept street.

## What was changed around the shared district

The district is used unchanged, with `crossStreet: false`. Three of its things are put out of sight from this part's own code, because the child lays this street: the street lamps that stand where the lanes go, the street trees along Cross Street, and the two flower tubs on the square. The strips lie from the first shop to the last shop but one. At each end there is a short junction where the vehicles spread into their lanes and come together again, because the bridge and the street beyond the clock tower have only two lanes.

## The round of improvements (after the critique in `CRITIQUE.md`)

- The ending is now a low view in the street. The family walks across the child's crossing towards the camera and the friend, and cheers close to the camera. The colour is chosen from the high view, where the crossing and the shelter can be seen.
- The evidence in the band is larger, and the band keeps one height (244 pixels) through the whole part, so the picture no longer jumps.
- The check about cars is now "Coming by car" and speaks of people: "Cars went slowly: 2 of 5." or "Nobody could come by car."
- Each card on "Keep a street" has larger print, the number of people in large figures, and one sentence that says what the street gives up, for example "It gives up: nobody can come by car."
- Florence lays her street one strip at a time and names each strip.
- One readable card, "The street before", replaces the stack of small cards.
- Vehicles stop further back from the crossing, and the number 7 bus no longer creeps past the camera in the opening picture.

## The repair pass (breakages only)

- The band now holds its longest message and three buttons in one row at its fixed height.
- Vehicles are in their lanes before the high picture begins, stop further back from the crossing, and wait there when the lunchtime is over.
- `play.mjs` holds Florence half-way through laying her street, and holds the family in the middle of the child's crossing, so that each has a picture.
- In the ending the camera stands nearer the crossing and turns with the family, so that they walk towards it.
- The "Keep a street" cards are shorter and stay under the pills at the top.

## What is still weak

- The ending was seen in two test pictures only. The friend was moved once more after the last of them, so that the family does not hide them, and that last move has not been seen. A street lamp or the bus shelter can still stand near the meeting.
- The painted words CARS, BUS and BIKES are good labels from above and smears in the low view.
- The result band is full: with three buttons and a long sentence it has little room to spare.
- From the high camera the clock tower's clock is outside the picture. It is whole in the low view beside the family. With the clock in the high view, the six spaces were much smaller.
- Where vehicles from several lanes come together at a junction, two of them can overlap for a moment.
- People on a pavement can walk through the bus shelter.
- The family waits on the corner of the square, not on the pavement, because a child may lay a car lane in the first space.
- The people in the band are counted on a schedule that ends at the model's numbers. They are not triggered by each vehicle that leaves the street.
- The walking people do not move their legs; they bob.

## What I did not check

- I did not play it by hand with a real mouse on a real graphics card. I only saw it through the recording browser, which draws in software at less than one picture each second.
- I did not hear the sounds.
- I did not try every one of the streets a child can lay, only the first street, the sample child's street, one unusual street and Florence's three.
- I did not try window sizes other than 1280 by 720.
- I did not try it inside another page.
- After the round of improvements I took single test pictures only. The full play-through is the helper's.

## The owner's four questions

**Is it long enough?** Yes, for ten minutes. Four runs of about twenty-five seconds, the building, the two requests to Florence, the keeping and the ending come to about nine minutes for a child who reads everything.

**Does it need more activities or scenes?** No more activities. The "Keep a street" cards now do the job of a side-by-side look at what each street gives up.

**Am I proud of it?** I am proud of the model, of Florence's honest search, of the high view of the six spaces and of the low views beside the family. I am not yet proud of the traffic at the junctions, and I cannot be sure of the ending until the helper's pictures show it.

**Am I impressed by the experience?** Partly. Laying a strip and seeing it unroll, seeing the count of people fill, and then standing in that street beside the family should feel good. I cannot honestly say more until someone has played it at full speed with the sound on.
