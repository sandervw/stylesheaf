# Glossary

The ubiquitous language of Stylesheaf, one line per term, grouped by bounded context. Code, issues, use cases, and UI copy use these names. Add a new term here in the same PR that introduces it. A word means one thing inside its context; where two contexts share a word, the entries say how they differ.

## Catalog

- **Aesthetic:** a historical visual style that inspires a library.
- **Library:** one aesthetic's components and theme.
- **Status:** `mocking`, `signed-off`, or `live`.
- **Component:** one UI element, named as in shadcn.
- **Primitive-backed component:** one that wraps a headless primitive, with a variant per base.
- **Plain component:** one with a single source for both bases.
- **Material:** a plain component that others are made of.
- **Base:** `base-ui` or `radix`.
- **Variant:** one base's source for a component.
- **Style:** the shadcn style in a developer's `components.json`.
- **Theme:** a library's CSS variables, fonts, and textures.
- **Registry:** the JSON files the shadcn CLI installs from.
- **Registry item:** one installable component or theme.
- **Install command:** the command that adds a registry item.
- **Part:** one piece a component exports.

## Site

- **Slice:** one library's band on the home page.

## Review

- **Direction:** the look the CEO picks for a library.
- **Coded mock-up:** a site page showing a library's components.
- **Sign-off:** the CEO's approval of a look.
- **Look lock:** screenshot comparisons that fail CI when a signed-off look changes.
