---
name: develop
description: Builds an approved SPEC when the person asks for it in the session, with TDD and two background jobs (Sonnet, in a separate worktree of the SPEC branch) that run one after the other; first one writes the tests and checks that they fail, then another implements until they pass without touching the tests. The main session checks the result against the SPEC, updates the wiki in the same branch and opens the PR. Use it when the person asks to develop or build a SPEC.
---

# Develop a SPEC (TDD)

Use it in your main session. The heavy work runs **in the background**, in a separate worktree of the SPEC branch, split into
**two jobs with separate roles** that run one at a time:

| Job | Subagent | Does | Never does |
| --- | --- | --- | --- |
| Tests | [`tests-worker`](../../agents/tests-worker.md) | Writes the plan's tests **before** the code and checks that they fail; afterwards strengthens them (mutation testing if the plan says so) | Implement logic |
| Development | [`dev-worker`](../../agents/dev-worker.md) | Implements the SPEC until the tests pass | Create or change tests |

You are responsible for the result: you check each step yourself and talk with the person. Everything in Uruguayan Spanish.

## The protocol

| Stage | Who | Result |
| --- | --- | --- |
| Test design | Orchestrator + person (`specify`) | Scenarios and oracles in the approved SPEC |
| Red | Tests job | Tests that fail because the behaviour is missing |
| Green | Development job | The minimum implementation that makes them pass |
| Refactor | Development job | Better code, tests still green |
| Verification | Tests job | Quality of the tests; mutation testing where the plan asks for it |
| Audit | Orchestrator (you) | The SPEC is met |

## 1. The go-ahead and the record

- **The go-ahead is the person's, in the session** ("desarrollá la SPEC-NNN"). A comment on GitHub never starts development
  on its own, whoever writes it.
- **The "Aprobada" on the issue is the record** of which version they approved. Read the issue (skill `issues`): if their
  "Aprobada" for the last published version is missing, ask them to leave it before launching the jobs.
- **Same version:** `git rev-parse HEAD:specs/SPEC-NNN-<slug>.md` must match the `Versión:` of the last 🤖 publication comment.
  If not, the SPEC changed after they approved it: tell them and publish the new version (`specify`, step 9).
- Never write the approval yourself.

Then:
- You must be on the SPEC branch with everything committed (`git status`).
- If the SPEC lacks the design or the test plan the jobs need, go back to `specify` before launching anything.
- If it is large, propose splitting it.

## 2. Prepare the worktree and the notes

- **Worktree:** `git worktree add ../<repo>-spec-NNN spec/SPEC-NNN-<slug>`, so the person can keep working in the main folder.
- **Development notes:** `.dev-notes/SPEC-NNN.md` at the root of the worktree (ignored by git), with SPEC, issue, branch and the person's
  decisions so far. Every job reads it before starting and appends an entry when it finishes; you add the person's decisions.
  Pass the path in every prompt. Delete it with the worktree after the merge.
- **Progress on the issue** (skill `issues`): short 🤖 comments when development starts, on a block, when the SPEC needs a new
  approval, and when the PR is open.
- **A project with no base yet** (no `package.json` or test runner): first one development pass that creates only the
  infrastructure the SPEC lists, committed as `chore(repo): base ...`; then the red.

**While a job runs, do not touch the worktree.** You can talk with the person, search or research.

## 3. Tests in red

Agent tool: `subagent_type: "tests-worker"`, `run_in_background: true`, no `isolation` or `model`.
Prompt: "Hacé la primera vuelta (rojo) para la SPEC-NNN (`specs/SPEC-NNN-<slug>.md`). Trabajá en `<worktree>`; las notas de
desarrollo están en `.dev-notes/SPEC-NNN.md`".

When it returns, run `run-tests.ps1` yourself: the new tests fail on the assertion or on `no implementado`, not on syntax,
imports or data. A test that passes without code proves nothing (except a `screen` test that protects the approved prototype):
send it back with `SendMessage`.

## 4. Implement until green

Agent tool with `subagent_type: "dev-worker"` and the same parameters. Prompt: "Implementá la SPEC-NNN. Trabajá en `<worktree>`;
las notas de desarrollo están en `.dev-notes/SPEC-NNN.md`". When it returns, run `run-tests.ps1`: everything passes.

Then resume the tests job with `SendMessage`: "Hacé la segunda vuelta (verde y mutación si el plan la pide)". If it adds a test
that fails, resume the development job to fix the code.

## 5. Review it yourself

Look at the result against the SPEC, as the person would:

- Every `E-n` scenario of the plan has its test, and the test checks what the plan says (expected result and oracle).
- Every `CA-n` is met.
- The development job did not touch tests: `git log --format='%h %s' <first red commit>..HEAD -- '*.test.*' e2e/` shows only `test(` commits.
- `npm run lint`, `npm run format:check`, `npm run typecheck` and `run-tests.ps1` pass.

If something is off, send it to the job that owns it. If what is off is the SPEC itself, take it to the person.

## 6. Wiki and PR

1. **Update the vaults** with what was built (rules, data, architecture, decisions), following
   `.claude/skills/search-knowledge/references/writing-notes.md`. Commit on the same branch (`docs(wiki): …`).
2. **Open the PR to `develop`** with the `open-pr` skill: `SPEC-NNN`, `Closes #N` and the evidence table (scenario, test, result).
3. Tell the person: summary, deviations and how to try it. Alfred reviews the PR; **the person merges it.**

## If something is missing or not viable (BLOQUEO)

Background jobs cannot ask and wait: when a decision is missing they stop with a report that starts with `BLOQUEO SPEC-NNN`.

1. Present to the person the problem, the alternatives and your recommendation. Do not decide yourself.
2. With their decision, update the SPEC (record it in "Cambios durante el desarrollo") and commit.
3. Any change to the SPEC file is a new version: publish it in the issue (`specify`, step 9) and wait for the person's "Aprobada"
   before resuming.
4. Resume with `SendMessage`: first the tests job if a test changes, then development.
