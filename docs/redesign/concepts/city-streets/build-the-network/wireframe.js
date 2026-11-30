// Wireframe screens for the part "Build the Network". Every word a child reads here is a sample.
// The model on the table follows the town map (../district/layout.js). The words below match the playable part (30 Nov 2026); the small sketches are older.

const CUR = (x, y) => `<path class="cur" transform="translate(${x} ${y})" d="M0 0 l0 13 l3.5 -3 l3 6 l2.5 -1.2 l-3 -6 l4.5 0 z"/>`;
const pegs = (list, cls = 'f') => list.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" class="${cls}"/>`).join('');
const pin = (x, y, cls = 'a') => `<line x1="${x}" y1="${y}" x2="${x}" y2="${y - 11}"/><polygon class="${cls}" points="${x},${y - 11} ${x + 6},${y - 9} ${x},${y - 7}"/><circle cx="${x}" cy="${y}" r="1.5"/>`;
const house = (x, y) => `<rect x="${x}" y="${y}" width="9" height="9"/><polygon points="${x - 1},${y} ${x + 4.5},${y - 5} ${x + 10},${y}"/>`;
const bus = (x, y) => `<rect x="${x - 9}" y="${y - 9}" width="18" height="8" rx="2" class="p"/><circle cx="${x - 5}" cy="${y}" r="1.6"/><circle cx="${x + 5}" cy="${y}" r="1.6"/>`;
const clock = (hx, hy, label) => `<circle cx="290" cy="22" r="13"/><line x1="290" y1="22" x2="290" y2="12" class="thin"/><line x1="290" y1="22" x2="${hx}" y2="${hy}"/><text x="232" y="26" class="s">${label}</text>`;

// The people round the table, the table and the wooden model. Each screen adds its own pins, ribbon and peg people.
const PEOPLE = '<text x="26" y="12" class="s m">Family</text><circle cx="34" cy="24" r="5"/><rect x="30" y="30" width="8" height="12" rx="3"/><circle cx="50" cy="24" r="5"/><rect x="46" y="30" width="8" height="12" rx="3"/><circle cx="66" cy="25" r="4"/><rect x="62.5" y="30" width="7" height="12" rx="3"/>'
  + '<text x="84" y="12" class="s m">Driver</text><circle cx="94" cy="24" r="5"/><line x1="88" y1="20" x2="101" y2="20"/><rect x="90" y="30" width="8" height="12" rx="3"/>';
const MODEL = '<rect x="14" y="42" width="292" height="134" class="p"/>'
  + '<path class="m" d="M27 42 q6 17 0 34 q-6 17 0 34 q6 17 0 34 q-6 17 0 32"/><path class="m" d="M35 42 q6 17 0 34 q-6 17 0 34 q6 17 0 34 q-6 17 0 32"/><text x="40" y="172" class="s m">River</text>'
  + '<rect x="24" y="108" width="16" height="8" class="p"/>'
  + '<line x1="40" y1="112" x2="296" y2="112" class="m"/><line x1="150" y1="72" x2="150" y2="148" class="m"/>'
  + '<path class="m" d="M226 112 L226 70 L262 62"/><path class="m" d="M200 112 L200 140 L258 152"/>'
  + house(44, 90) + house(57, 90) + house(70, 90) + '<text x="42" y="80" class="s">River homes</text>'
  + '<rect x="90" y="98" width="16" height="8"/><rect x="114" y="98" width="20" height="8"/><rect x="90" y="116" width="44" height="8"/><text x="92" y="94" class="s">Shops</text>'
  + '<rect x="136" y="60" width="28" height="12"/><text x="168" y="70" class="s">School</text>'
  + '<rect x="152" y="96" width="6" height="12" class="f"/><text x="162" y="105" class="s">Clock tower</text>'
  + '<ellipse cx="150" cy="156" rx="22" ry="8"/><text x="176" y="160" class="s">Park</text>'
  + '<rect x="236" y="90" width="10" height="20"/><rect x="250" y="84" width="10" height="26"/><rect x="264" y="92" width="10" height="18"/><text x="240" y="124" class="s">Work</text>'
  + '<rect x="262" y="56" width="24" height="14"/><text x="270" y="67" class="s b">H</text><text x="252" y="52" class="s">Hospital</text>'
  + house(262, 146) + house(274, 146) + house(286, 146) + '<text x="206" y="164" class="s">Far homes</text>';
const EDGE = '<line x1="14" y1="184" x2="306" y2="184" class="m"/><line x1="30" y1="184" x2="30" y2="196" class="m"/><line x1="290" y1="184" x2="290" y2="196" class="m"/>';

const RIVER_PEGS = [[42, 105], [46, 105], [50, 105], [54, 105], [58, 105], [62, 105], [66, 105], [70, 105], [74, 105], [78, 105]];
const FAR_PEGS = [[268, 161], [280, 161]];
const ARRIVED = [[170, 78], [175, 78], [180, 78], [240, 130], [246, 130], [252, 130], [268, 75], [274, 75], [138, 120], [150, 156]];
const SHORT_ROUTE = '<line x1="83" y1="112" x2="250" y2="112" class="a"/>' + pin(83, 112) + pin(110, 112) + pin(144, 112) + pin(250, 112);
const OWN_ROUTE = '<polyline class="a" points="110,112 200,112 200,140 256,151.5"/><line x1="200" y1="112" x2="250" y2="112" class="a"/>' + pin(110, 112) + pin(144, 112) + pin(250, 112) + pin(256, 151.5);

export default {
  id: 'build-the-network',
  name: 'Build the Bus Network',
  about: 'The child plans a bus route on a wooden model of the district, runs the morning to see who the route really serves, and changes the route. Every extra stop reaches more people and makes the ride longer for everyone, so no route is perfect and the child decides which one to keep.',
  screens: [
    {
      title: 'The model on the table',
      tag: 'At the edge of the table, leaning over the model',
      img: 'concepts/city-streets/build-the-network/pictures/01.jpg',
      svg: PEOPLE + clock(290, 31, 'Before 7') + MODEL + EDGE + pegs(RIVER_PEGS) + pegs(FAR_PEGS)
        + '<circle cx="62" cy="105" r="3.5" class="af"/><path class="d a thin" d="M62 105 Q150 30 262 64"/>' + CUR(63, 106),
      cap: 'The family and a bus driver stand round a wooden model of the district in the bus depot. Twelve little peg people stand outside their homes: five by the northern river homes, five by the southern river homes and two at the far homes. A thread of beads runs from the nurse to the hospital. The digital clock on the wall says the bell rings at 09:00.',
      panel: [
        ['h', 'Who needs to travel this morning?'],
        ['say', 'These twelve people all need to be somewhere before the bell rings at 09:00.'],
        ['p', 'This is the nurse, from the river homes. The nurse must be at the hospital before the bell rings at 09:00.'],
        ['how', 'Click three people to see where each one is going.'],
        ['btn', 'Plan a bus route'],
      ],
      note: 'The child clicks a peg person, and a thread on the model shows where that person must be. The button can be pressed after three people. The model follows the town map: the clock tower north-west of the crossroads, the park south-west, the far homes south-east at the end of the long road, and the eight yellow squares where a stop can go.',
    },
    {
      title: 'The child asks Florence for a route',
      tag: 'At the edge of the table, leaning over the model',
      img: 'concepts/city-streets/build-the-network/pictures/02.jpg',
      svg: PEOPLE + clock(290, 31, 'Before 7') + MODEL + EDGE + pegs(RIVER_PEGS) + pegs(FAR_PEGS) + SHORT_ROUTE,
      cap: 'Florence\'s route lies on the model as a bright ribbon with five stop pins: the shops, the school, the crossroads, the hospital and the offices. It does not go down the long road. The toy bus waits by the bridge.',
      panel: [
        ['h', 'Ask Florence for a route'],
        ['p', 'Florence, please suggest a bus route that …'],
        ['opts', 0, 'gets people there fast', 'goes past every home'],
        ['say', 'This route is fast. Every stop on it is used, and the bus stays off the long road. That is what you asked for. Run the morning to see who it serves.'],
        ['btn', 'Run the morning'],
      ],
      note: 'The child completes the sentence with one word button. Florence does exactly what the sentence asked and says so. She does not say that the route is good or finished. Each wording gives a different route, and each leaves something for the test to show.',
      layout: 'wide',
    },
    {
      title: 'The child runs the morning',
      tag: 'At the edge of the table, leaning over the model',
      img: 'concepts/city-streets/build-the-network/pictures/03.jpg',
      svg: PEOPLE + clock(300, 27, '8 o\'clock') + MODEL + EDGE + SHORT_ROUTE
        + pegs([[170, 78], [175, 78], [138, 120], [150, 150], [78, 108], [74, 106], [70, 105]]) + pegs(FAR_PEGS)
        + bus(214, 111) + '<text x="206" y="124" class="s at">Bus</text>',
      cap: 'The wall clock runs from 08:00 in figures. The toy bus follows the ribbon with people riding in it, and the people it has let off stand at the school with their arms up. The two people at the far homes are still at their doors.',
      panel: [
        ['h', 'The morning is running'],
        ['say', 'The bus leaves the bridge at 08:00. The bell rings at 09:00.'],
      ],
      note: 'One press of "Run the morning" starts the run. The result is worked out from the pins that are really on the model: the bus drives one square a minute and waits four minutes at every stop, and a stop on a side road is a trip there and back. The wall clock belongs to the morning on the model, and it is not a timer on the child. Anyone who gets off after the bell is late.',
    },
    {
      title: 'The child finds the people who did not arrive',
      tag: 'At the edge of the table, leaning over the model',
      img: 'concepts/city-streets/build-the-network/pictures/04.jpg',
      svg: PEOPLE + clock(277, 22, '9 o\'clock') + MODEL + EDGE + SHORT_ROUTE + pegs(ARRIVED) + bus(285, 111)
        + '<circle cx="268" cy="161" r="3.5" class="af"/><circle cx="280" cy="161" r="3.5" class="af"/>' + CUR(281, 162),
      cap: 'The bell has rung. Ten people stand with their arms up at the school, the depot, the hospital and the offices. Two people are still outside the far homes on yellow places, where no bus came.',
      panel: [
        ['h', 'Who did not get there?'],
        ['say', 'The bus finished its route at 08:55. Some people are not where they needed to be.'],
        ['how', 'Click one of them to hear what happened.'],
        ['p', 'An office worker says: "No bus stopped near my home. I am still at my door."'],
        ['btn', 'Line everyone up'],
      ],
      note: 'The child clicks a person who is not where they needed to be, and that person says one sentence about what happened. Then everyone lines up on the rail at the front of the table in three parts: On time, Late and Left at home. Florence reports the counts and does not say what to change.',
    },
    {
      title: 'The child moves the stop pins',
      tag: 'At the edge of the table, leaning over the model',
      img: 'concepts/city-streets/build-the-network/pictures/05.jpg',
      svg: PEOPLE + clock(290, 31, 'Before 7') + MODEL + EDGE + pegs(RIVER_PEGS) + pegs([[262, 158], [258, 160]])
        + '<line x1="110" y1="112" x2="250" y2="112" class="a"/>' + pin(110, 112) + pin(144, 112) + pin(250, 112)
        + '<circle cx="83" cy="112" r="5" class="d"/><circle cx="150" cy="84" r="5" class="d"/><circle cx="150" cy="140" r="5" class="d"/><circle cx="226" cy="82" r="5" class="d"/><circle cx="256" cy="151.5" r="5" class="d"/>'
        + '<line x1="244" y1="140" x2="244" y2="129"/><polygon class="af" points="244,129 252,132 244,135"/>' + CUR(245, 138),
      cap: 'The route is now the child\'s own. The eight places where a stop can go glow yellow, and stepping stones show which homes and places each one reaches. The child has planted a pin at the far homes, and the ribbon now runs down the long road and back.',
      panel: [
        ['h', 'Make the route your own'],
        ['say', 'Click a yellow place to plant a pin. Click a pin to pull it out. Every stop makes the ride longer for everyone on the bus.'],
        ['p', 'The Far homes stop is on the route. Its footpath goes to the far homes.'],
        ['btn', 'Run the morning'],
        ['btn2', 'Put Florence\'s pins back'],
      ],
      note: 'A click on a yellow place plants a pin, and a click on a pin pulls it out. The ribbon threads itself along the streets. There is no limit on the number of stops; the limit is the morning itself. No route gets all twelve people there on time, so the child has to decide who the route is for.',
    },
    {
      title: 'The second morning, and the mornings side by side',
      tag: 'At the edge of the table, leaning over the model',
      img: 'concepts/city-streets/build-the-network/pictures/06.jpg',
      svg: PEOPLE + '<rect x="150" y="10" width="72" height="26"/><text x="156" y="26" class="s">First morning</text>' + clock(277, 22, '9:00') + MODEL + OWN_ROUTE + bus(285, 111)
        + '<rect x="14" y="180" width="136" height="16"/><text x="18" y="191" class="s b">On time</text>' + pegs([60, 67, 74, 81, 88, 95, 102, 109, 116, 123, 130, 137].map((x) => [x, 188]))
        + '<rect x="152" y="180" width="74" height="16"/><text x="156" y="191" class="s b">Late</text>'
        + '<rect x="228" y="180" width="78" height="16"/><text x="232" y="191" class="s b">Left at home</text>',
      cap: 'After the second morning the people stand on the rail: six on time, six late and nobody left at home. The wall clock shows that the bus reached the offices after the bell. In the band, a card for each morning stands side by side, with the people in three rows.',
      panel: [
        ['h', 'What changed?'],
        ['say', 'Six people arrived on time. Six people were late. Nobody was left at home. No route gets all twelve people there on time. Which morning would you keep?'],
        ['cards', 1, ['Florence\'s fast route', 'Ten on time. Two left at home.'], ['Your route, morning 2', 'Six on time. Six late.']],
        ['btn', 'Keep this route'],
        ['btn2', 'Change the route again'],
      ],
      note: 'The child may change the route and run it again as often as they like. Florence\'s morning stays in view beside the child\'s last two. Reaching the far homes makes six people late, unless the child gives up another stop, and then someone else is left at home. Florence never says which morning is better.',
      layout: 'wide',
    },
    {
      title: 'The child\'s bus line in the real street',
      tag: 'On the pavement of Cross Street, east of the crossroads',
      img: 'concepts/city-streets/build-the-network/pictures/07.jpg',
      svg: '<line x1="8" y1="150" x2="312" y2="150" class="m"/><line x1="60" y1="194" x2="140" y2="100" class="m"/><line x1="260" y1="194" x2="180" y2="100" class="m"/><line x1="160" y1="178" x2="160" y2="100" class="a"/>'
        + '<rect x="150" y="40" width="20" height="60" class="p"/><circle cx="160" cy="52" r="6"/><line x1="160" y1="52" x2="160" y2="48" class="thin"/><line x1="160" y1="52" x2="163" y2="53" class="thin"/><text x="176" y="48" class="s">Clock tower</text>'
        + '<rect x="14" y="74" width="92" height="66"/><line x1="14" y1="92" x2="106" y2="92"/><path class="thin" d="M30 74 L30 92 M46 74 L46 92 M62 74 L62 92 M78 74 L78 92 M94 74 L94 92"/><text x="40" y="68" class="s">Shops</text>'
        + '<rect x="254" y="74" width="52" height="66"/><line x1="254" y1="92" x2="306" y2="92"/>'
        + '<line x1="214" y1="150" x2="214" y2="98"/><polygon class="a" points="214,98 236,105 214,112"/><text x="204" y="92" class="s at">Your stop</text>'
        + '<circle cx="228" cy="126" r="5"/><rect x="223.5" y="132" width="9" height="16" rx="4"/><circle cx="243" cy="126" r="5"/><rect x="238.5" y="132" width="9" height="16" rx="4"/>'
        + '<path class="f" d="M84 194 Q160 168 236 194 Z"/><text x="146" y="191" class="s">Bus</text>',
      cap: 'The real bus, in the green that the child chose, drives along Cross Street towards the family, with the clock tower and its digital clock behind it. A flag in the same green stands at the child\'s stop by the crossroads.',
      panel: [
        ['h', 'Your bus line'],
        ['lab', 'Colour'],
        ['opts', 2, 'Red', 'Blue', 'Green', 'Orange'],
        ['lab', 'Name'],
        ['opts', 1, 'The River Line', 'The Clock Tower Line', 'The Morning Line'],
        ['say', 'This is your bus line, The Clock Tower Line. When things change in the district, the route will need testing again.'],
        ['btn', 'See your bus'],
      ],
      note: 'The child picks a colour and a name with word buttons and then sees the real bus in the real street. This replaces the ride at the height of a peg person, which could not be read. The route the child kept is written to the record for the later parts.',
    },
  ],
};
