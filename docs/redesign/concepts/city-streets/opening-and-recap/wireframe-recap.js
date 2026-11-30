// City Streets, the closing: "What did you learn?". Sketches only; every word for children is a sample.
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
  name: 'What did you learn?',
  about: 'On the bus ride home the child answers three picture questions, chooses the district’s own goal from six pictures, and sees it go up on the bridge as the district opens.',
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
      cap: 'It is a clear evening in early autumn and the street lamps are coming on. The family waves from the top deck. Behind them is the same street: the same blocks in fresh colours with green roofs, trees along the pavements, a bus lane on each side, people on foot and very few cars. The clock tower shows six o’clock.',
      panel: [
        ['h', 'The ride home'],
        ['say', 'Look at Cross Street now. You chose what mattered here, and I helped you do it.'],
        ['say', 'I have three questions for you before we reach the bridge.'],
        ['btn', 'Answer three questions'],
      ],
      note: 'The closing shows the same street as the opening, so the child can see how the picture has changed. This time the family is seen from the front. The street should show the child’s own bus route and street from the earlier parts, which needs those parts to pass their results on. The child presses one button to begin.',
    },
    {
      title: 'The first question, answered with a picture card',
      tag: 'On the top deck, facing the family, with the bridge ahead',
      img: 'concepts/city-streets/opening-and-recap/pictures/r02.jpg',
      svg: bridge(0)
        + '<rect x="20" y="92" width="84" height="70" rx="4" class="af"/><rect x="42" y="106" width="40" height="26" class="p d"/><text x="48" y="150" class="s b">A goal</text>'
        + '<rect x="118" y="92" width="84" height="70" rx="4" class="p"/>' + car(140, 108) + '<text x="130" y="150" class="s">A faster car</text>'
        + '<rect x="216" y="92" width="84" height="70" rx="4" class="p"/><line x1="228" y1="108" x2="288" y2="108"/><line x1="228" y1="132" x2="288" y2="132"/><line x1="228" y1="120" x2="288" y2="120" class="d m"/><text x="228" y="150" class="s">A wider road</text>'
        + cur(70, 126) + deck,
      cap: 'The family has turned round on the front seats, and each of them holds up a large picture card. Behind them the three arches over the bridge are dark. The child picks the card with the empty Goal frame from the morning.',
      panel: [
        ['h', 'Question one of three'],
        ['say', 'This morning I could change the lights, but I waited. What did I need from you first?'],
        ['how', 'Click one picture card.'],
        ['cards', 0, ['A goal', 'You tell Florence what to aim for.'], ['A faster car', 'A car that gets there sooner.'], ['A wider road', 'A road with more room for cars.']],
      ],
      note: 'Each question has three big picture cards, and the child clicks one. Each answered question lights one arch of the bridge, which is the only reward-like thing in the game and is allowed by the owner’s decision about the closing quiz. There is no score and no count of right answers.',
    },
    {
      title: 'Another answer gets a hint, and the arches light',
      tag: 'On the top deck, facing the family, closer to the bridge',
      img: 'concepts/city-streets/opening-and-recap/pictures/r03.jpg',
      svg: bridge(2)
        + '<rect x="20" y="92" width="84" height="70" rx="4" class="p"/>' + person(50, 104) + person(62, 104) + person(74, 104) + '<text x="27" y="136" class="s">The people</text><text x="27" y="147" class="s">who live here</text>'
        + '<rect x="118" y="92" width="84" height="70" rx="4" class="p"/><circle cx="160" cy="114" r="10"/><circle cx="156" cy="112" r="1.5"/><circle cx="164" cy="112" r="1.5"/><text x="138" y="150" class="s">Florence</text>'
        + '<rect x="216" y="92" width="84" height="70" rx="4" class="af"/>' + car(238, 108) + '<text x="224" y="150" class="s b">The fastest car</text>'
        + cur(270, 126) + deck,
      cap: 'Two arches over the bridge are lit after the first two questions, and the family holds up three new cards. On the third question the child picks the fastest car, and Florence gives a hint so that the child can pick again.',
      panel: [
        ['h', 'Question three of three'],
        ['say', 'Who decides what “best” means for the district?'],
        ['say', 'Here is a hint. Think about who gave me each goal this morning.'],
        ['how', 'Click a picture card to try again.'],
      ],
      note: 'The second question asks what to do with a plan when something in the district changes, and its answer is to check the plan again. If the child picks another answer to any question, Florence gives a hint and the child tries again. After a second try the best card glows, so no child is stuck. The third answer lights the last arch.',
    },
    {
      title: 'The child chooses the district’s own goal',
      tag: 'On the square at the foot of the bridge, facing the Goal board',
      img: 'concepts/city-streets/opening-and-recap/pictures/r04.jpg',
      svg: '<rect x="50" y="12" width="220" height="72" class="p"/><text x="146" y="26" class="b">Goal</text>'
        + '<rect x="60" y="34" width="62" height="40" class="f"/><text x="66" y="52" class="s">Safe</text><text x="66" y="62" class="s">crossings</text>'
        + '<rect x="129" y="34" width="62" height="40" class="f"/><text x="135" y="52" class="s">Clean</text><text x="135" y="62" class="s">air</text>'
        + '<rect x="198" y="34" width="62" height="40" class="af d"/>'
        + '<text x="12" y="100" class="s">Six pictures to choose from</text>'
        + tile(12, 106, 'Safe', 'crossings', 'f') + tile(76, 106, 'Buses', 'on time') + tile(140, 106, 'Clean', 'air', 'f')
        + tile(12, 142, 'Quiet', 'streets') + tile(76, 142, 'Reaching', 'hospital', 'af') + tile(140, 142, 'Reaching', 'far homes')
        + '<path class="a d" d="M134 150 Q210 130 228 78"/>' + cur(118, 158)
        + person(250, 130) + person(266, 126) + person(282, 130) + '<text x="244" y="160" class="s">The family</text>',
      cap: 'A tall Goal board stands on the square at the foot of the bridge, and its frame now has room for three cards. The child has put in safe crossings and clean air, and the picture of reaching the hospital is marked to go in next. The family stands on each side of the board, and the green street and the clock tower are behind it.',
      panel: [
        ['h', 'Your goal for the district'],
        ['say', 'This morning the frame was empty. Now you know the district. What matters most to you here?'],
        ['how', 'Choose three pictures and put them in the frame.'],
        ['lab', 'You have chosen two of three'],
        ['btn', 'This is my goal'],
      ],
      note: 'This is the personal reflection, done with pictures and no typing. The child clicks or drags three of six pictures into the frame, and every choice is accepted. Florence then reads the goal back and says that people choose what “best” means and she works towards it. The owner has not yet said whether this step is simple enough, so it is drawn as outlined.',
    },
    {
      title: 'The goal goes on the bridge, and the district opens',
      tag: 'From the Eco Town side of the bridge, looking into City Streets',
      img: 'concepts/city-streets/opening-and-recap/pictures/r05.jpg',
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
        ['say', 'Your goal is on the bridge for everyone to see. You chose what “best” means here, and I will work towards it.'],
        ['p', 'City Streets is now joined to Eco Town.'],
        ['btn', 'Finish'],
      ],
      note: 'This is the district unlocking. The child’s goal is the mark they leave on the district, and it is the answer to the question Florence left open in the first five minutes. Florence says that she will work towards the goal, and makes no claim that the district is finished or right.',
    },
  ],
};
