---
titulo: "ADR 0013: Git flow con main y develop, desarrollo en la misma carpeta"
tipo: decision
area: proyecto
tags: [technical, decision]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[0007-spec-wiki-agents-flow]]"
  - "[[0008-mandatory-pr-checks]]"
  - "[[roles]]"
---

# ADR 0013: Git flow con main y develop, desarrollo en la misma carpeta

**Estado:** aceptada · **Fecha:** 2026-11-27

## Contexto

Hasta ahora todo entraba a `main`, y el trabajo de desarrollo corría en una copia aislada del repo (worktree) con su propia rama.
Eso obligaba a traer sus commits a la rama de la SPEC al terminar y a commitear todo antes de lanzarlo. El proyecto lo usa una sola persona,
que desarrolla una SPEC a la vez: el paralelo que justificaba la copia aislada no se usa. Además se quiere separar lo integrado de lo publicado.

## Decisión

1. **Git flow.** Dos ramas fijas, las dos protegidas y con los mismos checks obligatorios ([[0008-mandatory-pr-checks]]):

   | Rama | Qué tiene | Recibe PR de |
   | --- | --- | --- |
   | `main` | **Rama principal del repo.** Lo publicado (producción) | `release/*` y `hotfix/*` |
   | `develop` | Lo integrado, listo para la próxima versión | Ramas de trabajo (`spec/`, `fix/`, `data/`, `research/`, `docs/`), `release/*`, `hotfix/*`, Dependabot |

2. **Ramas de trabajo desde `develop`**, que vuelven a `develop` por PR con squash. Una rama por SPEC (`spec/SPEC-NNN-<slug>`) con todo:
   SPEC por versiones, prototipo elegido, código, tests y validación.
3. **Versión:** `release/AAAA-MM-DD` sale de `develop`, se ajusta lo mínimo y va por PR a `main` (merge commit, sin squash).
   Después se vuelve a mergear en `develop` para que no se separen.
4. **Arreglo urgente en producción:** `hotfix/<tema>` sale de `main`, va por PR a `main` y después a `develop`.
5. **El desarrollo corre en la misma carpeta**, sobre la rama de la SPEC, sin copia aislada. Mientras corre, la sesión principal no edita
   archivos ni cambia de rama. Se desarrolla una SPEC a la vez.
6. **Documentación:** la Action `document` se dispara al mergear un PR en `develop`, y el PR de documentación también va a `develop`.
   Como `main` es la rama principal, GitHub no cierra el issue con `Closes #N` en ese PR: lo cierra la misma Action
   cuando una persona mergea el PR de documentación.

El trabajo en segundo plano no puede hacer preguntas y esperar respuesta. Cuando le falta una decisión, termina con un BLOQUEO;
la sesión principal se lo presenta a la persona y después lo retoma con `SendMessage`, que conserva su contexto. Eso no depende de la carpeta.

## Alternativas descartadas

- **Copia aislada (worktree) por trabajo:** permite paralelo, pero agrega el paso de traer commits, una rama extra por trabajo y riesgo de
  trabajar sobre una SPEC sin commitear. Se puede retomar si algún día hay varias SPEC en paralelo.
- **Solo `main`:** no separa lo integrado de lo publicado.
- **`develop` como rama principal:** GitHub cerraría los issues solo, pero se aparta de git flow y la rama principal no sería lo publicado.

## Consecuencias

- En GitHub hay que crear `develop` desde `main` y proteger las dos con los checks del ADR 0008. `main` sigue siendo la rama principal.
- Dependabot abre sus PR contra `develop` (`target-branch`).
- Vercel: `develop` publica previews y `main` producción (a confirmar con T9 y T11 de [[technical-pending]]).
- La skill `develop` y la rama `develop` comparten nombre: en los textos se escribe "skill `develop`" o "rama `develop`".
