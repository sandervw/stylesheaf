"""Score a coded study against its reference crop, once their layouts match."""
# Usage: python close_match.py <image> <left,top,width,height> <screenshot> <out.jpg> [plain patch]
# A plain patch box adds fine and coarse grain strength.
import sys
from pathlib import Path

import numpy
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage, signal

# In pixels: patch size, step between patches, and search distance.
PATCH, STEP, REACH = 96, 64, 24
# How far a patch may stray, and how many may.
NEAR = 4
MOST_STRAYS = 1 / 3
# Patches with weaker edges are too plain to place.
PLAIN = 8
# Fits this close tie: a straight line fits anywhere along itself.
TIE = 0.02
# A patch is missing when nothing nearby fits this well.
ALIKE = 0.3


def corners(box: str) -> tuple[int, int, int, int]:
    """Turn "left,top,width,height" into crop corners."""
    left, top, width, height = (int(part) for part in box.split(","))
    return left, top, left + width, top + height


def grain(image: Image.Image) -> str:
    """Fine and coarse texture strength of a plain patch."""
    grey = numpy.asarray(image.convert("L"), numpy.float32)
    smooth = ndimage.gaussian_filter(grey, 2)
    return f"fine {(grey - smooth).std():.1f}, coarse {(smooth - ndimage.gaussian_filter(grey, 12)).std():.1f}"


def edges(image: Image.Image) -> numpy.ndarray:
    """How sharply the picture changes at each pixel."""
    pixels = numpy.asarray(image, numpy.float32)
    return numpy.sqrt(sum(ndimage.gaussian_gradient_magnitude(pixels[..., colour], 2) ** 2 for colour in range(3)))


def offset(patch: numpy.ndarray, window: numpy.ndarray, home: tuple[int, int]) -> tuple[int, int] | None:
    """How far from home the patch fits best; None when missing."""
    ones = numpy.ones_like(patch)
    centred = patch - patch.mean()
    totals = signal.fftconvolve(window, ones, "valid")
    spread = signal.fftconvolve(window**2, ones, "valid") - totals**2 / patch.size
    fit = signal.fftconvolve(window, centred[::-1, ::-1], "valid") / numpy.sqrt(numpy.maximum(spread, patch.size) * (centred**2).sum())
    if fit.max() < ALIKE:
        return None
    downs, acrosses = numpy.nonzero(fit >= fit.max() - TIE)
    acrosses, downs = acrosses - home[0], downs - home[1]
    nearest = numpy.hypot(acrosses, downs).argmin()
    return int(acrosses[nearest]), int(downs[nearest])


def moves(reference: Image.Image, study: Image.Image) -> list[tuple[int, int, tuple[int, int] | None]]:
    """Each detailed patch's place, and how far the study moved it."""
    wanted, found = edges(reference), edges(study)
    height, width = wanted.shape
    placed = []
    for top in range(0, max(1, height - PATCH + 1), STEP):
        for left in range(0, max(1, width - PATCH + 1), STEP):
            patch = wanted[top:top + PATCH, left:left + PATCH]
            if patch.std() < PLAIN:
                continue
            first_top, first_left = max(0, top - REACH), max(0, left - REACH)
            window = found[first_top:top + PATCH + REACH, first_left:left + PATCH + REACH]
            placed.append((left, top, offset(patch, window, (left - first_left, top - first_top))))
    return placed


def check_layout(reference: Image.Image, study: Image.Image) -> None:
    """List missing and misplaced patches; stop when there are too many."""
    placed = moves(reference, study)
    strays = [move for move in placed if move[2] is None or numpy.hypot(*move[2]) > NEAR]
    for left, top, shift in strays:
        fault = "is missing" if shift is None else f"is {shift[0]:+d} across, {shift[1]:+d} down"
        print(f"the patch at {left},{top} {fault}")
    if not placed:
        sys.exit("NO SCORE: the crop is too plain to check its layout. Pick one with more in it.")
    print(f"layout: {len(placed) - len(strays)} of {len(placed)} patches in place")
    shifts = [move[2] for move in placed if move[2]] or [(0, 0)]
    across, down = (int(middle) for middle in numpy.median(shifts, axis=0))
    if max(abs(across), abs(down)) > 1:
        print(f"the whole study sits {across:+d} across, {down:+d} down: check the crop's corner")
    if len(strays) > MOST_STRAYS * len(placed):
        sys.exit("NO SCORE: match the layout first, then score the look.")


def main() -> None:
    """Print the mean error and save a labelled side-by-side sheet."""
    reference_path, box, study_path, out, *plain = sys.argv[1:]
    reference = Image.open(reference_path).convert("RGB").crop(corners(box))
    width, height = reference.size
    study = Image.open(study_path).convert("RGB").resize(reference.size)
    check_layout(reference, study)
    difference = numpy.abs(numpy.asarray(reference, numpy.float32) - numpy.asarray(study, numpy.float32))
    error = difference.mean()
    colours = numpy.asarray(reference, numpy.float32)
    flat = numpy.abs(colours - colours.mean((0, 1))).mean()
    print(f"mean abs error {error:.1f}; one flat colour scores {flat:.1f}")
    print("mean colour reference", numpy.asarray(reference).reshape(-1, 3).mean(0).round(1), "study", numpy.asarray(study).reshape(-1, 3).mean(0).round(1))
    if plain:
        patch = corners(plain[0])
        print("grain reference", grain(reference.crop(patch)), "| study", grain(study.crop(patch)))
    sheet = Image.new("RGB", (width * 2 + 20, height + 40), "white")
    sheet.paste(reference, (0, 40))
    sheet.paste(study, (width + 20, 40))
    draw = ImageDraw.Draw(sheet)
    font = ImageFont.load_default(22)
    draw.text((8, 8), "Reference", fill="black", font=font)
    draw.text((width + 28, 8), f"Code (error {error:.1f})", fill="black", font=font)
    sheet.save(Path(out), quality=90)


main()
