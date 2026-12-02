---
name: research
description: Researches a topic on the web with 3 background jobs (research-worker, Haiku) in parallel, each along a different path, and documents the findings with sources in the knowledge base. When the research is part of a change, the notes go as their own commit on that change's branch and PR; only a research-only issue gets a `research/` branch and PR. Use it when the person asks to research, find out or look up new information (prices, tariffs, regulations, technology, competitors).
---

# Research a topic

Run it from the main session. The jobs work in the background; only their summaries come back, the notes stay in the vault.
Notes in Uruguayan Spanish.

## Steps

1. **What we already know:** `pwsh -NoProfile -File .claude/skills/search-knowledge/search.ps1 "<tema>"`, so the jobs aim at what is missing.
2. **Three paths that do not overlap.** By default: **A · official** (government bodies, regulations, tariff tables, manufacturers),
   **B · data** (prices, sales, comparisons), **C · practice** (users, local press, specialists, problems). Adapt them if the topic asks.
3. **Launch them** in one message: three Agent calls with `subagent_type: "research-worker"` and `run_in_background: true` (no `model`).
   Each prompt: topic, its angle and what it must not cover, 2-3 lines of what the vaults already know, today's date, and the output
   file `vaults/<vault>/research/<AAAA-MM-DD>-<tema>/<AAAA-MM-DD>-<tema>-<official|data|practice>.md` (`business` for the problem
   domain, `technical` for software; names in English, lowercase with hyphens) and the synthesis' name `<AAAA-MM-DD>-<tema>-synthesis`.
4. **Synthesize** when the three finish, in the same folder (`…-synthesis.md`, `tipo: investigacion`, following
   `.claude/skills/search-knowledge/references/writing-notes.md`): the answer in 3-5 lines; what sources agree on, contradict or
   lack; links to the 3 notes; one source table; proposed changes to the knowledge base (e.g. new values), **not applied** until
   the person approves. Link it from the vault's home note and run `search.ps1 broken`.
5. **Where the notes go:**
   - part of a change → on that change's branch, in their own commit (`docs(wiki): investiga <tema>`); no branch or PR of their own.
     If the branch does not exist yet, leave them uncommitted until it does;
   - a research-only issue → branch `research/<tema>` from `develop` and a PR with `open-pr`;
   - not sure → ask the person before creating a branch.
6. **Report:** the short answer, the link to the synthesis, what could not be verified and where the notes were committed.
