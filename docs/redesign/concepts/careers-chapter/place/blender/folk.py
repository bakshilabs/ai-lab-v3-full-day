# folk.py: the block people of a still. They are never made here a second time: folk-export.mjs writes every box of every person as it stands
# on the page (from ../folk.js), and this file builds the same boxes in Blender. A still and the game therefore show the same person.
import json

from mathutils import Matrix

import kit

_paint = {}


def painted(colour, rough, coat):
    """One flat colour with the faint uneven shine of painted wood."""
    key = (colour, rough, coat)
    if key not in _paint:
        _paint[key] = kit.plain(colour, rough, coat=coat)
    return _paint[key]


def stand(file):
    """Stands the people of the file in the scene, as live things, so that they are never in a bake."""
    with open(file) as opened:
        people = json.load(opened)
    _paint.clear()
    for name, boxes in people.items():
        for b in boxes:
            m = b['matrix']
            place = Matrix([m[0:4], m[4:8], m[8:12], m[12:16]])
            thing = kit.block(place, 0, 0, 0, *b['size'], painted(b['colour'], b['rough'], b['coat']), b['r'], 'folk', 3)
            thing.name = 'folk ' + name
            kit.live(thing, 'folk')
    return people
