"""Print Proof's inked frames, rules, crop marks, and rolled ink as masks."""
# Usage: python press_kit.py <prefix>
import base64
import io
import sys
from urllib.parse import quote

import numpy
from PIL import Image
from scipy import ndimage

WEIGHT = 2
HAIRLINE = 1.5
CROP = 15
PILL = 9
AIM, ARM, SLICE = 5, 17, 18
INK_SCALE = 2
ROLL = (30, 128)
PATCH = 160
COVER = 0.86

INK = (
    "<filter id='i' filterUnits='userSpaceOnUse' x='0' y='0' width='100%' height='100%'>"
    "<feTurbulence type='fractalNoise' baseFrequency='1.3' seed='9' result='s'/>"
    "<feColorMatrix in='s' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -24 21.4' result='salt'/>"
    "<feMorphology in='SourceGraphic' operator='erode' radius='1.6' result='core'/>"
    "<feComposite in='SourceGraphic' in2='core' operator='out' result='edge'/>"
    "<feMerge result='keep'><feMergeNode in='salt'/><feMergeNode in='edge'/></feMerge>"
    "<feComposite in='SourceGraphic' in2='keep' operator='in'/>"
    "</filter>"
)


def svg(body: str, size: str = "") -> str:
    """An SVG data URL; without a size it fills the box."""
    document = f"<svg xmlns='http://www.w3.org/2000/svg'{size}>{body}</svg>"
    return 'url("data:image/svg+xml,' + quote(document, safe="/:=' ") + '")'


def solid(radius: float) -> str:
    """A solid fill with specks of paper inside."""
    return svg(f"{INK}<rect width='100%' height='100%' rx='{radius}' filter='url(#i)'/>")


def outline(radius: float) -> str:
    """A ruled outline, drawn inside the box."""
    shape = f"width='100%' height='100%' rx='{radius}'"
    return svg(f"<clipPath id='c'><rect {shape}/></clipPath><rect {shape} fill='none' stroke='#000' stroke-width='{2 * WEIGHT}' clip-path='url(#c)'/>")


def rule(*, vertical: bool) -> str:
    """An inked rule down the middle of the box."""
    ends = "x1='50%' x2='50%' y2='100%'" if vertical else "x2='100%' y1='50%' y2='50%'"
    return svg(f"<line {ends} stroke='#000' stroke-width='{WEIGHT}'/>")


def crop_marks() -> str:
    """A small cross outside each corner."""
    corners = []
    for across, sideways in (("0", 1), ("100%", -1)):
        for down, upright in (("0", 1), ("100%", -1)):
            cross = f"<path d='M0 {upright * CROP / 2}h{sideways * CROP}M{sideways * CROP / 2} 0v{upright * CROP}'/>"
            corners.append(f"<svg x='{across}' y='{down}' overflow='visible'>{cross}</svg>")
    return svg(f"<g stroke='#000' stroke-width='{HAIRLINE}'>{''.join(corners)}</g>")


def aim_marks() -> str:
    """Bold corner marks as a border image, for focus."""
    side, inset = 3 * SLICE, AIM / 2
    corner = f"<path d='M{inset} {ARM}V{inset}H{ARM}'/>"
    turns = "".join(f"<g transform='rotate({turn} {side / 2} {side / 2})'>{corner}</g>" for turn in (0, 90, 180, 270))
    return svg(f"<g fill='none' stroke='#000' stroke-width='{AIM}'>{turns}</g>", f" width='{side}' height='{side}'")


def ink_heights(size: tuple[int, int], layers: list[tuple[float, float]], seed: int) -> numpy.ndarray:
    """Seamless ink cover from 0 to 1: blots broken up by specks."""
    generator = numpy.random.default_rng(seed)
    shape = (size[1] * INK_SCALE, size[0] * INK_SCALE)
    total = numpy.zeros(shape)
    for spread, share in layers:
        noise = ndimage.gaussian_filter(generator.standard_normal(shape), spread * INK_SCALE, mode="wrap")
        total += share * noise / noise.std()
    return total.argsort(axis=None).argsort().reshape(shape) / total.size


def picture_url(cover: numpy.ndarray) -> str:
    """Ink cover as a white WebP data URL, with alpha."""
    pixels = numpy.full((*cover.shape, 4), 255, dtype=numpy.uint8)
    pixels[..., 3] = cover * 255
    buffer = io.BytesIO()
    Image.fromarray(pixels).save(buffer, "WEBP", lossless=True, method=6)
    return "url(data:image/webp;base64," + base64.b64encode(buffer.getvalue()).decode() + ")"


def roller_edge() -> str:
    """The rolling edge: full ink on the left, breaking up to none."""
    heights = ink_heights(ROLL, [(0.5, 0.6), (0.9, 1.2), (2.2, 1.0)], 3)
    place = numpy.linspace(0, 1, heights.shape[1])
    return picture_url(heights > place)


def main(prefix: str) -> None:
    """Print each mask as a custom property."""
    masks = {
        "frame": outline(0),
        "frame-solid": solid(0),
        "pill": outline(PILL),
        "pill-solid": solid(PILL),
        "rule-x": rule(vertical=False),
        "rule-y": rule(vertical=True),
        "crop": crop_marks(),
        "aim": aim_marks(),
        "ink-edge": roller_edge(),
        "ink-patch": picture_url(ink_heights((PATCH, PATCH), [(0.5, 0.8), (0.9, 1.0), (2.2, 0.8)], 5) < COVER),
    }
    for name, url in masks.items():
        print(f"  --{prefix}-{name}: {url};")


if __name__ == "__main__":
    main(sys.argv[1])
