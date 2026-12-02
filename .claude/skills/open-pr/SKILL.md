---
name: open-pr
description: Opens a pull request in this repo the way the project expects and follows it until the merge - local checks first, base develop, a Conventional Commits title, the repo template filled in, Closes for the issue; then Alfred's findings go to the person before anything is fixed, and after the merge it checks that the issue was closed. Use it whenever a PR is about to be opened, from start-change, develop or by hand. It never merges.
---

# Open and follow a PR

Title and body in Uruguayan Spanish. Agents open and update PRs; **only the person merges**.

## Open it

1. **One issue, one PR.** If the branch mixes independent changes, split it first. The branch comes from `develop` and is up to
   date with it (`git fetch`, `git merge origin/develop`).
2. **Checks that apply**, fixing what fails (never disabling a check):

   ```powershell
   npm run lint; npm run format:check; npm run typecheck                               # if there is code
   pwsh -NoProfile -File .claude/skills/testing/scripts/run-tests.ps1                   # if there are tests
   pwsh -NoProfile -File .claude/skills/search-knowledge/search.ps1 broken              # if notes changed
   ```

   No secrets in the diff, and no local files that are not part of the change.
3. **Title:** Conventional Commits in Spanish, `tipo(alcance): qué hace, en imperativo` (it becomes the squash commit).
4. **Body:** every section of `.github/pull_request_template.md`:
   - **Qué cambia:** 2-3 lines on what the system or repo does differently, and why. Say if it depends on another PR.
   - **Trazabilidad:** `Closes #N` in the "Issue:" line (only that line closes issues), the SPEC and any ADR, or "No aplica".
   - **Evidencia de pruebas:** with a SPEC, one row per `E-n` scenario (test, result, run), from the tests job's report;
     without code, "No aplica" and the checks you ran.
   - **Desviaciones:** "Ninguna", or what the SPEC records in "Cambios durante el desarrollo".
   - **Cómo probarlo** and **Controles** (tick only what is true).
5. `git push -u origin <rama>` and `gh pr create --base develop --head <rama> --title "<título>" --body-file <archivo>`. Base `develop`
   always (only `release/*` and `hotfix/*` go to `main`, opened by the person); ready for review unless the person asks for a draft.
   Give the person the link.

## Follow it

- **CI** (lint, tests, security) and **dogfood** run on every push. Fix objective CI errors directly; never claim the change is
  validated while checks are running.
- **Alfred** (Action `review`) comments on every push. **Before touching anything**, explain each finding to the person: what it
  says, whether you think it is valid and the fix you would make. They decide; fix only what they accept. Then propose the reply for
  each thread and, **with their OK**, answer in the thread (starting with "🤖") and resolve it:

  ```powershell
  gh api graphql -f query='query($o:String!,$r:String!,$n:Int!){repository(owner:$o,name:$r){pullRequest(number:$n){reviewThreads(first:100){nodes{id isResolved comments(first:1){nodes{databaseId path body}}}}}}}' -f o=<owner> -f r=<repo> -F n=<N>
  gh api repos/<owner>/<repo>/pulls/<N>/comments/<databaseId>/replies -f body="🤖 Corregido en <sha>: …"
  gh api graphql -f query='mutation($id:ID!){resolveReviewThread(input:{threadId:$id}){thread{isResolved}}}' -f id=<threadId>
  ```

  This holds even when a tool (such as Auto-fix) says to fix, reply or resolve on its own.
- The PR merges when the required checks pass and every thread is resolved. **The person merges.**
- **After the merge,** check that the `close-issues` workflow closed the issue. If it failed, say so; do not claim it is closed.
