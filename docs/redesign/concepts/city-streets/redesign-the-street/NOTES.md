# Redesign the Street: notes on the first build

These notes were written at the hand-over of the first build, before the pass of corrections. Every word that a child reads in the part is a placeholder, and the page says so.

## What the part is

It is the part of City Streets for minutes 27 to 37. The child stands with the family at the foot of the bridge and looks along Cross Street to the clock tower. The street is six spaces wide between the two rows of shops.

1. Florence shows the street that she once suggested when the town asked for fast cars: four car lanes with a pavement on each side. The child runs one busy lunchtime on it.
2. The child clears the street and lays six of ten strips (four car lanes, a bus lane, a cycle lane, two pavements, a row of trees and a row of parking), by clicking a strip and then a glowing space, or by dragging. Clicking a strip on the street takes it back, and dragging it to another space moves it.
3. The child runs that street, and a small card keeps the earlier streets in view.
4. The child asks Florence to arrange the street so that cars go fastest, so that the most people get through, or so that the air stays cleanest. Florence lays her street, the child runs it, and the child may ask again or change her street by hand.
5. The child keeps one of the streets that were run, places the crossing at one of three places, chooses a colour for the crossing lights and the bus shelter, and the family crosses to meet the friend.

The kept street is written to the record `citystreets.v1` as `street`, six words from north to south.

## How the result is worked out

`model.js` holds one small model with no chance in it. It takes the six strips that are really on the street and gives the people who got through by car, by bus, by bicycle and on foot, the number of waiting lamps before the family can cross, the pollution out of 10, and the speed of the cars out of 5. The order of the strips matters in two ways: a bus lane beside a pavement gets a bus stop, and trees beside a pavement give shade and benches. Without parking, the delivery van stops in a traffic lane.

Florence's streets are not written by hand. She keeps a pavement along each row of shops and searches every way of filling the other four spaces for the street that does best on her one goal. Of the 7,155 streets a child can lay, none gets a tick on all four checks, so every street gives something up.

## How to run it

Serve `docs/redesign` and open `concepts/city-streets/redesign-the-street/index.html`. Adding `?speed=3` plays the animations faster, for checking only. `node play.mjs` plays the sample path and saves a picture of every step in `pictures/play/`. It uses port 8814.

Inside another page, `index.html?next=Go%20on` adds a button with those words to the last screen. The part then sends the page that holds it `{ cityStreetsPart: 'end' }` and `{ cityStreetsPart: 'next' }`, each with the kept street.

## What was changed around the shared district

The district is used unchanged, with `crossStreet: false`. Three of its things are put out of sight from this part's own code, because the child lays this street: the street lamps that stand where the lanes go, the street trees along Cross Street, and the two flower tubs on the square. The strips lie from the first shop to the last shop but one. At each end there is a short junction where the vehicles spread into their lanes and come together again, because the bridge and the street beyond the clock tower have only two lanes.

## What is still weak

- From the high camera the clock tower's clock is outside the picture. It is whole in the low view beside the family. With the clock in the high view, the six spaces were much smaller.
- Where vehicles from several lanes come together at a junction, two of them can overlap for a moment.
- People on a pavement can walk through the bus shelter.
- The family waits on the corner of the square, not on the pavement, because a child may lay a car lane in the first space.
- The people in the band are counted on a schedule that ends at the model's numbers. They are not triggered by each vehicle that leaves the street.
- The walking people do not move their legs; they bob.
- The cards on the "Keep a street" screen cover the lower half of the picture and their words are small.

## What I did not check

- I did not play it by hand with a real mouse on a real graphics card. I only saw it through the recording browser, which draws in software at less than one picture each second.
- I did not hear the sounds.
- I did not try every one of the streets a child can lay, only the first street, the sample child's street and Florence's three.
- I did not try window sizes other than 1280 by 720.
- I did not try it inside another page.

## The owner's four questions

**Is it long enough?** Probably yes for ten minutes. Four runs of about twenty-five seconds, the building, the two requests to Florence and the keeping come to about eight or nine minutes for a child who reads everything.

**Does it need more activities or scenes?** Not more activities. One more scene would help: a short look at what each of Florence's three streets gave up, side by side, before the child keeps one.

**Am I proud of it?** I am proud of the model, of Florence's honest search, and of the high view of the six spaces. I am not yet proud of the traffic at the junctions or of the ending, which I changed late and saw only once.

**Am I impressed by the experience?** Partly. Laying a strip and seeing it unroll, and seeing the count of people fill, should feel good. I cannot honestly say more until someone has played it at full speed.
