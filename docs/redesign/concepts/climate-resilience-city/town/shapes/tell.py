# tell.py: says what is inside the downloaded models of a place: their parts, materials, sizes and loose pieces. It draws nothing.
#
#   python3 -I <run.py> <this file> assets=<full path of an assets folder> models=island_tree_01,searsia_lucida draws=no
import os
import sys

import bpy
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [HERE, os.path.abspath(os.path.join(HERE, '../../../careers-chapter/place/blender'))]
import kit  # noqa: E402
import trees  # noqa: E402
from common import say, words  # noqa: E402

w = words()
kit.use_assets(w['assets'])
for name in w['models'].split(','):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for thing in kit.model(name, kit.T()):
        mesh = thing.data
        mesh.calc_loop_triangles()
        island, count = trees.loose(mesh)
        say(name, '|', thing.name, '| triangles', len(mesh.loop_triangles), '| loose pieces', count, '| size', [round(v, 2) for v in thing.dimensions],
            '| foot', [round(v, 2) for v in np.array([thing.matrix_world @ v.co for v in list(mesh.vertices)[::max(1, len(mesh.vertices) // 2000)]]).min(0)],
            '| materials', [(s.material.name, s.material.node_tree.nodes['Principled BSDF'].inputs['Alpha'].is_linked) for s in thing.material_slots])
