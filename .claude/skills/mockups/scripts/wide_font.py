"""Cut Corporate Cyberspace's two wide lettering fonts from Saira."""
# Usage: python wide_font.py <saira.woff2> <lettering.css>
# The Open Font License asks changed fonts to take a new name.
import base64
import io
import sys
from pathlib import Path
from typing import NamedTuple

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

FAMILY = "Filmblock"
NAME_IDS = {1, 3, 4, 6, 16}
UNUSED_TABLES = ("GPOS", "GSUB", "GDEF", "HVAR", "STAT", "fpgm", "prep", "cvt ", "gasp")
# Tails below this line move up, so lines sit close.
TAIL_LINE = -70
DEEP_TAIL = -120
TAIL_LIFT = 62


class Cut(NamedTuple):
    """A weight, how far it is widened, and its side gaps."""

    weight: int
    stretch: float
    gap: int


CUTS = (Cut(200, 1.25, 24), Cut(900, 1.15, 12))


def redraw(font: TTFont, cut: Cut) -> None:
    """Widen each letter, lift its tail, and close its gaps."""
    letters = font["glyf"]
    for name in font.getGlyphOrder():
        widen(letters[name], cut.stretch)
    for name in font.getGlyphOrder():
        letters[name].recalcBounds(letters)
    for name in font.getGlyphOrder():
        close_gaps(font, name, cut)


def widen(letter: object, stretch: float) -> None:
    """Stretch one letter sideways, and lift a deep tail."""
    if letter.isComposite():
        for component in letter.components:
            component.x = round(component.x * stretch)
    elif letter.numberOfContours > 0:
        letter.coordinates.scale((stretch, 1))
        letter.coordinates.toInt()
        if min(height for _, height in letter.coordinates) < DEEP_TAIL:
            lift_tail(letter)


def close_gaps(font: TTFont, name: str, cut: Cut) -> None:
    """Give one letter the cut's side gaps."""
    letters, widths = font["glyf"], font["hmtx"]
    letter, (width, side) = letters[name], widths[name]
    if letter.numberOfContours > 0:
        letter.coordinates.translate((cut.gap - letter.xMin, 0))
        letter.recalcBounds(letters)
        widths[name] = (letter.xMax + cut.gap, cut.gap)
    else:
        widths[name] = (round(width * cut.stretch), round(side * cut.stretch))


def lift_tail(letter: object) -> None:
    """Move a letter's tail up."""
    for place, (across, height) in enumerate(letter.coordinates):
        if height < TAIL_LINE:
            letter.coordinates[place] = (across, height + TAIL_LIFT)


def cut_font(source: str, cut: Cut) -> bytes:
    """One finished cut as WOFF2."""
    font = instantiateVariableFont(TTFont(source), {"wght": cut.weight})
    redraw(font, cut)
    for table in UNUSED_TABLES:
        if table in font:
            del font[table]
    for record in font["name"].names:
        if record.nameID in NAME_IDS:
            record.string = f"{FAMILY}-{cut.weight}"
    font.flavor = "woff2"
    finished = io.BytesIO()
    font.save(finished)
    return finished.getvalue()


def main(source: str, stylesheet: Path) -> None:
    """Write both cuts into the lettering's stylesheet."""
    faces = [f"/* Generated: wide_font.py, in the mockups skill. {FAMILY} is Saira, widened (Open Font License). */"]
    for cut in CUTS:
        encoded = base64.b64encode(cut_font(source, cut)).decode()
        faces.append(f'@font-face {{\n  font-family: {FAMILY};\n  font-weight: {cut.weight};\n  font-display: swap;\n  src: url(data:font/woff2;base64,{encoded}) format("woff2");\n}}')
    stylesheet.write_text("\n".join(faces) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main(sys.argv[1], Path(sys.argv[2]))
