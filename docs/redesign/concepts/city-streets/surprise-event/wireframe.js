// City Streets, the surprise event: wireframe screens for the owner's whiteboard.
// Every word a child reads here is a sample. Nothing is built yet.

const cur = (x, y) => `<path class="cur" transform="translate(${x} ${y})" d="M0 0 l0 13 l3.5 -3 l3 6 l2.5 -1.2 l-3 -6 l4.5 0 z"/>`;
const person = (x, y = 157) => `<circle cx="${x + 2}" cy="${y - 3}" r="2.5"/><rect x="${x}" y="${y}" width="4" height="9" rx="2"/>`;
const row = (from, to, step = 8) => { let s = ''; for (let x = from; x <= to; x += step) s += person(x); return s; };
const car = (x) => `<rect x="${x}" y="173" width="26" height="11" rx="4" class="p"/><circle cx="${x + 6}" cy="185" r="2.5" class="p"/><circle cx="${x + 20}" cy="185" r="2.5" class="p"/>`;
const bus = (x, label = 'Bus') => `<rect x="${x}" y="169" width="44" height="15" rx="4" class="p"/><circle cx="${x + 9}" cy="185" r="2.5" class="p"/><circle cx="${x + 35}" cy="185" r="2.5" class="p"/><text x="${x + 14}" y="180" class="s">${label}</text>`;

// The clock tower at the crossroads, with its hands and the time written beside it.
const clock = (time, hx, hy, mx, my) => `<rect x="10" y="36" width="22" height="114"/><polygon points="8,36 21,22 34,36"/><circle cx="21" cy="52" r="8" class="p"/><line x1="21" y1="52" x2="${hx}" y2="${hy}"/><line x1="21" y1="52" x2="${mx}" y2="${my}" class="thin"/><text x="38" y="48" class="b">${time}</text>`;
const NINE = ['9:00', 16, 52, 21, 45]; const ELEVEN = ['11:00', 18.5, 48, 21, 45]; const HALF9 = ['9:30', 16.5, 54, 21, 59];

// The far homes on the skyline. "lit" says how many of the five have a lit window.
const homes = (lit, label) => { let s = '<line x1="160" y1="122" x2="250" y2="122" class="m"/>'; for (let i = 0; i < 5; i++) { const x = 166 + i * 16; s += `<rect x="${x}" y="106" width="13" height="16"${i < lit ? '' : ' class="f"'}/><polygon points="${x - 1},106 ${x + 6.5},98 ${x + 14},106"${i < lit ? '' : ' class="f"'}/>`; if (i < lit) s += `<rect x="${x + 4}" y="110" width="5" height="5" class="af"/>`; } return s + `<text x="166" y="92" class="s">${label}</text>`; };

const offices = '<rect x="96" y="76" width="16" height="74" class="f"/><rect x="114" y="64" width="18" height="86" class="f"/><rect x="134" y="84" width="16" height="66" class="f"/><text x="98" y="58" class="s">Dark offices</text>';
const gate = '<rect x="256" y="112" width="6" height="38"/><rect x="302" y="112" width="6" height="38"/><path d="M256 112 Q282 88 308 112"/><polygon points="270,132 282,122 294,132"/><rect x="273" y="132" width="18" height="18"/><text x="262" y="86" class="s">Park gate</text><circle cx="298" cy="24" r="7"/>';
const ground = '<line x1="6" y1="150" x2="314" y2="150"/><rect x="6" y="168" width="308" height="24" class="f"/>';
const shelter = (cls = '') => `<line x1="42" y1="120" x2="86" y2="120"/><line x1="44" y1="120" x2="44" y2="150"/><line x1="84" y1="120" x2="84" y2="150"/><rect x="52" y="125" width="24" height="17"${cls ? ` class="${cls}"` : ' class="p"'}/><line x1="56" y1="131" x2="72" y2="131" class="thin"/><line x1="56" y1="136" x2="68" y2="136" class="thin"/><text x="46" y="114" class="s">Bus stop</text>`;
const bay = (cls = '', out = false) => `<line x1="231" y1="137" x2="231" y2="150"/><rect x="212" y="125" width="38" height="12"${cls ? ` class="${cls}"` : ' class="p"'}/><text x="216" y="134" class="s">Shuttles</text>` + (out ? '' : '<rect x="172" y="139" width="16" height="9" rx="3" class="p"/><rect x="190" y="139" width="16" height="9" rx="3" class="p"/>');
const postsOpen = (cls = '') => `<rect x="9" y="183" width="16" height="4" rx="2"${cls ? ` class="${cls}"` : ''}/><text x="30" y="188" class="s">Posts down</text>`;
const postsUp = (cls = '') => [10, 18, 26].map((x) => `<rect x="${x}" y="172" width="4" height="16" rx="2"${cls ? ` class="${cls}"` : ' class="p"'}/>`).join('') + '<text x="36" y="184" class="s">Posts up</text>';
const lanterns = '<path d="M86 122 Q150 142 212 128" class="thin"/>' + [0.15, 0.32, 0.5, 0.68, 0.85].map((t) => `<circle cx="${Math.round(86 * (1 - t) * (1 - t) + 300 * t * (1 - t) + 212 * t * t)}" cy="${Math.round(122 * (1 - t) * (1 - t) + 284 * t * (1 - t) + 128 * t * t)}" r="2.2" class="p"/>`).join('');
const walkers = (xs) => xs.map((x) => person(x, 176)).join('');

const base = (time, lit, homesLabel) => ground + clock(...time) + offices + homes(lit, homesLabel) + gate;

export default {
  id: 'surprise-event',
  name: 'Morning Rush: the concert surprise',
  about: 'This is the unexpected event that ends Morning Rush, not a mini-game of its own. A concert in the park ends and 2,000 people want to go home at once, so the child checks the morning plan again on Friday night, changes three things at the park gate, and sees Saturday night go better.',
  screens: [
    {
      title: 'A concert comes to the park',
      tag: 'On the park road by the gate, just above head height',
      img: 'concepts/city-streets/surprise-event/pictures/01.jpg',
      svg: base(NINE, 3, 'Far homes') + shelter() + bay() + postsOpen()
        + '<rect x="100" y="126" width="26" height="20" class="p"/><text x="103" y="134" class="s">Fri</text><text x="103" y="143" class="s">Sat</text><text x="92" y="162" class="s">Concert poster</text>'
        + person(60) + person(68) + bus(150) + '<text x="210" y="182" class="s">Park road</text>',
      cap: 'It is a mild, dry evening in early autumn. The band plays in the lit bandstand in the park, and one bus waits at the child\'s bus stop as it does every morning. Tall blocks stand over the shops, cars pass under a light haze, and a traffic light is red. The clock tower shows nine o\'clock and some windows in the far homes are lit.',
      panel: [
        ['h', 'Something new is happening'],
        ['say', 'There is a concert in the park on Friday and on Saturday. When it ends, 2,000 people will leave by this gate at the same time.'],
        ['say', 'I made our plan for a Monday morning. I have not checked it for a night like this. Let us check it together.'],
        ['how', 'Press the button to end the concert and see Friday night.'],
        ['btn', 'Open the gate'],
      ],
      note: 'The child presses one button. Florence says herself that the plan was made for a morning and has not been checked for tonight, so she is not wrong and makes no claim. The place is the park gate on the park road, one block south of the crossroads, with the clock tower, the dark offices and the far homes all in one view. If the child\'s own bus route is not available, a sample morning plan is shown and Florence says "the morning plan".',
    },
    {
      title: 'Friday night, with the morning plan',
      tag: 'On the park road by the gate, beside the queue',
      img: 'concepts/city-streets/surprise-event/pictures/02.jpg',
      svg: base(ELEVEN, 2, '2 of 5 lit') + shelter() + bay() + postsOpen()
        + row(92, 250) + person(60) + person(68)
        + car(82) + car(112) + car(142) + car(172) + bus(204) + '<text x="254" y="182" class="s">Bus is stuck</text>',
      cap: 'The queue reaches from the gate past the bus stop. Cars that came to collect people fill the park road under a light haze, the bus waits behind them, and the shuttles stay parked. The family and a musician with a double bass stand at the front. The clock tower shows eleven o\'clock and only two windows in the far homes are lit.',
      panel: [
        ['h', 'Friday night'],
        ['say', 'The plan is the same as on Monday. The evening is different.'],
        ['p', 'At eleven o\'clock, 600 people were still waiting to go home.'],
        ['list', 'A bus came every ten minutes, by way of the offices.', 'The bus waited behind the cars.', 'The shuttles stayed in their bay.'],
        ['how', 'You can change three things here before Saturday night.'],
        ['btn', 'Get ready for Saturday'],
      ],
      note: 'The child only looks here, for about forty seconds. The same plan that worked in the morning rush now struggles, although nothing in it has changed, and this is the learning moment. Nobody is hurt or in danger: stewards keep people on the pavement and the band plays on for those who wait. The clock belongs to the story and is not a timer for the child. Results count people and are never percentages.',
    },
    {
      title: 'The child changes the bus stop board',
      tag: 'Close to the board at the bus stop',
      img: 'concepts/city-streets/surprise-event/pictures/03.jpg',
      svg: '<rect x="14" y="16" width="200" height="146" rx="4" class="af"/><text x="24" y="32" class="b">Buses tonight</text>'
        + '<circle cx="44" cy="120" r="5" class="p"/><text x="28" y="138" class="s">Park gate</text>'
        + '<circle cx="110" cy="60" r="5" class="p"/><text x="92" y="50" class="s">Offices</text>'
        + '<circle cx="184" cy="120" r="5" class="p"/><text x="160" y="138" class="s">Far homes</text>'
        + '<polyline points="48,116 106,63 180,116" class="d m"/><text x="118" y="84" class="s">Monday</text>'
        + '<line x1="50" y1="120" x2="178" y2="120" class="a"/><text x="84" y="113" class="at">Straight home</text>'
        + '<text x="24" y="154" class="s">One bus every three minutes</text>'
        + '<line x1="24" y1="162" x2="24" y2="192"/><line x1="204" y1="162" x2="204" y2="192"/>'
        + '<rect x="236" y="70" width="18" height="96" class="f"/><rect x="258" y="52" width="20" height="114" class="f"/><rect x="282" y="80" width="18" height="86" class="f"/><text x="240" y="44" class="s">Dark offices</text>'
        + '<line x1="226" y1="166" x2="314" y2="166"/>' + person(240, 173) + person(256, 173) + person(272, 173) + person(288, 173)
        + cur(120, 122),
      cap: 'The board shows the bus route as a small map with a yellow edge. The Monday route, drawn as a dashed line, goes by way of the offices, which are dark tonight. The clock tower and the tall blocks stand behind the shops. The child has clicked the board twice, and it now shows a yellow line straight from the park gate to the far homes, with five small buses under it.',
      panel: [
        ['h', 'The bus stop board'],
        ['how', 'Click the board to turn it to the next setting.'],
        ['opts', 2, 'Monday route, every ten minutes', 'Monday route, every three minutes', 'Straight to the homes and back, every three minutes'],
        ['say', 'These buses go from the park gate straight to the homes and come back for more people.'],
        ['btn2', 'Back to the gate'],
      ],
      note: 'Each click on the board turns it to its next setting, and the route on the board redraws at once. The three settings are not equally good, and the scene gives the reason: the offices are dark, so buses that go that way are slow to come back. Florence describes the setting but does not say which is best. The route drawn is the child\'s own from Build the network when that is available.',
    },
    {
      title: 'The child closes the park road to cars',
      tag: 'On the park road by the gate, behind the posts',
      img: 'concepts/city-streets/surprise-event/pictures/04.jpg',
      svg: base(NINE, 3, 'Far homes') + shelter() + bay() + postsUp('af') + lanterns
        + walkers([86, 94, 120, 150, 158, 190, 212]) + bus(232) + '<text x="100" y="164" class="s">People walk here</text>' + cur(22, 180),
      cap: 'The child has clicked the posts, which stand on a yellow place, and they have risen across the end of the park road. The air is clear, lanterns come on along the road, people walk along it towards the river homes, and a bus can reach the stop.',
      panel: [
        ['h', 'The posts on the park road'],
        ['how', 'Click the posts to raise them or lower them.'],
        ['opts', 1, 'Open to cars', 'Closed to cars for the evening'],
        ['say', 'With the posts up, cars wait at a collecting place two streets away. People can walk along the road.'],
      ],
      note: 'One click raises the posts and one more lowers them, and the road changes at once so the child sees what the setting means. The road without cars, with lanterns and people walking, must be the most attractive picture in this part, and the headlights of Friday\'s cars must not look nicer. The scene is shown as a preview of the setting; the real result comes on Saturday night.',
    },
    {
      title: 'The child sends the shuttles',
      tag: 'On the park road, facing the shuttle bay',
      img: 'concepts/city-streets/surprise-event/pictures/05.jpg',
      svg: base(NINE, 3, 'Far homes') + shelter() + bay('af', true) + postsUp() + lanterns
        + '<rect x="186" y="152" width="22" height="11" rx="4" class="p"/><circle cx="191" cy="164" r="2"/><circle cx="203" cy="164" r="2"/>'
        + person(214) + '<line x1="221" y1="158" x2="221" y2="166"/>' + person(226)
        + '<text x="120" y="164" class="s">Eight seats</text>' + walkers([90, 124, 160]) + bus(254) + cur(246, 134),
      cap: 'The child has clicked the sign at the shuttle bay. The sign has a yellow edge. A lit shuttle has rolled out of the bay and stopped for a man with a walking stick and a parent carrying a sleeping child, and it will take them to their own doors.',
      panel: [
        ['h', 'The shuttle bay sign'],
        ['how', 'Click the sign to turn it to the next setting.'],
        ['opts', 2, 'The shuttles stay parked', 'The shuttles carry anyone in the queue', 'The shuttles take people who cannot walk far'],
        ['say', 'One shuttle has eight seats. These shuttles take people who cannot walk far to their own doors.'],
        ['btn', 'Open the gate'],
      ],
      note: 'The sign has three settings and each click moves to the next. The scene gives the reason for choosing: a shuttle holds only eight people, so sending shuttles to the long queue hardly shortens it, while the man with the stick still waits. There is no limit on how many of the three things the child may change, so the decision is which setting suits tonight. The button starts Saturday night.',
    },
    {
      title: 'Saturday night, with the child\'s changes',
      tag: 'On the park road by the gate, behind the posts',
      img: 'concepts/city-streets/surprise-event/pictures/06.jpg',
      svg: base(HALF9, 5, 'All lit') + shelter() + bay('', true) + postsUp() + lanterns
        + person(60) + person(68) + walkers([90, 120, 150]) + bus(176, 'Bus') + bus(228, 'Bus')
        + '<text x="100" y="164" class="s">The queue has gone</text>',
      cap: 'Two buses stand at the stop and a third is leaving full. People walk home along the lantern-lit road, the shuttle bay is empty and no queue is left. The clock tower shows half past nine, and every window in the far homes is lit.',
      panel: [
        ['h', 'Saturday night'],
        ['say', 'You changed the buses, the road and the shuttles. All 2,000 people were home by half past nine.'],
        ['p', 'The windows in the far homes light up as people get home.'],
        ['how', 'You can change one thing and see the night again, or go on.'],
        ['btn', 'Go on'],
        ['btn2', 'Change one thing'],
      ],
      note: 'The child watches for about forty seconds. The evidence is in the scene before any words: the lit windows, the empty pavement, the hands of the clock and the count of people. What Florence says follows the child\'s own settings, so if the road was left open she says that the buses waited behind the cars and how many people were still waiting. Either button moves forward and nothing can be failed.',
    },
    {
      title: 'The two nights side by side, and a card for concert nights',
      tag: 'Close to the bus stop board',
      img: 'concepts/city-streets/surprise-event/pictures/07.jpg',
      svg: '<rect x="10" y="14" width="144" height="92" rx="4"/><text x="18" y="29" class="b">Friday</text>'
        + '<circle cx="34" cy="56" r="13" class="p"/><line x1="34" y1="56" x2="30" y2="50"/><line x1="34" y1="56" x2="34" y2="45" class="thin"/><text x="20" y="84" class="s">11:00</text>'
        + [0, 1, 2, 3, 4].map((i) => `<rect x="${62 + i * 17}" y="52" width="13" height="14"${i < 2 ? '' : ' class="f"'}/>` + (i < 2 ? `<rect x="${66 + i * 17}" y="56" width="5" height="5" class="af"/>` : '')).join('')
        + '<text x="62" y="84" class="s">2 of 5 lit</text><text x="18" y="99" class="s">600 still waiting</text>'
        + '<rect x="166" y="14" width="144" height="92" rx="4"/><text x="174" y="29" class="b">Saturday</text>'
        + '<circle cx="190" cy="56" r="13" class="p"/><line x1="190" y1="56" x2="184" y2="59"/><line x1="190" y1="56" x2="190" y2="67" class="thin"/><text x="178" y="84" class="s">9:30</text>'
        + [0, 1, 2, 3, 4].map((i) => `<rect x="${218 + i * 17}" y="52" width="13" height="14"/><rect x="${222 + i * 17}" y="56" width="5" height="5" class="af"/>`).join('')
        + '<text x="218" y="84" class="s">All lit</text><text x="174" y="99" class="s">Everyone home</text>'
        + '<rect x="40" y="120" width="240" height="72" rx="4" class="f"/><text x="48" y="134" class="s">Bus stop board</text>'
        + '<rect x="52" y="142" width="96" height="42" class="p"/><text x="58" y="158" class="s">Monday</text><text x="58" y="170" class="s">mornings</text>'
        + '<rect x="164" y="142" width="104" height="42" class="af"/><text x="170" y="158" class="s b">Concert</text><text x="170" y="170" class="s b">nights</text><circle cx="250" cy="163" r="7" class="p"/>'
        + cur(248, 162),
      cap: 'Two small pictures above show Friday night and Saturday night as they were. On the bus stop board a new card with a yellow edge, "Concert nights", is pinned beside the card "Monday mornings". Each card shows its bus route, and the child picks the colour of the lantern on the new card.',
      panel: [
        ['h', 'One plan for each kind of day'],
        ['say', 'Our Monday plan still works for Monday mornings. Concert nights now have a plan of their own.'],
        ['say', 'When something changes in the district, please ask me to check the plan again.'],
        ['lab', 'Choose the colour of the lanterns for concert nights'],
        ['opts', 0, 'Yellow', 'Pink', 'Blue', 'Green'],
        ['btn', 'Go on'],
      ],
      note: 'The child clicks a colour, and the lanterns along the park road and the lantern on the card take it. The new card keeps the child\'s three settings and stays on the board, so the idea is left in the district: a plan is checked again when the world changes. Each small picture shows the queue, the clock and the windows, and the count of people is in the words beside it, so nothing depends on colour alone. The closing recap follows this screen.',
      layout: 'wide',
    },
  ],
};
