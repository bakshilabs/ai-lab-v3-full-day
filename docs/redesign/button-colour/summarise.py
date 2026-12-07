# Summarises the files written by scan-preload.cjs: one line for each kind of element on each page, with an example of its words.
#   python3 summarise.py scan1.json [scan2.json ...]
# A line is a problem when it is a yellow element that cannot be clicked, a clickable element with no button look, or an element
# that cannot be clicked but has the hard shadow of a button.
import json, re, sys
from collections import OrderedDict

def sig(el):
    last = el.split(' > ')[-1]
    last = re.sub(r'#[\w-]+', '', last)
    return last

rows = OrderedDict()
for f in sys.argv[1:]:
    for x in json.load(open(f)):
        page = re.sub(r'^/(concepts/)?', '', x['page'])
        click = x['click'].split(' (')[0]
        if x['kind'] == 'yellow':
            bad = click not in ('button', 'handler', 'inside', 'pointer-only')
            if click == 'disabled': bad = True
        elif x['kind'] == 'clickable-plain':
            # not problems: the 3D picture itself (rule 5), a box that only holds buttons, and a used part that is greyed on purpose
            # also not problems: the frame counter shown only in test runs (div.fps), the dark cover behind an enlarged postcard
            # that closes it when clicked anywhere (div.pcbig), and a box of colour swatches that listens for their clicks
            last = x['el'].split(' > ')[-1]
            bad = not (re.search(r'\.view(\.|$)', last) or re.match(r'div\.(fps|pcbig)\b', last) or (last == 'div' and re.search(r'colour$', x['text'])) or x.get('kids') or x['fill'] in ('#efe6d2',) or 'used' in x['el'].split(' > ')[-1] or x['text'] in ('Flag colour', 'Colour of the paths', 'Colour'))
        else:
            bad = True
        k = (page, x['kind'], sig(x['el']), click, x['fill'])
        r = rows.setdefault(k, {'n': 0, 'text': set(), 'bad': bad, 'fs': x.get('fs'), 'cursor': x.get('cursor')})
        r['n'] += 1
        if x['text']: r['text'].add(x['text'][:40])

for (page, kind, el, click, fill), r in rows.items():
    flag = 'PROBLEM' if r['bad'] else 'ok'
    ex = ' / '.join(sorted(r['text'])[:3])
    print(f"{flag:7} | {page} | {kind} | {el} | {click} | {fill} | {r['fs']}px | {ex}")
