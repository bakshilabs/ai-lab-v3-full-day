// Fault Chase: every sentence, copied from ../../WORDS-WRITTEN.md (W102 to W132 and the names of Parts B and P). play.mjs compares this file with that one. Nothing is written here.
export const NAME = { noor: 'Commander Noor', emeka: 'Emeka', mei: 'Mei' };
export const STAGE = { sensor: 'sensor', data: 'data', brain: 'brain', decision: 'decision', action: 'action' };
export const HEADS = ['What went in', 'What came out'];
export const ROOM = { common: 'Common Room', store: 'Storeroom' };
export const STAMP = { healthy: '', fault: 'Fault here' };
export const B = { change: 'Change this part', back: 'Put it back', repair: 'Repair the stage I marked', again: 'Chase it again', next: 'Next' };
export const TITLE = ['Mars Base', 'Fault Chase'];
export const W = {
  W102: "Scoot only does what Keeper’s decision card says. So we start with the action and go backwards.",
  W103: "Click the action tile to open it.",
  W104: "The Common Room is dark, and four people are sitting in it. The other round button shows you another room.",
  W105: "In the action, the card “lights off in the Common Room” went in, and Scoot switched the lights off.",
  W106: "In the decision, the answer “the Common Room is empty” went in, and the card “lights off in the Common Room” came out.",
  W107: "In the brain, “no movement for ten minutes” went in, and the answer “the Common Room is empty” came out.",
  W108: "At the sensor’s end of the data pipe there is movement in the Common Room. At Keeper’s end there is no movement.",
  W109: "In the sensor, four people were at supper in the room, and “movement” came out on its window.",
  W110: "Here is what went into that stage and what came out of it.",
  W111: "What was your evidence for changing that part?",
  W112: "Found it! Two pipes were crossed down here, the Common Room’s and the Storeroom’s.",
  W113: [
    "You went back one stage at a time, from the action to the decision, the brain and the data. That is where the fault was.",
    "You looked at {stages}. You found the fault in the data."
  ],
  W114: "Scoot has found something new to do this evening, and it involves Gerald.",
  W115: "Scoot has watered Gerald five times this evening. The saucer is full!",
  W116: "In the action, the card “water Gerald” went in, and Scoot poured water.",
  W117: "In the decision, the answer “Gerald is thirsty” went in, and the card “water Gerald” came out.",
  W118: "In the brain, soil at 1 went in, and the answer “Gerald is thirsty” came out.",
  W119: "At the soil sensor’s end of the pipe the soil is at 1, and at Keeper’s end it is at 1 too.",
  W120: "The soil in Gerald’s pot is soaking, but the soil sensor is lying on the rim of the saucer. Its window shows 1.",
  W121: "Scoot has watered Gerald again all the same.",
  W122: "This time 8 went into the brain, and “Gerald is thirsty” came out. The line on this card is at 9.",
  W123: "Scoot has stopped watering, and Gerald’s saucer has been emptied.",
  W124: "Scoot is still watering Gerald too often.",
  W125: "Supper is finished at last, and a line of dust is crossing the two moons.",
  W126: "You looked at both of the rooms where something was wrong.",
  W127: "You opened two different stages in one chase.",
  W128: "You checked at least three stages and marked the faulty one before you changed any healthy part.",
  W129: "With the line that low, Gerald would be left dry.",
  W130: "The new sensor shows movement, just as the old one did.",
  W131: [
    "The lights in both rooms are now going on and off by turns. You can put the old card back.",
    "The lights stay on only while Emeka holds the switch. You can bring Scoot back."
  ],
  W132: "Keeper has made the same decision again."
};
