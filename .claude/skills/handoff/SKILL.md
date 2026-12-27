---
name: handoff
description: Current project state, next work, parked questions, and gotchas. Use at the start of every session, and update it when the state or next work changes.
---

# Handoff

Current state and next work. Rewrite this file (`.claude/skills/handoff/SKILL.md`) when stale; never log history.

## State

- stylesheaf.dev is live with three libraries: Mission School, Indiecraft, and Proof.
- Open issues: enhancements #7 to #12, and one per remaining library, #15 to #18.

## Next

1. Corporate Cyberspace (#17), on the `corporate-cyberspace` branch: tune the look and motion with the CEO at `/mockups/corporate-cyberspace`. After sign-off, add its site pages and home slice, set it `live`, and open the PR.

## Parked

- React Aria as a third base.
- Our own MCP server.

## Gotchas

- `.claude/hooks/require_reviews.py` blocks a merge until each required review has a PASS comment on the PR.
- `pnpm test:blackbox` serves the last build in `site/out`; run `pnpm build` first.
- The look lock runs on CI only. To accept a new look, commit `tests/look/signed-off/` from the failed run's `look-lock` artifact.
- An unquoted `: ` in an agent `description` breaks loading. Agent, skill, and hook changes need a session restart.
