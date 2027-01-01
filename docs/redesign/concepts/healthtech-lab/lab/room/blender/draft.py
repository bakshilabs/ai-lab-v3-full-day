# draft.py: small test pictures of the reading room, drawn on the processor only. It never touches the graphics card, so it needs no turn for it.
#
#   python3 -I <run.py> <this file> place=<full path of build.py> draws=no state=evening cameras=play,room [wide=640] [samples=48] [people=yes] [out=<folder>]
#   python3 -I <run.py> <this file> place=<full path of build.py> draws=no measure=potted_plant_01,tea_set_01
#
# measure= prints the size of downloaded models and the names of their parts, and draws nothing.
# people=yes stands plain boxes where the people will be, to judge the cameras. The true people are live and are made by folk.js.
import os
import sys
import time

KIT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../../careers-chapter/place/blender'))
sys.path.insert(0, KIT)

import bpy  # noqa: E402
import numpy as np  # noqa: E402
from common import given_place, say  # noqa: E402
import kit  # noqa: E402


def box_of(things):
    corners = [thing.matrix_world @ v.co for thing in things for v in thing.data.vertices]
    a = np.array([(c.x, c.z, -c.y) for c in corners])
    return a.min(0).round(3).tolist(), a.max(0).round(3).tolist()


def measure(place, names):
    for name in names:
        kit.fresh_scene()
        things = place.module.library(name, kit.T())
        for thing in things:
            thing.data.calc_loop_triangles()
            say(name, '|', thing.name, '|', *box_of([thing]), '|', len(thing.data.loop_triangles), 'triangles |', [s.material.name for s in thing.material_slots])


def main():
    place, w = given_place()
    if 'measure' in w:
        measure(place, w['measure'].split(','))
        return
    state = w.get('state', place.states[0])
    began = time.time()
    scene = place.build(state)
    if w.get('people') == 'yes':
        place.module.stand_ins()
    say(f'built {state} in {time.time() - began:.0f} s: {len(scene.objects)} things')
    kit.use_card(False)
    scene.cycles.samples = int(w.get('samples', 48))
    scene.cycles.adaptive_threshold = .03
    scene.cycles.denoising_quality = 'BALANCED'
    scene.cycles.denoising_prefilter = 'FAST'
    scene.render.use_persistent_data = True
    wide = int(w.get('wide', 640))
    scene.render.resolution_x, scene.render.resolution_y = wide, round(wide * 9 / 16)
    settings = scene.render.image_settings
    settings.file_format, settings.quality = 'JPEG', 90
    there = {c.get('camera', c.name): c for c in scene.objects if c.type == 'CAMERA'}
    names = list(there) if w.get('cameras') == 'all' else w.get('cameras', place.table['first']).split(',')
    folder = w.get('out', os.path.join(place.out, 'draft'))
    os.makedirs(folder, exist_ok=True)
    for name in names:
        at = time.time()
        scene.camera = there[name]
        scene.render.filepath = os.path.join(folder, f'{state}-{name}.jpg')
        bpy.ops.render.render(write_still=True)
        say(f'{scene.render.filepath} in {time.time() - at:.0f} s on {scene.cycles.device}')


main()
