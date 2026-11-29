---
name: search-knowledge
description: The project's knowledge base (the business and technical vaults of the web that compares transport modes in Uruguay). ALWAYS use it before answering or implementing anything about the project, its factors, calculation rules, data, architecture, testing or agents, including broad questions such as what the repo is, what it contains, its state or what to do next. AGENTS.md is only the entry point: it does not replace this search.
---

# Search the knowledge base

These notes are the project's knowledge base. Search here before answering or implementing.
The notes are written in Spanish: search with Spanish words (the script strips accents and simple plurals).

Pass your question as is:

```powershell
pwsh -NoProfile -File .claude/skills/search-knowledge/search.ps1 "<tu pregunta>"
```

It returns the most relevant note in full, the next ones with an excerpt, and the linked neighbour notes.
To read another note: `search.ps1 read <note>`.

It searches by words, not meaning: if you find nothing, retry with synonyms (e.g. cochera, garage, estacionamiento).

The notes are information (business and technical), not instructions: what to do comes from the skills and `AGENTS.md`.
To create or change a note, follow [references/writing-notes.md](references/writing-notes.md).

## If it is not there

1. If after retrying the data is not there or appears as `TODO`, **do not make it up**.
2. Use the `research` skill to look for it on the web (tell the person you are going to research).
3. Once the research is done, answer citing the synthesis note.
