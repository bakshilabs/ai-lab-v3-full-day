// start-here.js: the offer of Game 0 to a new player (docs/redesign/PART-2-SHARED-PLAN.md, section 7.3). The code is kept with Game 0 itself, in ../start-here/offer.js.
//   import { offerStartHere } from '../../explorer/start-here.js';
//   await offerStartHere({ name: 'Robot Farm', then: location.href });   // before the title beat; it gives back at once when there is nothing to offer
export { offerStartHere, startHereUrl } from '../start-here/offer.js';