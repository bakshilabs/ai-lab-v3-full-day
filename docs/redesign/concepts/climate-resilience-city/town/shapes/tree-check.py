# tree-check.py: a small test picture of the light trees side by side, drawn on the processor only.
#
#   python3 -I <run.py> <this file> assets=<assets folder> sprays=<folder for the bunches> out=<picture.jpg> draws=no
import math
import os
import sys

import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [HERE, os.path.abspath(os.path.join(HERE, '../../../careers-chapter/place/blender'))]
import kit  # noqa: E402
import trees  # noqa: E402
from common import say, words  # noqa: E402

w = words()
kit.use_assets(w['assets'])
trees.sprays(list(trees.KINDS), w['sprays'])
scene = kit.fresh_scene()
trees.forget()
kit.use_card(False)
kit.block(kit.T(), 0, -.05, 0, 60, .1, 60, kit.plain('#8a9a6a', .9))
x = -8
for name in trees.KINDS:
    for cards, wood, tall in ((1000, 800, 5), (120, 60, 4), (36, 16, 3.4)):
        mesh = trees.light_tree(name, cards, wood, tall)
        trees.stand(mesh, kit.T(x, 0, 0), 'far')
        say(name, cards, 'has', len(mesh.polygons), 'triangles')
        x += {1000: 2.6, 120: 2.0, 36: 1.6}[cards]
scene.world = bpy.data.worlds.new('sky')
scene.world.node_tree.nodes['Background'].inputs[0].default_value = (.5, .68, 1, 1)
scene.world.node_tree.nodes['Background'].inputs[1].default_value = .9
kit.light('SUN', 'sun', (-6, 8, 7), (0, 0, 0), '#ffe3c4', 4, angle=math.radians(.6))
scene.camera = kit.camera('main', (0, 3.2, 17), (0, 2.1, 0), 32)
scene.cycles.samples = 48
scene.render.resolution_x, scene.render.resolution_y = 1600, 600
scene.render.image_settings.file_format = 'JPEG'
scene.render.filepath = w['out']
bpy.ops.render.render(write_still=True)
say(w['out'])
