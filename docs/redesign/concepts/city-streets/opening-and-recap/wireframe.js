// City Streets, the opening: "The district opens". Sketches only; every word for children is a sample.
const cur = (x, y) => `<path class="cur" transform="translate(${x} ${y})" d="M0 0 l0 13 l3.5 -3 l3 6 l2.5 -1.2 l-3 -6 l4.5 0 z"/>`;
// the front rail of the top deck and the backs of the family's heads
const deck = '<line x1="6" y1="178" x2="314" y2="178"/><circle cx="140" cy="189" r="6" class="f"/><circle cx="160" cy="189" r="6" class="f"/><circle cx="180" cy="189" r="6" class="f"/><text x="10" y="192" class="s">Top deck of the bus</text>';
const pin = (x, y, c = 'p') => `<polygon class="${c}" points="${x},${y - 7} ${x + 6},${y} ${x},${y + 7} ${x - 6},${y}"/>`;
const car = (x, y, w = 40, h = 18) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" class="p"/><circle cx="${x + w * 0.25}" cy="${y + h}" r="3" class="p"/><circle cx="${x + w * 0.75}" cy="${y + h}" r="3" class="p"/>`;
const person = (x, y) => `<circle cx="${x}" cy="${y}" r="3"/><rect x="${x - 2.5}" y="${y + 4}" width="5" height="10" rx="2"/>`;
// the crossroads seen from the stuck bus: road, crossing, traffic light, signal box and clock tower
const road = '<rect x="6" y="118" width="308" height="50" class="f"/><line x1="170" y1="120" x2="170" y2="166"/><line x1="176" y1="120" x2="176" y2="166"/><line x1="182" y1="120" x2="182" y2="166"/><line x1="188" y1="120" x2="188" y2="166"/><line x1="194" y1="120" x2="194" y2="166"/>';
const light = '<line x1="204" y1="118" x2="204" y2="76"/><rect x="198" y="46" width="12" height="30" rx="3" class="p"/><circle cx="204" cy="53" r="2.5"/><circle cx="204" cy="61" r="2.5"/><circle cx="204" cy="69" r="2.5"/>';
const tower = '<rect x="288" y="36" width="14" height="82"/><circle cx="295" cy="26" r="10" class="p"/><line x1="295" y1="26" x2="295" y2="20"/><line x1="295" y1="26" x2="290" y2="29"/>';
const box = '<rect x="218" y="54" width="62" height="64" class="p"/><text x="238" y="68" class="b">Goal</text>';
const crossroads = road + light + tower + box;

export default {
  id: 'opening-and-recap',
  name: 'The district opens',
  about: 'The child rides the first bus into the new district, looks at its six places from the top deck, and finds that Florence changes nothing until the child gives her a goal.',
  screens: [
    {
      title: 'The view from the bridge',
      tag: 'Above and behind the bus, as it comes off the new bridge',
      img: 'concepts/city-streets/opening-and-recap/pictures/01.jpg',
      svg: '<polygon class="f" points="130,172 190,172 164,72 156,72"/>'
        + '<line x1="6" y1="150" x2="126" y2="150" class="m"/><line x1="6" y1="164" x2="124" y2="164" class="m"/><line x1="194" y1="150" x2="314" y2="150" class="m"/><line x1="196" y1="164" x2="314" y2="164" class="m"/><text x="12" y="160" class="s">River</text>'
        + '<rect x="40" y="130" width="60" height="14"/><polyline points="40,130 50,122 60,130 70,122 80,130 90,122 100,130"/><text x="42" y="118" class="s">Homes</text>'
        + '<rect x="106" y="104" width="34" height="18"/><text x="109" y="116" class="s">Shops</text><rect x="182" y="104" width="34" height="18"/><text x="185" y="116" class="s">Shops</text>'
        + '<line x1="60" y1="98" x2="262" y2="98" class="m"/>'
        + '<rect x="96" y="80" width="30" height="16"/><rect x="106" y="68" width="8" height="12"/><text x="62" y="92" class="s">School</text>'
        + '<rect x="174" y="72" width="7" height="24"/><circle cx="177.5" cy="67" r="5" class="p"/><text x="186" y="72" class="s">Clock tower</text>'
        + '<ellipse cx="226" cy="89" rx="24" ry="7" class="f"/><text x="254" y="92" class="s">Park</text>'
        + '<rect x="141" y="38" width="10" height="34"/><rect x="153" y="30" width="12" height="42"/><rect x="167" y="42" width="10" height="30"/><text x="128" y="22" class="s">Work district</text>'
        + '<path d="M70 72 Q98 50 128 72" class="m"/><rect x="90" y="48" width="18" height="12" class="p"/><text x="95.5" y="58" class="s b">H</text><text x="46" y="52" class="s">Hospital</text>'
        + '<line x1="238" y1="72" x2="250" y2="72" class="d m"/><rect x="252" y="62" width="9" height="8"/><rect x="264" y="62" width="9" height="8"/><rect x="276" y="62" width="9" height="8"/><text x="250" y="54" class="s">Far homes</text>'
        + deck,
      cap: 'It is a hazy morning in early autumn. The family’s bus comes off the new bridge, and Cross Street runs straight ahead between tall plain blocks. All four lanes are packed with cars as far as the clock tower, which shows eight o’clock. The shops are at the foot of the blocks.',
      panel: [
        ['h', 'A new district'],
        ['say', 'Welcome to City Streets. This is the first bus into the new district.'],
        ['p', 'Cross Street is full of cars this morning.'],
        ['btn', 'Drive into the district'],
      ],
      note: 'This is the first picture a child sees of the district. The child presses one button and the bus rolls into Cross Street. The district starts as a car town, so the tall blocks hide the school, the hospital, the park and the homes from the street. The picture does not pretend to show them, and the direction board on the next screen leads the child to each one. The screen exists so that the child sees the place once before sitting inside it.',
    },
    {
      title: 'The bus is stuck, so the child looks around',
      tag: 'Behind the family on the top deck, in the queue on Cross Street',
      img: 'concepts/city-streets/opening-and-recap/pictures/02.jpg',
      svg: '<polygon class="thin" points="6,96 146,82 146,92 90,172 6,172"/><polygon class="thin" points="314,96 174,82 174,92 230,172 314,172"/><text x="268" y="140" class="s">Shops</text>'
        + '<line x1="140" y1="98" x2="180" y2="98" class="m"/>'
        + car(140, 148) + car(147, 126, 26, 12) + car(151, 108, 18, 8)
        + '<rect x="150" y="54" width="7" height="28"/><rect x="159" y="46" width="8" height="36"/><rect x="169" y="58" width="6" height="24"/>' + pin(163, 34) + '<text x="136" y="20" class="s">Work district</text>'
        + '<rect x="182" y="52" width="6" height="31"/><circle cx="185" cy="47" r="5" class="p"/>'
        + '<rect x="108" y="66" width="16" height="12" class="p"/><text x="112.500" y="76" class="s b">H</text>' + pin(116, 52) + '<text x="98" y="40" class="s">Hospital</text>'
        + '<rect x="50" y="68" width="10" height="24"/><polygon points="48,68 55,60 62,68"/>' + pin(55, 48, 'af') + '<text x="40" y="36" class="s at">School</text>' + cur(57, 50)
        + '<circle cx="212" cy="80" r="6" class="f"/><circle cx="223" cy="78" r="6" class="f"/>' + pin(218, 62) + '<text x="209" y="50" class="s">Park</text>'
        + '<rect x="254" y="80" width="8" height="8"/><rect x="265" y="81" width="8" height="8"/><rect x="276" y="82" width="8" height="8"/>' + pin(268, 66) + '<text x="256" y="54" class="s">Homes</text>'
        + pin(40, 126) + '<text x="50" y="129" class="s">Shops</text>'
        + deck,
      cap: 'The bus has stopped behind a long queue of cars, with the shops close on both sides and the clock tower ahead. A large direction board hangs over the street. It shows a simple map of the district with a yellow marker on each of the six places, and the mouse is on the school.',
      panel: [
        ['h', 'Look around the district'],
        ['say', 'We are not moving. Let us look around while we wait.'],
        ['how', 'Click a yellow marker to look at that place.'],
        ['lab', 'Places on your map: none of six yet'],
      ],
      note: 'The child clicks any of the six yellow markers on the board, in any order, and the view goes to that place. The markers are large and the child does not have to aim. The board is used because the tall blocks hide most of the places from the bus, so a marker that floated in the street would point at a wall. The homes marker stands for the far homes.',
    },
    {
      title: 'The child looks at the school',
      tag: 'From the top deck, looking across the side street at the school',
      img: 'concepts/city-streets/opening-and-recap/pictures/03.jpg',
      svg: '<rect x="56" y="60" width="92" height="50"/><rect x="92" y="34" width="18" height="26"/><polygon points="88,34 101,22 114,34"/><text x="84" y="90" class="b">School</text>'
        + '<line x1="6" y1="116" x2="220" y2="116"/><line x1="6" y1="138" x2="220" y2="138"/>'
        + '<line x1="170" y1="118" x2="170" y2="136"/><line x1="177" y1="118" x2="177" y2="136"/><line x1="184" y1="118" x2="184" y2="136"/><line x1="191" y1="118" x2="191" y2="136"/><line x1="198" y1="118" x2="198" y2="136"/>'
        + person(166, 98) + person(176, 98) + person(186, 98) + person(196, 98) + '<text x="156" y="88" class="s">Children wait to cross</text>'
        + car(24, 121, 28, 11) + car(100, 121, 28, 11)
        + '<line x1="6" y1="154" x2="220" y2="154" class="m"/><text x="12" y="166" class="s">Shop roofs</text>'
        + '<rect x="228" y="118" width="84" height="74" class="p"/><text x="234" y="130" class="s b">Paper map</text><line x1="234" y1="160" x2="306" y2="160" class="m"/><line x1="270" y1="138" x2="270" y2="186" class="m"/>'
        + '<circle cx="252" cy="160" r="5" class="f"/><circle cx="262" cy="146" r="5" class="f"/><circle cx="262" cy="176" r="5" class="d"/><circle cx="296" cy="160" r="5" class="d"/><circle cx="296" cy="144" r="5" class="d"/><circle cx="296" cy="178" r="5" class="d"/>'
        + pin(286, 60, 'af') + '<text x="266" y="46" class="s at">Hospital</text>' + cur(270, 78),
      cap: 'The view has gone to the yellow school with its tiled roof and its bell tower. Children and a grown-up wait at the school gate, beside the zebra crossing, while the cars go past without stopping, and more children play in the yard. The next yellow marker stands over the hospital, behind the school.',
      panel: [
        ['h', 'The school'],
        ['say', 'This is the school. The children are waiting to cross the road.'],
        ['lab', 'Places on your map: two of six'],
        ['how', 'Click the next yellow marker.'],
      ],
      note: 'Each place shows one small thing happening and is stamped on the paper map, which is the same map the later parts use. The other five places work in the same way: an ambulance waits in the queue below the hospital, a van unloads at the shops, and nobody is in the park. The child sees a place but does not yet find out what is wrong with the journeys, because that belongs to Traffic Detective. The step ends when all six places are on the map. In this picture the seat is drawn nearer the school than the bus really is, because the blocks hide the school from Cross Street.',
    },
    {
      title: 'Florence offers to help, and the Goal frame is empty',
      tag: 'Behind the family on the top deck, looking at the crossroads',
      img: 'concepts/city-streets/opening-and-recap/pictures/04.jpg',
      svg: crossroads + '<rect x="224" y="76" width="50" height="34" class="af d"/><text x="222" y="48" class="s">Signal box</text>'
        + car(16, 134) + car(64, 134) + car(112, 134) + '<text x="18" y="112" class="s">A queue of cars</text>'
        + person(150, 100) + person(160, 100) + '<text x="122" y="90" class="s">Walkers wait</text>'
        + deck,
      cap: 'A signal box has opened at the crossroads, across the street from the clock tower. It has one large empty yellow frame with the word “Goal” above it, and a traffic lamp on top that is red. The cars, the walkers and the bus are all still waiting.',
      panel: [
        ['h', 'Florence can change the lights'],
        ['say', 'I can change the traffic lights at the crossroads. What should I aim for?'],
        ['how', 'Put one goal card in the yellow frame.'],
        ['cards', -1, ['Cars go faster', 'The cars get through quickly.'], ['The bus arrives on time', 'The bus gets through first.'], ['People cross safely', 'The walkers get time to cross.']],
      ],
      note: 'Florence is able and willing to help, but nothing in the street changes while the frame is empty. This is the first half of the learning moment: an AI needs a goal before it can make anything better. Florence does not suggest a goal and does not say that one is best. The child clicks a card and then the frame, or drags the card into the frame.',
    },
    {
      title: 'The first goal: cars go faster',
      tag: 'From the crossing, looking back along Cross Street at the bus',
      img: 'concepts/city-streets/opening-and-recap/pictures/05.jpg',
      svg: crossroads + '<rect x="224" y="76" width="50" height="34" class="af"/><text x="231" y="90" class="s b">Cars go</text><text x="231" y="101" class="s b">faster</text>'
        + car(16, 134) + car(100, 134) + car(206, 134) + car(266, 134)
        + '<line x1="62" y1="140" x2="84" y2="140" class="a"/><line x1="62" y1="148" x2="84" y2="148" class="a"/><line x1="146" y1="140" x2="164" y2="140" class="a"/><line x1="146" y1="148" x2="164" y2="148" class="a"/>'
        + '<text x="18" y="112" class="s">Cars pour through</text>'
        + person(112, 100) + person(122, 100) + person(132, 100) + person(142, 100) + person(152, 100) + person(162, 100) + '<text x="100" y="90" class="s">More walkers wait</text>'
        + deck + '<text x="212" y="192" class="s">Our bus still waits</text>',
      cap: 'The card is in the frame and the lamp on the signal box is green. Cars pour along Cross Street, and the crowd at the crossing has grown to ten people who cannot cross. The family’s bus still waits, and the child covers their ears.',
      panel: [
        ['h', 'Goal: cars go faster'],
        ['say', 'I kept the lights green for the cars. Here is who got through.'],
        ['list', 'Fourteen cars got through.', 'Nobody on the bus got through.', 'Two of the ten walkers crossed.'],
        ['how', 'Put a different goal card in the frame.'],
        ['btn', 'Try another goal'],
      ],
      note: 'The child presses “Try it” and Florence runs the lights for that goal for about twenty seconds. She does exactly what the card says and then reports what happened, without judging it. Under the picture, three short rows of small pictures fill up to show who got through. There are no ticks or crosses here, because no goal is judged yet.',
    },
    {
      title: 'A second goal: the bus arrives on time',
      tag: 'From beyond the crossroads, as the bus drives through towards us',
      img: 'concepts/city-streets/opening-and-recap/pictures/06.jpg',
      svg: crossroads + '<rect x="224" y="76" width="50" height="34" class="af"/><text x="230" y="90" class="s b">Bus on</text><text x="230" y="101" class="s b">time</text>'
        + '<rect x="56" y="36" width="30" height="82" class="f"/>' + car(61, 42, 20, 12) + car(61, 64, 20, 12) + car(61, 88, 20, 12) + '<text x="14" y="60" class="s">Cars wait</text>'
        + '<path class="a" d="M16 144 L150 144"/><polygon class="af" points="150,137 164,144 150,151"/><text x="20" y="136" class="s at">Our bus drives through</text>'
        + person(112, 100) + person(122, 100) + person(132, 100) + person(142, 100) + '<text x="100" y="90" class="s">Walkers still wait</text>'
        + deck,
      cap: 'With a different card in the frame, the same lights make a different street. The bus card is in the signal box and its lamp is green. The bus drives through the crossroads at last, under the clock tower, and the family cheers with their arms up, while the cars wait at the lights and the walkers still wait on the corner.',
      panel: [
        ['h', 'Goal: the bus arrives on time'],
        ['say', 'I gave the bus a green light first. Here is who got through.'],
        ['list', 'All twenty people on the bus got through.', 'Five cars got through.', 'Four of the ten walkers crossed.'],
        ['btn', 'Next'],
        ['btn2', 'Try the third goal'],
      ],
      note: 'This is the second half of the learning moment. The same Florence with the same lights makes a different street, and the only thing that changed was the card the child gave her. The child must try two goals, and each shows something new. The third card, “People cross safely”, is the child’s own choice.',
    },
    {
      title: 'Florence asks which goal is right for everyone',
      tag: 'Behind the family on the top deck, looking at the crossroads',
      img: 'concepts/city-streets/opening-and-recap/pictures/07.jpg',
      svg: crossroads + '<rect x="224" y="76" width="50" height="34" class="d"/><text x="244" y="99" class="b">?</text>'
        + '<rect x="14" y="40" width="50" height="30" class="p"/><text x="19" y="53" class="s">Cars go</text><text x="19" y="63" class="s">faster</text>'
        + '<rect x="70" y="40" width="50" height="30" class="p"/><text x="75" y="53" class="s">Bus on</text><text x="75" y="63" class="s">time</text>'
        + '<rect x="126" y="40" width="50" height="30" class="p"/><text x="131" y="53" class="s">People</text><text x="131" y="63" class="s">cross</text>'
        + '<text x="14" y="32" class="s">The three goal cards</text>'
        + car(16, 134) + car(64, 134) + car(112, 134) + person(150, 100) + person(160, 100)
        + deck,
      cap: 'The frame is empty again and has a question mark in it. The three goal cards stand in a column beside the frame. The street is as busy as it was, the lamp is red, and the question of which goal to give Florence is still open.',
      panel: [
        ['h', 'Which goal is right?'],
        ['say', 'I did what you asked each time. Which goal is right for the whole district?'],
        ['say', 'Let us find out what people need first.'],
        ['btn', 'Find out what people need'],
      ],
      note: 'The opening ends without an answer on purpose. Florence makes no claim that the district is better, and the game does not say which card was right. The empty frame comes back in the last three minutes of the hour, when the child fills it with a goal of their own. The button leads into Traffic Detective.',
    },
  ],
};
