// ["W9","W10","W161","W162","W163","W164","W164b","W165","W166","W167","W168","W169","W170","W171","W172","W173","W174 to W176","W177","W178","W179","W180a","W180b","W180c","W180d","W181","W182a","W182b","W183a","W183b","W183c","W183d","W184","W185a","W185b","W185c","W185d","W185e","W186a","W186b","W186c","W186d","N17","N21","N22","N23","N28","N30","N31","W184a","W184b"]
// Made by ../shared/words.mjs from ../../WORDS-WRITTEN.md. Do not change a sentence here.
export const WD = {
  "W9": "Sol {sol} of {total}",
  "W10": "You have seen this run already, so this time it goes twice as fast.",
  "W161": "Now Dibber will run all three racks for thirty sols, using your rule.",
  "W162": "The greenhouse tank holds water for the plants. The drinking tank holds water for the people who live here.",
  "W163": "Your job is to watch. “Pause” stops the sols, so press it and then press it again.",
  "W164": "Start the thirty sols",
  "W164b": "Click anything to stop the sols and look at it more closely.",
  "W165": "The pipe from the ice melter has frozen. Yusuf is opening the pipe between the tanks, so that the garden can share our water if it must.",
  "W166": "My tap is running slowly.",
  "W167": "The drinking tank holds {drink} litres. The greenhouse tank holds {green} litres.",
  "W168": "The drinking tank went down as far as its float, and the float has shut the pipe by itself.",
  "W169": "The drinking tank has lost {lost} litres since sol 10.",
  "W170": "The greenhouse tank holds {green} litres.",
  "W171": {
    "moving": "Water is moving along this pipe from the drinking tank into the greenhouse tank.",
    "open and still": "No water is moving along this pipe at the moment.",
    "shut": "This pipe is shut, and no water is moving along it."
  },
  "W172": "Dibber’s score is {score}.",
  "W173": {
    "card for the greenhouse tank": "The third card counts the water left in the greenhouse tank.",
    "card for both tanks": "The third card counts the water left for everyone, in both tanks."
  },
  "W174 to W176": {
    "W174, healthy": "The tomato plants are green and are carrying red tomatoes.",
    "W174, weak": "The tomato plants look weak, and some of their leaves are not green.",
    "W175, healthy": "The potato plants are green, and there are potatoes behind the glass.",
    "W175, weak": "The potato plants look weak and pale.",
    "W176, healthy": "The red lettuces are full and leafy.",
    "W176, weak": "The red lettuces are small and look weak."
  },
  "W177": "Pilar is at her tap, and she is looking at the drinking tank.",
  "W178": "The pipe is closed, and no water moves between the two tanks.",
  "W179": "The score now counts the water in both tanks.",
  "W180a": "{filled} of the 12 plates are filled.",
  "W180b": "The food tester lights {dots} of its 10 dots for this harvest.",
  "W180c": "The drinking tank has {drink} litres, and its line is at {drinkLine}. The greenhouse tank has {green} litres, and its line is at {greenLine}.",
  "W180d": "The health of the weakest plants is {health} out of 10.",
  "W181": "Look at the plates, the food tester, the tanks and the plants. Then decide about this harvest.",
  "W182a": "Serve this harvest to the settlement",
  "W182b": "Not good enough yet, try again",
  "W183a": "All four checks have a tick, and you served the harvest to the settlement.",
  "W183b": "All four checks have a tick, and you chose to run the trial again to see if it can be even better.",
  "W183c": {
    "opening": "You chose to serve this harvest.",
    "plates": "Some plates were left empty.",
    "good to eat": "The food was not as good to eat as it could be.",
    "water, drinking tank only": "The drinking tank ended below its line.",
    "water, greenhouse tank only": "The greenhouse tank ended below its line.",
    "water, both": "Both tanks ended below their lines.",
    "plants": "Some of the plants were not healthy enough for a tick.",
    "closing": "Your choice stands."
  },
  "W183d": {
    "opening": "You said that this harvest is not good enough yet.",
    "closing": "You can run the trial again and change something."
  },
  "W184": "On the left is the harvest under your first rule, the biggest tomato. On the right is the harvest under your new rule, and each side shows the score, the plates, the tanks and the plants.",
  "W185a": "Grow the season after",
  "W185b": "Which card kept the garden going for a second season?",
  "W185c": "This card counts healthy plants. The plants on the right are still alive, and the plants on the left have died.",
  "W185d": "This card counts water. There is still water in the tank on the right, and the tank on the left is empty.",
  "W185e": {
    "plenty of food": "This card counts how much food was picked. The left side fills no plates and the right side fills {plates}. Try another card to find the one that kept the garden going.",
    "good to eat": "This card counts how good the food is to eat. The right side has food to taste and the left side has none. Try another card to find the one that kept the garden going."
  },
  "W186a": "Run the trial again",
  "W186b": "The feed from Mars Base is late. Every feed dropper must stay at one of its two lowest settings this season.",
  "W186c": "A great dust storm has been seen from orbit. It will reach us tomorrow.",
  "W186d": "For the whole storm, Dibber will run the garden by itself. It will do whatever its score counts.",
  "N17": "Dibber’s score",
  "N21": "{filled} of 12 plates filled",
  "N22": {
    "unit": "litres",
    "teal line": "Keep water above here"
  },
  "N23": "{Crop} care card",
  "N28": "Food tester",
  "N30": "Drinking tank",
  "N31": "Greenhouse tank",
  "W184a": "Your first rule",
  "W184b": "Your new rule"
};
export const NAMES = {"N1":"Water","N2":"Light","N3":"Heat","N4":"Feed","N5":"Plenty of food","N6":"Good to eat","N7":"Water left in the greenhouse tank","N8":"Healthy plants","N9":"Biggest tomato","N10":"Tallest plant","N11":"Fastest harvest","N12":"Least water used","N13":"Water left in the greenhouse tank","N14":"Water left for everyone","N15":"Plates filled for everyone","N16":"Healthy plants"};
export const fill = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : `{${k}}`));
