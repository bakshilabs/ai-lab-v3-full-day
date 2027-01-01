# The tram shed of Immersive Worlds Studio, for the kit of careers-chapter/place. The building itself is made by ../../parts/hall.py.
#
# The game's own code makes everything that moves, is pressed or gives light in the child's world: the people, Crumb, Nod, Tack, the visors,
# the lines of light on the Stage, the world that the child builds, and the cloth of the pulled blind.
import os
import sys

from mathutils import Matrix

HERE = os.path.dirname(os.path.abspath(__file__))
PARTS = os.path.join(HERE, '../../parts')
if PARTS not in sys.path:
    sys.path.insert(0, PARTS)

import kit  # noqa: E402  (common.py has put the kit's folder on the path)
import hall  # noqa: E402
from measures import LAYOUT  # noqa: E402

PLACE = {
    'id': 'shed',
    'states': ['morning', 'afternoon', 'evening', 'blind'],
    'first': 'lobby',
    'light': {
        'floor': {'groups': ['floor'], 'size': 4096, 'later': 2048, 'flat': True, 'samples': 192},
        'shell': {'groups': ['shell', 'roof'], 'size': 2048, 'later': 1024, 'samples': 512},
        'iron': {'groups': ['iron'], 'size': 2048, 'later': 1024, 'small': 8},
        'things': {'groups': ['things', 'marks'], 'size': 2048, 'later': 1024},
    },
    'glass': ['glass'],
    'outside': ['out'],
    'grid': [(-18.5, .25, -7.5), (18.5, 5.25, 7.5)],
    'grid_step': 1.0,
    'env_at': (-4, 1.6, 0),
    'room': [(-19, 0, -8), (19, 8.3, 8)],
    'back': {'at': (-17.5, 1.6, 0), 'lon': (-180, 180), 'lat': (-12, 50), 'wide': 4096, 'far': 200},
}

# the strength of everything that gives light, in each light state
STATES = {
    'morning': {'sky': ('kloofendal_48d_partly_cloudy_puresky', 200, .55, '#ffffff', 1.0), 'sun': ('MORNING', '#ffdcc0', 22), 'wash': ('#e2eeff', 420), 'lamps': 0, 'expose': .95},
    'afternoon': {'sky': ('kloofendal_48d_partly_cloudy_puresky', 120, .6, '#fff6ec', 1.0), 'sun': ('MIDDAY', '#fff0e0', 20), 'wash': ('#eef3ff', 480), 'lamps': 0, 'expose': .8},
    'evening': {'sky': ('kloofendal_48d_partly_cloudy_puresky', 200, .05, '#7f9fff', .9), 'sun': None, 'wash': ('#7f9be8', 30), 'lamps': 1, 'expose': .9},
    'blind': {'sky': ('kloofendal_48d_partly_cloudy_puresky', 200, .012, '#7f9fff', .9), 'sun': None, 'wash': ('#8296d8', 26), 'lamps': .12, 'expose': 1.1},
}


def read_layout():
    return hall.layout(dict(LAYOUT))


def cameras(L):
    """Every camera of every level that is played in the shed (the camera lines of the level briefs)."""
    x, y, z = L['OPENING']['eye']
    kit.camera('lobby', (x, y, z), (x + 1, y - L['OPENING']['down'], z), L['OPENING']['fov'])
    kit.camera('rails', (-18.3, 1.5, 0), (-8, 1.7, 0), 50)
    kit.camera('gate', (-6.4, 1.15, .5), (1, 1.25, -.1), 50)
    kit.camera('build', (1, 5, 7.1), (1, 0, 0), 50)
    kit.camera('lab', (15.9, 1.95, -7.35), (11.6, 1.0, -2.6), 52)
    kit.camera('way-in', (-4.3, 1.4, .1), (-10, 1.3, 0), 50)
    kit.camera('gallery', (17.7, 5.0, .2), (1, .4, 0), 48)
    kit.camera('wide', (1, 3.0, 7.8), (1, 1.9, -4), 62)
    kit.camera('wall', (.5, 1.65, -3.5), (.5, 1.5, -8), 54)


def build(state):
    row = STATES[state]
    scene = kit.fresh_scene()
    kit.use_assets(os.path.join(HERE, 'assets'))
    L, M = read_layout(), Matrix.Identity(4)
    name = lambda part: part  # noqa: E731
    hall.floor(M, L, name)
    hall.walls(M, L, name)
    hall.roof(M, L, name, L['HALL']['z0'] - .1, L['HALL']['z1'] + .1)
    hall.girders(M, L, name)
    hall.bay_room(M, L, name)
    hall.gallery(M, L, name)
    hall.lab(M, L, name)
    hall.feedback_wall(M, L, name)
    hall.gate(M, L['GATE'], name)
    hall.gate(M, L['WAYOUT'], name)
    hall.lobby(M, name)
    hall.furnish(M, L, name)
    hall.loft_outside(M, L, name)
    hall.lamps(M, name, row['lamps'], live=(0, 1, 4, 5))
    hall.outside(M, L, name)
    hall.sky(*row['sky'])
    if row['sun']:
        way, colour, power = row['sun']
        hall.sun(M, L[way], colour, power)
    hall.washes(M, L, name, *row['wash'])
    hall.bay_wash(M, row['wash'][0], row['wash'][1] * 2)
    cameras(L)
    scene.view_settings.exposure = row['expose']
    return scene
