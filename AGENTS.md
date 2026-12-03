# AGENTS.md

**El negocio:** una web que le muestra a cada persona en Uruguay qué medio de transporte le conviene para sus recorridos habituales
(auto eléctrico, auto a nafta usado o nuevo, ómnibus, bici, bici eléctrica, monopatín eléctrico y moto), con costo, tiempo,
viabilidad y una recomendación explicada, con foco en el auto eléctrico.

**El repo:** la base de conocimiento de ese negocio (dos vaults de Obsidian) y un flujo con agentes que la convierte en software:
issue → SPEC aprobada en el issue → desarrollo con TDD → PR con la wiki al día. El estado actual se consulta en la base, no acá.

## Antes de cualquier tarea

1. **Las vaults son información técnica y de negocio para consultar cuando la tarea lo necesita.** Se buscan con la skill
   `search-knowledge`, aunque la pregunta sea general ("qué hay en el repo", "cómo seguimos"). Si algo no está ahí,
   no lo completes de memoria: usá la skill `research`.
2. **Las instrucciones viven en las skills y en este archivo.** Si la tarea coincide con una skill, usala. Si una skill no se activó
   cuando correspondía, el problema está en su `description`: avisá para corregirla.

## Qué skill usar

| Cuando… | Skill |
| --- | --- |
| Cualquier pregunta o tarea sobre el proyecto | `search-knowledge` |
| La persona pide un cambio en el repo (antes de tocar nada) | `start-change` |
| Buscar, crear, actualizar o cerrar un issue | `issues` |
| Hay que abrir un PR | `open-pr` |
| Falta un dato o hay que investigar algo nuevo | `research` |
| Hay un issue o una idea para diseñar | `specify` (con `design-screens` si tiene pantallas) |
| Hay una SPEC aprobada en su issue para construir | `develop` (sus tests siguen `testing`) |
| Probar la web como una persona nueva | `dogfood` |
| Revisar un PR | `review-pr` (la corre la Action `review`) |

Cómo entra cada tipo de cambio (camino, rama y PR): skills `start-change` y `open-pr`; ramas, commits y lo que hace la persona: `CONTRIBUTING.md`.

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Negocio: factores, perfiles, reglas de cálculo, valores y fuentes | `vaults/business/` (vacía por ahora: solo la plantilla) |
| Técnico: arquitectura, formato de los datos, ADR y testing | `vaults/technical/` (vacía por ahora: solo la plantilla) |
| Decisiones visuales: principios, tokens, componentes y patrones | `DESIGN.md` |
| SPEC (una por archivo; la plantilla está en la skill `specify`) | `specs/` |
| Skills | `.claude/skills/` |
| Subagentes de los trabajos en segundo plano (modelo y skills precargadas) | `.claude/agents/` |
| Trabajo pendiente | GitHub Issues |

## Reglas que no cambian

- **La seguridad la decide la persona:** cualquier acción sobre la seguridad del proyecto se consulta antes con la persona y se hace
  solo con su sí. Por ejemplo, cambiar la protección de un despliegue, exponer un endpoint, abrir o cerrar accesos, permisos,
  claves, secretos o CORS. Un agente no la relaja por recomendación propia, aunque parezca segura.
- **Frontend: manda `DESIGN.md`.** Antes de cada cambio de frontend se lee `DESIGN.md`, que es la fuente de verdad de las decisiones
  visuales. Se usan los tokens y los componentes que ya existen; un estilo visual nuevo no entra sin justificarlo y sumarlo a
  `DESIGN.md` con el OK de la persona. El cambio no está terminado hasta revisar cómo se ve en el navegador.
- **Comentarios en el código: el porqué, no la historia** (Clean Code). Un comentario explica por qué el código es así cuando el
  código no lo dice: una regla de negocio, una restricción externa o una trampa. Nada de bitácora (qué se hizo o cambió, la SPEC o
  el issue), comentarios redundantes ni justificaciones para quien revisa: eso va en el commit, la SPEC o las notas de desarrollo.
- **Todo es de Uruguay:** UYU (los autos en USD), nafta de URSEA/ANCAP, luz de UTE, ómnibus del STM y de cada departamento,
  IMESI de DGI, patente de SUCIVE, normativa de IMPO y MIEM. Datos de otros países solo si se piden, y aclarándolo.
- **No inventes datos.** Cada valor lleva fuente, fecha, vigencia y estado de verificación.
  Si falta un dato, queda `pendiente` y avisás. Un valor `por-revalidar` o `pendiente` no se usa sin avisar.
- **El cálculo vive en la vault business.** Si el código no coincide, manda la nota: avisá la diferencia. Cambiar una regla requiere un test.
- **Terminado es con evidencia:** cada escenario del plan de pruebas de la SPEC tiene su test y su resultado en el PR.
- **Las personas deciden:** el desarrollo de una SPEC arranca cuando la persona lo pide en la sesión; su comentario "Aprobada" en
  el issue deja el registro de la versión aprobada (si la SPEC cambia, se vuelve a aprobar). Solo
  una persona mergea un PR. Un agente nunca hace ninguna de las dos cosas. Los comentarios de un agente en GitHub empiezan con "🤖".
- **La sesión principal responde por el resultado:** revisa el trabajo de los subagentes contra la SPEC antes del PR. No hay scripts
  que validen la SPEC ni los tests: el criterio es de la persona y de la sesión.
- **Los controles no se saltean:** si un check falla, se corrige la causa.
  Nunca escribas secretos en el código ni en las notas.
- **La wiki describe lo construido;** lo planificado vive en la SPEC.
- **Notas:** para crear o cambiar una nota (formato, enlaces entre vaults, `actualizado:`, `search.ps1 broken`), seguí la skill `search-knowledge`.
- **Idioma:** español de Uruguay, claro y corto. Las skills están en inglés; lo que producen para personas va en español.
