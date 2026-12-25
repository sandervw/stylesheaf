"""Print Mission School's torn edges and paper grain as tiles."""
# Usage: python paper_kit.py <kit folder>
# The folder holds texture.jpg and strips.jpg.
import base64
import io
import sys
from pathlib import Path
from urllib.parse import quote

import numpy
from PIL import Image
from scipy import ndimage

PERIOD = 640
FADE = 60
DEPTH = 20
DETAIL = 0.18
RIM = "#f7eadb"
SHADE = "#261400"
RIM_DASHES = "31 2 58 3 17 1 74 4 43 2 9 3"
GRAIN = 512
GRAIN_FADE = 56
GRAIN_CORNER = (430, 400)
GRAIN_GAIN = 1.5


def load_grey(path: Path) -> numpy.ndarray:
    """Read an image as grey levels from 0 to 1."""
    return numpy.asarray(Image.open(path).convert("L"), dtype=numpy.float64) / 255


def crossfade(image: numpy.ndarray, period: int, fade: int) -> numpy.ndarray:
    """Make the first axis repeat, keeping grain contrast in the fade."""
    weight = numpy.sqrt(numpy.linspace(0, 1, fade)).reshape(-1, *[1] * (image.ndim - 1))
    tile = image[:period].copy()
    tile[:fade] = tile[:fade] * weight + image[period : period + fade] * weight[::-1]
    return tile


def tear_line(grey: numpy.ndarray, row: int, *, flip: bool) -> numpy.ndarray:
    """A strip edge's height per column, from 0 to 1, seamless."""
    band = grey[row - 26 : row + 34, 50 : 50 + PERIOD + FADE]
    paper = ndimage.binary_opening((band[::-1] if flip else band) > 0.42, numpy.ones((2, 2)))
    height = ndimage.median_filter(paper.shape[0] - numpy.argmin(paper[::-1], axis=0), 3).astype(float)
    ramp = numpy.linspace(0, 1, FADE)
    line = height[:PERIOD].copy()
    line[:FADE] = line[:FADE] * ramp + height[PERIOD:] * (1 - ramp)
    return (line - line.min()) / (line.max() - line.min())


def tear_lines(grey: numpy.ndarray) -> dict[str, numpy.ndarray]:
    """One tear for each side, from different paper strips."""
    rows = (grey[:, 100:-100] > 0.4).mean(axis=1) > 0.5
    edges = numpy.flatnonzero(numpy.diff(rows.astype(int))) + 1
    tops, bottoms = edges[::2], edges[1::2]
    return {
        "top": tear_line(grey, tops[0], flip=False),
        "bottom": tear_line(grey, bottoms[2], flip=True),
        "left": tear_line(grey, tops[3], flip=False),
        "right": tear_line(grey, bottoms[4], flip=True),
    }


def simplify(points: numpy.ndarray) -> numpy.ndarray:
    """Drop points that sit within DETAIL of a straight line."""
    if len(points) < 3:
        return points
    first, last = points[0], points[-1]
    miss = numpy.abs(numpy.interp(points[:, 0], [first[0], last[0]], [first[1], last[1]]) - points[:, 1])
    worst = int(miss.argmax())
    if miss[worst] <= DETAIL:
        return numpy.array([first, last])
    return numpy.vstack([simplify(points[: worst + 1])[:-1], simplify(points[worst:])])


def tear_points(line: numpy.ndarray) -> numpy.ndarray:
    """The tear as few points, along and across its tile."""
    across = line * (DEPTH - 2) + 1
    return simplify(numpy.column_stack([numpy.arange(PERIOD + 1), numpy.append(across, across[0])]))


def svg_tile(side: str, body: str) -> str:
    """An SVG tile: one tear deep, plus half a tear outside."""
    outward = -DEPTH // 2 if side in ("top", "left") else 0
    deep = DEPTH * 3 // 2
    box = f"0 {outward} {PERIOD} {deep}" if side in ("top", "bottom") else f"{outward} 0 {deep} {PERIOD}"
    width, height = box.split()[2:]
    document = f"<svg xmlns='http://www.w3.org/2000/svg' width='{width}' height='{height}' viewBox='{box}' preserveAspectRatio='none'>{body}</svg>"
    return 'url("data:image/svg+xml,' + quote(document, safe="/:=' ") + '")'


def tear_path(side: str, line: numpy.ndarray) -> str:
    """The tear as SVG path points, turned to face its side."""
    points = tear_points(line)
    if side in ("bottom", "right"):
        points[:, 1] = DEPTH - points[:, 1]
    if side in ("left", "right"):
        points = points[:, ::-1]
    return "M" + " ".join(f"{across:.1f} {down:.1f}".replace(".0", "") for across, down in points)


def cut_tile(side: str, line: numpy.ndarray) -> str:
    """The paper outside the tear; a clear outer rim stops wrapped hairlines."""
    outside = {"top": "V-6H0Z", "bottom": "V26H0Z", "left": "H-6V0Z", "right": "H26V0Z"}[side]
    return svg_tile(side, f"<path d='{tear_path(side, line)}{outside}'/>")


def cast_tile(side: str, line: numpy.ndarray) -> str:
    """What casts the shadow: everything inside the tear."""
    inside = {"bottom": "V0H0Z", "left": "H20V0Z", "right": "H0V0Z"}[side]
    return svg_tile(side, f"<path fill='{SHADE}' d='{tear_path(side, line)}{inside}'/>")


def rim_tile(line: numpy.ndarray) -> str:
    """Pale torn fibres along the top edge, broken up."""
    even = f"<path id='t' d='{tear_path('top', line)}' fill='none' vector-effect='non-scaling-stroke' stroke='{RIM}' stroke-width='3' stroke-opacity='.5'/>"
    return svg_tile("top", f"{even}<use href='#t' stroke-dasharray='{RIM_DASHES}'/>")


def image_url(image: Image.Image, **options: int) -> str:
    """An image as a WebP data URL."""
    buffer = io.BytesIO()
    image.save(buffer, "WEBP", method=6, **options)
    return "url(data:image/webp;base64," + base64.b64encode(buffer.getvalue()).decode() + ")"


def grain_tile(path: Path) -> str:
    """The photo's fine fibres, folds removed, as grey for soft-light."""
    top, left = GRAIN_CORNER
    size = GRAIN + GRAIN_FADE
    photo = load_grey(path)[top : top + size, left : left + size]
    grain = numpy.clip(photo / ndimage.gaussian_filter(photo, 9) - 1, -0.06, 0.05)
    grain = crossfade(crossfade(grain, GRAIN, GRAIN_FADE).T, GRAIN, GRAIN_FADE).T
    grain -= grain.mean()
    limit = 2.4 * grain.std()
    level = 0.5 + numpy.clip(grain, -limit, limit) * GRAIN_GAIN
    return image_url(Image.fromarray((level * 255).round().astype(numpy.uint8), "L"), quality=45)


def main() -> None:
    """Print each tile as a custom property."""
    folder = Path(sys.argv[1])
    lines = tear_lines(load_grey(folder / "strips.jpg"))
    for side, line in lines.items():
        print(f"  --ms-cut-{side}: {cut_tile(side, line)};")
    for side in ("bottom", "left", "right"):
        print(f"  --ms-cast-{side}: {cast_tile(side, lines[side])};")
    print(f"  --ms-rim: {rim_tile(lines['top'])};")
    print(f"  --ms-grain: {grain_tile(folder / 'texture.jpg')};")


main()
