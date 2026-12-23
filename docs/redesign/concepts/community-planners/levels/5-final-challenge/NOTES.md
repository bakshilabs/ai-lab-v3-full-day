# Level 5, the final challenge: notes from the builder

Five neighbours have a wish for the Square and there are four places. The child hears wishes, puts pieces in the places by hand or asks Florence for a plan, watches a Saturday, changes the Square as often as wanted, and keeps it. Greta then comes with the cart and the piece that waits, and the child goes on to the dream neighbourhood or to the photograph.

**Files.** `model.js` holds what a Saturday does, `square.js` draws the Square and the film, `outside.js` draws the hand-over in the street, `level.js` runs the steps, `words.js` holds the sentences.

**Which button carries the turning outline**, one at a time:

- "Next" on an instruction page, and on the sentence after the Square is kept.
- Amir's card, until a neighbour has been clicked or a piece placed.
- "Ask Florence", whenever the wishes on the slip have changed since she was last asked.
- "Let Saturday happen", whenever there is a piece in the Square and it has changed since the last Saturday.
- "Keep this Square", when nothing has changed since a Saturday in which nobody was unhappy.
- "Make it my own" at the hand-over.
- Nothing while a plan or an old photograph is on show, because using it is the child's choice, and nothing on "Pause".

**Hand-over to the game.** The level sends `{ planners: 'end', part: 'square', ... }` when the child leaves, writes `square` in the record, and step 5 as finished. `rewards.done` becomes true, `rewards.postcard` is a copy of the record, and `rewards.stamp` is true when three quarters of the discoveries have been made.

**Counts from the careful play.** Twenty-two decisions, two presses that only move on, and never more than twelve seconds without something to do. The careless play made twelve decisions.

**The proud test, as far as a builder can answer it.** Long enough: yes, a careful child sees three Saturdays. More activities or scenes: no, the Saturdays differ with each arrangement. Proud: yes. Impressed: yes for the Saturdays and for the clash of the stall and the play corner. Movement and sound have not been judged on a fast machine. These answers are a first filter only.

**Checks.** `play.mjs` (careful), `play.mjs --careless`, `play.mjs --own` and `mouse.mjs`, each with `--size`. This machine drew few pictures a second, so the film was paused where the page allowed it.
