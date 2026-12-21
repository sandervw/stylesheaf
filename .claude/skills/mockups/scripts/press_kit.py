"""Print Proof's inked frames, rules, and crop marks as SVG theme masks."""
import sys
from urllib.parse import quote

DEPTH = 3
WEIGHT = 2.8
HAIRLINE = 0.8
CROP = 9
PILL = 15

ROUGH = (
    "<filter id='i' filterUnits='userSpaceOnUse' x='0' y='0' width='100%' height='100%'>"
    "<feTurbulence type='fractalNoise' baseFrequency='0.018' numOctaves='2' seed='3' result='w'/>"
    "<feDisplacementMap in='SourceGraphic' in2='w' scale='2.6' xChannelSelector='R' yChannelSelector='G' result='a'/>"
    "<feTurbulence type='fractalNoise' baseFrequency='0.8' seed='5' result='r'/>"
    "<feDisplacementMap in='a' in2='r' scale='1.3' xChannelSelector='R' yChannelSelector='G' result='b'/>"
    "<feTurbulence type='fractalNoise' baseFrequency='1.3' seed='9' result='s'/>"
    "<feColorMatrix in='s' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -16 13.6' result='salt'/>"
    "<feComposite in='b' in2='salt' operator='in'/>"
    "</filter>"
)


def svg(body: str) -> str:
    """A size-free SVG data URL; it draws at the box's size."""
    document = f"<svg xmlns='http://www.w3.org/2000/svg'>{body}</svg>"
    return 'url("data:image/svg+xml,' + quote(document, safe="/:=' ") + '")'


def band(radius: float, *, solid: bool) -> str:
    """An inked outline or solid fill, inset DEPTH from the edge."""
    outer = f"<rect width='100%' height='100%' rx='{radius}' fill='{'#fff' if solid else 'none'}' stroke='#fff' stroke-width='{2 * (DEPTH + WEIGHT)}'/>"
    inner = f"<rect width='100%' height='100%' rx='{radius}' fill='none' stroke='#000' stroke-width='{2 * DEPTH}'/>"
    shape = f"<mask id='m'>{outer}{inner}</mask><clipPath id='c'><rect width='100%' height='100%' rx='{radius}'/></clipPath>"
    return svg(f"{ROUGH}{shape}<g filter='url(#i)'><rect width='100%' height='100%' mask='url(#m)' clip-path='url(#c)'/></g>")


def rule(*, vertical: bool) -> str:
    """An inked rule down the middle of the box."""
    ends = "x1='50%' x2='50%' y1='0' y2='100%'" if vertical else "x1='0' x2='100%' y1='50%' y2='50%'"
    return svg(f"{ROUGH}<g filter='url(#i)'><line {ends} stroke='#000' stroke-width='{WEIGHT}'/></g>")


def crop_marks() -> str:
    """Hairline crop marks outside each corner of an inset box."""
    offset = CROP + 5
    corners = []
    for across, sideways in (("0", 1), ("100%", -1)):
        for down, upright in (("0", 1), ("100%", -1)):
            lines = f"<path d='M0 {upright * offset}h{sideways * CROP}M{sideways * offset} 0v{upright * CROP}'/>"
            corners.append(f"<svg x='{across}' y='{down}' overflow='visible'>{lines}</svg>")
    return svg(f"<g stroke='#000' stroke-width='{HAIRLINE}' fill='none'>{''.join(corners)}</g>")


def main(prefix: str) -> None:
    """Print each mask as a custom property."""
    masks = {
        "frame": band(2, solid=False),
        "frame-solid": band(2, solid=True),
        "pill": band(PILL, solid=False),
        "pill-solid": band(PILL, solid=True),
        "rule-x": rule(vertical=False),
        "rule-y": rule(vertical=True),
        "crop": crop_marks(),
    }
    for name, url in masks.items():
        print(f"  --{prefix}-{name}: {url};")


if __name__ == "__main__":
    main(sys.argv[1])
