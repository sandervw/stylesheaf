"""Shrink slice_art.mjs screenshots into the home page's WebP pictures."""
# Usage: python slice_art.py <folder> <library> "site/app/(home)/slices"
import sys
from pathlib import Path

from PIL import Image

# Each picture: its name, its screenshot, width in pixels, WebP quality.
PICTURES = [
    ("scene", "scene", 1760, 60),
    ("scene-small", "scene", 960, 50),
    ("plate", "plate", 1440, 72),
    ("label", "label", 680, 78),
]

screenshots, library, slices = sys.argv[1:]
out_folder = Path(slices) / library
out_folder.mkdir(parents=True, exist_ok=True)
for name, region, width, quality in PICTURES:
    image = Image.open(Path(screenshots) / f"{library}-{region}.png")
    picture = out_folder / f"{name}.webp"
    image.resize((width, round(image.height * width / image.width)), Image.LANCZOS).save(picture, quality=quality, method=6)
    print(picture, f"{picture.stat().st_size // 1024}KB")
