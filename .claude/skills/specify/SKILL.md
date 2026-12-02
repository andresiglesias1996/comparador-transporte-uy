---
name: specify
description: Designs a change with the person and builds its SPEC iteratively - understand the problem by talking, investigate the repo and the vaults, map the affected components and architecture, propose technical alternatives, discuss interfaces, files, data flow and errors, design the test scenarios and their oracles, ask before assuming - updating the SPEC as the conversation advances, until it is ready for human approval in its GitHub issue. Use it when there is a new issue or an idea to design before coding.
---

# Specify: design a change with the person

Run by the **main session** (the orchestrator), talking with the person; never delegated to a background job.
Everything the person reads (issue comments, the SPEC, questions) is in Uruguayan Spanish. The SPEC template is
[spec-template.md](spec-template.md), in this skill.

**The SPEC records the outcome of the conversation; it does not require the person to bring technical decisions.** The person knows
the problem and decides; you bring the repo, the vaults, the research and the technical options, explain them in plain words and
recommend. Ask the person only what is really theirs to decide (what the web should do, trade-offs, priorities).

**It is iterative, never one shot.** Do not produce a complete SPEC in a single run. Each round is: investigate → propose →
talk → adjust the SPEC. The SPEC grows with the conversation and is consolidated only at the end.

## Start

- **The issue**, with the `issues` skill: search whether one already exists (open or closed) and, if not, propose it and create it
  with the person's OK. If there is one, read it.
- Research-only or documentation issues need no SPEC: solve them with `research` or by editing the wiki.
- **The branch:** `spec/SPEC-NNN-<slug>` from an up-to-date `develop` (`NNN`: next free number in `specs/`). One branch per change.
  Copy [spec-template.md](spec-template.md) to `specs/SPEC-NNN-<slug>.md` with only the header and the problem as understood so far.
  Research notes and prototypes also go on this branch.

## What the skill does (in rounds, not in order)

| # | Task | What it means | Goes into the SPEC |
| --- | --- | --- | --- |
| 1 | **Understand the problem** | Talk with the person: what happens, to whom, what a good result looks like | Problema |
| 2 | **Investigate the repo and the vaults** | You do it yourself, because you need that context to talk: the code the change touches (for a wide sweep of the repo, the `Explore` subagent) and the vaults with `search-knowledge` (rules `R-xx`, ADR, data). What is missing from the real world goes to `research`, which launches the `research-worker` subagents on the web (never make data up) | Qué se investigó |
| 3 | **Map affected components and architecture** | Which modules, packages and screens change, how they fit the existing architecture, which tests are affected | Componentes afectados |
| 4 | **Propose technical alternatives** | When there is an important decision: two or three options with what each implies (cost, risk, effort, what the person would see), and your recommendation. Minor technical details: propose them and say so | Alternativas y decisión |
| 5 | **Discuss the design** | Interfaces and types, files, data flow, errors and edge cases, dependencies, explained in plain words | Diseño técnico |
| 6 | **Design the test scenarios** | One `E-n` per criterion (and per screen state) with input data, expected result and its **oracle** (where the expected result comes from), checked with the person; TDD for logic and behaviour, not for configuration or documentation; whether mutation testing applies (guide: `.claude/skills/testing/references/testing-strategy.md`) | Plan de pruebas |
| 7 | **Detect ambiguities** | Contradictions (issue vs wiki vs code), unsourced assumptions, gaps. **Ask before assuming**: an unanswered question stays in the SPEC, never filled in by you | Preguntas abiertas |
| 8 | **Update the SPEC progressively** | After each round, write what was agreed and show the person what changed, in a few lines. Commit it (`docs(spec): SPEC-NNN …`) | Everything |
| 9 | **Prepare it for approval** | Below | — |

**Screens:** if the change alters something a person sees on the web, use the `design-screens` skill once the problem, what is
done and the criteria are in the SPEC (the designers read it). What the person discovers by seeing the screens starts a new round.

**Technical design, how far:** enough for the developer agent (a smaller model) to build it without deciding anything: files, types
and signatures, data flow, errors and edge cases, dependencies. Signatures yes, function bodies no.

**A new factor or calculation rule** always goes through a SPEC: the new or changed `R-xx` with formula and variables, every
real-world value with source and validity (fields in `.claude/skills/search-knowledge/references/writing-notes.md`), and at least one
`E-n` per rule.

## 9. Prepare it for approval

When the person agrees the design is complete:

1. **Consolidate:** reread the SPEC as a whole; it must read as one document, not a log of rounds. "Preguntas abiertas" is empty or says
   what stays open on purpose. Sections that do not apply are removed or say "No aplica".
2. Check that the SPEC's criteria keep the intent of the issue's criteria.
3. **Publish the version.** Commit and push, then identify it by the commit and the hash of the SPEC file's content (a rebase
   does not change it):

   ```powershell
   git log -1 --format=%h -- specs/SPEC-NNN-<slug>.md
   git rev-parse HEAD:specs/SPEC-NNN-<slug>.md
   ```

   Comment on the issue (skill `issues`): SPEC id, link to the file on the branch, commit, `Versión: <hash>`, a short summary of
   what was decided and "Para aprobar esta versión, comentá `Aprobada`." It is not offered for approval with open questions that
   block the implementation.
4. **Approval is the person's:** their "Aprobada" on the issue is the record, and development starts when they ask for it in
   the session (`develop`, step 1). Never write it. Any later change to the SPEC file is a
   new version: publish it again with what changed.

## Rules

- One issue = one SPEC = one PR. If it does not fit in one PR, split the issue.
- Never present decisions the person did not hear about, and never hand them the template to fill in.
- During specify you change the issue, the SPEC, research notes and the screens (through `design-screens`); not production code or tests.
