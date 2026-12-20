"""Turn sampled paper photos into seamless edge, rim, shadow, and texture tiles."""
import base64
import io
import sys
from pathlib import Path

import numpy
from PIL import Image
from scipy import ndimage

PERIOD = 640
FADE = 72
RIM_COLOUR = (255, 251, 242)
WAVE = 22
PAD = 2
DETAIL_GAIN = 2.6


def load_grey(path: Path) -> numpy.ndarray:
    """Read an image as grey levels from 0 to 1."""
    return numpy.asarray(Image.open(path).convert("L"), dtype=numpy.float32) / 255


def strip_bands(alpha: numpy.ndarray) -> list[tuple[int, int]]:
    """Top and bottom rows of each paper strip."""
    rows = alpha[:, 100:-100].mean(axis=1) > 0.5
    bands, start = [], None
    for index, inside in enumerate(rows):
        if inside and start is None:
            start = index
        if not inside and start is not None:
            bands.append((start, index))
            start = None
    return bands


def seamless_columns(image: numpy.ndarray) -> numpy.ndarray:
    """Crossfade the first columns with the ones past the period."""
    tile = image[:, :PERIOD].copy()
    for column in range(FADE):
        weight = column / FADE
        tile[:, column] = weight * image[:, column] + (1 - weight) * image[:, PERIOD + column]
    return tile


def wrap_filter(image: numpy.ndarray, function) -> numpy.ndarray:
    """Apply a filter as if the tile repeats sideways."""
    wide = numpy.concatenate([image, image, image], axis=1)
    return function(wide)[:, image.shape[1] : 2 * image.shape[1]]


def edge_tiles(alpha: numpy.ndarray, grey: numpy.ndarray, rows: tuple[int, int], *, flip: bool) -> tuple[numpy.ndarray, numpy.ndarray]:
    """A seamless edge with paper below: its alpha and its brightness."""
    first, last = rows
    crop_alpha = alpha[first:last, 40 : 40 + PERIOD + FADE]
    crop_grey = grey[first:last, 40 : 40 + PERIOD + FADE]
    if flip:
        crop_alpha, crop_grey = crop_alpha[::-1], crop_grey[::-1]
    return seamless_columns(crop_alpha), seamless_columns(crop_grey)


def trim(alpha: numpy.ndarray, grey: numpy.ndarray, height: int) -> tuple[numpy.ndarray, numpy.ndarray]:
    """Crop to the fibres' reach; pad with solid paper."""
    reach = numpy.argmax(alpha.max(axis=1) > 0.03) - 1
    alpha, grey = alpha[max(reach, 0) :], grey[max(reach, 0) :]
    solid = numpy.argmax(alpha.min(axis=1) > 0.98) + 2
    alpha, grey = alpha[:solid], grey[:solid]
    padding = height - alpha.shape[0]
    if padding > 0:
        alpha = numpy.vstack([alpha, numpy.ones((padding, alpha.shape[1]), numpy.float32)])
        grey = numpy.vstack([grey, numpy.full((padding, grey.shape[1]), numpy.median(grey[-1]), numpy.float32)])
    return alpha[:height], grey[:height]


def rim_alpha(alpha: numpy.ndarray, grey: numpy.ndarray) -> numpy.ndarray:
    """A light band of exposed fibres just inside the torn line."""
    inside = wrap_filter(alpha > 0.5, ndimage.distance_transform_edt)
    band = numpy.exp(-inside / 2.2)
    paper = numpy.median(grey[alpha > 0.98])
    brighter = numpy.clip((grey - paper) / max(1 - paper, 0.05) * 2, 0, 1)
    return numpy.clip(alpha * band * (0.7 + 0.3 * brighter), 0, 1)


def wave(alpha: numpy.ndarray, grey: numpy.ndarray, seed: int) -> tuple[numpy.ndarray, numpy.ndarray]:
    """Shift columns by a smooth periodic wave, for large tears."""
    rng = numpy.random.default_rng(seed)
    position = numpy.arange(PERIOD) / PERIOD * 2 * numpy.pi
    offset = sum(rng.uniform(0.5, 1.0) / harmonic * numpy.sin(harmonic * position + rng.uniform(0, 6.3)) for harmonic in (1, 2, 3, 5, 8))
    offset = numpy.round((offset - offset.min()) / (offset.max() - offset.min()) * WAVE).astype(int)
    height = alpha.shape[0] + WAVE
    waved_alpha = numpy.ones((height, PERIOD), numpy.float32)
    waved_grey = numpy.full((height, PERIOD), numpy.median(grey[-1]), numpy.float32)
    for column in range(PERIOD):
        shift = offset[column]
        waved_alpha[:shift, column] = 0
        waved_alpha[shift : shift + alpha.shape[0], column] = alpha[:, column]
        waved_grey[shift : shift + alpha.shape[0], column] = grey[:, column]
    return waved_alpha, waved_grey


def pad(layer: numpy.ndarray, value: float) -> numpy.ndarray:
    """Add outer rows so GPU tile wrapping cannot bleed."""
    return numpy.vstack([numpy.full((PAD, layer.shape[1]), value, numpy.float32), layer])


def orient(tile: numpy.ndarray, side: str) -> numpy.ndarray:
    """Turn a paper-below tile to face its side."""
    if side == "bottom":
        return tile[::-1]
    if side == "left":
        return tile.T
    if side == "right":
        return tile.T[:, ::-1]
    return tile


def data_uri(layer: numpy.ndarray, colour: tuple[int, int, int]) -> str:
    """An RGBA WebP of one colour, with the layer as alpha."""
    height, width = layer.shape
    rgba = numpy.zeros((height, width, 4), numpy.uint8)
    rgba[..., :3] = colour
    rgba[..., 3] = numpy.clip(layer * 255, 0, 255).astype(numpy.uint8)
    buffer = io.BytesIO()
    Image.fromarray(rgba, "RGBA").save(buffer, "WEBP", quality=82, alpha_quality=100, method=6)
    return "url(data:image/webp;base64," + base64.b64encode(buffer.getvalue()).decode() + ")"


def grain_map(path: Path, size: int) -> numpy.ndarray:
    """The photo's grain, flattened and made seamless, around zero."""
    grey = load_grey(path)
    flat = grey / ndimage.gaussian_filter(grey, 120)
    shifted = numpy.roll(flat, (flat.shape[0] // 2, flat.shape[1] // 2), axis=(0, 1))
    ramp = numpy.abs(numpy.linspace(-1, 1, flat.shape[0]))
    weight = numpy.minimum.outer(1 - ramp**6, 1 - ramp**6)
    blended = weight * flat + (1 - weight) * shifted - 1
    resized = Image.fromarray(blended.astype(numpy.float32), "F").resize((size, size), Image.LANCZOS)
    return numpy.asarray(resized, numpy.float32)


def quilt(grain: numpy.ndarray, turns: list[tuple[int, bool]]) -> numpy.ndarray:
    """A double-size seamless tile of four turned or mirrored copies."""
    size = grain.shape[0]
    axis = numpy.arange(size * 2)
    band = numpy.clip(numpy.cos(numpy.pi * axis / size) * 2.5 + 0.5, 0, 1)
    sides = [band, 1 - band]
    total = numpy.zeros((size * 2, size * 2), numpy.float32)
    energy = numpy.zeros_like(total)
    for index, (quarter_turns, mirrored) in enumerate(turns):
        copy = numpy.rot90(grain, quarter_turns)
        copy = numpy.tile(copy[:, ::-1] if mirrored else copy, (2, 2))
        weight = numpy.outer(sides[index // 2], sides[index % 2])
        total += weight * copy
        energy += weight**2
    return total / numpy.sqrt(energy)


def grain_uri(grain: numpy.ndarray) -> str:
    """Encode grain as a grey map, neutral at mid grey, for soft-light."""
    level = numpy.clip(0.5 + grain * DETAIL_GAIN, 0, 1)
    buffer = io.BytesIO()
    Image.fromarray((level * 255).astype(numpy.uint8), "L").save(buffer, "WEBP", quality=68, method=6)
    return "url(data:image/webp;base64," + base64.b64encode(buffer.getvalue()).decode() + ")"


def main() -> None:
    """Print the theme's paper custom properties."""
    folder = Path(sys.argv[1])
    grey = load_grey(folder / "strips.jpg")
    alpha = numpy.clip((grey - 0.1) / 0.62, 0, 1)
    bands = strip_bands(alpha)
    picks = {"top": (0, "top"), "bottom": (2, "bottom"), "left": (3, "top"), "right": (4, "bottom")}
    edges = {}
    for side, (strip, which) in picks.items():
        start, end = bands[strip]
        rows = (start - 22, start + 30) if which == "top" else (end - 30, end + 22)
        edges[side] = edge_tiles(alpha, grey, rows, flip=which == "bottom")
    height = max(trim(*edge, 999)[0].shape[0] for edge in edges.values())
    height = min(height, 40)
    for side, edge in edges.items():
        tile_alpha, tile_grey = wave(*trim(*edge, height), seed=len(side) * 7 + ord(side[0]))
        shade = wrap_filter(tile_alpha, lambda image: ndimage.gaussian_filter(image, 3.5))
        print(f"  --ms-cut-{side}: {data_uri(orient(pad(1 - tile_alpha, 0), side), (0, 0, 0))};")
        print(f"  --ms-rim-{side}: {data_uri(orient(pad(rim_alpha(tile_alpha, tile_grey), 0), side), RIM_COLOUR)};")
        print(f"  --ms-shade-{side}: {data_uri(orient(pad(1 - shade, 1), side), (0, 0, 0))};")
    grain = grain_map(folder / "texture.jpg", 384)
    print(f"  --ms-detail: {grain_uri(quilt(grain, [(0, False), (2, True), (0, True), (2, False)]))};")
    print(f"  /* edge tile {PERIOD} x {height + WAVE + PAD} */")


main()
