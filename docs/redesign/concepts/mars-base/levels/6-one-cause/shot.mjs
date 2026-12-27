// Single pictures of The Night Fault: NODE_PATH=$(npm root -g) node shot.mjs --all --size 1280x720    or by name: node shot.mjs dark dawn   or x="at=dawn"
import { tools } from '../kit/tools.mjs';
const names = 'dark told board open-heat-brain two-brains follow mast sensor-card storeroom tube marked wrong-brain wrong-keeper gauge-low lost-order lost-rover try-again-marks paused brush-0 brush-half brush-done recover-1 recover-2 recover-3 recover-4 dawn backup backup-tube backup-roof backup-pip end'.split(' ');
await tools({ url: import.meta.url, port: 9446, ats: names.map((n) => [n, `at=${n}`]) }).shots(process.argv);
