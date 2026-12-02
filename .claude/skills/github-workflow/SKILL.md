---
name: github-workflow
description: Manages the life of a change in GitHub - search and deduplication of issues, issue creation with the person's approval, SPEC branches, publishing a SPEC version and verifying its approval in the issue, progress comments, pull requests and closing. Use it in any work that creates, finds or updates an issue, publishes or checks the approval of a SPEC, or opens a PR; the other skills call it for those operations.
---

# GitHub workflow

GitHub is the source of truth for the record and follow-up of changes, the links between issues, SPECs and PRs, human approvals
and the state of each change. The SPEC is the source of truth for the approved technical design; the vaults keep the project's
reusable knowledge. Everything the person reads (issues, comments, PRs) is in Uruguayan Spanish.

The result is a verifiable trail for every change: **Issue → SPEC → approval → development → PR → merge → closing**. It must be
possible to tell which problem was asked to be solved, its acceptance criteria, which design was approved, what was built and which
version was merged.

## 1. Principles

1. Never create an issue without first searching whether a related one exists.
2. Never create an issue without the person's approval.
3. Every issue has verifiable acceptance criteria.
4. Never start development without verifying the SPEC's approval.
5. Every approval corresponds to an identifiable version of the SPEC.
6. Every implemented change is linked to an issue, and every PR names the issues it resolves.
7. Do not close issues by hand: the `close-issues` workflow does it.
8. Do not take decisions that belong to the person, and do not change the approved scope without updating the SPEC and getting a
   new approval.
9. Your comments use the person's `gh` account: **they always start with "🤖"**, and never with "Aprobada".

## 2. Search and deduplicate issues

Before proposing an issue, search open and closed issues, titles and bodies, by keywords, features and related concepts:

```powershell
gh issue list --state all --search "<palabras> in:title,body" --limit 30
gh issue view <n> --comments
```

| Result | Action |
| --- | --- |
| Duplicate | Reuse the existing issue |
| Related | Tell the person the relation and weigh extending it or creating another |
| Independent | Propose a new issue |
| Doubtful | Ask before going on |

A closed issue is not irrelevant: it may hold an earlier solution, a decision or a change that already covers the problem. If the
search is not conclusive, say so. **Creating, reusing or relating issues is the person's decision.**

## 3. Create an issue

1. Write title and body with [issue-template.md](issue-template.md): problem, acceptance criteria, scope and references.
2. Show it to the person and create it **only with their OK**:
   `gh issue create --title "<título>" --body-file <archivo> --label "type:<tipo>"`. Check the result before saying it exists.

**Acceptance criteria:**
- Describe observable results that can be checked with a test, an inspection or a demonstration.
- Concrete, with no ambiguous words; they let anyone decide objectively whether the change is done.
- No implementation tasks and no premature technical decisions: the SPEC details them later and keeps their intent.

Wrong: "Mejorar el rendimiento de las búsquedas". Right: "Una búsqueda con un término existente devuelve los resultados que
coinciden" · "Una búsqueda sin coincidencias avisa que no hay resultados".

If it is not yet possible to say what meeting the change means, keep investigating and talking before proposing the issue.

## 4. SPEC branch

Once the issue exists: the next free `SPEC-NNN` in `specs/`, the branch `spec/SPEC-NNN-<slug>` from an up-to-date `develop`, and the
SPEC in `specs/SPEC-NNN-<slug>.md` while it is written (skill `specify`). One branch per change; never a second SPEC branch for the
same change without a reason the person accepts.

## 5. Publish a SPEC version

When the person and the orchestrator finish (skill `specify`):

1. The SPEC is one consolidated document, with the agreed design and acceptance criteria, keeping the intent of the issue's criteria.
   It is not offered for approval with open questions that block the implementation.
2. Commit and push the branch.
3. Identify the version: the commit and the **hash of the SPEC file's content**, which does not change with a rebase:

   ```powershell
   git log -1 --format=%h -- specs/SPEC-NNN-<slug>.md
   git rev-parse HEAD:specs/SPEC-NNN-<slug>.md
   ```

4. Comment on the issue, starting with "🤖": SPEC id, link to the file on the branch, commit, `Versión: <hash del archivo>`, a short
   summary of what was decided, and the request: "Para aprobar esta versión, comentá `Aprobada`."

Every later change to the SPEC file is a new version: publish it again with what changed. Approving again is one comment.

## 6. Approval

The approval is a comment on the issue. A version is approved when:

- the comment's first word is "Aprobada" (any case) and it does not start with "🤖";
- its author can approve: `gh api repos/{owner}/{repo}/collaborators/<login>/permission --jq .permission` is `admin`, `maintain` or `write`;
- it comes **after** the 🤖 comment that published that version, and before any newer publication.

**Before starting development, check:**

```powershell
gh issue view <n> --json comments --jq '.comments[] | {author: .author.login, createdAt, body}'
git rev-parse HEAD:specs/SPEC-NNN-<slug>.md
```

1. Find the last 🤖 publication comment and its `Versión:`; there is a valid "Aprobada" after it.
2. Who approved, and which version.
3. The SPEC file at `HEAD` has exactly that hash: what is going to be built is what was approved.
4. No later change is waiting for approval.

If anything fails, **stop** and tell the person what is missing. An earlier approval does not authorize a new version.

## 7. Follow-up on the issue

Short 🤖 comments at the relevant moments: development starts, a block that needs a human decision, a change that needs a new
approval, development finished, PR created. No logs or full test output: those are in the PR and the CI.

## 8. Pull request

When development is done (skill `develop`) or a change without a SPEC is ready, open it with the `open-pr` skill: base `develop`,
`Closes #N` in the "Issue:" line, the SPEC, a summary, the tests run and their results, and known risks or limits. Do not claim the
change is validated while its checks are still running.

## 9. Review

- The CI runs lint, tests and the security checks; dogfood tries the user flows; Alfred analyses the change and posts findings.
- **Alfred's findings go to the person before anything is fixed**: they decide which are valid. Threads are answered and resolved
  only with their OK (`.claude/skills/review-pr/SKILL.md`, "Answering Alfred's findings").
- Objective errors that break the CI are fixed before the merge. **The merge is the person's.**

## 10. Closing

After the merge into `develop`, the `close-issues` workflow closes the issues of the PR's "Issue:" line. Do not close them by hand.
Check that the PR was merged, that it named the right issue and that the workflow ran; if it failed, say so and do not claim the
issue is closed.

## 11. Relation with other skills

| Skill | Responsibility |
| --- | --- |
| `start-change` | Which path a change takes (with or without a SPEC, which branch) |
| `specify` | Conversation, research and writing the SPEC |
| `github-workflow` | Issues, SPEC branches, publication and approval, follow-up, PR and closing |
| `develop` | Building with TDD |
| `open-pr` | The PR's checks, title and body |
| `review-pr` | Alfred's technical review |
| `search-knowledge` | Searching the vaults |

This skill gives the GitHub operations to the others; it does not repeat their work.

## 12. Safety and consistency

- No sensitive information in issues or PRs; never secrets.
- Never touch protected branches to get around checks; never approve or merge on the person's behalf; never invent approvals or states.
- Check the result of each operation before reporting success. On GitHub errors or missing permissions, report the block; never
  pretend an operation worked.
