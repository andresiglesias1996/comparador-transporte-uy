---
name: research
description: Researches a topic on the web with 3 background jobs (Haiku) in parallel, each along a different path, and documents the findings with sources in the knowledge base. When the research is part of a change, the notes go as a separate commit on that change's branch and PR; only a research-only issue gets its own `research/` branch and PR. Use it when the person asks to research, find out or look up new information (prices, tariffs, regulations, technology, competitors).
---

# Research a topic with 3 parallel jobs

Use it in your main session. Each research job runs **in the background**, with its own context, and is the `research-worker` subagent
([research-worker.md](../../agents/research-worker.md), with `search-knowledge` preloaded). Only the summaries come back to your session; the notes stay in the wiki.
The notes are written in Uruguayan Spanish, like the rest of the vaults.

## 1. Check what we already know

Before researching, search the knowledge base:
`pwsh -NoProfile -File .claude/skills/search-knowledge/search.ps1 "<tema>"`.
That way the jobs do not repeat what is already there and aim at what is missing.

## 2. Pick 3 different paths

Define 3 angles that do not overlap, within the project context (Uruguay, UYU, and the bodies listed in the `research-worker` subagent, "Project context"). By default:

| Job | Path |
| --- | --- |
| A · Official (`official`) | Primary sources: government bodies, regulations, tariff tables, manufacturers |
| B · Data (`data`) | Numbers and market: prices, sales statistics, comparisons |
| C · Practice (`practice`) | Real experience: users, local press, specialists, problems and criticism |

Adapt them to the topic if needed (for example: technical, economic, regulatory).

## 3. Launch the 3 in parallel

In **a single message**, three Agent tool calls with `subagent_type: "research-worker"` and `run_in_background: true`
(the model, Haiku, and the preloaded skills come from the subagent; do not pass `model`). The prompt includes:

- **Topic** and **angle** (and what it must NOT cover: the other two angles).
- **Context** of what the knowledge base already knows (step 1), in 2-3 lines.
- **Output file**: `vaults/<vault>/research/<YYYY-MM-DD>-<topic>/<YYYY-MM-DD>-<topic>-<angle>.md`, with the angle in English (`official`, `data`, `practice`)
  (vault `business` for problem-domain topics; `technical` for software topics). Folder and file names in English, lowercase with hyphens.
- **Date** of today and the name of the synthesis note: `<YYYY-MM-DD>-<topic>-synthesis`.

## 4. Synthesize

When the 3 finish, review each file and create the synthesis in the same folder
(`<YYYY-MM-DD>-<topic>-synthesis.md`, `tipo: investigacion`), in Spanish, following
`.claude/skills/search-knowledge/references/writing-notes.md`:

- Answer to the topic in 3-5 lines.
- What the sources agree on, what contradicts and what is missing.
- `[[...]]` links to the 3 notes.
- A single source table (no duplicates).
- Proposed changes to the knowledge base (e.g. new values for `current-values`), **not applied** until the person approves.

Add the synthesis to the vault's home note and run:
`pwsh -NoProfile -File .claude/skills/search-knowledge/search.ps1 broken`.

## 5. Where the notes go

Research has no branch or PR of its own when it is part of a change. Decide by what it serves:

| The research | Where it goes |
| --- | --- |
| Part of a change (an issue with a SPEC; called from `specify`, `design-screens` or `develop`; or you are on a `spec/`, `fix/` or `data/` branch) | On **that change's branch**, in its own commit (`docs(wiki): investiga <tema>`). It travels in the change's PR with the code and the SPEC. **Do not create a branch or open a PR.** |
| Part of a change whose branch does not exist yet (`specify` before step 8) | Leave the notes **uncommitted**. `specify` commits them as the first commit of `spec/SPEC-NNN-<slug>`. |
| A research-only issue, with no code to build | Branch `research/<topic>` from `develop`, commit, and PR with the `open-pr` skill. |

If you are not sure whether it belongs to a change, ask the person before creating a branch.

## 6. Report

To the person: the short answer, the link to the synthesis, what could not be verified and where the notes were committed (or that they are waiting for the SPEC branch).
