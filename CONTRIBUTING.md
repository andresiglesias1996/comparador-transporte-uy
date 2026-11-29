# Cómo se agrega algo al repo

Se trabaja con **git flow**: todo cambio entra a `develop` por **pull request**, con los controles en verde y revisión de una persona.
`main` es la rama principal y lo publicado: solo recibe PR de `release/*` y `hotfix/*`. Nunca se commitea directo en ninguna de las dos
(están protegidas). Este documento vale para personas y para agentes. Decisión: ADR `0013-main-develop-branches`.

## 1. Qué camino sigue cada cambio

| Tipo de cambio | Camino | ¿SPEC? |
| --- | --- | --- |
| Funcionalidad, regla de cálculo o mejora técnica | Issue → skill `specify` → aprobación → skill `develop` → skill `validate-tests` → PR → Action de documentación | **Sí** |
| Bug que cambia comportamiento | Igual; la SPEC puede ser corta, pero con un escenario que reproduzca el bug | **Sí** |
| Arreglo trivial | Rama `fix/` → PR directo | No |
| Datos (precios, tarifas, impuestos) | Rama `data/` → PR con fuentes y vigencia (formato de cada valor: nota `vaults/technical/conventions.md`) | No |
| Investigación | Issue de tipo investigación → skill `research` → rama `research/` → PR con las notas | No |
| Documentación de la wiki | Rama `docs/` → PR directo | No |
| Dependencias | PR de Dependabot → checks → merge | No |

**Trivial** = no cambia reglas `R-xx`, diseño, criterios ni comportamiento visible (un typo, una configuración, un test roto por otro motivo).
**Si hay dudas, va con SPEC.**
La SPEC está viva solo mientras dura su PR; al mergear se archiva y ya no se edita (ADR 0015). Un cambio posterior lleva una SPEC nueva.

El flujo completo con SPEC está en `vaults/technical/decisions/0007-spec-wiki-agents-flow.md`.
Skills, `AGENTS.md` y este archivo van como documentación (rama `docs/`); los workflows y controles, por una rama `ci/`.
Los agentes eligen el camino con la skill `start-change` y lo confirman con la persona antes de empezar; los PR los abren con la skill `open-pr`.

## 2. Ramas

| Rama | Para |
| --- | --- |
| `main` | Rama principal del repo: lo publicado (producción). Solo recibe PR de `release/*` y `hotfix/*` |
| `develop` | Integración. Las ramas de trabajo salen de acá y vuelven acá |
| `release/AAAA-MM-DD` | Preparar una versión: sale de `develop`, va a `main` y vuelve a `develop` |
| `hotfix/<tema>` | Arreglo urgente en producción: sale de `main`, va a `main` y después a `develop` |
| `spec/SPEC-NNN-<slug>` | Cambios con SPEC (el slug del archivo de la SPEC). SPEC, prototipo, código y validación van en esta misma rama |
| `fix/<issue>-<tema>` | Arreglos triviales |
| `data/<AAAA-MM-DD>-<tema>` | Actualización de valores |
| `research/<tema>` | Investigaciones |
| `docs/<tema>` | Wiki, skills y guías (la Action de documentación usa `docs/SPEC-NNN`) |
| `ci/<tema>` | Workflows y controles |
| `dependabot/...` | Las crea Dependabot |

Temas en minúsculas con guiones: `spec/SPEC-003-costo-energia`.

## 3. Commits

[Conventional Commits](https://www.conventionalcommits.org/es/) en español: `tipo(alcance): qué hace, en imperativo`.

| Tipo | Para |
| --- | --- |
| `feat` | Funcionalidad nueva |
| `fix` | Corrección de un error |
| `test` | Tests nuevos o corregidos |
| `docs` | Wiki, README, guías |
| `data` | Valores, fuentes y vigencias |
| `refactor` | Cambio de código sin cambio de comportamiento |
| `ci` | Workflows y controles |
| `chore` | Mantenimiento (dependencias, configuración) |

Alcances: `web`, `api`, `engine`, `data`, `wiki`, `ci`. Ejemplos:

```
feat(engine): agrega R-12 tiempo estimado en ómnibus
data: actualiza precio de la nafta de diciembre
fix(api): respeta el límite de una consulta por segundo a Nominatim
```

## 4. Pull requests

1. **Un issue = un PR.** Si no entra en un PR, se divide el issue.
2. Completá la plantilla: qué cambia, trazabilidad, evidencia de pruebas, desviaciones y cómo probarlo.
3. Referencias al issue:
   - Todo PR de un cambio (con o sin SPEC): `Refs #N`. Un issue se cierra cuando el cambio queda documentado: al mergear en `develop`,
     la Action `document` lo evalúa, actualiza la wiki y abre el PR de documentación con `Closes #N`; al mergear ese PR se cierra el issue.
   - Un PR `docs/` hecho a mano (wiki, skills, guías) es en sí la documentación: lleva `Closes #N` y la etiqueta `documentation`.
4. Los checks obligatorios en verde: `SPEC y wiki`, `Lint`, `Tests`, `Secretos (Gitleaks)`, `Workflows (actionlint)`, `Dependencias (SCA)` y `CodeQL`.
   Si uno falla, se corrige la causa; no se desactiva el control.
5. **Merge con squash** en `develop`: un commit por PR. El título del PR sigue el formato de commit.
6. **Solo una persona mergea.** Los agentes abren y actualizan PR, nunca los mergean.
   La Action `review` deja en cada PR un comentario de Claude que explica qué cambia y qué prueba cada test contra la SPEC:
   ayuda a revisar, no aprueba ni bloquea (ADR 0015).
7. **Versión:** cuando `develop` está lista, la persona crea `release/AAAA-MM-DD` desde `develop`, abre el PR a `main` y lo mergea con
   **merge commit** (no squash). Después mergea `main` en `develop` para que no se separen. Un `hotfix/` sigue el mismo camino desde `main`.
8. Como `main` es la rama principal, `Closes #N` en un PR a `develop` no cierra el issue solo: lo cierra la Action `document`
   cuando se mergea el PR de documentación (ver ADR 0013).

## 5. Antes de abrir el PR

```powershell
npm run lint; npm run format:check; npm run typecheck                                  # cuando exista el código
pwsh -NoProfile -File .claude/skills/testing/scripts/run-tests.ps1
pwsh -NoProfile -File scripts/spec.ps1 validate                                          # si hay SPEC
pwsh -NoProfile -File .claude/skills/search-knowledge/search.ps1 broken             # si tocaste la wiki
```

Nunca subas secretos: las claves van en variables de entorno o en los secretos de GitHub y Vercel.
