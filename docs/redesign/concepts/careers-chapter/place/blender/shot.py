# shot.py: draws a still of a place with Cycles, from one of its named cameras, in one of its light states.
#
#   python3 -I <run.py> <this file> place=<full path of build.py> state=morning camera=main wide=2560 out=<file.png or .jpg>
#       [samples=512] [people=<people.json>] [live=no] [check=no]
#
# people= stands block people in the still: folk-export.mjs writes that file from the page, so the still shows the same people in the same poses.
# live=no leaves out the live things, for the measurement against the browser.
# out=still writes web/still.jpg, the picture that is shown while the place loads.
# After the still it draws a small quick picture on the processor and compares the two, square by square, because the card sometimes reports
# success with the light missing from part of a picture.
import os
import sys

import bpy
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import given_place, hide, pixels, say, sort_objects, spoiled  # noqa: E402
import folk  # noqa: E402
import kit  # noqa: E402

# a square that differs from the processor's picture by more than this many parts in 100 of full brightness is a fault
LIMIT = 8


def draw(file, samples, kind='PNG'):
    scene = bpy.context.scene
    scene.cycles.samples = samples
    settings = scene.render.image_settings
    settings.file_format = kind
    settings.color_depth = '8'
    settings.color_mode = 'RGB'
    settings.quality = 90
    scene.render.filepath = file
    bpy.ops.render.render(write_still=True)


def brightness(file):
    picture = bpy.data.images.load(file, check_existing=False)
    picture.colorspace_settings.name = 'Non-Color'
    a = pixels(picture)[..., :3] @ np.array([.299, .587, .114], np.float32)
    bpy.data.images.remove(picture)
    return a


def squares(a, high=18, wide=32):
    h, w = a.shape
    return a[:h // high * high, :w // wide * wide].reshape(high, h // high, wide, w // wide).mean((1, 3))


def main():
    place, w = given_place()
    state = w.get('state', place.states[0])
    scene = place.build(state)
    sorted_ = sort_objects(place)
    hide(sorted_['folk'])
    if w.get('live') == 'no':
        hide(sorted_['live'])
    if 'people' in w:
        folk.stand(w['people'])
    wanted = w.get('camera') or place.table.get('first', '')
    camera = next((c for c in scene.objects if c.type == 'CAMERA' and c.get('camera', c.name) == wanted), None)
    if camera is None:
        raise SystemExit(f'STOPPED: the place has no camera {w.get("camera")}')
    scene.camera = camera
    still = w.get('out') == 'still'
    wide = int(w.get('wide', 1280))
    scene.render.resolution_x, scene.render.resolution_y = wide, round(wide * 9 / 16)
    out = os.path.join(place.web, 'still.jpg') if still else w['out']
    os.makedirs(os.path.dirname(out), exist_ok=True)
    draw(out, int(w.get('samples', 512)), 'JPEG' if out.endswith('.jpg') else 'PNG')
    say(out, f'{os.path.getsize(out) / 1e6:.2f} MB')
    a = brightness(out)
    if a.std() < .01:
        spoiled('the still came out empty')
    if w.get('check') != 'no':
        scene.render.resolution_x, scene.render.resolution_y = 960, 540
        kit.use_card(False)
        quick = os.path.join(place.out, 'quick.png')
        draw(quick, 96)
        kit.use_card(True)
        off = (squares(a) - squares(brightness(quick))) * 100
        y, x = np.unravel_index(np.abs(off).argmax(), off.shape)
        say(f'unlit squares: the largest difference is {abs(off[y, x]):.1f} parts in 100 at column {x + 1} of 32, row {18 - y} of 18 (limit {LIMIT})',
            'good' if abs(off[y, x]) <= LIMIT else 'A SQUARE HAS LOST ITS LIGHT')
        if off[y, x] < -LIMIT:
            spoiled('a square of the still has lost its light')
    parts = squares(a, 3, 4)[::-1] * 100
    say('how bright the twelve parts of the still are, from the top left:', ' | '.join(' '.join(f'{v:.0f}' for v in row) for row in parts))


main()
