#!/usr/bin/env python3
"""Script + pauses -> word timings for a Bangla (mixed Bengali/Latin) voiceover, without speech recognition.
1. silence detection on the voice (10 ms frames)
2. DP: assign detected pauses to script word boundaries (punctuation-aware), so each speech run holds the words whose
   estimated length (syllables) fits its duration
3. inside a run, words share time by syllables; inner boundaries snap to the quietest 10 ms within +-0.12 s
usage: align_bn.py script.txt voice_audio out_words.json out_phrases.tsv"""
import sys, re, json, math, subprocess, numpy as np

scr, audio, out, out_tsv = sys.argv[1:5]
x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', audio, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-']), np.float32)
hop = 160; n = len(x) // hop
db = 20 * np.log10(np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(1)) + 1e-9)
dbs = np.convolve(db, np.ones(3) / 3, 'same')
SIL = -52.0
sil = dbs < SIL
# runs of silence
gaps = []
i = 0
while i < n:
    if sil[i]:
        j = i
        while j < n and sil[j]: j += 1
        gaps.append((i / 100, j / 100)); i = j
    else: i += 1
t0 = gaps[0][1] if gaps and gaps[0][0] == 0 else 0.0
t1 = gaps[-1][0] if gaps and gaps[-1][1] >= n / 100 - 0.01 else n / 100
inner = [(a, b) for a, b in gaps if a > t0 + 0.01 and b < t1 - 0.01 and b - a >= 0.07]
print(f'speech {t0:.2f}-{t1:.2f}, {len(inner)} inner gaps >=70ms, {sum(1 for a, b in inner if b - a >= 0.25)} >=250ms')

# ---- script tokens + weights ----
toks = open(scr).read().split()
CONS = set(chr(c) for c in list(range(0x0995, 0x09BA)) + [0x09DC, 0x09DD, 0x09DF])
IVOW = set(chr(c) for c in range(0x0985, 0x0995))
VSIGN = set(chr(c) for c in range(0x09BE, 0x09CD)) | {'ৗ'}
HAS = '্'
NUM = {'6': 1.6, '1945': 6, '8টা': 2, '15': 3, '3': 1.2, '9': 1.6, '2009': 5, '93': 4}
def syl_bn(w):
    s, k, last_inh = 0, 0, False
    while k < len(w):
        c = w[k]
        if c in IVOW: s += 1; last_inh = False
        elif c in CONS or c == 'ৎ':
            if c == 'ৎ': last_inh = False; k += 1; continue
            nxt = w[k + 1] if k + 1 < len(w) else ''
            if nxt == '়': nxt = w[k + 2] if k + 2 < len(w) else ''   # nukta
            if nxt == HAS: last_inh = False
            elif nxt in VSIGN: s += 1; last_inh = False
            else: s += 1; last_inh = True
        k += 1
    if last_inh and s > 1: s -= 0.7   # final inherent vowel mostly silent
    return max(1.0, s)
def syl_en(w):
    w = w.lower()
    v = re.findall(r'[aeiouy]+', w)
    s = len(v) - (1 if w.endswith('e') and len(v) > 1 and not w.endswith('le') else 0)
    return max(1.0, float(s))
def weight(tok):
    k = re.sub(r'["“”,.?!…।:;]', '', tok)
    if k in NUM: return NUM[k]
    tot = 0.0
    for part in re.split(r"[-']", k):
        if not part: continue
        if re.search(r'[a-zA-Z]', part): tot += syl_en(part)
        elif re.search(r'[0-9]', part): tot += 2
        else: tot += syl_bn(part)
    return tot + 0.25   # word-boundary overhead
wt = np.array([weight(t) for t in toks])
def punct(tok):
    if re.search(r'[.।?!]["”]?$', tok): return 3
    if tok.endswith('…'): return 3
    if re.search(r',$', tok): return 2
    return 0
P = [punct(t) for t in toks]   # P[k]: strength of the boundary after token k
N = len(toks)
cum = np.concatenate([[0], np.cumsum(wt)])

# ---- DP: gap j (in inner) assigned to boundary after token k ----
M = len(inner)
speech_total = (t1 - t0) - sum(b - a for a, b in inner if b - a >= 0.25)
rate = speech_total / wt.sum()   # seconds per weight unit
print(f'{N} tokens, weight {wt.sum():.1f}, rate {1/rate:.2f} units/s')
def skip_cost(L):
    return 0.0 if L < 0.12 else (L - 0.12) * 40
def assign_cost(L, p):
    if p == 3: return -min(L, 0.6) * 6
    if p == 2: return -min(L, 0.6) * 3
    return 0.6 + (L - 0.07) * 18   # a pause in the middle of a sentence is possible, long ones unlikely
def seg_cost(dur, w):
    exp = rate * w
    return 6 * (math.log(max(dur, 0.05) / exp)) ** 2 * (1 + w / 12)
INF = 1e18
# states: (j, k) gap j assigned after token k (k in 0..N-2); virtual start (-1, -1) at t0 end at t1 with k=N-1
best = {(-1, -1): (0.0, None)}
order = [(-1, -1)]
import itertools
cand = {}
for j in range(M):
    for k in range(N - 1):
        cand[(j, k)] = None
def start_of(j): return t0 if j < 0 else inner[j][1]
def end_of(j): return t1 if j >= M else inner[j][0]
# forward DP in gap order
dp = {(-1, -1): (0.0, None)}
for j2 in list(range(M)) + [M]:
    for k2 in (range(N - 1) if j2 < M else [N - 1]):
        bestc, arg = INF, None
        for (j, k), (c, _) in list(dp.items()):
            if j >= j2 or k >= k2: continue
            if j2 - j > 12 or k2 - k > 30: continue
            skips = sum(skip_cost(inner[q][1] - inner[q][0]) for q in range(j + 1, j2))
            dur = end_of(j2) - start_of(j)
            cc = c + skips + seg_cost(dur, cum[k2 + 1] - cum[k + 1]) + (assign_cost(inner[j2][1] - inner[j2][0], P[k2]) if j2 < M else 0)
            if cc < bestc: bestc, arg = cc, (j, k)
        if arg is not None: dp[(j2, k2)] = (bestc, arg)
path = []; s = (M, N - 1)
while s is not None: path.append(s); s = dp[s][1]
path = path[::-1]
print('cost', round(dp[(M, N - 1)][0], 2))
# phrases
phr = []
for (j, k), (j2, k2) in zip(path, path[1:]):
    phr.append((start_of(j), end_of(j2), toks[k + 1:k2 + 1]))
assigned = {j for j, k in path}
for q, (a, b) in enumerate(inner):
    if b - a >= 0.2 and q not in assigned: print(f'  UNUSED gap {a:.2f}-{b:.2f} ({b-a:.2f}s)')
with open(out_tsv, 'w') as fo:
    for s0, e0, tk in phr:
        exp = rate * sum(weight(t) for t in tk)
        fo.write(f'{s0:.2f}\t{e0:.2f}\t{" ".join(tk)}\n')
        print(f'{s0:6.2f} {e0:6.2f} ({e0-s0:4.2f}s, exp {exp:4.2f}) {" ".join(tk)}')
# words inside phrases: split each phrase at its unassigned silences when one sits near a predicted word boundary
W = []
free = [inner[q] for q in range(M) if q not in assigned]
def place(s0, e0, tk):
    w = np.array([weight(t) for t in tk])
    if len(tk) == 1: return [(tk[0], s0, e0)]
    b = s0 + (e0 - s0) * np.concatenate([[0], np.cumsum(w)]) / w.sum()
    bestd, bg, bk = 0.2, None, None
    for (ga, gb) in free:
        if ga <= s0 + 0.05 or gb >= e0 - 0.05: continue
        c = (ga + gb) / 2
        for kk in range(1, len(tk)):
            d = abs(b[kk] - c)
            ra = (ga - s0) / (rate * w[:kk].sum()); rb = (e0 - gb) / (rate * w[kk:].sum())
            if d < bestd and 0.62 < ra < 1.6 and 0.62 < rb < 1.6: bestd, bg, bk = d, (ga, gb), kk
    if bg is None: return [(t, b[i], b[i + 1]) for i, t in enumerate(tk)]
    return place(s0, bg[0], tk[:bk]) + place(bg[1], e0, tk[bk:])
for s0, e0, tk in phr:
    for t, a0, b0 in place(s0, e0, tk):
        W.append({'w': t, 's': round(float(a0), 3), 'e': round(float(b0), 3), 'p': 0.6})
for s0, e0, tk in phr:
    fg = [(round(ga,2), round(gb-ga,2)) for ga, gb in free if s0 < ga and gb < e0]
    if fg: print('  free gaps in', ' '.join(tk)[:40], fg)
json.dump(W, open(out, 'w'), ensure_ascii=False, indent=0)
print(len(W), 'words')
