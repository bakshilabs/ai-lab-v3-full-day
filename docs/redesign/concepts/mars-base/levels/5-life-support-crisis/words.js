// Life-support Crisis: every sentence, copied from ../../WORDS-WRITTEN.md (W133 to W165, W263 to W274 and the names of Part B). play.mjs compares this file with that one. Nothing is written here.
export const NAME = { noor: 'Commander Noor' };
export const HEADS = ['What went in', 'What came out'];
export const SYS = { air: 'air', heat: 'heat', water: 'water' };
export const RESPONSE = { trace: 'Find the faults at once', common: 'Everybody to the Common Room first', hand: 'Switch Keeper off and work by hand' };
export const ROOM = { bunk: 'Bunk Room', control: 'Control Room', water: 'Water Room' };
export const B = { model: 'Try it on the little base', choose: 'Choose this', base: 'See the whole base', another: 'Play another storm', plan: 'Try another plan', again: 'Try this storm again', other: 'Choose a different start', earlier: 'Earlier tries', go: 'Go on' };
export const TITLE = ['Mars Base', 'Life-support Crisis'];
export const W = {
  W133: "The storm is here.",
  W134: "Air, heat and water have all gone wrong at once.",
  W135: "Before you do anything for real, you can try each way of starting on the little base.",
  W136: "On the little base, the crew went to the faults at once. After 3 minutes and 45 seconds the air gauge showed 8, the heat gauge 5 and the water gauge 3.",
  W137: "On the little base, everybody walked to the Common Room first, which took 30 seconds. After 4 minutes and 25 seconds the air gauge showed 7, the heat gauge 6 and the water gauge 4.",
  W138: "On the little base, everybody worked a machine by hand. The three gauges stayed at 10, and Keeper’s eyes were dark.",
  W139: "Open a room and click one stage of its line.",
  W140: "This is the {system} sensor. One side shows what is in the room, and the other shows what the sensor says.",
  W141: "This is the {system} pipe. One side shows what went in at the sensor’s end, and the other shows what came out at Keeper’s end.",
  W142: "This is the {system} brain. One side shows what it was told, and the other shows what it answered.",
  W143: "This is Keeper’s {system} decision. One side shows what the brain answered, and the other shows the card Keeper chose.",
  W144: "This is the {system} machine. One side shows the order it was given, and the other shows what the machine is doing.",
  W145: [
    "The sensor shows {sensor}, but your tester beside it shows {tester}.",
    "The sensor shows {sensor}, and your tester beside it shows {tester} too."
  ],
  W146: [
    "The glass tube on the tank shows {tube}, but the water sensor shows {sensor}.",
    "The glass tube on the tank shows {tube}, and the water sensor shows {sensor} too."
  ],
  W147: [
    "The sensor was stuck because dust had blocked its opening. It is clear now.",
    "The sensor was stuck on one number. It has been mended.",
    "A junction under the floor had been turned the wrong way. It has been turned back.",
    "The line on the brain card was set wrongly. Now you can drag it."
  ],
  W148: "That part was in order, so there was nothing to mend.",
  W149: [
    "The work there bumped the heater’s valve shut, so the heat line needs a repair too.",
    "The work there bumped the pump’s valve shut, so the water line needs a repair too.",
    "The work there bumped the air maker’s valve shut, so the air line needs a repair too."
  ],
  W150: "With the line there, the pump has gone quiet.",
  W151: "With the line that high, the pump still runs too much.",
  W152: "With the line that low, the tank would run low.",
  W154: "The storm took {minutes} minutes and {seconds} seconds.",
  W155: "Air, heat and water",
  W156: "Care with healthy parts",
  W157: "Looking before repairing",
  W158: [
    "The three faults were at three different stages. They were in the air sensor, the heat pipe and the water brain.",
    "The three faults were at three different stages. They were in the air pipe, the heat brain and the water sensor.",
    "The three faults were at three different stages. They were in the air brain, the heat sensor and the water pipe."
  ],
  W159: "Every repair you sent found a fault.",
  W160: "Some repairs went to healthy parts, and each of those took time. Now you know where the real faults were.",
  W161: "The storm will blow all night.",
  W162: "You tried two different ways of starting on the little base.",
  W163: "You checked a room for yourself before you sent a repair there.",
  W164: "You opened each stage before you repaired it, changed no healthy part and got all three systems back in time.",
  W165: "Keeper is switched off, so there is nothing to see here until it is switched on.",
  W263: [
    "The air gauge is very low. If it reaches 0, we must all leave the base for the rover.",
    "The heat gauge is very low. If it reaches 0, we must all leave the base for the rover.",
    "The water gauge is very low. If it reaches 0, we must all leave the base for the rover."
  ],
  W264: [
    "The air gauge is at 0. Suits on, everybody, and out to the rover.",
    "The heat gauge is at 0. Suits on, everybody, and out to the rover.",
    "The water gauge is at 0. Suits on, everybody, and out to the rover."
  ],
  W265: "The storm was lost this time. Everybody is safe and warm in the rover, and the stages you opened are still marked.",
  W266: "The storm is easing a little.",
  W267: "The lowest figures on the glass gauges were {air} for air, {heat} for heat and {water} for water.",
  W268: [
    "No repair went to a healthy part.",
    "1 repair went to a healthy part.",
    "{number} repairs went to healthy parts."
  ],
  W269: [
    "The glass air gauge reached 0 at {time}, so the storm was lost this time.",
    "The glass heat gauge reached 0 at {time}, so the storm was lost this time.",
    "The glass water gauge reached 0 at {time}, so the storm was lost this time."
  ],
  W270: "While Keeper is off, nobody is free to mend anything.",
  W305: "Watch the little clock and the three little gauges to see how this way of starting goes.",
  W307: "The valve is back in its place, and this line now works as it did before the valve was bumped.",
  W308: "The pipe is straight now, so the data arrives without the delay.",
  W309: "With the line there, the heater has come on and the room can warm up.",
  W310: "With the line there, the air maker has turned up to freshen the air.",
  W271: "The order to run went in, but nothing came out.",
  W272: "You have switched Keeper off. The glass gauges will fall for a few more seconds while the crew reach the machines, and then they will hold.",
  W273: "Keeper is on again. The glass gauge of each system that still has a fault is falling.",
  W274: "The storm is waiting."
};
