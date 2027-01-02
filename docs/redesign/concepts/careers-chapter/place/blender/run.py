# run.py: the one way any Blender job is started.
#
#   python3 -I <full path of this file> <full path of a Blender script> <words for the script>
#
# A word of the form game=<name> is used only to say who holds a slot; the script is given it too.
# prepare.py, export.py, check.py and sheet.py, and any script that names draws=no in its words, do not use the graphics card and need no slot.
#
# It does four things:
#   1. It takes one of the few slots for the graphics card, and waits if none is free. A slot is a lock on a small file, which the
#      system itself lets go when the job and its Blender have ended, however they ended. So no slot is ever left behind.
#   2. It starts Blender without a window.
#   3. It starts Blender again, up to eight times, if the graphics card ran out of memory.
#   4. It gives the slot back, whether the job ended well or badly.
import fcntl
import json
import os
import re
import signal
import subprocess
import sys
import time

SLOTS = '/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/.bake-slots'
# How many Blenders may use the graphics card at once. Tried on 1 January 2027 with the proof room's morning bake: two at once gave the same
# light as a single bake in every part (lost 0); three at once failed, because the graphics card gave up and all three bakes ended with nothing
# written. So it is two. Do not raise it.
COUNT = 2
NO_CARD = ('prepare.py', 'export.py', 'check.py', 'sheet.py')
BLENDER = '/Applications/Blender.app/Contents/MacOS/Blender'
LOOK = 5
WAIT = 30
TRIES = 8

# Blender says one of these when the graphics card has no memory left. The scripts of the kit say SPOILED when a picture came out empty.
MEMORY = ('Insufficient Memory', 'Out of memory', 'SPOILED')


def locked(name):
    """Opens a file in the folder of slots and locks it. Gives back the open file, or nothing if another job has the lock."""
    file = open(os.path.join(SLOTS, name), 'a+')
    try:
        fcntl.flock(file, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except BlockingIOError:
        file.close()
        return None
    return file


def holders():
    """Who holds the slots now, in a few words."""
    told = []
    for number in range(1, COUNT + 1):
        try:
            with open(os.path.join(SLOTS, f'slot-{number}')) as file:
                who = json.load(file)
            told.append(f'{number}: {who["game"]}, {os.path.basename(who["script"])}, since {who["since"]}')
        except (OSError, ValueError, KeyError):
            told.append(f'{number}: not said')
    return '; '.join(told)


def take(words):
    """Waits until a slot is free and takes it. Never takes one from anybody. The job that has waited longest goes first."""
    os.makedirs(SLOTS, exist_ok=True)
    ticket = f'wait-{time.time_ns()}-{os.getpid()}'
    mine = locked(ticket)
    looks = 0
    try:
        while True:
            first = True
            for name in sorted(n for n in os.listdir(SLOTS) if n.startswith('wait-')):
                if name >= ticket:
                    break
                other = locked(name)
                if other is None:
                    first = False
                    break
                # nobody holds this ticket any more, so the job that waited with it has ended
                other.close()
                try:
                    os.remove(os.path.join(SLOTS, name))
                except FileNotFoundError:
                    pass
            if first:
                for number in range(1, COUNT + 1):
                    slot = locked(f'slot-{number}')
                    if slot is None:
                        continue
                    game = next((w[5:] for w in words if w.startswith('game=')), 'not said')
                    slot.truncate(0)
                    json.dump({'game': game, 'script': words[0], 'since': time.strftime('%H:%M:%S'), 'process': os.getpid()}, slot)
                    slot.flush()
                    return slot
            if looks % 12 == 0:
                print('waiting for a slot on the graphics card;', holders(), flush=True)
            looks += 1
            time.sleep(LOOK)
    finally:
        # another job may have looked at the ticket in the moment before it was locked, and cleared it away; then only the place in the queue was lost
        try:
            os.remove(os.path.join(SLOTS, ticket))
        except FileNotFoundError:
            pass
        if mine:
            mine.close()


def once(script, words, slot=None):
    """One start of Blender. Everything it says goes to a log beside the script, and the lines that matter are printed."""
    command = [BLENDER, '--background', '--factory-startup', '--python-exit-code', '3', '--python', script, '--'] + words
    said = []
    # Blender holds the slot too, so that the slot is not free while a Blender whose run.py was stopped is still drawing
    child = subprocess.Popen(command, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, errors='replace',
                             pass_fds=[slot.fileno()] if slot else [])
    try:
        for line in child.stdout:
            said.append(line)
            if line.startswith(('KIT', 'SPOILED', 'Traceback', 'STOPPED')) or 'Error' in line[:60]:
                print(line.rstrip()[:300], flush=True)
        code = child.wait()
    finally:
        # a job that is stopped from outside takes its own Blender with it
        if child.poll() is None:
            child.terminate()
            child.wait()
    return code, ''.join(said)


def main():
    if len(sys.argv) < 2 or not os.path.isabs(sys.argv[1]):
        raise SystemExit('Give the full path of the Blender script first.')
    script, words = sys.argv[1], sys.argv[2:]
    # a command that runs out of time is stopped with this signal; its Blender is then stopped too
    signal.signal(signal.SIGTERM, lambda *_: sys.exit('STOPPED from outside'))
    needs_slot = 'draws=no' not in words and os.path.basename(script) not in NO_CARD
    slot = take([script] + words) if needs_slot else None
    began = time.time()
    last, same = None, 0
    try:
        for number in range(1, TRIES + 1):
            code, said = once(script, words, slot)
            if code == 0:
                break
            memory = any(word in said for word in MEMORY)
            print(f'KIT try {number} stopped with {code}.', 'The picture was spoiled, or the card had no memory left.' if memory else said[-1800:], flush=True)
            if not memory:
                raise SystemExit(code)
            # a card that loses light loses it in another place each time. The same figures three times running are in the picture itself
            figures = re.findall(r'difference is .*|the worst square .*', said)
            same = same + 1 if figures and figures == last else 1
            last = figures
            if same == 3:
                raise SystemExit('STOPPED: the check failed three times with the same figures, so the card is not the cause. Look at the picture.')
            time.sleep(WAIT)
        else:
            raise SystemExit('STOPPED: the graphics card had no memory left eight times in a row.')
    finally:
        if slot:
            slot.truncate(0)
            slot.close()
    print(f'KIT done in {time.time() - began:.0f} s', flush=True)


if __name__ == '__main__':
    main()
