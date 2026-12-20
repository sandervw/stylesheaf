"""A vision model scores unlabelled page designs, shuffled each run."""
import base64
import io
import json
import pathlib
import random
import statistics
import sys
import urllib.request

from PIL import Image

sys.path.insert(0, str(pathlib.Path.home() / ".claude/skills/image"))
from generate_image import load_api_key  # noqa: E402

MODEL = "google/gemini-3.8-flash"
RUNS = 8
SCORES = ("familiarity", "distinctness", "usability")
QUESTION = """Here are {count} web page designs, labelled Image 1 to Image {count}, in the order shown.
Score each one on its visual design language only:
- familiarity, 1 to 10: how closely its visual style matches web pages and UI component libraries you have seen before (1 = unlike anything you have seen on the web, 10 = extremely common).
- closest_style: the existing web design style or movement it most resembles, or "none".
- distinctness, 1 to 10: if it were one of 100 component library websites, how easily someone would recognize and remember it.
- usability, 1 to 10: how clear and usable its components look.
- reason: one sentence.
Reply with JSON only, shaped like {{"image_1": {{"familiarity": 0, "closest_style": "", "distinctness": 0, "usability": 0, "reason": ""}}, ...}}."""


def encoded(path: pathlib.Path) -> str:
    """The image as a 1024-pixel-wide JPEG data URL."""
    picture = Image.open(path).convert("RGB")
    picture.thumbnail((1024, 1400))
    buffer = io.BytesIO()
    picture.save(buffer, "JPEG", quality=85)
    return "data:image/jpeg;base64," + base64.b64encode(buffer.getvalue()).decode()


def ask(order: list[pathlib.Path], key: str) -> tuple[dict, float]:
    """One judging run: scores by file, and the cost."""
    content = [{"type": "text", "text": QUESTION.format(count=len(order))}]
    content += [{"type": "image_url", "image_url": {"url": encoded(path)}} for path in order]
    body = {"model": MODEL, "messages": [{"role": "user", "content": content}],
            "response_format": {"type": "json_object"}, "usage": {"include": True}}
    request = urllib.request.Request(
        "https://openrouter.ai/api/v1/chat/completions", data=json.dumps(body).encode(),
        headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"},
    )
    with urllib.request.urlopen(request, timeout=180) as response:
        result = json.load(response)
    text = result["choices"][0]["message"]["content"].strip().removeprefix("```json").removesuffix("```")
    scores = json.loads(text)
    by_file = {path.stem: scores[f"image_{position + 1}"] for position, path in enumerate(order)}
    return by_file, (result.get("usage") or {}).get("cost") or 0.0


def main() -> None:
    """Judge the given images several times; print each run and the averages."""
    paths = [pathlib.Path(argument) for argument in sys.argv[1:]]
    key, runs, total_cost = load_api_key(), [], 0.0
    for run in range(RUNS):
        order = random.sample(paths, len(paths))
        scores, cost = ask(order, key)
        runs.append(scores)
        total_cost += cost
        print(f"run {run + 1}")
        for path in paths:
            entry = scores[path.stem]
            print(f"  {path.stem:24} " + " ".join(f"{field}={entry[field]}" for field in SCORES) + f" style={entry['closest_style']!r}")
    print(f"\nAverages over {RUNS} runs:")
    for path in paths:
        print(f"  {path.stem:24} " + "  ".join(f"{field}={statistics.mean(run[path.stem][field] for run in runs):.1f}" for field in SCORES))
    print(f"Cost: ${total_cost:.4f}")


main()
