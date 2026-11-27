---
titulo: Golden set
tipo: testing
area: proyecto
tags: [tecnica, testing]
actualizado: 2026-11-23
responsable: Andrés
relacionados:
  - "[[estrategia]]"
  - "[[riesgos]]"
---

# Golden set

Dos conjuntos de casos con respuesta esperada. Se completan cuando haya valores reales en [valores-actuales (negocio)](obsidian://open?vault=negocio&file=datos%2Fvalores-actuales).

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
| K-01 | ¿Cómo se calcula el costo por km del eléctrico? | [reglas-calculo (negocio)](obsidian://open?vault=negocio&file=reglas-calculo) | R-01: consumo/100 × precio kWh efectivo |
| K-02 | ¿Qué pasa si el usuario no tiene cochera? | [perfiles-usuario (negocio)](obsidian://open?vault=negocio&file=perfiles-usuario), [reglas-calculo (negocio)](obsidian://open?vault=negocio&file=reglas-calculo) | `%_casa = 0`, depende de carga pública |
| K-03 | ¿De dónde sale el precio de la nafta? | [fuentes (negocio)](obsidian://open?vault=negocio&file=datos%2Ffuentes) | Fuente listada (o TODO si falta) |
| K-04 | ¿Qué es un PHEV? | [glosario (negocio)](obsidian://open?vault=negocio&file=glosario) | Híbrido enchufable |
| K-05 | ¿Cuánto cuesta un cargador domiciliario? | [valores-actuales (negocio)](obsidian://open?vault=negocio&file=datos%2Fvalores-actuales) | Si no hay dato: decir que falta, no inventar |
| K-06 | ¿Por qué usamos Markdown y no una base vectorial? | [[0001-base-conocimiento-markdown]] | Pocos documentos; grep alcanza |

## Relacionado en la vault negocio

- [perfiles-usuario (negocio)](obsidian://open?vault=negocio&file=perfiles-usuario)
