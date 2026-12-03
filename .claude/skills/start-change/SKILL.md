---
name: start-change
description: Decides how a change the person asks for enters the repo - its issue, whether it is small, medium or large (with evidence from the code), and its branch - diagnoses a bug before choosing, tells the person the path and leads it, stopping only where the person decides. Use it whenever the person asks to add, change, fix or remove anything in this repo or reports a bug (a feature, a calculation rule, data, docs, a skill or CI), even if it looks small.
---

# Start a change

Run by the main session, in Uruguayan Spanish. You lead the change from start to end: propose, do or delegate, and at each stop
tell the person what they decide and what comes next. Between stops you work on your own.

## 1. The issue

Every change has an issue, a bug and a docs change too (skill `issues`: search first, create with the person's OK). A bug's issue
says how to reproduce it.

## 2. Diagnose a bug

Before choosing a size or a solution, follow [diagnose.md](diagnose.md): causes with evidence, a second agent that challenges them,
neighbouring cases, and two or three solutions. The person picks the solution; the diagnosis goes to the issue as a 🤖 comment.

## 3. Pick the size

What sets the size is the decisions to make, not the number of files. Look at the code first (`Explore` for a wide sweep) and the
vaults (`search-knowledge`), and propose the size with the evidence:

| Size | When | Path | Branch (from `develop`) |
| --- | --- | --- | --- |
| Small | One evident path, inside one part (engine, data, API, web, docs or CI), no design decision, no new rule | Issue → branch → PR | By type, below |
| Medium | It crosses parts, needs a design decision, adds or changes a calculation rule, or changes a screen | Issue → `specify` → approval → `develop` → PR | `spec/SPEC-NNN-<slug>` |
| Large | Several results that are worth something on their own | Issue → `specify` with `plan.md` → approval → `develop` by tasks → one PR per phase | `spec/SPEC-NNN-<slug>` |

Small branches: `fix/<tema>` (bugs and fixes), `data/<AAAA-MM-DD>-<tema>` (values, with sources and validity), `research/<tema>`
(research alone, skill `research`), `docs/<tema>` (wiki, skills, `AGENTS.md`, `CONTRIBUTING.md`, `DESIGN.md`), `ci/<tema>` (`.github/`).
Research that is part of a change goes in that change's branch. In doubt between two sizes, propose the larger and say why.

**Stop 1:** in a few lines, what you understood, the size with its evidence and the path. The person confirms or changes it.
Medium and large continue in `specify`.

## 4. Small: do it

1. `git switch develop`, `git pull`, `git switch -c <branch>`.
2. If the issue's criteria are not clear, agree them with the person first (stop 2).
3. **Behaviour (a bug or a small logic change):** first a test that reproduces it and fails for the right reason, in its own
   `test(` commit; then the fix, in a commit that does not touch tests. Check the neighbouring cases from the diagnosis.
   **No behaviour** (docs, config, data): the check or the manual verification that proves it (`testing`, "Tests by size").
   If it touches notes, follow `.claude/skills/search-knowledge/references/writing-notes.md`.
4. Before the PR: lint, format, types and tests pass, and the diff meets the "Reglas de calidad" of `AGENTS.md`. If along the way a
   design decision or a new rule shows up, stop: it is no longer small, tell the person.
5. Commit with Conventional Commits in Spanish (types and scopes in `CONTRIBUTING.md`) and open the PR with `open-pr`.

## Limits

Never commit to `main` or `develop`, never merge, and never approve a SPEC: the person does.
