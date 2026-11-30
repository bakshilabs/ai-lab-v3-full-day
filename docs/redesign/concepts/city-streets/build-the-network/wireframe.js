// Wireframe screens for the part "Build the Network". Every word a child reads here is a sample.
// The model on the table follows the district layout in ../opening-and-recap/outline.md.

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
      cap: 'The family and a bus driver stand round a wooden model of the district in the bus depot, early on a dry autumn morning. Twelve little peg people stand outside their homes, ten by the river and two at the far homes. The nurse stands on a yellow place, and a dotted thread runs from her to the hospital.',
      panel: [
        ['h', 'Who needs to travel this morning?'],
        ['say', 'These twelve people all need to be somewhere this morning. Point at one to see where they are going.'],
        ['p', 'This is the nurse. She must be at the hospital before her shift starts.'],
        ['how', 'Click three people to see where they need to be.'],
        ['btn', 'Plan a bus route'],
      ],
      note: 'The child moves the mouse over a peg person, and a thread on the model shows where that person must be and by when. The child clicks three people before the button can be pressed. The model shows the same district as every other part, with the far homes alone at the south-east edge. This screen exists so that the child knows the travellers as people before any route is drawn.',
    },
    {
      title: 'The child asks Florence for a route',
      tag: 'At the edge of the table, leaning over the model',
      img: 'concepts/city-streets/build-the-network/pictures/02.jpg',
      svg: PEOPLE + clock(290, 31, 'Before 7') + MODEL + EDGE + pegs(RIVER_PEGS) + pegs(FAR_PEGS) + SHORT_ROUTE,
      cap: 'Florence\'s route lies on the model as a bright ribbon along Cross Street, with four stop pins. It runs from the river homes, past the shops and the clock tower, to the work district. The toy bus waits by the bridge.',
      panel: [
        ['h', 'Ask Florence for a route'],
        ['p', 'Florence, please suggest a bus route that …'],
        ['opts', 0, 'is as short as possible', 'goes to the busiest places', 'goes past every home'],
        ['say', 'This route is as short as possible. That is what you asked for. Run the morning to see who it serves.'],
        ['btn', 'Run the morning'],
      ],
      note: 'The child completes the sentence with one word button and asks once. Florence does exactly what the sentence asked and says so. She does not say that the route is good or finished. Each of the three wordings gives a different route, and each leaves something for the test to show. The sample child asked for the shortest route, which does not reach the far homes.',
      layout: 'wide',
    },
    {
      title: 'The child runs the morning',
      tag: 'At the edge of the table, leaning over the model',
      img: 'concepts/city-streets/build-the-network/pictures/03.jpg',
      svg: PEOPLE + clock(300, 27, '8 o\'clock') + MODEL + EDGE + SHORT_ROUTE
        + pegs([[170, 78], [175, 78], [138, 120], [150, 150], [78, 108], [74, 106], [70, 105]]) + pegs(FAR_PEGS)
        + bus(214, 111) + '<text x="206" y="124" class="s at">Bus</text>',
      cap: 'The clock on the depot wall shows eight o\'clock. The toy bus is half way along the ribbon with five people riding in it, and the people it has let off are walking to the school, the shops and the park. The two people at the far homes are still standing at their doors.',
      panel: [
        ['h', 'The morning is running'],
        ['say', 'The bus has left the river homes. The school bell rings at a quarter to nine.'],
        ['how', 'Watch where each person goes.'],
      ],
      note: 'One press of "Run the morning" starts the run, which takes about forty seconds. The child does nothing with the mouse while it plays. The wall clock belongs to the morning on the model, and it is not a timer on the child. The limit on the route is the morning itself: every stop makes the ride longer, and people must arrive before the bell.',
    },
    {
      title: 'The child finds the people who did not arrive',
      tag: 'At the edge of the table, leaning over the model',
      img: 'concepts/city-streets/build-the-network/pictures/04.jpg',
      svg: PEOPLE + clock(277, 22, '9 o\'clock') + MODEL + EDGE + SHORT_ROUTE + pegs(ARRIVED) + bus(285, 111)
        + '<circle cx="268" cy="161" r="3.5" class="af"/><circle cx="280" cy="161" r="3.5" class="af"/>' + CUR(281, 162),
      cap: 'The clock has stopped at nine. Ten people stand with their arms up at the school, the shops, the park, the work district and the hospital. Two people are still outside the far homes with their arms down, on yellow places, where no bus came.',
      panel: [
        ['h', 'Who did not get there?'],
        ['say', 'Ten of the twelve people arrived on time. Two people are not where they needed to be.'],
        ['how', 'Find the people who were left out and click them.'],
        ['p', 'She says: "No bus comes down our road. I waited and I missed the start of work."'],
        ['btn', 'Change the route'],
      ],
      note: 'The child looks over the model for people who are still at home and clicks each one. Each person says one sentence about what happened. Florence reports the count and does not say what to change. This is the moment the part is for: the route looked complete on the model, and only the test showed who it left out.',
    },
    {
      title: 'The child moves the stop pins',
      tag: 'At the edge of the table, leaning over the model',
      img: 'concepts/city-streets/build-the-network/pictures/05.jpg',
      svg: PEOPLE + clock(290, 31, 'Before 7') + MODEL + EDGE + pegs(RIVER_PEGS) + pegs([[262, 158], [258, 160]])
        + '<line x1="110" y1="112" x2="250" y2="112" class="a"/>' + pin(110, 112) + pin(144, 112) + pin(250, 112)
        + '<circle cx="83" cy="112" r="5" class="d"/><circle cx="150" cy="84" r="5" class="d"/><circle cx="150" cy="140" r="5" class="d"/><circle cx="226" cy="82" r="5" class="d"/><circle cx="256" cy="151.5" r="5" class="d"/>'
        + '<line x1="244" y1="140" x2="244" y2="129"/><polygon class="af" points="244,129 252,132 244,135"/>' + CUR(245, 138),
      cap: 'The route is now the child\'s own. The pin by the river homes has been pulled out and lies on the edge of the table, and yellow places show where a stop can go. As the mouse carries a pin towards the far homes, the two people there step forward and each lifts an arm.',
      panel: [
        ['h', 'Make the route your own'],
        ['say', 'Every stop makes the ride a little longer. People still need to arrive before the bell.'],
        ['how', 'Click a pin on the route to pull it out. Pick up a new pin and click a ring to plant it.'],
        ['lab', 'Stop pins'],
        ['list', 'A new pin is ready to plant.', 'The pin from the river homes is on the edge of the table.'],
        ['btn', 'Run the morning'],
        ['btn2', 'Ask Florence'],
      ],
      note: 'The child clicks a pin to pull it out, and clicks a ring to plant a pin. The ribbon threads itself along the streets through the pins. While a pin is held over a ring, the people who could walk to that stop step forward, so the child sees who it would serve. There is no limit on the number of stops. The child finds that the river homes are close enough to walk to the stop at the shops, and that this saves the time needed to reach the far homes. "Ask Florence" gives a new suggestion that still has to be tested.',
    },
    {
      title: 'The second morning, and the people in three groups',
      tag: 'At the edge of the table, leaning over the model',
      img: 'concepts/city-streets/build-the-network/pictures/06.jpg',
      svg: PEOPLE + '<rect x="150" y="10" width="72" height="26"/><text x="156" y="26" class="s">First morning</text>' + clock(277, 22, '9:00') + MODEL + OWN_ROUTE + bus(285, 111)
        + '<rect x="14" y="180" width="136" height="16"/><text x="18" y="191" class="s b">On time</text>' + pegs([60, 67, 74, 81, 88, 95, 102, 109, 116, 123, 130, 137].map((x) => [x, 188]))
        + '<rect x="152" y="180" width="74" height="16"/><text x="156" y="191" class="s b">Late</text>'
        + '<rect x="228" y="180" width="78" height="16"/><text x="232" y="191" class="s b">Left at home</text>',
      cap: 'The child\'s route now runs down the long road to the far homes and back. After the second morning, all twelve people walk to the rail at the front of the table and stand with their arms up in the part marked "On time". The parts marked "Late" and "Left at home" are empty. A small photograph of the first morning is pinned up beside the clock.',
      panel: [
        ['h', 'What changed?'],
        ['say', 'This time twelve of the twelve people arrived on time. Nobody was late and nobody was left at home. What changed?'],
        ['cards', 1, ['The first morning', 'Ten people arrived on time. Two people were left at home.'], ['Your route', 'Twelve people arrived on time.']],
        ['btn', 'Keep this route'],
        ['btn2', 'Change the route again'],
      ],
      note: 'The child presses "Run the morning" again and the run plays on the child\'s own route. The people then line up on the rail in three labelled groups, so the result is seen as people standing in a place before any sentence or mark appears. A route that goes past every home would put people in the "Late" group. The child may change the route and run it again, or keep it.',
      layout: 'wide',
    },
    {
      title: 'The ride along the child\'s route',
      tag: 'Down on the model street, at the height of a peg person',
      img: 'concepts/city-streets/build-the-network/pictures/07.jpg',
      svg: '<line x1="8" y1="150" x2="312" y2="150" class="m"/><line x1="60" y1="194" x2="140" y2="100" class="m"/><line x1="260" y1="194" x2="180" y2="100" class="m"/><line x1="160" y1="178" x2="160" y2="100" class="a"/>'
        + '<rect x="150" y="40" width="20" height="60" class="p"/><circle cx="160" cy="52" r="6"/><line x1="160" y1="52" x2="160" y2="48" class="thin"/><line x1="160" y1="52" x2="163" y2="53" class="thin"/><text x="176" y="48" class="s">Clock tower</text>'
        + '<rect x="14" y="74" width="92" height="66"/><line x1="14" y1="92" x2="106" y2="92"/><path class="thin" d="M30 74 L30 92 M46 74 L46 92 M62 74 L62 92 M78 74 L78 92 M94 74 L94 92"/><text x="40" y="68" class="s">Shops</text>'
        + '<rect x="254" y="74" width="52" height="66"/><line x1="254" y1="92" x2="306" y2="92"/>'
        + '<line x1="214" y1="150" x2="214" y2="98"/><polygon class="a" points="214,98 236,105 214,112"/><text x="204" y="92" class="s at">Your stop</text>'
        + '<circle cx="228" cy="126" r="5"/><rect x="223.5" y="132" width="9" height="16" rx="4"/><circle cx="243" cy="126" r="5"/><rect x="238.5" y="132" width="9" height="16" rx="4"/>'
        + '<path class="f" d="M84 194 Q160 168 236 194 Z"/><text x="146" y="191" class="s">Bus</text>',
      cap: 'The view has dropped into the model and rides on the toy bus along the child\'s route. The ribbon and the flags on the stop pins are in the green that the child chose. People wave beside the tall buildings of the work district, the stop there is ahead, and the stop that the child planted for the far homes is on the right.',
      panel: [
        ['h', 'Your bus line'],
        ['lab', 'Choose a colour for your line'],
        ['opts', 2, 'Red', 'Blue', 'Green', 'Orange'],
        ['lab', 'Choose a name for your line'],
        ['opts', 0, 'The River Line', 'The Clock Tower Line', 'The Far Homes Line'],
        ['say', 'This is your route. It carried twelve of twelve people this morning. When things change in the district, it will need testing again.'],
        ['btn', 'Ride the route'],
      ],
      note: 'The child picks a colour and a name with word buttons, and then presses one button to ride the whole route past every stop that they planted. The ride ends with the real bus pulling out of the depot. This is the child\'s personal mark on the district, and the route is passed on to the later parts. Florence reports what the test showed and does not say that the route is finished for good.',
    },
  ],
};
