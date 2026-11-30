// Wireframe screens for the shuttle test part of City Streets. Every word a child would read here is a sample.
// The sketches are put together from a few small pieces, so that the hall looks the same on every screen.
const CUR = (x, y) => `<path class="cur" transform="translate(${x} ${y})" d="M0 0 l0 13 l3.5 -3 l3 6 l2.5 -1.2 l-3 -6 l4.5 0 z"/>`;
const tile = (s, i) => { const x = 16 + 15 * i, m = s === 't' ? `<path d="M${x + 3} 39 l3 3 l5 -7"/>` : s === 'x' ? `<path d="M${x + 3} 34 l7 8 M${x + 10} 34 l-7 8"/>` : `<text x="${x + 4.5}" y="42" class="s">?</text>`; return `<rect x="${x}" y="30" width="13" height="16" class="${s === '?' ? 'f' : 'p'}"/>${m}`; };
const board = (tiles, count, mine = -1) => `<text x="14" y="22" class="b">Test board</text><rect x="12" y="26" width="${15 * tiles.length + 4}" height="24"/>${tiles.map(tile).join('')}${mine >= 0 ? `<rect x="${16 + 15 * mine}" y="30" width="13" height="16" class="af"/><path d="M${19 + 15 * mine} 34 l7 8 M${26 + 15 * mine} 34 l-7 8"/>` : ''}<text x="14" y="61" class="s${mine >= 0 ? ' at' : ''}">${count}</text>`;
const hall = (dark, clicked) => `<line x1="6" y1="12" x2="314" y2="12"/><rect x="130" y="8" width="178" height="8" class="${clicked ? 'af' : dark ? 'f' : 'p'}"/><text x="160" y="25" class="s">${dark ? 'Shutters closed' : 'Roof shutters'}</text><rect x="158" y="30" width="146" height="5"/>${[176, 206, 236, 266, 296].map((x) => `<line x1="${x}" y1="35" x2="${x}" y2="39"/>`).join('')}<text x="160" y="46" class="s">Sprinklers</text><line x1="6" y1="98" x2="314" y2="98" class="m"/>`;
const lane = (fail, bar = fail) => `<rect x="6" y="114" width="308" height="42" class="f"/>${[150, 160, 170, 180, 200, 210, 220].map((x) => `<line x1="${x}" y1="114" x2="${x}" y2="156" class="thin m"/>`).join('')}<rect x="188" y="114" width="4" height="42" class="p"/><text x="148" y="110" class="s">Stop line</text>${fail ? '<line x1="190" y1="112" x2="201" y2="112"/><polygon points="201,112 196,108 196,112"/><line x1="190" y1="158" x2="201" y2="158"/><polygon points="201,158 196,162 196,158"/>' : '<line x1="190" y1="114" x2="190" y2="103"/><polygon points="190,103 196,105.5 190,108"/><line x1="190" y1="156" x2="190" y2="145"/><polygon points="190,145 196,147.5 190,150"/>'}${bar ? '<rect x="224" y="112" width="5" height="46" class="f"/><text x="208" y="170" class="s">Safety bar</text>' : ''}`;
const shuttle = (x, riders) => `<rect x="${x}" y="122" width="56" height="24" rx="6" class="p"/><rect x="${x + 6}" y="126" width="30" height="8"/>${riders ? [12, 21, 30].map((d) => `<circle cx="${x + d}" cy="130" r="2.6"/>`).join('') : ''}<rect x="${x + 46}" y="127" width="7" height="8" class="f"/><circle cx="${x + 12}" cy="148" r="4" class="p"/><circle cx="${x + 44}" cy="148" r="4" class="p"/>`;
const walker = (x, cls = '') => `<circle cx="${x}" cy="125" r="5" class="${cls}"/><rect x="${x - 5}" y="131" width="10" height="19" rx="3" class="${cls}"/><line x1="${x - 10}" y1="151" x2="${x + 10}" y2="151"/>`;
const dog = (x, cls) => `<ellipse cx="${x}" cy="139" rx="10" ry="5" class="${cls}"/><circle cx="${x + 11}" cy="132" r="4" class="${cls}"/><line x1="${x - 6}" y1="144" x2="${x - 6}" y2="151"/><line x1="${x + 6}" y1="144" x2="${x + 6}" y2="151"/><line x1="${x - 12}" y1="151" x2="${x + 12}" y2="151"/>`;
const people = (family) => `<line x1="20" y1="177" x2="150" y2="177" class="thin"/>${(family ? [[40, 4], [56, 3.2], [70, 4]] : []).concat([[120, 4]]).map(([x, r]) => `<circle cx="${x}" cy="166" r="${r}" class="p"/><rect x="${x - 4}" y="171" width="8" height="14" rx="3" class="p"/>`).join('')}${family ? '<text x="26" y="194" class="s">The family</text>' : ''}<text x="104" y="194" class="s">Engineer</text>`;
// Text never takes the class "m" here, because on the whiteboard page that class also gives the letters a grey outline.
// the large copy of the screen on the shuttle's front, which shows what the shuttle noticed
const noticed = (what, fromX, bx = 236) => `<line x1="${fromX}" y1="126" x2="${bx + 35}" y2="88" class="d thin m"/><text x="${bx + 2}" y="47" class="s">What it noticed</text><rect x="${bx}" y="50" width="70" height="38" rx="3" class="p"/>${what}`;
const seeWalker = (x, cls = '') => `<circle cx="${x}" cy="62" r="4" class="${cls}"/><rect x="${x - 4}" y="67" width="8" height="15" rx="3" class="${cls}"/>`;
const seeCone = (x) => `<polygon points="${x - 5},82 ${x + 5},82 ${x},66"/>`;
const cone = (x, y) => `<polygon points="${x - 4},${y} ${x + 4},${y} ${x},${y - 10}" class="af"/>`;
const crate = (i, label, pic, on) => { const x = 120 + 38 * i; return `<rect x="${x}" y="46" width="34" height="30" class="${on ? 'af' : 'p'}"/>${pic(x)}${label.map((l, k) => `<text x="${x + 1}" y="${86 + 9 * k}" class="s${on ? ' at' : ''}">${l}</text>`).join('')}`; };

const ALL7 = ['t', 't', 't', 't', 't', 't', 't'];

export default {
  id: 'shuttle-test',
  name: 'Shuttle Test',
  about: 'The child tests a self-driving shuttle that has passed one test, finds the situations in which it does not pass, chooses practice sets of many drives that match them, and tests it again.',
  screens: [
    {
      title: 'The test hall and the board of seven tiles',
      tag: 'Beside the lane, just past the stop line, looking back up it',
      svg: hall(false) + board(['t', '?', '?', '?', '?', '?', '?'], '1 of 7 tested') + lane(false)
        + '<rect x="10" y="80" width="90" height="15" class="p"/><text x="15" y="91">Passed its test</text><line x1="28" y1="95" x2="28" y2="122" class="thin"/><line x1="68" y1="95" x2="68" y2="122" class="thin"/>'
        + shuttle(20) + walker(272) + '<text x="254" y="110" class="s">Dummy</text>' + people(true),
      cap: 'The EcoShuttle stands in the depot’s test hall under a banner that says it passed its test. Its screen shows the dummy it noticed. The board on the wall has seven tiles, and only one of them is open.',
      img: 'concepts/city-streets/shuttle-test/pictures/01.jpg',
      panel: [
        ['h', 'The EcoShuttle test hall'],
        ['say', 'I trained the EcoShuttle with hundreds of drives on a clear, dry road in daylight. It has passed one test. Six situations have not been tested yet.'],
        ['p', 'Nothing real is ever on the test lane. The shuttle only meets a dummy and wooden cut-outs, and they stand behind a safety bar.'],
        ['how', 'Press the button to see the one test again.'],
        ['btn', 'Run the test'],
      ],
      note: 'This screen sets the scene. The child presses one button and sees the clear-road test again: the shuttle stops gently, well before the flags on the stop line. The banner is true, because the shuttle did pass one test. Florence only counts what has and has not been tested, and she never says that the shuttle is ready. The six covered tiles are there to make the child curious.',
    },
    {
      title: 'The child sets up the roadworks, and the shuttle passes',
      tag: 'Beside the stop line, a little higher, to see along the lane',
      svg: hall(false) + board(['t', '?', 't', '?', '?', '?', '?'], '2 of 7 tested') + lane(false)
        + [40, 62, 84].map((x) => cone(x, 120)).join('') + [40, 62, 84, 106].map((x) => cone(x, 160)).join('') + '<text x="20" y="108" class="at">Cones</text>'
        + shuttle(114) + walker(272) + '<text x="254" y="110" class="s">Dummy</text>'
        + noticed(seeCone(252) + seeCone(266) + seeWalker(288), 168) + people(true) + CUR(86, 113),
      cap: 'The child has put cones on the yellow places to make the lane narrow. The shuttle has steered between them and stopped two stripes before the stop line, and all the flags are still standing. Its screen shows a cone and the dummy.',
      img: 'concepts/city-streets/shuttle-test/pictures/02.jpg',
      panel: [
        ['h', 'Choose a situation to test'],
        ['opts', 1, 'Rain', 'Roadworks', 'A cyclist', 'A dog', 'A school crossing', 'Darkness'],
        ['how', 'Click the yellow places on the lane to put the cones there. Then run the test.'],
        ['btn', 'Run the test'],
        ['say', 'The shuttle noticed the cones and the dummy. It stopped two stripes before the line.'],
        ['cards', 0, ['Roadworks: passed', 'It stopped before the line and all the flags are standing.']],
      ],
      note: 'The child chooses any covered tile, in any order. Each situation is set up in a different way: the child pulls a lever for the sprinklers, closes the shutters over the windows, places cones, chooses the side the cyclist comes from, hides the dog’s trolley behind some crates, or stands the crossing sign and the small cut-outs on the lane. The result shows in the scene first, in three ways: the flags, the numbered stripes on the floor, and the screen on the front of the shuttle. The tile then opens with a sentence and a tick. The whole game is in a dry early autumn, so rain in this hall always comes from the sprinklers.',
    },
    {
      title: 'The shuttle does not pass the test in the dark',
      tag: 'Beside the lane, just past the stop line, looking back up it',
      svg: hall(true, true) + board(['t', 'x', 't', 't', 'x', 'x', 'x'], '7 tested, 4 not passed') + lane(true)
        + shuttle(164) + walker(272) + '<text x="254" y="110" class="s">Dummy</text>'
        + noticed('<text x="252" y="73">Nothing</text>', 218) + people(true) + CUR(286, 9),
      cap: 'The child has closed the shutters over the windows, and the hall is dark. The shuttle has driven three stripes past the stop line and knocked the flags flat, and the safety bar has stopped it before the dummy. Its screen shows an empty box.',
      img: 'concepts/city-streets/shuttle-test/pictures/03.jpg',
      panel: [
        ['h', 'The test in the dark'],
        ['say', 'The shuttle has never practised in the dark. It did not notice the dummy. The safety bar stopped it three stripes past the line.'],
        ['cards', 0, ['Darkness: not passed', 'It did not notice the dummy and the flags were knocked flat.']],
        ['list', 'Three situations were passed: the clear road, the roadworks and the cyclist.', 'Four situations were not passed: the rain, the dog, the school crossing and the darkness.'],
        ['btn', 'Train the shuttle'],
      ],
      note: 'This is the surprise of the part, and the child causes it with their own hands. Nothing is hit: the shuttle only knocks over soft flags, and the bar stops it before the dummy. The shutters that the child closed have a yellow frame in the picture. The failures do not all look the same. In rain the shuttle notices late and stops one stripe past the line. It shows a question mark for the dog. It notices the small cut-outs at the school crossing late. The button for training appears when all seven tiles are open, because until then nobody knows what the shuttle does in the others. Florence explains what the shuttle has and has not practised, and she is not the one that fails.',
    },
    {
      title: 'The child chooses a practice set',
      tag: 'In the practice bay, in front of the shuttle',
      svg: '<text x="14" y="22" class="b">Practice bay</text><line x1="6" y1="12" x2="314" y2="12"/><line x1="6" y1="104" x2="314" y2="104" class="m"/><rect x="6" y="114" width="308" height="42" class="f"/>'
        + '<rect x="116" y="40" width="196" height="62" class="p"/><text x="118" y="35" class="s">Practice sets: hundreds of drives in each</text>'
        + crate(0, ['Rain'], (x) => `<path d="M${x + 9} 54 l-3 8 M${x + 18} 54 l-3 8 M${x + 27} 54 l-3 8 M${x + 13} 64 l-3 8 M${x + 22} 64 l-3 8"/>`)
        + crate(1, ['Night'], (x) => `<path d="M${x + 20} 52 a9 9 0 1 0 6 15 a7 7 0 0 1 -6 -15 z"/>`, true)
        + crate(2, ['Animals'], (x) => `<ellipse cx="${x + 15}" cy="64" rx="8" ry="4"/><circle cx="${x + 25}" cy="58" r="3"/>`)
        + crate(3, ['Crossing'], (x) => `<circle cx="${x + 12}" cy="55" r="3"/><rect x="${x + 9}" y="59" width="6" height="12" rx="2"/><circle cx="${x + 24}" cy="59" r="2.4"/><rect x="${x + 21.5}" y="62" width="5" height="9" rx="2"/>`)
        + crate(4, ['Clear', 'road'], (x) => `<line x1="${x + 5}" y1="56" x2="${x + 29}" y2="56"/><line x1="${x + 5}" y1="68" x2="${x + 29}" y2="68"/><line x1="${x + 9}" y1="62" x2="${x + 25}" y2="62" class="d thin"/>`)
        + shuttle(24) + noticed(seeWalker(49, 'd'), 76, 14)
        + [160, 210, 260].map((x) => walker(x, 'd')).join('') + '<text x="150" y="168" class="s">Practice cut-outs slide past</text>' + people(false) + CUR(178, 66),
      cap: 'The shuttle is in the practice bay, and a shelf holds five practice sets, and each set is a crate full of hundreds of recorded drives. The child has chosen the set of drives at night, which has a yellow frame. Each crate is packed with cards and marked with the number of drives in it. A digital counter over the shelf shows that the shuttle has worked through 120 of the 400 night drives, a long row of practice cut-outs slides past, and the shuttle’s screen shows a faint outline.',
      img: 'concepts/city-streets/shuttle-test/pictures/04.jpg',
      panel: [
        ['h', 'Train the shuttle'],
        ['say', 'Each practice set holds hundreds of drives of one kind. The shuttle has to practise on many of them before it gets better. It did not pass in the dark, and the set of night drives is the closest match to that.'],
        ['how', 'Click a practice set, and then click the shuttle to load it.'],
        ['cards', 1, ['Drives in rain', 'Hundreds of drives with people and cyclists on a wet road.'], ['Drives at night', 'Hundreds of drives with people and cyclists in the dark.'], ['Dogs and small animals', 'Hundreds of drives with animals that run out on to the road.'], ['Children at crossings', 'Hundreds of drives with small people who cross in a group.'], ['More clear road', 'Hundreds more of the kind of drive it has already done.']],
        ['btn', 'Run the test again'],
      ],
      note: 'This is the real decision of the part. The child loads one practice set at a time. The shuttle works through the many drives in it, shown as a counter that runs up through hundreds of drives while the night passes outside, and the child then runs the failed test again. The owner asked for this (30 Nov 2026): a child must not leave thinking that one example teaches the shuttle a new skill, so the words and the picture always show a set of many examples. A set that matches the failure changes the result. The set of clear-road drives changes nothing, because the shuttle was already good at that, and the child sees this in the next test without being told off. There is no limit on practice sets and no cost. Florence says what is in each set and which failure it is closest to, and the child decides.',
      layout: 'wide',
    },
    {
      title: 'The child invents a mixed test',
      tag: 'Beside the lane, just past the stop line, looking back up it',
      svg: hall(true) + board([...ALL7, 'x'], 'Your test: not passed', 7) + lane(true)
        + shuttle(144) + dog(264, 'af') + '<rect x="292" y="118" width="18" height="16"/><rect x="292" y="134" width="18" height="16"/><text x="262" y="110" class="s at">Dog cut-out</text>'
        + noticed('<text x="267" y="74" class="b">?</text>', 198) + people(true) + CUR(270, 142),
      cap: 'The child has mixed two tests that the shuttle passed separately, the dog and the darkness. The shuttle has stopped one stripe past the line with the flags knocked flat, the safety bar is up in front of the dog cut-out, and the screen shows a question mark. The child’s own tile on the board has a cross.',
      img: 'concepts/city-streets/shuttle-test/pictures/05.jpg',
      panel: [
        ['h', 'Invent your own test'],
        ['lab', 'What is on the lane'],
        ['opts', 2, 'Roadworks', 'A cyclist', 'A dog', 'A school crossing'],
        ['lab', 'What the hall is like'],
        ['opts', 1, 'Rain', 'Darkness'],
        ['btn', 'Run the test'],
        ['say', 'The shuttle passed the dog test and it passed the darkness test. It has not practised a dog in the dark. It noticed something late and did not know what it was.'],
        ['btn2', 'Train the shuttle'],
      ],
      note: 'The child builds at least two mixed tests from two rows of buttons, and each one joins the board as a tile marked as the child’s own. One mix does not pass, although both halves passed separately. This shows that seven ticks did not cover everything. The child can load a practice set of hundreds of mixed drives, wait while the shuttle works through them, and run the test again, in the same way as before.',
    },
    {
      title: 'The plate and the first ride',
      tag: 'Low beside the lane, as the shuttle goes by',
      svg: hall(false) + board([...ALL7, 't', 't'], '9 tests passed') + lane(false)
        + shuttle(96, true) + '<rect x="134" y="137" width="11" height="7" class="af"/><line x1="140" y1="137" x2="226" y2="96" class="d thin m"/>'
        + '<rect x="200" y="50" width="108" height="46" rx="3" class="p"/><text x="206" y="63" class="b">The plate</text><text x="206" y="75" class="s">Passed: 9 tests</text><text x="206" y="84" class="s">Not tested: fog,</text><text x="206" y="92" class="s">snow and ice</text>'
        + people(false),
      cap: 'A plate on the side of the shuttle shows the nine tests it has passed and three things that have not been tested yet. The family takes a slow first ride along the test lane, and the engineer waves.',
      img: 'concepts/city-streets/shuttle-test/pictures/06.jpg',
      panel: [
        ['h', 'What we know about the EcoShuttle'],
        ['say', 'The EcoShuttle has now passed nine tests that you chose. It has not been tested in fog, snow or ice, so we do not know what it does there.'],
        ['list', 'It passed on a clear road, in rain, at roadworks and in the dark.', 'It passed with a cyclist, a dog and a school crossing.', 'It passed your two mixed tests.', 'It has not been tested in fog, snow or ice.'],
        ['btn', 'Go on'],
      ],
      note: 'The part ends with an honest record and not with a claim that the shuttle is ready. The plate is the child’s mark on the district, and it names what is still unknown. I have asked the owner whether the plate should matter later, so that in the morning rush and the surprise event the shuttle only runs in situations the child tested.',
    },
  ],
};
