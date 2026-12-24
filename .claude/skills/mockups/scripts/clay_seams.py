"""Indiecraft's cut edges: accordion seams and drawn pieces."""
import math
from pathlib import Path

import numpy
from PIL import Image

YELLOW = numpy.array([0xF9, 0xC3, 0x1F]) / 255
# Sheet pixels to component pixels.
SCALE = 0.62
CORNER = 26
# How far each drawn seam strays from its middle, along its length.
LEVEL = ((-12, 0), (60, 4), (130, -4), (210, 3), (300, -3), (380, 4), (470, -2), (560, 2), (640, -4), (720, 3), (812, -1))
UPRIGHT = ((-10, -5), (26, 3), (60, -5), (96, 6), (130, -3), (172, 1))
LEVEL_LENGTH, UPRIGHT_LENGTH = 800, 162
SPLITS = {"top": 64, "bottom": 85}
STEPS = 16
OUTLINE_STEPS = 36


def overlay(picture: Image.Image) -> Image.Image:
    """The see-through layer that turns flat yellow into the drawing."""
    drawn = numpy.asarray(picture.convert("RGB"), dtype=float) / 255
    darker = 1 - (drawn / YELLOW).clip(0, 1)
    lighter = ((drawn - YELLOW) / (1 - YELLOW)).clip(0, 1)
    cover = numpy.maximum(darker, lighter).max(axis=2, keepdims=True)
    safe_cover = numpy.maximum(cover, 1 / 255)
    colour = ((drawn - YELLOW * (1 - cover)) / safe_cover).clip(0, 1)
    colour = numpy.where(cover < 0.03, YELLOW, colour)
    cover = numpy.where(cover < 0.03, 0, cover)
    return Image.fromarray((numpy.dstack([colour, cover]) * 255).round().astype("uint8"), "RGBA")


def stray(seam: tuple[tuple[int, int], ...], length: int, share: float) -> float:
    """How far a seam strays partway along, in component pixels."""
    places, offsets = zip(*seam)
    return float(numpy.interp(share * length, places, offsets)) * SCALE


def corner(across: str, down: str, start: int) -> list[str]:
    """A rounded outer corner, drawn as a quarter turn."""
    middle_across = f"{CORNER}px" if across == "left" else f"100% - {CORNER}px"
    middle_down = f"{CORNER}px" if down == "top" else f"100% - {CORNER}px"
    turns = [math.radians(start + step * 15) for step in range(7)]
    return [f"calc({middle_across} + {CORNER * math.cos(turn):.1f}px) calc({middle_down} + {CORNER * math.sin(turn):.1f}px)" for turn in turns]


def upright_edge(edge: str) -> list[str]:
    """The joint between two lumps, from top to bottom."""
    shares = [step / STEPS for step in range(STEPS + 1)]
    return [f"calc({SPLITS[edge]}% + {stray(UPRIGHT, UPRIGHT_LENGTH, share):.1f}px) {share:.1%}" for share in shares]


def level_edge(edge: str, start: float, end: float) -> list[str]:
    """The joint between the two rows, from left to right."""
    base = "100% - 4px" if edge == "top" else "4px"
    shares = [start + (end - start) * step / STEPS for step in range(STEPS + 1)]
    return [f"{share:.1%} calc({base} + {stray(LEVEL, LEVEL_LENGTH, share):.1f}px)" for share in shares]


def outlines() -> dict[tuple[str, str], list[str]]:
    """The four lumps, clockwise from the top left."""
    top, bottom = (SPLITS[edge] / 100 for edge in ("top", "bottom"))
    return {
        ("top", "left"): corner("left", "top", 180) + upright_edge("top") + level_edge("top", 0, top)[::-1],
        ("top", "right"): corner("right", "top", 270) + level_edge("top", top, 1)[::-1] + upright_edge("top")[::-1],
        ("bottom", "left"): level_edge("bottom", 0, bottom) + upright_edge("bottom") + corner("left", "bottom", 90),
        ("bottom", "right"): level_edge("bottom", bottom, 1) + corner("right", "bottom", 0) + upright_edge("bottom")[::-1],
    }


def outline_rules() -> list[str]:
    """One cut-out rule per lump."""
    return [
        f'  .ic-fresh[data-edge="{edge}"] > .ic-pinch-{side} > .ic-skin::before {{ clip-path: polygon({", ".join(points)}); }}'
        for (edge, side), points in outlines().items()
    ]


def seam_pictures(kit: Path) -> dict[str, Image.Image]:
    """Both seams as see-through layers, by name."""
    sizes = {"level": (620, 56), "upright": (60, 125)}
    return {
        name: overlay(Image.open(kit / f"seam-{name}.png").convert("RGB").resize(size, Image.Resampling.LANCZOS))
        for name, size in sizes.items()
    }


def outline(picture: Image.Image) -> str:
    """The drawing's edge as a clip path, along its top and back."""
    solid = numpy.asarray(picture)[..., 3] > 128
    height, width = solid.shape
    filled = numpy.flatnonzero(solid.any(axis=0))
    # Closer steps at both ends, where the edge turns fastest.
    places = (1 - numpy.cos(numpy.linspace(0, numpy.pi, OUTLINE_STEPS))) / 2
    top, bottom = [], []
    for column in numpy.unique((filled[0] + places * (filled[-1] - filled[0])).astype(int)):
        rows = numpy.flatnonzero(solid[:, column])
        across = (column + 0.5) / width
        top.append(f"{across:.1%} {rows[0] / height:.1%}")
        bottom.append(f"{across:.1%} {(rows[-1] + 1) / height:.1%}")
    return f"polygon({', '.join(top + bottom[::-1])})"


def strip_outline(width: int, cap: int) -> str:
    """A thin roll with rounded ends; its middle repeats without a join."""
    turns = numpy.linspace(0, numpy.pi / 2, 7)[:-1]
    end = 5 * (1 - numpy.cos(turns))
    middle = numpy.linspace(10, width - 7, 44)
    # The left end leaves room for the shadow.
    places = numpy.concatenate([5 + end, middle, width - 2 - end[::-1]])
    ends = numpy.concatenate([numpy.sin(turns), numpy.ones(44), numpy.sin(turns)[::-1]])
    wave = 2 * numpy.pi * (places - cap) / (width - 2 * cap)
    centre = 6.8 + 0.5 * numpy.sin(wave) + 0.3 * numpy.sin(3 * wave + 1)
    half = (5 + 0.5 * numpy.sin(2 * wave + 2) + 0.4 * numpy.sin(5 * wave)) * ends
    edge = [*zip(places, centre - half), *zip(places[::-1], (centre + half)[::-1])]
    return "M" + "L".join(f"{across:.1f} {down:.1f}" for across, down in edge) + "Z"
