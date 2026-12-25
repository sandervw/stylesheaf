# Glossary

The ubiquitous language of Stylesheaf, one line per term, grouped by bounded context. Code, issues, use cases, and UI copy use these names. Add a new term here in the same PR that introduces it. A word means one thing inside its context; where two contexts share a word, the entries say how they differ.

## Catalog

- **Aesthetic:** a historical visual style that a library is inspired by.
- **Era:** the period an aesthetic comes from, shown beside a library's name.
- **Inspiration source:** the CARI page that describes an aesthetic, when it has one; reference only, never copied.
- **Library:** one aesthetic's set of components and its theme, published together.
- **Status:** where a library stands: `mocking`, `signed-off`, or `live`.
- **Component:** one UI element in a library, named as in shadcn.
- **Primitive-backed component:** a component that wraps a headless primitive, so it has a variant per base.
- **Plain component:** a component built from styled HTML, with one source for both bases.
- **Material:** a plain component that a library's other components are made of, installed with them and left out of its component list.
- **Base:** the headless primitive library a developer's project uses: `base-ui` or `radix`.
- **Variant:** one base's source for a primitive-backed component.
- **Style:** the shadcn style named in a developer's `components.json`; it decides their base.
- **Theme:** a library's CSS variables, fonts, and textures, installed with its first component.
- **Registry:** the set of JSON files the shadcn CLI installs from, under `/r/`.
- **Registry manifest:** the `registry.json` for one base that `shadcn build` turns into registry items.
- **Registry item:** one installable entry in the registry: a component or a theme.
- **Install command:** the one-line shadcn command that adds a registry item to a project.
- **Part:** one piece a component exports, with its own props.
- **Face:** Mission School's generated character; a seed picks its parts, a mood its expression.
- **Clay:** Indiecraft's main material: a lump behind a component's words that takes thumbprints.
- **Wood:** Indiecraft's second material: toy blocks for tabs and typed letters.
- **Thumbprint:** the dent a press leaves in clay, which slowly heals.
- **Bunting:** Indiecraft's alert title, one letter to a flag.
- **Character slot:** a component prop that places a face beside or behind the component.

## Site

- **Slice:** one library's diagonal band on the home page, showing its components, name, and share of the site's title.

## Review

- **Direction:** the look the CEO picks for a library from its image mock-ups.
- **Image mock-up:** a picture of a proposed look, AI-generated or a screenshot of a rough coded page, used to choose a direction.
- **Coded mock-up:** a real page in the site showing a library's components, reviewed locally beside the image mock-ups.
- **Preview link:** the URL where a pull request's build is deployed for review.
- **Sign-off:** the CEO's approval of a look, in a local review or on a preview link.
- **Page match:** the check that every library's coded mock-up page has the same sections, elements, and words.
- **Look review:** a fresh agent's faults in a library's component photos, before the CEO sees them.
- **Look lock:** screenshot comparisons of signed-off pages that fail CI when the look changes.
