# build.py: the Lantern Room of Climate Resilience City, the first place of the game (BLENDER-BUILD.md, 5.3).
#
# It is used by the shared kit's prepare.py, bake.py, export.py and shot.py. The commands are in ../NOTES.md.
# room.py makes the room, town_far.py the town outside the glass, and ../../shapes holds what this game's places share.
import json
import math
import os
import sys

import bpy
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
SHAPES = os.path.abspath(os.path.join(HERE, '../../shapes'))
for folder in (HERE, SHAPES):
    if folder not in sys.path:
        sys.path.append(folder)

import kit  # noqa: E402  (common.py has put the kit's folder on the path)
import room  # noqa: E402
import sky  # noqa: E402
import town_far  # noqa: E402
import trees  # noqa: E402

PLACE = {
    'id': 'lantern',
    'states': ['morning', 'overcast', 'golden', 'night'],
    'first': 'main',
    'light': {
        'floor': {'groups': ['floor'], 'size': 2560, 'flat': True, 'samples': 192},
        'shell': {'groups': ['shell'], 'size': 2048, 'samples': 1024},
        'things': {'groups': ['things'], 'size': 2048},
        'twin': {'groups': ['twin'], 'size': 1024, 'small': 12},
        'balcony': {'groups': ['balcony'], 'size': 1024},
        'land': {'groups': ['land'], 'size': 2048, 'later': 1024, 'flat': True, 'small': 0, 'samples': 128},
    },
    'glass': ['glass'],
    'outside': ['out'],
    'grid': [(-4.25, .25, -4.25), (4.25, 2.25, 4.25)],
    'env_at': (0, 1.5, .6),
    'env_hides': ['twin'],
    'room': [(-4.5, 0, -4.5), (4.5, 3.95, 4.5)],
    'room_round': True,
    'back': {'at': (0, 2.3, 4.35), 'lon': (-100, 120), 'lat': (-30, 40), 'wide': 4096, 'later': 2048, 'far': 288},
}

# The light states. sun: where the key light stands, its strength, its colour and how wide it is. board, top, desk, twin: the lamps.
STATES = {
    'morning': {
        'sky': 'kloofendal_48d_partly_cloudy_puresky', 'bright': (5.2, -2.4), 'clip': 6, 'power': 1.0, 'view': .5, 'deep': 1.35,
        'sun': ((5.2, 3.35, -3.6), 7.5, '#ffdfb4', .6), 'fill': (45, '#fff3e6'), 'expose': 1.0, 'glow': .6, 'lamps': 0},
    'overcast': {
        'sky': 'kloofendal_overcast_puresky', 'bright': (5.2, -2.4), 'clip': 6, 'power': 1.15, 'view': .55, 'deep': 1.2,
        'sun': ((3.0, 5.0, -3.6), .5, '#e6eef6', 14), 'fill': (45, '#eef2f6'), 'expose': 1.0, 'glow': .7, 'lamps': .45},
    'golden': {
        'sky': 'belfast_sunset_puresky', 'bright': (-5.2, -2.0), 'clip': 6, 'power': .9, 'view': .6, 'deep': 1.25,
        'sun': ((-5.2, 1.75, -2.4), 6.5, '#ffc08c', .8), 'fill': (34, '#ffe9d8'), 'expose': .95, 'glow': .6, 'lamps': .35},
    'night': {
        'sky': 'qwantani_dusk_2_puresky', 'bright': (.5, -1.0), 'clip': None, 'power': .035, 'view': 1.0, 'deep': 1.22,
        'sun': ((-3.0, 4.2, -5.0), .22, '#a9c0ff', .6), 'fill': (9, '#c9c2ee'), 'expose': 1.15, 'glow': .55, 'lamps': 1},
}


def cameras(scene):
    """Every camera of every level, because faces that no camera sees are left out."""
    # levels 1, 2, 3, 5 and 6: the south edge of the table, at the eye of a child, with the lens shifted as an architect's camera has it
    cy = 640 - 760 * (2.3 - .64) / (4.35 - 1.075)
    main = kit.camera('main', (0, 2.3, 4.35), lens=760 / 1280 * 36, shift=(80 / 1280, -(360 - cy) / 1280))
    kit.camera('map', (0, 3.05, 2.35), (0, .6, -.12), fov=42)
    kit.camera('board', (-1.35, 1.6, -1.0), (-3.13, 1.5, -3.13), fov=46)
    kit.camera('window', (.15, 1.75, -2.9), (.6, 1.2, -9), fov=50)
    a = room.angle(3.0)
    x, z = room.on(a, 5.35)
    kit.camera('balcony', (x, 1.6, z), (x + 6, .25, z - 14), fov=50)
    scene.camera = main


def build(state):
    S = STATES[state]
    night = state == 'night'
    kit.use_assets(os.path.join(HERE, 'assets'))
    trees.sprays(list(trees.KINDS), os.path.join(HERE, 'out', 'sprays'))
    scene = kit.fresh_scene()
    trees.forget()
    with open(os.path.join(HERE, 'layout.json')) as f:
        layout = json.load(f)
    sky.sky(scene, S['sky'], S['bright'], S['power'], S['view'], S['deep'], S['clip'])
    town_far.make(layout, night)
    room.make(night, S['glow'])
    power, tone = S['fill']
    fill = kit.light('AREA', 'fill', (.5, 3.3, 4.2), (0, 1, -1), tone, power, shape='RECTANGLE', size=4, size_y=1.6)
    fill.visible_glossy = fill.visible_camera = False
    at, power, tone, wide = S['sun']
    kit.light('SUN', 'sun', at, (0, 0, 0), tone, power, key=True, angle=math.radians(wide))
    if S['lamps']:
        k = S['lamps']
        desk = room.at(1.32, 3.55) @ Vector((-.30, 1.19, -.02))
        kit.light('SPOT', 'board', (-2.687, 2.84, -2.687), (-3.13, 1.5, -3.13), '#ffd2ae', 55 * k, live_lamp=True, spot_size=1.5, spot_blend=.7, shadow_soft_size=.05)
        kit.light('AREA', 'top', (0, 4.7, 0), (0, 0, 0), '#ffe6d0', 22 * k, live_lamp=True, shape='DISK', size=.7)
        kit.light('POINT', 'desk', desk, (desk[0], 0, desk[2]), '#ffcf9f', 9 * k, live_lamp=True, shadow_soft_size=.06)
        kit.light('SPOT', 'twin', (1.02, 1.72, -.72), (-.1, .7, .1), '#ffe9d2', 26 * k, live_lamp=True, spot_size=1.75, spot_blend=.8, shadow_soft_size=.06)
    cameras(scene)
    scene.view_settings.exposure = S['expose']
    return scene


if __name__ == '__main__':
    print('KIT This file is used by prepare.py, bake.py, export.py and shot.py.', bpy.app.version_string)
