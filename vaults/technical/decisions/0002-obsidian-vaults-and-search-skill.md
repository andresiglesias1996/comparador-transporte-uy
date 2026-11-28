---
titulo: "ADR 0002: Dos vaults de Obsidian y skill de búsqueda"
tipo: decision
area: proyecto
tags: [technical, decision]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[0001-markdown-knowledge-base]]"
  - "[[conventions]]"
  - "[[roles]]"
---

# ADR 0002: Dos vaults de Obsidian y skill de búsqueda

**Estado:** aceptada · **Fecha:** 2026-11-23

## Contexto

La base de conocimiento mezclaba negocio y técnica en una sola carpeta. Las personas la leen mejor
con enlaces navegables y vista de grafo, y los agentes necesitan buscar siempre de la misma forma.

## Decisión

- Dos vaults de Obsidian dentro del repo: `vaults/business` y `vaults/technical`.
- Dentro de una vault se enlaza con `[[nota]]`; hacia la otra vault, con un enlace `obsidian://open?vault=…&file=…`.
- Los nombres de nota son únicos en todo el repo.
- Cada nota tiene propiedades (`tipo`, `area`, `tags`, `actualizado`, `relacionados`).
- Cada vault tiene una nota de inicio (`business-home`, `technical-home`).
- Los agentes buscan con la skill `search-knowledge`: le pasan la pregunta a `search.ps1` y el script
  ordena las notas por relevancia (título, tags, encabezados y cuerpo), sin que el agente elija comandos.
- La información nueva se investiga con la skill `research`: 3 agentes Haiku en paralelo por caminos distintos,
  con fuentes verificadas, más una síntesis.

## Consecuencias

- En Obsidian hay que abrir cada carpeta como vault con ese mismo nombre para que los enlaces entre vaults funcionen.
- Obsidian no ve los enlaces entre vaults en el grafo ni en los backlinks; `search.ps1 backlinks` sí los encuentra.
- `search.ps1 broken` detecta enlaces rotos y conviene correrlo en CI.
