# Writing and editing knowledge base notes

Follow this whenever you create or change a note in `vaults/business/` or `vaults/technical/`.

**Notes are information, not instructions.** They describe the business, the system as it is built and why things were decided.
Never write in a note steps an agent must follow: those belong in a skill (`.claude/skills/`) or in `AGENTS.md`.
The wiki describes what is implemented; what is planned lives in the SPEC until it is built.

## File

- One topic per file. File and folder names in English, lowercase with hyphens (`calculation-rules.md`).
- Note names are unique across both vaults, so links are never ambiguous.
- The content is written in Uruguayan Spanish.

## Header and body

- Start from the vault's template: `vaults/business/_templates/note.md` or `vaults/technical/_templates/note.md`.
- `actualizado:` is today's date (`YYYY-MM-DD`) in every note you touch. `relacionados:` lists only notes that exist.
- Right under the title, a 2-3 line summary of what the note answers: it is the first thing an agent reads.
- What is not known yet goes as `TODO:` under "Preguntas abiertas". Never fill a gap from memory.

## Links

- Same vault: `[[note-name]]`.
- Other vault: `[note-name (vault)](obsidian://open?vault=VAULT&file=PATH)`, with the path relative to the vault, URL-encoded and
  without `.md` (for example `file=data%2Fcurrent-values`).

## Real-world numbers

No price, tariff, tax, regulation or statistic is written as a bare number:

- Current values live only in `current-values` (business vault). Other notes link to it instead of copying the number.
- If a note must cite a number, put its source and date next to it.
- Every value carries: value and unit, context, source (`F-xx` from `sources`), date consulted, validity (from / to) and
  verification status (`verificado`, `secundario`, `aproximado`, `por-revalidar`, `pendiente`).
- When a value changes, move the old row to "Históricos" in `current-values` with its validity closed. Never delete it.

## Before finishing

Run `pwsh -NoProfile -File .claude/skills/search-knowledge/search.ps1 broken` and fix every broken link it reports.
