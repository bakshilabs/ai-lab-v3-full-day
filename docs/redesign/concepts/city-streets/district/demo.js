// The test page of the shared district. It shows how a part uses the module: ask districtLook for the sky, haze and light, make a scene with the kit,
// build the district into it, and then place a camera of its own. Nothing here belongs to the module itself.
import '../../level-kit/shell.js';
import { newScene, setScene, start, QS } from '../../level-kit/stage.js';
import { buildDistrict, districtLook } from './district.js';

const better = Math.max(0, Math.min(1, +(QS.get('better') ?? 0))), night = +(QS.get('night') ?? 0), view = QS.get('view') === 'street' ? 'street' : 'high';
const [hour, minute] = (QS.get('time') || '8:10').split(':').map(Number);
const look = districtLook({ better, night, view });
const s = newScene(view === 'high' ? 104 : 50, look);
const town = buildDistrict(s.g, { better, night, hour, minute, stops: QS.get('stops') !== '0', crossStreet: QS.get('street') !== '0' });

// The two test cameras. The high one sees the whole plot from the south. The street one stands at the foot of the bridge and looks east along Cross Street to the clock tower.
const foot = town.places.bridgeFoot, tower = town.places.clockTower;
const pose = view === 'high' ? { eye: [-3, 168, 104], at: [-3, 0, -1], fov: 39, centre: [-3, -3] } : { eye: [foot.x + 1.5, 3.4, 1.6], at: [tower.x + 6, 9.5, -1.6], fov: 56, centre: [-26, -2] };
Object.assign(s, { eye: pose.eye, at: pose.at, fov: pose.fov, still: true, minAspect: 1.7, bloom: look.bloom });
s.sun.position.set(pose.centre[0] + look.sun[0], look.sun[1], pose.centre[1] + look.sun[2]); s.sun.target.position.set(pose.centre[0], 0, pose.centre[1]);

let frames = 0; s.tick = () => { if (++frames === 6) window.ready = true; };
window.town = town; setScene(s); start();
