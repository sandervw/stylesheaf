"""Draw red-pencil marks with pressure and paper tooth, as SVG for themes."""
# Usage: python pencil_kit.py <prefix> [stroke width] [lightest pressure] [colour]
# Marks without a colour are masks; Mission School's lightest pressure is 0.75.
import sys
from typing import NamedTuple
from urllib.parse import quote

import numpy
from scipy import interpolate, ndimage

STEP = 0.3
SEED = 7
BEND = 0.12
SPREAD = 0.95

# Light pressure only marks the paper's peaks; TINT colours the result.
FILTER = (
    "<filter id='f' filterUnits='userSpaceOnUse' x='0' y='0' width='100%' height='100%'>"
    "<feGaussianBlur stdDeviation='.35' result='h'/>"
    "<feTurbulence type='fractalNoise' baseFrequency='.75 .65' seed='4'/>"
    "<feComposite in2='h' operator='arithmetic' k2='7' k3='9' k4='-6.8'/>"
    "<feComposite in2='h' operator='arithmetic' k1='.6' k2='.4' result='g'/>"
    "TINT</filter>"
)


class Pencil(NamedTuple):
    """How the pencil draws; without a colour it draws a mask."""

    width: float
    lightest: float
    colour: str


def smooth_noise(count: int, generator: numpy.random.Generator, spread: float) -> numpy.ndarray:
    """Slow wandering values around zero, for tremor and pressure."""
    noise = ndimage.gaussian_filter1d(generator.standard_normal(count), spread)
    return noise / (numpy.abs(noise).max() + 1e-6)


def pressure_curve(count: int, generator: numpy.random.Generator, lift: float, lightest: float) -> numpy.ndarray:
    """Pressure along a stroke: a quick press, a wander, a long lift."""
    place = numpy.linspace(0, 1, count)
    press = numpy.clip(place / 0.08, 0, 1) ** 0.7
    release = numpy.clip((1 - place) / lift, 0, 1) ** 1.4
    wander = 0.85 + 0.15 * smooth_noise(count, generator, count / 6)
    return lightest + (1 - lightest) * press * release * wander


def resampled(points: numpy.ndarray) -> numpy.ndarray:
    """Points spaced evenly along the path, STEP pixels apart."""
    lengths = numpy.r_[0, numpy.cumsum(numpy.linalg.norm(numpy.diff(points, axis=0), axis=1))]
    places = numpy.arange(0, lengths[-1], STEP)
    return numpy.c_[numpy.interp(places, lengths, points[:, 0]), numpy.interp(places, lengths, points[:, 1])]


def with_tremor(points: numpy.ndarray, generator: numpy.random.Generator) -> numpy.ndarray:
    """The path with a small, slow hand tremor across it."""
    heading = numpy.gradient(points, axis=0)
    normal = numpy.c_[-heading[:, 1], heading[:, 0]] / (numpy.linalg.norm(heading, axis=1)[:, None] + 1e-6)
    return points + normal * 0.45 * smooth_noise(len(points), generator, 40)[:, None]


def simplified(points: numpy.ndarray) -> numpy.ndarray:
    """The path with every point that barely bends it left out."""
    first, last = points[0], points[-1]
    chord = last - first
    offsets = numpy.abs(chord[0] * (points[:, 1] - first[1]) - chord[1] * (points[:, 0] - first[0])) / (numpy.hypot(*chord) + 1e-6)
    farthest = offsets.argmax()
    if offsets[farthest] <= BEND:
        return numpy.array([first, last])
    return numpy.r_[simplified(points[: farthest + 1])[:-1], simplified(points[farthest:])]


def number(value: float) -> str:
    """A number as short SVG text."""
    return f"{value:.2f}".rstrip("0").rstrip(".").removeprefix("0") or "0"


def stroke(name: str, points: numpy.ndarray, pressure: numpy.ndarray, width: float) -> tuple[str, str]:
    """One pencil pass: layers that build up where the pencil presses."""
    corners = "L".join(f"{across:.1f} {down:.1f}" for across, down in simplified(points)).replace(".0", "")
    layers, bare = [], 1.0
    count = 3 + min(4, int(len(points) * STEP / 30))
    for level in numpy.linspace(pressure.min(), numpy.quantile(pressure, 0.95), count):
        places = numpy.flatnonzero(pressure >= level) * STEP
        layers.append(
            f"<use href='#{name}' stroke-width='{number(width * SPREAD * (0.55 + 0.45 * level))}' opacity='{number(1 - (1 - level) / bare)}'"
            f" stroke-dasharray='{number(places[-1] - places[0] + STEP)} 999' stroke-dashoffset='-{number(places[0])}'/>"
        )
        bare = 1 - level
    return f"<path id='{name}' d='M{corners}'/>", "".join(layers)


def mark(size: tuple[float, float], paths: list[tuple[numpy.ndarray, float]], pencil: Pencil, seed: int) -> str:
    """A mark made of pencil passes, as an SVG document."""
    generator = numpy.random.default_rng(seed)
    # The marks' tremor starts after these draws.
    generator.random((2, int(size[1] * 2), int(size[0] * 2)))
    shapes, layers = "", ""
    for place, (points, lift) in enumerate(paths):
        path = with_tremor(resampled(points), generator)
        shape, passes = stroke(f"p{place}", path, pressure_curve(len(path), generator, lift, pencil.lightest), pencil.width)
        shapes, layers = shapes + shape, layers + passes
    tint = f"<feFlood flood-color='{pencil.colour}'/><feComposite in2='g' operator='in'/>" if pencil.colour else ""
    return (
        f"<svg xmlns='http://www.w3.org/2000/svg' width='{size[0]}' height='{size[1]}' viewBox='0 0 {size[0]} {size[1]}' preserveAspectRatio='none'>"
        f"<defs>{shapes}{FILTER.replace('TINT', tint)}</defs><g fill='none' stroke='#000' stroke-linecap='round' stroke-linejoin='round' filter='url(#f)'>{layers}</g></svg>"
    )


def ellipse(centre: tuple[float, float], radii: tuple[float, float], turns: tuple[float, float], tilt: float) -> numpy.ndarray:
    """An open hand-drawn loop, slightly wider on its second pass."""
    angle = numpy.linspace(turns[0], turns[1], 400) * 2 * numpy.pi
    growth = 1 + 0.07 * (angle - angle[0]) / (2 * numpy.pi)
    across, down = radii[0] * numpy.cos(angle) * growth, radii[1] * numpy.sin(angle) * growth
    turn = numpy.radians(tilt)
    return numpy.c_[centre[0] + across * numpy.cos(turn) - down * numpy.sin(turn), centre[1] + across * numpy.sin(turn) + down * numpy.cos(turn)]


def line(*corners: tuple[float, float]) -> numpy.ndarray:
    """A path through the given corners."""
    return numpy.array(corners, dtype=float)


def curve(*knots: tuple[float, float]) -> numpy.ndarray:
    """A smooth path through the given knots."""
    points = numpy.array(knots, dtype=float)
    spline, _ = interpolate.splprep(points.T, s=0, k=min(3, len(points) - 1))
    return numpy.array(interpolate.splev(numpy.linspace(0, 1, 200), spline)).T


MARKS = {
    "circle": ((150, 56), [(ellipse((75, 29), (66, 21), (0.58, 1.70), -3), 0.18)]),
    "tick": ((34, 34), [(line((4, 17), (8, 21.5), (12, 28), (17, 18), (24, 9), (31, 3)), 0.22)]),
    "bracket-left": ((10, 22), [(line((8.6, 2.4), (3.6, 2), (3.1, 11), (3.5, 20), (8.8, 19.8)), 0.25)]),
    "bracket-right": ((10, 22), [(line((1.2, 2), (6.3, 2.3), (6.8, 11), (6.5, 19.8), (1.1, 20.1)), 0.25)]),
    "stroke-a": ((300, 10), [(line((3, 6), (150, 4.6), (297, 4.2)), 0.3)]),
    "stroke-b": ((300, 10), [(line((5, 4.5), (160, 5.4), (294, 6)), 0.35)]),
    "dele": ((44, 38), [(curve((2, 20), (16, 19.5), (27, 16), (36, 8), (33, 3.5), (26, 7), (22, 17), (15, 33)), 0.25)]),
    "arrow": ((40, 22), [(curve((38, 3), (24, 6), (12, 12), (3, 16)), 0.15), (line((12, 6), (3, 16), (14, 18)), 0.2)]),
    "caret": ((20, 18), [(line((3, 15.5), (9.5, 3.5), (16.5, 15)), 0.2)]),
    "dots": ((27, 8), [(line((place - 1, 3.4), (place + 1, 3.6), (place - 0.7, 4.6), (place + 0.9, 4.7), (place, 4)), 0.02) for place in (4.5, 13.5, 22.5)]),
    "stet": ((46, 28), [
        (curve((10, 11), (6.5, 10), (5, 13), (8, 16), (8, 20), (3, 20.5)), 0.2),
        (curve((16.5, 5), (14.5, 14), (14.5, 20), (18, 20)), 0.2), (line((12, 10.5), (20, 9)), 0.3),
        (curve((21, 15.5), (27, 13.5), (25.5, 10), (21.5, 14), (23, 19.5), (29, 17.5)), 0.2),
        (curve((36, 3.5), (33.5, 13), (33.5, 19), (38, 18)), 0.2), (line((30.5, 9), (41, 7)), 0.3),
    ]),
    "ok": ((44, 32), [
        (ellipse((13, 17), (8, 10), (0.7, 1.72), 14), 0.2),
        (line((28, 5), (27, 17), (27, 28)), 0.25), (line((39.5, 5), (28, 17)), 0.3), (line((29.5, 15.5), (41, 26)), 0.25),
    ]),
    "stroke-short": ((110, 10), [(line((2, 5.6), (50, 4.6), (108, 5.2)), 0.3)]),
}


def data_url(document: str) -> str:
    """An SVG document as a CSS url."""
    return 'url("data:image/svg+xml,' + quote(document, safe="/:=' ,;()") + '")'


def main(prefix: str, pencil: Pencil) -> None:
    """Print each mark as a custom property."""
    for index, (name, (size, paths)) in enumerate(MARKS.items()):
        print(f"  --{prefix}-pencil-{name}: {data_url(mark(size, paths, pencil, SEED + index))};")


if __name__ == "__main__":
    prefix, width, lightest, colour = (sys.argv[1:] + ["2.9", "0.45", ""][len(sys.argv) - 2 :])[:4]
    main(prefix, Pencil(float(width), float(lightest), colour))
