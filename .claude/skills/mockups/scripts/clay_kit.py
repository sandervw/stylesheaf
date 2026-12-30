"""Write Indiecraft's clay filters and pictures into its theme."""
# Usage: python clay_kit.py docs/mockups/indiecraft/clay-kit registry/indiecraft/theme.css
import base64
import io
import re
import sys
from dataclasses import dataclass, replace
from pathlib import Path
from urllib.parse import quote

import numpy
from clay_seams import outline, outline_rules, seam_pictures
from PIL import Image

LIGHT_ANGLE, LIGHT_HEIGHT = 288, 46
TABLE_STEPS = 33
# Diffuse light on a flat surface under this lamp.
FLAT = numpy.sin(numpy.radians(LIGHT_HEIGHT))
SHADE_CURVE = ((0, 0), (0.2, 0.10), (0.4, 0.30), (0.6, 0.50), (0.8, 0.765), (0.93, 0.925), (1, 1))
RED_CURVE = ((0, 0.05), (0.2, 0.10), (0.4, 0.18), (0.6, 0.27), (0.8, 0.42), (0.93, 0.80), (1, 1))
HIGHLIGHT = 0.05


@dataclass(frozen=True)
class Lump:
    """How one size of clay is shaped, in sheet pixels."""

    edge: float
    wobble: float
    ripple: float
    seed: int
    depth: float
    dents: float
    dent_margin: float
    dent_ripple: float
    scale: float


@dataclass(frozen=True)
class Roll:
    """How clay is rolled into a coil, in element pixels."""

    radius: float
    seed: int
    dents: float
    wobble: float
    pinched: bool
    cast: str
    light: dict[str, tuple[tuple[float, float], ...]]


@dataclass(frozen=True)
class Shadow:
    """How far a coil's shadow falls, in radii, and how dark."""

    reach: float
    blur: float
    strength: float
    darkness: float


@dataclass(frozen=True)
class Tone:
    """How dark red, green, and blue stay in shade, and the gloss."""

    shade: tuple[float, float, float]
    gloss: float


LUMPS = {
    "sm": Lump(19, 15, 0.018, 3, 15, 0.30, 22, 1.7, 0.62),
    "md": Lump(23, 20, 0.014, 8, 19, 0.32, 22, 1.7, 0.6),
    "lg": Lump(25, 34, 0.0165, 45, 22, 0.33, 30, 1.2, 0.62),
}
TONES = {
    "white": Tone((0.82, 0.42, 0.43), 0),
    "green": Tone((0.60, 0.44, 0.05), 0.18),
    "yellow": Tone((0.80, 0.52, 0.02), 0.12),
    "red": Tone((0.66, 0.30, 0.30), 0.14),
    "warm": Tone((0.82, 0.60, 0.48), 0),
}
# Clay standing on clay, and black clay, share the warm shade.
SELECTORS = {
    "white": ".ic-skin-{size}",
    "green": ".ic-green > .ic-skin-{size}",
    "yellow": ".ic-yellow > .ic-skin-{size}",
    "red": ".ic-red > .ic-skin-{size}, [aria-invalid='true'] > .ic-lump > .ic-skin-{size}, .ic-field:has([aria-invalid='true']) > .ic-lump > .ic-skin-{size}",
    "warm": ".ic-black > .ic-skin-{size}, .ic-ground > * .ic-white:not(.ic-loop) > .ic-skin-{size}",
}
ROLL_DOME = "0.04 0.04 0.04 0.04 0.043 0.059 0.074 0.09 0.1 0.12 0.14 0.15 0.18 0.41 0.51 0.59 0.65 0.7 0.74 0.79 0.82 0.86 0.89 0.93 0.97"
ROLL_LIGHT = {
    "R": ((0, 0.4), (0.3, 0.5), (0.53, 0.84), (0.66, 1), (1, 1)),
    "G": ((0, 0.5), (0.3, 0.62), (0.53, 0.88), (0.66, 1), (1, 1)),
    "B": ((0, 0.16), (0.3, 0.28), (0.53, 0.68), (0.66, 1), (1, 1)),
}
PINK_LIGHT = {
    "R": ((0, 0.82), (0.53, 0.95), (0.66, 1), (1, 1)),
    "G": ((0, 0.46), (0.3, 0.6), (0.53, 0.86), (0.66, 1), (1, 1)),
    "B": ((0, 0.46), (0.3, 0.6), (0.53, 0.85), (0.66, 1), (1, 1)),
}
ROLL_LIFT = ((0, 0), (0.64, 0), (0.8, 0.06), (1, 0.12))
HEIGHT = "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0"
ROLLS = {
    ".ic-rolled": Roll(3.3, 12, 0.05, 0.42, True, ".36 .25 .24", ROLL_LIGHT),
    ".ic-coil::before": Roll(3, 4, 0.14, 0.8, False, ".4 0 .14", ROLL_LIGHT),
    ".ic-loop > .ic-skin": Roll(3, 4, 0.14, 0.8, False, ".4 0 .14", PINK_LIGHT),
}
# Safari drops a filter that is followed by a CSS drop-shadow.
CONTACT = "<feDropShadow dx='0' dy='{size}' stdDeviation='{size}' flood-color='#280008' flood-opacity='.72'/>"
# Sharp screens draw plain lumps at half size, then double them.
SHARP_SCREEN = "(min-resolution: 2dppx) and (forced-colors: none)"
SHARE = 0.5
PLAIN_LUMP = ".ic-lump:not(.ic-loop) > *"
STRIP = Roll(2.7, 9, 0.16, 1.1, False, ".3 0 .1", ROLL_LIGHT)
# The clear box keeps the filter's area full size.
LAID_ROLL = (
    "<g filter='url(#c)' fill='none'><rect width='100%' height='100%'/>"
    "<rect fill='{{green}}' x='3' rx='4.2' style='y:calc(100% - {up}px);width:calc(100% - 5px);height:{thick}px'/></g>"
)
STRIPS = {
    "strip": LAID_ROLL.format(up=8, thick=5.4),
    "strip-hover": LAID_ROLL.format(up=9, thick=6.4),
    "strip-focus": LAID_ROLL.format(up=11, thick=8.4),
    "cross": "<g filter='url(#c)' fill='none'><rect width='100%' height='100%'/><path stroke='{black}' stroke-width='4.4' stroke-linecap='round' d='M7 5L16 14M16 5L7 14'/></g>",
}
HAND_CUT = (
    "<filter id='c' x='-5%' y='-10%' width='110%' height='120%'><feTurbulence type='fractalNoise' baseFrequency='.022' numOctaves='1' seed='4'/>"
    "<feDisplacementMap in='SourceGraphic' scale='9' xChannelSelector='R' yChannelSelector='G'/><feGaussianBlur stdDeviation='.6'/></filter>"
)
GRAINS = {"across": (320, 160, ".016 .28", ".12 .34"), "up": (200, 320, ".28 .016", ".34 .12")}
PICTURES = {"ball": ((192, 166), "green"), "dish": ((224, 164), "white")}


def table(curve: list[tuple[float, float]]) -> str:
    """Even samples of a curve, as a filter's lookup table."""
    inputs, outputs = zip(*curve)
    return " ".join(f"{value:.3g}" for value in numpy.interp(numpy.linspace(0, 1, TABLE_STEPS), inputs, outputs))


def dome() -> str:
    """The rounded turn from a lump's edge to its top."""
    climb = numpy.clip((numpy.linspace(0, 1, 25) - 0.40) / 0.58, 0, 1)
    return " ".join(f"{value:.3g}" for value in numpy.sqrt(1 - (1 - climb) ** 2))


def shade_table(darkest: float, curve: tuple[tuple[float, float], ...]) -> str:
    """Light to colour multiplier for one channel."""
    return table([(FLAT * light, darkest + (1 - darkest) * share) for light, share in curve] + [(1, 1)])


def transfer(red: str, green: str, blue: str) -> str:
    """Three lookup tables, one per channel."""
    return "".join(f"<feFunc{channel} type='table' tableValues='{values}'/>" for channel, values in zip("RGB", (red, green, blue)))


def wet_gloss(lump: Lump, gloss: float) -> str:
    """Patchy highlights where the clay is smooth."""
    if not gloss:
        return ""
    return (
        f"<feSpecularLighting in='h' surfaceScale='{lump.depth * lump.scale * 1.25:.3g}' specularConstant='1' specularExponent='26' lighting-color='#fff'><feDistantLight azimuth='300' elevation='36'/></feSpecularLighting>"
        f"<feGaussianBlur stdDeviation='{lump.scale:.3g}' result='sp'/><feTurbulence type='fractalNoise' baseFrequency='{0.13 / lump.scale:.3g} {0.17 / lump.scale:.3g}' numOctaves='3' seed='9'/>"
        "<feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.4 0 0 0 -.75'/><feComposite in='sp' operator='in' result='wet'/>"
        f"<feComposite in='lit' in2='wet' operator='arithmetic' k2='1' k3='{gloss}'/><feComposite in2='m' operator='in'/>"
    )


def clay_filter(lump: Lump, tone: Tone, contact: float = 1) -> str:
    """Cut the edge by hand, dent the face, and shade the underside."""
    scale = lump.scale
    red, green, blue = tone.shade
    lift = table([(0, 0), (FLAT * 1.01, 0), (1, HIGHLIGHT)])
    return (
        "<filter id='c' x='-12%' y='-20%' width='124%' height='140%' color-interpolation-filters='sRGB'>"
        f"<feTurbulence type='fractalNoise' baseFrequency='{lump.ripple / scale:.4f}' numOctaves='1' seed='{lump.seed}' result='n'/><feDisplacementMap in='SourceGraphic' in2='n' scale='{lump.wobble * scale:.3g}' xChannelSelector='R' yChannelSelector='G' result='g'/>"
        f"<feColorMatrix in='g' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0'/><feGaussianBlur stdDeviation='{3 * scale:.3g}'/><feComponentTransfer result='m'><feFuncA type='linear' slope='6' intercept='-2.5'/></feComponentTransfer>"
        f"<feMorphology in='g' operator='dilate' radius='{3 * scale:.3g}' result='fat'/><feMerge result='s'><feMergeNode in='fat'/><feMergeNode in='g'/></feMerge>"
        f"<feGaussianBlur in='m' stdDeviation='{lump.edge * 0.62 * scale:.3g}'/><feComponentTransfer><feFuncA type='table' tableValues='{dome()}'/></feComponentTransfer><feGaussianBlur stdDeviation='{(lump.edge * 0.13 + 0.6) * scale:.3g}' result='h0'/>"
        f"<feTurbulence type='fractalNoise' baseFrequency='{lump.ripple * lump.dent_ripple / scale:.4f}' numOctaves='1' seed='{lump.seed + 40}'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 2.4 0 0 0 -.7'/><feGaussianBlur stdDeviation='{1.6 * scale:.3g}' result='dn'/>"
        f"<feGaussianBlur in='m' stdDeviation='{lump.dent_margin * scale:.3g}'/><feComponentTransfer result='mid'><feFuncA type='table' tableValues='1 1 1 1 1 1 .95 .8 .62 .5 .46'/></feComponentTransfer><feComposite in='dn' in2='mid' operator='arithmetic' k1='1' result='press'/>"
        f"<feComposite in='h0' in2='press' operator='arithmetic' k2='{1 - lump.dents:.2f}' k3='{lump.dents}' result='h'/>"
        f"<feDiffuseLighting surfaceScale='{lump.depth * scale:.3g}' diffuseConstant='1' lighting-color='#fff'><feDistantLight azimuth='{LIGHT_ANGLE}' elevation='{LIGHT_HEIGHT}'/></feDiffuseLighting><feGaussianBlur stdDeviation='{1.5 * scale:.3g}' result='d'/>"
        f"<feComponentTransfer in='d' result='shade'>{transfer(shade_table(red, RED_CURVE), shade_table(green, SHADE_CURVE), shade_table(blue, SHADE_CURVE))}</feComponentTransfer>"
        f"<feComponentTransfer in='d' result='lift'>{transfer(lift, lift, lift)}</feComponentTransfer>"
        "<feComposite in='s' in2='shade' operator='arithmetic' k1='1'/><feComposite in2='lift' operator='arithmetic' k2='1' k3='1'/><feComposite in2='m' operator='in' result='lit'/>"
        f"{wet_gloss(lump, tone.gloss)}{CONTACT.format(size=contact)}</filter>"
    )


def roll_shadow(roll: Roll, shadow: Shadow, name: str) -> str:
    """One soft shadow, falling down and to the left."""
    red, green, blue = (float(part) * shadow.darkness for part in roll.cast.split())
    return (
        f"<feOffset in='m' dx='{-shadow.reach * roll.radius:.3g}' dy='{0.72 * shadow.reach * roll.radius:.3g}'/><feGaussianBlur stdDeviation='{shadow.blur * roll.radius:.3g}'/>"
        f"<feColorMatrix values='0 0 0 0 {red:.2g} 0 0 0 0 {green:.2g} 0 0 0 0 {blue:.2g} 0 0 0 {shadow.strength} 0' result='{name}'/>"
    )


def pinch(radius: float) -> str:
    """Press the coil where strokes meet."""
    return (
        f"<feGaussianBlur in='m' stdDeviation='{radius * 0.95:.3g}'/><feComponentTransfer result='joint'><feFuncA type='linear' slope='7' intercept='-4.35'/></feComponentTransfer>"
        f"<feGaussianBlur in='m' stdDeviation='{radius * 0.22:.3g}' result='e0'/><feComposite in='e0' in2='e0' operator='arithmetic' k1='-4' k2='4' result='e'/><feComposite in='joint' in2='e' operator='in'/><feGaussianBlur stdDeviation='{radius * 0.07:.3g}' result='pin'/>"
        "<feComposite in='h1' in2='pin' operator='arithmetic' k2='1' k3='-.55' result='h'/>"
    )


def roll_filter(roll: Roll) -> str:
    """Turn live text or a line into a rolled coil of clay."""
    radius = roll.radius
    slope = 0.32 * radius * 2.6
    lift = table(list(ROLL_LIFT))
    red, green, blue = (table(list(roll.light[channel])) for channel in "RGB")
    return (
        "<filter id='c' x='-9%' y='-22%' width='118%' height='150%' color-interpolation-filters='sRGB'>"
        f"<feTurbulence type='fractalNoise' baseFrequency='{0.33 / radius:.4f}' numOctaves='1' seed='{roll.seed}' result='sag'/><feDisplacementMap in='SourceGraphic' in2='sag' scale='{roll.wobble * radius:.3g}' xChannelSelector='R' yChannelSelector='G' result='g'/>"
        f"<feColorMatrix in='g' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0'/><feGaussianBlur stdDeviation='{radius * 0.32:.3g}'/><feComponentTransfer result='m'><feFuncA type='linear' slope='{slope:.3g}' intercept='{0.5 - 0.42 * slope:.3g}'/></feComponentTransfer>"
        f"<feMorphology in='g' operator='dilate' radius='{max(1, radius * 0.35):.3g}' result='flat'/>"
        f"<feGaussianBlur in='m' stdDeviation='{radius * 0.6:.3g}'/><feComponentTransfer><feFuncA type='table' tableValues='{ROLL_DOME}'/></feComponentTransfer><feGaussianBlur stdDeviation='{radius * 0.07 + 0.3:.3g}' result='h0'/>"
        f"<feTurbulence type='fractalNoise' baseFrequency='{0.55 / radius:.4f}' numOctaves='2' seed='{roll.seed + 3}'/><feColorMatrix values='{HEIGHT}' result='n1'/><feComposite in='h0' in2='n1' operator='arithmetic' k2='1' k3='{roll.dents}' k4='{-roll.dents / 2:.3g}' result='h1'/>"
        f"{pinch(radius) if roll.pinched else "<feOffset in='h1' result='h'/>"}"
        f"<feDiffuseLighting in='h' surfaceScale='{radius * 0.97:.3g}' diffuseConstant='1' lighting-color='#fff' result='d'><feDistantLight azimuth='300' elevation='32'/></feDiffuseLighting>"
        f"<feComponentTransfer in='d' result='shade'>{transfer(red, green, blue)}</feComponentTransfer><feComposite in='flat' in2='shade' operator='arithmetic' k1='1' result='body'/>"
        f"<feComponentTransfer in='d' result='lift'>{transfer(lift, lift, lift)}</feComponentTransfer>"
        f"<feSpecularLighting in='h' surfaceScale='{radius * 0.97:.3g}' specularConstant='1' specularExponent='34' lighting-color='#fff' result='gl'><feDistantLight azimuth='322' elevation='27'/></feSpecularLighting>"
        "<feComposite in='body' in2='lift' operator='arithmetic' k2='1' k3='1' result='lit'/><feComposite in='lit' in2='gl' operator='arithmetic' k2='1' k3='.2'/><feComposite in2='m' operator='in' result='top'/>"
        f"{roll_shadow(roll, Shadow(0.86, 0.2, 0.42, 1), 'far')}{roll_shadow(roll, Shadow(0.2, 0.16, 0.72, 0.45), 'near')}"
        "<feMerge><feMergeNode in='far'/><feMergeNode in='near'/><feMergeNode in='top'/></feMerge></filter>"
    )


def shortest(number: re.Match[str]) -> str:
    """The same decimal without needless zeros."""
    whole, part = number[1].lstrip("0"), number[2].rstrip("0")
    return f"{whole}.{part}" if part else whole or "0"


def svg_url(document: str, part: str = "") -> str:
    """SVG as a data URL."""
    short = re.sub(r"(?<![\w.])(\d*)\.(\d+)", shortest, document)
    return 'url("data:image/svg+xml,' + quote(short, safe="/:=' ,()") + part + '")'


def wood_grain(width: int, height: int, streaks: str, flecks: str) -> str:
    """A repeating tile of wood grain."""
    region = "x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'"
    document = (
        f"<svg xmlns='http://www.w3.org/2000/svg' width='{width}' height='{height}'>"
        f"<filter id='g' {region}><feTurbulence type='fractalNoise' baseFrequency='{streaks}' numOctaves='3' seed='4' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .55 0 0 0 0 .2 0 0 0 0 .07 2.2 0 0 0 -1'/></filter>"
        f"<filter id='f' {region}><feTurbulence type='fractalNoise' baseFrequency='{flecks}' numOctaves='1' seed='12' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .4 0 0 0 0 .14 0 0 0 0 .05 12 0 0 0 -8.3'/></filter>"
        "<rect width='100%' height='100%' filter='url(#g)' opacity='.2'/><rect width='100%' height='100%' filter='url(#f)' opacity='.38'/></svg>"
    )
    return svg_url(document)


def filter_url(markup: str) -> str:
    """A filter as a data URL that names its one filter."""
    document = f"<svg xmlns='http://www.w3.org/2000/svg'>{markup}</svg>"
    return svg_url(document, "#c")


def stretchy_url(roll: Roll, shapes: str) -> str:
    """Rolls of clay that redraw at any size, without joins."""
    document = f"<svg xmlns='http://www.w3.org/2000/svg' width='100%' height='100%'>{roll_filter(roll)}{shapes}</svg>"
    return svg_url(document)


def drawing_url(drawing: Path) -> str:
    """A drawing made of strokes, which stretches with its box."""
    return svg_url(drawing.read_text(encoding="utf-8").strip())


def image_url(picture: Image.Image, quality: int, edge_quality: int = 70) -> str:
    """A WebP data URL."""
    packed = io.BytesIO()
    picture.save(packed, "WEBP", quality=quality, alpha_quality=edge_quality, method=6)
    return f"url(data:image/webp;base64,{base64.b64encode(packed.getvalue()).decode()})"


def layer_url(drawing: Path, picture: Image.Image, quality: int, edge_quality: int) -> str:
    """The stroke drawing where there is one, or else the picture."""
    return drawing_url(drawing) if drawing.exists() else image_url(picture, quality, edge_quality)


def recolourable(picture: Image.Image, colour: str) -> Image.Image:
    """The hard-light layer that turns one flat colour into the picture."""
    pixels = numpy.asarray(picture.convert("RGBA"), dtype=float) / 255
    base = numpy.array([int(colour[place : place + 2], 16) for place in (1, 3, 5)]) / 255
    target = pixels[..., :3]
    darker = target / (2 * base)
    lighter = 1 - (1 - target) / (2 * (1 - base))
    layer = numpy.where(target <= base, darker, lighter).clip(0, 1)
    return Image.fromarray((numpy.dstack([layer, pixels[..., 3]]) * 255).round().astype("uint8"), "RGBA")


def sharp_rules() -> list[str]:
    """The half-size filters, for screens with fine pixels."""
    rules = [f"  @media {SHARP_SCREEN} {{"]
    for tone, selector in SELECTORS.items():
        for size, lump in LUMPS.items():
            half = clay_filter(replace(lump, scale=lump.scale * SHARE), TONES[tone], SHARE)
            rules.append(f"    :is({selector.format(size=size)}):is({PLAIN_LUMP}) {{ filter: {filter_url(half)}; }}")
    return [*rules, "  }"]


def theme_colours(theme: str) -> dict[str, str]:
    """The theme's named colours."""
    block = theme[theme.index("@theme {") :].partition("}")[0]
    return dict(re.findall(r"--color-ic-([\w-]+): (#\w+);", block))


def kit_rules(kit: Path, colours: dict[str, str]) -> list[str]:
    """The pictures as variables, then one filter rule per piece."""
    rules = [":root {"]
    for name, (size, colour) in PICTURES.items():
        drawn = Image.open(kit / f"{name}.png").convert("RGBA").resize(size, Image.Resampling.LANCZOS)
        rules.append(f"  --ic-{name}: {layer_url(kit / f'{name}.svg', recolourable(drawn, colours[colour]), 72, 70)};")
        rules.append(f"  --ic-{name}-edge: {outline(drawn)};")
    rules += [f"  --ic-seam-{name}: {layer_url(kit / f'seam-{name}.svg', picture, 20, 20)};" for name, picture in seam_pictures(kit).items()]
    rules += [f"  --ic-grain-{name}: {wood_grain(*grain)};" for name, grain in GRAINS.items()]
    rules += [f"  --ic-{name}: {stretchy_url(STRIP, shapes.format(**colours))};" for name, shapes in STRIPS.items()]
    thumb = Image.open(kit / "thumb.webp").resize((93, 100), Image.Resampling.LANCZOS)
    rules += [
        "}",
        "@layer components {",
        f"  .ic-skin, .ic-cloth::before, .ic-lump:not(.ic-loop) > .ic-skin::before, .ic-pinch > .ic-skin::before, .ic-seat > .ic-skin::before {{ background-image: {image_url(Image.open(kit / 'skin.webp'), 60)}; }}",
        f"  .ic-print::before {{ background-image: {drawing_url(kit / 'dent.svg')}; }}",
        f"  .ic-print::after {{ background-image: {image_url(thumb, 45)}; }}",
    ]
    rules += [f"  {selector} {{ filter: {filter_url(roll_filter(roll))}; }}" for selector, roll in ROLLS.items()]
    rules.append(f"  .ic-hollow {{ filter: {filter_url(HAND_CUT)}; }}")
    for tone, selector in SELECTORS.items():
        for size, lump in LUMPS.items():
            rules.append(f"  {selector.format(size=size)} {{ filter: {filter_url(clay_filter(lump, TONES[tone]))}; }}")
    return [*rules, *sharp_rules(), *outline_rules(), "}"]


def main(kit: Path, theme: Path) -> None:
    """Replace the theme's generated block with fresh rules."""
    text = theme.read_text(encoding="utf-8")
    block = "\n".join(kit_rules(kit, theme_colours(text)))
    pattern = re.compile(r"(/\* Generated:[^\n]*\n).*?(/\* End generated \*/)", re.DOTALL)
    fresh, count = pattern.subn(lambda found: f"{found[1]}{block}\n{found[2]}", text)
    if count != 1:
        raise SystemExit(f"No generated block in {theme}")
    theme.write_text(fresh, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main(Path(sys.argv[1]), Path(sys.argv[2]))
