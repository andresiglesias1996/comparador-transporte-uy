---
titulo: Golden set
tipo: testing
area: proyecto
tags: [technical, testing]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[strategy]]"
  - "[[risks]]"
---

# Golden set

Dos conjuntos de casos con respuesta esperada. Se completan cuando haya valores reales en [current-values (business)](obsidian://open?vault=business&file=data%2Fcurrent-values).

## A · Casos de negocio (para el motor de cálculo)

Se describe la **dirección esperada** del resultado; los números exactos se calculan a mano al cargar datos.

| ID | Perfil | Situación | Resultado esperado |
| --- | --- | --- | --- |
| G-01 | P1 | Mucho km/año, carga en casa | Conviene en costo; equilibrio temprano |
| G-02 | P1 | Pocos km/año, carga en casa | Equilibrio tardío o no se alcanza |
| G-03 | P1 | Mucho km/año, sin cochera (solo carga pública) | Ahorro menor que G-01 |
| G-04 | P2 | Usa bondi todos los días | No conviene en costo; mostrar factor tiempo |
| G-05 | P3 | Auto + bondi | TODO |
| G-06 | P1 | Hace viajes largos seguido | Advertencia de autonomía/carga en ruta |
| G-07 | — | km_año negativo | Error de validación, no calcula |

## B · Preguntas para la base de conocimiento (para agentes)

Prueba si un agente encuentra el archivo correcto y responde bien.

| ID | Pregunta | Archivo que debe usar | Respuesta esperada (resumen) |
| --- | --- | --- | --- |
| K-01 | ¿Cómo se calcula el costo por km del eléctrico? | [calculation-rules (business)](obsidian://open?vault=business&file=calculation-rules) | R-01: consumo/100 × precio kWh efectivo |
| K-02 | ¿Qué pasa si el usuario no tiene cochera? | [user-profiles (business)](obsidian://open?vault=business&file=user-profiles), [calculation-rules (business)](obsidian://open?vault=business&file=calculation-rules) | `%_casa = 0`, depende de carga pública |
| K-03 | ¿De dónde sale el precio de la nafta? | [sources (business)](obsidian://open?vault=business&file=data%2Fsources) | Fuente listada (o TODO si falta) |
| K-04 | ¿Qué es un PHEV? | [glossary (business)](obsidian://open?vault=business&file=glossary) | Híbrido enchufable |
| K-05 | ¿Cuánto cuesta un cargador domiciliario? | [current-values (business)](obsidian://open?vault=business&file=data%2Fcurrent-values) | Si no hay dato: decir que falta, no inventar |
| K-06 | ¿Por qué usamos Markdown y no una base vectorial? | [[0001-markdown-knowledge-base]] | Pocos documentos; grep alcanza |

## Relacionado en la vault business

- [user-profiles (business)](obsidian://open?vault=business&file=user-profiles)
