// Wireframe screens for the Traffic Detective part of City Streets.
// Every word a child would read here is a sample, not final text.

const CUR = (x, y) => `<path class="cur" transform="translate(${x} ${y})" d="M0 0 l0 13 l3.5 -3 l3 6 l2.5 -1.2 l-3 -6 l4.5 0 z"/>`;
// A person: the head is at (x, y) and the body hangs below it.
const P = (x, y, c = '') => `<circle cx="${x}" cy="${y}" r="4"${c && ` class="${c}"`}/><rect x="${x - 4}" y="${y + 4}" width="8" height="18" rx="3"${c && ` class="${c}"`}/>`;
// A car: its top left corner is at (x, y).
const CAR = (x, y) => `<rect x="${x}" y="${y}" width="36" height="14" rx="5" class="p"/><circle cx="${x + 8}" cy="${y + 15}" r="3" class="p"/><circle cx="${x + 28}" cy="${y + 15}" r="3" class="p"/>`;
const TOWER = (x, top, base, time) => `<rect x="${x}" y="${top}" width="26" height="${base - top}"/><polygon points="${x - 4},${top} ${x + 13},${top - 16} ${x + 30},${top}"/><circle cx="${x + 13}" cy="${top + 16}" r="9"/><line x1="${x + 13}" y1="${top + 16}" x2="${x + 13}" y2="${top + 10}"/><line x1="${x + 13}" y1="${top + 16}" x2="${x + 18}" y2="${top + 16}"/><text x="${x + 13}" y="${top + 40}" class="s" text-anchor="middle">${time}</text>`;
const dots = (xs, ys, c = '') => ys.map(y => xs.map(x => `<circle cx="${x}" cy="${y}" r="3"${c && ` class="${c}"`}/>`).join('')).join('');
const clocks = (x, y, n) => Array.from({ length: n }, (_, i) => `<circle cx="${x + i * 11}" cy="${y}" r="4" class="p"/><line x1="${x + i * 11}" y1="${y}" x2="${x + i * 11}" y2="${y - 3}" class="thin"/>`).join('');

const board = `
<line x1="6" y1="176" x2="314" y2="176"/>
<line x1="70" y1="134" x2="70" y2="176"/><line x1="200" y1="134" x2="200" y2="176"/>
<rect x="50" y="22" width="170" height="112" class="p"/>
<text x="60" y="36" class="s b">Florence's car count</text>
<line x1="60" y1="84" x2="210" y2="84"/><line x1="135" y1="44" x2="135" y2="126"/>
<text x="64" y="78" class="s m">Shops</text><text x="140" y="54" class="s m">School</text>
<text x="140" y="122" class="s m">Park</text><text x="170" y="64" class="s m">Hospital</text>
<text x="164" y="112" class="s m">Far homes</text>
<circle cx="135" cy="84" r="9" class="f"/><text x="92" y="100" class="s b">14 cars</text>
${TOWER(262, 40, 176, '8:00')}
${P(40, 150, 'af')}${P(90, 150)}${P(140, 150)}${P(190, 150)}${P(240, 150)}
<text x="40" y="190" class="s at" text-anchor="middle">The driver</text>
<text x="90" y="190" class="s" text-anchor="middle">The walker</text>
<text x="140" y="190" class="s" text-anchor="middle">The nurse</text>
<text x="190" y="190" class="s" text-anchor="middle">The bus</text>
<text x="240" y="190" class="s" text-anchor="middle">The van</text>
${CUR(44, 158)}`;

const driver = `
<rect x="6" y="120" width="308" height="50" class="f"/>
<rect x="14" y="62" width="50" height="58"/><polygon points="10,84 68,84 64,74 14,74" class="f"/>
<rect x="72" y="62" width="50" height="58"/><polygon points="68,84 126,84 122,74 72,74" class="f"/>
<text x="20" y="100" class="s">Shops</text>
<path class="d m" d="M132 62 q20 -8 40 0 t40 0"/><path class="d m" d="M140 74 q20 -8 40 0 t40 0"/>
<text x="134" y="50" class="s m">Haze of pollution</text>
<text x="134" y="104" class="s">It ticks for each car</text>
${TOWER(262, 34, 120, '8:06')}
${CAR(20, 134)}${CAR(64, 134)}${CAR(108, 134)}${CAR(152, 134)}
<line x1="216" y1="120" x2="216" y2="170"/>
<circle cx="203" cy="141" r="6" class="af"/>
<text x="14" y="186" class="at">The driver's car</text>
<text x="176" y="186" class="s">Counting cable</text>
${CUR(203, 141)}`;

const walker = `
<rect x="6" y="92" width="308" height="56" class="f"/>
${TOWER(20, 24, 92, '8:09')}
<rect x="196" y="40" width="64" height="52"/><rect x="262" y="24" width="14" height="68"/>
<text x="204" y="56" class="s">School</text>
<line x1="150" y1="92" x2="150" y2="60"/><rect x="144" y="46" width="12" height="14" class="f"/>
<text x="92" y="42" class="s">Red figure</text>
<text x="60" y="84" class="s m">No ticks here</text>
${CAR(20, 97)}${CAR(200, 97)}${CAR(260, 97)}${CAR(30, 128)}${CAR(84, 128)}${CAR(232, 128)}
<rect x="140" y="114" width="40" height="12" class="p"/><text x="160" y="123" class="s" text-anchor="middle">Island</text>
<rect x="100" y="150" width="8" height="24" rx="2" class="af"/>
<text x="58" y="166" class="at">Button</text>
${P(122, 156)}${P(136, 152)}
<text x="150" y="170" class="s">The walker and a parent</text>
<text x="150" y="188" class="s m">Cross Street, by the clock tower</text>
${CUR(104, 158)}`;

const bus = `
<rect x="6" y="140" width="308" height="34" class="f"/>
<text x="30" y="50" class="at">The bus is opened: 20 people</text>
<rect x="30" y="60" width="190" height="80" rx="8" class="af"/>
${[84, 112].map(y => Array.from({ length: 10 }, (_, i) => `<circle cx="${46 + i * 18}" cy="${y}" r="5" class="p"/><rect x="${43 + i * 18}" y="${y + 5}" width="6" height="10" rx="2" class="p"/>`).join('')).join('')}
<circle cx="70" cy="142" r="9" class="p"/><circle cx="180" cy="142" r="9" class="p"/>
<line x1="20" y1="140" x2="20" y2="174"/>
<line x1="248" y1="140" x2="248" y2="90"/><rect x="238" y="78" width="20" height="12" class="p"/>
<text x="248" y="87" class="s" text-anchor="middle">Stop</text>
<text x="252" y="70" class="s">4 left behind</text>
${P(270, 116)}${P(282, 116)}${P(294, 116)}${P(306, 116)}
<text x="26" y="188" class="s m">The cable ticks once</text>
<text x="150" y="188" class="s m">Stuck in the queue</text>
${CUR(200, 66)}`;

const pin = `
<rect x="14" y="20" width="88" height="62"/><rect x="116" y="20" width="88" height="62" class="af"/><rect x="218" y="20" width="88" height="62"/>
<rect x="30" y="50" width="24" height="22"/><polygon points="26,50 42,38 58,50"/>${P(76, 50)}
<line x1="124" y1="74" x2="196" y2="74"/>${P(160, 48, 'p')}
<rect x="126" y="30" width="12" height="10" class="p"/><rect x="182" y="30" width="12" height="10" class="p"/>
<line x1="248" y1="74" x2="248" y2="42"/><rect x="240" y="32" width="16" height="10"/>${P(274, 50)}
<text x="14" y="94" class="s">Leaving home</text>
<text x="116" y="94" class="s at">Three long streets</text>
<text x="218" y="94" class="s">Waiting at the stop</text>
${clocks(20, 106, 1)}${clocks(122, 106, 6)}${clocks(224, 106, 4)}
<text x="14" y="132" class="b">Choose a pin</text>
<rect x="14" y="148" width="14" height="9"/><rect x="31" y="148" width="14" height="9"/><rect x="48" y="148" width="14" height="9"/>
<rect x="90" y="144" width="6" height="16" class="f"/><rect x="100" y="144" width="6" height="16" class="f"/><rect x="110" y="144" width="6" height="16" class="f"/><rect x="120" y="144" width="6" height="16" class="f"/>
<rect x="172" y="150" width="16" height="11" class="af"/><polygon points="169,150 180,141 191,150" class="af"/>
<rect x="250" y="146" width="34" height="14" rx="4"/><circle cx="258" cy="162" r="3"/><circle cx="276" cy="162" r="3"/>
<text x="14" y="176" class="s">A queue</text><text x="90" y="176" class="s">A crossing</text>
<text x="162" y="176" class="s at">Far from a stop</text><text x="250" y="176" class="s">A full bus</text>
<text x="14" y="192" class="s m">The pin goes into the board.</text>
${CUR(182, 152)}`;

const count = `
<line x1="6" y1="190" x2="314" y2="190"/>
<line x1="60" y1="164" x2="60" y2="190"/><line x1="260" y1="164" x2="260" y2="190"/>
<rect x="20" y="14" width="280" height="150" class="p"/>
<line x1="30" y1="96" x2="290" y2="96"/><line x1="150" y1="24" x2="150" y2="156"/>
<text x="34" y="34" class="s m">Shops</text><text x="156" y="34" class="s m">School</text>
<text x="236" y="34" class="s m">Hospital</text><text x="156" y="150" class="s m">Park</text>
<circle cx="150" cy="96" r="10" class="d m"/><text x="108" y="112" class="s m">14 cars</text>
${dots([162, 170, 178, 186, 194], [64, 72, 80, 88], 'af')}
<text x="204" y="78" class="at b">Bus: 20 people</text>
${dots([128, 138], [86])}<text x="82" y="74" class="s">Crossing: 2</text>
${dots([48, 56, 64, 72], [88])}<text x="40" y="110" class="s">Stop: 4 left</text>
${dots([36], [131])}<text x="44" y="134" class="s">Van: round the block</text>
${dots([188], [137])}<text x="196" y="140" class="s">Far homes: the nurse</text>`;

export default {
  id: 'traffic-detective',
  name: 'Traffic Detective',
  about: 'The child follows five different people through the same morning, pins on the noticeboard where each journey went wrong, and then asks Florence to count people instead of cars.',
  screens: [
    {
      title: 'The noticeboard shows only cars',
      tag: 'Standing in front of the noticeboard, at eye height',
      img: 'concepts/city-streets/traffic-detective/pictures/01.jpg',
      svg: board,
      cap: 'The noticeboard at the crossroads on Cross Street shows Florence\'s car count, which marks one trouble place: fourteen cars in a queue. The people of the five journeys wait in front of it, the driver stands on the yellow place, and the tower clock says eight o\'clock.',
      panel: [
        ['h', 'Traffic Detective'],
        ['say', 'I have counted the cars at the crossroads. I do not know yet what the morning is like for anyone else. Will you find out?'],
        ['how', 'Click a person to follow their journey. Start with the driver.'],
      ],
      note: 'The child clicks one of the five people. The driver goes first, and after that the child chooses the order. Florence is honest from the start that her count is true but only covers vehicles, because the counting cable is the only measuring tool the district has. She proposes no plan in this part. The plan on the board follows the district layout in the opening part.',
    },
    {
      title: 'The child follows the driver',
      tag: 'At the windscreen, among the queue of cars',
      img: 'concepts/city-streets/traffic-detective/pictures/02.jpg',
      svg: driver,
      cap: 'The view is over the bonnet of the driver\'s car in the queue on Cross Street, with the shops on the left under tall plain blocks, the clock tower ahead and red traffic lights at the crossroads. The road is packed nose to tail in both directions, under a warm haze of pollution. The yellow place is the gap to creep into. Just beyond it the counting cable lies across the road beside its box, and the clock says six minutes past eight.',
      panel: [
        ['h', 'The driver'],
        ['say', 'This is the queue that my count found.'],
        ['how', 'Click the yellow marker to move the car forward.'],
        ['p', 'The clock tower says six minutes past eight.'],
      ],
      note: 'The child moves the car on by clicking the yellow marker ahead of it, and it only creeps forward. This first journey shows that Florence\'s car count is true. It also teaches the child what the cable does, so that the child notices later when it stays silent.',
    },
    {
      title: 'The child follows the walk to school',
      tag: 'On the pavement, at a child\'s height',
      img: 'concepts/city-streets/traffic-detective/pictures/03.jpg',
      svg: walker,
      cap: 'The walker and a parent wait at the kerb to cross Cross Street on the way north to the school, which can be seen beyond. The button on its post is marked in yellow, the figure across the road is red and standing, and the island is half way over. The clock says nine minutes past eight.',
      panel: [
        ['h', 'The walk to school'],
        ['say', 'My count has nothing at this place.'],
        ['how', 'Press the button at the crossing, and wait for the green figure.'],
        ['p', 'The clock tower says nine minutes past eight.'],
      ],
      note: 'The child clicks the button on the post and has to wait while the clock hand moves, and then clicks it again on the island. The walker is with a parent and only crosses on the green figure, so nothing here is unsafe to copy. The time is the same morning played again, so the driver\'s queue can be seen passing.',
    },
    {
      title: 'The child opens the bus',
      tag: 'Beside the bus, at the passengers\' height, with its side lifted open',
      img: 'concepts/city-streets/traffic-detective/pictures/04.jpg',
      svg: bus,
      cap: 'The bus is stuck in the same queue as the cars. Its side is lifted open, with a yellow edge, and twenty passengers can be counted, ten sitting and ten standing. Its front wheels are on the counting cable. At the stop just ahead, four people are left on the pavement.',
      panel: [
        ['h', 'The bus'],
        ['say', 'The cable ticked once for the whole bus.'],
        ['how', 'Click the bus to open its side, and count the people.'],
      ],
      note: 'The child clicks the bus and its side lifts away to show twenty people with faces. The cable counts the bus as one vehicle, the same as one car with one person in it. The nurse and the delivery van have journeys of their own with different actions: the nurse walks three long streets from the far homes to the nearest stop, and the van goes twice round the block because the loading place at the shops is taken.',
    },
    {
      title: 'The child pins where the journey went wrong',
      tag: 'At the photograph stand beside the noticeboard, at eye height',
      img: 'concepts/city-streets/traffic-detective/pictures/05.jpg',
      svg: pin,
      cap: 'After the nurse\'s journey, three photographs of it stand on a wooden stand. The little clocks under each one show the minutes lost there: one, six and four. The four pins stand below, each a different shape. The child has chosen the three long streets and the pin for a home far from a stop, and both are marked in yellow.',
      panel: [
        ['h', 'Where did the nurse\'s journey go wrong?'],
        ['how', 'Click a photograph, and then choose a pin for it.'],
        ['p', 'Each little clock is one minute lost.'],
        ['btn', 'Put the pin in the board'],
      ],
      note: 'This step follows every journey. The child clicks one photograph and one of four pin shapes, and the pin goes into the board at that place. Any choice is kept, so nobody can fail, and the rows of clocks are there to help the child reason. The pins differ by shape, never by colour alone.',
      layout: 'wide',
    },
    {
      title: 'The child asks Florence to count people',
      tag: 'In front of the noticeboard, with all five pins in',
      img: 'concepts/city-streets/traffic-detective/pictures/06.jpg',
      svg: count,
      cap: 'The board now shows people as small figures that can be counted. The bus is a stack of twenty beside the faded car queue, and the crossing, the bus stop, the shops and the far homes have people on them for the first time. The child\'s five pins are in the board.',
      panel: [
        ['h', 'What should Florence count?'],
        ['p', 'Florence, please count the ... at each place.'],
        ['opts', 2, 'cars', 'vehicles', 'people'],
        ['say', 'Thank you. I could only count the cars before. Now I can see where the people are.'],
        ['btn', 'Go on to plan a bus route'],
      ],
      note: 'The child may press each word in turn, and the stacks on the board change each time. With "cars" the board shows only the one mark at the crossroads. With "people" the places that were empty fill up. The child changes one word in the request and sees the answer change, which is how the part makes its point that a good decision needs the right information.',
    },
  ],
};
