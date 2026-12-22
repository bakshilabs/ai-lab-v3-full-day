// Made by make-words.mjs from ../../WORDS-WRITTEN.md. Do not change a sentence here.
export const WD = {
  "W9": "Sol {sol} of {total}",
  "W10": "You have seen this run already, so this time it goes twice as fast.",
  "W20": "Grow for ten sols",
  "W21": "A plant on Mars only gets what this rack gives it.",
  "W22": "The four controls are water, light, heat and feed. Each one has five settings.",
  "W23": "Press “Grow for ten sols” to see what your settings do to the plants.",
  "W23b": "Drag the water wheel to another setting, or click a setting.",
  "W23c": "Set the four controls as you like, and then grow the plants.",
  "W24": "The leaves are hanging limp, because the plant has too little water.",
  "W25": "The roots are brown, because the plant has too much water.",
  "W26": "The extra water has made the fruit bigger, but the roots are suffering for it.",
  "W27": "The stem is long, thin and leaning, because the plant is reaching for more light.",
  "W28": "The edges of the leaves are brown and crisp, because the plant has too much light.",
  "W29": "The leaves are small and purple, because the plant is too cold.",
  "W30": "The leaves are curled and flowers have dropped, because the plant is too hot.",
  "W31": "The leaves are pale between the veins, because the plant has too little feed.",
  "W32": "The leaves are dark with burnt tips, because the plant has too much feed.",
  "W33": "Nothing is wrong with this part of the plant.",
  "W34": {
    "tomatoes": "These plants are healthy and are carrying fruit.",
    "red lettuce": "These lettuces are healthy and growing well."
  },
  "W34b": {
    "tomatoes": "Your tomatoes have grown a good crop, but they still show a small sign of trouble. Click a part with a ring to read Yusuf’s note about it.",
    "red lettuce": "Your lettuces have grown a good crop, but they still show a small sign of trouble. Click a part with a ring to read Yusuf’s note about it."
  },
  "W35": "Your plants are growing, but they show some signs of trouble. Click a part of a plant to read Yusuf’s note about it.",
  "W36": "These plants are struggling. Click a part of a plant to read Yusuf’s note about it.",
  "W37a": "Grow red lettuce next",
  "W37b": "I have set the controls to what tomatoes like, so that we have tomatoes to pick.",
  "W37c": "These are red lettuces, and the controls are set as on the tomato care card. Now grow them.",
  "W37d": "Oh dear! A lettuce is not a tomato.",
  "W37e": "Compare the two care cards",
  "W37f": "I have set the controls to what red lettuce likes, so that there is lettuce to pick.",
  "W38": "A lettuce that is too warm or too brightly lit shoots up to flower, and it turns bitter.",
  "W38a": "A lettuce that is too warm shoots up to flower, and it turns bitter.",
  "W38b": "A lettuce that is too brightly lit shoots up to flower, and it turns bitter.",
  "W39a": "The two care cards have different numbers, because the two crops need different things.",
  "W39b": "Yusuf helped with the settings. The two care cards have different numbers, because the two crops need different things.",
  "W39c": "A good harvest is a balance. More is not always better.",
  "W39d": "Tune both crops again",
  "N23": "{Crop} care card"
};
export const CTRL = ["Water","Light","Heat","Feed"];
export const CROP = {"tomato":"Tomato","lettuce":"Red lettuce"};
export const fill = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : `{${k}}`));
