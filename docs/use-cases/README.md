# Use cases

Black-box test script for Stylesheaf. A tester needs only the product's public surface and this folder. Every use case is written from the actor's side: what they do, and what they see, hear, or get back. UC IDs are stable; never renumber them. Add a use case only for a goal no existing one covers; another device, input, setting, or failure is a step in that goal's use case.

Each use case reads: `**UC-NN Title.** Steps: ... Expected: ...`

Actors: **Developer**, **CEO**.

The surface is the built site in a browser, and the shadcn CLI run in the empty Base UI and Radix projects in `tests/fixtures/`.

| Area | File | UC IDs |
|---|---|---|
| Browse and install | [developer.md](developer.md) | UC-01 to UC-04 |
| Review | [review.md](review.md) | UC-05 |

## Not covered

- Look fidelity: the look lock.
- Performance, SEO, and accessibility: Lighthouse CI.
