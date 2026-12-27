// ["N32","N33","N35","N27","N36","W206","W207","W208","W209","W210","W211","W212","W213","W214","W215","W215b"]
// Made by ../shared/words.mjs from ../../WORDS-WRITTEN.md. Do not change a sentence here.
export const WD = {
  "N32": [
    "Crops",
    "Decorations",
    "Light",
    "Water",
    "Dibber’s rule"
  ],
  "N33": [
    "Tomato",
    "Red lettuce",
    "Potato",
    "Climbing bean",
    "Strawberry",
    "Pumpkin",
    "Sunflower"
  ],
  "N35": [
    "String of lights",
    "Bunting",
    "Bench",
    "Wind mobile",
    "Painted pot",
    "Gnome in a space helmet",
    "Bee box",
    "Fountain",
    "Ring of rocks",
    "Flag"
  ],
  "N27": "kilograms",
  "N36": "litres",
  "W206": "Grow",
  "W207": "Undo",
  "W208": "Fresh start",
  "W209": "Can you grow three different crops in one growing and keep the tank above its line?",
  "W210": "This dome is your own. Choose things from the shelf and press “Grow”, and nothing here will be checked.",
  "W211": "This dome is yours, and you can leave whenever you like.",
  "W212": {
    "Plenty of food": "Dibber’s score counts how many kilograms of food are picked.",
    "Good to eat": "Dibber’s score counts how good the food is to eat.",
    "Water left in the greenhouse tank": "Dibber’s score counts the water left in the greenhouse tank.",
    "Healthy plants": "Dibber’s score counts how healthy the plants are.",
    "Biggest tomato": "Dibber’s score counts how wide the biggest tomato is.",
    "Tallest plant": "Dibber’s score counts how tall the tallest plant is.",
    "no card in play": "Dibber’s score is counting nothing at the moment."
  },
  "W213": "Leave the Studio",
  "W214": "Keep my garden",
  "W215": "Clear my garden",
  "W215b": "Do you want to clear your garden and start again?"
};
export const NAMES = {"N1":"Water","N2":"Light","N3":"Heat","N4":"Feed","N5":"Plenty of food","N6":"Good to eat","N7":"Water left in the greenhouse tank","N8":"Healthy plants","N9":"Biggest tomato","N10":"Tallest plant","N11":"Fastest harvest","N12":"Least water used","N13":"Water left in the greenhouse tank","N14":"Water left for everyone","N15":"Plates filled for everyone","N16":"Healthy plants"};
export const fill = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : `{${k}}`));
