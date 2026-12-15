"""Map frame numbers to the files render_frames.py writes (element-N.jpeg, mixed zero padding).
usage: from fr import frames; M = frames('out/frames_01'); M[120] -> path of frame 120"""
import os, re
def frames(D):
    out = {}
    for n in os.listdir(D):
        m = re.fullmatch(r'element-0*(\d+)\.jpeg', n)
        if m: out[int(m.group(1))] = os.path.join(D, n)
    return out
