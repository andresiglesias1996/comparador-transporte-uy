---
titulo: "ADR 0008: Controles obligatorios en cada Pull Request"
tipo: decision
area: proyecto
tags: [technical, decision]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[0007-spec-wiki-agents-flow]]"
  - "[[strategy]]"
  - "[[conventions]]"
---

# ADR 0008: Controles obligatorios en cada Pull Request

**Estado:** aceptada · **Fecha:** 2026-11-25

## Contexto

Buena parte del código lo escriben agentes. Un agente puede commitear una clave por error, agregar una dependencia vulnerable
o introducir un patrón inseguro sin notarlo. Los controles tienen que ser automáticos y bloquear el merge, no depender de que alguien se acuerde.

## Decisión

Nada entra a `main` ni a `develop` sin PR ([[0013-main-develop-branches]]), y ningún PR se mergea sin estos controles en verde y revisión humana:

| Control | Qué detecta | Dónde |
| --- | --- | --- |
| Gitleaks | Secretos (claves, tokens) en el código y en todo el historial | `.github/workflows/security.yml` → "Secretos (Gitleaks)" |
| Revisión de dependencias (SCA) | Dependencias nuevas o actualizadas con vulnerabilidades (moderadas o más) o licencias no permitidas | `security.yml` → "Dependencias (SCA)" |
| Dependabot | Avisos y PR de actualización para dependencias vulnerables, también en lo ya mergeado | `.github/dependabot.yml` |
| CodeQL | Análisis estático de seguridad y calidad (hoy los workflows; TypeScript cuando exista el código) | `security.yml` → "CodeQL" |
| actionlint | Errores en los workflows: sintaxis, expresiones `${{ }}`, entradas de las actions y scripts de `run:` (con shellcheck) | `security.yml` → "Workflows (actionlint)" |
| Lint y tipos | ESLint con reglas basadas en tipos, formato (Prettier) y chequeo de TypeScript (ADR 0010) | `ci.yml` → "Lint" |
| Tests | Tests en rojo y tests que no cumplen el plan de pruebas | `ci.yml` → "Tests" |
| Validaciones del proyecto | SPEC (plan, evidencia, trazabilidad) y enlaces de la wiki | `ci.yml` → "SPEC y wiki" |
| Protección de `main` y `develop` | Sin push directo ni force push; checks obligatorios; rama al día; comentarios resueltos; revisión humana | Configuración manual en GitHub (Settings → Rules o Branches) |

**Checks obligatorios** a exigir en la protección de `main` y de `develop` (tienen que coincidir exactamente con los `name:` de los jobs):
`SPEC y wiki` · `Lint` · `Tests` · `Secretos (Gitleaks)` · `Workflows (actionlint)` · `Dependencias (SCA)` · `CodeQL`.

`SPEC y wiki` también rechaza un PR que modifique una SPEC archivada, y `Tests` corre unit, integration, screen, regression y e2e
(cuando exista Playwright), más la validación del plan y del TDD ([[0014-tdd-separate-test-author]]).
La revisión de Claude (`Revisión del PR (Claude)`, Action `review`) **no** es obligatoria: comenta, no bloquea ([[0015-pr-review-and-spec-lifecycle]]).

Además, el escaneo de seguridad corre todos los lunes aunque no haya cambios, porque aparecen vulnerabilidades nuevas sobre código viejo.

## Permisos de los workflows

Cada job pide solo lo que usa; el valor por defecto del repo es **solo lectura** (Settings → Actions → General).

| Workflow · job | Permisos | Por qué |
| --- | --- | --- |
| `ci` (todos) | `contents: read` | Leer el código |
| `security` · Gitleaks | `contents: read`, `pull-requests: read` | Listar los commits del PR para revisarlos |
| `security` · dependencias | `contents: read`, `pull-requests: write` | Comentar el resumen si falla |
| `security` · CodeQL | `contents: read`, `security-events: write`, `actions: read` | Subir los resultados del análisis |
| `review` · analizar | `contents: read` | Claude lee el PR y escribe un archivo |
| `review` · publicar | `pull-requests: write` | Publicar el comentario |
| `dogfood` · explorar | `contents: read` | Haiku navega y escribe el informe |
| `dogfood` · publicar | `contents: read`, `issues: write`, `pull-requests: write` | Comentar en el PR o crear issues |
| `document` · document | `contents: read`, `pull-requests: read`, `issues: read` | Claude lee el PR; el push y el PR se hacen con `DOCS_PR_TOKEN` |
| `document` · close-issues | `issues: write` | Cerrar el issue al mergear el PR de documentación |

Además: los checkouts no guardan credenciales (`persist-credentials: false`), las Actions de terceros se fijan por SHA
(Dependabot las actualiza) y Claude corre con `claude -p` solo con las herramientas que se le permiten ([[0015-pr-review-and-spec-lifecycle]]).

## Revisión humana y agentes

GitHub no deja que el autor de un PR lo apruebe. Si los agentes abren PR con la cuenta de la persona, una aprobación obligatoria
bloquearía todo. Recomendado: que los agentes usen una **cuenta o GitHub App propia**; la persona aprueba y mergea.
Mientras tanto se puede trabajar con 0 aprobaciones obligatorias: el PR y los checks siguen siendo obligatorios y la revisión es el merge.

## Consecuencias

- Los nombres de los jobs son contrato: cambiarlos exige actualizar la regla de protección en GitHub y la lista de arriba.
- Los jobs de proyecto existen desde ya y pasan sin hacer nada hasta que haya `package.json`, así la protección no cambia después.
- En repos privados, la protección de ramas y la revisión de dependencias pueden requerir un plan pago de GitHub.
- Si Gitleaks encuentra un secreto, **rotarlo** (revocarlo y generar otro) es obligatorio: borrarlo del código no alcanza, queda en el historial.
