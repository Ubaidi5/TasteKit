#!/usr/bin/env python3
"""Smaller copies of the card previews (previews/<dir>.jpg, 1080 x 2400), for srcset on the gallery index.

    python3 scripts/preview-variants.py                      every previews/*.jpg
    python3 scripts/preview-variants.py safar hero-lab       only these
    python3 scripts/preview-variants.py --top hero-lab,...   a 16:10 crop of the top instead (the labs carousel)

Writes, next to each <dir>.jpg (which stays as the fallback):
    <dir>-540.webp, <dir>-1080.webp          the whole still, for the site cards (hover scrolls through it)
    <dir>-top-480.webp, <dir>-top-960.webp   instead, for the --top dirs: the first screen only (labs carousel)
build-previews.mjs runs this after each shoot. Needs Pillow with WebP (python3 -c "import PIL").
"""
import sys
from pathlib import Path

from PIL import Image

PREVIEWS = Path(__file__).resolve().parent.parent / "previews"
FULL = (540, 1080)
TOP = (480, 960)
TOP_RATIO = 10 / 16  # the card frames are 16:10
QUALITY = 72


def save(img, path):
    img.save(path, "WEBP", quality=QUALITY, method=6)
    return path.stat().st_size


def main(argv):
    top = set()
    if "--top" in argv:
        i = argv.index("--top")
        top = {d for d in argv[i + 1].split(",") if d}
        argv = argv[:i] + argv[i + 2:]
    dirs = argv or sorted(p.stem for p in PREVIEWS.glob("*.jpg"))
    for d in dirs:
        src = PREVIEWS / f"{d}.jpg"
        if not src.exists():
            print(f"{d}: no {src.name}, skipped", file=sys.stderr)
            continue
        im = Image.open(src).convert("RGB")
        sizes = []
        if d not in top:
            for w in FULL:
                sizes.append(save(im.resize((w, round(im.height * w / im.width)), Image.LANCZOS), PREVIEWS / f"{d}-{w}.webp"))
        else:
            crop = im.crop((0, 0, im.width, round(im.width * TOP_RATIO)))
            for w in TOP:
                sizes.append(save(crop.resize((w, round(w * TOP_RATIO)), Image.LANCZOS), PREVIEWS / f"{d}-top-{w}.webp"))
        print(f"{d:<20} " + " ".join(f"{s / 1024:4.0f} KB" for s in sizes))


if __name__ == "__main__":
    main(sys.argv[1:])
