---
name: specify
description: Turns an issue or an idea into a SPEC. First the person and the orchestrator (the main session) talk the problem through - they investigate the repo, query the vaults, research what is missing, weigh alternatives and take the technical decisions together - and then the orchestrator consolidates what was agreed into a SPEC and links it in the issue, where a person approves it with a comment. Use it when there is a new issue or an idea to design before coding.
---

# Specify: from conversation to SPEC

Run by the **main session** (the orchestrator), talking with the person; never delegated to a background job.
Everything the person reads (issue comments, the SPEC, questions) is in Uruguayan Spanish.

**The SPEC records the outcome of the conversation; it does not require the person to bring technical decisions.** The person knows
the problem and decides; you bring the repo, the vaults, the research and the technical options, explain them in plain words and
recommend one. Ask the person only what is really theirs to decide (what the web should do, trade-offs, priorities), never to
fill in the SPEC or to know the code. Nothing validates the SPEC's format: it is a working document between the person and the agents.

The flow: (1) conversation → (2) the orchestrator writes the SPEC → (3) the person approves it in the issue → (4) the developer
agents build it (`develop`) → (5) review and PR.

## 1. Conversation (person + orchestrator)

Research-only or documentation issues need no SPEC: they are solved with `research` or by editing the wiki.

1. **The issue.** If there is none, propose its text (type, goal, what is known) and create it with the person's OK (`gh issue create`).
   If there is one, read it (`gh issue view N --comments`). Then the branch, from an up-to-date `develop`:
   `git switch -c spec/SPEC-NNN-<slug>` (next free number in `specs/`). Research notes and prototypes go there.
2. **Understand the problem** with the person: what happens, to whom, what would be a good result. If it is ambiguous, ask.
3. **Investigate:** the code the change touches, the vaults (`search-knowledge`: rules `R-xx`, ADR, architecture, data) and what is
   missing from the real world (`research`, notes committed on the branch; never make data up).
4. **Show what you found:** contradictions (issue vs wiki vs code), unsourced assumptions and risks, briefly.
5. **Alternatives:** two or three ways to solve it, with what each implies (cost, risk, effort, what the person would see),
   in plain words. Recommend one and decide **together**. Technical details the person does not care about, you propose and say so.
6. **Screens**, only if the change alters something a person sees on the web: write a first draft of the SPEC with what is agreed
   so far (problem, what is done, criteria; the designers read it) and use the `design-screens` skill. Seeing the screens usually
   shows what was missing; it goes back to the conversation.

## 2. The orchestrator writes the SPEC

7. Copy `specs/_template.md` to `specs/SPEC-NNN-<slug>.md` (or complete the draft from step 6) and write it **yourself**, with what was agreed: problem, what was
   investigated, alternatives and decision (who decided what, and why), what is done, criteria with examples, technical design,
   test plan, risks and open questions. Drop the sections that do not apply.
   - **Technical design:** enough for the developer agent (a smaller model) to build it without deciding anything: files, types and
     signatures, data flow, errors and edge cases, dependencies. Each decision that matters gets one plain-words line.
   - **Test plan:** one `E-n` scenario per criterion (and per screen state), with input data, expected result and where that result
     comes from, so the tests can be written before the code. Say whether mutation testing applies
     (guide: `.claude/skills/testing/references/testing-strategy.md`).
   - If writing it shows that something was not decided, do not fill the gap yourself: go back to the person with the question.
8. Commit (`docs(spec): SPEC-NNN <título>`) and push (`git push -u origin spec/SPEC-NNN-<slug>`).

## 3. Approval in the issue

9. Comment on the issue: a short summary of what was decided, the link to the SPEC file on the branch, and that it is approved with
    a comment whose first word is "Aprobada". Your comments use the person's `gh` account, so **they always start with "🤖"**.
    Every later version of the SPEC gets a short comment saying what changed, and needs a new approval.
10. **Approval is the person's.** Never write the approval comment. When they approve, `develop` takes over.

## When the change adds a factor or changes a calculation rule

It always goes through a SPEC. Cover: the new or changed rule `R-xx` with its formula and variables; every real-world value it
needs, with source and validity (fields in `.claude/skills/search-knowledge/references/writing-notes.md`, "Real-world numbers"),
researched with `research` if it is missing; and at least one `E-n` scenario per rule.

## Rules

- One issue = one SPEC = one PR. If it does not fit in one PR, split the issue.
- Talk first, write after: do not hand the person a template to fill in, and do not present decisions they did not hear about.
- During specify you change the issue, the SPEC, research notes and the screens (through `design-screens`); not production code or tests.
