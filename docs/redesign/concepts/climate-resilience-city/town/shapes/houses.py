# houses.py: the houses of Willow Quay, for every place that looks at the town.
#
# All houses of one group are one mesh. Each face has its photograph laid in metres and one material. A colour painted on single faces does not
# reach the browser, so each tint is a material of its own.
#
#   row = Houses('far', eye=(0, 30, 0))          eye: walls that turn away from it are not made, because nobody can see them
#   row.house(x, y, z, 9, 7, 6, turn=.1, wall='cream', roof='slate')
#   row.stand(M)                                 puts the finished mesh in the scene
import math

import bpy
import numpy as np
from mathutils import Matrix

import kit

OVER = Matrix.Diagonal((-1, 1, 1, 1))

WALLS = {
    'brick': lambda: kit.photo('brick_wall_006', 2.6, tint='#e6c3b2', k=1.15, bump=.8),
    'rose': lambda: kit.photo('brick_wall_006', 2.6, tint='#c99f90', k=1.1, bump=.8),
    'cream': lambda: kit.photo('white_plaster_02', 3, tint='#efe2cc', k=1.9, sat=.5, bump=.6),
    'white': lambda: kit.photo('white_plaster_02', 3, tint='#f0eeea', k=1.9, sat=.4, bump=.6),
    'blue': lambda: kit.photo('white_plaster_02', 3, tint='#bcd0d6', k=1.9, sat=.4, bump=.6),
    'blush': lambda: kit.photo('white_plaster_02', 3, tint='#e8c2b0', k=1.9, sat=.5, bump=.6),
    'stone': lambda: kit.photo('white_plaster_02', 3, tint='#b9b2a4', k=1.7, sat=.5, bump=.8),
}
PLASTER = {'cream': '#e6d8c0', 'white': '#e9e6df', 'blue': '#bccdd2', 'blush': '#e0bfae', 'stone': '#aaa396'}
ROOFS = {
    'slate': lambda: kit.photo('grey_roof_tiles', 3.2, tint='#a9b2c2', k=1.5, sat=.5, bump=1),
    'clay': lambda: kit.photo('clay_roof_tiles_02', 3.2, tint='#f0c4b2', k=1.1, bump=1),
}
DOORS = ['#2f5d50', '#8a2f2f', '#2d4a72', '#5a3a6a']


def accent(colour):
    """The painted roof of one of the five key buildings."""
    return kit.photo('grey_roof_tiles', 3.2, tint=colour, k=2.6, sat=0, bump=1)


class Houses:
    """Collects the faces of many houses and makes one mesh of them."""

    def __init__(self, g='far', eye=None, seed=41, lit=0.0, fine=True):
        self.g, self.eye, self.fine = g, np.array(eye, float) if eye is not None else None, fine
        self.random = np.random.default_rng(seed)
        self.points, self.faces, self.which, self.places = [], [], [], []
        self.mats, self.number = [], {}
        self.lit = lit

    def material(self, name):
        """The number of a material in this mesh. It is made when it is first used."""
        if name not in self.number:
            if name in PLASTER and not self.fine:
                # a far wall of plaster is one colour: its photograph could not be seen and would cost a third of a megabyte
                made = kit.plain(PLASTER[name], .85)
            elif name in WALLS:
                made = WALLS[name]()
            elif name in ROOFS:
                made = ROOFS[name]()
            elif name == 'frame':
                made = kit.plain('#f4f2ec', .5)
            elif name == 'pane':
                made = kit.plain('#26333b', .08)
            elif name == 'lit':
                # the same material in every light state, because the kit looks for it by its name. By day it gives no light
                made = kit.new('lit window', '#33383b', .1, em='#ffb27a' if self.lit else None, emk=self.lit)
            elif name.startswith('roof #'):
                made = accent(name[5:])
            else:
                made = kit.plain(name, .5)
            self.number[name] = len(self.mats)
            self.mats.append(made)
        return self.number[name]

    def quad(self, points, material, places):
        """One face, left out when it turns away from the eye."""
        p = np.array(points, float)
        if self.eye is not None:
            across = np.cross(p[1] - p[0], p[2] - p[0])
            if np.dot(self.eye - p.mean(0), across) <= 0:
                return
        start = len(self.points)
        self.points.extend(map(tuple, p.tolist()))
        self.faces.append(tuple(range(start, start + len(p))))
        self.which.append(self.material(material))
        self.places.extend(places)

    def box(self, x, y, z, w, h, d, turn, material, top=True):
        """A box whose foot is at x, y, z. Nothing is made underneath it."""
        ct, st = math.cos(turn), math.sin(turn)

        def at(a, b, c):
            return (x + a * ct + c * st, y + b, z - a * st + c * ct)

        a, e = w / 2, d / 2
        corner = [(-a, e), (a, e), (a, -e), (-a, -e)]
        for i in range(4):
            (p, q), (r, s) = corner[i], corner[(i + 1) % 4]
            long = math.hypot(r - p, s - q)
            self.quad([at(p, 0, q), at(r, 0, s), at(r, h, s), at(p, h, q)], material, [(0, 0), (long, 0), (long, h), (0, h)])
        if top:
            self.quad([at(-a, h, e), at(a, h, e), at(a, h, -e), at(-a, h, -e)], material, [(0, 0), (w, 0), (w, d), (0, d)])

    def roof(self, x, y, z, w, rise, d, turn, material, wall):
        """Two slopes with an edge that hangs over, and the two pointed ends of the wall."""
        ct, st = math.cos(turn), math.sin(turn)

        def at(a, b, c):
            return (x + a * ct + c * st, y + b, z - a * st + c * ct)

        a, e = w / 2 + .35, d / 2 + .45
        low = -rise * .45 / (d / 2)
        long = math.hypot(e, rise - low)
        for s in (1, -1):
            slope = [at(-a * s, low, e * s), at(a * s, low, e * s), at(a * s, rise, 0), at(-a * s, rise, 0)]
            self.quad(slope, material, [(0, 0), (2 * a, 0), (2 * a, long), (0, long)])
            edge = [(px, py - .22, pz) for px, py, pz in slope[:2]]
            self.quad(edge + [slope[1], slope[0]], 'frame', [(0, 0)] * 4)
            # the end of the slope, seen from the side
            self.quad([at(a * s, low, e * s), at(a * s, low - .22, e * s), at(a * s, rise - .22, 0), at(a * s, rise, 0)][::-1], 'frame', [(0, 0)] * 4)
            self.quad([at(-a * s, low, e * s), at(-a * s, low - .22, e * s), at(-a * s, rise - .22, 0), at(-a * s, rise, 0)], 'frame', [(0, 0)] * 4)
            self.quad([at(s * w / 2, 0, s * d / 2), at(s * w / 2, 0, -s * d / 2), at(s * w / 2, rise * .97, 0)], wall, [(0, 0), (d, 0), (d / 2, rise)])

    def house(self, x, y, z, w, d, h, turn=0, wall='cream', roof='slate', rise=3.2, storeys=None, chimney=True, windows=True, door=True):
        """A whole house. Its foot goes .6 m into the land, so that it never stands in the air on a slope."""
        r = self.random
        y -= .6
        h += .6
        storeys = storeys or max(1, round(h / 3.4))
        self.box(x, y, z, w, h, d, turn, wall, False)
        self.roof(x, y + h, z, w, rise, d, turn, roof, wall)
        if chimney:
            self.box(x + math.cos(turn) * w * .3, y + h + rise * .3, z - math.sin(turn) * w * .3, 1, rise * 1.05, 1, turn, 'rose')
        if not windows:
            return
        for side, long, off in ((0, w, d / 2), (math.pi / 2, d, w / 2), (math.pi, w, d / 2), (-math.pi / 2, d, w / 2)):
            count = max(1, round(long / 3.3))
            ct, st = math.cos(turn + side), math.sin(turn + side)
            for s in range(storeys):
                for i in range(count):
                    a = (i - (count - 1) / 2) * long / count
                    is_door = door and s == 0 and i == count // 2 and side == 0
                    is_lit = r.random() < .5
                    wide, high, foot = (1.4, 2.7, y + .6) if is_door else (1.25, 1.65, y + 1.5 + s * (h - 1.4) / storeys)

                    def at(px, py, pz):
                        return (x + ct * (a + px) + st * (off + pz), py, z - st * (a + px) + ct * (off + pz))

                    self._window(at, wide, high, foot, is_door, DOORS[int(r.random() * 4)] if is_door else 'lit' if is_lit else 'pane')

    def _window(self, at, wide, high, foot, is_door, material):
        half = wide / 2
        out = .14
        none = [(0, 0)] * 4
        bars = [(-half - .16, half + .16, foot + high, foot + high + .16), (-half - .22, half + .22, foot - .16, foot),
                (-half - .16, -half, foot, foot + high), (half, half + .16, foot, foot + high)]
        if not is_door:
            bars.append((-.05, .05, foot, foot + high))
        for xa, xb, ya, yb in bars:
            self.quad([at(xa, ya, out), at(xb, ya, out), at(xb, yb, out), at(xa, yb, out)], 'frame', none)
            if self.fine:
                self.quad([at(xa, yb, out), at(xb, yb, out), at(xb, yb, 0), at(xa, yb, 0)], 'frame', none)
                self.quad([at(xb, ya, out), at(xb, ya, 0), at(xb, yb, 0), at(xb, yb, out)], 'frame', none)
                self.quad([at(xa, ya, 0), at(xa, ya, out), at(xa, yb, out), at(xa, yb, 0)], 'frame', none)
        self.quad([at(-half, foot, .03), at(half, foot, .03), at(half, foot + high, .03), at(-half, foot + high, .03)], material,
                  [(0, 0), (1, 0), (1, 1), (0, 1)])

    def stand(self, M, name='houses', far=True, small=None):
        """Puts the houses in the scene. far keeps their light at their corners without the faces being cut up (see trees.OVER).

        small is the group of the windows and doors, if they do not go with the walls: near houses have a picture of light for their
        walls and roofs, and a thousand small window bars would fill that picture.
        """
        tiny = {i for n, i in self.number.items() if n in ('frame', 'pane', 'lit') or n in DOORS}
        made = []
        for group, turned, keep in ([(self.g, far, None)] if small is None else [(self.g, far, False), (small, True, True)]):
            points, faces, which, places = [], [], [], []
            for face, material in zip(self.faces, self.which):
                if keep is not None and (material in tiny) != keep:
                    continue
                faces.append(tuple(range(len(points), len(points) + len(face))))
                points += [self.points[i] for i in face]
                places += [self.places[i] for i in face]
                which.append(material)
            if not faces:
                continue
            mesh = bpy.data.meshes.new(name)
            mesh.from_pydata(points, [], faces)
            for material in self.mats:
                mesh.materials.append(material)
            mesh.polygons.foreach_set('material_index', np.array(which, np.int32))
            layer = mesh.uv_layers.new(name='UVMap')
            layer.data.foreach_set('uv', np.array(places, np.float32).ravel())
            if turned:
                mesh.transform(OVER)
                mesh.flip_normals()
            made.append(kit.put(name, mesh, M @ OVER if turned else M, None, group))
        return made
