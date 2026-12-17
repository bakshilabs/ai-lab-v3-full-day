// Checks the sentences of For You Festival against the brief's examples and the eight results, with node and no browser:
//   node words-check.mjs
import { W, topFourWords, whyWords, walkWords, sayAfter, resultLines, learnWords, endWords, wishFor } from './words.js';
import { VISITORS, TOP_FOUR, walk, learn, tipRoute, routeLength } from '../../ground/tip.js';

let bad = 0; const same = (got, want, what) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}${ok ? '' : `\n     got:  ${JSON.stringify(got)}\n     want: ${JSON.stringify(want)}`}`); };
const top = { ines: walk(TOP_FOUR, 'ines'), tariq: walk(TOP_FOUR, 'tariq'), wren: walk(TOP_FOUR, 'wren') };
same(topFourWords(top)[0], 'Ines got 3 smiles of 12 and had to sit down. Tariq got 8 of 12. Wren got 7 of 12. The same route was not the best for any of them.', 'step 4 sentence');
same(whyWords('ines', VISITORS.ines.jars), 'Ines\'s food jar has 5 marbles and her music jar has 4. So Tip picked food and music in turn. Tip does not count how far it is to walk.', 'why card, Ines');
same(whyWords('wren', VISITORS.wren.jars), 'Wren\'s games jar has 6 marbles. They are from this morning, when she followed Bo.', 'why card, Wren');
console.log('     why card, Tariq: ' + whyWords('tariq', VISITORS.tariq.jars));
const tip = { ines: tipRoute(VISITORS.ines.jars), tariq: tipRoute(VISITORS.tariq.jars), wren: tipRoute(VISITORS.wren.jars) };
same(tip.ines, ['pizzaWheel', 'mainStage', 'noodleCart', 'drumCircle'], 'Tip route Ines'); same(tip.tariq, ['goalWall', 'climbingWall', 'skippingSquare', 'hoopLane'], 'Tip route Tariq'); same(tip.wren, ['pixelTent', 'mazeOfMirrors', 'giantChess', 'robotRace'], 'Tip route Wren');
same(resultLines('ines', tip.ines).map((l) => l.text), ['Smiles: 9 of 12', 'Walked: 23 cells, then had to sit down', 'Kinds of thing: 2 of 5'], 'step 8 lines, Ines');
same(sayAfter('ines', tip.ines), 'I never got to the Drum Circle. My feet gave up.', 'step 9, Ines');
same(walkWords('ines', tip.ines, () => true), 'This is a long way for Ines.', 'walk sentence, Ines');
same(walkWords('wren', tip.wren, () => true), 'Wren is looking at the Pottery Wheel as she goes by.', 'walk sentence, Wren (if her route passes the Pottery Wheel)');
same(sayAfter('wren', tip.wren), 'I wish I had seen the Pottery Wheel.', 'step 9, Wren');
same(sayAfter('tariq', tip.tariq), 'That was just right for me.', 'step 9, Tariq');
const r19 = ['pizzaWheel', 'noodleCart', 'ukuleleTree', 'iceLollyLab'], r21 = ['potteryWheel', 'badgeBench', 'ukuleleTree', 'noodleCart'];
same([routeLength(r19), walk(r19, 'ines').smiles], [19, 12], 'the 19-cell route for Ines');
same([routeLength(r21), walk(r21, 'wren').smiles, walk(r21, 'wren').kinds], [21, 11, 3], 'the 21-cell route for Wren');
const wg = learn(VISITORS.wren.jars, walk(tip.wren, 'wren').faces); same(wg, { music: 0, games: 2, food: 1, sport: 0, making: 0 }, 'Wren learns from the games route');
console.log('     learn, games route: ' + learnWords('wren', VISITORS.wren.jars, wg, walk(tip.wren, 'wren').faces) + ' / next route: ' + tipRoute(wg).join(', '));
const wm = learn(VISITORS.wren.jars, walk(r21, 'wren').faces); same(wm, { music: 2, games: 6, food: 2, sport: 0, making: 4 }, 'Wren learns from the making route');
console.log('     learn, making route: ' + learnWords('wren', VISITORS.wren.jars, wm, walk(r21, 'wren').faces) + ' / next route: ' + tipRoute(wm).join(', '));
console.log('     wish for Ines on the 19-cell route: ' + wishFor('ines', r19));
console.log('     end, ready-made: ' + endWords({ ines: walk(r19, 'ines'), tariq: walk(tip.tariq, 'tariq'), wren: walk(r21, 'wren') }).join(' '));
console.log('     end, Tip only: ' + endWords({ ines: walk(tip.ines, 'ines'), tariq: walk(tip.tariq, 'tariq'), wren: walk(tip.wren, 'wren') }).join(' '));
console.log(bad ? `${bad} FAILED` : 'all as the brief says'); process.exit(bad ? 1 : 0);
