// City Streets, the second game (owner, 30 Nov 2026): the screens shown at the end of the wireframe deck and whiteboard.
// Each part's screens are in its own file, written by that part's design agent from its outline.
// The format of a part file is described in concepts/city-streets/WIREFRAME-FORMAT.md.
// Claude wrote the sample words, as on the rest of the wireframes. They are not final.
import opening from './concepts/city-streets/opening-and-recap/wireframe.js';
import detective from './concepts/city-streets/traffic-detective/wireframe.js';
import network from './concepts/city-streets/build-the-network/wireframe.js';
import street from './concepts/city-streets/redesign-the-street/wireframe.js';
import shuttle from './concepts/city-streets/shuttle-test/wireframe.js';
import rush from './concepts/city-streets/morning-rush/wireframe.js';
import surprise from './concepts/city-streets/surprise-event/wireframe.js';
import recap from './concepts/city-streets/opening-and-recap/wireframe-recap.js';

export default {
  name: 'City Streets', colour: '#8d6f9c',
  cover: {
    lab: 'New screens to review before anything is built',
    row: 'the second game, after Eco Town',
    replaced: 'These six levels are replaced by City Streets, which is at the bottom of this board.',
    title: 'City Streets: the second game, one part at a time',
    text: [
      'City Streets comes straight after Eco Town. It replaces the town that these wireframes called Crossways. A busy district has opened across the bridge from Eco Town, and its streets are full of queues.',
      'The game is built from the mini-games in the brief. It does not use Eco Town’s order of “ask, test, choose”. Each part was outlined by its own design agent, so each one has its own place, its own view and its own thing for the child to do.',
      'On each screen, the picture on the left is a real 3D picture of what the child would see, made by that part’s design agent with the game’s own blocks. It shows where things sit and what the child clicks or drags, and yellow marks the thing the child acts on. It is a posed picture, not the finished game. The words on the right are sample words that I wrote, and you can change them with the “Edit the words” button.',
      'There are five mini-games: Traffic Detective, Build the Bus Network, Redesign the Street, the Shuttle Test and Morning Rush. The concert surprise is the unexpected event that ends Morning Rush, and the hour opens and closes with the district’s goals.',
      'Nothing has been built. These screens are here so that you can change them first.',
    ],
    partsTitle: 'The parts, in the order a child plays them',
    rulesTitle: 'The rules that every part follows',
    rules: [
      'Florence is never wrong, and she never says that she is sure. She does what she is asked, and the child’s own tests show what happened.',
      'There is no money, no budget, no stars and no points, and there is no quiz. The hour ends with the child choosing the district’s own goals, and the leader asks one question.',
      'The scene shows what happened before any tick or cross appears, and nothing depends on colour alone.',
      'The child uses the mouse only. Nothing is typed.',
    ],
  },
  parts: [opening, detective, network, street, shuttle, rush, surprise, recap],
};
