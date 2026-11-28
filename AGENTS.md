# AGENTS.md

Punto de entrada para cualquier agente (Claude Code, Copilot, Codex, etc.) que trabaje en este repo.
Léelo completo antes de hacer cualquier tarea.

## Qué es este proyecto

Una **web para personas en Uruguay que compara medios de transporte** para sus recorridos habituales
y muestra si es viable cada opción, con foco en el auto eléctrico.

Medios que compara: auto eléctrico, auto a nafta usado, auto a nafta nuevo, ómnibus, bicicleta,
bicicleta eléctrica, monopatín eléctrico y moto.

La persona ingresa sus recorridos (por ejemplo casa–trabajo) y su situación; la web calcula distancias y tiempos
por medio, considera ciclovías, costos y otros factores, y muestra una comparación con una recomendación explicada.

### El negocio es en Uruguay

Todo dato, precio, tarifa o norma que use el proyecto es el de Uruguay:

| Tema | En Uruguay |
| --- | --- |
| Moneda | UYU; los autos suelen cotizarse en USD |
| Nafta | Precios publicados por URSEA / ANCAP |
| Electricidad y carga pública | UTE (planes simple, doble y triple horario; red de cargadores) |
| Transporte público | Ómnibus: STM en Montevideo y sistemas de cada departamento |
| Impuestos a la compra | IMESI (DGI), IVA, aranceles |
| Patente | SUCIVE e intendencias |
| Normativa | IMPO, MIEM |

No uses datos de otros países (Argentina, Brasil, Europa) salvo que se pida comparar, y en ese caso aclaralo.
Más detalle en la nota `project` de la vault business.

## Base de conocimiento: dos vaults de Obsidian

| Vault | Carpeta | Qué tiene | Nota de inicio |
| --- | --- | --- | --- |
| business | `vaults/business/` | Proyecto, factores, perfiles, reglas de cálculo, glosario, fuentes y valores | `business-home` |
| technical | `vaults/technical/` | Arquitectura, convenciones, decisiones, testing, roles de agentes y playbooks | `technical-home` |

## Cómo buscar

Skill **`search-knowledge`**. Pasale la pregunta tal cual; devuelve las notas más relevantes:

```powershell
pwsh -NoProfile -File .claude/skills/search-knowledge/search.ps1 "<tu pregunta>"
```

## Cómo investigar algo nuevo

Orden: **primero buscar en la base; si no está, investigar.** Nunca completar de memoria.

Skill **`research`**: lanza 3 trabajos en segundo plano (Haiku) en paralelo, cada uno por un camino distinto
(oficial, datos, práctica). Cada uno documenta sus fuentes en `vaults/<vault>/research/`
y después se escribe una nota de síntesis.

## Flujo de trabajo: issue → SPEC → desarrollo → wiki

Todo cambio sigue tres fases, con aprobación humana entre cada una (ver ADR `0007-spec-wiki-agents-flow`).
**Solo hay skills.** Tu sesión principal las usa; las que hacen trabajo pesado lo lanzan en segundo plano, con su propio
contexto y las instrucciones que viven dentro de la skill (`worker.md`), para no cargar el contexto de la sesión.
El agente que corre en las GitHub Actions se llama **Alfred**: firma como "Alfred" los comentarios, issues y PR que crean.

| Fase | Skill | Quién trabaja | Produce | Aprueba |
| --- | --- | --- | --- | --- |
| 1 · Planificación | `specify` | Chat principal, conversando con la persona | Issue preparado + SPEC en `specs/active/` | La persona: SPEC `aprobada` + etiqueta `status:approved` |
| 1b · Pantallas (si toca la web) | `design-screens`, dentro de `specify` y a partir de la versión 1 de la SPEC | Sesión principal (brief, elección y cambios a la SPEC) + 2 o 3 alternativas en paralelo en segundo plano (Sonnet) | Brief, alternativas comparadas y prototipo elegido (React, shadcn/ui, un `states.ts` por pantalla) en `apps/web/src/screens/`; sección "Pantallas"; lo que falte vuelve a la SPEC | La persona, en la galería de prototipos, junto con la SPEC |
| 2 · Desarrollo (TDD) | `develop` | Dos trabajos en segundo plano, de a uno (Sonnet, misma carpeta, rama de la SPEC): primero `develop/tests-worker.md` escribe los tests en rojo; después `develop/worker.md` implementa hasta verde sin tocar tests (ADR 0014) | Tests, código y evidencia en la rama de la SPEC; PR hacia `develop` con `SPEC-NNN` y `Refs #N` | — |
| 2b · Validación de tests | `validate-tests` | Chat principal (+ parte automática en CI); nunca el desarrollador | Informe `aprobado` / `rechazado` / `requiere-revision` en `specs/validations/` | La persona decide los `requiere-revision`, revisa y mergea el PR |
| 2c · Revisión del PR | `review-pr` | GitHub Action `review` en cada push al PR (Claude, solo lectura) | Un comentario en el PR: qué cambia, qué prueba cada test y si prueba lo que define la SPEC, diferencias SPEC-código | — (ayuda a la persona; no bloquea) |
| 2d · Dogfooding | `dogfood` | Sesión principal (local) o Action `dogfood` (en cada PR, a diario y tras cada deploy a producción); un usuario nuevo con Haiku y Playwright CLI | Resumen en el chat, comentario en el PR o, en producción, issues `priority:high` confirmados por una segunda corrida | — (no bloquea; ADR 0016) |
| 3 · Documentación | `document-changes` | GitHub Action `document`, al mergear | Vaults actualizadas con la implementación final (código + SPEC final), SPEC archivada (ya no se edita), PR de docs con `Closes #N` | La persona revisa y mergea el PR de docs |

Estados del issue (etiquetas): `status:new` → `status:ready` → `status:approved`. El issue se cierra con el PR de documentación.

**Trazabilidad obligatoria:** cada issue termina con un comentario `## Trazabilidad` (y la misma tabla en la SPEC archivada) que lo relaciona con
su SPEC, PR de implementación, PR de documentación, tests, ADR y páginas de la wiki modificadas. Lo que no corresponde se marca "No aplica".

Dónde vive cada cosa (sin duplicar):

| Elemento | Ubicación | Función |
| --- | --- | --- |
| Necesidad | GitHub Issues | Trabajo pendiente |
| SPEC | `specs/active/` → `specs/archive/` | Lo que se acordó construir (registro histórico) |
| Código y tests | `apps/` (web y API) y `packages/` (motor y datos) | Lo que el sistema hace |
| Reglas de negocio | `vaults/business/` | Qué hace y qué reglas aplica |
| Arquitectura | `vaults/technical/` | Cómo funciona el software |
| Decisiones | `vaults/technical/decisions/` | Por qué se eligió cada solución |

Las SPEC se manejan con `pwsh -NoProfile -File scripts/spec.ps1` (nueva, listar, estado, validar, archivar).
**Cómo se agrega cualquier cambio** (qué camino sigue cada tipo, ramas, commits y PR): `CONTRIBUTING.md`.
**Solo una persona aprueba una SPEC**; un agente nunca la pasa a `aprobada`.

## Reglas para agentes

- **No inventes datos.** Precios, tarifas, consumos y rendimientos salen de `current-values`.
  Si un dato falta, dejalo como `pendiente` y avisá; nunca lo completes "de memoria".
- **Todo dato tiene procedencia y vigencia:** valor, contexto de aplicación, fuente, fecha de consulta, vigencia y estado de verificación
  (`verificado`, `secundario`, `aproximado`, `por-revalidar`, `pendiente`). Distinguí lo actual de lo histórico; no uses un valor
  `por-revalidar` o `pendiente` sin avisar. Formato en la nota `conventions`.
- **Toda regla de cálculo vive en `calculation-rules`.** Si el código y esa nota no coinciden, la nota manda: avisá la diferencia.
- **Formato Obsidian:** enlaces `[[nota]]` dentro de la vault y `obsidian://open?...` hacia la otra (ver `conventions`).
- **Actualizá `actualizado:`** en cada nota que modifiques y corré `search.ps1 broken` antes de terminar.
- **Un cambio en una regla de cálculo requiere un test** (ver `strategy`).
- **Terminado = con evidencia.** Un cambio funcional no está terminado porque el código funcione: cada escenario del plan de pruebas
  de la SPEC tiene su test automatizado y su resultado registrado (ver la nota `strategy`).
- **Controles obligatorios en cada PR** (ADR `0008-mandatory-pr-checks`): Gitleaks, revisión de dependencias, CodeQL, lint, tests y
  validaciones del proyecto, actionlint sobre los workflows, con `main` y `develop` protegidas (ADR `0013-main-develop-branches`). Nunca escribas secretos en el código ni en notas (van en variables de entorno o secretos de GitHub).
  Si un control falla, se corrige la causa: no se desactiva el control ni se saltea el PR.
- **La wiki describe el sistema real.** Lo planificado vive en la SPEC; pasa a la wiki solo cuando está implementado.
- Escribí en español de Uruguay, claro y corto. Las skills (`.claude/skills/`) están en inglés, pero lo que producen para personas va en español (ver `conventions`).
