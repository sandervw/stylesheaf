---
name: mockups
description: Image mock-up rounds that pick a library's direction with the CEO, then the close match and coded review. Use for any library's mock-ups.
---

# Mock-up rounds

Pick a library's look with the CEO: the look least like any existing web design movement. Other art forms may share it.

Work in the scratchpad, one folder per round. Report each round's image cost and the running total. Wait for the CEO's reaction after every sheet; never run the next round unasked.

## Scripts

In `scripts/`; the top of each says how to run it. Run the Python ones after `python -m pip install --require-hashes -r .claude/skills/mockups/requirements.txt`, and the `.mjs` ones with `node` from the repo.

- **Images:** `generate.py` makes a round, `sheet.py` lays it beside its references, and `judge.py` runs the blind benchmark.
- **Matching:** `close_match.py` names each misplaced piece of a coded study, and scores its look only once the layout matches.
- **Review:** `look_photos.mjs` photographs every component's states, enlarged beside the picked image's piece, once the page passes `page-match` and `link-marks` in `tests/look/`. `screens.mjs` then `edge_scan.py` find stray lines at fractional display scales.
- **Kits:** `paper_kit.py` draws Mission School's look, `press_kit.py` Proof's, `clay_kit.py` and `clay_slab.mjs` Indiecraft's, and `pencil_kit.py` the red pencil that Mission School and Proof share. `kit_splice.py` puts a kit's output in its theme.
- **Site pictures:** after `pnpm build`, with `pnpm preview` running, `slice_art.mjs` then `slice_art.py` retake a library's home page pictures. Then run `social_picture.mjs`, as after any change to the home page's look.

## Before the CEO sees a new or changed page

1. Mark each component's place in the picked image in `pieces.json` beside it, then run `look_photos.mjs`.
2. Open every changed component's sheet yourself, and compare it with the picked image's piece.
3. Brief the `look-reviewer` agent with only the photo folder and the library's `docs/mockups/<library>/README.md`. Fix every FAIL and run both again.
4. Run `screens.mjs` and `edge_scan.py`, and zoom in on every edge the scan lists.
5. Tell the CEO every FAIL still open, in the reviewer's words. Never sort them into old, small, or signed off.

When the CEO finds a fault, first make a check that fails on it, then fix it.

Carry each mark, colour, and state to every component, in both bases, and to every library that shares it, in the same change. Name each unstyled part to the CEO. Only what the CEO has been shown counts as signed off.

## Keep filtered looks fast

Draw each filtered piece once, then move it. The target is 60 frames a second.

- Never move, fade, or resize an element that has a `filter`. Move a plain carrier with `will-change`, and filter the piece inside it.
- Name texture images directly in the rule, never through a CSS variable.
- Put a piece's shadow inside its SVG filter.
- Cut drawn pieces out with `clip-path`.
- Photograph every state in Firefox and WebKit too.
- Lay marks such as thumbprints over the piece, outside its filter.
- Give a movement that grows past full size a flat `perspective()`.
- Keep the few hidden pieces that stall on first use at an opacity too low to see.
- Measure moving and still frames, with and without a graphics card, and in WebKit at a phone's pixel density.
- Draw filtered pieces at half size on screens of two pixels or more per point, then double them.
- Keep any one filter under 16 million screen pixels: tile a picture for any piece that can grow taller than the window.

## Steps

1. **Group the references.** Sort `docs/inspiration/<library>/` into three to five directions by look; show a contact sheet grouped by direction for the CEO to adjust.
2. **Round one.** Two or three component sheets per direction, each taking a different approach, more for the direction the CEO cares about most. Never name an artist, never pass a reference image.
    - Describe a photograph or film still of handmade things: material, palette, light, and layout.
    - Describe each component as an object with its words in quotes: `a squashy clay pillow with "Save" pressed into it`.
    - Use no web words: UI, web, page, screen, component, input, checkbox, dropdown, dialog, tooltip.
3. **Show it side by side.** Make the sheet with each direction's references above its images, give a short read of each, and recommend. The CEO keeps and throws out.
4. **Repeat runs** of the keepers, to see which looks hold steady.
5. **Critique for uniqueness.** List the keepers' elements in two groups: already a web style, and rare in web components. Propose two or three mixes of the rare ones.
6. **Mix round.** Component sheets of each mix, beside the keepers they draw on.
7. **Full pages.** The `page` frame for the top three or four.
8. **Check reuse.** Anything baked into a picture becomes a prop, slot, theme variable, or optional registry item. Mock up the page with and without it.
9. **Blind benchmark.** Generate one baseline page in the nearest known web style with the same `page` frame, then run `judge.py` on the finalists and the baseline. The script shows the images unlabelled, shuffled, with no hints, eight times. Lower familiarity and higher distinctness win; usability flags what the code must fix.
10. **Pick.** The CEO decides. Save the chosen set to `docs/mockups/<library>/` as JPEG, with a `README.md` naming the direction, its elements, and each file. A runner-up the CEO loves can become a library issue of its own. Check off the CEO to-do and close the issue.
11. **Code it.** Build the theme, the twelve components, and the coded mock-up page on the library's branch. Only CSS, inline SVG, fonts, and images embedded in the theme carry the look.
    - Start from the newest library's coded mock-up page. Only the CEO adds a component, variant, or example; list it in `tests/look/shared-page.ts`.
    - Give each effect a per-component size.
    - Every control, state, and focus ring stays visible with `forced-colors: active`, and no movement is animated under `prefers-reduced-motion: reduce`.
    - Keep the theme's embedded images within a size budget the CEO knows; Mission School's is about 70KB.
    - Stop the `site` preview before `pnpm build`; afterwards clear `site/.next` and restart it.
12. **Agent recreation.** Before tuning the library, have agents recreate the chosen image as closely as they can.
    - Pick crops of about 500 pixels that hold several components. Use one agent for a plain look. For a material look, run two at once, each in its own scratch folder: one on surface, edges, and shadows, one on type, ink, and marks.
    - Tell each agent it may use any layout, CSS, or SVG and need not use our components. Forbid canvas, copied pixels, and changes to the repo.
    - Give each agent the crops, the source photos, the screenshot and scoring scripts, and the current library's score. Under 10 is the target, under 5 is good, under 2 is best.
    - Ask for two things: the scored replica, and a `recipe.html` that gets the look with reusable CSS only, on live text at any size.
    - Ask for measurements as tables: colours, grain strength by detail size, shadow darkness by distance, ink edge profile, stroke widths, tear depth by element size. Ask also for what failed, what is not reusable, and what was not checked.
    - Re-render and re-score every page yourself, search it for canvas and copied images, and look at the recipe beside the image.
    - Port the measured values into the kit scripts and theme. Leave out traced outlines, per-letter nudges, and hand-placed lines.
13. **Close match.** Match one crop with the library's own components, then carry what it teaches to every component.
    - Reproduce one of the agents' crops at its pixel size on a noindex `/mockups/<library>/study` page, inside a `data-study` element, with the scraps or lines around it.
    - Material looks come from photos: generate plain source photos with `generate.py`, save them in `docs/mockups/<library>/<kit>/`, and turn them into tiles with a script like `paper_kit.py`. The tiles ship inside the theme as data URIs.
    - Make one 512px grain tile at the photo's own scale, with folds removed. Layer it at four unrelated sizes with `soft-light`, under a paper-colour layer in `color` blend.
    - Measure the shadow's darkness by distance from the edge, and the ink's edge profile, before adding blur or glow.
    - Run `screens.mjs` on the study page with `[data-study]` as the region, then `close_match.py` on `screen-1.png`.
    - Keep each version's study screenshot. Compare grain strength with `close_match.py`, using the version the CEO liked as the image, before calling a change better.
    - Draw hand marks with `pencil_kit.py`, each at the size it renders.
    - Draw inked lines as clean vectors, with no displacement filter.
    - A box-edge hairline on a masked layer needs a 1px `clip-path` inset. Leave a repeated mask tile's outermost rows clear. Never put `filter` or `translate` on a masked layer; cast shadows from a second, unmasked shape behind it.
14. **Reactions.** Give each interaction idea one job. Show the CEO an image of each before coding.
    - Match those images like the main crop. For random texture, compare coverage and speck size.
    - Capture frames mid-animation with real mouse and keyboard input, and check that labels stay readable.
15. **Coded review.** Run the checks above. Start the `site` dev server with `preview_start` and open `/mockups/<library>` in the browser pane for the CEO, with the side-by-side sheet. Tune on their notes in the running server until they sign off. Then open the PR. Check the differences in its failed CI run's `look-lock` artifact, then commit that artifact's `tests/look/signed-off/`.
