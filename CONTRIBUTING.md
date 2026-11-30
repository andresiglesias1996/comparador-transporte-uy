# Cómo se agrega algo al repo

Se trabaja con **git flow**: todo cambio entra a `develop` por **pull request**, con los controles en verde y revisión de una persona.
`main` es la rama principal y lo publicado: solo recibe PR de `release/*` y `hotfix/*`. Nunca se commitea directo en ninguna de las dos
(están protegidas). Decisión: ADR `0013-main-develop-branches`.

## 1. Qué camino sigue cada cambio

Lo decide la skill `start-change`, que tiene la tabla de caminos (con o sin SPEC, qué rama) y la confirma con la persona antes de empezar.
Los PR se abren con la skill `open-pr`, que tiene los controles a correr antes, el formato del título y cómo completar la plantilla.
Las reglas de cada camino viven solo en esas skills; este archivo no las repite.

Lo que no cambia:

- **Un issue = un PR.** Todo lo que el cambio necesita (SPEC, investigación, código, tests, validación) va en su PR, cada parte en su commit.
  Si no entra en un PR, se divide el issue.
- **Si hay dudas, va con SPEC.** El flujo completo está en `vaults/technical/decisions/0007-spec-wiki-agents-flow.md`.

## 2. Ramas

| Rama | Para |
| --- | --- |
| `main` | Rama principal del repo: lo publicado (producción). Solo recibe PR de `release/*` y `hotfix/*` |
| `develop` | Integración. Las ramas de trabajo salen de acá y vuelven acá |
| `release/AAAA-MM-DD` | Preparar una versión: sale de `develop`, va a `main` y vuelve a `develop` |
| `hotfix/<tema>` | Arreglo urgente en producción: sale de `main`, va a `main` y después a `develop` |
| `spec/SPEC-NNN-<slug>` | Cambios con SPEC. SPEC, investigación, prototipo, código y validación van en esta misma rama |
| `fix/<issue>-<tema>` | Arreglos triviales |
| `data/<AAAA-MM-DD>-<tema>` | Actualización de valores |
| `research/<tema>` | Investigaciones sueltas, sin código. Si la investigación es parte de un cambio, va en la rama de ese cambio |
| `docs/<tema>` | Wiki, skills y guías (la Action de documentación usa `docs/SPEC-NNN`) |
| `ci/<tema>` | Workflows y controles |
| `dependabot/...` | Las crea Dependabot |

Temas en minúsculas con guiones.

## 3. Commits

[Conventional Commits](https://www.conventionalcommits.org/es/) en español: `tipo(alcance): qué hace, en imperativo`.
El título del PR sigue el mismo formato.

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

## 4. Lo que hace la persona

1. **Revisa y mergea.** Los agentes abren y actualizan PR, nunca los mergean. La Action `review` deja un comentario que ayuda a revisar:
   no aprueba ni bloquea (ADR 0015).
2. **Merge con squash** en `develop`: un commit por PR.
3. **Los checks obligatorios en verde:** `SPEC y wiki`, `Lint`, `Tests`, `Secretos (Gitleaks)`, `Workflows (actionlint)`,
   `Dependencias (SCA)` y `CodeQL`. Si uno falla, se corrige la causa; no se desactiva el control (ADR 0008).
4. **Versión:** cuando `develop` está lista, crea `release/AAAA-MM-DD` desde `develop`, abre el PR a `main` y lo mergea con
   **merge commit** (no squash). Después mergea `main` en `develop` para que no se separen. Un `hotfix/` sigue el mismo camino desde `main`.
5. **Cierra el issue mergeando el PR de documentación.** Un issue se cierra cuando su cambio queda documentado: la Action `document`
   abre ese PR con `Closes #N` después del merge en `develop` (ADR 0013).

Nunca subas secretos: las claves van en variables de entorno o en los secretos de GitHub y Vercel.
