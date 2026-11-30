      //: '// City Streets, the closing: the ride home, the district’s own goals, and the district opens. Sketches only; every word for children is a sample.',
const cur = (x, y) => `<path class="cur" transform="translate(${x} ${y})" d="M0 0 l0 13 l3.5 -3 l3 6 l2.5 -1.2 l-3 -6 l4.5 0 z"/>`;
const deck = '<line x1="6" y1="178" x2="314" y2="178"/><circle cx="140" cy="189" r="6" class="f"/><circle cx="160" cy="189" r="6" class="f"/><circle cx="180" cy="189" r="6" class="f"/><text x="10" y="192" class="s">Top deck of the bus</text>';
const car = (x, y, w = 40, h = 18) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" class="p"/><circle cx="${x + w * 0.25}" cy="${y + h}" r="3" class="p"/><circle cx="${x + w * 0.75}" cy="${y + h}" r="3" class="p"/>`;
const person = (x, y) => `<circle cx="${x}" cy="${y}" r="3"/><rect x="${x - 2.5}" y="${y + 4}" width="5" height="10" rx="2"/>`;
// the bridge ahead with its three arches; lit is how many arches are lit
const bridge = (lit) => '<line x1="40" y1="62" x2="280" y2="62"/><line x1="40" y1="68" x2="280" y2="68"/>'
  + [0, 1, 2].map((i) => `<path d="M${52 + i * 76} 62 A32 32 0 0 1 ${116 + i * 76} 62 Z" class="${i < lit ? 'f' : 'd m'}"/>`).join('')
  + '<text x="124" y="20" class="s">The bridge home</text>';
const tile = (x, y, a, b, c = 'p') => `<rect x="${x}" y="${y}" width="58" height="30" rx="3" class="${c}"/><text x="${x + 5}" y="${y + 13}" class="s">${a}</text><text x="${x + 5}" y="${y + 23}" class="s">${b}</text>`;

export default {
  id: 'recap',
      name: 'The district’s own goals',
      about: 'On the bus ride home the child sees how Cross Street has changed, chooses the district’s own goals from six pictures, and sees them go up on the bridge as the district opens. The leader then asks the debrief question. There is no quiz and no score.',
  screens: [
    {
      title: 'The ride home',
      tag: 'In front of the bus, as it drives west along Cross Street',
      img: 'concepts/city-streets/opening-and-recap/pictures/r01.jpg',
      svg: '<polygon class="thin" points="6,96 146,82 146,92 90,172 6,172"/><polygon class="thin" points="314,96 174,82 174,92 230,172 314,172"/><text x="16" y="140" class="s">Shops</text><text x="268" y="140" class="s">Shops</text>'
        + '<line x1="136" y1="80" x2="184" y2="80"/><path d="M140 80 A7 7 0 0 1 154 80"/><path d="M153 80 A7 7 0 0 1 167 80"/><path d="M166 80 A7 7 0 0 1 180 80"/><text x="140" y="66" class="s">The bridge</text>'
        + '<path class="a" d="M160 172 L160 96"/><polygon class="af" points="154,104 160,92 166,104"/><text x="20" y="60" class="s at">The bus keeps moving</text>'
        + person(112, 132) + person(120, 124) + person(204, 128)
        + '<circle cx="90" cy="78" r="6" class="f"/><circle cx="232" cy="78" r="6" class="f"/>'
        + deck,
      cap: 'It is a clear evening in early autumn and the street lamps are coming on. The family waves from the top deck. Behind them is the same street: the same blocks in fresh colours with green roofs, trees along the pavements, a bus lane on each side, people on foot and very few cars. The clock tower shows 6:00.',
      panel: [
        ['h', 'The ride home'],
        ['say', 'Look at Cross Street now. You chose what mattered here, and I helped you do it.'],
        ['say', 'Before we reach the bridge, the district needs goals of its own.'],
        ['btn', 'Choose the district’s goals'],
      ],
      note: 'The closing shows the same street as the opening, so the child can see how the picture has changed. This time the family is seen from the front. The street should show the child’s own bus route and street from the earlier parts, which needs those parts to pass their results on. The child presses one button to go on.',
    },
    {
      title: 'The child chooses the district’s own goals',
      tag: 'On the square at the foot of the bridge, facing the Goal board',
      img: 'concepts/city-streets/opening-and-recap/pictures/r02.jpg',
      svg: '<rect x="50" y="12" width="220" height="72" class="p"/><text x="146" y="26" class="b">Goal</text>'
        + '<rect x="60" y="34" width="62" height="40" class="f"/><text x="66" y="52" class="s">Safe</text><text x="66" y="62" class="s">crossings</text>'
        + '<rect x="129" y="34" width="62" height="40" class="f"/><text x="135" y="52" class="s">Clean</text><text x="135" y="62" class="s">air</text>'
        + '<rect x="198" y="34" width="62" height="40" class="af d"/>'
        + '<text x="12" y="100" class="s">Six pictures to choose from</text>'
        + tile(12, 106, 'Safe', 'crossings', 'f') + tile(76, 106, 'Buses', 'on time') + tile(140, 106, 'Clean', 'air', 'f')
        + tile(12, 142, 'Quiet', 'streets') + tile(76, 142, 'Reaching', 'hospital', 'af') + tile(140, 142, 'Reaching', 'far homes')
        + '<path class="a d" d="M134 150 Q210 130 228 78"/>' + cur(118, 158)
        + person(250, 130) + person(266, 126) + person(282, 130) + '<text x="244" y="160" class="s">The family</text>',
      cap: 'A tall Goal board stands on the square at the foot of the bridge, and its frame now has room for three cards. The child has put in safe crossings and clean air, and the picture of reaching the hospital is marked to go in next. The family stands on each side of the board, and the green street and the clock tower are behind it. Each goal lights one arch over the bridge.',
      panel: [
        ['h', 'Your goals for the district'],
        ['say', 'This morning the frame was empty and I waited. Now you know the district. What matters most to you here?'],
        ['how', 'Choose three pictures and put them in the frame.'],
        ['lab', 'You have chosen two of three'],
        ['btn', 'These are our goals'],
      ],
      note: 'This is the personal reflection, done with pictures and no typing. The child clicks or drags three of six pictures into the frame, and every choice is accepted, so nothing here is right or wrong. Florence then reads the goals back and says that people choose what “best” means and she works towards it.',
    },
    {
      title: 'The goals go on the bridge, and the district opens',
      tag: 'From the Eco Town side of the bridge, looking into City Streets',
      img: 'concepts/city-streets/opening-and-recap/pictures/r03.jpg',
      svg: '<line x1="20" y1="110" x2="300" y2="110"/><line x1="20" y1="118" x2="300" y2="118"/>'
        + [0, 1, 2].map((i) => `<path d="M${36 + i * 84} 110 A36 36 0 0 1 ${108 + i * 84} 110 Z" class="f"/>`).join('')
        + '<rect x="96" y="10" width="128" height="56" class="af"/><text x="120" y="24" class="s b">Our goal for the district</text>'
        + '<rect x="103" y="30" width="36" height="28" class="p"/><text x="106" y="42" class="s">Safe</text><text x="106" y="52" class="s">cross</text>'
        + '<rect x="142" y="30" width="36" height="28" class="p"/><text x="145" y="42" class="s">Clean</text><text x="145" y="52" class="s">air</text>'
        + '<rect x="181" y="30" width="36" height="28" class="p"/><text x="184" y="42" class="s">Hosp-</text><text x="184" y="52" class="s">ital</text>'
        + '<line x1="160" y1="66" x2="160" y2="74"/>'
        + '<line x1="34" y1="118" x2="34" y2="146"/><line x1="34" y1="146" x2="58" y2="124" class="a"/><text x="40" y="158" class="s">The barrier lifts</text>'
        + '<rect x="120" y="128" width="46" height="24" rx="5" class="p"/><circle cx="131" cy="152" r="3.5" class="p"/><circle cx="155" cy="152" r="3.5" class="p"/><path d="M112 140 L100 140 M104 136 L100 140 L104 144"/>'
        + '<rect x="204" y="128" width="46" height="24" rx="5" class="p"/><circle cx="215" cy="152" r="3.500" class="p"/><circle cx="239" cy="152" r="3.5" class="p"/><path d="M258 140 L270 140 M266 136 L270 140 L266 144"/>'
        + '<text x="120" y="170" class="s">Buses run both ways</text>'
        + '<text x="240" y="24" class="s">To Eco Town</text>'
        + deck,
      cap: 'All three arches over the bridge are lit, and the child’s three pictures are on the yellow sign above them. The barrier has lifted. The family’s bus comes over the bridge towards us with everyone cheering, and a green bus from Eco Town drives in the other way.',
      panel: [
        ['h', 'City Streets is open'],
        ['say', 'Your goals are on the bridge for everyone to see. You chose what “best” means here, and I will work towards it.'],
        ['p', 'City Streets is now joined to Eco Town.'], ['p', 'For the leader, a placeholder for the debrief question: When Florence followed the goal you gave her but the district still had a bad outcome, what was missing from the goal or plan?'],
        ['btn', 'Finish'],
      ],
      note: 'This is the district unlocking. The child’s goals are the mark they leave on the district, and they are the answer to the question Florence left open in the first seven minutes. Florence says that she will work towards the goals, and makes no claim that the district is finished or right. The game ends here, and the leader asks the group the debrief question from the owner’s brief; it is shown as one line for the leader and the children do not answer it on the screen.',
    },
  ],
};
