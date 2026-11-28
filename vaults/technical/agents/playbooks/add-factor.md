---
titulo: "Playbook: agregar un factor nuevo"
tipo: playbook
area: agentes
tags: [technical, playbook]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[golden-set]]"
---

# Playbook: agregar un factor nuevo

Cuando aparece algo nuevo que influye en la decisión (ej. un subsidio, un cambio de impuestos).

1. Agregalo a [factors (business)](obsidian://open?vault=business&file=factors) en la categoría que corresponda: por qué importa, qué dato necesita, fuente.
2. Si cambia el cálculo, proponé la regla nueva en [calculation-rules (business)](obsidian://open?vault=business&file=calculation-rules) con un ID `R-xx` nuevo. **Requiere aprobación humana.**
3. Agregá la fuente en [sources (business)](obsidian://open?vault=business&file=data%2Fsources) y el valor en [current-values (business)](obsidian://open?vault=business&file=data%2Fcurrent-values).
4. Agregá al menos un caso en [[golden-set]] y, si aplica, un riesgo en [[risks]].
5. Implementá la regla con su test (`test_Rxx_...`).
6. Abrí un PR que enlace todos los archivos tocados.

## Relacionado en la vault business

- [factors (business)](obsidian://open?vault=business&file=factors)
- [calculation-rules (business)](obsidian://open?vault=business&file=calculation-rules)
