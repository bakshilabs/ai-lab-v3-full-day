// Single pictures of Wrong Brain: NODE_PATH=$(npm root -g) node shot.mjs --all --size 1280x720    or by name: node shot.mjs told-1 rack   or x="at=rack"
import { tools } from '../kit/tools.mjs';
const names = 'told-1 told-2 told-3 heat-found heat-line-8 heat-line-19 heat-kept power-sunny power-today-line power-held power-today-tomorrow pump rack rack-poor handover'.split(' ');
await tools({ url: import.meta.url, port: 9443, ats: names.map((n) => [n, `at=${n}`]) }).shots(process.argv);
