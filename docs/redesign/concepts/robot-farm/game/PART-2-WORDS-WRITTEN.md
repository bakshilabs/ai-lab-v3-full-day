# Robot Farm: the words for Part 2

Written for the "Words needed" section of `PART-2-PLAN.md`. Every text in a block quote is final and is to be copied word for word. A place in curly brackets is filled in by the game.

## The rewards

**R-title.** The postcard’s title.
> The Robot That Learned From You

**R-line.** Florence’s band at the reveal.
> You chose and changed the examples your robots learned from, and then you tested them when the season changed.

**R-fact-title.** The back of the postcard, title.
> The Strawberry-Picking Robot

**R-fact.** The back of the postcard.
> Scientists have built a robot with soft fingers that can pick delicate strawberries. It uses cameras and AI to find the fruit. It handles each strawberry very gently, so that it does not get squashed. This matters because strawberries are soft and can easily be damaged.

**R-invite.** Florence’s band on the invitation.
> Nell has given you a patch of Long Field and your own robot. Plant, dress and teach as you like. Nothing here is a test.

**R-challenge.** Under the invitation’s picture.
> Here is an idea to try. Make a tricky patch for your robot to learn from.

## The map and the ending

**M-after-harvest.** Florence’s band on the farm map, more than one crate.
> The market truck is loaded with your {n} crates of apples.

**M-after-harvest (one crate).** Florence’s band on the farm map.
> The market truck is loaded with your 1 crate of apples.

**E-after-questions.** The button after the three questions.
> Go on

## The questions

**Q-fp-digby.** Added to the reply after forms D and E of question 2.
> Digby said “weed” about a plant that was really a crop. People who build robots call this kind of mistake a false positive.

**Q-fp-pip.** Added to the reply about the red apples in the shadow.
> Pip said “rotten” about apples that were really good. People who build robots call this kind of mistake a false positive.

**Q3-ask-would.** Question 3, cases 3 and 4.
> With this book, Pip would ask Grandad Joe about this tomato. Why would Pip ask?

**Q3-label-would.** The label beside Pip, cases 3 and 4.
> With this book, Pip is not sure and would ask.

## My Robot Farm

**C-tab-plants.** Tab button.
> Plants

**C-tab-robot.** Tab button.
> My robot

**C-tab-things.** Tab button.
> Farm things

**C-tab-teach.** Tab button.
> Teach the robot

**C-plant-carrot.** Plant tool.
> Carrot

**C-plant-lettuce.** Plant tool.
> Lettuce

**C-plant-kale.** Plant tool.
> Kale

**C-plant-pumpkin.** Plant tool.
> Pumpkin

**C-plant-thistle.** Plant tool.
> Thistle

**C-plant-dock.** Plant tool.
> Dock

**C-plant-bindweed.** Plant tool.
> Bindweed

**C-hat-straw.** Under the pointer, hat button.
> Straw hat

**C-hat-woolly.** Under the pointer, hat button.
> Woolly hat

**C-hat-flowers.** Under the pointer, hat button.
> Flower crown

**C-thing-crate.** Farm thing tool.
> Crate of tomatoes

**C-thing-basket.** Farm thing tool.
> Basket

**C-thing-pumpkin.** Farm thing tool.
> Pumpkin

**C-thing-hen.** Farm thing tool.
> Hen

**C-thing-duck.** Farm thing tool.
> Duck

**C-thing-hive.** Farm thing tool.
> Beehive

**C-thing-scarecrow.** Farm thing tool.
> Scarecrow

**C-thing-lantern.** Farm thing tool.
> Lantern

**C-rain.** The weather button.
> Make it rain

**C-sun.** The weather button after rain.
> Bring the sun out

**C-send.** The button.
> Send the robot

**C-stop.** The button during a run.
> Stop the robot

**C-back.** The small button after a run.
> Put the plants back

**C-say-open.** Florence’s band when the patch opens.
> This patch and this robot are your own. Your robot learns only from the plants that you tag.

**C-say-tool.** Florence’s band while a plant or thing tool is selected.
> Click a glowing place to put it there.

**C-say-tag.** Florence’s band while “Keep” or “Pull” is selected.
> Click a plant to tie this tag to it. Tagged plants are your robot’s examples.

**C-say-run.** Florence’s band when a run begins.
> {name} is working along the rows, using the examples you gave.

**C-say-ran.** Florence’s band when a run ends.
> {name} has finished. Click any plant to see what {name} saw.

**C-eye-saw.** Heading on the card.
> What {name} saw

**C-eye-closest.** Heading on the card.
> The closest example in its book

**C-eye-kept.** The card’s sentence.
> {name} kept this plant, because its closest example was tagged “Keep”.

**C-eye-pulled.** The card’s sentence.
> {name} pulled this plant, because its closest example was tagged “Pull”.

**C-eye-unsure.** The card’s sentence.
> No example was close enough, so {name} was not sure and left this plant for you.

## Stage 2 additions

**C-eye-tie** (`NEEDED.eyeTie` in `../my-farm/words.js`). The card’s sentence, two equally close examples with different tags.
> Two examples were just as close, but one was tagged “Keep” and one was tagged “Pull”. So {name} was not sure and left this plant for you.

**C-hat-none** (`W.hats.none` in `../my-farm/words.js`). Under the pointer, hat button.
> No hat

**C-colour-red** (colour button in `../my-farm/main.js`).
> Red

**C-colour-teal** (colour button).
> Blue-green

**C-colour-purple** (colour button).
> Purple

**C-colour-blue** (colour button).
> Blue

**C-colour-orange** (colour button).
> Orange

**C-colour-green** (colour button).
> Green

**C-emblem-apple** (emblem button in `../my-farm/main.js`).
> Apple

**C-emblem-bee** (emblem button).
> Bee

**C-emblem-raindrop** (emblem button).
> Raindrop

**C-emblem-leaf** (emblem button).
> Leaf

## Stage 2 review additions

**C-eye-tie** (`NEEDED.eyeTie` in `../my-farm/words.js`). The card’s sentence, two equally close examples with different tags. This shorter sentence replaces the one under “Stage 2 additions”, so that it fits the card.
> Two examples were just as close, but their tags were different. So {name} was not sure and left this plant.

**C-clear** (`W.clear`). The small button after a run in which no plant was pulled.
> Take the flags away

**C-zone-shade** (`W.zone.shade`). Under a picture on the card. The same words as in Weed Hunt.
> In the oak’s shade

**C-zone-mud** (`W.zone.mud`). Under a picture on the card. The same words as in Weed Hunt.
> In the wet mud

**C-zone-sun** (`W.zone.sun`). Under a picture on the card. The same words as in Weed Hunt.
> In the hot sun

## Small faults additions (30 December 2026)

**C-eye-closest-two** The two closest examples in its book
