---
id: SPEC-000
titulo: Título corto del cambio
issue: "#0"
creada: AAAA-MM-DD
---

# SPEC-000: Título corto del cambio

> **La escribe el orquestador (la sesión principal) con lo que se acordó en la conversación con la persona.** La persona no tiene que
> traer las decisiones técnicas: se exploran y se toman juntos, y acá quedan registradas, explicadas en palabras simples, para que la
> persona las revise y apruebe la SPEC con un comentario "Aprobada" en el issue. Si después cambia, se vuelve a aprobar ahí.
> Se completa por rondas, a medida que avanza la conversación; al final se consolida en un solo documento.
> Las secciones que no aplican se borran o dicen "No aplica".

## Problema

Qué le pasa a quién y por qué conviene resolverlo ahora, con las palabras de la conversación.

## Qué se investigó

- **Repo:** qué hay hoy en el código que toca el cambio.
- **Vaults:** qué dicen las notas (reglas, datos, decisiones anteriores).
- **Afuera:** qué se investigó con `research` y qué quedó sin confirmar.

## Componentes afectados

| Parte | Qué cambia | Tests existentes afectados |
| --- | --- | --- |
| | | |

Cómo encaja en la arquitectura actual, en dos o tres líneas.

## Alternativas y decisión

| Alternativa | A favor | En contra |
| --- | --- | --- |
| A | | |
| B | | |

**Decidimos:** … **Por qué:** … (lo que pesó en la conversación). Lo que decidió la persona y lo que propuso el orquestador, dicho así.

## Qué se hace

1. El sistema va a…

**Fuera de alcance:** …

## Criterios de aceptación

Cómo se comprueba que quedó bien, con un ejemplo concreto cada uno.

- [ ] CA-1: …

## Diseño técnico

Lo propone el orquestador a partir de la decisión, para que el agente desarrollador implemente sin tener que decidir nada:
archivos a crear o cambiar, tipos y firmas, flujo de datos, errores y casos borde, dependencias nuevas.
Cada decisión técnica que importe lleva una línea en palabras simples: qué se eligió y qué implica.
Si al desarrollar falta una decisión, el agente se para y se consulta. Una decisión de arquitectura nueva va además como ADR en la vault técnica.

```ts
// export interface ...
// export function ...(...): ...
```

## Pantallas

Solo si cambia algo que la persona ve en la web (skill `design-screens`): qué tiene que poder hacer y ver, qué alternativas se
miraron y cuál se eligió.

## Plan de pruebas

Lo arma el orquestador a partir de los criterios. Los escenarios de lógica y comportamiento van con TDD: el test se escribe antes
del código. Configuración y documentación no llevan test propio (tipo `ci` o `manual`); los cambios visuales, solo los estados de
pantalla (guía: `.claude/skills/testing/references/testing-strategy.md`, "When TDD applies").
El oráculo se acuerda con la persona: si está mal, los tests pasan igual y el resultado sale mal.

| ID | Escenario | Tipo | Datos de entrada | Resultado esperado | Cubre | De dónde sale el resultado |
| --- | --- | --- | --- | --- | --- | --- |
| E-1 | | unit · integration · screen · e2e · regression | | | CA-1 | |

Mutation testing: aplica (alcance: …) · o no aplica: <motivo>

## Riesgos

- …

## Preguntas abiertas

Lo que falta decidir o confirmar. Nada se completa suponiendo: se pregunta. Al pedir la aprobación queda vacía o dice qué queda abierto a propósito.

- …

## Cambios durante el desarrollo

Lo que cambió después de aprobada, decidido por la persona (y vuelto a aprobar en el issue si cambia el qué o el diseño). "Ninguno" si no hubo.
