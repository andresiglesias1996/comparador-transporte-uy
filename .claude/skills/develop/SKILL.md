---
name: develop
description: Implements an approved SPEC with TDD and two background jobs (Sonnet, in a separate worktree of the SPEC branch) that run one after the other; first one writes the tests and checks that they fail; then another implements until they pass, without touching the tests. When done it validates and presents the result to the person. Use it when the person asks to develop a SPEC in state "aprobada" (phase 2 of the SPEC → development → documentation flow).
---

# Develop a SPEC (TDD)

Use it in your main session. The heavy work runs **in the background**, in a separate worktree of the SPEC branch (one folder shared by the two jobs, not the person's main folder)
(ADR 0013), split into **two jobs with separate roles** (ADR 0014):

| Job | Subagent | Does | Never does |
| --- | --- | --- | --- |
| Tests | [`tests-worker`](../../agents/tests-worker.md) (preloads `search-knowledge` and `testing`) | Writes the plan's tests **before** the code and checks that they fail; afterwards measures with mutation testing, strengthens them and fills in the evidence | Implement logic |
| Development | [`dev-worker`](../../agents/dev-worker.md) (preloads `search-knowledge`) | Implements the SPEC until the tests pass | Create or change tests |

They run one at a time: never two jobs in the folder at once. Only their reports come back to your session.
Talk to the person in Uruguayan Spanish; the SPEC, commits and PR text are in Spanish too.

## 1. Check that it can be developed

```powershell
pwsh -NoProfile -File scripts/spec.ps1 list
pwsh -NoProfile -File scripts/spec.ps1 validate SPEC-NNN
```

- The SPEC must be in `aprobada`, with its **test plan and impact analysis** (closed at the end of design, in `specify`).
  If not, **stop** and tell the person: no approval, no development.
- You must be on the SPEC branch (`spec/SPEC-NNN-<slug>`, created from `develop`) with **everything committed**.
  Check with `git status`; if something is missing, commit `docs(spec): aprueba SPEC-NNN`.
- If the SPEC is large, propose splitting it before starting.
- The jobs use a smaller model (Sonnet) because **the SPEC already has the technical design and the test plan**. If `validate` flags
  gaps, go back to `specify` before launching anything.

- **Approval commands:** whenever the person must approve or re-approve, give them the command ready to paste, with their real
  name filled in (never `<name>`).
- **Work in a separate worktree** for the SPEC branch (`git worktree add ../<repo>-spec-NNN spec/SPEC-NNN-<slug>`) and point the
  jobs at that folder, so the person can keep working in the main folder.
- **A project with no base yet** (no `package.json`, no test runner): the base goes **before** the red, without a BLOQUEO.
  One development pass creates only the infrastructure the SPEC lists (manifests, dependencies, runner and TypeScript config, empty
  entry files), with no product logic, texts or tests, committed as `chore(repo): base ...`; then the tests job writes the red.
  Record it as a change in "Cambios durante el desarrollo" with that commit's hash, approved by the person.

Move the SPEC to `en-desarrollo` (`spec.ps1 status SPEC-NNN en-desarrollo`) and commit that change.

### Development notes and stage comments

Each job starts with no context, so the work leaves a trail:

- **Development notes** in `.dev-notes/SPEC-NNN.md` at the root of the worktree (ignored by git, never committed). Create it when
  you move the SPEC to `en-desarrollo`, with a header: SPEC, issue, branch, worktree path and the person's decisions so far.
  Every job reads it **before** touching anything and appends an entry **when it finishes** (format in the `dev-worker` and `tests-worker` subagents).
  You append too: the person's decisions, answers to a BLOQUEO, and what you checked between jobs. Pass the path in every prompt.
  The SPEC's "Desviaciones", the PR text and the stage comments are built from these notes. Delete the file with the worktree after the merge.
- **A comment on the issue at the end of each stage** (base if any, red, green, mutation and evidence, validation), so the person
  can follow progress without the chat: `gh issue comment <n> --body "..."` with the stage, a two- or three-line summary taken
  from the notes, the commit(s) and what comes next.

**While a job runs, do not touch the worktree:** do not edit files, switch branches or commit. You can talk with the person,
search the knowledge base or research. Research notes go on this `spec/` branch, in their own commit, once the job has finished.

## 2. Tests in red

One Agent tool call: `subagent_type: "tests-worker"`, `run_in_background: true`, no `isolation` and no `model` (Sonnet comes from the subagent).
Prompt: "Hacé la primera vuelta (rojo) para la SPEC-NNN (`specs/active/...`).
Trabajá en `<worktree>`; las notas de desarrollo están en `.dev-notes/SPEC-NNN.md`".

When it returns, check the red before going on:

1. Run `run-tests.ps1` yourself: the new tests fail, and fail on the assertion or on `no implementado`, not on syntax, imports or data.
2. "Evidencia de pruebas → Rojo" has one row per scenario. `screen` tests that already pass say `pasa: protege el prototipo`.
3. No test passes without code, except those `screen` tests. If one does, send it back to the same job with `SendMessage`.

## 3. Implement until green

Another Agent tool call with `subagent_type: "dev-worker"` and the same parameters. Prompt: "Implementá la SPEC-NNN. Trabajá en `<worktree>`; las notas de
desarrollo están en `.dev-notes/SPEC-NNN.md`".
When it returns, run `run-tests.ps1`: everything must pass.

## 4. Mutation and evidence

Resume the tests job with `SendMessage` (it keeps its context): "Hacé la segunda vuelta (verde, mutación y evidencia)".
If it adds tests and one fails, resume the development job with `SendMessage` to fix the code, and repeat this step.

## 5. Validate and open the PR

1. **Validate with the `validate-tests` skill**: it checks the plan, the red, the green and that development did not touch any test.
   - `rechazado`: send each point to the job that owns it (tests or development) with `SendMessage`, and validate again.
   - `requiere-revision`: show the person each point; if they accept it, it is signed in the report.
   - `aprobado`: go on.
2. If there are large deviations or unmet criteria, do not open the PR: show the person and decide whether to fix it or send the SPEC back to `en-revision`.
3. **Open the PR to `develop`** with the `open-pr` skill, with the person's OK, using the text development prepared and
   the evidence table (mentions `SPEC-NNN` and `Refs #N`).

## If a job returns a BLOQUEO

Background jobs cannot ask a question and wait: when a decision is missing they stop and their report starts with
`BLOQUEO SPEC-NNN`. You are the bridge to the person.

1. **Present to the person** the problem, the alternatives and the recommendation. Do not decide yourself.
2. **Wait for their decision.**
3. **Update the SPEC before continuing** (the job is stopped, so you may edit):
   - `spec.ps1 status SPEC-NNN en-revision`
   - Adjust design, requirements, criteria or test plan per the decision; in "Cambios durante el desarrollo" fill in Decisión and "Aprobado por".
   - If it is a new business rule, add it to the SPEC (with its proposed `R-xx`). The wiki is updated only in the documentation phase.
   - **The person approves again:** `spec.ps1 status SPEC-NNN aprobada -By <name>` (fails if a change is left undecided).
   - `spec.ps1 status SPEC-NNN en-desarrollo` and commit the updated SPEC.
4. **Resume:** if the decision changes a test, first the tests job (new red); then development. Always with `SendMessage`.

## 6. Present to the person

Summary of the change, deviations and how to try it. **The person reviews and merges the PR into `develop`.**
On merge, the GitHub Action `document` updates the wiki on its own (phase 3). It reaches `main` later, through a `release/` branch.
