"""Draw red-pencil marks with pressure and paper tooth, as theme masks."""
# Usage: python pencil_kit.py <prefix> [colour] [stroke width] [lightest pressure] [preview folder]
# Width 2.9 for both libraries; Mission School's lightest pressure is 0.75.
import base64
import io
import sys
from pathlib import Path
from typing import NamedTuple

import numpy
from PIL import Image
from scipy import interpolate, ndimage

SCALE = 2
STEP = 0.3
SEED = 7


class Pencil(NamedTuple):
    """How the pencil draws: tip width and lightest pressure."""

    width: float
    lightest: float


def paper_tooth(shape: tuple[int, int], generator: numpy.random.Generator) -> numpy.ndarray:
    """Paper tooth heights from 0 to 1, seamless in both directions."""
    noise = ndimage.gaussian_filter(generator.random(shape), 0.9 * SCALE / 2, mode="wrap")
    fibres = ndimage.gaussian_filter(generator.random(shape), (0.6, 4.0), mode="wrap")
    heights = noise + 0.35 * fibres
    return heights.argsort(axis=None).argsort().reshape(shape) / heights.size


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


def stamped(shape: tuple[int, int], points: numpy.ndarray, pressure: numpy.ndarray, width: float) -> numpy.ndarray:
    """Pressure a soft pencil tip leaves along the path."""
    heat = numpy.zeros(shape)
    for (across, down), weight in zip(points * SCALE, pressure):
        radius = width * SCALE / 2 * (0.55 + 0.45 * weight)
        left, top = int(across - radius - 1), int(down - radius - 1)
        rows, columns = numpy.mgrid[top : top + int(2 * radius) + 3, left : left + int(2 * radius) + 3]
        inside = (rows >= 0) & (rows < shape[0]) & (columns >= 0) & (columns < shape[1])
        distance = numpy.hypot(columns - across, rows - down) / radius
        tip = weight * numpy.clip((1.15 - distance) / 0.5, 0, 1) * (1 - 0.2 * distance**2)
        heat[rows[inside], columns[inside]] = numpy.maximum(heat[rows[inside], columns[inside]], tip[inside])
    return heat


def graphite(heat: numpy.ndarray, tooth: numpy.ndarray) -> numpy.ndarray:
    """Pigment that sticks: light pressure only marks the tooth's peaks."""
    threshold = 1 - heat * 1.6
    caught = numpy.clip((tooth - threshold) / 0.35, 0, 1)
    return caught * (0.35 + 0.65 * heat)


def mark(size: tuple[float, float], paths: list[tuple[numpy.ndarray, float]], pencil: Pencil, seed: int) -> numpy.ndarray:
    """A mark made of pencil passes; overlapping passes darken."""
    generator = numpy.random.default_rng(seed)
    shape = (int(size[1] * SCALE), int(size[0] * SCALE))
    tooth = paper_tooth(shape, generator)
    clear = numpy.ones(shape)
    for points, lift in paths:
        path = with_tremor(resampled(points), generator)
        clear *= 1 - graphite(stamped(shape, path, pressure_curve(len(path), generator, lift, pencil.lightest), pencil.width), tooth)
    return 1 - clear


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


def grain_tile(size: int, seed: int) -> numpy.ndarray:
    """Seamless pencil grain for red text, with slow pressure swells."""
    generator = numpy.random.default_rng(seed)
    shape = (size * SCALE, size * SCALE)
    swell = ndimage.gaussian_filter(generator.standard_normal(shape), 22 * SCALE, mode="wrap")
    pressure = 0.9 + 0.1 * swell / numpy.abs(swell).max()
    return graphite(pressure, paper_tooth(shape, generator))


def data_url(alpha: numpy.ndarray, colour: str) -> str:
    """The mark as a WebP data URL in one colour, with alpha."""
    pixels = numpy.zeros((*alpha.shape, 4), dtype=numpy.uint8)
    pixels[..., :3] = [int(colour[place : place + 2], 16) for place in (1, 3, 5)]
    pixels[..., 3] = (alpha.clip(0, 1) * 255).round()
    buffer = io.BytesIO()
    Image.fromarray(pixels).save(buffer, "WEBP", lossless=True, method=6)
    return "url(data:image/webp;base64," + base64.b64encode(buffer.getvalue()).decode() + ")"


def main(prefix: str, colour: str, pencil: Pencil, preview: Path | None) -> None:
    """Print each mark as a custom property; optionally save previews."""
    images = {name: mark(size, paths, pencil, SEED + index) for index, (name, (size, paths)) in enumerate(MARKS.items())}
    images["grain"] = (grain_tile(128, SEED) * 15).round() / 15
    for name, alpha in images.items():
        print(f"  --{prefix}-pencil-{name}: {data_url(alpha, colour)};")
        if preview:
            Image.fromarray((255 - alpha.clip(0, 1) * 255).astype(numpy.uint8)).save(preview / f"{name}.png")


if __name__ == "__main__":
    prefix, colour, width, lightest, preview = (sys.argv[1:] + ["#ffffff", "4.2", "0.45", ""][len(sys.argv) - 2 :])[:5]
    main(prefix, colour, Pencil(float(width), float(lightest)), Path(preview) if preview else None)
