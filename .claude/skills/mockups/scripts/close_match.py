"""Score a coded study against its reference crop, side by side."""
# Usage: python close_match.py <image> <left,top,width,height> <screenshot> <out.jpg> [plain patch]
# A plain patch box adds fine and coarse grain strength.
import sys
from pathlib import Path

import numpy
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage


def corners(box: str) -> tuple[int, int, int, int]:
    """Turn "left,top,width,height" into crop corners."""
    left, top, width, height = (int(part) for part in box.split(","))
    return left, top, left + width, top + height


def grain(image: Image.Image) -> str:
    """Fine and coarse texture strength of a plain patch."""
    grey = numpy.asarray(image.convert("L"), numpy.float32)
    smooth = ndimage.gaussian_filter(grey, 2)
    return f"fine {(grey - smooth).std():.1f}, coarse {(smooth - ndimage.gaussian_filter(grey, 12)).std():.1f}"


def main() -> None:
    """Print the mean error and save a labelled side-by-side sheet."""
    reference_path, box, study_path, out, *plain = sys.argv[1:]
    reference = Image.open(reference_path).convert("RGB").crop(corners(box))
    width, height = reference.size
    study = Image.open(study_path).convert("RGB").resize(reference.size)
    difference = numpy.abs(numpy.asarray(reference, numpy.float32) - numpy.asarray(study, numpy.float32))
    error = difference.mean()
    print(f"mean abs error {error:.1f}")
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
