---
name: mockups
description: Image mock-up rounds that pick a library's direction with the CEO, then the close match and coded review. Use for any library's mock-ups.
---

# Mock-up rounds

Pick a library's look with the CEO: the look least like any existing web design movement.

Work in the scratchpad, one folder per round. Report each round's image cost and the running total. Wait for the CEO's reaction after every sheet; never run the next round unasked.

The top of each file in `scripts/` says what it does and how to run it.

## Pick a direction

1. **Group the references.** Sort `docs/inspiration/<library>/` into three to five directions by look, on one contact sheet.
2. **Round one.** Two or three component sheets per direction with `generate.py`, each taking a different approach. Never name an artist or pass a reference image.
    - Describe a photograph of handmade things: material, palette, light, and layout. Each component is an object with its words in quotes.
    - Use no web words: UI, web, page, screen, component, input, checkbox, dropdown, dialog, tooltip.
3. **Show it.** Use `sheet.py` to put each direction's references above its images, and recommend. The CEO keeps and throws out.
4. **Mix.** Combine the keepers' rarest elements into two or three new sheets, then full pages of the best.
5. **Benchmark.** Run `judge.py` on the finalists and one plain baseline page.
6. **Pick.** The CEO decides. Save the chosen images to `docs/mockups/<library>/` with a short `README.md` of the look's rules.

## Build it

1. **Code it.** Start from the newest library's coded mock-up page. Only the CEO adds a component, variant, or example. Only CSS, inline SVG, fonts, and images embedded in the theme carry the look.
2. **Agent recreation.** Have one or two agents recreate a crop of the chosen image as closely as they can, with any CSS or SVG. Ask for the replica, a reusable recipe, and their measurements. Re-score their work yourself.
3. **Close match.** Rebuild that crop from the library's own components at `/mockups/<library>/study`. Match the layout, then the look, with `close_match.py`. Carry what it teaches to every component.
4. **Reactions.** Give each interaction one job. Show the CEO an image of each before coding.
5. **Coded review.** Open `/mockups/<library>` for the CEO beside the chosen image. Tune on their notes until they sign off, then open the PR.

## Rules

- Before the CEO sees a page, compare every component and state with the chosen image at full size, then have `look-reviewer` do the same. Tell the CEO every fault still open.
- When the CEO questions an element, remove it.
- Carry each mark, colour, and state to every component, in both bases.
- Every control and state stays visible with `forced-colors: active`, and nothing animates under `prefers-reduced-motion: reduce`.
- Never animate an element that has a `filter`; move a plain wrapper around it. The target is 60 frames a second.
