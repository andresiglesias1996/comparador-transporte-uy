---
titulo: "ADR 0008: Controles obligatorios en cada Pull Request"
tipo: decision
area: proyecto
tags: [tecnica, decision]
actualizado: 2026-11-25
responsable: Andrés
relacionados:
  - "[[0007-flujo-spec-wiki-agentes]]"
  - "[[estrategia]]"
  - "[[convenciones]]"
---

# ADR 0008: Controles obligatorios en cada Pull Request

**Estado:** aceptada · **Fecha:** 2026-11-25

## Contexto

Buena parte del código lo escriben agentes. Un agente puede commitear una clave por error, agregar una dependencia vulnerable
o introducir un patrón inseguro sin notarlo. Los controles tienen que ser automáticos y bloquear el merge, no depender de que alguien se acuerde.

## Decisión

Nada entra a `main` sin PR, y ningún PR se mergea sin estos controles en verde y revisión humana:

| Control | Qué detecta | Dónde |
| --- | --- | --- |
| Gitleaks | Secretos (claves, tokens) en el código y en todo el historial | `.github/workflows/seguridad.yml` → "Secretos (Gitleaks)" |
| Revisión de dependencias (SCA) | Dependencias nuevas o actualizadas con vulnerabilidades (moderadas o más) o licencias no permitidas | `seguridad.yml` → "Dependencias (SCA)" |
| Dependabot | Avisos y PR de actualización para dependencias vulnerables, también en lo ya mergeado | `.github/dependabot.yml` |
| CodeQL | Análisis estático de seguridad y calidad (hoy los workflows; TypeScript cuando exista el código) | `seguridad.yml` → "CodeQL" |
| actionlint | Errores en los workflows: sintaxis, expresiones `${{ }}`, entradas de las actions y scripts de `run:` (con shellcheck) | `seguridad.yml` → "Workflows (actionlint)" |
| Lint y tipos | ESLint con reglas basadas en tipos, formato (Prettier) y chequeo de TypeScript (ADR 0010) | `ci.yml` → "Lint" |
| Tests | Tests en rojo y tests que no cumplen el plan de pruebas | `ci.yml` → "Tests" |
| Validaciones del proyecto | SPEC (plan, evidencia, trazabilidad) y enlaces de la wiki | `ci.yml` → "SPEC y wiki" |
| Protección de `main` | Sin push directo ni force push; checks obligatorios; rama al día; comentarios resueltos; revisión humana | Configuración manual en GitHub (Settings → Rules o Branches) |

**Checks obligatorios** a exigir en la protección de `main` (tienen que coincidir exactamente con los `name:` de los jobs):
`SPEC y wiki` · `Lint` · `Tests` · `Secretos (Gitleaks)` · `Workflows (actionlint)` · `Dependencias (SCA)` · `CodeQL`.

Además, el escaneo de seguridad corre todos los lunes aunque no haya cambios, porque aparecen vulnerabilidades nuevas sobre código viejo.

## Revisión humana y agentes

GitHub no deja que el autor de un PR lo apruebe. Si los agentes abren PR con la cuenta de la persona, una aprobación obligatoria
bloquearía todo. Recomendado: que los agentes usen una **cuenta o GitHub App propia**; la persona aprueba y mergea.
Mientras tanto se puede trabajar con 0 aprobaciones obligatorias: el PR y los checks siguen siendo obligatorios y la revisión es el merge.

## Consecuencias

- Los nombres de los jobs son contrato: cambiarlos exige actualizar la regla de protección en GitHub y la lista de arriba.
- Los jobs de proyecto existen desde ya y pasan sin hacer nada hasta que haya `package.json`, así la protección no cambia después.
- En repos privados, la protección de ramas y la revisión de dependencias pueden requerir un plan pago de GitHub.
- Si Gitleaks encuentra un secreto, **rotarlo** (revocarlo y generar otro) es obligatorio: borrarlo del código no alcanza, queda en el historial.
