// Single pictures of Fault Chase: NODE_PATH=$(npm root -g) node shot.mjs --all --size 1280x720    or by name: node shot.mjs told-1 trail   or x="at=trail"
import { tools } from '../kit/tools.mjs';
const names = 'told-1 told-2 symptom-1 symptom-2 open-action open-decision open-brain open-data open-sensor change-brain change-action repaired-1 trail case-2 still-watering brain-again line handover'.split(' ');
await tools({ url: import.meta.url, port: 9444, ats: names.map((n) => [n, `at=${n}`]) }).shots(process.argv);
