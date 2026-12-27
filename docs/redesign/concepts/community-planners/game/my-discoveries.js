// Community Planners: "My Discoveries" is the shared sheet (../../explorer/reveal.js). Before the mission was ever finished it is the book of what has been found, and with nothing found there is nothing to open.
//   openDiscoveries({ into, rewards, onDone })   gives the sheet, or null when the book opened by itself;   anythingFound()
import { myDiscoveries, hasDiscoveries } from '../../explorer/reveal.js';
import { DISCOVERIES } from '../yard/discoveries.js';
import { NAMES } from './rewards-data.js';
export const openDiscoveries = (o) => myDiscoveries({ id: 'plan', D: DISCOVERIES, names: NAMES, ...o });
export const anythingFound = () => hasDiscoveries({ id: 'plan', D: DISCOVERIES });
