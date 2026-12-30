"""Indiecraft's cut edges: accordion seams and drawn pieces."""
import math

import numpy
from PIL import Image

# Sheet pixels to component pixels.
SCALE = 0.62
CORNER = 26
# How far each drawn seam strays from its middle, along its length.
LEVEL = ((-12, 0), (60, 4), (130, -4), (210, 3), (300, -3), (380, 4), (470, -2), (560, 2), (640, -4), (720, 3), (812, -1))
UPRIGHT = ((-10, -5), (26, 3), (60, -5), (96, 6), (130, -3), (172, 1))
LEVEL_LENGTH, UPRIGHT_LENGTH = 800, 162
SPLITS = {"top": 90, "bottom": 80}
STEPS = 16
OUTLINE_STEPS = 36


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
