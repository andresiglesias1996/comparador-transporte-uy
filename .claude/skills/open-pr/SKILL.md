---
name: open-pr
description: Opens a pull request in this repo the way the project expects - checks run locally first, base develop, a title in Conventional Commits, the repo template filled in (what changes, traceability, test evidence, deviations, how to try it, checks), Refs or Closes for the issue. Use it whenever a PR is about to be opened, from start-change, develop or by hand. It never merges.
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
pwsh -NoProfile -File scripts/spec.ps1 validate                                         # when there is a SPEC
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
| Evidencia de pruebas | With a SPEC: one row per `E-n` scenario (test, result, run). Without code: "No aplica" and the checks you ran |
| Desviaciones y cambios durante el desarrollo | "Ninguna" or the detail, as in the SPEC |
| Cómo probarlo | Steps for the reviewer |
| Controles | The template's checklist, ticked only if true |

**Issue reference:** an issue is closed when its change is documented, never by the change PR.
- Any change PR (with or without a SPEC: `spec/`, `fix/`, `data/`, `research/`, `ci/`): `Refs #N`, plus `SPEC-NNN` if there is one.
  After the merge, the Action `document` documents it and its PR closes the issue.
- A hand-made `docs/` PR (wiki, skills, guides) is itself the documentation: `Closes #N` and the label `documentation`
  (`gh pr create … --label documentation`), so the `close-issues` job closes the issue when it is merged.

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
- Alfred (Action `review`) comments on every push. Fix what applies, then explain each finding to the person and answer and resolve
  its thread only with their OK: follow "Answering Alfred's findings" in `.claude/skills/review-pr/SKILL.md`.
- The PR can only be merged when the required checks pass and every thread is resolved. **Do not merge it:** the person does.
