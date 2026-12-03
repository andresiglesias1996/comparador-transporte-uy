---
name: develop
description: Builds an approved medium or large SPEC when the person asks for it in the session, with TDD and two background jobs (Sonnet, in a separate worktree of the SPEC branch) that run one after the other; first one writes the tests and checks that they fail, then another implements until they pass without touching the tests. A large SPEC is built task by task from its plan, with fresh jobs per task and one PR per phase. The main session checks the result against the SPEC, updates the wiki and DESIGN.md and opens the PR. Use it when the person asks to develop or build a SPEC.
---

# Develop a SPEC (TDD)

You (the main session) coordinate and answer for the result; two subagents do the heavy work in the background, one at a time.
Everything the person reads is in Uruguayan Spanish. A small change does not come here (`start-change`).

| Stage | Who | Result |
| --- | --- | --- |
| Test design | Person + you (`specify`) | Scenarios and oracles in the approved SPEC |
| Red | [`tests-worker`](../../agents/tests-worker.md) | Tests that fail because the behaviour is missing |
| Green and refactor | [`dev-worker`](../../agents/dev-worker.md) | The minimum that passes, then cleaner code, tests still green |
| Verification | `tests-worker` | Coverage, and mutation testing where the plan asks for it |
| Audit | You | The SPEC is met and nothing is left unfinished |

## Steps

1. **Go-ahead and record.** Development starts when the person asks for it in the session; a GitHub comment never starts it.
   Their "Aprobada" on the issue is the record: if it is missing for the last published version, ask them to leave it. Check the
   version: `git rev-parse HEAD:specs/SPEC-NNN-<slug>/spec.md` matches the `Versión:` of the last 🤖 publication comment (and
   `plan.md` its `Plan:`); if not, the SPEC changed after the approval: tell them. If the SPEC lacks the design or the test plan, go
   back to `specify`.
2. **Prepare.** Everything committed on the SPEC branch; a worktree for it (`git worktree add ../<repo>-spec-NNN spec/SPEC-NNN-<slug>`)
   so the person keeps their folder; the notes file as [dev-notes.md](dev-notes.md) says; a 🤖 comment on the issue (skill `issues`)
   that development starts. A project with no base yet (no `package.json` or test runner): first a development pass that creates only
   the infrastructure the SPEC lists (`chore(repo): base …`).
3. **Red.** Agent `tests-worker`, `run_in_background: true`, no `isolation` or `model`: "Hacé la primera vuelta (rojo) para la
   SPEC-NNN (`specs/SPEC-NNN-<slug>/spec.md`). Trabajá en `<worktree>`; las notas están en `.dev-notes/SPEC-NNN.md`". When it returns,
   run `run-tests.ps1`: the new tests fail for the right reason. Send back anything that passes without code.
4. **Green.** Agent `dev-worker`, same parameters: "Implementá la SPEC-NNN. Trabajá en `<worktree>`; las notas están en
   `.dev-notes/SPEC-NNN.md`". When it returns, `run-tests.ps1`: everything passes.
5. **Verify.** `SendMessage` to the tests job: "Hacé la segunda vuelta (verde, cobertura y mutación si el plan la pide)". If a new
   test fails, `SendMessage` to the development job to fix the code.
6. **Audit**, as the person would:
   - every scenario is covered by tests that check what the plan says, and every `E-n` appears in the runner's output (a file the
     runner did not pick up, or 0 tests, proves nothing); every criterion is met;
   - nothing is left unfinished: `npm run lint` passes, which rejects `no implementado`, `TODO`, `FIXME`, `.skip`, `.only` and `.todo`;
   - only `test(` commits changed tests since the red (`git log --format='%h %s' <primer commit rojo>..HEAD -- '*.test.*' e2e/`);
   - the diff meets the "Reglas de calidad" of `AGENTS.md` and nothing is there that no criterion, rule or scenario needs;
   - lint, format, types and tests pass.
   Send what is off to the job that owns it; take problems with the SPEC itself to the person.
7. **Wiki and PR.** Update the vaults with what was built (`.claude/skills/search-knowledge/references/writing-notes.md`) and
   `DESIGN.md` with any new pattern or component, commit on the same branch, and open the PR with `open-pr` (`Closes #N`, the evidence
   from the tests job's report). Tell the person: summary, deviations and how to try it. They merge.

**While a job runs, do not touch the worktree** (no edits, commits or branch switches); you can talk, search or research.

**At most two attempts.** If the same failure (a test that does not pass, an audit item, a surviving mutant) comes back after two
rounds between the jobs, stop the loop and take it to the person with the evidence: what was tried and what still fails.

## Large SPEC: by tasks

Follow `plan.md`, phase by phase and task by task in dependency order. For each task, steps 3 to 6 with **fresh jobs** (a new Agent
call, not `SendMessage` to the previous task's job), adding to each prompt "Solo la tarea T-n de `specs/SPEC-NNN-<slug>/plan.md`":
the tests job writes that task's tests in red, development makes them pass, the tests job verifies, and you audit against the task's
"Se comprueba con" and "Falso verde". The notes file carries the context between tasks.

When a phase's tasks are done, step 7 for that phase: the PR says `Parte de #N` and only the last phase's says `Closes #N`. The next
phase starts from an updated `develop` once the previous PR is merged, on `spec/SPEC-NNN-<slug>-fN`. If a task shows the plan does
not work (an order that cannot be, a task that does not fit), it is a BLOQUEO: the plan changes with the person and is approved again.

## If a job returns a BLOQUEO

Jobs cannot ask and wait: when a decision is missing they stop with `BLOQUEO SPEC-NNN`.

1. Present the problem, the alternatives and your recommendation to the person, and wait for their decision.
2. Update the SPEC ("Cambios durante el desarrollo") or the plan, commit, and publish the new version in the issue (`specify`,
   "Prepare it for approval").
3. When the person confirms, resume with `SendMessage`: first the tests job if a test changes, then development.
