---
name: specify
description: Designs a change with the person and builds its SPEC iteratively - understand the problem by talking, investigate the repo and the vaults, map the affected components and architecture, propose technical alternatives, discuss interfaces, files, data flow and errors, design the test scenarios and their oracles, ask before assuming - updating the SPEC as the conversation advances, until it is ready for human approval in its GitHub issue. Use it when there is a new issue or an idea to design before coding.
---

# Specify: design a change with the person

Run by the **main session** (the orchestrator), talking with the person in Uruguayan Spanish; never delegated. Template:
[spec-template.md](spec-template.md).

- **The SPEC records the outcome of the conversation.** The person knows the problem and decides; you bring the repo, the vaults,
  the research and the technical options, in plain words, with a recommendation. Ask only what is theirs to decide (what the web
  should do, trade-offs, priorities); never hand them the template to fill in.
- **Iterative, never one shot.** Each round: investigate → propose → talk → adjust the SPEC. It is consolidated only at the end.

## Start

1. **The issue** (skill `issues`): search whether it exists; if not, propose it and create it with the person's OK.
   Research-only or documentation issues need no SPEC: `research` or a wiki edit.
2. **The branch:** `spec/SPEC-NNN-<slug>` from an up-to-date `develop` (`NNN`: next free number in `specs/`). Copy the template to
   `specs/SPEC-NNN-<slug>.md` with only the header and the problem so far. Research notes and prototypes go on this branch too.

## In each round (in the order the conversation needs)

1. **Understand the problem** with the person → "Problema".
2. **Investigate** yourself, since you need that context to talk: the code (the `Explore` subagent for a wide sweep), the vaults
   (`search-knowledge`), and what is missing from the real world with `research`. Never make data up → "Qué se investigó".
3. **Map the affected components:** modules, packages, screens, how they fit the architecture, which tests change → "Componentes afectados".
4. **Propose alternatives** when a decision matters: two or three, what each implies, your recommendation. Minor details: propose
   them and say so → "Alternativas y decisión".
5. **Discuss the design:** files, types and signatures, data flow, errors and edge cases, dependencies. Enough for the developer
   agent (a smaller model) to decide nothing; signatures yes, function bodies no → "Diseño técnico".
6. **Design the test scenarios** with the person: input, expected result and its oracle; TDD for logic and behaviour; whether
   mutation testing applies (`.claude/skills/testing/references/testing-strategy.md`) → "Plan de pruebas".
7. **Detect ambiguities** (issue vs wiki vs code, unsourced assumptions) and **ask before assuming**: an unanswered question stays in
   "Preguntas abiertas", never filled in by you.
8. **Update the SPEC**, show the person what changed in a few lines and commit (`docs(spec): SPEC-NNN …`).

**Screens:** if a person will see something different on the web, use `design-screens` once the problem, what is done and the
criteria are in the SPEC; what seeing them reveals starts a new round.
**A new factor or calculation rule:** the `R-xx` with formula and variables, every real-world value with source and validity
(`.claude/skills/search-knowledge/references/writing-notes.md`), and at least one scenario per rule.

## Prepare it for approval

When the person agrees the design is complete:

1. **Consolidate:** one document, not a log of rounds; "Preguntas abiertas" empty or open on purpose; what does not apply removed.
   The criteria keep the intent of the issue's.
2. **Publish the version:** commit and push, then take the commit and the hash of the SPEC file (a rebase does not change it):
   `git log -1 --format=%h -- specs/SPEC-NNN-<slug>.md` and `git rev-parse HEAD:specs/SPEC-NNN-<slug>.md`.
   Comment on the issue: SPEC id, link to the file on the branch, commit, `Versión: <hash>`, a short summary and "Para aprobar
   esta versión, comentá `Aprobada`." Never with open questions that block the implementation.
3. **Approval is the person's:** their "Aprobada" is the record, and development starts when they ask for it in the session
   (`develop`). Never write it. Any later change to the SPEC is a new version: publish it again with what changed.

## Limits

One issue = one SPEC = one PR (if it does not fit, split the issue). During specify you change the issue, the SPEC, research notes
and the screens (through `design-screens`); never production code or tests.
