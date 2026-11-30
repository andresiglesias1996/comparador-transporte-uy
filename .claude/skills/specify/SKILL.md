---
name: specify
description: Prepares an issue and turns it into an approvable SPEC, written with the person in the main chat, version by version (architect/analyst role). Searches the knowledge base, challenges contradictions, weighs alternatives, proposes acceptance criteria and closes the test plan once the design is done. Use it when there is a new issue or an idea to design before coding (phase 1).
---

# Specify: from issue to approved SPEC

Run by the **main chat**, talking with the person. It is never delegated to a background job: it needs back and forth.
Everything the person reads (issue comments, the SPEC, questions) is written in Uruguayan Spanish. SPEC section names and state
values stay in Spanish exactly as in `specs/_template.md`, because the validators look for them.

## Issue states (GitHub labels)

| Label | Meaning | Set by |
| --- | --- | --- |
| `status:new` | Idea or problem, may be incomplete | The issue template |
| `status:ready` | Clear goal, problem, scope and criteria; SPEC in `en-revision` | This skill |
| `status:approved` | Authorized for development | **Only the person** (together with approving the SPEC) |

## Steps

1. **Read the issue** (`gh issue view N`). If it is ambiguous, ask the person before going on.
2. **Search what is already known** with `search-knowledge`: rules `R-xx`, decisions (ADR), architecture, research, open items.
3. **Review the code** the change touches.
4. **Challenge:** show the person contradictions (issue vs wiki vs code), unsourced assumptions and risks.
5. **Research what is missing from the real world** with the `research` skill. Never make data up.
   The SPEC branch does not exist yet: leave the notes uncommitted (no `research/` branch, no PR of their own); they go in step 8.
6. **Weigh alternatives** by cost, risk and effort; recommend one.
7. **Prepare the issue:** with the person, fill in goal, problem, scope and acceptance criteria adapted to the issue type
   (a research issue has no software criteria). Record questions and decisions as comments (`gh issue comment`).

Research-only or documentation issues need no SPEC: they are solved with `research` or by editing the wiki.
If the issue means building something, the SPEC **is written with the person, version by version**: first what is known, then
what you look at (the screens, if any) and what that reveals. The SPEC stays in `borrador` the whole time.

8. **SPEC version 1, with the person.** First the branch, from an up-to-date `develop` (`git switch develop` and `git pull`):
   `git switch -c spec/SPEC-NNN-<slug>` (same slug as the SPEC file). If step 5 left research notes, commit them first, on their own
   (`docs(wiki): investiga <tema>`): they travel in this branch's PR. Then
   `pwsh -NoProfile -File scripts/spec.ps1 new <slug> -Issue <n>` and fill in, talking it through: context, requirements, out of scope,
   `CA-n` criteria with example data and, if it creates or changes product screens (`apps/web/src/screens/`), the **brief** in "Pantallas" (user story, what the person does,
   what they need to see, data, capabilities and success criteria). The technical design and the test plan can stay unfinished:
   they are closed in step 10. Commit it (`docs(spec): SPEC-NNN versión 1`).
9. **Look at the screens and fix the SPEC** (only if it creates or changes product screens in `apps/web/src/screens/`; otherwise write "No aplica: <reason>" in "Pantallas" and move on, even if it touches other parts of `apps/web/`). The validator only sees file paths: before writing "No aplica", check the reason is true. If the change alters anything a person sees on the web (a component, a text, a state), it is a screen even outside `screens/`, and it goes through `design-screens`.
   Use the `design-screens` skill from version 1. When the person sees the alternatives in the prototype gallery, they usually find
   what was missing: a piece of data that is not there, a state or case nobody thought of, a new requirement or criterion, something extra.
   - Every finding **goes back to the SPEC**: requirements, out of scope, `CA-n` and brief. Record it in
     "Cambios a la SPEC al ver las pantallas" (subsection "Elegida").
   - If a finding changes the brief (capabilities or success criteria), the alternatives are no longer comparable: adjust the chosen one
     or, if the way of doing the task changes, generate new alternatives.
   - If real-world data is missing, research it with `research`; never fill it from memory. The notes go on this branch, in their own commit.
   - Repeat until the person is happy with the screens and the SPEC. Commit every version.
10. **Complete the SPEC** with what was seen:
   - **Code-level technical design:** the SPEC makes the decisions; the developer (a smaller model) only implements.
     Fill every "Diseño" subsection: files to create or change with their responsibility; types, exported signatures and API contracts
     in a `ts` block (the chosen prototype's props go here); data flow; errors and edge cases; new dependencies with version and reason
     (or "Ninguna"); implementation decisions with their why; implementation order in verifiable steps.
     Acid test: could a developer who only reads the SPEC and the existing code implement it without deciding anything about design?
     If not, detail is missing. Do not write the implementation: signatures and contracts yes, function bodies no.
   - **Test plan (the change's test strategy), once the design is done and before development:**
     - **Impact analysis:** which parts it touches (engine, data, API, screens, external services), which existing tests are affected
       and which new test types are needed (guide: `.claude/skills/testing/references/testing-strategy.md`).
     - **Scenarios** `E-n` with type (`unit`, `integration`, `screen`, `e2e`, `regression`, or `ci` / `manual` when there is no
       behaviour to test: a config or existence check is not a test), input data, expected result,
       what it covers (`CA-n`, `R-xx`) and oracle. Every criterion has at least one scenario; so does every screen state and every
       automatable `CE-n`. Add edge cases and the change's risks (see `vaults/technical/testing/risks.md` and `golden-set.md`).
     - With this plan, the tests job of the `develop` skill writes the tests **before** the code (ADR 0014): it must be enough
       to write them without deciding anything.
     - **Quality measures:** decide whether mutation testing applies and leave one line in the plan:
       `Mutation testing: aplica (alcance: …)` or `Mutation testing: no aplica: <motivo>` (guide: testing-strategy, "Quality measures
       per change"). It is approved with the SPEC, so nobody has to argue it at validation time.
   - "Notas de la wiki afectadas" with real paths, and an ADR marked "propuesta" if there is a new decision.
11. **Validate and move to review:** `spec.ps1 validate SPEC-NNN` and `spec.ps1 status SPEC-NNN en-revision`.
    Commit the SPEC on its branch (`docs(spec): SPEC-NNN <título>`) and push it (`git push -u origin spec/SPEC-NNN-<slug>`)
    so the person can read it. Link the SPEC in an issue comment and add the `status:ready` label.
12. **Ask for approval.** The person approves the SPEC and the screens together by doing both:
    `pwsh -NoProfile -File scripts/spec.ps1 status SPEC-NNN aprobada -By <name>` and the `status:approved` label on the issue.
    Give them both commands **ready to paste**, with the SPEC id, the issue number and their real name filled in (never a placeholder
    such as `<name>` or `<tu nombre>`), each in its own code block.
    **Never do either yourself.** Then commit that change (`docs(spec): aprueba SPEC-NNN`): the `develop` skill starts from that commit.

## When the change adds a factor or changes a calculation rule

A new factor (a subsidy, a tax change, a new cost) or a rule change always goes through a SPEC. In the SPEC, cover:

- **Rule:** the new `R-xx` (next free ID) or the change to an existing one, with its formula and variables, in "Requisitos" and "Diseño".
  `calculation-rules` is not edited now: `document-changes` adds the rule to the wiki once it is implemented.
- **Data:** list in the SPEC every real-world value it needs, with source and validity (fields as in
  `.claude/skills/search-knowledge/references/writing-notes.md`, "Real-world numbers"). If it is missing, research it with `research`.
  You do not edit `current-values` or `sources`: the values enter them later, with the implementation or through a `data/` branch.
- **Tests:** at least one `E-n` scenario per new or changed `R-xx`, and a business case for `golden-set` if it changes a complete profile.
- **"Notas de la wiki afectadas":** `factors` and `calculation-rules` always; `current-values`, `sources`, `golden-set` and `risks` when they apply.

## Limits

| May change | May not |
| --- | --- |
| Issue comments and the `status:ready` label; `specs/active/`; ADRs in state "propuesta"; the screens through `design-screens` | Production code or tests; the vaults (except a "propuesta" ADR); approve the SPEC or set `status:approved`; merge |

## Rules

- One SPEC = one issue = one PR. If it does not fit in one PR, split the issue.
- The person writes the SPEC with you: do not draft all of it and present it at the end. Show each version and ask what is missing.
- If the person asks for changes, the SPEC stays in `en-revision` (or goes back to `borrador`) until they approve it.
- If something that changes the screens comes up during review, go back to `borrador` and to step 9.
