// ["W9","W10","W90","W91","W92","W93","W94","W95","W96","W97","W98","W99","W100","W101","W102","W103","W104","W105","W106","W107","W108a","W108b","W109a","W109b","W109c","N19","N26","N27","N17","N36"]
// Made by ../shared/words.mjs from ../../WORDS-WRITTEN.md. Do not change a sentence here.
export const WD = {
  "W9": "Sol {sol} of {total}",
  "W10": "You have seen this run already, so this time it goes twice as fast.",
  "W90": "Our tank is low this month. The water must not go below the teal line.",
  "W91": "There are {tank} litres in this tank, and the teal line is at {line} litres.",
  "W92": "These four cards are four things that a score could count. Click a card to see what the old card did to it.",
  "W93": "When Dibber grew the giant tomato, the rack gave {kg} kilograms of food.",
  "W94": "When Dibber grew the giant tomato, the food tester lit {dots} of its 10 dots.",
  "W95": "When Dibber grew the giant tomato, there were {litres} litres of water left in the tank.",
  "W96": "When Dibber grew the giant tomato, the health of the plants was {health} out of 10.",
  "W97": "The beads decide how much each card counts. Drag a bead onto one of the rods.",
  "W98": "You have eight beads. A card with more beads counts for more, and a card with no beads is not counted.",
  "W99": "Run rack {letter}",
  "W100": "All four checks have a tick on this test rack.",
  "W101": "Look at the row under the rack. You can change the beads and run the other rack.",
  "W102": "This rack gave {kg} kilograms of food. It needed {needed} kilograms for a tick.",
  "W103": "The food tester lights {dots} of its 10 dots. It needed {needed} dots for a tick.",
  "W104": "There are {litres} litres of water left in the tank. It needed at least {line} litres for a tick.",
  "W105": "The health of the plants is {health} out of 10. It needed {needed} for a tick.",
  "W106": "What changed between these two results?",
  "W107": "Keep this rule",
  "W108a": "Your rule passed a short test on one rack. A whole season will test it next.",
  "W108b": {
    "plenty": "There was not enough food for a tick.",
    "good to eat": "The food was not good enough to eat for a tick.",
    "water": "The water in the tank ended below the teal line.",
    "plants": "The plants were not healthy enough for a tick.",
    "closing": "A whole season will test your rule next."
  },
  "W109a": "Share the beads again",
  "W109b": "Try a different month",
  "W109c": "The tank is full this month, and we need four more plates of food.",
  "N19": "Reward hacking",
  "N26": {
    "rack A": "Rack A",
    "rack B": "Rack B"
  },
  "N27": "kilograms",
  "N17": "Dibber’s score",
  "N36": "litres"
};
export const NAMES = {"N1":"Water","N2":"Light","N3":"Heat","N4":"Feed","N5":"Plenty of food","N6":"Good to eat","N7":"Water left in the greenhouse tank","N8":"Healthy plants","N9":"Biggest tomato","N10":"Tallest plant","N11":"Fastest harvest","N12":"Least water used","N13":"Water left in the greenhouse tank","N14":"Water left for everyone","N15":"Plates filled for everyone","N16":"Healthy plants"};
export const fill = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : `{${k}}`));
