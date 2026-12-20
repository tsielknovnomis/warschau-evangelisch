#!/usr/bin/env python3
"""Word timings for a voice-over without a forced aligner.

Speech intervals come from ffmpeg silencedetect; the script text is spread over
the speech-only timeline in proportion to word length, and clause boundaries
(. , ? ! : ;) are snapped to the nearest pause. Simon announces "Reel X Version Y"
first: everything before the first pause of >= 0.9 s is cut off.

usage: align.py <voice.wav|m4a> "<spoken text>" <out.json> <out.wav> [keep]

"keep" = original sound of a video clip: nothing is cut or trimmed, so the
timings stay in sync with the picture.
"""
import json, re, subprocess, sys

src, text, out_json, out_wav = sys.argv[1:5]
KEEP = len(sys.argv) > 5 and sys.argv[5] == "keep"
PAD_IN, PAD_OUT = 0.12, 0.35

def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True).stderr

dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                            "-of", "csv=p=0", src], capture_output=True, text=True).stdout)
log = run(["ffmpeg", "-i", src, "-af", "silencedetect=noise=-32dB:d=0.16", "-f", "null", "-"])
sil = []
start = None
for m in re.finditer(r"silence_(start|end): ([0-9.]+)", log):
    if m.group(1) == "start":
        start = float(m.group(2))
    elif start is not None:
        sil.append((start, float(m.group(2))))
        start = None
if start is not None:
    sil.append((start, dur))

# speech intervals = gaps between silences
speech, t = [], 0.0
for a, b in sil:
    if a - t > 0.05:
        speech.append((t, a))
    t = b
if dur - t > 0.05:
    speech.append((t, dur))

# drop the spoken announcement: speech before the first long pause in the first 6 s
for i in range(0 if KEEP else len(speech) - 1):
    gap = speech[i + 1][0] - speech[i][1]
    if speech[i][1] < 6 and gap >= 0.9:
        speech = speech[i + 1:]
        break

total = sum(b - a for a, b in speech)
words = text.split()
weight = [len(re.sub(r"[^\wäöüÄÖÜß]", "", w)) + 1.5 for w in words]
W = sum(weight)

def to_real(x):
    """speech-timeline position -> real time"""
    for a, b in speech:
        if x <= b - a + 1e-9:
            return a + x
        x -= b - a
    return speech[-1][1]

pos, timed = 0.0, []
for w, g in zip(words, weight):
    s = pos / W * total
    pos += g
    e = pos / W * total
    timed.append({"w": w, "s": to_real(s + 1e-6), "e": to_real(e)})

# snap clause ends to the nearest pause edge
pauses = [(speech[i][1], speech[i + 1][0]) for i in range(len(speech) - 1)]
for i, wd in enumerate(timed[:-1]):
    if wd["w"][-1] in ".,?!:;" and pauses:
        pa, pb = min(pauses, key=lambda p: abs(p[0] - wd["e"]))
        if abs(pa - wd["e"]) < 0.6:
            wd["e"] = pa
            timed[i + 1]["s"] = pb
# keep order sane
for i in range(1, len(timed)):
    timed[i]["s"] = max(timed[i]["s"], timed[i - 1]["s"] + 0.04)
    timed[i - 1]["e"] = min(timed[i - 1]["e"], timed[i]["s"]) if timed[i - 1]["e"] > timed[i]["s"] else timed[i - 1]["e"]

t0 = 0.0 if KEEP else max(0.0, speech[0][0] - PAD_IN)
t1 = dur if KEEP else min(dur, speech[-1][1] + PAD_OUT)
for wd in timed:
    wd["s"] = round(wd["s"] - t0, 3)
    wd["e"] = round(max(wd["e"] - t0, wd["s"] + 0.05), 3)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t0), "-to", str(t1), "-i", src,
                "-ac", "1", "-ar", "48000", "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", out_wav], check=True)
json.dump({"duration": round(t1 - t0, 3), "words": timed}, open(out_json, "w"), ensure_ascii=False, indent=1)
print(f"{len(timed)} words, {t1 - t0:.2f}s, cut {t0:.2f}s announcement")
