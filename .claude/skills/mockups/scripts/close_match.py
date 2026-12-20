"""Score a coded study against its reference crop, side by side."""
import sys
from pathlib import Path

import numpy
from PIL import Image, ImageDraw, ImageFont


def main() -> None:
    """Print the mean error and save a labelled side-by-side sheet."""
    reference_path, box, study_path, out = sys.argv[1:5]
    left, top, width, height = (int(part) for part in box.split(","))
    reference = Image.open(reference_path).convert("RGB").crop((left, top, left + width, top + height))
    study = Image.open(study_path).convert("RGB").resize(reference.size)
    difference = numpy.abs(numpy.asarray(reference, numpy.float32) - numpy.asarray(study, numpy.float32))
    error = difference.mean()
    print(f"mean abs error {error:.1f}")
    print("mean colour reference", numpy.asarray(reference).reshape(-1, 3).mean(0).round(1), "study", numpy.asarray(study).reshape(-1, 3).mean(0).round(1))
    sheet = Image.new("RGB", (width * 2 + 20, height + 40), "white")
    sheet.paste(reference, (0, 40))
    sheet.paste(study, (width + 20, 40))
    draw = ImageDraw.Draw(sheet)
    font = ImageFont.load_default(22)
    draw.text((8, 8), "Reference", fill="black", font=font)
    draw.text((width + 28, 8), f"Code (error {error:.1f})", fill="black", font=font)
    sheet.save(Path(out), quality=90)


main()
