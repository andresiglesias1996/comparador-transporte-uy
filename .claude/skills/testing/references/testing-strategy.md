# Testing strategy (operational guide)

How to choose and write the test for each scenario in this project. This guide has what you need to do it.
For background (test levels, what runs in CI, risks, business cases and the properties the calculation always meets),
query the knowledge base with `search-knowledge`.

## When TDD applies

TDD (the test first, seen failing, then the code) is the **default for logic and behaviour**, not a rule for every file changed.
The SPEC's scenarios say what is expected; the tests job writes TDD tests for those about logic and behaviour. A scenario about
configuration or documentation says in its expected result who checks it (a CI job by name, or a person): it gets no test (`ci` or `manual` below).

| Kind of change | TDD |
| --- | --- |
| Business rules, calculations and tariffs | Yes |
| Data processing | Yes |
| API and services | Yes |
| Bug fixes | Yes: first a test that reproduces the bug |
| Visual changes | Partial: `screen` tests on the states of the approved prototype; layout and style are checked by looking |
| Configuration and documentation | No: `ci` or `manual` scenarios |
| Exploring alternatives (prototypes in `design-screens`) | No |

TDD does not make a wrong test right: if the oracle is wrong, everything passes and the feature is still wrong. That is why every
scenario in the SPEC carries its oracle, agreed with the person before approval.

## Which test type for each part

| System part | Type (in the plan) | How |
| --- | --- | --- |
| Calculation engine (rules `R-xx`) | `unit` (with properties) | Pure functions, no network or files. Expected values calculated by hand. Properties the calculation always meets (e.g. a higher petrol price never makes the petrol car better) |
| Data (`data/*.yaml`) | `unit` on the schema | Every value has source, date, validity and status; nothing expired without a warning |
| API (`apps/api`, Fastify) | `integration` with `inject` | Each route: valid input, invalid input (400 with a message) and an external service error, without starting the server |
| Routing and external services | `integration` with recorded responses | Own interface + fixed response (never call the real service in CI). One contract test per service |
| Complete business cases | `regression` (golden set) | Golden-set profiles end to end |
| Screens: states | `screen` (Vitest + Testing Library + axe, in jsdom) on `<Screen>.states.ts` | One case per screen state in the SPEC (empty, loading, error, not viable…): render with that data and check what it shows (warnings, texts, order, verification labels) and accessibility. The tests job writes them before the code; on the approved prototype they may pass from the start |
| Own components in `packages/ui` | `unit`, only if they have logic | E.g. currency format or a label by verification status. A component that only renders gets no test of its own: the `screen` tests cover it |
| Screens: flows | `e2e` (Playwright), few | Only critical flows (enter trips → see results); accessibility check with axe; mobile and desktop screenshots as evidence, not as comparison |

Proportion rule: many unit, some integration, few E2E. One E2E per critical flow, not per criterion.

## A test only when there is behaviour

Before choosing a type, ask: **what behaviour fails if this test fails?** If the answer is "a config file changed" or
"a file exists", it is not a test: it is a check. Such criteria go in the plan as scenarios without a test:

| Type | When | What the plan says |
| --- | --- | --- |
| `ci` | A CI check already proves it (lint, format, typecheck, the tests job itself, a build) | "Datos de entrada" names the job exactly as in `.github/workflows`, in backticks (e.g. job `Lint`) |
| `manual` | Only a person can check it (a deploy, an account setting, a look at production) | "Datos de entrada" says who checks what; the person confirms it when reviewing the PR |

Examples: "the root `package.json` has the scripts" and "the ESLint config bans `fetch` in the engine" were
written as tests and passed before any code existed. They are `ci` (the `Lint` and `Tests` jobs run those scripts and that rule).
Never write a test, or add an assertion, only to have one per scenario.

## Quality measures per change (decided at design time)

The test plan says, for each change, whether mutation testing applies. It is decided in `specify` with the rest of the plan and
approved with the SPEC, not argued when the PR is reviewed:

- **Applies, selectively,** where it really matters: business rules (`R-xx`), calculations and tariffs, critical logic (data
  validation, functions with branches that decide a result). Scope: only those files of the change, never the whole repo
  (`testing.config.json` → `mutacion.alcance`).
- **Why:** green tests are not enough. Mutation testing changes the code on purpose (a `>` for a `>=`, a sign, a constant) and checks
  that some test fails; a surviving mutant is a wrong behaviour the tests would not catch.
- **Does not apply** when there is nothing to mutate: scaffolding, configuration, pure rendering, constants.
  The plan says `Mutation testing: no aplica: <motivo>`.

Coverage is always reported.

**Not tested:** shadcn/ui components (third-party code), Tailwind or the alternatives' prototypes.
A screenshot is never used as a test either: a style change is not a bug.

## From scenario to test

The SPEC's scenarios are **acceptance scenarios**: input and expected result. The tests job decides how to cover them with the
types above (one scenario may be covered by a unit test plus an integration test, several criteria by one E2E flow) and records
the mapping scenario → tests in its report. Every scenario is covered; not every criterion needs a test of its own.

1. **Name:** `E-n` + rule + what it tests, in Spanish. Every `R-xx` the change touches has at least one test with its ID in the name. E.g. `test_E3_R01_costo_km_nafta` or `it('E-3 R-01 costo por km de nafta', …)`.
2. **AAA structure:** arrange (the plan's data) → act (one call) → assert (the plan's expected result).
   Expected values are calculated by hand: leave the calculation as a comment in the test.
3. **Data:** the plan's "Datos de entrada" column. If you use business-vault values, reference the variable, do not copy the bare number.
4. **One behaviour per test.** If a scenario has several results, several `E-n` tests or a case table.

## Edge cases to always look for

- Zero and negatives (km, prices, trips).
- Reasonable maximums (km per year, bike distances).
- Missing data, or `pendiente` / `por-revalidar` in the business vault.
- Non-viable modes (no garage, no bus line, minimum age for e-scooters).
- Rule edges (exact horizon in R-08, IMESI brackets in R-11, year change in validity periods).
- Money rounding (never floats for amounts).
