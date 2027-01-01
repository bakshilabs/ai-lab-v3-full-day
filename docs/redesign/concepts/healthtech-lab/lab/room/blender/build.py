# The Old Reading Room: the main place of HealthTech Lab (game 20), built with the shared kit (careers-chapter/place).
#
# One room with every station, in four light states. AGREEMENT.md 1.3 gives the building, DIRECTION.md section 4 the stations and
# BLENDER-BUILD.md 5.2 the light and the cameras. Every position comes from ../layout.js, through layout.json.
#
#   rr_surfaces.py   the materials, and the shapes that the kit does not have (a wall with holes, an arch)
#   rr_building.py   floor, walls, windows, panelling, roof, beams, lamps
#   rr_stations.py   the benches, the tables, the corners and what stands on them
#   rr_street.py     what is seen through the windows
#
# The people, the Helper Hand, the pots of colour and everything else that moves are live and are made by the game.
import json
import math
import os
import sys

import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.append(HERE)

import kit  # noqa: E402  (common.py has put the kit's folder on the path)
import rr_building  # noqa: E402
import rr_stations  # noqa: E402
import rr_street  # noqa: E402
import rr_surfaces  # noqa: E402

with open(os.path.join(HERE, 'layout.json')) as opened:
    L = json.load(opened)

PLACE = {
    'id': 'healthtech-room',
    'states': ['morning', 'midday', 'afternoon', 'evening'],
    'first': 'play',                                    # the camera of still.jpg
    'light': {
        'floor': {'groups': ['floor'], 'size': 2560, 'flat': True, 'samples': 192, 'later': 2048},
        'tops': {'groups': ['tops'], 'size': 2048, 'later': 2048},
        'walls': {'groups': ['walls'], 'size': 2048},
        'roof': {'groups': ['roof'], 'size': 1024, 'later': 1024},
        'things': {'groups': ['things'], 'size': 2048},
    },
    'glass': ['glass'],
    'outside': ['out'],
    'pictures': {'sky': {'size': 512}},                 # the sky over the glass lantern gives its own light
    'grid': [(-15.5, .25, -6.5), (15.5, 2.75, 6.5)],    # where a live thing can be
    'grid_step': .6,
    'env_at': (0, 1.6, .3),
    'room': [(-16, 0, -7), (16, 5.6, 7)],               # the walls that a shiny floor reflects
    'back': {'at': (0, 1.6, .6), 'lon': (108, 252), 'lat': (-14, 46), 'wide': 3072, 'far': 21},
}

WARM = '#ffdcb8'                                        # the lamps of the Lab are warm white, never yellow

# the sun's direction is the way from the room to the sun. It always comes from the street side, through the three arched windows
STATES = {
    'morning': {
        'sun': ((.46, .40, .80), '#ffe0c4', 5.0), 'sky': ('#f6d9c0', '#8fbfe6', '#4f8fd0', .55), 'clouds': .5, 'world': .85, 'seen': .62,
        'windows': (70, '#dfeaff'), 'over': ('#b9d6f2', 2.6), 'lamps': 0, 'expose': .55, 'lit': 0, 'table': .9,
    },
    'midday': {
        'sun': None, 'sky': ('#b7c2cc', '#9aa9b8', '#8795a6', .25), 'clouds': .9, 'world': .75, 'seen': .7,
        'windows': (75, '#dce6f2'), 'over': ('#a9b8c8', 2.1), 'lamps': .25, 'expose': .7, 'lit': .25, 'table': 2.2,
    },
    'afternoon': {
        'sun': ((-.52, .25, .82), '#ffc79a', 5.4), 'sky': ('#ffd3a8', '#a9c4de', '#5b8fc6', .5), 'clouds': .45, 'world': .7, 'seen': .62,
        'windows': (55, '#ffe6d0'), 'over': ('#c3d3e6', 2.0), 'lamps': .15, 'expose': .6, 'lit': .1, 'table': 1.0,
    },
    'evening': {
        'sun': None, 'sky': ('#4a66b8', '#2a459c', '#12235e', .2), 'clouds': .25, 'world': .30, 'seen': 1.15,
        'windows': (6, '#6f8fe0'), 'over': ('#1c3272', .55), 'lamps': 1.0, 'expose': .55, 'lit': 1.0, 'table': 2.4,
    },
}


# ---- the sky -----------------------------------------------------------------------------------------------------------------

def sky(state):
    """The sky: three colours from the horizon up, and soft clouds. What the eye sees is a little darker than the light that it gives,
    so that the street keeps its colours behind the window glass."""
    low, mid, high, _ = state['sky']
    world = bpy.data.worlds.new('sky')
    bpy.context.scene.world = world
    world.use_nodes = True
    tree = world.node_tree
    add, link = tree.nodes.new, tree.links.new
    # a new world may or may not come with these two
    main = next((n for n in tree.nodes if n.type == 'BACKGROUND'), None) or add('ShaderNodeBackground')
    out = next((n for n in tree.nodes if n.type == 'OUTPUT_WORLD'), None) or add('ShaderNodeOutputWorld')
    way = add('ShaderNodeTexCoord').outputs['Generated']
    split = add('ShaderNodeSeparateXYZ')
    link(way, split.inputs[0])
    ramp = add('ShaderNodeValToRGB')
    stops = ramp.color_ramp.elements
    stops[0].position, stops[0].color = .0, (*kit.lin(low), 1)
    stops[1].position, stops[1].color = .8, (*kit.lin(high), 1)
    stops.new(.28).color = (*kit.lin(mid), 1)
    link(split.outputs[2], ramp.inputs[0])
    flat = add('ShaderNodeMapping')
    flat.inputs['Scale'].default_value = (1, 1, 3.4)
    link(way, flat.inputs[0])
    puff = add('ShaderNodeTexNoise')
    puff.inputs['Scale'].default_value, puff.inputs['Detail'].default_value = 3.2, 7
    link(flat.outputs[0], puff.inputs['Vector'])
    edge = add('ShaderNodeMapRange')
    edge.inputs[1].default_value, edge.inputs[2].default_value, edge.inputs[4].default_value = .50, .68, state['clouds']
    link(puff.outputs[0], edge.inputs[0])
    mix = add('ShaderNodeMix')
    mix.data_type = 'RGBA'
    colours = [i for i in mix.inputs if i.type == 'RGBA']
    link(edge.outputs[0], mix.inputs[0])
    link(ramp.outputs[0], colours[0])
    colours[1].default_value = (*(.55 * a + .45 for a in kit.lin(low)), 1)
    colour = next(o for o in mix.outputs if o.type == 'RGBA')
    link(colour, main.inputs[0])
    main.inputs[1].default_value = state['world']
    seen = add('ShaderNodeBackground')
    link(colour, seen.inputs[0])
    seen.inputs[1].default_value = state['world'] * state['seen']
    path, both = add('ShaderNodeLightPath'), add('ShaderNodeMixShader')
    link(path.outputs['Is Camera Ray'], both.inputs[0])
    link(main.outputs[0], both.inputs[1])
    link(seen.outputs[0], both.inputs[2])
    link(both.outputs[0], out.inputs[0])


# ---- the lamps ----------------------------------------------------------------------------------------------------------------

def lights(state):
    """The sun, the light that the windows and the glass lantern let in, and the lamps of the Lab."""
    if state['sun']:
        way, colour, power = state['sun']
        kit.light('SUN', 'sun', tuple(v * 30 for v in way), (0, 0, 0), colour, power, key=True, angle=math.radians(.7))
    # sheets of soft light just inside each window. They stand for the whole sky and are not seen themselves
    watts, colour = state['windows']
    w = L['WINDOWS']
    for x in w['x']:
        sheet = kit.light('AREA', f'window {x}', (x, 2.5, 6.9), (x, 1.9, 0), colour, watts, shape='RECTANGLE', size=w['wide'], size_y=3.3)
        sheet.visible_camera = sheet.visible_glossy = False
    k = state['lamps']
    if k <= 0:
        return
    live = {3, 4, 5}                                     # the two over the Showcase Table and the one over the Pattern Table also light live things
    for i, (x, y, z) in enumerate(L['PENDANTS']):
        over = i in (3, 4)
        kit.light('SPOT', f'pendant {i}', (x, y - .32, z), (x, 0, z), WARM, (150 if over else 130) * k, live_lamp=i in live,
                  spot_size=2.3, spot_blend=.75, shadow_soft_size=.07)
    for i, (x, _, z) in enumerate(L['FITTING']['lamps']):
        kit.light('POINT', f'floor lamp {i}', (x, 1.52, z), (x, 0, z), WARM, 26 * k, live_lamp=i == 0, shadow_soft_size=.1)


# ---- all of it ------------------------------------------------------------------------------------------------------------------

def library(name, M, **more):
    """A downloaded model; draft.py measures with this too."""
    return rr_surfaces.library(name, M, **more)


def build(name):
    state = STATES[name]
    scene = kit.fresh_scene()
    rr_surfaces.begin(HERE)
    sky(state)
    rr_street.make(L, state)
    rr_building.make(L, state)
    rr_stations.make(L, state)
    lights(state)
    for camera, (eye, at, fov) in L['CAMERAS'].items():
        kit.camera(camera, eye, at, fov)
    scene.camera = next(c for c in scene.objects if c.get('camera') == PLACE['first'])
    scene.view_settings.exposure = state['expose']
    return scene


def stand_ins():
    """Plain boxes where the people will be. Only draft.py calls this, to judge a camera before the browser has the place."""
    people = [
        # where, turn, seat or None, skin, top, hair
        ((-8.25, 5.45), 2.75, .5, '#e3ad86', '#3f8a55', '#d8dade'),     # Edie at the Signal Bench
        ((-8.1, -5.9), .5, None, '#a86b48', '#3d6fa8', '#8a3b2e'),      # Paloma at the Build Bench
        ((2.75, -4.7), -.5, .46, '#7a4a30', '#d8453c', '#221a18'),      # Dayo at the Pattern Table
        ((9.5, -2.95), math.pi, .46, '#e3ad86', '#3f8a55', '#d8dade'),  # the person who is fitted
        ((-.75, -1.25), .25, None, '#8a5a3c', '#2f9a94', '#1d1613'),    # Nia behind the Showcase Table
        ((.1, -1.45), 0, None, '#a86b48', '#3d6fa8', '#8a3b2e'),
        ((1.15, -1.1), -.3, .5, '#e3ad86', '#3f8a55', '#d8dade'),
    ]
    for (x, z), turn, seat, skin, top, hair in people:
        low = (seat - .78) if seat else 0
        M = kit.T(x, low, z, ry=turn)
        for y, w, h, d, c, zz in ((.4, .36, .8, .22, '#39455c', 0), (1.07, .44, .56, .26, top, 0), (1.55, .33, .36, .31, skin, 0),
                                  (1.77, .35, .1, .33, hair, 0), (1.57, .2, .05, .02, '#15110f', .16)):
            kit.block(M, 0, y, zz, w, h, d, kit.plain(c, .55), .012)
