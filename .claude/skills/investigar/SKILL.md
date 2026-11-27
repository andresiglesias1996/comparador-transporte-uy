---
name: investigar
description: Investiga un tema en la web con 3 agentes Haiku en paralelo, cada uno por un camino distinto, y documenta los hallazgos con fuentes en la base de conocimiento. Usala cuando el usuario pida investigar, averiguar o buscar información nueva (precios, tarifas, normativa, tecnología, competencia).
---

# Investigar un tema con 3 agentes

## 1. Revisar qué ya sabemos

Antes de investigar, buscá en la base:
`pwsh -NoProfile -File .claude/skills/buscar-conocimiento/buscar.ps1 "<tema>"`.
Así los agentes no repiten lo que ya está y apuntan a lo que falta.

## 2. Elegir 3 caminos distintos

Definí 3 ángulos que no se pisen, dentro del contexto del proyecto (país, moneda) que define `AGENTS.md`. Por defecto:

| Agente | Camino |
| --- | --- |
| A · Oficial | Fuentes primarias: organismos, normativa, cuadros tarifarios, fabricantes |
| B · Datos | Números y mercado: precios, estadísticas de ventas, comparativas |
| C · Práctica | Experiencia real: usuarios, prensa local, especialistas, problemas y críticas |

Adaptalos al tema si hace falta (por ejemplo: técnico, económico, regulatorio).

## 3. Lanzar los 3 en paralelo

En **un solo mensaje**, tres llamadas al tool Agent con `subagent_type: "investigador"` y `run_in_background: true`.
Cada prompt incluye:

- **Tema** y **ángulo** (con qué NO debe cubrir: los otros dos ángulos).
- **Contexto** de lo que ya sabe la base (paso 1), en 2-3 líneas.
- **Archivo de salida**: `vaults/<vault>/investigaciones/<AAAA-MM-DD>-<tema-corto>/<AAAA-MM-DD>-<tema-corto>-<angulo>.md`
  (vault `negocio` para temas del problema; `tecnica` para temas de software).
- **Fecha** de hoy y el nombre de la nota de síntesis: `<AAAA-MM-DD>-<tema-corto>-sintesis`.

## 4. Sintetizar

Cuando terminen los 3, revisá cada archivo escrito y creá la síntesis en la misma carpeta
(`<AAAA-MM-DD>-<tema-corto>-sintesis.md`, `tipo: investigacion`):

- Respuesta al tema en 3-5 líneas.
- Qué coinciden las fuentes, qué se contradice y qué falta.
- Enlaces `[[...]]` a las 3 notas.
- Tabla única de fuentes (sin duplicados).
- Propuestas de cambio en la base (ej. valores nuevos para `valores-actuales`), **sin aplicarlas** hasta que el usuario apruebe.

Sumá la síntesis a la nota de inicio de la vault y corré:
`pwsh -NoProfile -File .claude/skills/buscar-conocimiento/buscar.ps1 rotos`.

## 5. Informar

Al usuario: la respuesta corta, el enlace a la síntesis y qué no se pudo verificar.
