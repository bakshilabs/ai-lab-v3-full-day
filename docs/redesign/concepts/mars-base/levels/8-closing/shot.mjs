// Single pictures of the closing: NODE_PATH=$(npm root -g) node shot.mjs --all --size 1280x720    or by name: node shot.mjs supper q1   or x="at=debrief&record=poor"
import { tools } from '../kit/tools.mjs';
const names = 'supper debrief notes q1 q2 q3 reveal reveal-stamp reveal-back reveal-plain class window end'.split(' ');
await tools({ url: import.meta.url, port: 9448, ats: names.map((n) => [n, `at=${n}`]) }).shots(process.argv);
