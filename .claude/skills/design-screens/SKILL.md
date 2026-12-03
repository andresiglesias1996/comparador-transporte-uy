---
name: design-screens
description: Designs the screens of a change inside specify - agrees a brief with the person, launches 2 React prototypes in parallel (design-worker subagents; 3 only if the person asks), each a different way of doing the task, compares them with the person in the prototype gallery, promotes the chosen one and brings back to the SPEC what seeing them revealed. Use it when a change alters something a person sees on the web, once the SPEC has the problem, what is done and the criteria.
---

# Design screens

You do not pick a look, you compare **ways of doing the task**. Alternatives differ in architecture, hierarchy, navigation,
interaction and density; never in colours or style, which the design system fixes. Run it from the main session, in Uruguayan Spanish.

**Prerequisite:** the design system (`packages/ui` with shadcn/ui) and the prototype gallery (route `/galeria`). If they do not
exist yet, they are part of the SPEC that needs them: add them to its scope and technical design, and build that base on the SPEC's
branch before launching prototypes (with the person's OK). Never open a separate issue for them.

## Steps

1. **Read** the SPEC draft, `DESIGN.md` (the source of truth for visual decisions) and established patterns in the technical vault
   (`search-knowledge`).
2. **Agree the brief** with the person and write it in the SPEC ("Pantallas"). It is what does not change between alternatives:
   user story, what the person does, what they need to see, which data really exists, capabilities the screen must allow, the
   **states with their keys** (e.g. `inicial`, `con-resultado`, `error-validacion`: every alternative uses the same keys so the
   gallery can show them side by side), and observable success criteria `CE-n` (e.g. "en 375 px ve la recomendación sin
   desplazarse"). Do not go on until they agree.
3. **Propose 2 profiles** in a table (3 only if the person asks: each one costs a full job), each different in the 5 dimensions,
   every one meeting the whole brief. Adjust them with the person before generating anything.
4. **Launch the prototypes** in one message, one Agent call per alternative: `subagent_type: "design-worker"`,
   `run_in_background: true`, no `isolation` or `model`. Prompt: "Diseñá la alternativa X de la SPEC-NNN (`specs/SPEC-NNN-<slug>.md`)"
   plus its profile. They write in `apps/web/src/screens/_alternatives/<pantalla>/<x>/`, which git ignores: alternatives are never
   committed. Tell the person roughly what it costs (each job is one Sonnet run of a few minutes).
5. **Compare with the person:** each job returns its summary as text in its final report; save it as `summary.md` in its folder.
   Open `/galeria` in the built-in browser in compare mode (one column per alternative, same state and width) and go through the
   states at 375 px and 1280 px. Fill in together the evaluation against the `CE-n` (cumple / parcial / no, with the reason).
   They pick one or a mix.
6. **Bring back what seeing them revealed** (missing data, a state nobody thought of, a new criterion, the jobs' open questions):
   each finding is decided with the person and goes to the SPEC. Missing real-world data goes to `research`. If the brief changes,
   the comparison no longer holds: adjust the chosen one or go back to step 3.
7. **Refine and promote** with `SendMessage` to the chosen job: it brings in what was mixed from the others, moves to
   `apps/web/src/screens/<pantalla>/` and commits `feat(web): prototipo de <pantalla> (SPEC-NNN)`. The other folders are deleted.
8. **Write it in the SPEC** ("Pantallas"): the alternatives with their evaluation (the only record of the discarded ones), the chosen
   one and why, its states, components and key texts; its props go to "Diseño técnico"; the test plan gets one scenario per state,
   one for accessibility and one per automatable `CE-n`. Then `specify` goes on with a new round.

## Limits

- Do not edit prototypes yourself: only summaries and paths come back to your session.
- No tests during design: the tests job writes them in `develop`, on the approved screen.
- New patterns go to the technical vault once the screen is built (in `develop`, same PR); until then they live in the SPEC.
- Development connects the chosen prototype to real data without changing its structure, states or texts.
