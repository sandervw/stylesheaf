"""Cut Wacky Pomo's display font from Fredoka: taller capitals, a heavier bold."""
# Usage: python pomo_font.py <fredoka variable .woff2> <display.css>
# The Open Font License asks changed fonts to take a new name.
import base64
import io
import string
import sys
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

FAMILY = "Pomo Display"
NAME_IDS = {1, 3, 4, 6, 16}
CAPITAL_LIFT = 1.10
WIDTH = 90
# How far the bold goes past Fredoka's boldest, per weight step.
BOLD_PUSH = 0.5


def instance(source: str, weight: int) -> TTFont:
    """Fredoka pinned at one weight and a slightly narrow width."""
    return instantiateVariableFont(TTFont(source), {"wght": weight, "wdth": WIDTH})


def push_bold(bold: TTFont, lighter: TTFont) -> None:
    """Move every outline point and advance further along the bold's weight step."""
    for name in bold.getGlyphOrder():
        heavy, light = bold["glyf"][name], lighter["glyf"][name]
        if heavy.numberOfContours > 0 and len(heavy.coordinates) == len(light.coordinates):
            heavy.coordinates = type(heavy.coordinates)(
                (round(across + (across - light_across) * BOLD_PUSH), round(height + (height - light_height) * BOLD_PUSH))
                for (across, height), (light_across, light_height) in zip(heavy.coordinates, light.coordinates)
            )
        width, side = bold["hmtx"][name]
        light_width, light_side = lighter["hmtx"][name]
        bold["hmtx"][name] = (round(width + (width - light_width) * BOLD_PUSH), round(side + (side - light_side) * BOLD_PUSH))


def lift_capitals(font: TTFont) -> None:
    """Stretch each capital up from the baseline."""
    cmap = font.getBestCmap()
    letters = font["glyf"]
    for capital in string.ascii_uppercase:
        letter = letters[cmap[ord(capital)]]
        if letter.numberOfContours > 0:
            letter.coordinates.scale((1, CAPITAL_LIFT))
            letter.coordinates.toInt()
    for name in font.getGlyphOrder():
        letters[name].recalcBounds(letters)


def finish(font: TTFont, weight: int) -> str:
    """One finished weight, renamed, as base64 WOFF2."""
    lift_capitals(font)
    for record in font["name"].names:
        if record.nameID in NAME_IDS:
            record.string = f"{FAMILY} {weight}"
    font.flavor = "woff2"
    finished = io.BytesIO()
    font.save(finished)
    return base64.b64encode(finished.getvalue()).decode()


def main(source: str, stylesheet: Path) -> None:
    """Write the label weight and the pushed bold into the display stylesheet."""
    bold = instance(source, 700)
    push_bold(bold, instance(source, 600))
    weights = {600: finish(instance(source, 600), 600), 700: finish(bold, 700)}
    faces = [f"/* Generated: pomo_font.py, in the mockups skill. {FAMILY} is Fredoka, redrawn (Open Font License). */"]
    for weight, encoded in weights.items():
        faces.append(f'@font-face {{\n  font-family: "{FAMILY}";\n  font-weight: {weight};\n  font-display: swap;\n  src: url(data:font/woff2;base64,{encoded}) format("woff2");\n}}')
    stylesheet.write_text("\n".join(faces) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main(sys.argv[1], Path(sys.argv[2]))
