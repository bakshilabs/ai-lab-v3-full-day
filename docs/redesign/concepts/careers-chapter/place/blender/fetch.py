# fetch.py: downloads what a place's manifest.json lists, checks every file, and writes LICENCES.md beside the manifest. It needs no Blender.
#
#   python3 -I <this file> <full path of manifest.json> [credits=<full path of the game's CREDITS.md>]
#
# manifest.json:
#   { "polyhaven": { "textures": { "wood_floor": "2k" }, "models": { "tea_set_01": "1k" }, "skies": { "qwantani_dusk_2_puresky": "2k" } },
#     "sketchfab": [ { "name": "brain-coral", "uid": "…", "changed": true } ],
#     "files":     [ { "name": "earth-day.jpg", "url": "https://…", "page": "https://…", "author": "NASA", "licence": "Public domain", "changed": false } ] }
# What is fetched goes to assets/ beside the manifest. The title, author, page, licence, date, size and checksum of every download are written to
# fetched.json beside the manifest. That file is committed; assets/ is not.
#
# Only CC0, CC BY and public domain files are taken. A site that refuses is not asked again: the script stops and says which one it was.
# The Sketchfab key is read from the owner's own file, is sent only to api.sketchfab.com, and is never printed or written anywhere.
# credits= writes the credits of every place of the game: it reads each fetched.json under the game's folder.
import datetime
import hashlib
import json
import os
import sys
import urllib.error
import urllib.request
import zipfile

KEY = '/Users/arpan.bakshi/Documents/AI-Lab/.sketchfab-token'
AGENT = {'User-Agent': 'asset-fetch/1.0'}
GOOD = {'CC0 Public Domain': 'CC0 1.0', 'CC Attribution': 'CC BY 4.0'}
TAKEN = ('CC0 1.0', 'CC BY 4.0', 'CC BY 3.0', 'Public domain')
MAPS = ('Diffuse', 'nor_gl', 'Rough')


class Stay(urllib.request.HTTPRedirectHandler):
    """The key must not travel on to another address."""

    def redirect_request(self, *a, **k):
        return None


def read(url, headers=AGENT, opener=urllib.request.urlopen):
    """Reads an address. A slow line is tried again; a refusal is not."""
    for go in range(3):
        try:
            with opener(urllib.request.Request(url, headers=headers), timeout=120) as answer:
                return answer.read()
        except urllib.error.HTTPError as e:
            raise SystemExit(f'STOPPED: {url.split("?")[0]} answered {e.code} {e.reason}. Choose another file; do not ask again.')
        except (urllib.error.URLError, TimeoutError) as e:
            if go == 2:
                raise SystemExit(f'STOPPED: {url.split("?")[0]} could not be reached: {e}')
    return b''


class Fetch:
    def __init__(self, manifest):
        self.folder = os.path.dirname(os.path.abspath(manifest))
        self.assets = os.path.join(self.folder, 'assets')
        with open(manifest) as opened:
            self.want = json.load(opened)
        self.note = os.path.join(self.folder, 'fetched.json')
        self.old = {}
        if os.path.exists(self.note):
            with open(self.note) as opened:
                self.old = json.load(opened)
        self.rows = {}

    def save(self, rel, url, md5=None):
        """One file. A file that is here already is not fetched again, but its checksum is still looked at."""
        to = os.path.join(self.assets, rel)
        if not os.path.exists(to):
            os.makedirs(os.path.dirname(to), exist_ok=True)
            data = read(url)
            if md5 and hashlib.md5(data).hexdigest() != md5:
                raise SystemExit(f'STOPPED: {rel} did not arrive whole')
            with open(to, 'wb') as out:
                out.write(data)
        with open(to, 'rb') as opened:
            data = opened.read()
        return {'file': rel, 'bytes': len(data), 'sha256': hashlib.sha256(data).hexdigest()}

    def add(self, name, files, **row):
        if row['licence'] not in TAKEN:
            raise SystemExit(f'STOPPED: {name} is under "{row["licence"]}", which may not be used')
        before = self.old.get(name, {})
        today = datetime.date.today().isoformat()
        self.rows[name] = {**row, 'date': before.get('date', today), 'files': files}
        for f in files:
            was = next((o for o in before.get('files', []) if o['file'] == f['file']), None)
            if was and was['sha256'] != f['sha256']:
                raise SystemExit(f'STOPPED: {f["file"]} is not the file that was fetched on {before["date"]}')
        print(f'{sum(f["bytes"] for f in files) / 1e6:8.2f} MB  {name}  ({row["licence"]})', flush=True)

    # ---- Poly Haven ----

    def haven(self):
        want = self.want.get('polyhaven', {})
        for kind, how in (('textures', self.texture), ('models', self.model), ('skies', self.sky)):
            for name, size in want.get(kind, {}).items():
                listing = json.loads(read(f'https://api.polyhaven.com/files/{name}'))
                info = json.loads(read(f'https://api.polyhaven.com/info/{name}'))
                files = how(name, size, listing)
                self.add(name, files, title=info.get('name', name), author=', '.join(info.get('authors', {})) or 'Poly Haven',
                         page=f'https://polyhaven.com/a/{name}', licence='CC0 1.0', changed=False)

    def texture(self, name, size, listing):
        rows = []
        for which in MAPS:
            if which in listing:
                f = listing[which][size]['jpg']
                rows.append(self.save(f'textures/{name}/{which}.jpg', f['url'], f.get('md5')))
        return rows

    def model(self, name, size, listing):
        f = listing['gltf'][size]['gltf']
        rows = [self.save(f'models/{name}/{name}.gltf', f['url'], f.get('md5'))]
        return rows + [self.save(f'models/{name}/{rel}', i['url'], i.get('md5')) for rel, i in f['include'].items()]

    def sky(self, name, size, listing):
        f = listing['hdri'][size]['hdr']
        return [self.save(f'skies/{name}.hdr', f['url'], f.get('md5'))]

    # ---- Sketchfab ----

    def ask(self, path):
        with open(KEY) as opened:
            headers = {**AGENT, 'Authorization': 'Token ' + opened.read().strip()}
        return json.loads(read('https://api.sketchfab.com/v3/' + path, headers, urllib.request.build_opener(Stay).open))

    def sketchfab(self):
        for want in self.want.get('sketchfab', []):
            about = self.ask('models/' + want['uid'])
            licence = GOOD.get((about.get('license') or {}).get('label'))
            if not licence or not about.get('isDownloadable'):
                raise SystemExit(f'STOPPED: {want["name"]} may not be used: {(about.get("license") or {}).get("label")}')
            folder = os.path.join(self.assets, 'models', want['name'])
            if not os.path.exists(os.path.join(folder, 'scene.gltf')):
                self.unpack(want, folder)
            rows = []
            for top, _, names in sorted(os.walk(folder)):
                rows += [self.save(os.path.relpath(os.path.join(top, n), self.assets), '') for n in sorted(names)]
            self.add(want['name'], rows, title=about['name'], author=about['user']['displayName'], page=about['viewerUrl'],
                     licence=licence, changed=want.get('changed', True))

    def unpack(self, want, folder):
        pack = self.ask(f'models/{want["uid"]}/download')['gltf']
        os.makedirs(folder, exist_ok=True)
        to = os.path.join(folder, 'pack.zip')
        with open(to, 'wb') as out:
            out.write(read(pack['url']))
        with zipfile.ZipFile(to) as z:
            for name in z.namelist():
                if name.startswith('/') or '..' in name:
                    raise SystemExit(f'STOPPED: an unsafe name in the pack of {want["name"]}')
            z.extractall(folder)
        os.remove(to)

    # ---- anything else, such as the Smithsonian and NASA ----

    def files(self):
        for f in self.want.get('files', []):
            row = self.save(f'files/{f["name"]}', f['url'])
            if f.get('sha256') and f['sha256'] != row['sha256']:
                raise SystemExit(f'STOPPED: {f["name"]} is not the file that the manifest describes')
            self.add(f['name'], [row], title=f.get('title', f['name']), author=f['author'], page=f['page'], licence=f['licence'],
                     changed=f.get('changed', False))

    def write(self):
        with open(self.note, 'w') as out:
            json.dump(self.rows, out, indent=1)
            out.write('\n')
        total = sum(f['bytes'] for r in self.rows.values() for f in r['files'])
        lines = ['# Licences of the downloads of this place', '', 'This file is written by `fetch.py` from `manifest.json`. Do not change it by hand.', '',
                 '| Name | Title | Author | Licence | Page | Size | Fetched |', '|---|---|---|---|---|---|---|']
        for name, r in self.rows.items():
            size = sum(f['bytes'] for f in r['files']) / 1e6
            lines.append(f'| {name} | {r["title"]} | {r["author"]} | {r["licence"]} | {r["page"]} | {size:.2f} MB | {r["date"]} |')
        lines += ['', f'The downloads are {total / 1e6:.0f} MB in all. The limit for one place is 400 MB.', '']
        with open(os.path.join(self.folder, 'LICENCES.md'), 'w') as out:
            out.write('\n'.join(lines))
        print(f'{total / 1e6:.1f} MB in all', 'OVER THE LIMIT of 400 MB' if total > 400e6 else '')


def credits(file):
    """The credits of a game: every CC BY model of every one of its places."""
    game = os.path.dirname(os.path.dirname(os.path.abspath(file)))
    rows = {}
    for top, folders, names in os.walk(game):
        folders[:] = [f for f in folders if f not in ('assets', 'out', 'pictures', 'node_modules')]
        if 'fetched.json' in names:
            with open(os.path.join(top, 'fetched.json')) as opened:
                rows.update(json.load(opened))
    lines = ['# Credits', '', 'This file is written by `fetch.py`. Do not change it by hand.', '']
    for r in sorted(rows.values(), key=lambda r: r['title']):
        if r['licence'].startswith('CC BY'):
            lines.append(f'- "{r["title"]}" by {r["author"]}, {r["licence"]}, {r["page"]}{", changed" if r["changed"] else ""}')
    with open(file, 'w') as out:
        out.write('\n'.join(lines) + '\n')
    print(file)


def main():
    job = Fetch(sys.argv[1])
    job.haven()
    job.sketchfab()
    job.files()
    job.write()
    for w in sys.argv[2:]:
        if w.startswith('credits='):
            credits(w[8:])


if __name__ == '__main__':
    main()
