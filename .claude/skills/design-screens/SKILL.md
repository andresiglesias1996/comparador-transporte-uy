---
name: design-screens
description: Designs the screens of a change inside specify - agrees a brief with the person, writes down the states and the transitions between them, launches one interactive React prototype (a design-worker subagent) that follows DESIGN.md, lets the person use it in the prototype gallery, iterates with them and brings back to the SPEC what using it revealed. Use it when a change alters something a person sees on the web, once the SPEC has the problem, what is done and the criteria.
---

# Design screens

You do not pick a look: `DESIGN.md` fixes colours, type, spacing, components and tone. You design **how the task is done**, and the
person judges it by using a prototype, not by looking at screenshots. Run it from the main session, in Uruguayan Spanish.

**Prerequisite:** `DESIGN.md`, the components in `packages/ui` (shadcn/ui) and the prototype gallery (route `/galeria`) must exist.
If they do not, tell the person: building them is a change of its own, with its own issue, and it comes first.

## Steps

1. **Read** the SPEC draft, `DESIGN.md` and the components in `packages/ui`.
2. **Agree the brief** with the person and write it in the SPEC ("Pantallas"): user story, what the person does, what they need to
   see, which data really exists, capabilities the screen must allow, and observable success criteria `CE-n` (e.g. "en 375 px ve la
   recomendación sin desplazarse"). Do not go on until they agree.
3. **States and transitions first,** in the SPEC: every state (normal, empty, loading, error, no data, mode not viable, a
   `por-revalidar` value, and what the change asks) and what moves from one to another (what the person taps or types, what
   arrives, what fails). It is cheaper to find a missing state here than in the prototype.
4. **Launch the prototype:** one Agent call, `subagent_type: "design-worker"`, `run_in_background: true`, no `isolation` or `model`.
   Prompt: "Diseñá el prototipo interactivo de la SPEC-NNN (`specs/SPEC-NNN-<slug>/spec.md`)" plus anything the person stressed.
5. **Use it with the person:** open the gallery in the built-in browser at 375 px and 1280 px, go through the task as a person would
   (type, tap, go through every state and transition), and fill in together the evaluation against the `CE-n` (cumple / parcial /
   no, with the reason).
6. **Iterate:** each adjustment the person asks for goes to the job with `SendMessage`; repeat step 5 until they accept it.
7. **Bring back what using it revealed** (missing data, a state nobody thought of, a new criterion, the job's open questions): each
   finding is decided with the person and goes to the SPEC. Missing real-world data goes to `research`.
8. **Promote:** `SendMessage` to the job to commit `feat(web): prototipo de <pantalla> (SPEC-NNN)`.
9. **Write it in the SPEC** ("Pantallas"): states and transitions, components, key texts, the evaluation and what changed while
   using it; its props go to "Diseño técnico"; the test plan gets one scenario per state, one per transition that matters, one for
   accessibility and one per automatable `CE-n`. Then `specify` goes on with a new round.

## Limits

- Do not edit the prototype yourself: only summaries and paths come back to your session.
- No tests during design: the tests job writes them in `develop`, on the approved screen.
- A new pattern or component goes to `DESIGN.md` once the screen is built (in `develop`, same PR); until then it lives in the SPEC.
- Development connects the prototype to real data without changing its structure, states, transitions or texts.
