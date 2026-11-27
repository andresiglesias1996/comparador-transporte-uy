---
titulo: "Playbook: agregar un factor nuevo"
tipo: playbook
area: agentes
tags: [tecnica, playbook]
actualizado: 2026-11-23
responsable: Andrés
relacionados:
  - "[[golden-set]]"
---

# Playbook: agregar un factor nuevo

Cuando aparece algo nuevo que influye en la decisión (ej. un subsidio, un cambio de impuestos).

1. Agregalo a [factores (negocio)](obsidian://open?vault=negocio&file=factores) en la categoría que corresponda: por qué importa, qué dato necesita, fuente.
2. Si cambia el cálculo, proponé la regla nueva en [reglas-calculo (negocio)](obsidian://open?vault=negocio&file=reglas-calculo) con un ID `R-xx` nuevo. **Requiere aprobación humana.**
3. Agregá la fuente en [fuentes (negocio)](obsidian://open?vault=negocio&file=datos%2Ffuentes) y el valor en [valores-actuales (negocio)](obsidian://open?vault=negocio&file=datos%2Fvalores-actuales).
4. Agregá al menos un caso en [[golden-set]] y, si aplica, un riesgo en [[riesgos]].
5. Implementá la regla con su test (`test_Rxx_...`).
6. Abrí un PR que enlace todos los archivos tocados.

## Relacionado en la vault negocio

- [factores (negocio)](obsidian://open?vault=negocio&file=factores)
- [reglas-calculo (negocio)](obsidian://open?vault=negocio&file=reglas-calculo)
