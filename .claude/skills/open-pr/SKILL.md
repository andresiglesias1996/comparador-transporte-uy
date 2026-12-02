---
name: open-pr
description: Opens a pull request in this repo the way the project expects and follows it until the merge - checks run locally first, base develop, a title in Conventional Commits, the repo template filled in, Closes for the issue; then Alfred's findings go to the person, and after the merge it checks that the issue was closed. Use it whenever a PR is about to be opened, from start-change, develop or by hand. It never merges.
---

# Open a PR

Everything the person reads (title, body) is in Uruguayan Spanish. Agents open and update PRs; **only the person merges**.

## 1. Before opening

- One issue = one PR. If the branch mixes independent changes, split it first.
- The branch comes from `develop` and is up to date with it (`git fetch` and `git merge origin/develop` if it is behind).
- Run the checks that apply and fix what fails (never disable a check):

```powershell
npm run lint; npm run format:check; npm run typecheck                                  # when there is code
pwsh -NoProfile -File .claude/skills/testing/scripts/run-tests.ps1                      # when there are tests
pwsh -NoProfile -File .claude/skills/search-knowledge/search.ps1 broken                 # when notes changed
```

- No secrets in the diff: keys and tokens go in environment variables or GitHub/Vercel secrets.
- Do not commit local files that are not part of the change (for example `.obsidian/` folders).

## 2. Title

Conventional Commits in Spanish, like a commit: `tipo(alcance): qué hace, en imperativo`. The PR is squash-merged and its title becomes the commit.

## 3. Body

Fill in the repo template (`.github/pull_request_template.md`), every section, in this order:

| Section | What goes in |
| --- | --- |
| Qué cambia | 2-3 lines: what the system or the repo does differently, and why |
| Trazabilidad | Issue, SPEC and ADR, or "No aplica" in each one that does not apply |
| Evidencia de pruebas | With a SPEC: one row per `E-n` scenario (test, result, run), from the tests job's report. Without code: "No aplica" and the checks you ran |
| Desviaciones y cambios durante el desarrollo | "Ninguna" or the detail (what the SPEC records in "Cambios durante el desarrollo") |
| Cómo probarlo | Steps for the reviewer |
| Controles | The template's checklist, ticked only if true |

**Issue reference:** `Closes #N` in the "Issue:" line of Trazabilidad (plus `SPEC-NNN` if there is one); only that line closes issues. The wiki is updated in the same PR, so the issue is done
when it is merged: the `close-issues` workflow closes it (GitHub does not do it on its own for PRs into `develop`).

If the PR depends on another one, or they must be merged together, say so in "Qué cambia".

## 4. Open it

```powershell
git push -u origin <branch>
gh pr create --base develop --head <branch> --title "<title>" --body-file <file>
```

Base `develop` always (only `release/*` and `hotfix/*` go to `main`, and the person opens those). Ready for review, not a draft,
unless the person asks for a draft.

## 5. After opening

- Give the person the PR link.
- Alfred (Action `review`) comments on every push. Explain each finding to the person before fixing anything: they decide which are
  valid, and you answer and resolve threads only with their OK. Follow "Answering Alfred's findings" in `.claude/skills/review-pr/SKILL.md`.
- The CI runs lint, tests and the security checks, and dogfood tries the web. Objective errors that break the CI are fixed
  directly. Do not claim the change is validated while checks are still running.
- The PR can only be merged when the required checks pass and every thread is resolved. **Do not merge it:** the person does.
- After the merge, check that the `close-issues` workflow closed the issue of the "Issue:" line. If it failed, say so; do not claim
  the issue is closed.
