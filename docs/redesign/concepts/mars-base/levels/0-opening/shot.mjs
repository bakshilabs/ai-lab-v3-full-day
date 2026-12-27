// Single pictures of the opening: NODE_PATH=$(npm root -g) node shot.mjs --all --size 1280x720    or by name: node shot.mjs title cold   or x="at=ride&ride=0.5"
import { tools } from '../kit/tools.mjs';
const names = 'title map ride briefing stripe flag chain-1 chain-2 chain-3 chain-4 chain-5 cold'.split(' ');
await tools({ url: import.meta.url, port: 9440, ats: names.map((n) => [n, `at=${n}`]) }).shots(process.argv);
