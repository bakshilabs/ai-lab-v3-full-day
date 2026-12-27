// Single pictures of Mars Base Studio: NODE_PATH=$(npm root -g) node shot.mjs --all --size 1280x720    or by name: node shot.mjs invite backup   or x="at=sample"
import { tools } from '../kit/tools.mjs';
const names = 'invite first-piece empty sample sample-lights sample-water sample-heat sample-night unjoined backup clear-ask paint full'.split(' ');
await tools({ url: import.meta.url, port: 9447, ats: names.map((n) => [n, `at=${n}`]) }).shots(process.argv);
