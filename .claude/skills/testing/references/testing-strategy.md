# Testing strategy

How to cover each scenario in this project. Which tests each size needs, when TDD applies and the stages are in the `testing` skill. Background (risks, golden
set, properties of the calculation) is in the knowledge base (`search-knowledge`).

## From scenario to test

The SPEC's scenarios are **acceptance scenarios**: input, expected result and oracle. You decide how to cover each one: a unit test
plus an integration test, several criteria in one E2E flow… Every scenario is covered; not every criterion needs its own test.
Record the mapping scenario → tests in your report.

1. **Name:** `E-n` + rule + what it checks, in Spanish (`it('E-3 R-01 costo por km de nafta', …)`). Every `R-xx` the change touches
   has at least one test with its ID in the name.
2. **Arrange → act → assert:** the plan's data, one call, the plan's expected result. Expected values calculated by hand, with the
   calculation as a comment.
3. **Data:** the scenario's input. Business-vault values are referenced as variables, never copied as bare numbers.
4. **One behaviour per test;** several results → several tests or a case table.

## Which type for each part

| Part | Type | How |
| --- | --- | --- |
| Calculation engine (`R-xx`) | `unit` with properties | Pure functions; expected values by hand; properties that always hold (e.g. a higher petrol price never favours the petrol car) |
| Data (`packages/data`) | `unit` on the schema | Every value has source, date, validity and status; nothing expired without a warning |
| API (`apps/api`) | `integration` with `inject` | Each route: valid input, invalid input (400 with a message), external service error |
| External services | `integration` with recorded responses | Own interface and fixed response, never the real service in CI; one contract test per service |
| Full business cases | `regression` (golden set) | Golden-set profiles end to end |
| Screen states | `screen` (Vitest + Testing Library + axe) on `<Pantalla>.states.ts` | One case per state: what it shows and accessibility. On the approved prototype they may pass from the start |
| Own components in `packages/ui` | `unit`, only with logic | A component that only renders is covered by the `screen` tests |
| Screen transitions | `screen` on the screen with its real data container | The transitions that matter (submit → loading → result or error); the `states` tests do not prove the wiring to real data |
| Critical flows | `e2e` (Playwright), few | One per critical flow, not per criterion; screenshots as evidence, not comparison |

Many unit, some integration, few E2E.

**No test** (the scenario says who checks it): `ci` when a CI job proves it (name the job, e.g. `Lint`), `manual` when only a person
can (a deploy, an account setting). "The ESLint config bans `fetch` in the engine" is `ci`, not a test. Not tested either:
shadcn/ui components, Tailwind, the prototype's interactive wrapper; and a screenshot is never a test.

## Mutation testing, selective

The plan decides it at design time: it **applies** to business rules, calculations, tariffs and critical logic (validations,
branches that decide a result), only on those files of the change, never the whole repo (`testing.config.json` → `mutacion.alcance`);
it **does not apply** to scaffolding, configuration, pure rendering or constants. Green tests are not enough: mutation testing breaks
the code on purpose (`>` for `>=`, a sign, a constant) and checks that a test fails. Coverage is always reported.

## Edge cases to look for

Zero and negatives (km, prices, trips) · reasonable maximums · missing, `pendiente` or `por-revalidar` data · non-viable modes (no
garage, no bus line, minimum age) · rule edges (exact limits, brackets, a change of year in validity periods) · money rounding
(never floats for amounts).
