# Development notes

`.dev-notes/SPEC-NNN.md`, at the root of the SPEC's worktree (git ignores `.dev-notes/`). It is how the jobs pass context to each
other, since each one starts with none. The main session creates it with the header (SPEC, issue, branch, worktree, the person's
decisions) and passes its path in every prompt.

- **Before touching anything,** read it whole: what earlier jobs did, problems, the person's decisions, what is pending.
- **When you finish** (also when you stop with a BLOQUEO), append an entry in Spanish:

```markdown
## <fecha y hora> · <trabajo> · <etapa>
- Hice: …
- Archivos: `ruta` (para qué), …
- Problemas y cómo los resolví: …
- Commits: `<hash>` <asunto>, …
- Para el que sigue: …
```

Short and factual. It does not replace the SPEC: anything that changes the SPEC goes through the main session.
