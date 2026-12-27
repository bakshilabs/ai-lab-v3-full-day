// The Night Fault: every sentence, copied from ../../WORDS-WRITTEN.md (W171 to W189, W274 to W280 and the names of Part B). play.mjs compares this file with that one. Nothing is written here.
export const NAME = { noor: 'Commander Noor', keeper: 'Keeper' };
export const HEADS = ['What went in', 'What came out'];
export const STAGE = { sensor: 'sensor', data: 'data', brain: 'brain', decision: 'decision', action: 'action' };
export const B = { battery: 'See the battery', sensor: 'See the power sensor', control: 'Back to the Control Room', repair: 'Repair what I marked', back: 'Put it back', again: 'Try the night again', go: 'Go on' };
export const TITLE = ['Mars Base', 'The Night Fault'];
export const W = {
  W171: "It is 02:10, and the lights, the heat, the air and the water all changed in the same minute.",
  W172: "I have been told that there is no power left. I am saving power in the heat, the water and the air.",
  W173: "The board shows all three lines. You can click any tile to open it.",
  W174: "This is the {stage} stage of the {system} line. Look at what went in and what came out.",
  W175: "Two things went into the {system} brain, the reading from the room and the message “power: 0”. What came out was “save power”.",
  W176: "Both of these brains were told that the power is at 0.",
  W177: "This pipe brings the power message from a sensor outside.",
  W178: "This sensor measures how much power the base has. Its window shows 0.",
  W179: "The glass tube on the battery shows 7.",
  W180: "The power sensor shows 0, and the glass tube on the battery shows 7.",
  W181: [
    "Emeka changed that card, which took 20 seconds. Keeper is still saving power, and that system’s glass gauge dropped by 2.",
    "Keeper was restarted and every machine stopped for a moment. All three glass gauges dropped by 1, and Keeper chose to save power again.",
    "That part was opened and found in order. It took 20 seconds.",
    "Emeka looked under the floor and found that the violet pipe was sound. It took 20 seconds.",
    "Emeka read the glass tube on the battery, and it shows 7. Nothing was changed."
  ],
  W182: "Hold the mouse button and brush across the glass, or click on the glass.",
  W183: "The power sensor shows 7, and Keeper has stopped saving power.",
  W184: [
    "You saw what the brains had been told, you followed the violet line outside, and you brushed the dust from the sensor.",
    "You followed the violet line outside, and you brushed the dust from the sensor."
  ],
  W185: "How can the base make sure that one dusty sensor never does this again?",
  W186: "A second sensor on the battery’s glass tube gives Keeper another reading to compare.",
  W187: "A roof over the power sensor will help to keep dust off its glass.",
  W188: "Scoot will brush the sensor every evening, so that dust does not build up.",
  W189: "The base is safe, and every part of it is working together.",
  W274: "The storm is waiting.",
  W275: "A gauge is at 0. Suits on, everybody, and out to the rover.",
  W276: "The night was lost this time. Everybody is safe, and the tiles you opened are still marked.",
  W277: "The wind is dropping a little.",
  W278: "The three glass gauges show 8, and all three are falling together.",
  W279: [
    "The heat gauge dropped by 2 while the new card learned the room.",
    "The water gauge dropped by 2 while the new card learned the room.",
    "The air gauge dropped by 2 while the new card learned the room."
  ],
  W280: "Every machine stopped for a moment while Keeper restarted, and all three gauges dropped by 1.",
  W300: "Look at the glass tube on the battery, and click it to see what it shows.",
  W311: { stage: "Emeka is working on the {stage} stage of the {system} line, and the clock keeps running while he works.", battery: "Emeka is checking the glass tube on the battery, and the clock keeps running while he looks.", wire: "Emeka is checking the violet pipe under the floor, and the clock keeps running while he works." }
};
