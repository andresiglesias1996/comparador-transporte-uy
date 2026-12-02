---
name: start-change
description: Decides how a change the person asks for enters the repo - with or without a SPEC, which branch - tells the person the path in one or two lines and starts it. Use it whenever the person asks to add, change, fix or remove anything in this repo (a feature, a calculation rule, a bug, data, docs, a skill or CI), even if it looks small.
---

# Start a change

Run by the main session, in Uruguayan Spanish. The path is a judgement call shared with the person, not a procedure.

## Pick the path

| The change | Path | Branch (from `develop`) |
| --- | --- | --- |
| Changes what the web does, a calculation rule or the design (feature, bug that changes behaviour, technical improvement of the product) | Issue → `specify` → approval in the issue → `develop` → PR | `spec/SPEC-NNN-<slug>` |
| Small fix that changes no rule, design or criterion (a typo, a setting, an unrelated broken test) | Branch → PR | `fix/<tema>` |
| Data (prices, tariffs, taxes) | Branch → PR with sources and validity | `data/<AAAA-MM-DD>-<tema>` |
| Research on its own, with no code | `research` → PR with the notes | `research/<tema>` |
| Wiki, skills, `AGENTS.md`, `CONTRIBUTING.md` | Branch → PR | `docs/<tema>` |
| Workflows and checks (`.github/`) | Branch → PR | `ci/<tema>` |

Research that is part of a change goes in that change's branch and PR. If in doubt between a fix and a SPEC, ask the person.

## Tell the person and go

In one or two lines: what you understood, the path and why. If it goes with a SPEC, wait for their OK to open the issue and follow
`specify`. If it is small, start unless they object:

1. `git switch develop`, `git pull`, `git switch -c <branch>`.
2. Make the change. If it touches notes, follow `.claude/skills/search-knowledge/references/writing-notes.md`.
3. Commit with Conventional Commits in Spanish (`tipo(alcance): qué hace, en imperativo`; types and scopes in `CONTRIBUTING.md`).
4. Open the PR with `open-pr`.

## Issues

Searching, creating and following issues, SPEC approvals and closing are in `github-workflow`. In short: search before proposing,
create only with the person's OK, and the `close-issues` workflow closes the issue when its PR is merged into `develop`.

## Limits

Never commit to `main` or `develop`, never merge, and never approve a SPEC: the person does.
