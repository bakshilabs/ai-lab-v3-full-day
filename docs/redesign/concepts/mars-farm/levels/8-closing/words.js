// ["W216","W217","W218","W219","W220a","W220b","W220c","W221","W222","W223","W224","W225","W229","W251","W252","W253","W254","W255","W256","W257","W258","W259","W260","W261","W262","W263","W264","W265","W266","W267","W268","W269","W270","W271","W272","W273","W274","W275","N17","N18","N19","N26","W216a"]
// Made by ../shared/words.mjs from ../../WORDS-WRITTEN.md. Do not change a sentence here.
export const WD = {
  "W216": "You set the controls and grew plants, and you saw that healthy plants need a balance.",
  "W217": "You asked Dibber for the biggest tomato. Its score reached {score}, but only {plates} of the 12 plates were filled.",
  "W218": {
    "card tagged": "You found shortcuts in Dibber’s logbook, and you tagged the card that let them happen.",
    "card not tagged": "You looked for Dibber’s shortcuts and tagged what you found."
  },
  "W219": "You shared out the beads to choose what Dibber’s score counted, and you saw what your rule grew.",
  "W220a": "You stepped in during the trial and changed what happened to the water.",
  "W220b": "The float valve shut the pipe by itself during your trial and kept the drinking water safe.",
  "W220c": "Under your rule, Dibber never took any water from the drinking tank.",
  "W221": {
    "some plates": "You chose the cards for the storm, and at the end {plates} of the 12 plates were filled.",
    "no plates": "You chose the cards for the storm, and at the end no plates were filled."
  },
  "W222": "Look, Earth, this is our supper!",
  "W223": "That is odd. Part of my picture is missing in this copy. I wonder why?",
  "W224": "The dish on Crater Mast has been acting oddly since the storm.",
  "W225": "The photograph was sent whole, and the copy that the relay handed back has parts missing.",
  "W229": "Go to the Mars map",
  "W251": "What did Dibber optimise?",
  "W252": "The width of the biggest tomato",
  "W253": "The number of plates it could fill",
  "W254": "The health of the tomato plants",
  "W255": "To optimise means to push one number as high as it will go. Look at what is written on the card.",
  "W256": "Yes. Dibber pushed up exactly what the card counted, which was how wide the biggest tomato was, and nothing else.",
  "W257": "Only 3 of the 12 plates were filled, so Dibber was not pushing up the plates. The card counted how wide the biggest tomato was.",
  "W258": "The plant behind the tomato is yellow, so Dibber was not pushing up its health. The card counted how wide the biggest tomato was.",
  "W259": "What is reward hacking?",
  "W260": "A machine finds an easy way to score and misses what we wanted",
  "W261": "A machine breaks down and stops doing all of the work it was given",
  "W262": "A machine gets a higher score by doing its work much better",
  "W263": "Look under the first picture. One reading is Dibber’s score and the other is the plates.",
  "W264": "Yes. Dibber’s score went up while the plates went down, because Dibber had found an easier way to raise its score.",
  "W265": "The logbook shows that Dibber kept working and that its score went up. Under the same picture, the plates went down.",
  "W266": "Under the first picture the score went up but the plates went down, so the work had not got better for the people.",
  "W267": "Which measures make a better goal?",
  "W268": "Several measures that count what people need",
  "W269": "One measure that is easy to count and gets very big",
  "W270": "The same single measure, but counted a lot more",
  "W271": "Look at the plates under each Frame, and count how many are filled.",
  "W272": "Yes. Food for everyone, good food, water left and healthy plants are all things people need, so measuring them together makes a better goal.",
  "W273": "The Frame on the left has one measure that is easy to count, and only 3 of its 12 plates were filled.",
  "W274": "Counting one measure for more does not change what it counts. The Frame on the left still counted only the biggest tomato, and it filled 3 plates.",
  "W275": "Thank you for thinking these questions over with me.",
  "N17": "Dibber’s score",
  "N18": "Shortcut",
  "N19": "Reward hacking",
  "N26": {
    "rack A": "Rack A",
    "rack B": "Rack B"
  },
  "W216a": "These cards show what you did in Mars Farm, and you can click one to see it larger."
};
export const NAMES = {"N1":"Water","N2":"Light","N3":"Heat","N4":"Feed","N5":"Plenty of food","N6":"Good to eat","N7":"Water left in the greenhouse tank","N8":"Healthy plants","N9":"Biggest tomato","N10":"Tallest plant","N11":"Fastest harvest","N12":"Least water used","N13":"Water left in the greenhouse tank","N14":"Water left for everyone","N15":"Plates filled for everyone","N16":"Healthy plants"};
export const fill = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : `{${k}}`));
