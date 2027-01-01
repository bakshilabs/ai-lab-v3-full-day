# The Loft of Immersive Worlds Studio, for the kit of careers-chapter/place: a small timber room under the roof of the tram shed, with a
# round window to the hall, a string of small lamps, a worn rug and the Sandbox table. ../../parts/hall.py makes the hall that is seen below.
#
# The middle of the Sandbox is 0, 0. x is to the right of the child, y up, and z towards the child. The hall lies behind the round window, at -z.
# The game's own code makes what moves, is pressed or gives its own light: Noemi, the pieces and their yellow plates, the swinging bulbs of the
# string of lamps, the world of light on the table, and the whale. Two live shapes come from here: the turning rim of the table, and the whale.
import math
import os
import sys

from mathutils import Matrix, Vector

HERE = os.path.dirname(os.path.abspath(__file__))
PARTS = os.path.join(HERE, '../../parts')
if PARTS not in sys.path:
    sys.path.insert(0, PARTS)

import bpy  # noqa: E402

import kit  # noqa: E402  (common.py has put the kit's folder on the path)
import hall  # noqa: E402
from measures import LAYOUT  # noqa: E402

# the Loft has no downloads of its own: it uses those of the shed, and the whale of the approved look test (LICENCES.md)
SHED = os.path.abspath(os.path.join(HERE, '../../shed/blender/assets'))
STUDY = os.path.abspath(os.path.join(HERE, '../../../../careers-chapter/look-study/blender-studio/assets'))

HALF, SIDE, RIDGE, BACK, FRONT = 3.0, 1.25, 2.55, -2.6, 2.6       # half the width, the side walls, the ridge, the two gables
WINDOW = (0.0, .86, .52)
TABLE, TOP = 1.2, .62                                           # the Sandbox: its radius, and the height of its top
LIGHT = (.75, 2.05, .15, 1.75)                                  # the roof light in the right slope: from and to along the slope, from and to in z

PLACE = {
    'id': 'loft',
    'states': ['evening', 'afternoon'],
    'first': 'table',
    'light': {
        'floor': {'groups': ['floor'], 'size': 2048, 'later': 2048, 'flat': True, 'samples': 192},
        'shell': {'groups': ['shell'], 'size': 2048, 'later': 2048},
        'things': {'groups': ['things'], 'size': 2048, 'later': 2048},
    },
    'glass': ['glass'],
    'outside': ['out'],
    'grid': [(-2.75, .25, -2.25), (2.75, 2.25, 2.25)],
    'grid_step': .5,
    'env_at': (0, 1.35, .9),
    'room': [(-HALF, 0, BACK), (HALF, RIDGE, FRONT)],
    'back': {'at': (.1, 1.5, 1.4), 'lon': (-42, 42), 'lat': (-38, 24), 'wide': 4096, 'far': 20},
    'live': ['rim', 'whale'],
}

STATES = {
    'evening': {'sky': ('kloofendal_48d_partly_cloudy_puresky', 200, .07, '#8fa4ff', .9), 'sun': None, 'wash': ('#8aa4f0', 60), 'hall': 1, 'string': 2.6, 'skylight': ('#a9bcf4', 40), 'expose': 1.15},
    'afternoon': {'sky': ('kloofendal_48d_partly_cloudy_puresky', 120, .7, '#fff8f0', 1.0), 'sun': '#ffe2c8', 'wash': ('#eef3ff', 480), 'hall': 0, 'string': .12, 'skylight': ('#e2eeff', 46), 'expose': .7},
}


def bulbs():
    """Where the bulbs of the string of lamps hang, as the game draws them too (levels/7-my-immersive-world/loft.js)."""
    hooks = [(-2.72, 1.52, -2.3), (-1.5, 2.0, -2.42), (0, 2.3, -2.46), (1.5, 2.0, -2.42), (2.72, 1.52, -2.3), (2.5, 1.66, -.6), (2.72, 1.52, 1.2)]
    found = []
    for a, b in zip(hooks, hooks[1:]):
        for i in range(3):
            k = (i + .5) / 3
            p = Vector(a).lerp(Vector(b), k)
            p.y -= .2 * 4 * k * (1 - k) * .9 + .07
            found.append(tuple(p))
    return found


def slope_at(x):
    return RIDGE - abs(x) * (RIDGE - SIDE) / HALF


def room():
    """Floor boards, side walls, the two gables, and the two slopes of the ceiling with their rafters."""
    M = Matrix.Identity(4)
    planks, lining = hall.boards(), kit.photo('wood_planks', 2.0, '#ffe2c4', 1.05, bump=.8, sat=.9)
    kit.block(M, 0, -.05, 0, HALF * 2 + .2, .1, FRONT - BACK + .2, kit.photo('wood_planks', 2.0, '#f0cba6', .85, rough=.72, bump=.8, sat=.95), 0, 'floor', 0)
    deep, mid = FRONT - BACK, (FRONT + BACK) / 2
    for s in (-1, 1):
        kit.block(M, s * (HALF + .05), SIDE / 2, mid, .1, SIDE, deep, lining, 0, 'shell', 0)
        kit.block(M, s * (HALF - .015), .07, mid, .03, .14, deep, hall.worn_wood(), .004, 'things', 1)
    long = math.hypot(HALF, RIDGE - SIDE)
    lean = math.atan2(RIDGE - SIDE, HALF)
    # the left slope whole, the right slope in four pieces round the roof light
    left = kit.T(-HALF / 2, (SIDE + RIDGE) / 2, mid, 0, 0, lean)
    right = kit.T(HALF / 2, (SIDE + RIDGE) / 2, mid, 0, 0, -lean)
    kit.block(left, 0, .05, 0, long + .1, .1, deep, lining, 0, 'shell', 0)
    a, b, c, d = LIGHT
    a, b = a - long / 2, b - long / 2
    for x0, x1, z0, z1 in ((-long / 2 - .05, a, BACK, FRONT), (b, long / 2 + .05, BACK, FRONT), (a, b, BACK, c), (a, b, d, FRONT)):
        kit.block(right, (x0 + x1) / 2, .05, (z0 + z1) / 2 - mid, x1 - x0, .1, z1 - z0, lining, 0, 'shell', 0)
    iron = hall.iron()
    for x in (a, b):
        kit.block(right, x, .06, (c + d) / 2 - mid, .06, .2, d - c + .06, iron, .008, 'things', 1)
    for z in (c, (c + d) / 2, d):
        kit.block(right, (a + b) / 2, .06, z - mid, b - a, .2 if z != (c + d) / 2 else .06, .05, iron, .008, 'things', 1)
    kit.block(right, (a + b) / 2, .12, (c + d) / 2 - mid, b - a, .004, d - c, kit.pane('#eef8f5'), 0, 'glass', 0)
    wood = hall.worn_wood()
    for z in (-2.45, -1.55, -.65, .0, 1.95):
        for M_ in (left, right):
            kit.block(M_, 0, -.06, z - mid, long, .13, .09, wood, .01, 'things', 2)
    kit.block(M, 0, RIDGE - .12, mid, .12, .2, deep, wood, .012, 'things', 2)
    # the tie beam, from which the three idea cards will hang
    hall.round_wall(kit.T(0, 0, BACK - .06), HALF, SIDE, RIDGE, WINDOW, lining, 'shell', 'things', 'glass')
    hall.sheet(kit.T(0, 0, FRONT + .06), [(-HALF, 0), (HALF, 0), (HALF, SIDE), (0, RIDGE), (-HALF, SIDE)], .12, lining, 'shell')
    kit.ring(M, WINDOW[0], WINDOW[1], BACK + .02, WINDOW[2] + .075, .045, wood, 'z', 64, 'things')


def rug():
    """A round woven rug in rings of soft colours, with a fringe."""
    M = Matrix.Identity(4)
    tints = ('#a8705f', '#d8c7b2', '#5c837d', '#d8c7b2', '#8a6078', '#4f6070')
    radius = 1.98
    for i, tint in enumerate(tints):
        r = radius - i * .27
        cloth = kit.plain(tint, .96, bump=.9)
        kit.cyl(M, 0, .006 + i * .0022, .05, r, r + .006, .012, cloth, 'y', 96, 'things')
    thread = kit.plain('#efe0cc', .95)
    for i in range(110):
        t = 2 * math.pi * i / 110
        kit.block(M @ kit.T(math.cos(t) * (radius + .035), .006, .05 + math.sin(t) * (radius + .035), -t + .12 * math.sin(i * 2.3)), 0, 0, 0, .085, .006, .012, thread, 0, 'small', 0)


def table():
    """The Sandbox: a low round table of worn planks on a turned post, with a raised rim that turns."""
    M = Matrix.Identity(4)
    wood = hall.worn_wood()
    n = 9
    for i in range(n):
        x0, x1 = -TABLE + 2 * TABLE * i / n + .002, -TABLE + 2 * TABLE * (i + 1) / n - .002
        arc = [(x, -math.sqrt(max(0, TABLE ** 2 - x * x))) for x in [x0 + (x1 - x0) * k / 6 for k in range(7)]]
        outline = arc + [(x, -y) for x, y in arc[::-1]]
        outline = [p for k, p in enumerate(outline) if abs(p[0] - outline[k - 1][0]) + abs(p[1] - outline[k - 1][1]) > 1e-3]
        hall.sheet(kit.T(0, TOP - .03, 0, 0, math.pi / 2), outline, .06, wood, 'things')
    kit.cyl(M, 0, TOP - .1, 0, TABLE - .1, TABLE - .14, .08, kit.plain('#3a4a4c', .5), 'y', 64, 'things')
    hall.turned(M, [(.14, TOP - .12), (.11, .48), (.17, .4), (.17, .34), (.1, .26), (.13, .14), (.2, .1)], wood, 'things', 32)
    for i in range(4):
        F = kit.T(0, 0, 0, math.pi / 4 + i * math.pi / 2)
        kit.block(F, .36, .075, 0, .62, .09, .11, wood, .02, 'things', 3)
        kit.block(F, .64, .03, 0, .14, .06, .14, wood, .02, 'things', 3)
    # the rim stands a little above the table, and has a brass-free iron stud at every thirty degrees, which is where it ticks
    own = [hall.turned(M, [(TABLE - .075, TOP + .004), (TABLE - .07, TOP + .05), (TABLE - .045, TOP + .066), (TABLE + .01, TOP + .066), (TABLE + .035, TOP + .045), (TABLE + .035, TOP - .035), (TABLE + .012, TOP - .05)],
                       kit.photo('wood_table_worn', 1.1, '#ffd0a4', 1.7, bump=.5, sat=.95), 'live', 96)]
    for i in range(12):
        a = math.pi * i / 6
        own.append(kit.cyl(M, math.sin(a) * (TABLE - .018), TOP + .068, math.cos(a) * (TABLE - .018), .014, .017, .008, kit.plain('#5f7f7c', .35, metal=.8), 'y', 16, 'live'))
    own = [kit.joined(own, 'rim')]
    own[0]['pivot'] = (0, TOP, 0)
    kit.live(own, 'rim')


def shelf():
    """The wooden shelf at the right, turned towards the child. The game stands the yellow plates with the pieces on its boards."""
    S = kit.T(1.93, 0, -.42, math.radians(-33))
    wood = hall.worn_wood()
    for s in (-1, 1):
        kit.block(S, s * .62, .72, 0, .045, 1.44, .34, wood, .008, 'things', 2)
    for y in (.16, .5, .84, 1.18):
        kit.block(S, 0, y, 0, 1.2, .035, .34, wood, .006, 'things', 2)
    kit.block(S, 0, 1.455, 0, 1.34, .04, .38, wood, .01, 'things', 2)
    for i in range(5):
        kit.block(S, -.49 + .245 * i, .72, -.165, .24, 1.4, .016, hall.boards(), .002, 'things', 1)


def furnish():
    M = Matrix.Identity(4)
    g = 'things'
    # the stool on which Noemi sits
    hall.stood('wooden_stool_01', M, -1.82, 0, .1, .5, 1.05, g)
    # cushions on the floor, a basket of rolled plans, a crate of cable, a plant, and a low board of books without titles
    for x, y, z, ry, rx, tint in ((-1.5, .1, -2.05, .2, 0, '#c9604f'), (-1.42, .27, -2.08, -.15, .05, '#2f8a86'), (-.98, .24, -2.34, .1, 1.25, '#a85a86')):
        kit.block(M @ kit.T(x, y, z, ry, rx), 0, 0, 0, .56, .17, .56, kit.plain(tint, .95, bump=.8), .08, g, 5)
    straw = kit.plain('#b98d5e', .85, bump=.6)
    hall.turned(M @ kit.T(1.35, 0, -2.1), [(.001, .01), (.17, .01), (.2, .2), (.215, .36), (.225, .37), (.215, .38), (.2, .37), (.185, .2), (.001, .04)], straw, g, 36)
    for y in (.06, .12, .18, .24, .3):
        kit.ring(M, 1.35, y, -2.1, .172 + .1 * y + .006, .012, straw, 'y', 36, g)
    paper, band = kit.plain('#f1e7d6', .85), kit.plain('#2f8a86', .7)
    for i in range(6):
        a = i * 1.05
        P = kit.T(1.35 + .07 * math.cos(a), .3, -2.1 + .07 * math.sin(a), a, .16)
        kit.cyl(P, 0, .1, 0, .028, .028, .5, paper, 'y', 18, g)
        kit.cyl(P, 0, .16, 0, .0295, .0295, .03, band, 'y', 18, g)
    hall.stood('wooden_crate_01', M, -2.55, 0, -.95, 1.4, .95, g)
    pot = kit.plain('#1f6f78', .28, coat=.7)
    hall.turned(M @ kit.T(-2.5, 0, -2.0), [(.001, 0), (.15, 0), (.2, .27), (.215, .28), (.215, .32), (.19, .32), (.18, .27), (.001, .27)], pot, g)
    hall.stood('pachira_aquatica_01', M, -2.5, .27, -2.0, .4, .78, g, None, lambda n: 'bark_d' in n or 'leaves_d' in n)
    S = M @ kit.T(-2.86, 0, 1.0, math.pi / 2)
    for y in (.3, .68):
        kit.block(S, 0, y, .0, 1.6, .03, .24, hall.worn_wood(), .006, g, 2)
    for x in (-.78, .78):
        kit.block(S, x, .42, 0, .03, .84, .24, hall.worn_wood(), .006, g, 2)
    colours = ('#b8543f', '#2f6f78', '#e9dcc8', '#4f7a5a', '#8b5a86', '#35506f', '#d99a84')
    x = -.7
    for i in range(20):
        w, h = .035 + .013 * (i * 7 % 4), .22 + .02 * (i * 5 % 5)
        kit.block(S, x + w / 2, .315 + h / 2, .0, w, h, .17, kit.plain(colours[i % 7], .7), .004, g, 1)
        x += w + .004


def whale():
    """The whale of light, as the owner saw it. Only its shape comes from here: the game gives it its light and lets it swim."""
    before = set(bpy.data.objects)
    file = os.path.join(STUDY, 'sketchfab', 'whale', 'scene.gltf')
    things = kit.model('whale', Matrix.Identity(4), 'live', None, file)
    bpy.context.view_layer.update()
    body = max(things, key=lambda o: len(o.data.polygons))
    for thing in things:
        if thing is not body:
            bpy.data.objects.remove(thing)
    for other in set(bpy.data.objects) - before - {body}:
        bpy.data.objects.remove(other)
    body.data.transform(body.matrix_world)
    body.matrix_world = Matrix.Identity(4)
    points = [v.co for v in body.data.vertices]
    lo = [min(p[i] for p in points) for i in range(3)]
    hi = [max(p[i] for p in points) for i in range(3)]
    size = max(hi[i] - lo[i] for i in range(3))
    change = Matrix.Diagonal((1 / size,) * 3 + (1,)) @ Matrix.Translation([-(lo[i] + hi[i]) / 2 for i in range(3)])
    body.data.transform(change)
    fewer = body.modifiers.new('fewer', 'DECIMATE')
    fewer.ratio = min(1, 16000 / max(1, len(body.data.polygons)))
    mesh = bpy.data.meshes.new_from_object(body.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    body.modifiers.clear()
    mesh.materials.clear()
    mesh.materials.append(kit.plain('#5fb6ff', .6))
    mesh.shade_smooth()
    body.data = mesh
    # it waits under the ridge, one metre long, where nothing sees it until the game calls it
    body.matrix_world = kit.C @ kit.T(0, 2.2, 1.4) @ kit.C.inverted()
    body['pivot'] = (0, 2.2, 1.4)
    kit.live(body, 'whale')


def below(row):
    """The hall below, in its own light, as the picture behind the round window."""
    L = hall.layout(dict(LAYOUT))
    M = kit.T(0, -L['LOFT_AT'][2], -(-L['LOFT_AT'][1]) + BACK, math.pi / 2)
    name = lambda part: 'out'  # noqa: E731
    hall.floor(M, L, name)
    hall.walls(M, L, name, west=False)
    hall.roof(M, L, name, L['HALL']['z0'] - .1, L['HALL']['z1'] + .1, first=1)
    hall.girders(M, L, name)
    hall.bay_room(M, L, name)
    hall.gallery(M, L, name)
    hall.lab(M, L, name)
    hall.feedback_wall(M, L, name)
    hall.gate(M, L['GATE'], name)
    hall.gate(M, L['WAYOUT'], name)
    hall.lamps(M, name, row['hall'])
    hall.outside(M, L, name, trees=False)
    hall.world_of_light(M, L, name)
    hall.washes(M, L, name, *row['wash'])
    hall.bay_wash(M, row['wash'][0], row['wash'][1] * 2)
    return M


def cameras():
    """The seated child at the table, and the whole room as the child comes up into it."""
    kit.camera('table', (.24, 1.8, 2.05), (.22, .53, -.1), 50)
    kit.camera('room', (1.75, 1.5, 2.35), (-.25, .78, -.9), 62)
    kit.camera('window', (.1, 1.5, .9), (0, 1.0, -2.6), 40)
    kit.camera('left', (1.0, 1.75, 1.9), (-.5, .7, -.3), 54)


def build(state):
    row = STATES[state]
    scene = kit.fresh_scene()
    kit.use_assets(SHED)
    room()
    rug()
    table()
    shelf()
    furnish()
    whale()
    M = below(row)
    hall.sky(*row['sky'])
    if row['sun']:
        way = Vector((-.34, -.78, -.42)).normalized()
        kit.light('SUN', 'sun', -way * 60, (0, 0, 0), row['sun'], 16, key=True, angle=.012)
    colour, power = row['skylight']
    lamp = kit.light('AREA', 'skylight', (1.35, 2.35, .95), (.3, .2, .5), colour, power, shape='RECTANGLE', size=1.5, size_y=1.2)
    lamp.visible_camera = lamp.visible_glossy = False
    # the string of lamps: one small lamp for each bulb where the bulb hangs at rest, and three that also shine on live things
    for i, at in enumerate(bulbs()):
        lamp = kit.light('POINT', f'bulb {i}', at, (at[0], 0, at[2]), '#ffc48c', 9.5 * row['string'], live_lamp=i in (4, 10, 15), shadow_soft_size=.03)
        lamp.visible_camera = lamp.visible_glossy = False
    cameras()
    scene.view_settings.exposure = row['expose']
    return scene
