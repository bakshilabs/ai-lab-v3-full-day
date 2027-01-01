# names.py: names come from the place's layout.json, and from nowhere else.
#
#   from names import Layout
#   layout = Layout('<full path of layout.json>')
#   layout['stations']['bench']        a position or a size, as the game's own code has it
#   layout.name(things, 'bench')       gives a thing its name, and refuses a name that is already used
#   layout.live(things, 'lid')         the same, and the thing is live: hidden in every bake and found in the browser as place.things.lid
import json
import re

import bpy

import kit

NUMBERED = re.compile(r'\.\d{3}$')


def good(name):
    """Stops at a name that Blender has numbered by itself, because code could never find the thing by it."""
    if NUMBERED.search(name):
        raise SystemExit(f'STOPPED: the name "{name}" ends in a number that Blender added. Two things have been given one name.')
    return name


class Layout(dict):
    def __init__(self, file):
        with open(file) as opened:
            super().__init__(json.load(opened))
        self.used = {}

    def name(self, things, name):
        things = things if isinstance(things, (list, tuple)) else [things]
        if name in self.used:
            raise SystemExit(f'STOPPED: the name "{name}" is given twice')
        self.used[good(name)] = len(things)
        for i, thing in enumerate(things):
            thing.name = name if len(things) == 1 else f'{name} part {i + 1}'
            good(thing.name)
        return things

    def live(self, things, name):
        return kit.live(self.name(things, name), name)


def check_live(wanted):
    """Every live thing that layout.json or PLACE names must be in the scene."""
    there = {o['live'] for o in bpy.context.scene.objects if o.get('live')}
    return sorted(set(wanted) - there)
