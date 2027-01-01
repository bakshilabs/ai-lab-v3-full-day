# town_far.py: Willow Quay as it is seen through the glass of the Lantern Room: land, river, houses, bridge, boats, trees and hills.
#
# Everything here is a real shape except the far hills and the open sea beyond them, which are in the group 'out' and become the picture behind.
#
# THE SIZE. The cameras reach 300 metres, and the real town is up to 900 metres away. The whole town is therefore made smaller about the eye of the
# main camera, to three tenths. From that eye the picture is exactly the same. A step to one side moves the town as a step of three times the
# length would, which nobody can see at this distance.
import math

import bpy
import numpy as np
from mathutils import Matrix, Vector

import kit
import trees
from houses import Houses

CELL, UP = 15, 5                 # a square of the town in metres, and a metre of the plan's height in metres of the view
GX, GZ, FAR = 19, 9, 218
HEAD = math.radians(-65)
PIVOT, OUT, LOW = (20.5, 9), 250, 34
EYE = (0, 2.3, 4.35)
SMALLER = .3
W, H = 24, 16

KEY = {
    'bakery': dict(w=11, d=9, h=7.4, wall='cream', roof='roof #d8643c'),
    'health': dict(w=13, d=10, h=7, wall='white', roof='roof #3f7fc2'),
    'school': dict(w=13.4, d=9, h=7.4, wall='brick', roof='roof #8361b0'),
    'heron': dict(w=12, d=9, h=14, wall='stone', roof='roof #c4455a', storeys=4, rise=3),
    'pump': dict(w=9, d=8, h=6, wall='rose', roof='roof #4f8a4b'),
}


def chance(a, b=0):
    """The same number between 0 and 1 for the same square each time."""
    v = np.sin(np.asarray(a) * 127.1 + np.asarray(b) * 311.7) * 43758.5453
    return v - np.floor(v)


class Town:
    def __init__(self, layout, night):
        self.D = layout
        self.night = night
        self.R = np.random.default_rng(41)
        self.cover = np.array(layout['cover']).reshape(H, W)
        water = self.cover == 'w'
        self.cell = np.where(water, -1.1, np.array(layout['ground']).reshape(H, W))
        q = Matrix.Rotation(HEAD, 4, 'Y') @ Vector((self.x(PIVOT[0]), 0, self.z(PIVOT[1])))
        far = kit.T(0, EYE[1] - LOW, EYE[2]) @ kit.T(-q.x, 0, -OUT - q.z) @ Matrix.Rotation(HEAD, 4, 'Y')
        self.small = Matrix.Translation(EYE) @ Matrix.Diagonal((SMALLER,) * 3 + (1,)) @ Matrix.Translation([-v for v in EYE])
        self.M = self.small @ far
        # where the eye of the room stands, in the town's own metres
        self.eye = self.M.inverted() @ Vector(EYE)

    @staticmethod
    def x(gx):
        return (gx - GX) * CELL

    @staticmethod
    def z(gy):
        return (gy - GZ) * CELL - FAR

    def height(self, gx, gy):
        """The height of the land in metres at a point of the grid. North and west of the town it climbs into hills; in the east it goes under the sea."""
        gx, gy = np.asarray(gx, float), np.asarray(gy, float)
        x0, y0 = np.floor(gx).astype(int), np.floor(gy).astype(int)
        fx, fy = (k * k * (3 - 2 * k) for k in (gx - x0, gy - y0))

        def c(x, y):
            return self.cell[np.clip(y, 0, H - 1), np.clip(x, 0, W - 1)]

        h = (c(x0, y0) * (1 - fx) + c(x0 + 1, y0) * fx) * (1 - fy) + (c(x0, y0 + 1) * (1 - fx) + c(x0 + 1, y0 + 1) * fx) * fy
        wave = np.sin(gx * .55 + gy * .3) * .5 + np.sin(gx * .23 - gy * .41 + 1) * .8
        h = h + np.where(gy < 0, np.minimum(9, -gy * .62) * (.75 + .25 * wave) * np.clip((26 - gx) / 5, 0, 1), 0)
        h = h + np.where((gx < 0) & ((gy < 7.4) | (gy > 9.6)), np.minimum(5, -gx * .35) * (.8 + .2 * wave), 0)
        sea = np.clip((gx - 23.2) / 2, 0, 1)
        return (h * (1 - sea) - 1.6 * sea) * UP

    # ---- the land ------------------------------------------------------------------------------------------------------------

    def painted(self, x0, x1, y0, y1, size=1024):
        """The colours of the land seen from above, as one picture: fields, woods, gardens, streets and squares."""
        gx, gy = np.meshgrid(np.linspace(x0, x1, size), np.linspace(y0, y1, size))
        R = np.random.default_rng(7)
        colour = np.zeros((size, size, 3))
        colour[:] = kit.lin('#7f9a58')
        greens = [kit.lin(c) for c in ('#8dab5d', '#a3b56c', '#6f8f4e', '#b3b377', '#7fa05a', '#94a862')]
        for _ in range(320):
            # fields, each a leaning patch of one green with a dark hedge round it
            a, b = -34 + R.random() * 74, 10 + R.random() * 14 if R.random() < .6 else -30 + R.random() * 28
            turn, wide, deep, tone = R.random() * .3 - .15, .9 + R.random() * 1.9, .7 + R.random() * 1.2, greens[int(R.random() * 6)]
            p = (gx - a) * math.cos(turn) + (gy - b) * math.sin(turn)
            r = -(gx - a) * math.sin(turn) + (gy - b) * math.cos(turn)
            inside = (abs(p) < wide) & (abs(r) < deep)
            colour[inside] = tone
            colour[inside & ((abs(p) > wide - .12) | (abs(r) > deep - .12))] = kit.lin('#40592f')
        tones = {'R': '#8d9a68', 'p': '#b3aa9d', 'r': '#8a9a5e', 'g': '#87a35a', 't': '#55713f', 'm': '#8f9150', 'b': '#7f9a55', 'w': '#6c6a5a'}
        ix, iy = np.rint(gx).astype(int), np.rint(gy).astype(int)
        inside = (ix >= 0) & (iy >= 0) & (ix < W) & (iy < H)
        kind = self.cover[np.clip(iy, 0, H - 1), np.clip(ix, 0, W - 1)]
        for name, tone in tones.items():
            colour[inside & (kind == name)] = kit.lin(tone)
        near = np.full(gx.shape, 9.0)
        for (a, b), (c, d) in self.streets():
            t = np.clip((gx - a) * (c - a) + (gy - b) * (d - b), 0, 1)
            near = np.minimum(near, np.hypot(gx - a - t * (c - a), gy - b - t * (d - b)))
        colour[near < .24] = kit.lin('#6f665e')
        colour[near < .17] = kit.lin('#a39a90')
        # patches of light and dark grass of several sizes, so that the land is not one flat colour
        for step, strength in ((4, .07), (17, .08), (61, .06)):
            rough = R.random((size // step + 3, size // step + 3))
            at = np.arange(size) / step
            i, f = at.astype(int), at % 1
            f = f * f * (3 - 2 * f)
            row = rough[i] * (1 - f)[:, None] + rough[i + 1] * f[:, None]
            soft = row[:, i] * (1 - f) + row[:, i + 1] * f
            colour *= (1 + (soft - .5) * 2 * strength)[..., None]
        grey = colour.mean(-1, keepdims=True)
        return np.clip((grey + (colour - grey) * 1.2) * 1.02, 0, 1)

    def streets(self):
        def road(a, b):
            return 0 <= a < W and 0 <= b < H and self.cover[b, a] in 'rp'
        return [((a, b), (a + dx, b + dy)) for b in range(H) for a in range(W) for dx, dy in ((1, 0), (0, 1)) if road(a, b) and road(a + dx, b + dy)]

    def sheet(self, name, xs, ys, hole=None):
        """A piece of land with its own painted picture."""
        x0, x1, y0, y1 = xs[0], xs[-1], ys[0], ys[-1]
        side = max((x1 - x0), (y1 - y0)) * CELL
        a = self.painted(x0, x0 + side / CELL, y0, y0 + side / CELL)
        size = a.shape[0]
        a = np.where(a <= .0031308, a * 12.92, 1.055 * np.maximum(a, 1e-9) ** (1 / 2.4) - .055)
        picture = bpy.data.images.new(name, size, size)
        picture.pixels.foreach_set(np.concatenate([a, np.ones((size, size, 1))], 2).astype(np.float32).ravel())
        picture.pack()
        material = kit.new(name, '#ffffff', .95)
        N = kit.Nodes(material)
        N.p.inputs['Specular IOR Level'].default_value = 0
        where = N.add('ShaderNodeTexCoord').outputs['UV']
        scale = N.add('ShaderNodeMapping')
        scale.inputs['Scale'].default_value = (1 / side,) * 3
        N.link(where, scale.inputs['Vector'])
        node = N.add('ShaderNodeTexImage', image=picture)
        N.link(scale.outputs[0], node.inputs[0])
        N.link(node.outputs[0], N.p.inputs['Base Color'])
        gx, gy = np.meshgrid(xs, ys)
        high = self.height(gx, gy)
        points = np.stack([self.x(gx), high, self.z(gy)], -1).reshape(-1, 3)
        nx = len(xs)
        faces = []
        for j in range(len(ys) - 1):
            for i in range(nx - 1):
                mx, my = (xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2
                if hole and hole[0] < mx < hole[1] and hole[2] < my < hole[3]:
                    continue
                four = [high[j, i], high[j, i + 1], high[j + 1, i], high[j + 1, i + 1]]
                if max(four) < -2.5:
                    continue        # it lies under the river or the sea
                k = j * nx + i
                faces.append((k, k + nx, k + nx + 1, k + 1))
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata(points.tolist(), [], faces)
        mesh.shade_smooth()
        layer = mesh.uv_layers.new(name='UVMap')
        corner = np.empty(len(mesh.loops), np.int32)
        mesh.loops.foreach_get('vertex_index', corner)
        uv = np.stack([(gx - x0) * CELL, (gy - y0) * CELL], -1).reshape(-1, 2)
        layer.data.foreach_set('uv', uv[corner].astype(np.float32).ravel())
        mesh.materials.append(material)
        kit.put(name, mesh, self.M, None, 'land')

    def land(self):
        self.sheet('land near', np.arange(-2, 24.51, .5), np.arange(-4, 16.01, .5))
        self.sheet('land wide', np.r_[np.arange(-34, -2, 2), np.arange(-2, 24.51, .5 * 53 / 10), 28, 34, 40],
                   np.r_[np.arange(-30, -4, 2), np.arange(-4, 16.01, 2), 18, 20, 22, 24], hole=(-2, 24.5, -4, 16))

    def water(self):
        """The river and the sea: one dark and shiny sheet, in strips that are small near the town. Beyond it, the same sea is in the picture behind."""
        tone = '#101a2c' if self.night else '#0f303b'
        material = kit.new('river', tone, .07)
        y = EYE[1] - LOW * SMALLER + .15 * SMALLER
        points, faces, n = [], [], 48
        radii = [4, 30, 55, 80, 110, 150, 200, 286]
        for r in radii:
            points += [(math.cos(i / n * 2 * math.pi) * r, 0, EYE[2] + math.sin(i / n * 2 * math.pi) * r) for i in range(n)]
        for k in range(len(radii) - 1):
            faces += [(k * n + i, (k + 1) * n + i, (k + 1) * n + (i + 1) % n, k * n + (i + 1) % n) for i in range(n)]
        mesh = bpy.data.meshes.new('river')
        mesh.from_pydata(points, [], [f[::-1] for f in faces])
        if mesh.polygons[0].normal.y < 0:
            mesh.flip_normals()
        mesh.transform(trees.OVER)
        mesh.flip_normals()
        kit.put('river', mesh, kit.T(0, y, 0) @ trees.OVER, material, 'far')
        kit.plane(kit.T(0, y - .03, 0, rx=-math.pi / 2), 60000, 60000, material, 'out')

    # ---- the houses -------------------------------------------------------------------------------------------------------------

    def ground_at(self, gx, gy):
        return min(float(self.height(gx + a, gy + c)) for a, c in ((-.3, 0), (.3, 0), (0, -.3), (0, .3)))

    def houses(self):
        R = self.R
        row = Houses('far', eye=self.eye, lit=5 if self.night else 0, fine=False)
        walls, roofs = ['brick', 'rose', 'cream', 'white', 'blush', 'blue', 'stone'], ['slate', 'slate', 'slate', 'clay', 'clay']

        def stand(gx, gy, w, d, h, turn=0, wall=None, roof=None, **more):
            wall = wall or walls[int(R.random() * len(walls))]
            roof = roof or roofs[int(R.random() * len(roofs))]
            row.house(self.x(gx), self.ground_at(gx, gy), self.z(gy), w, d, h, turn, wall, roof, **more)

        key = {tuple(v): k for k, v in self.D['HOUSE'].items()}
        for b in range(H):
            for a in range(W):
                if self.cover[b, a] != 'R' or [a, b] == self.D['OFFICE']:
                    continue
                name = key.get((a, b))
                turn = (float(chance(a, b)) - .5) * .16
                if name:
                    stand(a, b, turn=0, **KEY[name])
                elif chance(a * 3, b) < .55:
                    stand(a, b, 12.6, 8, 6.6 + R.random() * 3.4, turn)
                else:
                    stand(a - .24, b, 6, 8.4, 6 + R.random() * 4, turn)
                    stand(a + .24, b + .05, 5.8, 8, 6.4 + R.random() * 3, turn)
        for _ in range(74):
            a, b = -22 + R.random() * 44, -1.5 - R.random() * 9
            if abs(a - 5) >= 1.4 and a <= 21:
                stand(a, b, 9 + R.random() * 4, 7.5, 6 + R.random() * 2.6, (R.random() - .5) * .9)
        for _ in range(13):
            stand(-20 + R.random() * 17, 10.8 + R.random() * 6, 10, 7, 6, R.random() * 2, 'white')
        # the church on the hill, with its tower
        stand(9.5, -2.4, 10, 18, 11, .2, 'stone', 'slate', chimney=False, storeys=1)
        x, z, y = self.x(9.1), self.z(-1.7), float(self.height(9, -2))
        row.box(x, y, z, 6, 24, 6, .2, 'stone')
        row.roof(x, y + 24, z, 6, 7, 6, .2, 'slate', 'stone')
        self.stonework(row)
        row.stand(self.M, 'town')

    def stonework(self, row):
        """The walls of the quay and of the south bank, Town Bridge and five boats."""
        for a in range(8, 21):
            row.box(self.x(a), -4, self.z(8.5) + .4, CELL, 4 + 1.2 + (.4 if a > 17 else 1.6), 1.5, 0, 'stone')
        for i in range(26):
            row.box(self.x(-.4 + i * .5), -3, self.z(9.55), 7.4, 4.2, 1.1, 0, 'stone')
        x = self.x(self.D['BRIDGE'])
        for s in (-1, 1):
            row.box(x + s * 3.4, 4.6, self.z(9), .8, 2.2, 24, 0, 'stone')
        row.box(x, 3.6, self.z(9), 7, 1.3, 25, 0, 'stone')
        for b in (8.55, 9, 9.45):
            row.box(x, -5, self.z(b), 6.6, 8.8, 1.8, 0, 'stone')
        for a, b, colour in ((22.2, 8.3, '#a83e3e'), (21.3, 8.78, '#2f5d8a'), (23, 8.5, '#e6e0d4'), (23.2, 10.7, '#c8683c'), (20.5, 10.6, '#3c6f62')):
            turn = self.R.random() * 3
            row.box(self.x(a), -.4, self.z(b), 7, 1.7, 2.4, turn, colour)
            row.box(self.x(a), 1.3, self.z(b), 2.4, 1.6, 1.7, turn, '#f0ece0')

    # ---- trees, reeds, lamps --------------------------------------------------------------------------------------------------------

    def woods(self):
        R = self.R
        spots = []
        for b in range(H):
            for a in range(W):
                kind = self.cover[b, a]
                many = 6 if kind == 't' else 1 if kind == 'g' and chance(a, b + 40) < .4 else 0
                spots += [(a + R.random() - .5, b + R.random() - .5, 2.6 + R.random() * 2) for _ in range(many)]
        for _ in range(900):
            a, b = -32 + R.random() * 52, -26 + R.random() * 25
            if a < 21 and b < -4 + math.sin(a * .7) * 3:
                spots.append((a, b, 3.4 + R.random() * 2.8))
        spots += [(-24 + R.random() * 40, 11 + R.random() * 11, 2.6 + R.random() * 2.4) for _ in range(130)]
        kinds = [trees.light_tree(name, cards, 0, 1, seed=s, fill=1.25) for s in (1, 2) for name, cards in
                 (('island_tree_02', 20), ('island_tree_01', 20), ('searsia_lucida', 14))]
        made = 0
        for a, b, r in spots:
            if b > 9.4 and a > 4.6 and not (b > 11.5 and a < 14):
                continue        # it would stand between the eye and the town
            x, y, z = self.x(a), float(self.height(a, b)), self.z(b)
            if (self.M @ Vector((x, y, z)) - Vector(EYE)).length > 285:
                continue
            tall = r * 2.3 * (.9 + R.random() * .5)
            M = self.M @ kit.T(x, y - .2, z, ry=R.random() * 6.28) @ Matrix.Diagonal((tall, tall * (.95 + R.random() * .3), tall, 1))
            trees.stand(kinds[made % len(kinds)], M, 'far')
            made += 1
        print('KIT the town has', made, 'trees')

    def reeds(self):
        """The reeds of the marsh: thin blades in two tones, seen from far away."""
        R = self.R
        for tone in ('#a3a052', '#7f8f48'):
            points = []
            while len(points) < 3 * 1500:
                a, b = 17.6 + R.random() * 5.6, 10.4 + R.random() * 3.4
                if self.cover[int(round(b)), int(round(a))] != 'm':
                    continue
                x, y, z, t, half = self.x(a), float(self.height(a, b)), self.z(b), R.random() * 6.3, .3
                lean = R.normal(size=2) * .5
                points += [(x - math.cos(t) * half, y, z - math.sin(t) * half), (x + math.cos(t) * half, y, z + math.sin(t) * half),
                           (x + lean[0], y + 2 + R.random() * 1.6, z + lean[1])]
            mesh = bpy.data.meshes.new('reeds')
            mesh.from_pydata(points, [], np.arange(len(points)).reshape(-1, 3).tolist())
            mesh.transform(trees.OVER)
            kit.put('reeds', mesh, self.M @ trees.OVER, kit.plain(tone, .8), 'far')

    def street_lamps(self):
        """The lamps of the streets. They are there by day as well, unlit, because every light state has the same shapes."""
        material = kit.new('bulb', '#f2e6d4', .4, em='#ffc08a', emk=40) if self.night else kit.new('bulb', '#f2e6d4', .4)
        points = [(a + .3, b + .32) for b in range(H) for a in range(W)
                  if (self.cover[b, a] == 'r' and (a + b) % 2 == 0) or (self.cover[b, a] == 'p' and a % 2 == 0)]
        points += [(8.4 + i, 8.42) for i in range(13)] + [(.2 + i, 7.45) for i in range(8)] + [(.6 + i * 1.2, 9.72) for i in range(15)]
        v, f = [], []
        for a, b in points:
            x, y, z, r, k = self.x(a), float(self.height(a, b)) + 5.4, self.z(b), .5, len(v)
            v += [(x + r, y, z), (x - r, y, z), (x, y + r, z), (x, y - r, z), (x, y, z + r), (x, y, z - r)]
            f += [(k + i, k + j, k + n) for i, j, n in ((0, 2, 4), (2, 1, 4), (1, 3, 4), (3, 0, 4), (2, 0, 5), (1, 2, 5), (3, 1, 5), (0, 3, 5))]
        mesh = bpy.data.meshes.new('bulbs')
        mesh.from_pydata(v, [], f)
        mesh.transform(trees.OVER)
        mesh.flip_normals()
        kit.put('bulbs', mesh, self.M @ trees.OVER, material, 'far')

    def hills(self):
        """Three rows of hills behind the town, for the picture outside."""
        tones = ['#5f7a4c', '#6d8763', '#839a86']
        line = np.linspace(-1.9, .30, 260)
        for j, (r, h) in enumerate(((800, 92), (1200, 140), (1900, 215))):
            shape = .42 + .3 * np.sin(line * (3 + j) + j * 2) + .2 * np.sin(line * (8 + j * 3) + 1) + .08 * np.sin(line * 23) + .02 * np.sin(line * 91)
            top = h * shape * np.clip((.22 + j * .03 - line) * 2.6, 0, 1)
            rows = [(r - 160, np.full_like(line, -20.)), (r - 60, top * .55 - 6), (r, top - 2), (r + 90, top * .6 - 10)]
            points = [(math.sin(t) * far, float(y), -math.cos(t) * far) for far, high in rows for t, y in zip(line, high)]
            n = len(line)
            faces = [(k * n + i, k * n + i + 1, (k + 1) * n + i + 1, (k + 1) * n + i) for k in range(3) for i in range(n - 1)]
            mesh = bpy.data.meshes.new('hill')
            mesh.from_pydata(points, [], faces)
            mesh.shade_smooth()
            kit.put('hill', mesh, self.small @ kit.T(0, EYE[1] - LOW, EYE[2]), kit.new('far hill ' + tones[j], tones[j], .95), 'out')


def make(layout, night):
    town = Town(layout, night)
    town.land()
    town.water()
    town.houses()
    town.woods()
    town.reeds()
    town.street_lamps()
    town.hills()
    return town
