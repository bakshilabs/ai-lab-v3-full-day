# The Lantern Room as the kit's own proof scene. It is not the place of Climate Resilience City: that game's builder makes its own.
#
# The shapes come from the look study (look-study/blender/room.py and outside.py), which stay as they were. They are built here
# with the kit's own kit.py, so this also proves that the kit can build a whole room.
#
# Two things differ from the look study. The people are left out, because they are live (folk.js). The folding stool is a live thing.
import importlib.util
import math
import os
import sys

import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
STUDY = os.path.abspath(os.path.join(HERE, '../../../../look-study/blender'))

import kit  # noqa: E402  (common.py has put the kit's folder on the path)

PLACE = {
    'id': 'lantern',
    'states': ['morning', 'night'],
    'first': 'main',                                    # the camera of still.jpg
    'light': {
        'floor': {'groups': ['floor'], 'size': 2560, 'flat': True, 'samples': 192},
        'shell': {'groups': ['shell'], 'size': 2048, 'samples': 1024},
        'things': {'groups': ['things'], 'size': 2048},
        'twin': {'groups': ['twin'], 'size': 2048, 'small': 12},
    },
    'glass': ['glass'],
    'outside': ['out'],
    'pictures': {'water': {'size': 1024}},              # the water of the table gives its own light
    'grid': [(-4.25, .25, -4.25), (4.25, 2.25, 4.25)],  # where a live thing can be
    'env_at': (0, 1.5, .6),
    'env_hides': ['twin', 'water'],                     # the table stands in the middle of the room
    'room': [(-4.5, 0, -4.5), (4.5, 4.7, 4.5)],         # the walls that a shiny surface reflects, up to the light under the roof
    'room_round': True,
    'back': {'at': (0, 2.3, 4.35), 'lon': (-48, 92), 'lat': (-30, 24), 'wide': 4096, 'far': 240},
}


def study():
    """Loads the look study's scripts, and lets them find their own files and this kit."""
    kit.use_assets(os.path.join(STUDY, 'assets'))
    kit.ASSETS = os.path.join(STUDY, 'assets')
    kit.HERE = STUDY
    if STUDY not in sys.path:
        sys.path.append(STUDY)
    spec = importlib.util.spec_from_file_location('lantern_study', os.path.join(STUDY, 'build.py'))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


NIGHT = {
    'power': .035, 'view': 1.0, 'fill': 9, 'expose': 1.15, 'glow': .55, 'air': .00008,
    'lamp': (-3.0, 4.2, -5.0, .22, '#a9c0ff'),          # the moon is the key light of the night
}


def staff(name, pos, turn, s=1):
    """The look study stood its people here. Only the measuring staff that leans on the wall is kept."""
    if name != 'marisol':
        return
    import room
    at = room.at(-2, 4.18) @ kit.T(.62, 0, .0, rz=.035, rx=-.07)
    red, white = kit.plain('#b8433a', .35), kit.plain('#f4f2ec', .35)
    for i in range(9):
        kit.cyl(at, 0, .19 * i + .115, 0, .0125, .0125, .19, red if i % 2 else white, n=20)


def build(state):
    module = study()
    import room
    kit._mats.clear()
    kit._count[0] = 0
    room.FIRS.clear()
    room.figure = staff
    if state == 'morning':
        scene, _ = module.build('day')
    else:
        scene, _ = module.build('dusk', **NIGHT)
    scene.camera.name = 'main'
    kit.camera('floor', (-.9, 1.75, 4.05), (2.75, .55, .9), fov=46)
    for lamp in [o for o in scene.objects if o.type == 'LIGHT']:
        lamp['key'] = lamp.name == 'sun'
        lamp['lamp'] = lamp.name in ('board', 'top', 'desk', 'twin')
    for thing in scene.objects:
        if thing.type == 'MESH' and 'stool' in thing.name:
            kit.live(thing, 'stool')
    return scene


if __name__ == '__main__':
    print('KIT This file is used by prepare.py, bake.py, export.py and shot.py.', math.pi > 3, bpy.app.version_string)
