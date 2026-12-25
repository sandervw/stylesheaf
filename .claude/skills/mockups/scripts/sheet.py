"""A sheet: each group's references above its generated images."""
# Usage: python sheet.py <layout.json> <out.jpg> docs/inspiration/<library>
# The layout maps each group to its refs and image paths.
import json
import pathlib
import sys

from PIL import Image, ImageDraw, ImageFont

WIDTH, COLUMNS, GAP, HEADER, LABEL, REFERENCE_HEIGHT = 2700, 3, 12, 64, 30, 220
CELL_WIDTH = WIDTH // COLUMNS
FONT = ImageFont.truetype("arialbd.ttf", 34)
SMALL = ImageFont.truetype("arialbd.ttf", 22)


def reference_rows(folder: pathlib.Path, numbers: list[str]) -> list[list[tuple[str, Image.Image]]]:
    """References scaled to one height, wrapped at the sheet width."""
    files = {path.name[:2]: path for path in folder.iterdir() if path.suffix.lower() in {".jpg", ".png", ".webp"}}
    rows, row, left = [], [], 0
    for number in numbers:
        picture = Image.open(files[number]).convert("RGB")
        picture = picture.resize((round(picture.width * REFERENCE_HEIGHT / picture.height), REFERENCE_HEIGHT))
        if left + picture.width > WIDTH and row:
            rows.append(row)
            row, left = [], 0
        row.append((number, picture))
        left += picture.width + GAP
    return rows + [row] if row else rows


def image_rows(base: pathlib.Path, paths: list[str]) -> list[list[tuple[str, Image.Image]]]:
    """Generated images scaled to the cell width, three to a row."""
    pictures = []
    for path in paths:
        picture = Image.open(base / path).convert("RGB")
        picture = picture.resize((CELL_WIDTH - GAP, round(picture.height * (CELL_WIDTH - GAP) / picture.width)))
        pictures.append((pathlib.Path(path).stem, picture))
    return [pictures[start:start + COLUMNS] for start in range(0, len(pictures), COLUMNS)]


def row_height(row: list[tuple[str, Image.Image]]) -> int:
    """The tallest picture in a row of generated images, plus its label."""
    return max(picture.height for _, picture in row) + LABEL + GAP


def build(layout_path: pathlib.Path, out: pathlib.Path, references: pathlib.Path) -> None:
    """Draw every group's header, reference rows, and generated rows."""
    layout = json.loads(layout_path.read_text(encoding="utf-8"))
    groups = [(name, reference_rows(references, group.get("refs", [])), image_rows(layout_path.parent, group["images"]))
              for name, group in layout.items()]
    height = sum(HEADER + 2 * LABEL + len(refs) * (REFERENCE_HEIGHT + GAP) + sum(map(row_height, rows)) for _, refs, rows in groups)
    sheet = Image.new("RGB", (WIDTH, height), "white")
    draw = ImageDraw.Draw(sheet)
    top = 0
    for name, refs, rows in groups:
        draw.rectangle([0, top, WIDTH, top + HEADER - 8], fill="#222")
        draw.text((14, top + 12), name, fill="white", font=FONT)
        top += HEADER
        draw.text((8, top + 2), "REFERENCES", fill="#888", font=SMALL)
        top += LABEL
        for row in refs:
            left = 0
            for number, picture in row:
                sheet.paste(picture, (left, top))
                draw.rectangle([left, top, left + 34, top + 26], fill="white")
                draw.text((left + 4, top + 2), number, fill="black", font=SMALL)
                left += picture.width + GAP
            top += REFERENCE_HEIGHT + GAP
        draw.text((8, top + 2), "GENERATED", fill="#888", font=SMALL)
        top += LABEL
        for row in rows:
            for index, (label, picture) in enumerate(row):
                left = index * CELL_WIDTH
                draw.text((left + 6, top + 2), label, fill="black", font=SMALL)
                sheet.paste(picture, (left + 6, top + LABEL))
            top += row_height(row)
    sheet.save(out, quality=85)


build(pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]), pathlib.Path(sys.argv[3]))
