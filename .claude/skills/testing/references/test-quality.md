# Test quality

A good test **fails when the code is wrong**. Everything below aims at that.

## Assertions

| Bad | Good | Why |
| --- | --- | --- |
| `expect(r).toBeDefined()` | `expect(r).toBe(52)` | The first passes with any value |
| `expect(() => f()).not.toThrow()` | `expect(f()).toEqual(expected)` | Running does not mean it is right |
| `expect(cost).toBe(km * price)` | `expect(cost).toBe(6.33)` | Copying the code's formula repeats its error (no independent oracle) |
| `toBeTruthy()` on an expected boolean | `toBe(false)` | `toBeTruthy` accepts many values |
| No assertion, just a huge snapshot | Assertions on the fields that matter | A snapshot gets updated without thinking |

The expected value comes from the plan's **oracle** (hand calculation with the rule, a `current-values` value with its source, golden set), not from the code.

## Mocks

- Mock **the edges** (network, clock, external services), never the logic under test.
- If you mock the function that calculates, the test proves nothing.
- Recorded service responses: store them with their date and where they came from.

## Flaky tests

- No dependency on the current time, execution order or the network: inject the clock and the data.
- If a test fails sometimes, do not retry it: fix the cause or mark it and report it.

## Mutation testing

The tool introduces small errors in the code (changing `>` to `>=`, `+` to `-`, deleting a block) and runs the tests.
If no test fails, the error **survives**: that behaviour is not verified.

| Mutant status | What it means | What to do |
| --- | --- | --- |
| Killed / Timeout | A test caught it | Nothing |
| Survived | No test caught it | Add or strengthen a test that fails with that change |
| NoCoverage | No test runs that line | A scenario is missing or it is dead code |
| Equivalent | The change does not alter behaviour (e.g. reordering additions) | Justify it in the evidence; do not add useless tests |

Prioritize surviving mutants in the calculation engine and at rule edges (`<` vs `<=`, brackets, rounding).

## Coverage

- **Branch** coverage is more useful than line coverage.
- 100% coverage with weak assertions is worth nothing; that is why the mutation score rules.
- Uncovered code in the change: either a scenario is missing or the code is unnecessary.
