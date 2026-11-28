---
name: dogfood
description: Tests the web as a person who opens it for the first time, with a Haiku agent driving a real browser (Playwright CLI); it sets its own goal or pursues an intent you pass it, on mobile and desktop, and reports what gets in its way. Runs locally (result in the chat), in CI on every PR (PR comment) and in production (high-priority issue, only if confirmed). Use it when the person asks to test the web as a user, to dogfood, or to check the published site.
---

# Dogfooding: a new user tries the web

A **Haiku** job opens the web as **a person who has never seen it**, with a real browser (Playwright CLI), and records what
gets in their way, confuses them or shows wrong (ADR 0016). It follows [worker.md](worker.md) and leaves a JSON report.
By default it sets its own goal; **if you pass it an intent** ("quiero saber si me conviene la bici eléctrica para ir a la facultad"),
it pursues that one. At the end it does a short explorer pass. Talk to the person in Uruguayan Spanish; the report's text is in Spanish too.

It complements the tests, it does not replace them: tests check what the SPEC defines, always the same way; the dogfooder finds what
nobody thought of, but it is often wrong ([[2026-11-27-ai-dogfooder-synthesis]]). That is why it **never blocks a PR**.

| Mode | Where it runs | Against what | What happens with its findings |
| --- | --- | --- | --- |
| `local` | Your session (this skill) | The local web or another URL the person gives | You show them in the chat |
| `pr` | Action `dogfood` on every PR | The web started inside CI | One comment on the PR, updated on every push |
| `prod` | Action `dogfood` daily and by hand | The published web (variable `PROD_URL`) | A second run confirms `critical` and `high` ones; confirmed ones become `priority:high` issues assigned to the person; the rest goes to a summary issue |

## Requirements

- **Playwright CLI** with its skill: `npm install -g @playwright/cli@<version>` (Node 20 or newer) and, once per repo,
  `playwright-cli install --skills`, which leaves the skill in `.claude/skills/playwright-cli/` (committed).
  The pinned version is in `testing.config.json` → `dogfood.playwright_cli`.
- The web must exist (`apps/web`). If it does not yet, there is nothing to test: tell the person.

## Running it locally

1. **URL:** if the person did not give one, start the web with the `testing.config.json` → `dogfood.servidor` command (in the background)
   and use `dogfood.url`.
2. **Launch the job:** one Agent tool call with `subagent_type: "general-purpose"`, `model: "haiku"` and `run_in_background: true`.
   Prompt: "Leé `.claude/skills/dogfood/worker.md` y seguilo. Modo: local. URL: <url>. Informe: `dogfood-report.json`."
   If the person gave an intent, add "Intención: <text>".
3. **When it returns:** read the report and tell the person its first impression, whether it reached its goal and the findings by severity,
   with their steps. Before calling a `critical` or `high` one certain, reproduce it yourself once with `playwright-cli`.
4. **Issues:** locally they are not created automatically. If the person wants, propose one per finding (`type:bug`, `source:dogfood` and the
   priority they choose) and create them only with their OK.
5. Delete `dogfood-report.json` and `dogfood-output/` when done: they are not committed.

## In CI

The `dogfood` Action (`.github/workflows/dogfood.yml`) does the same without the person, in two jobs. Haiku browses with `claude -p` in one
whose token can only read the repo and writes the report. The other job, which never reads the page, comments on the PR or creates the issues
(so malicious text on the web cannot use the agent). To run it by hand with an intent: Actions → dogfood → Run workflow, with URL, mode and intent.
