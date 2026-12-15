"""Captions: the same 1-3 word chunks timeline.py writes into timeline.ts (CAPS), the story timeline reader, and the SRT.

chunk() is timeline.py's algorithm: a phrase runs to punctuation or a pause > 0.25 s and is split into balanced chunks of
<= 3 words that fit one line. The video shows caption i from its first word's start until min(last word end + 0.6 s,
next caption start) - the SRT uses exactly those times. SRT text is the script's words as written."""
import json, re, unicodedata

END = re.compile(r'[,.?!;:…।]["”]?$')


def capw(t):   # rough caption width in px @1080 (as timeline.py)
    w = 0
    for ch in t:
        c = unicodedata.category(ch)
        if ch == ' ': w += 20
        elif c in ('Mn', 'Mc') or ch in '"“”…': w += 0
        elif 'ঀ' <= ch <= '৿': w += 52
        else: w += 46
    return w


def chunk(W):
    """W: [(word, s, e)] -> [[first, last]] word index ranges"""
    caps, i = [], 0
    while i < len(W):
        j = i
        while j + 1 < len(W) and not END.search(W[j][0]) and W[j + 1][1] - W[j][2] <= 0.25: j += 1
        n = j - i + 1; k = -(-n // 3)
        while True:
            sizes = [n // k + (1 if q < n % k else 0) for q in range(k)]; p, ok, out_ = i, True, []
            for sz in sizes:
                if capw(' '.join(w[0] for w in W[p:p + sz])) > 900 and sz > 1: ok = False
                out_.append([p, p + sz - 1]); p += sz
            if ok or k >= n: break
            k += 1
        caps += out_; i = j + 1
    return caps


def read_timeline(path):
    """the exported constants of a story's timeline.ts (JSON literals) -> dict"""
    out = {}
    for line in open(path, encoding='utf-8'):
        m = re.match(r'export const (\w+)(?::[^=]+)? = (.+);\s*$', line)
        if m and not m.group(2).startswith('('):
            try: out[m.group(1)] = json.loads(m.group(2))
            except ValueError: pass
    return out


def cap_spans(words, caps):
    """[(first, last, start, end)] in voice time; Video.tsx shows each from the frame nearest its start"""
    out = []
    for i, (a, b) in enumerate(caps):
        s = words[a][1]
        nxt = words[caps[i + 1][0]][1] if i + 1 < len(caps) else 1e9
        out.append((a, b, s, min(words[b][2] + 0.6, nxt)))
    return out


def ts(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'


def srt(words, caps):
    L = []
    for n, (a, b, s, e) in enumerate(cap_spans(words, caps), 1):
        L += [str(n), f'{ts(s)} --> {ts(e)}', ' '.join(w[0] for w in words[a:b + 1]), '']
    return '\n'.join(L)
