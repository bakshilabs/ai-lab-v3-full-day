// Sensor Hunt: every sentence, copied from ../../WORDS-WRITTEN.md (W13 to W42, W289, W290 and the names of Part B). play.mjs compares this file with that one. Nothing is written here.
export const ROOM = { bunk: 'Bunk Room', control: 'Control Room', common: 'Common Room', water: 'Water Room', air: 'Air Room' };
export const PLACE = { beside: 'beside the sensor', middle: 'in the middle of the room', window: 'by the window', table: 'at the table' };
export const NAME = { noor: 'Commander Noor', emeka: 'Emeka', keeper: 'Keeper' };
export const LABEL = { sensor: 'sensor', tester: 'your tester' };
export const B = { whole: 'See the whole base', misleading: 'This sensor is misleading Keeper', change: 'Change it for a new one', move: 'Move it', another: 'Try another place', keep: 'Keep this place', third: 'One more hunt', go: 'Go on' };
export const TITLE = ['Mars Base', 'Sensor Hunt'];
export const W = {
  W13: 'Each room has a sensor. Keeper only knows what its sensors tell it.',
  W14: 'Drag your tester to a yellow ring. You can also click the tester and then click a ring.',
  W15: 'The Bunk Room sensor tells Keeper 21 degrees, and the Common Room sensor tells Keeper 16 degrees. Keeper’s alarm is on the Common Room.',
  measures: { heat: 'This sensor measures how warm the room is.', water: 'This sensor measures how much water is in the tank.', air: 'This sensor measures how fresh the air is.' },
  W20: { heat: 'The heat sensor in the {room} shows {figure} degrees.', air: 'The air sensor in the {room} shows {figure}.', water: 'The sensor in the {room} shows {figure}.' },
  W21: { heat: 'Your tester shows {figure} degrees {place}.', air: 'Your tester shows that the air {place} is at {figure}.' },
  W22: { differ: 'The sensor shows {sensor}, but your tester beside it shows {tester}.', same: 'The sensor shows {sensor}, and your tester beside it shows {tester} too.' },
  W23: { moved: 'You held the warm mug to the sensor, and the sensor’s figure went up and came back down.', stuck: 'You held the warm mug to the sensor, and the sensor’s figure stayed at {figure}.', bucket: 'The glass tube on the tank rose at once, and the sensor followed a few seconds later.', fan: 'You used the fan, and the sensor’s needle dipped and came back.' },
  W24: 'The new sensor shows 9 degrees. The old one was stuck at 21, and your test showed it.',
  W25: 'The new sensor shows 9 degrees, and the old one showed 21. Holding the warm mug to the old sensor would have shown you that it was stuck.',
  W26: 'The old sensor showed {figure}, and the new sensor shows {figure} too.',
  W27: 'That one was fine after all. Never mind, I like fitting new sensors!',
  W28: 'It is breakfast time in the Common Room, and Mei cannot stop yawning.',
  W29: 'The air in the Common Room is at 9. It is fresh.',
  W30: 'The new sensor beside the vent shows 9, just as the old one did.',
  place: {
    vent: ['The air sensor beside the vent shows 9, so Keeper did nothing.', 'Mei kept yawning, and your tester at the table showed 4.'],
    door: ['The air sensor by the door shows 6, so Keeper turned the air maker up a little.', 'Mei still rubbed her eyes, and your tester at the table showed 6.'],
    pillar: ['The air sensor on the pillar showed 4, so Keeper turned the air maker up. Now the sensor shows 8.', 'Mei stopped yawning, and your tester at the table showed 8.'],
    sofa: ['The air sensor above the sofa showed 5, so Keeper turned the air maker up. Now the sensor shows 8.', 'Mei stopped yawning, and your tester at the table showed 8.'],
  },
  W35: 'The water tank has run over a little, because the pump kept running.',
  W36: 'The glass tube on the tank rose at once, and the sensor showed the change 6 seconds later.',
  W37: 'The quick new sensor follows the glass tube at once.',
  W38: 'The new sensor in the Bunk Room shows 9 degrees on its own window. Nothing from it is reaching Keeper.',
  W42: { bunk: 'There is no rush. I am taking everyone from the Bunk Room to the warm end of the Common Room while you go on looking.', common: 'There is no rush. I am opening the air bottle by hand for everyone while you go on looking.' },
  W289: 'The clock now shows {time}, and the {system} gauge shows {figure}.',
  W290: { heat: 'That repair did not help, and the glass heat gauge now shows one less.', air: 'That repair did not help, and the glass air gauge now shows one less.', water: 'That repair did not help, and the glass water gauge now shows one less.' },
};
export const fill = (t, o) => t.replace(/\{(\w+)\}/g, (m, k) => (o[k] === undefined ? m : String(o[k])));
