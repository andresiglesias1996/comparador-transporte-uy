---
titulo: "Playbook: actualizar valores"
tipo: playbook
area: agentes
tags: [tecnica, playbook]
actualizado: 2026-11-23
responsable: Andrés
relacionados:
  - "[[roles]]"
---

# Playbook: actualizar valores

Lo corre la sesión principal (o una persona) al menos una vez por mes, usando la skill `investigar` para buscar los valores nuevos.

1. Abrí [fuentes (negocio)](obsidian://open?vault=negocio&file=datos%2Ffuentes) y recorré cada fila.
2. Para cada dato, **abrí la página de la fuente** (no uses snippets de buscador).
3. Anotá en [valores-actuales (negocio)](obsidian://open?vault=negocio&file=datos%2Fvalores-actuales) el valor con todos sus campos: unidad, contexto, fuente, fecha de consulta, vigencia (desde/hasta) y estado de verificación ([[convenciones]]). Si el valor cambió, mové el anterior a **Históricos** con su vigencia cerrada.
4. Si la fuente no está o cambió, actualizá [fuentes (negocio)](obsidian://open?vault=negocio&file=datos%2Ffuentes) con la nueva URL y la fecha de revisión.
5. Si no encontrás un valor, marcalo `pendiente`; si no pudiste confirmar que sigue vigente, `por-revalidar`. Anotalo en el resumen.
6. Actualizá `actualizado:` en ambos archivos.
7. Abrí un PR con un resumen: qué valores cambiaron, cuánto, y qué quedó pendiente.

## Relacionado en la vault negocio

- [fuentes (negocio)](obsidian://open?vault=negocio&file=datos%2Ffuentes)
- [valores-actuales (negocio)](obsidian://open?vault=negocio&file=datos%2Fvalores-actuales)
