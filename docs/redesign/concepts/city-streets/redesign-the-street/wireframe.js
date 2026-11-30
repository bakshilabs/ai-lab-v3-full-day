// Wireframe screens for "Redesign the Street". The sketches are drawn by the small helpers below,
// so that every screen shows the same street from the same place. Every word a child reads is a sample.

const VX = 160;                 // the street runs away to the clock tower in the middle of the picture
const Y0 = 140, Y1 = 62;        // the near and far ends of the street in the sketch
const X0 = 50, W0 = 220 / 6;    // the six spaces at the near end
const X1 = 152, W1 = 16 / 6;    // the six spaces at the far end
const r = (n) => Math.round(n * 10) / 10;
const edge = (i, t) => [r(X0 + i * W0 + (X1 + i * W1 - X0 - i * W0) * t), r(Y0 + (Y1 - Y0) * t)];
const mid = (i, t) => edge(i + 0.5, t);

function person(x, y) {
  return `<circle cx="${x}" cy="${y}" r="2.5"/><rect x="${x - 2}" y="${y + 3}" width="4" height="8" rx="2"/>`;
}

// The buildings, the tower and the edges of the six spaces.
function street(towerLabel, haze) {
  let s = '<polygon points="6,20 150,52 150,62 50,140 6,140"/><polygon points="314,20 170,52 170,62 270,140 314,140"/>';
  s += '<text x="12" y="62" class="s m">Shops</text><text x="284" y="62" class="s m">Shops</text>';
  s += '<rect x="154" y="24" width="12" height="38"/><polygon points="152,24 160,13 168,24"/><circle cx="160" cy="32" r="4"/>';
  if (haze) s += '<ellipse cx="160" cy="40" rx="22" ry="24" class="d m"/><ellipse cx="160" cy="46" rx="34" ry="14" class="d m"/>';
  s += `<text x="198" y="14" class="s">${towerLabel}</text>`;
  for (let i = 0; i <= 6; i++) { const a = edge(i, 0), b = edge(i, 1); s += `<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}"${i % 6 ? ' class="thin"' : ''}/>`; }
  s += `<line x1="${X0}" y1="${Y0}" x2="${X0 + 220}" y2="${Y0}"/>`;
  return s;
}

function band(i, cls) {
  const a = edge(i, 0), b = edge(i + 1, 0), c = edge(i + 1, 1), d = edge(i, 1);
  return `<polygon class="${cls}" points="${a} ${b} ${c} ${d}"/>`;
}

// One word at the near end of each space says what the strip is.
function names(list) {
  return list.map((n, i) => (n ? `<text x="${mid(i, 0)[0]}" y="137" text-anchor="middle" class="s">${n}</text>` : '')).join('');
}

function vehicle(i, t, kind) {
  const [x, y] = mid(i, t), k = 1 - 0.8 * t;
  if (kind === 'bike') return `<circle cx="${x}" cy="${y}" r="${r(2.4 * k)}"/><line x1="${x}" y1="${r(y - 6 * k)}" x2="${x}" y2="${y}"/>`;
  if (kind === 'tree') return `<circle cx="${x}" cy="${r(y - 5 * k)}" r="${r(6 * k)}" class="f"/>`;
  if (kind === 'walk') return `<circle cx="${x}" cy="${r(y - 6 * k)}" r="${r(2.2 * k)}"/><line x1="${x}" y1="${r(y - 4 * k)}" x2="${x}" y2="${r(y + 3 * k)}"/>`;
  const w = (kind === 'bus' ? 20 : 15) * k, h = (kind === 'bus' ? 18 : 10) * k;
  return `<rect x="${r(x - w / 2)}" y="${r(y - h / 2)}" width="${r(w)}" height="${r(h)}" rx="${r(2.5 * k)}"${kind === 'bus' ? ' class="f"' : ''}/>`;
}
const fill = (i, kind, ts) => ts.map((t) => vehicle(i, t, kind)).join('');

// The family at the foot of the bridge, and the row of waiting lamps on the wall beside the crossing.
function family() {
  return person(16, 164) + person(26, 162) + person(36, 166) + '<text x="10" y="190" class="s">Family</text>';
}
function lamps(lit) {
  let s = '<text x="10" y="100" class="s">Waiting lamps</text>';
  for (let i = 0; i < 5; i++) s += `<circle cx="${15 + i * 9}" cy="110" r="3"${i < lit ? ' class="f"' : ''}/>${i < lit ? `<circle cx="${15 + i * 9}" cy="110" r="0.8"/>` : ''}`;
  return s;
}

// The people who got through gather round four signposts at the foot of the bridge. Each post shows its count.
function crowds(counts) {
  const words = ['By car', 'By bus', 'By bike', 'On foot'];
  let s = '';
  counts.forEach((n, j) => {
    const cx = 98 + j * 60;
    s += `<text x="${cx}" y="156" text-anchor="middle" class="s b">${words[j]} ${n}</text>`;
    const dots = n;
    for (let k = 0; k < dots; k++) {
      const row = Math.floor(k / 6), col = k % 6;
      s += `<circle cx="${cx - 17 + col * 7 + (row % 2) * 3}" cy="${164 + row * 7}" r="2.2"/>`;
    }
  });
  return s;
}
const pointer = (x, y) => `<path class="cur" transform="translate(${x} ${y})" d="M0 0 l0 13 l3.5 -3 l3 6 l2.5 -1.2 l-3 -6 l4.5 0 z"/>`;

const FOUR = ['path', 'car', 'car', 'car', 'car', 'path'];
const MINE = ['path', 'bus', 'car', 'car', 'cycle', 'path'];
const HERS = ['path', 'bus', 'car', 'cycle', 'trees', 'path'];
const walkers = (ts) => fill(0, 'walk', ts) + fill(5, 'walk', ts);

// 1. The street before anything runs.
const s1 = street('Clock tower', false) + [1, 2, 3, 4].map((i) => band(i, 'f')).join('') + names(FOUR)
  + fill(1, 'car', [0.3, 0.7]) + fill(2, 'car', [0.5]) + fill(3, 'car', [0.35, 0.8]) + fill(4, 'car', [0.55])
  + walkers([0.4]) + family() + lamps(0)
  + '<text x="182" y="170" text-anchor="middle" class="m">The foot of the bridge</text>';

// 2. The first run: four car lanes full, the bus in the queue, the tower in haze.
const s2 = street('Tower in haze', true) + [1, 2, 3, 4].map((i) => band(i, 'f')).join('') + names(FOUR)
  + fill(1, 'car', [0.24, 0.4, 0.54, 0.66, 0.77, 0.87]) + fill(2, 'car', [0.24, 0.4, 0.66, 0.77, 0.87]) + vehicle(2, 0.53, 'bus')
  + fill(3, 'car', [0.24, 0.4, 0.54, 0.66, 0.77, 0.87]) + fill(4, 'car', [0.24, 0.4, 0.54, 0.66, 0.77, 0.87])
  + family() + lamps(5) + crowds([9, 0, 0, 2]);

// 3. The child drags strips into the six spaces.
const tray = ['car', 'car', 'car', 'car', 'bus', 'cycle', 'path', 'path', 'trees', 'park'];
const used = [0, 1, 6, 7];
const s3 = street('Clock tower', false) + band(1, 'af') + band(4, 'af') + band(2, 'f') + band(3, 'f')
  + names(['path', '', 'car', 'car', '', 'path'])
  + tray.map((n, i) => `<rect x="${52 + i * 26}" y="158" width="24" height="16" rx="3" class="${used.includes(i) ? 'd m' : i === 4 ? 'af' : 'p'}"/>`
    + `<text x="${64 + i * 26}" y="169" text-anchor="middle" class="s${used.includes(i) ? ' m' : ''}">${n}</text>`).join('')
  + '<text x="52" y="190" class="s">Ten strips for six spaces</text>'
  + `<path class="a d" d="M168 158 Q 140 150 ${mid(1, 0.25)[0]} ${mid(1, 0.25)[1]}"/>`
  + person(16, 164) + person(26, 162) + person(36, 166) + pointer(mid(1, 0.25)[0], mid(1, 0.25)[1]);

// 4. The child's own street runs.
const s4 = street('Clock tower', false) + band(2, 'f') + band(3, 'f') + names(MINE)
  + vehicle(1, 0.35, 'bus') + vehicle(1, 0.8, 'bus') + fill(2, 'car', [0.3, 0.6, 0.85]) + fill(3, 'car', [0.24, 0.45, 0.75])
  + fill(4, 'bike', [0.3, 0.5, 0.68, 0.85]) + walkers([0.3, 0.55, 0.8])
  + family() + lamps(2) + crowds([5, 15, 6, 7]);

// 5. Florence arranges the street for the goal the child chose.
const s5 = street('Clock tower', false) + band(2, 'f') + names(HERS)
  + fill(4, 'tree', [0.26, 0.45, 0.62, 0.76, 0.88]) + vehicle(1, 0.35, 'bus') + vehicle(1, 0.8, 'bus')
  + fill(2, 'car', [0.26, 0.5, 0.72, 0.88]) + fill(3, 'bike', [0.3, 0.5, 0.68, 0.85]) + walkers([0.3, 0.55, 0.8])
  + family() + lamps(2) + crowds([3, 15, 6, 8]);

// 6. The child keeps a street and places the crossing.
const zebra = `<polygon class="af" points="${edge(0, 0.3)} ${edge(6, 0.3)} ${edge(6, 0.4)} ${edge(0, 0.4)}"/>`;
const s6 = street('Clock tower', false) + band(2, 'f') + band(3, 'f') + names(MINE) + zebra
  + vehicle(1, 0.55, 'bus') + fill(2, 'car', [0.6, 0.85]) + fill(3, 'car', [0.7]) + fill(4, 'bike', [0.55, 0.78]) + walkers([0.6, 0.82])
  + person(mid(0, 0.47)[0], mid(0, 0.47)[1] - 12) + '<text x="10" y="100" class="s">Friend</text>'
  + `<path d="M34 98 L${mid(0, 0.47)[0] - 5} ${mid(0, 0.47)[1] - 10}" class="thin m"/>`
  + family() + '<path class="a d" d="M30 154 L46 141"/>'
  + '<text x="100" y="164" class="s">Colour of the bus shelter</text>'
  + '<circle cx="110" cy="178" r="6" class="f"/><circle cx="130" cy="178" r="6" class="af"/><circle cx="150" cy="178" r="6" class="p"/>'
  + pointer(mid(4, 0.36)[0], mid(4, 0.36)[1]);

export default {
  id: 'redesign-the-street',
  name: 'Redesign the Street',
  about: 'The child shares out the six spaces of Cross Street between cars, buses, bicycles, people on foot, trees and parking, runs the street, and counts who got through.',
  screens: [
    {
      title: 'The view down Cross Street',
      tag: 'From the foot of the bridge, looking down Cross Street to the clock tower',
      svg: s1,
      img: 'concepts/city-streets/redesign-the-street/pictures/01.jpg',
      cap: 'Cross Street runs from the foot of the bridge to the clock tower at the crossroads, between two rows of shops with tall plain blocks of flats above them. It is six spaces wide, and today four of them are busy car lanes under a warm haze.',
      panel: [
        ['h', 'Cross Street'],
        ['say', 'A while ago the town asked me for a street where cars go fast. I suggested four car lanes, and this is that street.'],
        ['p', 'Your family wants to cross the street to meet a friend who is coming on the number 7 bus.'],
        ['how', 'Press the button to see one busy lunchtime on this street.'],
        ['btn', 'Run the street'],
      ],
      note: 'The child looks straight down the street from the foot of the bridge, and the family stands on the pavement beside the crossing. It is the middle of a dry day in early autumn. The buildings on both sides are shops with tall blocks above them, so the street cannot be made wider, and that is why there are only six spaces. Florence says plainly that she did what she was asked. The child clicks one button.',
    },
    {
      title: 'The first run, with four car lanes',
      tag: 'The same place, forty seconds later',
      svg: s2,
      img: 'concepts/city-streets/redesign-the-street/pictures/02.jpg',
      cap: 'All four lanes have filled with cars and the number 7 bus is stuck among them. The family is still waiting to cross, and the clock tower is dim behind the pollution.',
      panel: [
        ['h', 'What happened'],
        ['say', 'The cars went fast at first. Then more cars came and filled every lane. 11 people got through, and 9 of them came by car.'],
        ['lab', 'Look at the street'],
        ['list', 'All five waiting lamps are lit, so your family waited a long time.', 'The bus is still in the queue.', 'The clock tower is dim behind the pollution.'],
        ['how', 'A photograph of this count is kept under the picture.'],
        ['btn', 'Change the street'],
      ],
      note: 'The run plays by itself for about forty seconds. The people who got through walk to the foot of the bridge and gather round four signposts, one each for car, bus, bicycle and on foot, and each signpost shows how many people stand at it. The child therefore sees the size of each crowd and reads its number. The waiting lamps by the crossing light one by one while the family waits. A photograph of the crowds stays in the band for comparing later. In the picture each person stands for one person, and the numbers are samples.',
    },
    {
      title: 'The child drags strips into the six spaces',
      tag: 'The same place, with the street cleared',
      svg: s3,
      img: 'concepts/city-streets/redesign-the-street/pictures/03.jpg',
      cap: 'The child has laid a pavement on each side and two car lanes in the middle. The child is now dragging the bus lane into one of the two free spaces, which glow yellow. The strips that are still waiting lie rolled up at the foot of the bridge.',
      panel: [
        ['h', 'Build your street'],
        ['say', 'There are ten strips and the street has room for six. Which four will you leave out?'],
        ['how', 'Click a strip, then click a glowing space. You can also drag it there.'],
        ['list', 'A bus lane next to a pavement gets a bus stop.', 'Trees next to a pavement give shade and benches.', 'Parking gives the delivery van somewhere to stop.'],
        ['btn', 'Run the street'],
        ['btn2', 'Clear the street'],
      ],
      note: 'This is the main activity. The child clicks a strip under the picture, the free spaces glow, and the child clicks one or drags the strip onto it. The strip then unrolls all the way to the clock tower. Dragging a strip onto a filled space swaps the two, and dragging a strip back removes it. There are four car lanes, one bus lane, one cycle lane, two pavements, one row of trees and one row of parking, so four strips must always stay behind. That is the real decision. People appear only where there is a pavement, so nobody is ever shown walking in the road.',
    },
    {
      title: 'The child runs their own street',
      tag: 'The same place, after the second run',
      svg: s4,
      img: 'concepts/city-streets/redesign-the-street/pictures/04.jpg',
      cap: 'The bus has its own lane and a stop, and bicycles have theirs. The crowds at the four signposts are much bigger, only two waiting lamps are lit, and the air is clear enough to see blue sky behind the clock tower.',
      panel: [
        ['h', 'What happened'],
        ['say', '33 people got through this time. 15 came by bus and 6 came by bicycle. The cars went a little slower than before. What changed?'],
        ['cards', 1, ['The first street', '11 people got through. Your family waited for five lamps.'], ['Your street', '33 people got through. Your family waited for two lamps.']],
        ['p', 'A delivery van had nowhere to park, so it stopped in a car lane.'],
        ['btn', 'Ask Florence'],
        ['btn2', 'Change the street'],
      ],
      note: 'The same lunchtime plays on the child\'s own street. The numbers shown here are for a sample street with two car lanes, a bus lane, a cycle lane and two pavements, and they would differ for another street. Three times as many people get through (33 against 11) although the cars are a little slower, which is the point of the part. Because the sample child left out the parking, a delivery van stops in a car lane, so even this street has given something up. The child may change the street and run it as often as they like.',
    },
    {
      title: 'The child asks Florence to arrange the street for a goal',
      tag: 'The same place, with the street Florence arranged',
      svg: s5,
      img: 'concepts/city-streets/redesign-the-street/pictures/05.jpg',
      cap: 'Florence has arranged the street for the cleanest air, with a row of trees and only one car lane. The child has run it, the air is at its clearest, and the crowds have gathered at the signposts again.',
      panel: [
        ['h', 'Ask Florence'],
        ['p', 'Florence, please arrange the street so that'],
        ['opts', 2, 'cars go fastest', 'the most people get through', 'the air stays cleanest'],
        ['say', 'I arranged it for the cleanest air. 32 people got through, and only 3 of them came by car. The cars went slowest on this street.'],
        ['how', 'You can ask again with other words, or change any strip yourself.'],
        ['btn', 'Keep a street'],
        ['btn2', 'Ask again'],
      ],
      note: 'The child completes one sentence with a word button and Florence lays out a street for exactly that goal. Each goal gives a visibly different street. The street for "cars go fastest" is the four car lanes from the start, where the family waited longest. Florence reports what happened and never says which street is best. The child sees that Florence works towards whatever she is asked for, and that the person who chooses the goal decides what the street is for. The "Keep a street" button appears once the child has run one street of their own and one that Florence arranged.',
      layout: 'wide',
    },
    {
      title: 'The child keeps a street',
      tag: 'The same place, at the end of the part',
      svg: s6,
      img: 'concepts/city-streets/redesign-the-street/pictures/06.jpg',
      cap: 'The child has kept their own street and is placing the crossing near the bridge, and has chosen yellow for the bus shelter. The friend has stepped off the number 7 bus, and the family is about to cross to meet them.',
      panel: [
        ['h', 'Your Cross Street'],
        ['cards', 1, ['The first street', '11 people got through.'], ['Your street', '33 people got through.'], ['The street for clean air', '32 people got through.']],
        ['say', 'You chose your own street. Where should people cross it?'],
        ['how', 'Click the street to place the crossing, then choose a colour for the bus shelter.'],
        ['btn', 'Go on to the shuttle'],
      ],
      note: 'The child chooses one of the streets they have run by clicking its card. The child then clicks the street to place the crossing and picks the colour of the bus shelter, which are the child\'s own marks on the district. The street is the same place as at the start, with the same tall blocks, but the air is clear, the awnings have their colour back and small trees stand along the pavements. The family crosses, the friend steps off the bus, and they walk away together down the street. The kept street is the Cross Street that the later parts should show.',
      layout: 'wide',
    },
  ],
};
