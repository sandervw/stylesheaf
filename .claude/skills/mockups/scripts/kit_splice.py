"""Replace a theme's generated :root block with fresh kit output."""
# Usage: python kit_splice.py <theme.css> <kit.css>
import re
import sys
from pathlib import Path


def main(theme: Path, kit: Path) -> None:
    """Swap everything between the generated comment and its closing brace."""
    text = theme.read_text(encoding="utf-8")
    pattern = re.compile(r"(/\* Generated:[^\n]*\n:root \{\n)(?:[^\n]*\n)*?(\}\n)")
    fresh, count = pattern.subn(lambda found: found[1] + kit.read_text(encoding="utf-8").rstrip("\n") + "\n" + found[2], text)
    if count != 1:
        raise SystemExit("No generated block found")
    theme.write_text(fresh, encoding="utf-8")


if __name__ == "__main__":
    main(Path(sys.argv[1]), Path(sys.argv[2]))
