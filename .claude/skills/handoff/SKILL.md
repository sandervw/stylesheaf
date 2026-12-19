---
name: handoff
description: Current project state, next work, parked questions, and gotchas. Use at the start of every session, and update it when the state or next work changes.
---

# Handoff

Current state and next work. Rewrite this file (`.claude/skills/handoff/SKILL.md`) when stale; never log history.

## State

- Kickoff done: vision, architecture, glossary, use cases UC-01 to UC-05, research briefs, and tooling are in place. No application code yet.
- Backlog: MVP issues #1 to #6 (`mvp`), post-MVP enhancements #7 to #12.
- stylesheaf.dev is an active Cloudflare zone in the CEO's account; no Worker exists for it yet.
- Reference images for Mission School are local only, in `docs/inspiration/mission-school/` (gitignored).

## Next

1. #1 Scaffold the project.
2. #2 Mission School image mock-ups; the CEO picks a direction.

## Parked

- React Aria as a third base.
- The other five libraries (Indiecraft, Ultramodern Revival, Googie Kitsch, Corporate Cyberspace, Wacky Pomo) and their order; decided after Mission School launches.
- Our own MCP server.

## Gotchas

- `gh pr merge` is blocked by `.claude/hooks/require_reviews.py` until each required review has a PASS comment on the PR.
- When CI runs the black-box suite slower than your machine, split the suite across runners; never raise the worker count.
- An unquoted `: ` in an agent `description` breaks loading. Agent, skill, and hook changes need a session restart.
- Escape backslashes in the blackbox-tester's `safeFlags` regexes as `\\`.
- CI, Preview, and Deploy skip their app steps until `pnpm-lock.yaml` and `wrangler.jsonc` exist; #1 removes those guards.
- `CLAUDE.md` is at the 500-word limit; cut a clause for every one added.
- The shadcn CLI fills `{style}` with the user's full style name; a `base-*` style must map to `/r/base/`.
