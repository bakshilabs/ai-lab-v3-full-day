// ["W1","W2","W3","W11","W12","W13","W14","W15","W16","W16b","W17","W18","W19"]
// Made by ../shared/words.mjs from ../../WORDS-WRITTEN.md. Do not change a sentence here.
export const WD = {
  "W1": "Mars Base is safe, and now twelve people need food that grows here. Click the sign that says “Mars Farm”.",
  "W2": "We are taking seedlings through the tube from Mars Base to the Garden Dome.",
  "W3": "Skip the ride",
  "W11": "Welcome! This dome is where our food will grow.",
  "W12": "This is Yusuf, who studies plants. A day on Mars is called a sol, and this is our first sol in the dome.",
  "W13": "Hello, I am Leila. That machine on the rail is Dibber.",
  "W14": "Dibber can learn to look after plants, but it has never grown anything yet.",
  "W15": "Choose a colour for Dibber’s band. You can change it as often as you like.",
  "W16": "Drag each seedling into a hole in the rack. You can also click a seedling and then click a hole.",
  "W16b": "That seedling has gone back to the trolley, so you can try again.",
  "W17": "These packets from Earth will not last. I want to cook real food for twelve people.",
  "W18": "First you will learn what these plants need. Then you will teach Dibber.",
  "W19": "Tune the greenhouse"
};
export const NAMES = {"N1":"Water","N2":"Light","N3":"Heat","N4":"Feed","N5":"Plenty of food","N6":"Good to eat","N7":"Water left in the greenhouse tank","N8":"Healthy plants","N9":"Biggest tomato","N10":"Tallest plant","N11":"Fastest harvest","N12":"Least water used","N13":"Water left in the greenhouse tank","N14":"Water left for everyone","N15":"Plates filled for everyone","N16":"Healthy plants"};
export const fill = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : `{${k}}`));
