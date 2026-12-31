// where.js: where "Finish" and the round button of a game's own map lead (../AGREEMENT.md, section 5.4). Only this file changes if the owner chooses a map for games 19 to 24.
// Today both lead to the AI Lab start page. The address is worked out from this file's own place, so that it is right from every page of every game:
// shell, careers-chapter, concepts, eco-town, and then the start page. It is the page that the map of Mars calls '../../../', which is written there as from concepts/world/.
export const START = new URL('../../../../', import.meta.url).href;
export const FINISH_TO = START, HOME_TO = START;   // with a map: new URL('../../world/careers/index.html', import.meta.url).href
// A level can stand in a frame inside its game: the whole page goes, not only the frame. ?nogo keeps the page where it is, for the play scripts, which then read window.wentTo
function go(url) { const top = (() => { try { return window.top.location.href && window.top; } catch (e) { return window; } })(); window.wentTo = url; if (!new URLSearchParams(location.search).has('nogo')) top.location.href = url; return url; }
export const finishTo = () => go(FINISH_TO), homeTo = () => go(HOME_TO);
