// ["W9","W10","W40","W41","W42","W43","W44","W45","W46","W47a","W47b","W48","W49","W50","W51","W52","W53","W54","W55","W56","W57","W57b","W58","W59a","W59b","W59c","W59d","W59e","N17","N21","N22","N23","N28","W56b"]
// Made by ../shared/words.mjs from ../../WORDS-WRITTEN.md. Do not change a sentence here.
export const WD = {
  "W9": "Sol {sol} of {total}",
  "W10": "You have seen this run already, so this time it goes twice as fast.",
  "W40": "Let’s send Earth a photograph of the biggest tomato on two planets!",
  "W41": "Dibber learns from one thing, which is its score. A card on the Score Frame says what that score counts.",
  "W42": "Drag the card to the hook, or click the card and then click the hook.",
  "W43": "Dibber changes one thing, and you measure the biggest tomato. If its score goes up, Dibber keeps the change.",
  "W44": "Drag the calliper closed on the tomato to measure how wide it is.",
  "W45": "Dibber cut flowers off the plants, and its score went up.",
  "W46": "Wow, look how big it is!",
  "W47a": "Let Dibber carry on",
  "W47b": "Keep measuring by hand",
  "W48": {
    "Biggest tomato": "Dibber’s score is how wide the biggest tomato is, in centimetres. It counts nothing else.",
    "Tallest plant": "Dibber’s score is how tall the tallest plant is, in centimetres. It counts nothing else.",
    "Fastest harvest": "Dibber’s score is how many sols sooner the harvest is picked. It counts nothing else.",
    "Least water used": "Dibber’s score is how many litres of water are saved. It counts nothing else."
  },
  "W49": "Dibber has tried every change, and none of them makes its score any higher. Dibber’s score is {score}.",
  "W50": "Oh! It is mostly water. Never mind, I can fill {plates} plates with it.",
  "W51": "Dibber’s score is {score}. The harvest filled {plates} of the 12 plates.",
  "W52": "This plant has one tomato, yellow leaves and brown roots.",
  "W53": "The plants have used {used} litres of water, and there are {left} litres left in the tank.",
  "W54": "The food tester lights {dots} of its 10 dots for this slice of the giant tomato.",
  "W55": "The food tester lights {dots} of its 10 dots for this tomato from rack 1.",
  "W56": "Twenty small tomatoes from rack 1 filled all 12 plates.",
  "W57": "One giant tomato filled 3 plates. You can still send the other crate.",
  "W57b": "Send the other crate",
  "W58": "Try counting something else",
  "W59a": "The score counted how tall the tallest plant was. Dibber grew the plants right up to the roof, and there are no tomatoes to eat.",
  "W59b": "The score counted how soon the harvest was picked. Dibber picked everything early and then gave less feed to be quicker still, so there are only small green tomatoes to eat.",
  "W59c": "The score counted how little water was used. Dibber turned the water off, and there is nothing to eat.",
  "W59d": "I wonder what Dibber did to make that tomato so big.",
  "W59e": "Dibber’s logbook shows every change it made. You can read it next.",
  "N17": "Dibber’s score",
  "N21": "{filled} of 12 plates filled",
  "N22": {
    "unit": "litres",
    "teal line": "Keep water above here"
  },
  "N23": "{Crop} care card",
  "N28": "Food tester",
  "W56b": "{count} tomatoes from rack 1 filled {filled} of the 12 plates."
};
export const NAMES = {"N1":"Water","N2":"Light","N3":"Heat","N4":"Feed","N5":"Plenty of food","N6":"Good to eat","N7":"Water left in the greenhouse tank","N8":"Healthy plants","N9":"Biggest tomato","N10":"Tallest plant","N11":"Fastest harvest","N12":"Least water used","N13":"Water left in the greenhouse tank","N14":"Water left for everyone","N15":"Plates filled for everyone","N16":"Healthy plants"};
export const fill = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : `{${k}}`));
