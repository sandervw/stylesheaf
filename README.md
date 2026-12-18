# Project template

A starting point for any project built with code. Languages, frameworks, services, and folder layout are decided per project in a planning session.

## Start a project

```bash
gh repo create <name> --template sandervw/project-template --private --clone
```

Then open the new folder in Claude Code and run `/kickoff`. The CTO agent walks you through the idea and every decision, one question at a time, with researched options and tradeoffs, then fills in the docs, tooling, and backlog.

Needs Python 3.10 or newer (hooks and checks), the GitHub CLI, Claude Code, and the installs of each [checker language pack](.claude/skills/simple-code/SKILL.md#language-packs) the project uses.

## What every project gets

- **Always a repo, always agent-built.** You are the CEO; a CTO agent plans, builds, reviews, merges, and deploys through PRs, and handles every secret itself. `CLAUDE.md` is its manual; `/handoff` its running notes.
- **Domain-driven design.** A pure functional core split into bounded contexts, adapter shells with no business rules, a glossary, and a machine-checked boundary rule.
- **Simple code.** Seven practices and house rules in the [`simple-code` skill](.claude/skills/simple-code/SKILL.md), checked on every edit and in CI.
- **Fewest tests possible.** A tester agent that cannot see the code writes exactly one black-box test per user-side use case. Integration tests cover storage, services, and hardware. No unit tests. The black-box suite fails past 90 seconds.
- **Three reviewers.** Simplicity, architecture, and security, each once per PR, with a hook that blocks merging until they pass.
- **Current docs, no history.** Docs describe the design as it is now; tradeoffs live in research briefs.

## What kickoff decides

The stack, the parts, the black-box surface and its harness, storage, services, environments, deploys, CI steps, engineer agents, MCP servers, and language packs for the checker.

## Layout

```
CLAUDE.md                     CTO manual (placeholders filled at kickoff)
.claude/
  project.json                black-box and merge-gate settings for the hooks
  settings.json               permissions and hooks
  agents/                     blackbox-tester, three reviewers; engineers added at kickoff
  hooks/                      merge gate, doc trim before commit, black-box tester isolation
  skills/kickoff/             planning session, question agenda, engineer agent template
  skills/handoff/             current state and next work, loaded with /handoff
  skills/simple-code/         rules, examples, checker, Python and TypeScript packs
docs/
  vision.md  glossary.md  architecture.md  ceo-todo.md
  use-cases/                  black-box test script
  research/                   tradeoff briefs
.github/                      CI, issue and PR templates, dependabot
```
