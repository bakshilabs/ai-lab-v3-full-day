// Data Pipes: every sentence, copied from ../../WORDS-WRITTEN.md (W45 to W70 and the names of Part B). play.mjs compares this file with that one. Nothing is written here.
export const NAME = { emeka: 'Emeka', idris: 'Idris' };
export const SIGNAL = { heat: 'heat', water: 'water', air: 'air', alarm: 'door alarm' };
export const W = {
  W45: "You are under the floor now. The lit shapes in the pipes are the sensors’ data on its way to Keeper.",
  W46: "A triangle is heat data, a drop is water data and a ring is air data.",
  W47: "Click “Send the data” and watch where it goes.",
  W48: "The heat data ran out of an open pipe end. Keeper was told nothing about the Bunk Room.",
  W49: "The {signal} signal ended at its own funnel.",
  W50: "The {signal} signal ran out of an open pipe end.",
  W51: "The {signal} signal ended at the {other} funnel.",
  W52: "The {signal} signal ended at a wall display.",
  W53: "Every signal reached its own funnel and no other.",
  W54: [
    "The heat number, 14, went to the water brain, and the tank only holds 10. The brain did the right thing for that number, so Scoot opened the drain.",
    "The air number, 8, went to the heat brain, which read it as 8 degrees. The brain did the right thing for that number and turned the Common Room heater up to full."
  ],
  W55: "The {signal} signal did not reach any funnel, so Keeper was told nothing by it.",
  W56: "The air brain was told two different numbers in turn, 14 and 8.",
  W57: "The right data has reached the right brain, so the Bunk Room heater has come on by itself.",
  W58: "Emeka has added some new parts to the pipes.",
  W59: "This is the door alarm, and it must reach Keeper before anything else. I have added a copier too, so people can read the heat on a wall.",
  W60: "A coil makes data late, and the wide pipe is the quick way. A copier sends the same data to two places.",
  W61: "Keeper’s lamp turned after 2 seconds.",
  W62: "Keeper’s lamp turned after 5 seconds, because the bells shared the wide pipe with the water.",
  W63: [
    "Keeper’s lamp turned after 8 seconds, because the bells went round the coil.",
    "Keeper’s lamp turned after 11 seconds, because the bells went round the coil and shared the wide pipe with the water."
  ],
  W64: [
    "The wall in the Bunk Room now shows the heat.",
    "The board in the Control Room now shows the heat."
  ],
  W65: "Every sensor’s data now reaches the right funnel.",
  W66: "The Bunk Room heater is clicking on and off every few seconds.",
  W67: "You followed one signal all the way to the end of its path.",
  W68: "You saw what happened upstairs when a signal did not reach its own funnel.",
  W69: "You changed the junctions, sent the data again and checked that every signal reached its own funnel.",
  W70: [
    "Where every signal went",
    "How quickly the door alarm arrived",
    "The heat on a wall"
  ]
};
export const B = { send: 'Send the data', test: 'Test the door alarm', back: 'Put the pipes back as Emeka left them', another: 'Try another way', keep: 'Keep these pipes', follow: 'Follow it', showMe: 'Show me', next: 'Next' };
export const TITLE = ['Mars Base', 'Data Pipes'];
