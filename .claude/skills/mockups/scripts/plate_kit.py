"""Draw Corporate Cyberspace's notched plates as CSS polygons."""
# Usage: python plate_kit.py docs/mockups/corporate-cyberspace/film-kit
# Prints the theme's generated :root lines: film, plastic, and each plate.
import math
import sys
from pathlib import Path
from typing import NamedTuple
from urllib.parse import quote

import numpy

ARC_STEPS = 3
LINE = 1.4


class Place(NamedTuple):
    """A coordinate: a share of the size, plus pixels."""

    share: float
    pixels: float


class Plate(NamedTuple):
    """An outline, clockwise from the top left."""

    corners: list[tuple[Place, Place]]
    radius: float
    size: tuple[int, int]
    fills: dict[str, float]
    lines: dict[str, float]


def start(pixels: float) -> Place:
    """Pixels from the left or top edge."""
    return Place(0, pixels)


def end(pixels: float) -> Place:
    """Pixels from the right or bottom edge."""
    return Place(1, -pixels)


def share(part: float, pixels: float = 0) -> Place:
    """A share of the way along."""
    return Place(part, pixels)


OUTSIDE = {"": 0.0}
PLATES = {
    "card": Plate(
        [(start(0), start(0)), (share(0.6), start(0)), (share(0.6), start(12)), (share(0.76), start(12)), (share(0.76), start(0)), (end(0), start(0)),
         (end(0), end(12)), (end(56), end(12)), (end(56), end(0)), (end(150), end(0)), (end(150), end(12)), (start(0), end(12))],
        7, (420, 300), OUTSIDE, OUTSIDE,
    ),
    "cap": Plate(
        [(start(0), start(0)), (share(0.6), start(0)), (share(0.6), start(12)), (share(0.76), start(12)), (share(0.76), start(0)), (end(0), start(0)),
         (end(0), end(0)), (start(0), end(0))],
        7, (420, 120), {"": 7}, {"": 7},
    ),
    "field": Plate(
        [(start(0), start(1)), (start(70), start(1)), (start(75), start(7)), (end(36), start(7)), (end(31), start(0)), (end(0), start(0)),
         (end(0), end(6)), (share(0.56), end(6)), (share(0.56, -6), end(0)), (start(73), end(0)), (start(66), end(11)), (start(52), end(11)), (start(47), end(6)), (start(0), end(6))],
        3, (360, 64), OUTSIDE, OUTSIDE,
    ),
    "tab-first": Plate(
        [(start(0), start(16)), (start(9), start(15)), (start(20), start(0)), (end(12), start(0)), (end(0), start(12)), (end(0), end(0)), (start(0), end(0))],
        4, (130, 48), OUTSIDE, OUTSIDE,
    ),
    "tab": Plate(
        [(start(0), start(12)), (start(12), start(0)), (end(12), start(0)), (end(0), start(12)), (end(0), end(0)), (start(0), end(0))],
        4, (130, 48), OUTSIDE, OUTSIDE,
    ),
    "tab-last": Plate(
        [(start(0), start(12)), (start(12), start(0)), (end(20), start(0)), (end(9), start(15)), (end(0), start(16)), (end(0), end(0)), (start(0), end(0))],
        4, (130, 48), OUTSIDE, OUTSIDE,
    ),
    "panel": Plate(
        [(start(30), start(0)), (end(0), start(0)), (end(0), end(0)), (start(0), end(0)), (start(0), start(14)), (start(30), start(14))],
        5, (400, 80), OUTSIDE, OUTSIDE,
    ),
    "key": Plate(
        [(start(17), start(0)), (end(0), start(0)), (end(0), end(0)), (start(0), end(0)), (start(0), start(10)), (start(13), start(10))],
        4, (140, 44), OUTSIDE, OUTSIDE,
    ),
    "dialog": Plate(
        [(start(66), start(0)), (end(0), start(0)), (end(0), end(40)), (end(64), end(40)), (end(87), end(0)), (start(36), end(0)), (start(0), end(48)), (start(0), start(46)), (start(31), start(46))],
        7, (560, 280), {"": 0.0, "film": 10}, {"": 0.0, "film-line": 10},
    ),
}


def rounded_corner(incoming: numpy.ndarray, outgoing: numpy.ndarray, radius: float, inset: float) -> list[numpy.ndarray]:
    """Offsets from a corner that round it off, moved inward."""
    room = 0.48 * min(numpy.linalg.norm(incoming), numpy.linalg.norm(outgoing))
    incoming, outgoing = incoming / numpy.linalg.norm(incoming), outgoing / numpy.linalg.norm(outgoing)
    inward_in, inward_out = numpy.array([-incoming[1], incoming[0]]), numpy.array([-outgoing[1], outgoing[0]])
    side = 1 if incoming[0] * outgoing[1] > incoming[1] * outgoing[0] else -1
    turn = math.acos(numpy.clip(incoming @ outgoing, -1, 1))
    cut = min(max(0.5, radius - side * inset) * math.tan(turn / 2), room)
    curve = cut / math.tan(turn / 2)
    middle = (inward_in + inward_out) / (1 + incoming @ outgoing) * inset - incoming * cut + inward_in * side * curve
    offsets = []
    for step in range(ARC_STEPS + 1):
        angle = side * turn * step / ARC_STEPS
        spin = numpy.array([[math.cos(angle), -math.sin(angle)], [math.sin(angle), math.cos(angle)]])
        offsets.append(middle + spin @ (-inward_in * side) * curve)
    return offsets


def css_length(place: Place, offset: float) -> str:
    """One coordinate as CSS."""
    pixels = round(place.pixels + offset, 1)
    if place.share == 0:
        return f"{pixels:g}px"
    percent = f"{place.share * 100:g}%"
    return f"calc({percent} {'-' if pixels < 0 else '+'} {abs(pixels):g}px)" if pixels else percent


def outline(plate: Plate, inset: float) -> list[str]:
    """The plate's outline as CSS points, moved inward."""
    width, height = plate.size
    flat = [numpy.array([across.share * width + across.pixels, down.share * height + down.pixels]) for across, down in plate.corners]
    points = []
    for place, (across, down) in enumerate(plate.corners):
        after = flat[(place + 1) % len(flat)]
        for offset in rounded_corner(flat[place] - flat[place - 1], after - flat[place], plate.radius, inset):
            points.append(f"{css_length(across, offset[0])} {css_length(down, offset[1])}")
    return points


def ring(plate: Plate, inset: float) -> str:
    """A thin line that follows the plate's outline."""
    outer, inner = outline(plate, inset), outline(plate, inset + LINE)
    return f"polygon(evenodd, {', '.join([*outer, outer[0], *inner, inner[0]])})"


def picture(path: Path) -> str:
    """An SVG drawing as a CSS url."""
    drawing = path.read_text(encoding="utf-8").replace("\n", "")
    return f"url(\"data:image/svg+xml,{quote(drawing, safe="/:=' ,;()")}\")"


def main() -> None:
    """Print every generated variable."""
    folder = Path(sys.argv[1])
    print(f"  --cc-film: {picture(folder / 'film.svg')};")
    print(f"  --cc-plastic: {picture(folder / 'plastic.svg')};")
    for name, plate in PLATES.items():
        for suffix, inset in plate.fills.items():
            print(f"  --cc-{'-'.join(filter(None, [name, suffix]))}: polygon({', '.join(outline(plate, inset))});")
        for suffix, inset in plate.lines.items():
            print(f"  --cc-{'-'.join(filter(None, [name, suffix or 'line']))}: {ring(plate, inset)};")


if __name__ == "__main__":
    main()
