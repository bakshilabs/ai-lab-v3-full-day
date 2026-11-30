// Morning Rush: wireframe screens for the owner's whiteboard. Every word a child would read here is a sample.
// The district is the one map from opening-and-recap/outline.md, seen from the clock tower at the crossroads on Cross Street.

const CUR = (x, y) => `<path class="cur" transform="translate(${x} ${y})" d="M0 0 l0 13 l3.5 -3 l3 6 l2.5 -1.2 l-3 -6 l4.5 0 z"/>`;
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="1.6" class="f"/>`;
const dots = (list) => list.map(([x, y]) => dot(x, y)).join('');
const car = (x, y) => `<rect x="${x}" y="${y}" width="9" height="5" rx="1.5"/>`;
const bus = (x, y) => `<rect x="${x}" y="${y}" width="17" height="7" rx="2" class="f"/>`;
const flag = (x, y) => `<line x1="${x}" y1="${y}" x2="${x}" y2="${y - 10}" class="a"/><polygon points="${x},${y - 10} ${x + 7},${y - 7.5} ${x},${y - 5}" class="a"/>`;
const homes = (x, y) => [0, 16].map((dx) => [0, 13].map((dy) => `<rect x="${x + dx}" y="${y + dy}" width="12" height="9" class="f"/>`).join('')).join('');
const hand = (h) => { const a = (h / 12) * Math.PI * 2; return `<line x1="164" y1="126" x2="${(164 + Math.sin(a) * 4).toFixed(1)}" y2="${(126 - Math.cos(a) * 4).toFixed(1)}"/><line x1="164" y1="126" x2="164" y2="121" class="thin"/>`; };

// The whole district from the balcony. `hour` sets the tower clock, and `extra` is drawn on top.
const map = (hour, extra) => `
<path class="m" d="M18 8 q-8 24 0 48 q8 24 0 48 q-8 24 0 48 q6 20 0 40"/>
<rect x="10" y="103" width="18" height="14" class="p"/><text x="24" y="137" class="s">Bridge</text>
<line x1="28" y1="104" x2="146" y2="104"/><line x1="154" y1="104" x2="312" y2="104"/>
<line x1="28" y1="116" x2="146" y2="116"/><line x1="154" y1="116" x2="312" y2="116"/>
<line x1="146" y1="30" x2="146" y2="104"/><line x1="154" y1="30" x2="154" y2="104"/>
<line x1="146" y1="116" x2="146" y2="190"/><line x1="154" y1="116" x2="154" y2="190"/>
<text x="62" y="137" class="s">Cross Street</text>
${[40, 64, 88, 112].map((x) => `<rect x="${x}" y="93" width="22" height="9"/><rect x="${x}" y="118" width="22" height="9"/>`).join('')}
<text x="78" y="89" class="s">Shops</text>
${homes(34, 62)}<text x="30" y="57" class="s">River homes</text>
<rect x="160" y="44" width="30" height="18"/><rect x="171" y="36" width="8" height="8"/><text x="194" y="56" class="s">School</text>
<polyline points="232,104 232,35 270,35" class="m thin"/>
<rect x="270" y="26" width="28" height="18"/><text x="280" y="39" class="b">H</text><text x="268" y="21" class="s">Hospital</text>
<rect x="246" y="74" width="14" height="28"/><rect x="264" y="67" width="14" height="35"/><rect x="282" y="78" width="14" height="24"/><text x="263" y="62" class="s">Offices</text>
<ellipse cx="192" cy="158" rx="24" ry="13" class="f"/><text x="183" y="161" class="s">Park</text>
<polyline points="240,116 240,171 270,171" class="m thin"/>
${homes(270, 160)}<text x="264" y="155" class="s">Far homes</text>
<rect x="156" y="118" width="16" height="16" class="p"/><circle cx="164" cy="126" r="6"/>${hand(hour)}
<text x="176" y="130" class="s">Tower clock: ${hour}</text>
${extra}`;

const WAITING = dots([[266, 164], [266, 177], [284, 164], [284, 177]]);
const ROUTE = '<polyline points="28,110 300,110" class="a"/>';

// One row of the board on the stamping screen.
const row = (i, title, n, count) => {
  const y = 10 + i * 45;
  const cells = n < 0
    ? `<rect x="12" y="${y + 17}" width="118" height="11"/><rect x="12" y="${y + 17}" width="59" height="11" class="f"/>`
    : Array.from({ length: 10 }, (_, k) => `<rect x="${12 + k * 12}" y="${y + 17}" width="10" height="11"${k < n ? ' class="f"' : ' class="d thin"'}/>`).join('');
  return `<rect x="6" y="${y}" width="226" height="38" class="m thin"/><text x="12" y="${y + 12}" class="s b">${title}</text>${cells}<text x="138" y="${y + 26}" class="s">${count}</text>`;
};
const happy = (x, y, cls) => `<circle cx="${x}" cy="${y}" r="12"${cls}/><path d="M${x - 5} ${y} l4 4 l7 -9"/>`;
const change = (x, y, cls) => `<rect x="${x - 11}" y="${y - 11}" width="22" height="22"${cls}/><path d="M${x - 6} ${y + 5} l9 -9 l3 3 l-9 9 l-4 1 z"/>`;

export default {
  id: 'morning-rush',
  name: 'Morning Rush',
  about: 'The child starts Monday morning, sees the whole district travel until nine o\'clock, looks at four outcomes and judges them, and then asks Florence for one change and tries the morning again.',
  screens: [
    {
      title: 'The family sets off from the crossroads',
      img: 'concepts/city-streets/morning-rush/pictures/01.jpg',
      tag: 'At eye level, at the foot of the clock tower',
      svg: `<line x1="6" y1="164" x2="314" y2="164"/>
<rect x="20" y="14" width="44" height="150"/><rect x="14" y="62" width="56" height="6" class="f"/><circle cx="42" cy="40" r="14" class="p"/><line x1="42" y1="40" x2="38" y2="47"/><line x1="42" y1="40" x2="42" y2="29" class="thin"/>
<text x="76" y="30" class="s">Clock tower</text><text x="76" y="68" class="s">Balcony</text>
${[94, 114, 134].map((x, i) => `<circle cx="${x}" cy="${128 + i * 2}" r="5"/><rect x="${x - 5}" y="${134 + i * 2}" width="10" height="${24 - i * 2}" rx="3"/><line x1="${x - 2}" y1="${158}" x2="${x - 2}" y2="164"/><line x1="${x + 2}" y1="158" x2="${x + 2}" y2="164"/>${flag(x + 6, 138 + i * 2)}`).join('')}
<text x="92" y="116" class="s">The family</text>
<line x1="166" y1="164" x2="166" y2="80"/>
${['School', 'Hospital', 'Offices'].map((t, i) => `<polygon points="168,${82 + i * 16} 206,${82 + i * 16} 212,${88 + i * 16} 206,${94 + i * 16} 168,${94 + i * 16}" class="p"/><text x="172" y="${91 + i * 16}" class="s">${t}</text>`).join('')}
<rect x="222" y="136" width="54" height="24" rx="5" class="f"/><circle cx="234" cy="162" r="4" class="p"/><circle cx="264" cy="162" r="4" class="p"/><text x="240" y="151" class="s">Bus</text>
<path d="M282 164 a13 13 0 0 1 26 0" class="m"/><text x="280" y="144" class="s">Sunrise</text>`,
      cap: 'It is seven o\'clock on a dry autumn morning, and the street lamps and shop windows are still lit. The three people of the family stand under the clock tower with small flags, and each of them is going to a different place. Tall plain blocks rise above the shops in a warm haze, and a bus waits at the stop on Cross Street.',
      panel: [
        ['h', 'Monday morning'],
        ['say', 'Your bus route, your street and your shuttle are all here. Let us try them together on a real morning.'],
        ['p', 'One of your family is going to the school, one to the hospital and one to the offices.'],
        ['how', 'Press the button to start the morning.'],
        ['btn', 'Start Monday morning'],
      ],
      note: 'The child presses one big button. This screen exists so that the child begins among the people and has three faces to look for in the crowd. The flags let the child find the family later from high up. If the earlier parts have not been played, a ready-made district is used and a sign says that it was made earlier.',
    },
    {
      title: 'The morning plays from the balcony',
      img: 'concepts/city-streets/morning-rush/pictures/02.jpg',
      tag: 'High above the district, as from the top of the clock tower',
      svg: map(8, `${ROUTE}
${dots([[40, 86], [56, 100], [70, 110], [100, 110], [128, 108], [150, 96], [150, 84], [150, 70], [158, 66], [150, 140], [150, 170], [232, 90], [232, 60], [250, 35], [300, 110], [240, 130], [30, 110], [100, 160], [120, 152]])}
${bus(108, 106)}${car(180, 107)}${car(192, 107)}${car(204, 107)}${car(216, 107)}${bus(228, 106)}
<path class="m d" d="M178 99 q8 -5 16 0 t16 0 t16 0"/><text x="190" y="92" class="s">Haze</text>
${flag(150, 78)}${flag(232, 72)}<circle cx="218" cy="98" r="6" class="af"/>${flag(218, 100)}${CUR(220, 100)}
${WAITING}`),
      cap: 'It is eight o\'clock in a dense town of tall sand-coloured blocks with hardly a tree outside the park. Small people fill the pavements from the river homes to the offices. They walk, cycle, and ride the bus, the shuttle and cars. Cars fill Cross Street and the car park, a bus is caught in the queue, and a warm grey haze hangs over the street. Each of the family has a flag and a yellow place.',
      panel: [
        ['h', 'Monday morning'],
        ['say', 'I am counting everyone as they go. I will tell you what I counted when the bell rings at nine.'],
        ['how', 'Click a flag to see how one of your family is getting on.'],
      ],
      note: 'The picture is drawn from above the tower so that the tower itself can be seen at the crossroads. The morning lasts about seventy seconds and cannot be skipped. The child may click any of the three flags, or any of the four places, to look closely for a moment while the clock keeps moving. Each way of travelling has its own shape, so that it is not told apart by colour. The yellow line is the bus route that the child made earlier.',
    },
    {
      title: 'The bell rings at nine and everything stops',
      img: 'concepts/city-streets/morning-rush/pictures/03.jpg',
      tag: 'High above the district, which stands still like a photograph',
      svg: map(9, `${ROUTE}
${dots([[150, 90], [232, 80], [240, 140], [120, 110]])}
${car(180, 107)}${car(192, 107)}${car(204, 107)}${car(216, 107)}${bus(228, 106)}
<path class="m d" d="M178 99 q8 -5 16 0 t16 0 t16 0"/><text x="184" y="92" class="s">Late people</text>
${WAITING}
<circle cx="136" cy="52" r="7" class="af"/>${CUR(137, 53)}
<circle cx="258" cy="24" r="6" class="d"/><circle cx="304" cy="90" r="6" class="d"/><circle cx="252" cy="186" r="6" class="d"/>
<text x="30" y="164" class="s b">The bell rings at nine.</text><text x="30" y="176" class="s">Four places glow.</text>`),
      cap: 'At nine o\'clock the bell rings and nobody moves. People who arrived stand in rows in front of the school, the hospital and the offices. People who are late are still in the street among the cars and the haze, and people at the far homes never left their doorsteps. Four yellow places glow.',
      panel: [
        ['h', 'Nine o\'clock'],
        ['say', 'The morning has stopped. Go and look at each place before we talk about it.'],
        ['how', 'Click each of the four glowing places to go down and look.'],
        ['list', 'The school.', 'The hospital.', 'The offices and Cross Street.', 'The far homes.'],
      ],
      note: 'The child clicks each of the four glowing places in any order. Florence asks her question only after all four have been visited, because each one shows a different kind of evidence. Nothing is marked good or bad on this screen.',
    },
    {
      title: 'The child visits the school to see who arrived',
      img: 'concepts/city-streets/morning-rush/pictures/04.jpg',
      tag: 'At eye level, on the paving in front of the school',
      svg: `<rect x="14" y="34" width="120" height="66"/><polygon points="10,34 74,14 138,34"/><rect x="64" y="72" width="20" height="28" class="f"/><text x="22" y="50" class="s">School</text>
<circle cx="110" cy="56" r="8" class="p"/><line x1="110" y1="56" x2="105" y2="56"/><line x1="110" y1="56" x2="110" y2="50" class="thin"/>
<line x1="6" y1="100" x2="222" y2="100"/>
${Array.from({ length: 10 }, (_, i) => `<rect x="${14 + i * 20}" y="128" width="18" height="18"${i < 8 ? '' : ' class="d"'}/>${i < 8 ? `<circle cx="${23 + i * 20}" cy="112" r="4"/><rect x="${19 + i * 20}" y="117" width="8" height="18" rx="3" class="f"/>` : ''}`).join('')}
${flag(50, 122)}
<text x="14" y="160" class="s">A row of ten squares</text><text x="170" y="160" class="s at">Two are empty</text>
<line x1="226" y1="46" x2="314" y2="46" class="m"/><line x1="226" y1="112" x2="314" y2="112" class="m"/>
<rect x="238" y="54" width="62" height="24" rx="5" class="f"/><circle cx="250" cy="80" r="4" class="p"/><circle cx="288" cy="80" r="4" class="p"/><text x="250" y="69" class="s">Late bus</text>
<rect x="236" y="92" width="28" height="12" rx="4"/><rect x="270" y="92" width="28" height="12" rx="4"/>
<text x="234" y="126" class="s">Cars in a queue</text><text x="234" y="40" class="s">The street</text>`,
      cap: 'In front of the school, the children who arrived stand in a row of ten painted squares. Eight squares have a child in them and the two nearest are empty. In the street beside the school, under hazy tall blocks, the bus with the missing children is stuck at a red light.',
      panel: [
        ['h', 'At the school'],
        ['say', 'I counted 8 of every 10 people at their place by nine. The others are on that bus.'],
        ['how', 'Look around, then go back up to the tower.'],
        ['btn', 'Back to the tower'],
      ],
      note: 'This is one of four short visits. At the hospital the child sees people waiting at the kerb where the road has no crossing, with a small sign over the spot, and nobody is ever hurt. On Cross Street the child sees the haze over the waiting engines and how faint the far hills are. At the far homes the child sees people still standing on their doorsteps with nothing to board. Florence says only what she counted.',
    },
    {
      title: 'The child stamps the four outcomes',
      img: 'concepts/city-streets/morning-rush/pictures/05.jpg',
      tag: 'High above the district, with the board of four outcomes in front of the view',
      svg: `${row(0, 'Arriving on time', 8, '8 of every 10')}${row(1, 'Pollution', -1, 'Some')}${row(2, 'Safe journeys', 7, '7 of every 10')}${row(3, 'Every neighbourhood', 6, '6 of every 10')}
${happy(214, 29, '')}${change(214, 74, '')}${happy(214, 119, ' class="af"')}${CUR(218, 122)}<circle cx="214" cy="164" r="12" class="d m"/>
<text x="244" y="22" class="s">The stamps</text>
${happy(274, 48, '')}<text x="244" y="74" class="s">Happy with this</text>
${change(274, 112, '')}<text x="246" y="138" class="s">I would change</text><text x="262" y="148" class="s">this</text>`,
      cap: 'The four outcomes sit one under another as rows of ten small people, with pollution as a bar and a word. The child has stamped two rows and is putting a stamp on the third. The stamps have different shapes, so they are not told apart by colour.',
      panel: [
        ['h', 'Is this a good transport system?'],
        ['say', 'Is this a good transport system? I can count, but you decide what matters.'],
        ['how', 'Drag a stamp onto each row to say what you think.'],
        ['btn', 'I have stamped all four'],
      ],
      note: 'The child drags one of two stamps onto each of the four rows. The game adds no ticks or crosses and no total, and no stamp is right or wrong. This screen exists so that the child must hold four outcomes in mind at once, which is the learning point of the part. Florence does not answer her own question.',
    },
    {
      title: 'The child asks Florence for one change and places it',
      img: 'concepts/city-streets/morning-rush/pictures/06.jpg',
      tag: 'High above the south-east corner, with three places lit on the road to the far homes',
      svg: map(9, `${ROUTE}<polyline points="240,110 240,171 258,171" class="a d"/>
${WAITING}
<circle cx="240" cy="130" r="5" class="d"/><circle cx="240" cy="152" r="5" class="d"/><circle cx="258" cy="171" r="6" class="af"/>${CUR(259, 172)}
<text x="176" y="186" class="s at">New bus stop</text>`),
      cap: 'Three yellow places glow along the long road to the far homes, where people still stand on their doorsteps. The child clicks the one beside the homes, a bus shelter appears there, and the painted bus route grows down the road to reach it.',
      panel: [
        ['h', 'One change'],
        ['p', 'Florence, please suggest one change that helps…'],
        ['opts', 3, 'people arrive on time', 'lower the pollution', 'make journeys safe', 'every neighbourhood'],
        ['say', 'You asked me to help every neighbourhood, so I looked only at that. Here are two changes.'],
        ['cards', 0, ['A bus stop for the far homes', 'Your bus route goes on down the long road.'], ['The shuttle visits the far homes', 'The shuttle drives there on streets it has passed its tests for.']],
        ['how', 'Choose one change, then click where it should go.'],
      ],
      note: 'The picture already has the clearer, brighter look of the second Monday, although the people have not yet moved. The child fills one gap with a word button, chooses one of Florence\'s two changes, and then clicks one of the lit places to put it there. Florence does exactly what she was asked, says so plainly, and does not say what will happen to the other three outcomes. Different requests bring different changes, for example a crossing by the hospital for safe journeys.',
      layout: 'wide',
    },
    {
      title: 'The second Monday plays beside the first',
      img: 'concepts/city-streets/morning-rush/pictures/07.jpg',
      tag: 'High above the district at nine o\'clock again, with the first photograph in the corner',
      svg: map(9, `<polyline points="28,110 240,110 300,110" class="a"/><polyline points="240,110 240,171 258,171" class="a"/>
${dots([[232, 80], [150, 92], [150, 84]])}
${car(204, 107)}${car(216, 107)}${bus(246, 167)}
<path class="m d" d="M194 99 q8 -5 16 0 t16 0"/>
<rect x="8" y="144" width="96" height="48" class="p"/><text x="13" y="155" class="s b">First Monday</text>
${Array.from({ length: 10 }, (_, k) => `<rect x="${13 + k * 8.6}" y="159" width="7" height="7"${k < 8 ? ' class="f"' : ' class="d thin"'}/>`).join('')}
<text x="13" y="176" class="s">On time: 8 of 10</text><text x="13" y="187" class="s">Far homes: waiting</text>`),
      cap: 'On the second Monday the air is clearer, and the town is brighter, with street trees and green roofs. A bus stands at the new stop and nobody is left on the doorsteps of the far homes. The queue on Cross Street is short, the haze has almost gone and the car park is half empty. The bus now has further to go, so a few more people are still on their way at nine. The first photograph stays in the corner.',
      panel: [
        ['h', 'What changed?'],
        ['say', 'What changed? Look at all four rows, not only the one you asked about.'],
        ['list', 'Every neighbourhood was 6 of every 10, and is now 9 of every 10.', 'Pollution was "some", and is now "a little".', 'Arriving on time was 8 of every 10, and is now 7 of every 10.', 'Safe journeys stayed at 7 of every 10.'],
        ['btn', 'Keep the change'],
        ['btn2', 'Go back to the first Monday'],
      ],
      note: 'The child presses the start button once more and the morning plays a little faster. The child then keeps the change or goes back, and either answer goes on to the next part. The child asked for one outcome and three of the four rows moved, one of them the wrong way. The child finds this in the two photographs and nobody says it aloud. The district that the child keeps is handed on to the surprise event.',
    },
  ],
};
