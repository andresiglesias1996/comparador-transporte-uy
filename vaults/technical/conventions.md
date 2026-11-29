---
titulo: "Convenciones de datos: procedencia y vigencia"
tipo: concepto
area: proyecto
tags: [technical, concepto]
actualizado: 2026-11-29
responsable: Andrés
relacionados:
  - "[[architecture]]"
  - "[[strategy]]"
---

# Convenciones de datos: procedencia y vigencia

Cómo se guarda cada dato del mundo real (precio, tarifa, impuesto, norma, estadística) en la base y en el código:
siempre con procedencia y vigencia, nunca como un número suelto. Las instrucciones para escribir notas viven en la skill `search-knowledge`.

## Campos de un dato

| Campo | Ejemplo |
| --- | --- |
| Valor y unidad | 52 UYU/viaje |
| Contexto de aplicación | Montevideo, boleto común de 1 hora, con tarjeta STM |
| Fuente | `F-10` (ID de la nota `sources` de la vault business) |
| Fecha de consulta | 2026-11-25 |
| Vigencia | desde 2026-01-05, hasta — (sin fin conocido) |
| Estado de verificación | `verificado` · `secundario` · `aproximado` · `por-revalidar` · `pendiente` |

## Dónde viven

- Los valores vigentes están en `current-values` (vault business); las demás notas los enlazan en vez de copiarlos.
- Cuando un valor cambia, el anterior queda en la sección **Históricos** con su vigencia cerrada: el cálculo no lo usa.
- Un valor `por-revalidar` o `pendiente` no entra al cálculo sin avisarle a la persona.
- Se actualizan por PR (rama `data/`, ver `CONTRIBUTING.md`).
- En código, los archivos de `packages/data/` tienen los mismos campos y un esquema que los valida en CI ([[architecture]]).
