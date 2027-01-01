# look.py: small test pictures of a place on the processor only, while its shapes are still being made. The kit's shot.py makes the real stills.
#
#   python3 -I <the kit's run.py> <this file> place=<full path of build.py> state=night cameras=table,door wide=960 samples=48 out=<folder> draws=no
import os
import sys

import bpy

KIT = '/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender'
sys.path.insert(0, KIT)
from common import given_place, say  # noqa: E402
import kit  # noqa: E402

place, w = given_place()
scene = place.build(w.get('state', place.states[0]))
kit.use_card(False)
scene.render.resolution_x = int(w.get('wide', 960))
scene.render.resolution_y = round(scene.render.resolution_x * 9 / 16)
scene.cycles.samples = int(w.get('samples', 48))
scene.render.image_settings.file_format = 'JPEG'
scene.render.image_settings.quality = 92
os.makedirs(w['out'], exist_ok=True)
for name in w.get('cameras', place.table['first']).split(','):
    scene.camera = next(c for c in scene.objects if c.get('camera') == name)
    scene.render.filepath = os.path.join(w['out'], f'{w.get("state", place.states[0])}-{name}.jpg')
    bpy.ops.render.render(write_still=True)
    say(scene.render.filepath)
