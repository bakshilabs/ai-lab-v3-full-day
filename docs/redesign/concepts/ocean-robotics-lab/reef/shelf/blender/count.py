# count.py: says where the triangles of the prepared shelf are, so that it can be kept under the kit's limit of 250,000. It changes nothing.
#
#   python3 -I <the kit's run.py> <this file> draws=no
import os
import pickle

import numpy as np

with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out/pieces.pkl'), 'rb') as opened:
    done = pickle.load(opened)


def by_material(one):
    return sorted(((int((one['which'] == i).sum()), name) for i, name in enumerate(one['mats'])), reverse=True)


for name, one in [*done['sets'].items(), ('corners', done['corners'])]:
    print('KIT', name, len(one['f']), 'triangles;', ', '.join(f'{n} {m}' for n, m in by_material(one)[:30]))
for name, one in done['live'].items():
    print('KIT live', name, len(one['f']), 'triangles; from', one['v'].min(0).round(2), 'to', one['v'].max(0).round(2), 'pivot', np.array(one['pivot']).round(2), len(one['mats']), 'materials')
print('KIT the live things together:', sum(len(o['f']) for o in done['live'].values()))
