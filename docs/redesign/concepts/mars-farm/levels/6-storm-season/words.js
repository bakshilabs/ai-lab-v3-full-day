// ["W9","W10","W187","W188","W189","W190","W191","W192","W193","W194","W195","W196","W197a","W197b","W198","W199","W200","N17","N21","N34","N30","N31"]
// Made by ../shared/words.mjs from ../../WORDS-WRITTEN.md. Do not change a sentence here.
export const WD = {
  "W9": "Sol {sol} of {total}",
  "W10": "You have seen this run already, so this time it goes twice as fast.",
  "W187": "The storm will last forty sols. Nobody can go outside, and we cannot make any new water until it has passed.",
  "W188": "The greenhouse tank holds {green} litres and the drinking tank holds {drink} litres. The people need {need} litres to drink.",
  "W189": "You can ask each person what they need. Then hang up to four cards on the Score Frame, and remember that the top hook counts most.",
  "W190": "There are twelve of us to feed. I need every plate filled.",
  "W191": "Seed is short, so I need the plants to be alive when the storm ends.",
  "W192": "Please grow food that tastes of something!",
  "W193": "We need enough water for people to drink, as well as water for the plants.",
  "W194": "You can move a card to another hook, or put it back on the table.",
  "W195": "Start the storm",
  "W196": "Dibber is running the garden by what your cards count.",
  "W197a": "The storm has passed, and all four checks have a tick.",
  "W197b": {
    "plates": "Not every plate was filled.",
    "good to eat": "The food was not as good to eat as it could be.",
    "water, drinking water used": "The garden used some of the drinking water.",
    "water, float valve shut": "The garden used drinking water until the float valve shut the pipe.",
    "water, greenhouse tank empty": "The greenhouse tank ran dry.",
    "plants": "The plants were not healthy enough when the storm ended.",
    "closing": "You can try another set of cards."
  },
  "W198": "Try a different set of cards",
  "W199": "Supper is ready. Come and sit down, everyone!",
  "W200": "Your mission is complete. The Studio dome is open now, and it is yours to play in.",
  "N17": "Dibber’s score",
  "N21": "{filled} of 12 plates filled",
  "N34": {
    "above the hooks": "Counts most",
    "below the hooks": "Counts least"
  },
  "N30": "Drinking tank",
  "N31": "Greenhouse tank"
};
export const NAMES = {"N1":"Water","N2":"Light","N3":"Heat","N4":"Feed","N5":"Plenty of food","N6":"Good to eat","N7":"Water left in the greenhouse tank","N8":"Healthy plants","N9":"Biggest tomato","N10":"Tallest plant","N11":"Fastest harvest","N12":"Least water used","N13":"Water left in the greenhouse tank","N14":"Water left for everyone","N15":"Plates filled for everyone","N16":"Healthy plants"};
export const fill = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : `{${k}}`));
