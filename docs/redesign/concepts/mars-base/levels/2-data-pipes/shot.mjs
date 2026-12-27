// Single pictures of Data Pipes: NODE_PATH=$(npm root -g) node shot.mjs --all --size 1280x720    or by name: node shot.mjs told-1 strip   or x="at=round2&corner=1"
import { tools } from '../kit/tools.mjs';
const names = 'told-1 told-2 told-3 as-found trace heat-in-water air-in-heat round1-done round2 copy-in-air alarm-8 alarm-5 alarm-2 strip handover'.split(' ');
await tools({ url: import.meta.url, port: 9442, ats: names.map((n) => [n, `at=${n}`]) }).shots(process.argv);
