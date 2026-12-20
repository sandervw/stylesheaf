---
name: mockups
description: Image mock-up rounds that pick a library's direction with the CEO. Use for any library's image mock-ups.
---

# Mock-up rounds

Pick a library's look with the CEO: the look least like any existing web design movement. Other art forms may share it.

Work in the scratchpad, one folder per round. Report each round's image cost and the running total. Wait for the CEO's reaction after every sheet; never run the next round unasked.

## Scripts

In `scripts/`, run with `python` after `python -m pip install --require-hashes -r .claude/skills/mockups/requirements.txt`. `openrouter.py` calls OpenRouter with the user's key.

- `generate.py <round> [id ...]`: makes each image in `<round>/prompts.json`, shaped `{"frame": "sheet" or "page", "library": "<name>", "images": [{"id", "style"}]}`. `sheet` is all twelve components on one page; `page` is a full showcase page (`frames.json`).
- `sheet.py <layout.json> <out.jpg> docs/inspiration/<library>`: a comparison sheet; the layout maps each group to `{"refs": ["01", ...], "images": ["<path>", ...]}`, paths relative to the layout.
- `judge.py <image> ...`: the blind benchmark below.

## Steps

1. **Group the references.** Sort `docs/inspiration/<library>/` into three to five directions by look; show a contact sheet grouped by direction for the CEO to adjust.
2. **Round one.** Two or three component sheets per direction, more for the direction the CEO cares about most. Write each style as traits in plain words: palette, lines, shadows, type, texture, mood. Never name an artist, never pass a reference image.
3. **Show it side by side.** Make the sheet with each direction's references above its images, give a short read of each, and recommend. The CEO keeps and throws out.
4. **Repeat runs** of the keepers, to see which looks hold steady.
5. **Critique for uniqueness.** List the keepers' elements in two groups: already a web style, and rare in web components. Propose two or three mixes of the rare ones.
6. **Mix round.** Component sheets of each mix, beside the keepers they draw on.
7. **Full pages.** The `page` frame for the top three or four.
8. **Check reuse.** Anything baked into a picture becomes a prop, slot, theme variable, or optional registry item. Mock up the page with and without it.
9. **Blind benchmark.** Generate one baseline page in the nearest known web style with the same `page` frame, then run `judge.py` on the finalists and the baseline. The script shows the images unlabelled, shuffled, with no hints, eight times. Lower familiarity and higher distinctness win; usability flags what the code must fix.
10. **Pick.** The CEO decides. Save the chosen set to `docs/mockups/<library>/` as JPEG, with a `README.md` naming the direction, its elements, and each file. A runner-up the CEO loves can become a library issue of its own. Check off the CEO to-do and close the issue.
