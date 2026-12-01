---
name: specify
description: Turns an issue or an idea into a SPEC, written with the person in the main chat, version by version (architect/analyst role). Searches the knowledge base, challenges contradictions, weighs alternatives, agrees the acceptance criteria, the design and the test plan, and links the SPEC in the issue so a person approves it with a comment there. Use it when there is a new issue or an idea to design before coding.
---

# Specify: from issue to SPEC

Run by the **main chat**, talking with the person; never delegated to a background job, because it needs back and forth.
Everything the person reads (issue comments, the SPEC, questions) is in Uruguayan Spanish.

The SPEC is a working document between the person and the agents, not a form: keep it as short as the change allows and drop
the template sections that do not apply. Nothing validates its format; the person and you are responsible for it being clear.

## Steps

1. **The issue.** If there is none, propose its text (type, goal, what is known) and create it with the person's OK
   (`gh issue create`). If there is one, read it (`gh issue view N --comments`). If it is ambiguous, ask.
2. **What is already known:** `search-knowledge` (rules `R-xx`, ADR, architecture, research) and the code the change touches.
3. **Challenge:** show the person contradictions (issue vs wiki vs code), unsourced assumptions and risks.
4. **What is missing from the real world:** `research`. Never make data up. Until the SPEC branch exists, leave the notes uncommitted.
5. **Alternatives:** compare them by cost, risk and effort, and recommend one.

Research-only or documentation issues need no SPEC: they are solved with `research` or by editing the wiki.

6. **SPEC version 1, with the person.** From an up-to-date `develop`: `git switch -c spec/SPEC-NNN-<slug>` (next free number in
   `specs/`). If step 4 left notes, commit them first (`docs(wiki): investiga <tema>`). Copy `specs/_template.md` to
   `specs/SPEC-NNN-<slug>.md` and fill in, talking it through: context, what is done, out of scope and `CA-n` criteria with example data.
   Commit it (`docs(spec): SPEC-NNN versión 1`).
7. **Screens**, only if the change alters something a person sees on the web: the `design-screens` skill, from version 1.
   What the person discovers by seeing them (missing data, a state, a new criterion) goes back to the SPEC.
8. **Close design and test plan:**
   - **Design:** the decisions the developer (a smaller model) must not take: files, exported types and signatures, data flow,
     errors and edge cases, new dependencies. Test: could someone who only reads the SPEC and the code implement it without
     deciding anything about design? Signatures yes, function bodies no.
   - **Test plan:** one `E-n` scenario per criterion (and per screen state), with type, input data, expected result and oracle,
     enough for the tests job to write them before the code. Say whether mutation testing applies
     (guide: `.claude/skills/testing/references/testing-strategy.md`).
9. **Link it in the issue.** Commit, push the branch (`git push -u origin spec/SPEC-NNN-<slug>`) and comment on the issue:
   a two- or three-line summary, the link to the SPEC file on the branch, and that it is approved with a comment there
   (a comment whose first word is "Aprobada"). From then on, every new version of the SPEC gets a short comment in the issue saying what changed.
   Your comments use the person's `gh` account, so **they always start with "🤖"** and never with "Aprobada".
10. **Approval is the person's.** Never write the approval comment or approve on their behalf. When they approve,
    the `develop` skill takes over.

## When the change adds a factor or changes a calculation rule

It always goes through a SPEC. Cover: the new or changed rule `R-xx` with its formula and variables; every real-world value it
needs, with source and validity (fields in `.claude/skills/search-knowledge/references/writing-notes.md`, "Real-world numbers"),
researched with `research` if it is missing; and at least one `E-n` scenario per rule.

## Rules

- One issue = one SPEC = one PR. If it does not fit in one PR, split the issue.
- Write the SPEC with the person: show each version and ask what is missing, do not present it all at the end.
- During specify you change the issue, the SPEC, research notes and the screens (through `design-screens`); not production code or tests.
