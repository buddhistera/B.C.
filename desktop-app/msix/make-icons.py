#!/usr/bin/env python3
"""MSIX icons (desktop-app/msix/Assets) සහ Store logo — icon-512x512.png වෙතින් සාදයි.
ධාවනය:  python3 desktop-app/msix/make-icons.py      (අවශ්‍ය: pip install pillow)"""
from pathlib import Path
from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
SRC = Image.open(HERE.parents[1] / 'icon-512x512.png').convert('RGBA')
OUT, STORE = HERE / 'Assets', HERE / 'store'
OUT.mkdir(exist_ok=True); STORE.mkdir(exist_ok=True)
for f in OUT.glob('*.png'):
    f.unlink()

# කොඩි වළල්ල දිගේ කපා පිටත පසුබිම විනිවිද පෙනෙන ලෙස සකසයි
CX, CY, R = 255, 255.5, 226.5
SS = 8
mask = Image.new('L', (512 * SS, 512 * SS), 0)
ImageDraw.Draw(mask).ellipse([(CX - R) * SS, (CY - R) * SS, (CX + R) * SS, (CY + R) * SS], fill=255)
ROUND = SRC.copy()
ROUND.putalpha(mask.resize((512, 512), Image.LANCZOS))
ROUND = ROUND.crop((round(CX - R), round(CY - R), round(CX + R), round(CY + R)))


def tile(w, h, share):
    """w×h විනිවිද පෙනෙන පසුබිමක් මැද, උසින් share කොටසක් ගන්නා ලාංඡනය"""
    d = max(1, round(min(w, h) * share))
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    im.alpha_composite(ROUND.resize((d, d), Image.LANCZOS), ((w - d) // 2, (h - d) // 2))
    return im


def px(n, scale):
    return int(n * scale / 100 + 0.5)


# (නම, පළල, උස, ලාංඡනයේ කොටස, scale) — Square310 මුල් රූපය 512px නිසා scale-200 දක්වා පමණි
for name, w, h, share, scales in [
    ('Square44x44Logo', 44, 44, 1.0, (100, 125, 150, 200, 400)),
    ('Square71x71Logo', 71, 71, 0.80, (100, 125, 150, 200, 400)),
    ('Square150x150Logo', 150, 150, 0.72, (100, 125, 150, 200, 400)),
    ('Wide310x150Logo', 310, 150, 0.72, (100, 125, 150, 200, 400)),
    ('Square310x310Logo', 310, 310, 0.72, (100, 125, 150, 200)),
    ('StoreLogo', 50, 50, 1.0, (100, 125, 150, 200, 400)),
]:
    for s in scales:
        tile(px(w, s), px(h, s), share).save(OUT / f'{name}.scale-{s}.png', optimize=True)

# Taskbar / Start / Explorer: unplated = අයිකනය පිටුපස වර්ණ කොටුවක් නැත (අඳුරු සහ ලා තේමා)
for n in (16, 20, 24, 30, 32, 36, 40, 48, 60, 64, 72, 80, 96, 256):
    im = tile(n, n, 1.0)
    for alt in ('', '_altform-unplated', '_altform-lightunplated'):
        im.save(OUT / f'Square44x44Logo.targetsize-{n}{alt}.png', optimize=True)

# Partner Center → Store listing → 1:1 App tile icon
SRC.convert('RGB').resize((300, 300), Image.LANCZOS).save(STORE / 'app-tile-icon-300x300.png', optimize=True)
print(len(list(OUT.glob('*.png'))), 'icons')
