# AGENTS.md

**El negocio:** una web que le muestra a cada persona en Uruguay qué medio de transporte le conviene para sus recorridos habituales
(auto eléctrico, auto a nafta usado o nuevo, ómnibus, bici, bici eléctrica, monopatín eléctrico y moto), con costo, tiempo,
viabilidad y una recomendación explicada, con foco en el auto eléctrico.

**El repo:** la base de conocimiento de ese negocio (dos vaults de Obsidian) y un flujo con agentes que la convierte en software:
issue → camino según el tamaño (chico, mediano o grande) → SPEC aprobada en el issue cuando hace falta → desarrollo → PR con la
wiki al día. El estado actual se consulta en la base, no acá.

## Antes de cualquier tarea

1. **Las vaults son información técnica y de negocio para consultar cuando la tarea lo necesita.** Se buscan con la skill
   `search-knowledge`, aunque la pregunta sea general ("qué hay en el repo", "cómo seguimos"). Si algo no está ahí,
   no lo completes de memoria: usá la skill `research`.
2. **Las instrucciones viven en las skills y en este archivo.** Si la tarea coincide con una skill, usala. Si una skill no se activó
   cuando correspondía, el problema está en su `description`: avisá para corregirla.

## El orquestador guía

La sesión principal lleva el cambio de punta a punta: propone el camino, hace el trabajo o lo reparte entre los subagentes, y en cada
parada le dice a la persona qué decidir y qué sigue. Entre paradas trabaja sola. Las paradas (cuáles aplican según el tamaño, en
`start-change`):

1. **Camino:** tamaño del cambio, con la evidencia del código; si es un bug, el diagnóstico y la solución.
2. **Requisitos:** resultado, criterios y lo que queda afuera, con las palabras de la persona.
3. **Diseño:** el diseño técnico de la SPEC, verificado contra el código, y el prototipo interactivo si hay pantallas.
4. **Aprobación:** "Aprobada" en el issue.
5. **Hallazgos de Alfred:** qué se corrige y qué se descarta.
6. **Merge:** lo hace la persona.

## Qué skill usar

| Cuando… | Skill |
| --- | --- |
| Cualquier pregunta o tarea sobre el proyecto | `search-knowledge` |
| La persona pide un cambio o reporta un bug (antes de tocar nada) | `start-change` |
| Buscar, crear, actualizar o cerrar un issue | `issues` |
| Hay que abrir un PR | `open-pr` |
| Falta un dato o hay que investigar algo nuevo | `research` |
| Un cambio mediano o grande para diseñar | `specify` (con `design-screens` si tiene pantallas) |
| Hay una SPEC aprobada en su issue para construir | `develop` (sus tests siguen `testing`) |
| Probar la web como una persona nueva | `dogfood` |
| Revisar un PR | `review-pr` (la corre la Action `review`) |

Ramas, commits y lo que hace la persona: `CONTRIBUTING.md`.

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Negocio: factores, perfiles, reglas de cálculo, valores y fuentes | `vaults/business/` (vacía por ahora: solo la plantilla) |
| Técnico: arquitectura, formato de los datos, ADR y testing | `vaults/technical/` (vacía por ahora: solo la plantilla) |
| Sistema visual: colores, tipografía, espaciado, componentes, textos y patrones de pantalla | `DESIGN.md` (todavía no existe: es un cambio propio) |
| Registro de cada cambio mediano o grande: `spec.md` y, si es grande, `plan.md` (plantillas en la skill `specify`) | `specs/SPEC-NNN-<slug>/` |
| Skills | `.claude/skills/` |
| Subagentes de los trabajos en segundo plano (modelo y skills precargadas) | `.claude/agents/` |
| Trabajo pendiente | GitHub Issues |

## Reglas que no cambian

- **La seguridad la decide la persona:** cualquier acción sobre la seguridad del proyecto se consulta antes con la persona y se hace
  solo con su sí. Por ejemplo, cambiar la protección de un despliegue, exponer un endpoint, abrir o cerrar accesos, permisos,
  claves, secretos o CORS. Un agente no la relaja por recomendación propia, aunque parezca segura.
- **Comentarios en el código: el porqué, no la historia** (Clean Code). Un comentario explica por qué el código es así cuando el
  código no lo dice: una regla de negocio, una restricción externa o una trampa. Nada de bitácora (qué se hizo o cambió, la SPEC o
  el issue), comentarios redundantes ni justificaciones para quien revisa: eso va en el commit, la SPEC o las notas de desarrollo.
- **Todo es de Uruguay:** UYU (los autos en USD), nafta de URSEA/ANCAP, luz de UTE, ómnibus del STM y de cada departamento,
  IMESI de DGI, patente de SUCIVE, normativa de IMPO y MIEM. Datos de otros países solo si se piden, y aclarándolo.
- **No inventes datos.** Cada valor lleva fuente, fecha, vigencia y estado de verificación.
  Si falta un dato, queda `pendiente` y avisás. Un valor `por-revalidar` o `pendiente` no se usa sin avisar.
- **El cálculo vive en la vault business.** Si el código no coincide, manda la nota: avisá la diferencia. Cambiar una regla requiere un test.
- **Todo cambio tiene su issue,** también un bug o un cambio de docs. Un issue es un cambio: el chico y el mediano van en un PR; el
  grande, en un PR por fase de su plan.
- **Terminado es con evidencia:** cada escenario del plan de pruebas de la SPEC (o cada criterio del issue en un cambio chico)
  tiene su test, su check o su verificación manual, y su resultado en el PR.
- **Las personas deciden:** el desarrollo de una SPEC arranca cuando la persona lo pide en la sesión; su comentario "Aprobada" en
  el issue deja el registro de la versión aprobada (si la SPEC cambia, se vuelve a aprobar). Solo
  una persona mergea un PR. Un agente nunca hace ninguna de las dos cosas. Los comentarios de un agente en GitHub empiezan con "🤖".
- **La sesión principal responde por el resultado:** revisa el trabajo de los subagentes contra la SPEC antes del PR. No hay scripts
  que validen la SPEC ni los tests: el criterio es de la persona y de la sesión.
- **Los controles no se saltean:** si un check falla, se corrige la causa.
  Nunca escribas secretos en el código ni en las notas.
- **La wiki y el `DESIGN.md` describen lo construido;** lo planificado vive en la SPEC.
- **Notas:** para crear o cambiar una nota (formato, enlaces entre vaults, `actualizado:`, `search.ps1 broken`), seguí la skill `search-knowledge`.
- **Idioma:** español de Uruguay, claro y corto. Las skills están en inglés; lo que producen para personas va en español.

## Reglas de calidad

Las sigue quien implementa y las revisa Alfred en cada PR. Cada una dice cuándo aplica, qué tiene que cumplirse y de dónde sale.

| ID | Aplica cuando | Se cumple si | Sale de |
| --- | --- | --- | --- |
| Q-1 | Cambia `packages/engine` | Las funciones son puras: sin `fetch`, navegador, Node ni red; los datos entran por parámetro | ESLint (bloque del motor) |
| Q-2 | Una función del motor implementa una regla | Cita su regla (`// R-03`) y usa los nombres de variables de la nota en ASCII (`km_año` → `km_anio`) | Vault business |
| Q-3 | El código maneja montos | Enteros o decimales de precisión fija, nunca `float` | Un `float` redondea mal y cambia la recomendación |
| Q-4 | El código usa un valor del mundo real (precio, tarifa, impuesto) | Sale de `packages/data` con fuente, fecha, vigencia y estado; nunca un número suelto | "No inventes datos" |
| Q-5 | Hay TypeScript nuevo | Sin `any` y sin `@ts-ignore` sin el motivo en un comentario | `tsconfig` estricto |
| Q-6 | Hay código de producción nuevo | No quedan `TODO`, `FIXME` ni esqueletos `no implementado` | ESLint |
| Q-7 | Hay tests nuevos o cambiados | El resultado esperado sale del oráculo (cálculo a mano o valor de la vault), no de la fórmula del código; los mocks solo en los bordes; sin `.skip`, `.only` ni `.todo` | Skill `testing` y ESLint |
| Q-8 | Cambia algo que la persona ve | Sigue el `DESIGN.md`, textos en español de Uruguay, contraste AA, campos con etiqueta y foco visible | `DESIGN.md` |
| Q-9 | El cambio agrega código, un archivo, una dependencia o un test | Lo necesita un criterio, una regla o un escenario; si no, sobra | SPEC o issue |
