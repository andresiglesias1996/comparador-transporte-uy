---
titulo: Convenciones
tipo: regla
area: proyecto
tags: [technical, regla]
actualizado: 2026-11-28
responsable: Andrés
relacionados:
  - "[[architecture]]"
  - "[[strategy]]"
  - "[[0010-typescript-eslint-prettier]]"
---

# Convenciones

## Base de conocimiento

- Un tema por archivo, nombre **en inglés**, en minúsculas con guiones (`calculation-rules.md`). Vale también para carpetas, skills, scripts y comandos; el contenido de las notas va en español.
- **Las skills se escriben en inglés** (`.claude/skills/**`: `SKILL.md`, instrucciones de los trabajos y referencias). Lo que producen para personas
  (SPEC, comentarios, informes, notas, textos de la web) va en español de Uruguay, y los nombres de secciones y estados de la plantilla
  de SPEC quedan en español porque los validadores los buscan tal cual.
- Siempre con el encabezado de `_templates/note.md` (cada vault tiene la suya).
- Enlaces dentro de la misma vault: `[[nota]]`. Hacia la otra vault: `[nota (vault)](obsidian://open?vault=VAULT&file=RUTA)`.
- Los nombres de nota son únicos en todo el repo, para que los enlaces no sean ambiguos.
- Resumen de 2-3 líneas debajo del título.
- Lo que no se sabe va como `TODO:` en "Preguntas abiertas".

## Datos: procedencia y vigencia

Ningún dato del mundo real (precio, tarifa, impuesto, norma, estadística) se escribe como un número suelto. Cada uno lleva:

| Campo | Ejemplo |
| --- | --- |
| Valor y unidad | 52 UYU/viaje |
| Contexto de aplicación | Montevideo, boleto común de 1 hora, con tarjeta STM |
| Fuente | `F-10` (ID de la nota `sources` de la vault business) |
| Fecha de consulta | 2026-11-25 |
| Vigencia | desde 2026-01-05, hasta — (sin fin conocido) |
| Estado de verificación | `verificado` · `secundario` · `aproximado` · `por-revalidar` · `pendiente` |

- Los valores viven en `current-values` (vault business); las demás notas los enlazan en vez de copiarlos.
  Si una nota necesita citar un número, pone la fuente y la fecha al lado.
- Cuando un valor cambia, el viejo pasa a la sección **Históricos** con su vigencia cerrada; no se borra.
- Un valor `por-revalidar` o `pendiente` no se usa en el cálculo sin avisarle a la persona.
- En código, los archivos de `data/` tienen los mismos campos y un esquema que los valida en CI.

## Código (cuando exista)

- **TypeScript estricto** en todo el monorepo (`tsconfig.base.json`); nada de `any` ni de `@ts-ignore` sin un comentario que explique por qué.
- **Lint y formato** ([[0010-typescript-eslint-prettier]]): antes de terminar, `npm run lint`, `npm run format:check` y `npm run typecheck` sin errores
  ni advertencias (el CI corre ESLint con `--max-warnings=0`). Para formatear: `npm run format`.
- `packages/engine` es puro: sin `fetch`, navegador ni Node; los datos entran por parámetro (lo controla el linter).

- Cada función del motor de cálculo cita la regla que implementa: `# R-03`.
- Nombres de variables iguales a los de [calculation-rules (business)](obsidian://open?vault=business&file=calculation-rules) (`km_año` → `km_anio` en código).
- Montos en UYU (y USD cuando el precio se publica en dólares) como enteros o decimales con precisión fija; nunca float para dinero.

## Tests

- Cada regla `R-xx` tiene al menos un test con su ID en el nombre: `test_R03_costo_anual_basico`.
- Los valores esperados se calculan a mano y se dejan comentados en el test.
- Ver [[strategy]].

## Commits

- Conventional Commits en español (`feat(motor): agrega R-12 …`). Tipos, alcances, ramas y PR: `CONTRIBUTING.md` en la raíz del repo.
