---
name: develop
description: Builds an approved SPEC when the person asks for it in the session, with TDD and two background jobs (Sonnet, in a separate worktree of the SPEC branch) that run one after the other; first one writes the tests and checks that they fail, then another implements until they pass without touching the tests. The main session checks the result against the SPEC, updates the wiki in the same branch and opens the PR. Use it when the person asks to develop or build a SPEC.
---

# Develop a SPEC (TDD)

You (the main session) coordinate and answer for the result; two subagents do the heavy work in the background, one at a time.
Everything the person reads is in Uruguayan Spanish.

| Stage | Who | Result |
| --- | --- | --- |
| Test design | Person + you (`specify`) | Scenarios and oracles in the approved SPEC |
| Red | [`tests-worker`](../../agents/tests-worker.md) | Tests that fail because the behaviour is missing |
| Green and refactor | [`dev-worker`](../../agents/dev-worker.md) | The minimum that passes, then cleaner code, tests still green |
| Verification | `tests-worker` | Mutation testing where the plan asks for it |
| Audit | You | The SPEC is met |

## Steps

1. **Go-ahead and record.** Development starts when the person asks for it in the session; a GitHub comment never starts it.
   Their "Aprobada" on the issue is the record: if it is missing for the last published version, ask them to leave it. Check the
   version: `git rev-parse HEAD:specs/SPEC-NNN-<slug>.md` matches the `Versión:` of the last 🤖 publication comment; if not, the SPEC
   changed after the approval: tell them. If the SPEC lacks the design or the test plan, go back to `specify`; if it is large,
   propose splitting it.
2. **Prepare.** Everything committed on the SPEC branch; a worktree for it (`git worktree add ../<repo>-spec-NNN spec/SPEC-NNN-<slug>`)
   so the person keeps their folder; the notes file as [dev-notes.md](dev-notes.md) says; a 🤖 comment on the issue (skill `issues`)
   that development starts. A project with no base yet (no `package.json` or test runner): first a development pass that creates only
   the infrastructure the SPEC lists (`chore(repo): base …`).
3. **Red.** Agent `tests-worker`, `run_in_background: true`, no `isolation` or `model`: "Hacé la primera vuelta (rojo) para la
   SPEC-NNN (`specs/SPEC-NNN-<slug>.md`). Trabajá en `<worktree>`; las notas están en `.dev-notes/SPEC-NNN.md`". When it returns, run
   `run-tests.ps1`: the new tests fail for the right reason. Send back anything that passes without code.
4. **Green.** Agent `dev-worker`, same parameters: "Implementá la SPEC-NNN. Trabajá en `<worktree>`; las notas están en
   `.dev-notes/SPEC-NNN.md`". When it returns, `run-tests.ps1`: everything passes.
5. **Verify.** `SendMessage` to the tests job: "Hacé la segunda vuelta (verde y mutación si el plan la pide)". If a new test fails,
   `SendMessage` to the development job to fix the code.
6. **Audit**, as the person would: every scenario is covered by tests that check what the plan says; every criterion is met; only
   `test(` commits changed tests since the red (`git log --format='%h %s' <primer commit rojo>..HEAD -- '*.test.*' e2e/`); lint,
   format, types and tests pass. Send what is off to the job that owns it; take problems with the SPEC itself to the person.
7. **Wiki and PR.** Update the vaults with what was built (`.claude/skills/search-knowledge/references/writing-notes.md`), commit on the
   same branch, and open the PR with `open-pr` (`Closes #N`, the evidence from the tests job's report). Tell the person: summary,
   deviations and how to try it. They merge.

**While a job runs, do not touch the worktree** (no edits, commits or branch switches); you can talk, search or research.

## If a job returns a BLOQUEO

Jobs cannot ask and wait: when a decision is missing they stop with `BLOQUEO SPEC-NNN`.

1. Present the problem, the alternatives and your recommendation to the person, and wait for their decision.
2. Update the SPEC ("Cambios durante el desarrollo"), commit, and publish the new version in the issue (`specify`, "Prepare it for approval").
3. When the person confirms, resume with `SendMessage`: first the tests job if a test changes, then development.
