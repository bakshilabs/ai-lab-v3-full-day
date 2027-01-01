# run.py: the one way any Blender job is started.
#
#   python3 -I <full path of this file> <full path of a Blender script> <words for the script>
#
# A word of the form game=<name> is used only to say who holds the turn; the script is given it too.
# A script that names draws=no in its words builds or exports only, and needs no turn for the graphics card.
#
# It does four things:
#   1. It takes the turn for the graphics card by making one folder, which only one process can do at a time.
#   2. It starts Blender without a window.
#   3. It starts Blender again, up to eight times, if the graphics card ran out of memory.
#   4. It gives the turn back, whether the job ended well or badly.
import json
import os
import re
import signal
import subprocess
import sys
import time

TURN = '/Users/arpan.bakshi/Documents/AI-Lab/.blender-turn'
BLENDER = '/Applications/Blender.app/Contents/MacOS/Blender'
HOLDER = os.path.join(TURN, 'holder.json')
WAIT = 30
TRIES = 8

# Blender says one of these when the graphics card has no memory left. The scripts of the kit say SPOILED when a picture came out empty.
MEMORY = ('Insufficient Memory', 'Out of memory', 'SPOILED')


def alive(number):
    """Is the process with this number still running?"""
    try:
        os.kill(number, 0)
    except ProcessLookupError:
        return False
    except PermissionError:
        return True
    return True


def holder():
    """Who holds the turn now. The file may be missing for a moment while the folder is being made."""
    try:
        with open(HOLDER) as file:
            return json.load(file)
    except (FileNotFoundError, json.JSONDecodeError):
        return None


def take(words):
    """Waits until the turn is free and takes it. Never takes it from anybody."""
    nobody = 0
    while True:
        try:
            os.mkdir(TURN)
        except FileExistsError:
            who = holder()
            if who is None:
                nobody += 1
                if nobody > 4:
                    raise SystemExit(f'STOPPED: {TURN} is there, but it does not say who holds it. The main session must look at it.')
            elif not alive(who['process']):
                raise SystemExit(f'STOPPED: the turn belongs to a process that is no longer running: {who}. The main session removes {TURN}.')
            else:
                print('waiting for the graphics card, which is held by', who, flush=True)
            time.sleep(WAIT)
            continue
        game = next((w[5:] for w in words if w.startswith('game=')), 'not said')
        with open(HOLDER, 'w') as file:
            json.dump({'game': game, 'script': words[0], 'since': time.strftime('%Y-%m-%d %H:%M:%S'), 'process': os.getpid()}, file)
        return


def give_back():
    """Gives the turn back. Only the two things that take() made are removed."""
    if os.path.exists(HOLDER):
        os.remove(HOLDER)
    os.rmdir(TURN)


def once(script, words):
    """One start of Blender. Everything it says goes to a log beside the script, and the lines that matter are printed."""
    command = [BLENDER, '--background', '--factory-startup', '--python-exit-code', '3', '--python', script, '--'] + words
    said = []
    child = subprocess.Popen(command, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, errors='replace')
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
    # a command that runs out of time is stopped with this signal; the turn is then still given back
    signal.signal(signal.SIGTERM, lambda *_: sys.exit('STOPPED from outside'))
    needs_turn = 'draws=no' not in words
    if needs_turn:
        take([script] + words)
    began = time.time()
    last, same = None, 0
    try:
        for number in range(1, TRIES + 1):
            code, said = once(script, words)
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
        if needs_turn:
            give_back()
    print(f'KIT done in {time.time() - began:.0f} s', flush=True)


if __name__ == '__main__':
    main()
