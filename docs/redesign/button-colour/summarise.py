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
            # not a problem: the colour key of a lane in Redesign the Street, which is the same sand colour as the pavement in the picture
            if sig(x['el']) == 'i.k-walking': bad = False
            if click == 'disabled': bad = True
        elif x['kind'] == 'clickable-plain':
            # not problems: the 3D picture itself (rule 5), a box that only holds buttons, and a used or finished part that is greyed on purpose
            # also not problems: the frame counter shown only in test runs (div.fps), the dark cover behind an enlarged postcard
            # that closes it when clicked anywhere (div.pcbig), a slider track whose yellow knob is the button look (div.slider), a box of colour swatches that listens for their clicks, and a locked sign on the Sky Routes map, which the director asked to stay grey
            # also not problems: the button of the try or result now on show, which is pressed in and does nothing if pressed again
            # (button.trybtn.on, button.rb.on), a chosen desk key in Thirty in the Sky, lit by a yellow glow the scan does not read as a fill
            # (button.cb.on), and the yellow rings over the picture in the Sky Routes closing (button.ring, rule 5)
            last = sig(x['el'])
            bad = not (re.search(r'\.view(\.|$)', last) or re.match(r'button\.(trybtn\.on|rb\.on|cb\.on|ring)\b', last) or re.match(r'div\.(fps|pcbig|slider)\b', last) or last.startswith('i.plate.sign.locked') or (last == 'div' and re.search(r'colour$', x['text'])) or x.get('kids') or x['fill'] in ('#efe6d2',) or 'used' in last or last.startswith('button.part.done') or x['text'] in ('Flag colour', 'Colour of the paths', 'Colour'))
        else:
            # not a problem: a card being dragged by the mouse in the Sky Routes closing (div.wcard.drag), which is the clickable card itself
            bad = sig(x['el']) != 'div.wcard.drag'
        k = (page, x['kind'], sig(x['el']), click, x['fill'])
        r = rows.setdefault(k, {'n': 0, 'text': set(), 'bad': bad, 'fs': x.get('fs'), 'cursor': x.get('cursor')})
        r['n'] += 1
        if x['text']: r['text'].add(x['text'][:40])

for (page, kind, el, click, fill), r in rows.items():
    flag = 'PROBLEM' if r['bad'] else 'ok'
    ex = ' / '.join(sorted(r['text'])[:3])
    print(f"{flag:7} | {page} | {kind} | {el} | {click} | {fill} | {r['fs']}px | {ex}")
