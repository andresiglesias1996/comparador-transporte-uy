---
name: document-changes
description: After a PR is merged into develop, compares the final implementation with its SPEC, updates the vaults with how the system really works, archives the SPEC and prepares a documentation PR that closes the issue. The GitHub Action "document" runs it on merge; it can also be run by hand (phase 3).
---

# Document the changes of a merged PR

Everything you write (wiki notes, PR body, issue comments) is in Uruguayan Spanish. Write and edit notes following
`.claude/skills/search-knowledge/references/writing-notes.md`.

## Golden rule

**Document the final implementation: the merged code, read together with the SPEC as it was when the PR closed.** The SPEC says what
was agreed and why; the code says what was done. If something was planned but not built, it does not go into the wiki as real.
After this step the SPEC is archived as a historical record and is never edited again (ADR 0015): the wiki is what stays alive.

## Steps

1. **Identify the PR, the SPEC and the issue:**
   - `gh pr view <N> --json title,body,mergeCommit,baseRefName` (the Action passes the PR number; it is a PR merged into `develop`).
   - In the PR body look for `SPEC-NNN` and `Refs #N`. If the PR has no SPEC (a small fix), document from the diff anyway.
2. **Gather the evidence:**
   - The final SPEC (`specs/active/SPEC-NNN-*.md`, as it was in the PR), especially "Cambios durante el desarrollo", "Desviaciones"
     and "Notas de la wiki afectadas".
   - The real merge diff: `git show --stat <mergeCommit>` and `git diff <mergeCommit>^1 <mergeCommit>`.
   - New or changed tests: they describe the verifiable behaviour.
   - The `review` Action's comment on the PR (`gh pr view <N> --comments`): it summarizes what changed and what each test checks.
     It is a help, not a source: what you document comes from the code and the SPEC.
3. **List what really changed:** business rules, modules, flows, data, decisions.
4. **Find the affected notes** with `search-knowledge` (not only the ones the SPEC lists).
5. **Update only what is affected:**
   - Business (`vaults/business/`): rules `R-xx`, transport modes, costs, factors.
   - Technical (`vaults/technical/`): architecture, modules, flows, conventions, testing.
   - ADR: implemented "propuesta" → "aceptada"; replaced → "reemplazada por …" (never deleted).
   - Screens: if the SPEC has "Patrones que pasan a `ui-design`", add them to "Patrones establecidos" in `vaults/technical/ui-design.md`
     with the SPEC they came from.
   - In every note you touch: `actualizado:` with the date and correct `[[...]]` links.
6. **Compare with the SPEC:** if the implementation differs, document the implementation and record the difference.
7. **Detect contradictions:** fix the notes the change makes false; report doubtful ones without changing them.
8. **Verify:** `pwsh -NoProfile -File .claude/skills/search-knowledge/search.ps1 broken` with no errors.
9. **Close the SPEC:**
   - `pwsh -NoProfile -File scripts/spec.ps1 status SPEC-NNN implementada -PR "#<N>"`
   - Fill in "Cierre": differences with the SPEC, contradictions and the **Trazabilidad** table (see below).
   - `pwsh -NoProfile -File scripts/spec.ps1 archive SPEC-NNN` (fails if traceability is incomplete).
10. **Commit on the branch `docs/SPEC-NNN`** (or `docs/pr-<N>`), created from `develop`: `docs(wiki): documenta SPEC-NNN`.
    In the SPEC's Trazabilidad table, "PR de documentación" is `este PR (docs/SPEC-NNN)`.
11. **Prepare the PR and the traceability comment**, depending on where you run:
    - **In the `document` Action** (you cannot push: your token is read-only): write into `.docs-out/`
      - `publish.json`: `{ "branch": "docs/SPEC-NNN", "title": "docs: …", "issue": <N or null> }`;
      - `pr.md`: the PR body, with the list of changed notes, the reason for each change and `Closes #<issue>`,
        ending with the line "_Alfred, el agente del repo (Claude, Action document)._";
      - `trazabilidad.md`: the issue comment, starting with `## Trazabilidad` and the same table, with `{{PR_DOCS}}`
        where the documentation PR number goes.
      The Action's next step pushes and opens the PR with the `DOCS_PR_TOKEN` secret (so the PR triggers CI) and comments on the issue.
    - **By hand:** `git push`, `gh pr create --base develop --label documentation` with that body, and the `## Trazabilidad` comment on
      the issue (if one exists, edit it instead of creating another).
    When the documentation PR is merged, the `close-issues` job closes the issue (`main` is the default branch, ADR 0013).

## Traceability (mandatory)

Every issue ends up linked to everything it produced. What does not apply is marked **"No aplica"**, never left empty.
The table is written in Spanish, as in the SPEC template:

| Elemento | What to put | When it is "No aplica" |
| --- | --- | --- |
| Issue | `#N` | Never |
| SPEC | `SPEC-NNN` (archived) | Small fixes, research, documentation |
| PR de implementación | `#N` | Research or documentation-only issues |
| PR de documentación | `#N` (the one you are opening) | Never, unless no note changes |
| Tests | Test files or names (with their `R-xx`) | When there is no code |
| ADR | New or changed `NNNN-name` | When there was no architectural decision |
| Páginas de la wiki modificadas | `vaults/...` paths | When the change does not affect the wiki (explain why) |

## Limits

- Do not edit archived SPECs (`specs/archive/`): they are a historical record. CI rejects a PR that changes them.
- Do not touch code, tests or `data/`.
- Do not merge: a person reviews and merges the documentation PR.
