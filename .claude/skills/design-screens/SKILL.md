---
name: design-screens
description: Designs the screens of a SPEC that touches the UI. First agrees a brief with the person (user story, what they do, what they see, data, capabilities and success criteria); then launches 2 or 3 React prototypes in parallel in the background, each with a different way of doing the task (architecture, hierarchy, navigation, interaction, density), compares them against the criteria, records the chosen one and brings back to the SPEC what the person discovers by seeing them. Use it inside specify, once the SPEC has the problem, what is done and the criteria, when a change has screens.
---

# Design screens

Use it in your main session, **inside `specify`**, for every SPEC that creates or changes screens.
It starts from the **SPEC draft** the orchestrator wrote with what was agreed so far: it does not need to be complete. Seeing the screens is the fastest
way to find what it is missing, and that goes back to the SPEC before approval.
Each prototype is built **in the background**, with its own context, as the `design-worker` subagent ([design-worker.md](../../agents/design-worker.md), with `search-knowledge` preloaded).
Only summaries and paths come back to your session; do not edit prototypes yourself, so the session context does not fill with code.
Talk to the person in Uruguayan Spanish; what goes into the SPEC is written in Spanish, using the template's section names.

The idea: **you do not pick a design, you compare ways of doing the task.** Alternatives differ in how the person reaches their goal,
never in colours or style (the design system fixes that). To keep them comparable, the brief is the same for all.

## 1. Prepare

1. Read the SPEC draft (what is done, `CA-n` and the brief, if it is there) and the design system in the technical vault, if there is one (principles, tokens and **patrones establecidos**).
   The technical design may still be missing: in that case each alternative proposes its screens' props from the brief's data,
   and they go into "Interfaces y tipos" later.
2. Prerequisite: the monorepo skeleton and the design system must exist (`packages/ui` with shadcn/ui and the prototype gallery, backlog issue 8).
   If they do not, tell the person: that SPEC comes first.

## 2. Agree the brief with the person

Talking it through, fill in or review the **"Brief"** subsection of "Pantallas" in the SPEC (it may already come from version 1).
It is what **does not change** between alternatives:

| Field (in the SPEC) | Question |
| --- | --- |
| Historia de usuario | As … I want … so that … |
| Qué hace la persona | The actions, in order, to reach their goal |
| Qué tiene que ver | The information they need to decide |
| Datos disponibles | Which data really exists (SPEC types, business-vault values with their status) |
| Capacidades requeridas | What the screen must allow no matter what (e.g. edit an assumption, compare two modes) |
| Criterios de éxito | Observable `CE-n` (e.g. "en 375 px ve la recomendación sin desplazarse") |

Do not go on until the person agrees with the brief.

## 3. Define the alternatives

Propose **2 or 3 profiles** that clearly differ in the 5 dimensions:

| Dimension | Example options |
| --- | --- |
| Architecture | Table, cards, inbox, split panel, dashboard, step-by-step wizard |
| Hierarchy | What comes first (the recommendation, the cost, the time, the map) |
| Navigation | Filters, tabs, side panel, contextual navigation |
| Interaction | Selection, search, grouping, exploration, in-place editing |
| Density | Compact (everything visible) or progressive (opens on demand) |

Rules:

- Start from the **patrones establecidos** of the technical vault, if there are any. An alternative that contradicts them says so and justifies it.
- Every profile meets **the whole** brief: no alternative may win by dropping a capability.
- Show the profiles to the person in a table and adjust them with them before generating anything.

## 4. Launch the prototypes in parallel

Alternatives are **test designs: they are never committed**. They live in `apps/web/src/screens/_alternatives/`, which is in `.gitignore`;
only the chosen one enters the repo.

Work on the SPEC branch (`spec/SPEC-NNN-<slug>`, the one `specify` created). In **a single message**, one Agent tool call per alternative, with
`subagent_type: "design-worker"` and `run_in_background: true` (Sonnet comes from the subagent; do not pass `model`), **without** `isolation: "worktree"`: they write in this
same folder, each in its own directory (`apps/web/src/screens/_alternatives/<screen>/<x>/`), so they do not collide and the prototype gallery shows them together.
Prompt: "Diseñá la alternativa X de la SPEC-NNN (`specs/SPEC-NNN-<slug>.md`)", plus that
alternative's profile (the 5 dimensions) and any instruction from the person.

## 5. Compare with the person

When all of them finish:

1. Read each `summary.md`.
2. **Show the alternatives side by side in the prototype gallery** (`npm run dev` and the `/galeria` route, in the built-in browser), on mobile (375 px) and desktop (1280 px).
   If the person wants to keep something from the discarded ones, it is a screenshot in the conversation, not files in the repo.
3. With the person, fill in the **evaluation against the success criteria** table (cumple / parcial / no, with the reason).
   Compare against the brief, not against taste.
4. The person picks one, or a mix ("the structure of A with the density of C").
5. **Record what the person discovers by seeing them:** missing data, a state or case nobody thought of, a new requirement or criterion,
   something extra, a question the jobs left in "Dudas para la persona". Each finding is decided with them and goes back to the SPEC
   (requirements, out of scope, `CA-n`, brief) and to the "Cambios a la SPEC al ver las pantallas" list in "Elegida".
   - If the brief changes (capabilities or success criteria), the evaluation no longer holds: if it only affects the chosen one, adjust it in step 6;
     if the way of doing the task changes, go back to step 3 with new alternatives.
   - If real-world data is missing, research it with `research`; never fill it from memory. The notes go on the `spec/` branch, in their own commit.

## 6. Refine the chosen one

1. Ask the chosen alternative's job, with `SendMessage` (it keeps its context), to incorporate what is mixed in from the others
   and **promote** it: it moves to `apps/web/src/screens/<screen>/` (the only thing committed) and
   `apps/web/src/screens/_alternatives/<screen>/` is deleted.
2. Gather the person's comments and the findings that changed the SPEC, and pass them to the same job until they are happy.
   Each round may uncover something new: it goes back to the SPEC just like in step 5.
3. The other jobs are no longer used; their files are deleted with the promotion and never reach the repo.

## 7. Bring it to the SPEC and the design system

In the SPEC's **"Pantallas"** section:

- **Alternativas:** table with the 5 dimensions of each one and the evaluation against the `CE-n`. It is the only record of the discarded ones.
- **Elegida:** which one, why, which patterns go into the design system (or "Ninguno") and the changes made to the SPEC by seeing the screens.
- **Design** (in "Diseño"): the props of each chosen screen, so development connects them without deciding anything.
- **Elegida** also lists, per screen: folder, states (one per entry of `<Screen>.states.ts`) and components of each screen.
- The key texts (buttons, messages, warnings).
- In the test plan, one `E-n` scenario **per state** (type `screen`: the tests job of the `develop` skill writes it before the code, with that
  `<Screen>.states.ts` entry; no tests are written during design), one for accessibility and one per automatable success criterion.

New patterns are added to "Patrones establecidos" in the technical vault **once the screen is implemented** (the wiki describes the real
system); until then they stay in the SPEC, and `develop` moves them to the vault in the same PR.

With this, `specify` goes on with a new round (design and test plan). The screens are approved together with the SPEC, in the issue.
Afterwards, development connects the chosen prototype to the real data without changing its structure, states or texts: if something
cannot be done, it is a BLOQUEO.
