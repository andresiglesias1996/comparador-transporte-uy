---
titulo: "ADR 0001: Base de conocimiento en Markdown con búsqueda por grep"
tipo: decision
area: proyecto
tags: [technical, decision]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[architecture]]"
---

# ADR 0001: Base de conocimiento en Markdown con búsqueda por grep

**Estado:** reemplazada en parte por [[0002-obsidian-vaults-and-search-skill]] · **Fecha:** 2026-11-23

## Contexto

Los agentes que trabajan en el proyecto necesitan conocer el dominio (factores, reglas de cálculo, datos)
y las convenciones del proyecto. Hay pocas decenas de documentos.

## Decisión

- La base de conocimiento son archivos Markdown en `knowledge/` (hoy `vaults/`), versionados en git.
- Cada archivo tiene un encabezado YAML (`tipo`, `area`, `actualizado`, `relacionados`).
- `AGENTS.md` en la raíz es el índice y punto de entrada.
- La búsqueda es por grep / ripgrep, que los agentes ya tienen.

## Consecuencias

- Cero infraestructura: cualquier agente y cualquier persona lo puede leer.
- Los cambios se revisan como código (PRs).
- Cuando haya cientos de archivos o grep empiece a fallar, evaluar un servidor MCP de búsqueda local
  (búsqueda por palabras + por significado). Registrar ese cambio en un ADR nuevo.
