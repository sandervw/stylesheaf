---
name: mockups
description: Image mock-up rounds that pick a library's direction with the CEO, then the close match and coded review. Use for any library's mock-ups.
---

# Mock-up rounds

Pick a library's look with the CEO: the look least like any existing web design movement. Other art forms may share it.

Work in the scratchpad, one folder per round. Report each round's image cost and the running total. Wait for the CEO's reaction after every sheet; never run the next round unasked.

## Scripts

In `scripts/`, run with `python` after `python -m pip install --require-hashes -r .claude/skills/mockups/requirements.txt`. `openrouter.py` calls OpenRouter with the user's key.

- `generate.py <round> [id ...]`: makes each image in `<round>/prompts.json`, shaped `{"frame": "sheet" or "page", "library": "<name>", "images": [{"id", "style"}]}`. For `sheet`, `style` is the whole scene, all twelve components included; `page` is a full showcase page (`frames.json`).
- `sheet.py <layout.json> <out.jpg> docs/inspiration/<library>`: a comparison sheet; the layout maps each group to `{"refs": ["01", ...], "images": ["<path>", ...]}`, paths relative to the layout.
- `judge.py <image> ...`: the blind benchmark below.
- `paper_kit.py <kit folder>`: prints Mission School's torn edges, top rim, shadow shapes, and paper grain as theme custom properties, from `texture.jpg` and `strips.jpg`.
- `pencil_kit.py <prefix> [colour] [stroke width] [lightest pressure] [preview folder]`: prints red-pencil marks and a text grain as custom properties, drawn with pressure and paper tooth. Both libraries use width 2.9; Mission School's lightest pressure is 0.75, Proof's the default.
- `press_kit.py <prefix>`: prints Proof's frames, pills, rules, crop marks, focus marks, and ink textures as masks.
- `clay_kit.py docs/mockups/indiecraft/clay-kit registry/indiecraft/theme.css`: rewrites Indiecraft's clay filters, drawn pieces, wood grain, underlines, and accordion seams in its theme. `clay_seams.py` holds the cut edges.
- `clay_slab.mjs <site url> <out.webp>` (run with `node` from the repo): photographs a slab of Indiecraft's clay whose edges and middle repeat, for pieces of any height.
- `kit_splice.py <theme.css> <kit.css>`: replaces the theme's generated `:root` block with fresh kit output.
- `close_match.py <image> <left,top,width,height> <screenshot> <out.jpg> [plain patch]`: scores a coded study against its crop and saves the pair; with a plain patch box, it also prints fine and coarse grain strength.
- `screens.mjs <url> <region selector> <component selector> <folder>` (run with `node` from the repo): screenshots the region on the graphics card at device scales 1, 1.1, 1.25, 1.5, 1.75, and 2, with each component's box. It stops when no graphics card draws the page.
- `edge_scan.py <folder>`: lists the component box edges with a one-pixel line on or just inside them, per scale.
- `slice_art.mjs <site url> <library> <folder>` (run with `node` from the repo), then `slice_art.py <folder> <library> "site/app/(home)/slices"`: retakes a library's home page pictures from `/mockups/<library>/slice`, served by `pnpm preview` after `pnpm build`.
- `social_picture.mjs <site url>` (run with `node` from the repo): retakes the link preview picture from the home page. Run it whenever the home page's look changes.

## Check every look with graphics on

Before showing the CEO any new or changed page:

- Render it on the graphics card, at fractional display scales too.
- Run `screens.mjs` and `edge_scan.py`, and zoom in on every edge the scan lists.
- Look at the screenshots at full size for crooked marks, uneven rows, and pale strips by the scrollbar.

## Apply every look everywhere

- Carry each mark, colour, and state, keyboard focus included, to every component, in both bases, and to every library and mock-up page in the same change.
- When libraries share a mark, each uses it everywhere.
- Search the source for browser defaults that the library has its own version of.
- Show every variant and state in the previews, links included.
- Name each unstyled part to the CEO. Only what the CEO has been shown counts as signed off.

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
11. **Code it.** Build the theme, the twelve components, and the coded mock-up page on the library's branch. Only CSS, inline SVG, fonts, and images embedded in the theme carry the look. Compare full-page screenshots beside the chosen images and fix what differs.
    - Copy the newest library's coded mock-up page: same sections, elements, words, and order. Change only the look, the library's name, and the lines that describe its look.
    - Every library has the twelve components and `empty`. Ask the CEO before adding any other component, variant, or example.
    - Give each effect a per-component size.
    - Every control, state, and focus ring stays visible with `forced-colors: active`, and no movement is animated under `prefers-reduced-motion: reduce`.
    - Keep the theme's embedded images within a size budget the CEO knows; Mission School's is about 70KB.
    - Stop the `site` preview before `pnpm build`; afterwards clear `site/.next` and restart it.
12. **Agent recreation.** Before tuning the library, have agents recreate the chosen image as closely as they can.
    - Pick crops of about 500 pixels that hold several components. Use one agent for a plain look. For a material look, run two at once, each in its own scratch folder: one on surface, edges, and shadows, one on type, ink, and marks.
    - Tell each agent it may use any layout, CSS, or SVG and need not use our components. Forbid canvas, copied pixels, and changes to the repo.
    - Give each agent the crops, the source photos, the screenshot and scoring scripts, the current library's score, and the flat-colour score. Score by mean RGB difference: under 10 is the target, under 5 is good, under 2 is best.
    - Ask for two things: the scored replica, and a `recipe.html` that gets the look with reusable CSS only, on live text at any size.
    - Ask for measurements as tables: colours, grain strength by detail size, shadow darkness by distance, ink edge profile, stroke widths, tear depth by element size. Ask also for what failed, what is not reusable, and what was not checked.
    - Re-render and re-score every page yourself, search it for canvas and copied images, and look at the recipe beside the image.
    - Port the measured values into the kit scripts and theme. Leave out traced outlines, per-letter nudges, and hand-placed lines.
13. **Close match.** Match one crop with the library's own components, then carry what it teaches to every component.
    - Reproduce one of the agents' crops at its pixel size on a noindex `/mockups/<library>/study` page, inside a `data-study` element, with the scraps or lines around it. Align the layout first, then record the score to improve on.
    - Score blank paper against the crop first, as the baseline to beat.
    - Material looks come from photos: generate plain source photos with `generate.py`, save them in `docs/mockups/<library>/<kit>/`, and turn them into tiles with a script like `paper_kit.py`. The tiles ship inside the theme as data URIs.
    - Make one 512px grain tile at the photo's own scale, with folds removed. Layer it at four unrelated sizes with `soft-light`, under a paper-colour layer in `color` blend.
    - Measure the shadow's darkness by distance from the edge, and the ink's edge profile, before adding blur or glow.
    - Run `screens.mjs` on the study page with `[data-study]` as the region, then `close_match.py` on `screen-1.png`. Score each region at small shifts too: a large drop means misplaced, a small one means the wrong font, weight, or colour.
    - Keep each version's study screenshot. Compare grain strength with `close_match.py`, using the version the CEO liked as the image, before calling a change better.
    - Draw hand marks with `pencil_kit.py`, each at the size it renders.
    - Keep inked lines as clean vectors; displacement filters leave one-pixel jogs.
    - Check the coded page with graphics on, as above. A box-edge hairline on a masked layer needs a 1px `clip-path` inset. Leave a repeated mask tile's outermost rows clear. Never put `filter` or `translate` on a masked layer; cast shadows from a second, unmasked shape behind it.
14. **Reactions.** Give each interaction idea one job. Show the CEO an image of each before coding.
    - Match those images like the main crop. For random texture, compare coverage and speck size.
    - Capture frames of every state with real mouse and keyboard input, and check that labels stay readable mid-animation.
15. **Coded review.** Start the `site` dev server with `preview_start` and open `/mockups/<library>` in the browser pane for the CEO, with the side-by-side sheet. Tune on their notes in the running server until they sign off. Then open the PR. Check the differences in its failed CI run's `look-lock` artifact, then commit that artifact's `tests/look/signed-off/`.
