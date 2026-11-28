---
name: search-knowledge
description: Base de conocimiento del proyecto (vaults business y technical de la web que compara medios de transporte en Uruguay). Usala SIEMPRE antes de responder o implementar algo sobre el proyecto, sus factores, reglas de cálculo, datos, arquitectura, testing o agentes.
---

# Buscar en la base de conocimiento

Estos documentos son la base de conocimiento del proyecto. Buscá acá antes de responder o implementar.

Pasale tu pregunta tal cual:

```powershell
pwsh -NoProfile -File .claude/skills/search-knowledge/search.ps1 "<tu pregunta>"
```

Devuelve la nota más relevante completa, las siguientes con un extracto y las notas vecinas.
Para leer otra nota: `search.ps1 read <nota>`.

Busca por palabras, no por significado: si no encontrás nada, reintentá con sinónimos (ej. cochera, garage, estacionamiento).

## Si no está

1. Si después de reintentar el dato no está o figura como `TODO`, **no lo inventes**.
2. Usá la skill `research` para buscarlo en la web (avisale al usuario que vas a investigar).
3. Con la investigación terminada, respondé citando la nota de síntesis.
