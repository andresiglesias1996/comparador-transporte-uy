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

- **The issue.** If there is none, propose its text (type, goal, what is known) and create it with the person's OK (`gh issue create`).
  If there is one, read it (`gh issue view N --comments`).
- Research-only or documentation issues need no SPEC: solve them with `research` or by editing the wiki.
- **The branch**, from an up-to-date `develop`: `git switch -c spec/SPEC-NNN-<slug>` (next free number in `specs/`).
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
2. Commit and push (`git push -u origin spec/SPEC-NNN-<slug>`).
3. **Comment on the issue:** a short summary of what was decided, the link to the SPEC file on the branch, and that it is approved
   with a comment whose first word is "Aprobada". Your comments use the person's `gh` account, so **they always start with "🤖"**.
   Any later version of the SPEC gets a short comment saying what changed, and needs a new approval.
4. **Approval is the person's.** Never write the approval comment. When they approve, `develop` takes over.

## Rules

- One issue = one SPEC = one PR. If it does not fit in one PR, split the issue.
- Never present decisions the person did not hear about, and never hand them the template to fill in.
- During specify you change the issue, the SPEC, research notes and the screens (through `design-screens`); not production code or tests.
