// rewards-data.js: the postcard, badge and fact of Operation Surprise, the names its replay and its book need, and its creative play
// (docs/redesign/PART-2-SHARED-PLAN.md section 1.6 and PART-2-PLAN.md section 2). Data only, and nothing that draws: the Explorer Passport and
// every opening of the game read this file. The words are the writer's (PART-2-WORDS-WRITTEN.md) and the brief's own, unchanged.
export { DISCOVERIES } from '../house/discoveries.js';

export const REWARDS = {
  id: 'surp',
  title: 'The Surprise That Stayed Secret',
  line: 'You got the party ready with the house’s help, and you decided what each helper was allowed to collect.',
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'privacy-protector', title: 'Privacy Protector', career: 'Privacy engineers design technology that helps people keep their personal information safe.',
           colour: '#c43a5a', picture: 'rewards/badge.png' },
  fact: { title: 'The Photograph with a Secret', text: 'A digital photograph can hold information that you cannot see in the picture itself. Some cameras save details about where a photograph was taken inside the file. This information is called metadata. It reminds us that sharing a picture can sometimes mean sharing more than we realise.', picture: 'rewards/fact.jpg' },
  concept: 'Privacy and consent',
  briefing: 'You’re planning a surprise party in Florence’s smart house! She can help with the preparations, but some information needs to stay secret. Can you get everything ready without spoiling the surprise?',
  // the creative play is stage 2: its picture is not made yet, and "Continue Creating" stays out of sight until it is
  creative: { key: 'opsurprise.creative.v1', invite: 'rewards/invite.jpg', line: 'The Sun Room is yours now. Dress it for any party you like. Nothing here is tested.',
              challenge: 'Here’s an idea: get a surprise ready while the house collects only what it needs. Nook’s hat shows what is collected.', fromMission: false },
};
// the game's own record, and what this version of the game has seen: both begin again with a new attempt
export const KEYS = ['opsurprise.v1', 'opsurprise.game.v1'];
// the names of the levels in "My discoveries" and in the Passport's book
export const NAMES = ['', 'Cake Smuggler', 'Guest Pass Dash', 'Nook’s Clue Chain', 'Secret Spill!', 'Surprise Countdown', ''];
