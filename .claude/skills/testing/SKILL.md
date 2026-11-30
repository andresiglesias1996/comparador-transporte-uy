---
name: testing
description: Guide to design, write and improve a change's tests with TDD (red first, then green) and prove they are effective with mutation testing and coverage. The tests job of the develop skill follows it; the developer does not write tests. For the independent validation before the PR there is validate-tests.
---

# Testing: produce tests that catch errors

This skill helps **produce** good tests. The **tests job** (`develop` skill, `tests-worker.md`) follows it and writes the tests
**before** the code (TDD, ADR 0014). The developer does not write tests. Another skill, `validate-tests`, **certifies** them.
The commands for each tool are in `testing.config.json` (repo root). Test names and SPEC evidence are written in Spanish.

## Stages

| # | Stage | What you do | Tool |
| --- | --- | --- | --- |
| 1 | Analyse | Read the SPEC: `CA-n` criteria, **impact analysis**, `E-n` scenarios with their type, oracles, `R-xx` rules and risks | SPEC, `search-knowledge` |
| 2 | Design | Per scenario, data and assertions according to its type (`unit`, `integration`, `screen`, `e2e`, `regression`). `ci` and `manual` scenarios get no test | [testing-strategy](references/testing-strategy.md) |
| 3 | Write | One test (or more) per scenario, with `E-n` and `R-xx` in the name; assertions on the expected result | [test-quality](references/test-quality.md) |
| 4 | Red | Run the tests **before the code**: each fails on the assertion or on `no implementado`, not on syntax or imports | `scripts/run-tests.ps1` |
| — | *(development implements until they pass)* | | |
| 5 | Green | Run the tests: all pass. If one fails, do not adjust it to pass: report it | `scripts/run-tests.ps1` |
| 6 | Mutate | Mutation testing on the change's code, **only if the plan says it applies** (`Mutation testing: no aplica: <motivo>` skips it) | `scripts/run-mutation.ps1` |
| 7 | Improve | For each surviving mutant: add or strengthen a test, or justify that it is equivalent | [test-quality](references/test-quality.md) |
| 8 | Report | Fill in the SPEC's "Evidencia de pruebas": Rojo, Verde, coverage and mutation score | `scripts/coverage-report.ps1` |

```powershell
pwsh -NoProfile -File .claude/skills/testing/scripts/run-tests.ps1
pwsh -NoProfile -File .claude/skills/testing/scripts/coverage-report.ps1
pwsh -NoProfile -File .claude/skills/testing/scripts/run-mutation.ps1
```

Each script accepts `-ReadOnly` to analyse an existing report without running the tool again.

## Rules

- **The test plan is approved: do not change it.** You may add extra tests (edge cases or surviving mutants) named `X-n`,
  and report them. If an edge case reveals a missing requirement or a new rule, do not solve it: it is a **BLOQUEO** (see `.claude/skills/develop/tests-worker.md`).
- **A test that never failed proved nothing.** That is why it is written first and seen failing (red); mutation testing confirms it
  still catches errors once the code exists.
- **A red test fails for the right reason:** the assertion or `no implementado`. A syntax, import or data error is not red: it is a broken test.
- **A test only when there is behaviour.** Configuration and existence checks are `ci` or `manual` scenarios, not tests
  (see [testing-strategy](references/testing-strategy.md)). Never write or bend a test to satisfy the validator.
- **Tests are not adapted to the code.** If the code does not pass them, the code gets fixed; if the test is wrong, the person decides.
- **High coverage is not quality:** it says which code ran, not what was verified. Mutation score is the main measure.
- **Thresholds** (in `testing.config.json`): mutation score ≥ 70% on the change's code, branches ≥ 75%, lines ≥ 80%.
  If you do not reach them, explain why in the evidence; validation will flag it for human review.
- Do not touch tests outside the change, except the impact analysis' "Tests existentes afectados".
- Test commits always start with `test(`: validation rejects a test change in any other kind of commit.

## Evidence (stages 4 and 8)

In the SPEC's "Evidencia de pruebas" section (in Spanish):

1. **Rojo:** scenario → test → what it fails with (or `pasa: protege el prototipo` for a `screen` test).
2. **Verde:** scenario → test → result → run.
3. A line `Cobertura: líneas N% · ramas N%`.
4. A line `Mutation score: N% (umbral N%)` and the list of surviving mutants with their justification, if any remain.
   If the plan says mutation does not apply, write `Mutation score: no aplica (<motivo del plan>)`.
