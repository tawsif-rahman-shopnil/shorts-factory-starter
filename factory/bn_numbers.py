"""Bengali reading of numbers, for caption timing: how long does the voice take to say "1945", "8টা", "3,000-এরও"?

spell(token) -> the Bengali words the voice most likely says (Kolkata standard readings), e.g.
  '1945' -> 'উনিশশো পঁয়তাল্লিশ', '2009' -> 'দুই হাজার নয়', '8টা' -> 'আটটা', '1,500-এরও' -> 'এক হাজার পাঁচশো এরও',
  '28,000' -> 'আঠাশ হাজার', '100,000' -> 'এক লাখ', '2.5' -> 'দুই দশমিক পাঁচ', '50%' -> 'পঞ্চাশ শতাংশ', 'CO2' -> letters + 'টু'.
The aligner counts syllables of the spelled words with its Bengali syllable counter, so any number, year or time works
(the old NUM table only knew the Yamaguchi numbers)."""
import re

BN_DIGITS = str.maketrans('০১২৩৪৫৬৭৮৯', '0123456789')
U100 = ('শূন্য এক দুই তিন চার পাঁচ ছয় সাত আট নয় দশ এগারো বারো তেরো চোদ্দ পনেরো ষোলো সতেরো আঠারো উনিশ কুড়ি '
        'একুশ বাইশ তেইশ চব্বিশ পঁচিশ ছাব্বিশ সাতাশ আঠাশ ঊনত্রিশ তিরিশ একত্রিশ বত্রিশ তেত্রিশ চৌত্রিশ পঁয়ত্রিশ ছত্রিশ '
        'সাঁইত্রিশ আটত্রিশ ঊনচল্লিশ চল্লিশ একচল্লিশ বিয়াল্লিশ তেতাল্লিশ চুয়াল্লিশ পঁয়তাল্লিশ ছেচল্লিশ সাতচল্লিশ আটচল্লিশ '
        'ঊনপঞ্চাশ পঞ্চাশ একান্ন বাহান্ন তিপ্পান্ন চুয়ান্ন পঞ্চান্ন ছাপ্পান্ন সাতান্ন আটান্ন ঊনষাট ষাট একষট্টি বাষট্টি তেষট্টি '
        'চৌষট্টি পঁয়ষট্টি ছেষট্টি সাতষট্টি আটষট্টি ঊনসত্তর সত্তর একাত্তর বাহাত্তর তিয়াত্তর চুয়াত্তর পঁচাত্তর ছিয়াত্তর সাতাত্তর '
        'আটাত্তর ঊনআশি আশি একাশি বিরাশি তিরাশি চুরাশি পঁচাশি ছিয়াশি সাতাশি অষ্টআশি ঊননব্বই নব্বই একানব্বই বিরানব্বই '
        'তিরানব্বই চুরানব্বই পঁচানব্বই ছিয়ানব্বই সাতানব্বই আটানব্বই নিরানব্বই').split()
assert len(U100) == 100
HUNDRED = {1: 'একশো', 2: 'দুশো'}
LETTER = {c: 'এ বি সি ডি ই এফ জি এইচ আই জে কে এল এম এন ও পি কিউ আর এস টি ইউ ভি ডাবলিউ এক্স ওয়াই জেড'.split()[i]
          for i, c in enumerate('ABCDEFGHIJKLMNOPQRSTUVWXYZ')}


def _hundreds(n):
    return HUNDRED.get(n, U100[n] + 'শো')


def say_int(n):
    """integer -> Bengali words (Indian grouping: হাজার, লাখ, কোটি)"""
    if n < 100:
        return U100[n]
    out = []
    for size, word in ((10 ** 7, 'কোটি'), (10 ** 5, 'লাখ'), (1000, 'হাজার')):
        if n >= size:
            out += [say_int(n // size), word]
            n %= size
    if n >= 100:
        out.append(_hundreds(n // 100))
        n %= 100
    if n:
        out.append(U100[n])
    return ' '.join(out)


def say_year(n):
    """1100-1999 are read as pairs (উনিশশো পঁয়তাল্লিশ); 2000-2099 as দুই হাজার ..."""
    if 1100 <= n <= 1999:
        hi, lo = divmod(n, 100)
        return U100[hi] + 'শো' + (' ' + U100[lo] if lo else '')
    return say_int(n)


def spell(tok):
    """the Bengali words for a token that contains digits; '' when it has none"""
    t = tok.translate(BN_DIGITS)
    t = re.sub(r'["“”‘’,.?!…।:;()]+$', '', re.sub(r'^["“”‘’(]+', '', t))
    if not re.search(r'\d', t):
        return ''
    out = []
    for part in re.findall(r'[A-Za-z]+|\d[\d,]*(?:\.\d+)?%?|[^\sA-Za-z\d,.%-]+', t):
        if re.fullmatch(r'[A-Za-z]+', part):
            if part.isupper() and len(part) <= 5:
                out += [LETTER[c] for c in part]          # CO2 -> সি ও টু ...
            else:
                out.append(part)                          # an English word: counted by the English syllable rule
        elif part[0].isdigit():
            pct = part.endswith('%')
            p = part.rstrip('%')
            if '.' in p:
                a, b = p.split('.', 1)
                out += [say_int(int(a.replace(',', '') or 0)), 'দশমিক'] + [U100[int(d)] for d in b]
            else:
                n = int(p.replace(',', ''))
                plain = ',' not in p
                out.append(say_year(n) if plain and len(p) == 4 and 1100 <= n <= 2099 else say_int(n))
            if pct:
                out.append('শতাংশ')
        else:
            out.append(part)                              # Bengali suffix glued to the number: টা, টি, জন, এর ...
    m = re.match(r'([A-Z]+)2(?!\d)', t)                   # CO2: an English chemical name, the 2 is read in English
    if m:
        out[len(m.group(1))] = 'টু'
    return ' '.join(out)


if __name__ == '__main__':
    import sys
    for a in sys.argv[1:] or ['6', '1945.', '8টা', '15', '3', '9', '2009', '93', '1,500-এরও', '28,000', '100,000', '1950-এর', '2.5', 'CO2-এর', '10টা।']:
        print(f'{a:>12} -> {spell(a)}')
