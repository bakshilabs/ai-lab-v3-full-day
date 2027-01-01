# sheet.py: joins stills into one contact sheet, in the order given.
#
#   python3 -I <run.py> <this file> out=<sheet.jpg> pictures=<picture>,<picture>,… [across=3] [wide=640] draws=no
import os
import sys

import bpy
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import picture_from, pixels, say, words  # noqa: E402

GAP = 6


def main():
    w = words()
    files = [f for f in w['pictures'].split(',') if f]
    across = int(w.get('across', 3))
    wide = int(w.get('wide', 640))
    cells = []
    for file in files:
        picture = bpy.data.images.load(file, check_existing=False)
        picture.colorspace_settings.name = 'Non-Color'
        high = round(wide * picture.size[1] / picture.size[0])
        picture.scale(wide, high)
        cells.append(pixels(picture)[::-1, :, :3].copy())
    tall = max(c.shape[0] for c in cells)
    rows = -(-len(cells) // across)
    sheet = np.full((rows * tall + (rows - 1) * GAP, across * wide + (across - 1) * GAP, 3), .14, np.float32)
    for i, cell in enumerate(cells):
        y, x = (i // across) * (tall + GAP), (i % across) * (wide + GAP)
        sheet[y:y + cell.shape[0], x:x + wide] = cell
    picture = picture_from('sheet', sheet[::-1], real=False)
    scene = bpy.data.scenes.new('sheet')
    scene.view_settings.view_transform = 'Raw'
    scene.render.image_settings.file_format = 'JPEG'
    scene.render.image_settings.quality = 88
    picture.save_render(w['out'], scene=scene, quality=88)
    say(f'{w["out"]}: {len(files)} pictures, {across} across, in this order: {", ".join(os.path.basename(f) for f in files)}')


main()
