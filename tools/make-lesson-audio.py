#!/usr/bin/env python3
"""
Makes the narration clips for the lesson videos (web/practice/walkthroughs.js).

Each caption becomes an MP3 in web/practice/audio/<lesson>/, read by Kokoro, a free,
open-source voice (Apache-2.0) that runs on this computer: no account, no online service.
It also writes web/practice/lesson-audio.js, which tells the page which clip goes with which
caption. A caption with no matching clip (one you edited and haven't re-made) is read by
the device's own voice instead, so nothing breaks while the clips are out of date.

One-time setup (about 120 MB of downloads):
  python3 -m venv ~/kokoro && ~/kokoro/bin/pip install kokoro-onnx soundfile lameenc
  cd ~/kokoro && curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.int8.onnx \
              && curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
Run after changing captions:
  ~/kokoro/bin/python tools/make-lesson-audio.py --models ~/kokoro
Needs Node.js (to read walkthroughs.js).
"""
import argparse, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WEB = os.path.join(ROOT, 'web', 'practice')
SAY_AS = [(r'\bRT\b', 'R T'), (r'\bLT\b', 'L T'), (r'\bRB\b', 'R B'), (r'\bLB\b', 'L B'), ('…', '...')]

def flip(text, inv):
    return re.sub(r'\{(down|up)\}', lambda m: (('up' if m.group(1) == 'down' else 'down') if inv else m.group(1)), text)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--models', default=os.path.expanduser('~/kokoro'))
    ap.add_argument('--voice', default='af_heart')
    ap.add_argument('--speed', type=float, default=1.0)
    a = ap.parse_args()
    js = "global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.PTZ_WALKTHROUGHS))"
    walks = json.loads(subprocess.check_output(['node', '-e', js, os.path.join(WEB, 'walkthroughs.js')]))
    from kokoro_onnx import Kokoro
    import lameenc, numpy as np
    k = Kokoro(os.path.join(a.models, 'kokoro-v1.0.int8.onnx'), os.path.join(a.models, 'voices-v1.0.bin'))
    out = {}
    for wid, w in walks.items():
        d = os.path.join(WEB, 'audio', wid); os.makedirs(d, exist_ok=True)
        keep = set(); out[wid] = {}
        for i, st in enumerate(w.get('steps', [])):
            say = st.get('say', '')
            if not say: continue
            for inv in ([False, True] if re.search(r'\{(down|up)\}', say) else [False]):
                text = flip(say, inv)
                spoken = text
                for pat, to in SAY_AS: spoken = re.sub(pat, to, spoken)
                name = f'{i + 1:02d}{"-inv" if inv else ""}.mp3'
                samples, rate = k.create(spoken, voice=a.voice, speed=a.speed, lang='en-us')
                pcm = (np.clip(samples, -1, 1) * 32767).astype('<i2').tobytes()
                enc = lameenc.Encoder(); enc.set_bit_rate(48); enc.set_in_sample_rate(rate); enc.set_channels(1); enc.set_quality(2)
                with open(os.path.join(d, name), 'wb') as f: f.write(enc.encode(pcm) + enc.flush())
                out[wid][text] = f'audio/{wid}/{name}'; keep.add(name)
                print(f'{wid} {name} {len(samples) / rate:.1f}s  {text}')
        for old in os.listdir(d):
            if old.endswith('.mp3') and old not in keep: os.remove(os.path.join(d, old))
    with open(os.path.join(WEB, 'lesson-audio.js'), 'w') as f:
        f.write('/* Made by tools/make-lesson-audio.py: the narration clip for each lesson video caption. Don\'t edit by hand. */\n')
        f.write('window.PTZ_WALK_AUDIO = ' + json.dumps(out, indent=1, ensure_ascii=False) + ';\n')

if __name__ == '__main__':
    main()
