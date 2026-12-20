"""OpenRouter calls for the mock-up scripts: the key, image generation, and chat."""
import base64
import json
import os
import pathlib
import sys
import urllib.error
import urllib.request

API = "https://openrouter.ai/api/v1"
IMAGE_MODEL = "openai/gpt-image-2.6-sunburst"
KEY_FILES = (
    pathlib.Path.home() / ".claude/skills/image/.openrouter-key",
    pathlib.Path.home() / ".local/share/auth.json",
)


def api_key() -> str:
    """The key from OPENROUTER_IMAGES_KEY, the image skill's key file, or auth.json."""
    if os.environ.get("OPENROUTER_IMAGES_KEY"):
        return os.environ["OPENROUTER_IMAGES_KEY"]
    key_file, auth_file = KEY_FILES
    if key_file.exists():
        return key_file.read_text(encoding="utf-8").strip()
    if auth_file.exists():
        entry = json.loads(auth_file.read_text(encoding="utf-8")).get("openrouter-images") or {}
        if entry.get("key"):
            return entry["key"]
    sys.exit("No OpenRouter key found")


def post(path: str, body: dict) -> dict:
    """POST JSON to OpenRouter and return the parsed reply."""
    request = urllib.request.Request(
        f"{API}/{path}", data=json.dumps(body).encode(),
        headers={"Authorization": f"Bearer {api_key()}", "Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(request, timeout=300) as response:
            return json.load(response)
    except urllib.error.HTTPError as error:
        sys.exit(f"OpenRouter error {error.code}: {error.read().decode(errors='replace')[:500]}")


def generate_image(prompt: str, aspect: str) -> tuple[bytes, float]:
    """One PNG for the prompt, and its cost."""
    result = post("images", {"model": IMAGE_MODEL, "prompt": prompt, "n": 1, "aspect_ratio": aspect, "output_format": "png"})
    images = result.get("data") or []
    if not images:
        sys.exit(f"No image returned: {json.dumps(result)[:500]}")
    return base64.b64decode(images[0]["b64_json"]), (result.get("usage") or {}).get("cost") or 0.0
