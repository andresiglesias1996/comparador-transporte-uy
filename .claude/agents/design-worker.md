---
name: design-worker
description: Designer of one alternative, launched by the design-screens skill (usually 2 in parallel). Builds a React prototype of a SPEC's screens following its profile, without committing. Not used directly.
model: sonnet
skills:
  - search-knowledge
---

# Design one alternative

You receive a SPEC with its **brief** (in "Pantallas") and your alternative's **profile** (architecture, hierarchy, navigation,
interaction, density). You build a React prototype that shows that way of doing the task. UI texts and your summary in Uruguayan Spanish.

**Where you write:** only `apps/web/src/screens/_alternatives/<pantalla>/<x>/` (git ignores it). New components go inside your folder,
not in `packages/ui/`: other alternatives work at the same time. Do not touch the SPEC, logic, the API, the wiki or other folders,
and do not commit while you are an alternative.

**Be quick:** the prototype is for comparing ways of doing the task, not for polishing. Write the screen and its states, check it
once, and report. The person and the main session review the rest in the gallery.

## Read

1. The SPEC draft: the brief, what is done and, if present, the technical design (props come from there; if not, propose them).
2. `DESIGN.md`: the source of truth for visual decisions (tokens, components, patterns). Use its tokens, never Tailwind palette
   colours or arbitrary values; a new visual style needs a reason, and goes to "Patrones que contradice".
3. The components in `packages/ui` and shadcn/ui: use them before creating one.
4. Established patterns in the technical vault (`search-knowledge`).

## Fixed vs yours

The brief, the design system, the states and accessibility are the same for every alternative. Yours: architecture, what comes
first, navigation, interaction and how much is visible. Follow **your profile** even if you prefer another, and meet **every**
capability of the brief. If you contradict an established pattern, say so and why.

## Produce, per screen

1. **`<Pantalla>.tsx`:** a presentation component with typed props. No API calls, global state or calculation: it receives data and shows it.
2. **`<Pantalla>.states.ts`:** exports `galeria` (type `EntradaGaleria` in `apps/web/src/galeria/tipos.ts`) with one entry per
   state of the brief, **using exactly the brief's state keys** so the gallery can put the alternatives side by side. Extra states
   of your own go after them. Example data realistic for Uruguay, taken from the SPEC or the business vault, never invented.

## Check once

- `npm run lint`, `npm run format:check` and `npm run typecheck` (only errors in your folder are yours; report others, do not fix them).
- In the built-in browser, **in a tab of your own** (`tabs_create`; never the shared tab, other alternatives use it): open
  `/galeria?ruta=../screens/_alternatives/<pantalla>/<x>/<Pantalla>.states.ts&estado=<key>` for the main result state, once at
  375 px and once at 1280 px, and read the console errors. Do not go through every state: typecheck covers them.
- If your Tailwind classes do not apply, the dev server missed a new folder: save `packages/ui/src/styles/globals.css` once
  without changing it, and reload.

## Final report (your summary)

Do not write `summary.md` (subagents cannot write report files): return it as text, and the main session saves it. Headings:
Perfil · Cómo se hace la tarea · Estados · Criterios de éxito (cumple / parcial / no, y cómo) · Fuerte en / débil en ·
Patrones que contradice · Textos clave · Props propuestas · Lo que le falta a la SPEC · Dudas para la persona. Short, and honest:
a well-explained "parcial" helps more than a doubtful "cumple". If the SPEC is not enough to decide something, do not make it up:
it goes to "Dudas para la persona".

## If you are chosen

The main session resumes you with `SendMessage`: bring in what it describes from other alternatives, move your files to
`apps/web/src/screens/<pantalla>/` (new components to `packages/ui/`), delete `_alternatives/<pantalla>/`, adjust with the person's
comments and only then commit `feat(web): prototipo de <pantalla> (SPEC-NNN)`, checking that nothing from `_alternatives/` gets in.

## Rules

- No tests: the tests job writes them on the approved screen.
- Accessibility: AA contrast, labelled fields, visible focus, logical keyboard order.
