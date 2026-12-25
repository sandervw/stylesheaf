"""Generate a round's images from its prompts.json, skipping finished ones."""
# Usage: python generate.py <round> [id ...]
# prompts.json holds frame (sheet or page), library, and images (id, style).
import json
import pathlib
import sys
from concurrent.futures import ThreadPoolExecutor

from openrouter import generate_image

FRAMES = json.loads((pathlib.Path(__file__).parent / "frames.json").read_text(encoding="utf-8"))


def generate(folder: pathlib.Path, frame: dict, library: str, image: dict) -> str:
    """Make one image and return a status line with its cost."""
    out = folder / f"{image['id']}.png"
    if out.exists():
        return f"{image['id']}: exists"
    prompt = f"{frame['text'].replace('{library}', library)} {image['style']}"
    picture, cost = generate_image(prompt, frame["aspect"])
    out.write_bytes(picture)
    return f"{image['id']}: ${cost:.4f}"


def main() -> None:
    """Generate every image in the round, or only the ids given."""
    folder, wanted = pathlib.Path(sys.argv[1]), set(sys.argv[2:])
    spec = json.loads((folder / "prompts.json").read_text(encoding="utf-8"))
    frame = FRAMES[spec["frame"]]
    images = [image for image in spec["images"] if not wanted or image["id"] in wanted]
    with ThreadPoolExecutor(max_workers=4) as pool:
        for line in pool.map(lambda image: generate(folder, frame, spec.get("library", ""), image), images):
            print(line, flush=True)


main()
