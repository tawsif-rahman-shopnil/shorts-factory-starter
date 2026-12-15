#!/usr/bin/env python3
"""Script + pauses -> word timings for a Bangla (mixed Bengali/Latin) voiceover, without speech recognition.
Generalised from studio/src/videos/03_yamaguchi/source/align_bn.py (same algorithm and thresholds); the number table
NUM is replaced by bn_numbers.spell(), which reads any number, year, time or amount the way the voice says it.
1. silence detection on the voice (10 ms frames, pauses under -52 dB)
2. DP: assign detected pauses to script word boundaries (punctuation-aware), so each speech run holds the words whose
   estimated length (syllables) fits its duration
3. inside a run, words share time by syllables, split again at free inner pauses near a predicted word boundary
Phrase edges are exact (they are pauses); word edges inside a phrase are estimates.
usage: align_bn.py script.txt voice_audio out_words.json out_phrases.tsv"""
import re, json, math, subprocess, sys
import numpy as np
try:
    from .bn_numbers import spell
except ImportError:
    from bn_numbers import spell

SIL = -52.0
NUM_K = 0.85
CONS = set(chr(c) for c in list(range(0x0995, 0x09BA)) + [0x09DC, 0x09DD, 0x09DF])
IVOW = set(chr(c) for c in range(0x0985, 0x0995))
VSIGN = set(chr(c) for c in range(0x09BE, 0x09CD)) | {'ৗ'}
HAS = '্'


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


def _parts(k):
    tot = 0.0
    for part in re.split(r"[-'\s]", k):
        if not part: continue
        if re.search(r'[a-zA-Z]', part): tot += syl_en(part)
        else: tot += syl_bn(part)
    return tot


def weight(tok):
    """estimated spoken length of a script token in syllables (+ 0.25 word-boundary overhead)"""
    k = re.sub(r'["“”,.?!…।:;]', '', tok)
    if re.search(r'[0-9০-৯]', k):   # spelled-out numbers: 0.85 (number words run fluently; the counter over-counts their conjuncts).
        return max(1.0, NUM_K * _parts(spell(k))) + 0.25   # tuned on the Yamaguchi voice: every word within 47 ms of its hand-tuned words.json
    return _parts(k) + 0.25


def punct(tok):
    if re.search(r'[.।?!]["”]?$', tok): return 3
    if tok.endswith('…') or tok.endswith('…"') or tok.endswith('…”'): return 3
    if re.search(r'[,:;]["”]?$', tok): return 2
    return 0


def levels(audio):
    x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', str(audio), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-']), np.float32)
    hop = 160; n = len(x) // hop
    db = 20 * np.log10(np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(1)) + 1e-9)
    return np.convolve(db, np.ones(3) / 3, 'same'), n


def align(toks, audio, log=print):
    """toks: script tokens in order -> (words [{w, s, e, p}], phrases [(s, e, [tokens])], notes [str])"""
    dbs, n = levels(audio)
    sil = dbs < SIL
    gaps = []; i = 0
    while i < n:
        if sil[i]:
            j = i
            while j < n and sil[j]: j += 1
            gaps.append((i / 100, j / 100)); i = j
        else: i += 1
    t0 = gaps[0][1] if gaps and gaps[0][0] == 0 else 0.0
    t1 = gaps[-1][0] if gaps and gaps[-1][1] >= n / 100 - 0.01 else n / 100
    inner = [(a, b) for a, b in gaps if a > t0 + 0.01 and b < t1 - 0.01 and b - a >= 0.07]
    log(f'speech {t0:.2f}-{t1:.2f}, {len(inner)} inner gaps >=70ms, {sum(1 for a, b in inner if b - a >= 0.25)} >=250ms')
    wt = np.array([weight(t) for t in toks]); P = [punct(t) for t in toks]; N = len(toks)
    cum = np.concatenate([[0], np.cumsum(wt)])
    M = len(inner)
    speech_total = (t1 - t0) - sum(b - a for a, b in inner if b - a >= 0.25)
    rate = speech_total / wt.sum()
    log(f'{N} tokens, weight {wt.sum():.1f}, rate {1/rate:.2f} units/s')
    skip_cost = lambda L: 0.0 if L < 0.12 else (L - 0.12) * 40
    def assign_cost(L, p):
        if p == 3: return -min(L, 0.6) * 6
        if p == 2: return -min(L, 0.6) * 3
        return 0.6 + (L - 0.07) * 18
    def seg_cost(dur, w):
        return 6 * (math.log(max(dur, 0.05) / (rate * w))) ** 2 * (1 + w / 12)
    INF = 1e18
    start_of = lambda j: t0 if j < 0 else inner[j][1]
    end_of = lambda j: t1 if j >= M else inner[j][0]
    dp = {(-1, -1): (0.0, None)}
    for j2 in list(range(M)) + [M]:
        for k2 in (range(N - 1) if j2 < M else [N - 1]):
            bestc, arg = INF, None
            for (j, k), (c, _) in list(dp.items()):
                if j >= j2 or k >= k2: continue
                if j2 - j > 12 or k2 - k > 30: continue
                skips = sum(skip_cost(inner[q][1] - inner[q][0]) for q in range(j + 1, j2))
                cc = c + skips + seg_cost(end_of(j2) - start_of(j), cum[k2 + 1] - cum[k + 1]) + (assign_cost(inner[j2][1] - inner[j2][0], P[k2]) if j2 < M else 0)
                if cc < bestc: bestc, arg = cc, (j, k)
            if arg is not None: dp[(j2, k2)] = (bestc, arg)
    if (M, N - 1) not in dp:
        raise ValueError('pause alignment found no path (script and voice do not fit: wrong voice file?)')
    path = []; s = (M, N - 1)
    while s is not None: path.append(s); s = dp[s][1]
    path = path[::-1]
    log(f'cost {dp[(M, N - 1)][0]:.2f}')
    phr = [(start_of(j), end_of(j2), toks[k + 1:k2 + 1]) for (j, k), (j2, k2) in zip(path, path[1:])]
    assigned = {j for j, k in path}
    notes = [f'unused pause {a:.2f}-{b:.2f} s ({b - a:.2f} s) inside a phrase' for q, (a, b) in enumerate(inner) if b - a >= 0.2 and q not in assigned]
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
    W = []
    for s0, e0, tk in phr:
        for t, a0, b0 in place(s0, e0, tk):
            W.append({'w': t, 's': round(float(a0), 3), 'e': round(float(b0), 3), 'p': 0.6})
        exp = rate * sum(weight(t) for t in tk)
        log(f'{s0:6.2f} {e0:6.2f} ({e0 - s0:4.2f}s, exp {exp:4.2f}) {" ".join(tk)}')
    return W, phr, notes


if __name__ == '__main__':
    scr, audio, out, out_tsv = sys.argv[1:5]
    W, phr, notes = align(open(scr, encoding='utf-8').read().split(), audio)
    with open(out_tsv, 'w', encoding='utf-8') as fo:
        for s0, e0, tk in phr: fo.write(f'{s0:.2f}\t{e0:.2f}\t{" ".join(tk)}\n')
    json.dump(W, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    for x in notes: print(' ', x)
    print(len(W), 'words')
