"""List the straightest lines along component box edges, per scale."""
import json
import sys
from pathlib import Path

import numpy
from PIL import Image

SCALES = ["1", "1.25", "1.5", "2"]
MARGIN = 4


def edge_score(image: numpy.ndarray, box: dict, side: str, scale: float) -> float:
    """How far the box edge's pixel line stands out from both neighbours."""
    horizontal = side in ("top", "bottom")
    start, end = (box["left"], box["right"]) if horizontal else (box["top"], box["bottom"])
    span = slice(int((start + (end - start) * 0.3) * scale) + MARGIN, int((start + (end - start) * 0.7) * scale) + MARGIN)
    position = box[side] * scale + MARGIN
    scores = []
    for line in {int(numpy.floor(position)) - 1, int(numpy.floor(position)), int(numpy.ceil(position))}:
        rows = image[[line - 2, line, line + 2], span] if horizontal else image[span, [line - 2, line, line + 2]].T
        above, below = rows[1] - rows[0], rows[1] - rows[2]
        ridge = numpy.where(above * below > 0, numpy.minimum(numpy.abs(above), numpy.abs(below)), 0)
        scores.append(float(numpy.median(ridge)))
    return max(scores)


def main() -> None:
    """Print the six worst edges at each scale from a screens.mjs folder."""
    folder = Path(sys.argv[1])
    for scale in SCALES:
        grey = numpy.asarray(Image.open(folder / f"screen-{scale}.png").convert("L"), numpy.float32)
        image = numpy.pad(grey, MARGIN, mode="edge")
        boxes = json.loads((folder / f"boxes-{scale}.json").read_text(encoding="utf-8"))
        found = [
            (edge_score(image, box, side, float(scale)), side, box["name"], round(box["left"]), round(box["top"]))
            for box in boxes
            for side in ("top", "bottom", "left", "right")
        ]
        print(f"scale {scale}:")
        for score, side, name, left, top in sorted(found, reverse=True)[:6]:
            print(f"  {score:5.1f}  {side:6} {name} at {left},{top}")


main()
