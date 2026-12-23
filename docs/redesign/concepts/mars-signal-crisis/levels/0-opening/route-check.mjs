// node route-check.mjs      the travel tests of the ride: an empty list is a pass
import { checkPath, compareCamera } from '../../../world/path.js'; import { path, camAt, SECONDS } from './route.js';
const a = checkPath(path), b = compareCamera(path, camAt); console.log(`checkPath: ${a.length ? JSON.stringify(a) : 'passes'}`); console.log(`compareCamera: ${b.length ? JSON.stringify(b) : 'passes'}`); console.log(`${path.length.toFixed(1)} units in ${SECONDS} seconds, one speed`); process.exit(a.length + b.length ? 1 : 0);
