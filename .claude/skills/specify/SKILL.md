---
name: specify
description: Designs a medium or large change with the person and builds its SPEC (and, if large, its work plan) iteratively - understand the problem by talking, record the outcome and what stays out in the person's words, investigate the repo and the vaults, offer to shrink a requirement the code already covers, map the affected components, propose technical alternatives, discuss interfaces, files, data flow and errors, design the test scenarios and their oracles, ask before assuming, and have the design checked against the code - until it is ready for human approval in its GitHub issue. Use it when start-change sized a change as medium or large, or there is an idea to design before coding.
---

# Specify: design a change with the person

Run by the **main session** (the orchestrator), talking with the person in Uruguayan Spanish; never delegated. Templates:
[spec-template.md](spec-template.md) and, for a large change, [plan-template.md](plan-template.md).

- **The SPEC records the outcome of the conversation.** The person decides the requirements and the design; you bring the repo, the
  vaults, the research and the technical options, in plain words, with a recommendation. Ask only what is theirs to decide (what the
  web should do, trade-offs, priorities); never hand them the template to fill in.
- **Iterative, never one shot.** Each round: investigate → propose → talk → adjust the SPEC. It is consolidated only at the end.
- **The folder is a record.** `specs/SPEC-NNN-<slug>/` keeps what was agreed for this change; once merged it is not updated. What is
  current lives in the code, the vaults and `DESIGN.md`.

## Start

1. **The issue** exists and the size is confirmed (`start-change`).
2. **The branch:** `spec/SPEC-NNN-<slug>` from an up-to-date `develop` (`NNN`: next free number in `specs/`). Copy the template to
   `specs/SPEC-NNN-<slug>/spec.md` with only the header and the problem so far. Research notes and the prototype go on this branch too.

## In each round (in the order the conversation needs)

1. **Requirements** with the person (stop 2) → "Problema" and "Qué se hace": the outcome, the criteria and **what stays out, in the
   person's words** (or their "nada"). An idea you suggest becomes a requirement only when they accept it.
2. **Investigate** yourself, since you need that context to talk: the code (`Explore` for a wide sweep), the vaults
   (`search-knowledge`), and what is missing from the real world with `research`. Never make data up → "Qué se investigó".
3. **Shrink with evidence (once, after the first look at the code):** if something already does most of what a requirement asks and
   only the extra part is missing, show it with its cost and let the person keep or change the requirement.
4. **Map the affected components:** modules, packages, screens, how they fit the architecture, which tests change → "Componentes afectados".
5. **Propose alternatives** when a decision matters: two or three, what each implies, your recommendation. Minor details: propose
   them and say so → "Alternativas y decisión".
6. **Discuss the design** (stop 3): files, types and signatures, data flow, errors and edge cases, dependencies. Enough for the
   developer agent (a smaller model) to decide nothing; signatures yes, function bodies no → "Diseño técnico".
7. **Design the test scenarios** with the person: input, expected result and its oracle, as much as the size needs (`testing`,
   "Tests by size") → "Plan de pruebas".
8. **Detect ambiguities** (issue vs wiki vs code, unsourced assumptions) and **ask before assuming**: an unanswered question stays in
   "Preguntas abiertas", never filled in by you.
9. **Update the SPEC**, show the person what changed in a few lines and commit (`docs(spec): SPEC-NNN …`).

**Screens:** if a person will see something different on the web, use `design-screens` once the problem, what is done and the
criteria are in the SPEC; what using the prototype reveals starts a new round.
**A new factor or calculation rule:** the `R-xx` with formula and variables, every real-world value with source and validity
(`.claude/skills/search-knowledge/references/writing-notes.md`), and at least one scenario per rule.
**Large change:** once the design is agreed, write `plan.md` from the template: phases that each end in a PR, tasks with what they
deliver, the `CA-n`/`E-n` they cover, dependencies and how each is checked. Every criterion and scenario lands in some task.

## Prepare it for approval

When the person agrees the design is complete:

1. **Check the design against the code.** Launch a fresh read-only agent (`Explore`, `run_in_background: false`): "Verificá contra el
   repo las premisas del diseño de `specs/SPEC-NNN-<slug>/spec.md` (y `plan.md` si existe): que existan los archivos, firmas, tipos,
   dependencias y datos de los que parte, y que el diseño encaje con el código actual. Lo planificado no es un error. Por cada premisa
   con problema: qué dice la SPEC, qué hay en el código (archivo y línea), y si es `desactualizada`, `falta`, `contradice` o
   `sin verificar`." Take each difference to the person, adjust the SPEC, and record the check in "Diseño técnico".
2. **Consolidate:** one document, not a log of rounds; "Preguntas abiertas" empty or open on purpose; what does not apply removed.
   The criteria keep the intent of the issue's.
3. **Publish the version:** commit and push, then for each file (`spec.md`, and `plan.md` if large) take the commit and its hash
   (a rebase does not change it): `git log -1 --format=%h -- specs/SPEC-NNN-<slug>/` and
   `git rev-parse HEAD:specs/SPEC-NNN-<slug>/spec.md` (same for `plan.md`). Comment on the issue: SPEC id, links to the files on the
   branch, commit, `Versión: <hash de spec.md>` (and `Plan: <hash de plan.md>`), a short summary and "Para aprobar esta versión,
   comentá `Aprobada`." Never with open questions that block the implementation.
4. **Approval is the person's** (stop 4): their "Aprobada" is the record, and development starts when they ask for it in the session
   (`develop`). Never write it. Any later change to the SPEC or the plan is a new version: publish it again with what changed.

## Limits

One issue = one change: medium in one PR, large in one PR per phase. If it does not fit, split the issue. During specify you change
the issue, the SPEC and plan, research notes and the prototype (through `design-screens`); never production code or tests.
