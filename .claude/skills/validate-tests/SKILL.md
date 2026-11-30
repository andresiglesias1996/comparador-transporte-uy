---
name: validate-tests
description: Validates that a SPEC's tests meet its test plan (traceability, assertions, oracles, execution, TDD order) and issues an aprobado / rechazado / requiere-revision verdict with evidence per scenario. Use it when development and the tests job's second pass are done, before the PR. Whoever wrote the tests never certifies them.
---

# Validate tests against the test plan

The tests job writes the tests before the code, following the `testing` skill (which helps **produce** good tests);
**this skill checks that they really do their job**. The main session runs it (never a background job), on the SPEC branch once
the development job finishes (`develop` skill), and CI runs the automatic part on every PR.
The report `specs/validations/SPEC-NNN.md` is committed on that branch (`test(spec): validación de tests de SPEC-NNN`): `spec.ps1`
requires it to move the SPEC to `implementada`. Write the report's judgement sections in Uruguayan Spanish.

## Three verdicts

| Verdict | When | What follows |
| --- | --- | --- |
| `aprobado` | Every mandatory condition is met and no blocking remarks remain | The PR can be opened or merged |
| `rechazado` | Scenarios without tests, failing tests or proven violations | Back to the job that owns it (tests or development) with the report |
| `requiere-revision` | Something needs human judgement: an unjustified oracle, weak assertions, a `no aplica` scenario, skipped tests | The person decides |

## 1. Automatic checks

```powershell
pwsh -NoProfile -File .claude/skills/validate-tests/validate.ps1 all -Spec SPEC-NNN -Command "<test command>" -JUnit <report.xml>
```

| Action | Checks |
| --- | --- |
| `traceability` | Every scenario `E-n` in the plan has one or more tests that name it. `ci` scenarios (a CI check proves them) need no test; `manual` ones need no test but leave the verdict in `requiere-revision` until the person signs |
| `assertions` | Every test has assertions that check the result (not just that it runs) and the scenario has an oracle. Whether the assertion checks the plan's expected result is your judgement (section 2), not a literal-number match |
| `run` | Runs the tests, reads the JUnit report and records pass / fail / skipped per scenario |
| `quality` | The evidence reports coverage and mutation score (produced with the `testing` skill) and they reach the `testing.config.json` thresholds. If the plan says `Mutation testing: no aplica: <motivo>`, the mutation score is not required |
| `tdd` | Since the `docs(spec): aprueba SPEC-NNN` commit, tests arrived before the code and were only changed by `test(` commits from the tests job (ADR 0014). Compares against `-Base` (default `develop`) |

Also check by hand that "Evidencia de pruebas → Rojo" has every scenario failing for the right reason (the assertion or `no implementado`).

The test command and JUnit report path are in `testing.config.json` (they are confirmed with the web skeleton SPEC).
The script writes `specs/validations/SPEC-NNN.md`.

## 2. Judgement review

The automatic part does not see everything. Read each test next to its scenario and answer, per scenario:

- Does the assertion check **the plan's expected result** or something weaker? (E.g. the plan says "no viable" and the test only checks it does not throw.)
- Does the test check **behaviour** or a copy of the implementation (for example, recomputing the value with the same formula as the code)?
- Do mocks or test data empty the scenario (if the calculation is mocked, nothing is tested)?
- Are the edge cases the plan asks for there?
- Is the oracle legitimate? (A `current-values` value with its source, a hand calculation with rule `R-xx`, a golden-set case.)
- For `ci` and `manual` scenarios: is there really no behaviour to test? A scenario labelled `ci` to skip a test that should exist is
  lowered to `rechazado`. The validator only checks that the named CI check exists, not that it covers the scenario.

Write the answers in the report's "Revisión del criterio" section. **You may lower** a scenario from `aprobado` to `requiere-revision`
or `rechazado` with grounds. **You may not raise** a `rechazado`, nor turn a `requiere-revision` into `aprobado`: the person decides that.

## 3. Close the verdict

- **`rechazado`:** send each point to the job that owns it (tests if the problem is a test; development if it is the code) with `SendMessage`,
  so it fixes it; then validate again.
- **`requiere-revision`:** show the person each point. If they accept them, write `Revisado por: <name>` and their reason in the report.
- **`aprobado`:** go on with the PR.

Copy the per-scenario summary table into the SPEC's "Evidencia de pruebas" and into the PR.

## Rules

- Do not change tests or code: you only validate.
- `spec.ps1` does not let a SPEC reach `implementada` without an `aprobado` report, or a `requiere-revision` one with `Revisado por`.
