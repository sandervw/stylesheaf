"""Generate a round's images from its prompts.json, skipping finished ones."""
import json
import pathlib
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor

IMAGE_SCRIPT = pathlib.Path.home() / ".claude/skills/image/generate_image.py"
FRAMES = json.loads((pathlib.Path(__file__).parent / "frames.json").read_text(encoding="utf-8"))


def generate(folder: pathlib.Path, frame: dict, library: str, image: dict) -> str:
    """Make one image and return a status line with its cost."""
    out = folder / f"{image['id']}.png"
    if out.exists():
        return f"{image['id']}: exists"
    prompt = f"{frame['text'].replace('{library}', library)} {image['style']}"
    result = subprocess.run(
        [sys.executable, str(IMAGE_SCRIPT), prompt, "--aspect", frame["aspect"], "--out", str(out)],
        capture_output=True, text=True,
    )
    cost = [line for line in result.stdout.splitlines() if line.startswith("Cost")]
    return f"{image['id']}: exit {result.returncode} {cost} {result.stderr[-300:]}"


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
