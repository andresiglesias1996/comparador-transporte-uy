---
name: start-change
description: Decides how a change the person asks for enters the repo, before touching any file. Classifies it (with or without a SPEC, which branch), tells the person the path and why, waits for their OK and then starts it (issue and specify, a fix/docs/ci/data branch, or research). Use it whenever the person asks to add, change, fix or remove anything in this repo (a feature, a calculation rule, a bug, data, docs, a skill or CI), even if it looks small.
---

# Start a change

Run by the main session, talking with the person in Uruguayan Spanish. **Do not touch any file before the person agrees with the path (step 3).**

## 1. Understand the request

- Search what it touches with `search-knowledge`: rules `R-xx`, screens, architecture, decisions (ADR).
- If it is ambiguous, ask before classifying.
- If it mixes independent changes, split it: each one gets its own path and its own PR.

## 2. Pick the path

A change is **trivial** when it does not change calculation rules (`R-xx`), design, acceptance criteria or what the person sees
on the web: a typo, a setting, a test broken for an unrelated reason. **If in doubt, it goes with a SPEC.**

| The change | Path | SPEC | Branch (from `develop`) |
| --- | --- | --- | --- |
| Feature, calculation rule or technical improvement of the product | Issue → `specify` → the person approves → `develop` → `validate-tests` → PR | Yes | `spec/SPEC-NNN-<slug>` (`specify` creates it) |
| Bug that changes behaviour | The same; the SPEC may be short, with a scenario that reproduces the bug | Yes | `spec/SPEC-NNN-<slug>` |
| Trivial fix | Branch → PR | No | `fix/<issue>-<topic>` |
| Data (prices, tariffs, taxes) | Branch → PR with sources and validity (format of each value: note `vaults/technical/conventions.md`) | No | `data/<YYYY-MM-DD>-<topic>` |
| Research that is part of a change | `research` skill; the notes go in that change's PR, in their own commit | — | The change's branch (no branch of its own) |
| Research-only issue, with no code | `research` skill → PR with the notes | No | `research/<topic>` |
| Wiki, skills, `AGENTS.md`, `CONTRIBUTING.md` | Branch → PR | No | `docs/<topic>` |
| Workflows and checks (`.github/`) | Branch → PR | No | `ci/<topic>` |
| Dependencies | Dependabot opens the PR → checks → the person merges | No | `dependabot/...` (Dependabot creates it) |

**One issue = one PR.** Everything a change needs (SPEC, research, code, tests, validation) goes in its PR, each part in its own commit.
Topics in lowercase with hyphens. A skill or workflow change goes without a SPEC even if it is large, as long as it does not change what the web does.

## 3. Tell the person and wait

In a few lines:
- what you understood, in one sentence;
- the path and **why** (which criterion of step 2 decides it);
- what happens next and what they will have to approve.

Wait for their answer. **The person decides:** if they pick another path, follow it. If that skips a SPEC for something that changes
rules or behaviour, say the risk once and then follow their decision.

## 4. Start

- **With a SPEC:** if there is no issue, propose its text (type, goal and what is known) and create it with the person's OK
  (`gh issue create`, label `status:new`). Then follow the `specify` skill.
- **Research:** follow the `research` skill.
- **Without a SPEC:**
  1. `git switch develop`, `git pull`, `git switch -c <branch>`.
  2. Make the change. If it touches notes, follow `.claude/skills/search-knowledge/references/writing-notes.md`.
  3. Commit with Conventional Commits in Spanish: `tipo(alcance): qué hace, en imperativo`
     (types `fix`, `docs`, `data`, `ci`, `chore`, `refactor`; scopes `web`, `api`, `engine`, `data`, `wiki`, `ci`).
  4. Open the PR with the `open-pr` skill.

## Issue lifecycle

Every issue goes through these steps; each one is done by the skill or job named here.

| Step | Issue state | Who moves it |
| --- | --- | --- |
| Created (may be incomplete) | `status:new` | The issue template, this skill, or `dogfood` for confirmed production bugs |
| Prepared: goal, problem, scope and criteria; SPEC in `en-revision` | `status:ready` | `specify` |
| Approved for development (together with the SPEC in `aprobada`) | `status:approved` | **Only the person** |
| Change PR to `develop` (with or without a SPEC), checks and tests green | stays open (`Refs #N`) | `develop` or this skill, with `open-pr` |
| Merged into `develop`: the change is evaluated and documented; `## Trazabilidad` comment and documentation PR with `Closes #N` | stays open | Action `document` (`document-changes`), on every merged PR, with the exclusions listed below |
| Closed | closed | Job `close-issues`, when the person merges the documentation PR |

**An issue is closed when its change is documented**, never by the change PR. There is no separate issue to document a change.
A hand-made `docs/` PR (wiki, skills, guides) is itself the documentation: it says `Closes #N` and gets the `documentation` label.
The Action `document` does not run for `docs/`, `release/`, `dependabot/` or `main` PRs, nor for PRs labelled `documentation`.
If it runs and finds nothing to change in the wiki, it opens no PR: today the issue stays open, so tell the person to check it and close it.

## Limits

- Never commit to `main` or `develop`, never merge and never approve a SPEC: the person does.
- Never skip or disable a check to move faster.
