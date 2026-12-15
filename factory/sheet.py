"""contact sheets: a labelled grid of frames"""
from PIL import Image, ImageDraw, ImageFont


def font(n):
    for p in ['/System/Library/Fonts/Supplemental/Arial Bold.ttf', '/System/Library/Fonts/Helvetica.ttc', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']:
        try:
            return ImageFont.truetype(p, n)
        except OSError:
            pass
    return ImageFont.load_default()


def sheet(items, out, cols=6, w=270, title=''):
    """items: [(image path or PIL image, label)] -> a JPEG grid with the label over each cell"""
    h = int(w * 16 / 9); top = 44 if title else 0
    rows = (len(items) + cols - 1) // cols
    S = Image.new('RGB', (cols * w, rows * h + top), (24, 24, 28)); d = ImageDraw.Draw(S); f = font(15)
    if title:
        d.text((10, 10), title, fill=(255, 255, 255), font=font(22))
    for k, (im, lab) in enumerate(items):
        i = (Image.open(im) if not isinstance(im, Image.Image) else im).convert('RGB').resize((w, h))
        x, y = (k % cols) * w, (k // cols) * h + top
        S.paste(i, (x, y)); d.rectangle([x, y, x + w, y + 22], fill=(0, 0, 0)); d.text((x + 5, y + 3), lab, fill=(255, 230, 0), font=f)
    S.save(out, quality=88)
    return out
