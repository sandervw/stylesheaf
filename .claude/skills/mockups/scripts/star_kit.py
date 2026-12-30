"""Scatter Googie Kitsch's stars into tiles that never line up."""
# Usage: python star_kit.py registry/googie-kitsch/theme.css
import math
import pathlib
import random
import re
import sys
from typing import NamedTuple
from urllib.parse import quote

INKS = {"cream": "#f8e7c2", "gold": "#f5bd2b", "coral": "#ee6352", "mint": "#5fccba"}


class Star(NamedTuple):
    """A star's arm reaches, clockwise from the top, and its waist."""

    arms: tuple[float, ...]
    waist: float


TWINKLE = Star((1.0, 0.72, 1.0, 0.72), 0.17)
BURST = Star((1.0, 0.44, 0.76, 0.44, 1.0, 0.44, 0.76, 0.44), 0.13)


class Tile(NamedTuple):
    """One repeating patch of sky."""

    width: int
    height: int
    dots: int
    twinkles: int
    seed: int


TILES = {"near": Tile(523, 397, 52, 20, 5), "far": Tile(307, 239, 26, 4, 11)}
PRINT_LAYERS = {"grain": (".9 .7", ".3 .1 0 0 -.16"), "mottle": (".025", ".12 0 0 0 -.035")}


def star_path(centre: tuple[float, float], reach: float, star: Star) -> str:
    """The star as a closed path."""
    corners = []
    for place in range(len(star.arms) * 2):
        angle = math.pi * place / len(star.arms) - math.pi / 2
        radius = reach * (star.waist if place % 2 else star.arms[place // 2])
        corners.append(f"{centre[0] + radius * math.cos(angle):.1f} {centre[1] + radius * math.sin(angle):.1f}")
    return f"M{'L'.join(corners)}Z"


def scattered(tile: Tile, count: int, gap: float, taken: list[tuple[float, float]]) -> list[tuple[float, float]]:
    """Random spots at least `gap` from every other one."""
    chooser, spots = random.Random(tile.seed + count), []
    while len(spots) < count:
        spot = (chooser.uniform(18, tile.width - 18), chooser.uniform(18, tile.height - 18))
        if all(math.dist(spot, other) > gap for other in [*taken, *spots]):
            spots.append(spot)
    return spots


def tile_svg(tile: Tile) -> str:
    """One patch: pinpricks, soft dots, and coloured twinkles."""
    chooser, marks = random.Random(tile.seed), []
    twinkles = scattered(tile, tile.twinkles, 58, [])
    for spot in twinkles:
        ink = chooser.choices(list(INKS), (4, 4, 2, 2))[0]
        star = star_path(spot, chooser.uniform(6, 17), chooser.choice((TWINKLE, TWINKLE, BURST)))
        marks.append(f"<path fill='{INKS[ink]}' d='{star}'/>")
    for across, down in scattered(tile, tile.dots, 15, twinkles):
        ink = chooser.choices(list(INKS), (12, 1, 1, 1))[0]
        shade = f" opacity='{chooser.uniform(0.75, 1):.2f}'"
        marks.append(f"<circle cx='{across:.1f}' cy='{down:.1f}' r='{chooser.uniform(0.8, 2.5):.1f}' fill='{INKS[ink]}'{shade}/>")
    return f"<svg xmlns='http://www.w3.org/2000/svg' width='{tile.width}' height='{tile.height}'>{''.join(marks)}</svg>"


def grain_svg() -> str:
    """Uneven ink: fine paper grain over soft blotches."""
    side = "width='260' height='260'"
    layers = [
        f"<filter id='{name}' x='0' y='0' width='1' height='1'>"
        f"<feTurbulence type='fractalNoise' baseFrequency='{size}' numOctaves='3' stitchTiles='stitch'/>"
        f"<feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 {strength}'/></filter><rect {side} filter='url(#{name})'/>"
        for name, (size, strength) in PRINT_LAYERS.items()
    ]
    return f"<svg xmlns='http://www.w3.org/2000/svg' {side}>{''.join(layers)}</svg>"


def burst_svg(ink: str) -> str:
    """One big star with eight long arms."""
    return f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='-50 -50 100 100'><path fill='{INKS[ink]}' d='{star_path((0, 0), 49, BURST)}'/></svg>"


def main(theme: pathlib.Path) -> None:
    """Write every tile and burst into the theme's marked block."""
    pictures = {name: tile_svg(tile) for name, tile in TILES.items()} | {f"burst-{ink}": burst_svg(ink) for ink in INKS} | {"grain": grain_svg()}
    lines = [f"  --gk-{name}: url(\"data:image/svg+xml,{quote(picture, safe=chr(32) + chr(39) + '=/:,.()-')}\");" for name, picture in pictures.items()]
    text = theme.read_text(encoding="utf-8")
    block = ":root {\n" + "\n".join(lines) + "\n}"
    written, count = re.subn(r"(?<=/\* Generated: star_kit\.py, in the mockups skill\. \*/\n):root \{.*?\n\}", lambda _: block, text, count=1, flags=re.DOTALL)
    if count != 1:
        sys.exit(f"No star block in {theme}")
    theme.write_text(written, encoding="utf-8", newline="\n")


main(pathlib.Path(sys.argv[1]))
