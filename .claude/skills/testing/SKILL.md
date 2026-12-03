---
name: testing
description: Guide to decide which tests a change needs by its size and complexity, and to design, write and strengthen them with TDD (red first, then green), proving they catch errors with selective mutation testing and coverage. The tests job of the develop skill (tests-worker) and the main session in a small change follow it; the developer does not write tests, and the main session reviews them against the SPEC before the PR.
---

# Testing: tests that catch errors

A good test **fails when the code is wrong**. The SPEC brings acceptance scenarios (input, expected result and oracle); the tests
job decides how to cover them and writes the tests **before** the code. Test names and the evidence are in Spanish.
Commands and thresholds: `testing.config.json`.

## Tests by size

Tests are worth their maintenance only when they prove something the change needs. How many and which depend on the size
(`start-change`) and the complexity, not on a quota per criterion:

| Size | Tests | Who writes them |
| --- | --- | --- |
| Small with behaviour (a bug, a small logic change) | One test that reproduces it, red before the fix | The main session, in a `test(` commit before the fix |
| Small without behaviour (docs, config, data) | None: the CI check or a manual check that proves it (`ci` / `manual`) | — |
| Medium | TDD for logic and behaviour; mutation testing only if it touches `R-xx` rules, calculations or critical logic | `tests-worker` |
| Large | Medium's, plus an `integration` or `e2e` test per flow that crosses parts | `tests-worker`, per task |

Within any size, by kind of change:

| Kind of change | TDD |
| --- | --- |
| Business rules, calculations, tariffs, data processing, API and services | Yes |
| Bug fixes | Yes: first a test that reproduces the bug |
| Visual changes | Partial: `screen` tests on the states of the approved prototype |
| Configuration and documentation | No: a CI check or a person verifies it (`ci` / `manual`) |
| The prototype's interactive wrapper (`*.prototype.tsx`) | No |

TDD does not make a wrong oracle right: if the expected result is wrong, everything passes and the feature is still wrong.

## Stages

| Stage | What you do | Tool |
| --- | --- | --- |
| Design | Per scenario, which test types cover it, with which data and assertions | [testing-strategy](references/testing-strategy.md) |
| Red | Write the tests (`E-n` and `R-xx` in the name) and see each one fail on the assertion or on `no implementado`, not on syntax or imports | `scripts/run-tests.ps1` |
| *(development makes them pass)* | | |
| Green | All pass. If one fails, do not adjust it: report it | `scripts/run-tests.ps1` |
| Verify | Mutation testing on the plan's scope (rules, calculations, critical logic); for each surviving mutant, strengthen a test or justify it is equivalent | `scripts/run-mutation.ps1`, [test-quality](references/test-quality.md) |
| Report | Scenario → tests → result, coverage, mutation score and surviving mutants | `scripts/coverage-report.ps1` |

Each script accepts `-ReadOnly` to analyse an existing report without running the tool again.

## Rules

- **The approved plan is not changed.** Extra tests (edge cases, surviving mutants) are named `X-n` and reported. An edge case that
  reveals a missing requirement or rule is a **BLOQUEO**, not something you solve.
- **A test that never failed proved nothing.** That is why it is seen failing first.
- **A test that did not run proved nothing either:** every `E-n` appears in the runner's output; no `.skip`, `.only` or `.todo`
  (lint rejects them), and no assertion that always passes (`expect(true).toBe(true)`).
- **A test only when there is behaviour;** never one written only to have one per scenario.
- **Tests are not adapted to the code.** If the code does not pass, the code is fixed; if the test is wrong, the person decides.
- **Coverage is not quality;** the mutation score is the main measure. Thresholds in `testing.config.json` (mutation ≥ 70% on the
  scope, branches ≥ 75%, lines ≥ 80%) are a guide: if not reached, explain why and the person decides.
- Do not touch tests outside the change, except existing ones whose result the SPEC changes.
- Test commits start with `test(`: that is how the main session sees that only the tests job changed tests.
