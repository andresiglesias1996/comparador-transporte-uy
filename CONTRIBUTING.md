# Cómo se agrega algo al repo

Se trabaja con **git flow**: todo cambio entra a `develop` por **pull request**, con los controles en verde y revisión de una persona.
`main` es la rama principal y lo publicado: solo recibe PR de `release/*` y `hotfix/*`. Nunca se commitea directo en ninguna de las dos
(están protegidas).

## 1. Qué camino sigue cada cambio

Todo cambio empieza con su issue. La skill `start-change` propone el tamaño con la evidencia del código y la persona lo confirma:

| Tamaño | Cuándo | Qué lleva |
| --- | --- | --- |
| Chico | Un solo camino evidente, dentro de una parte (motor, datos, API, web, docs o CI), sin decisiones de diseño | Issue → rama → PR |
| Mediano | Cruza partes o hay que decidir algo de diseño | Issue → SPEC aprobada → desarrollo con TDD → PR |
| Grande | Varios resultados que valen por sí solos | Issue → SPEC y plan aprobados → desarrollo por tareas → un PR por fase |

Un bug se diagnostica antes de elegir el tamaño. Los PR se abren con la skill `open-pr`. Las reglas de cada camino viven solo en
esas skills; este archivo no las repite.

Lo que no cambia:

- **Un issue = un cambio.** Todo lo que el cambio necesita (SPEC, investigación, código, tests y wiki) va en su rama, cada parte en
  su commit. El chico y el mediano van en un PR (`Closes #N`); el grande, en un PR por fase (`Parte de #N`, y el último `Closes #N`).
- **Una SPEC se aprueba en su issue:** la sesión publica una versión (commit y hash de cada archivo) y la persona comenta "Aprobada"
  como registro. El desarrollo arranca cuando la persona lo pide en la sesión. Si la SPEC cambia, es otra versión y se vuelve a aprobar.

## 2. Ramas

| Rama | Para |
| --- | --- |
| `main` | Rama principal del repo: lo publicado (producción). Solo recibe PR de `release/*` y `hotfix/*` |
| `develop` | Integración. Las ramas de trabajo salen de acá y vuelven acá |
| `release/AAAA-MM-DD` | Preparar una versión: sale de `develop`, va a `main` y vuelve a `develop` |
| `hotfix/<tema>` | Arreglo urgente en producción: sale de `main`, va a `main` y después a `develop` |
| `spec/SPEC-NNN-<slug>` | Cambios medianos y grandes. SPEC, plan, investigación, prototipo, código, tests y wiki van en esta misma rama. En un grande, cada fase después de la primera sale de `develop` actualizada como `spec/SPEC-NNN-<slug>-fN` |
| `fix/<tema>` | Bugs y arreglos chicos |
| `data/<AAAA-MM-DD>-<tema>` | Actualización de valores |
| `research/<tema>` | Investigaciones sueltas, sin código. Si la investigación es parte de un cambio, va en la rama de ese cambio |
| `docs/<tema>` | Wiki, skills y guías |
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

1. **Decide en cada parada** que le presenta la sesión: tamaño del cambio (y solución, si es un bug), requisitos y diseño.
   **Aprueba las SPEC** con un comentario "Aprobada" en su issue (el registro) y pide el desarrollo en la sesión.
2. **Revisa y mergea.** Los agentes abren y actualizan PR, nunca los mergean. Alfred (Action `review`) comenta cada PR con un resumen
   y hallazgos por línea; no aprueba. Sus hilos se resuelven antes de mergear.
3. **Merge con squash** en `develop`: un commit por PR.
4. **Los checks obligatorios en verde:** `Lint`, `Tests`, `Secretos (Gitleaks)`, `Workflows (actionlint)`,
   `Dependencias (SCA)` y `CodeQL`. Si uno falla, se corrige la causa; no se desactiva el control.
5. **Versión:** cuando `develop` está lista, crea `release/AAAA-MM-DD` desde `develop`, abre el PR a `main` y lo mergea con
   **merge commit** (no squash). Después mergea `main` en `develop` para que no se separen. Un `hotfix/` sigue el mismo camino desde `main`.
6. **El issue se cierra solo** al mergear en `develop` el PR que dice `Closes #N` (lo cierra el workflow `close-issues`);
   un PR de fase con `Parte de #N` no lo cierra.

Nunca subas secretos: las claves van en variables de entorno o en los secretos de GitHub y Vercel.
