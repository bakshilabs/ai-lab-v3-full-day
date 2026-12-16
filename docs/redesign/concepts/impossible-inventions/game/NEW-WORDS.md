# Words the shared yard needs that no plan gives

These are sentences a child would read that the builder of the shared yard found missing. The builder wrote none of them. Each place in the code holds an empty string (`''`) until the writer supplies the words, and nothing in the yard shows an empty string as text.

## Tickets of Popper's ideas that have no claim

The briefs name these ideas but give no sentence for their ticket. Each needs one short claim in Popper's boastful voice, in the same form as "Keeps any fish stylish in all weathers." They are in `yard/popper-data.js`, field `ticket`.

1. The Cloud Leash (an idea for nobody; Crazy Brief's row 1 begins with it).
2. Soup Socks (an idea for nobody).
3. Roller Skates for a Sausage (a sample of Crazy Brief).
4. The Hurry Hat (a sample of Crazy Brief).
5. The Ball Flinger (a sample of Crazy Brief).
6. The Giggle Glove (a sample of Crazy Brief).
7. Jet Boots for Grandmothers (a sample of Crazy Brief).
8. The Pogo Lift (a sample of Crazy Brief).
9. The Pocket Lift (a sample of Crazy Brief, for the rule "It must fit in a pocket").
10. Rocket Kennel with a Pillow (a sample of Crazy Brief's row 5).

## Words that are already listed in WORDS-NEEDED.md

These are listed there and are still empty in the yard's files:

- Item 46, the title of the fact card (`yard/discoveries.js`, `card.title`).
- Items 47 to 76, the `why` and `clue` sentences of the fifteen discoveries (`yard/discoveries.js`, every event).

# Words Idea Storm needs that no plan gives (builder of Idea Storm, 15 December 2026)

The builder wrote none of these as new sentences. Each place works now with the nearest written sentence, which is named below; all of them are in `levels/2-idea-storm/level.js`, in the object `W` and the two functions `doesPhrase` and `notTrue`.

1. **What Florence says when a stamp "Misses your rule" is true.** The brief gives the sentence for a part that breaks a rule ("The rocket boosters are loud. Your brief says quiet."), but none for a whole idea that misses a rule. The level now says only the second half, for example "Your brief says sparkle."
2. **What Florence says when the child's pointing is not true, for every part other than the brief's two examples.** The brief gives "The comfy pod makes no noise." and "Nothing about the comfy pod is hard. It is padded." The level builds the same two forms for every other part, for example "The bucket makes no noise." and "Nothing about the tin tub is hard.", and for the stairs rule it uses item 21 ("This idea goes up beside the stairs, so it leaves them free.") or "Point to the part that breaks that rule." The writer may want a sentence of its own for each part.
3. **What Florence says when the child clicks the rule "sparkle" or "fast" for a part, or for a whole idea that does not miss it.** The level now repeats "Which rule on your brief does it break? Click the rule."
4. **The short name of the stairs rule inside a sentence.** The level says "Your brief says stairs free." and "Breaks your rule: stairs free", made from the brief's forms. A smoother wording may be wanted.
5. **The form "is hard" for a part that breaks "gentle" without a bump** (the tin tub and the bucket), made from item 22's forms, for example "The tin tub is hard. Your brief says gentle."
6. **The end sentence when a number is one.** The brief's example has plural numbers only; the level writes "1 part", "1 different idea" and "threw out 1 idea" in the same sentence.

# Words Frankenstein Builder needs that no plan gives (builder of Frankenstein Builder, 15 December 2026)

The builder wrote none of these as new sentences. Each place works now with the nearest written sentence or with a form made from the brief's own examples; all of them are in `levels/3-frankenstein-builder/level.js`, in the object `W` and the functions `tagWords`, `tryOf` and `sourcesList`.

1. **What Florence says when a way up or an extra is let go in the wrong place.** The brief gives only the seat's sentence ("A seat goes in the cradle in the middle."). For the others the level repeats the third instruction page: "Drag a part to the stand. Or click the part and then click where it goes."
2. **The short reasons inside "The chalkboard shows 2 things in the way: ...".** The brief gives one ("it cannot lift him"). The level makes the others from the chalk lines: "the bucket is too small for a long dog", "there is nothing for him to ride in", "it goes up on the stairs", "it has no sparkle" and, for example, "the rope hoist is slow", joined with commas and "and".
3. **The sentence when the child presses "Name my invention" while the newest try still shows something in the way.** The level says "The chalkboard still shows 1 thing in the way. You can change it here, or find out more in the Crash Dome." (with "things" and "them" for more than one), made from the result sentence. A second press goes on to the name.
4. **The tag sentences the brief gives only one example of**, made in the same form for every pair: "The balloon bunch can carry the wicker basket and Pickle." (any way up that can carry the seat), "With Pickle in it, it is more than the balloon bunch can carry." (a seat other than the tin tub that is too heavy), "The cushion makes the kennel pod softer." (the cushion on any seat), "The kennel pod already keeps a dog in. The strap adds nothing." and "The strap keeps a dog in the hammock."
5. **The line under the dial before a way up is fitted.** The brief's line names the way up; with none fitted the level says only "Weight 9." and so on.
6. **"He fits in the tin tub."** and the like for every seat, made from the brief's "He fits in the kennel pod."
7. **The end sentence for other inventions.** The brief's example has three parts from three ideas. The level groups parts that came from the same idea ("the rope hoist and the bucket from one idea, ...") and goes on with "from a third", "from a fourth" and "from a fifth". It names parts by their full names, so the brief's "the strap" is said as "the safety strap".
8. **The tabs of earlier tries** say "Try 1", "Try 2" and so on, as the brief gives; the slate that shows an earlier try again has the same words above it.

## Crash Test (levels/4-crash-test/)

The builder wrote none of these as new sentences. Each place works now with the nearest written sentence, or with a form made from the brief's own examples; all of them are in `levels/4-crash-test/level.js`, in the object `W` and the functions `cardWords`, `wrongWords` and `standing`.

1. **Florence's sentence when the weigh-in fails.** The level repeats the plate's own sentence (for example "Weight 16, and the balloon bunch can carry 8. It could not lift him.").
2. **The label on a part for tests other than the rain.** The brief gives "Failed in the rain". The level says "Failed in the weigh-in", "Failed in the ride" and "Failed in the wriggle" in the same form.
3. **The card of what went wrong**, for cases other than the brief's two (the cardboard roof in the rain, and the tin tub with the balloons). The level shows the plate's sentence for the reading that failed.
4. **Florence's sentence when the child clicks a part that did not fail**, other than the rope hoist with the kennel pod in the rain ("The rope held in the rain. Watch what happens to the roof."). The level says the replay's instruction again: "Find the moment it went wrong, and click the part that failed."
5. **"It took 1 change to get here."** and **"It took 0 changes to get here."**, made from the brief's plural form.
6. **"It still fails in the ride."** and the joined list when several tests still fail ("in the ride and the rain"), made from the brief's single example.
7. **The double-speed note** when the four tests run again together. The level borrows the sentence of level 3's brief.
8. **Florence's standing sentence after a change**, before the tests are run again. The level uses the plates' "Not tested since your change".
9. **Florence's held sentence after the first ride.** The level joins the plate's three reading sentences ("The egg is whole. His ears stayed down. It is quiet. Gus walked down the stairs.").

## Inventor Showdown (levels/5-inventor-showdown/)

1. **The ride sentence when Pickle gets in by the low step** (no "Gus had to lift him in."). The level says only "Pickle rode up to the loft." and the rain sentence.
2. **Evidence for the stairs** on the judges' board and in the ride sentence ("Mr Bao walked down his stairs" or not). The level shows the ticket's words alone.
3. **The photograph captions** other than the brief's example ("With the rocket boosters: Pickle hid, and the egg smashed."). The level makes them as "With <the part>: <the ride sentence>" or "<The name>: <the ride sentence>".
4. **Florence's ride sentences** for Tin Pickle beyond the brief's example; the level joins the Crash Dome's plate sentences ("The egg is smashed.", "His ears sprang up. It is loud.", "He fell out.") and "Pickle is under the bench."
5. **Florence's sentence when a ribbon slips**, other than the brief's Juno-and-stairs example. The level says the defence instruction again.
6. **The "nothing answers" sentence for Ms Fizz**, and for the glitter trail. The level fills the brief's Juno sentence with her name and her part ("You could try her horn ...").
7. **What Nan Dot says at "Meets its brief" when the low step is missing** (the brief's example is about staying dry). The level uses her request about the low step.
8. **The forms of the closing sentence** other than the brief's example: one request turned down, none turned down, the brief not met ("The Sausage Lift meets 2 of the 3 rules.").
9. **The judges' board lines** for "gentle", "stairs free", "sparkly" and "fast". The level shows the ticket's words, with the egg's sentence after "gentle".
10. **A ride that never lifts** uses the Crash Dome's weigh sentence ("Weight 13. The rope hoist can carry 16.") after "Tin Pickle rode."

## The Prize-Giving (levels/6-prize-giving/)

The builder wrote none of these as new sentences. Each place works now with a form made from the brief's or WORDS-WRITTEN's own examples; they are in `levels/6-prize-giving/level.js` (the object `W` and the function `longNotes`) and `levels/6-prize-giving/quiz.js` (the object `QW`).

1. **The debrief's "Pickle rode it." card when only Tin Pickle could ride.** The level says "At the tower, only Tin Pickle could ride it."
2. **The singular and plural forms of the counts on the debrief's second page** ("1 test" and "2 tests", "1 change" and "2 changes", "1 part" and "7 parts", "1 idea" and "6 ideas"), made from the brief's single example.
3. **The second page's sentence about a request turned down with Ms Fizz's evidence**, made in the form of the brief's Juno example ("You answered Ms Fizz with your brief.").
4. **The invention's name with "the"** ("the Sausage Lift") inside sentences, where the brief's example uses a name without it.
5. **The sentence for a part that breaks two rules** in question 1, made from WORDS-WRITTEN item 25 ("... gives a hard bump ...").

# Words the joined game needs that no plan gives (builder of the joined game, 16 December 2026)

The builder wrote none of these. Each place works now with the nearest written sentence, borrowed from the other games' joined pages (Power City's `game/game.js`), and is in `game/game.js`, object `W`.

1. **The question that "Start a new game" asks before it clears the game.** The direction says what the button clears but gives no question. The game asks "Start again from the beginning?" (the first sentence of Power City's question, without its second sentence about the city going dark), with the two answers "Yes, start a new game" and "No, keep my game" from the other games. The writer may want a second sentence about the yard, for example what the child's shed and invention will go back to.
2. **The music button's words**, "Music on" and "Music off", are the other games' words.
3. **The words under the pointer beside the round globe button** on the yard map, "World map", are the other games' words.
4. **Florence's sentence on the yard map when the invention is not ready and a level is still waiting** (after the Showdown and before the closing). The game says item 44 and then item 43, for example "The Sausage Lift is not ready for Pickle yet. You can go back into any level to change it. Next is The Prize-Giving. Click its banner." The writer may want one sentence for this case.
5. **The name of the closing in item 43** comes out as "Next is The Prize-Giving." with a capital T, because the level's name is "The Prize-Giving".
