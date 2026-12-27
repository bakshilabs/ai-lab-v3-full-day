// Single pictures of Life-support Crisis: NODE_PATH=$(npm root -g) node shot.mjs --all --size 1280x720    or by name: node shot.mjs alarm result   or x="at=result"
import { tools } from '../kit/tools.mjs';
const names = 'alarm responses model-trace model-common model-hand base-storm air-line air-inside-sensor air-tester air-repaired heat-line heat-repaired water-line water-inside-brain water-line-drag healthy-repair jogged-valve gauge-low warning lost-order lost-rover result-lost try-again-marks paused keeper-off result result-poor handover'.split(' ');
await tools({ url: import.meta.url, port: 9445, ats: names.map((n) => [n, `at=${n}`]) }).shots(process.argv);
