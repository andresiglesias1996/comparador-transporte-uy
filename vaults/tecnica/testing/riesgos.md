---
titulo: Riesgos
tipo: testing
area: proyecto
tags: [tecnica, testing]
actualizado: 2026-11-23
responsable: Andrés
relacionados:
  - "[[estrategia]]"
  - "[[golden-set]]"
---

# Riesgos

Qué puede salir mal en el mundo real y cómo lo cubrimos. Ordenado por impacto.

| ID | Riesgo | Consecuencia para el usuario | Cómo se prueba |
| --- | --- | --- | --- |
| RK-01 | Error en una fórmula | Compra un auto que no le conviene | Tests unitarios por regla + mutation testing |
| RK-02 | Datos viejos (nafta, luz, precios) | Recomendación basada en precios que ya no existen | Test de datos vencidos en CI |
| RK-03 | Dato sin fuente o inventado | Recomendación sin respaldo | Test: toda fila de `valores-actuales` tiene fuente y fecha |
| RK-04 | La explicación del LLM inventa números | El usuario cree un ahorro que no existe | Evals de faithfulness contra el resultado del motor |
| RK-05 | No considera que no puede cargar en casa | Sobreestima el ahorro | Golden set con perfil sin cochera |
| RK-06 | Recomienda eléctrico a alguien que va en bondi solo por costo | Decisión equivocada | Golden set P2: debe decir que no conviene en costo |
| RK-07 | Entradas absurdas (km negativos, 1 millón de km) | Resultados sin sentido | Tests de validación |
| RK-08 | Proyecta un equilibrio fuera del horizonte sin avisar | Falsa expectativa | Test de R-08 |

## Relacionado en la vault negocio

- [factores (negocio)](obsidian://open?vault=negocio&file=factores)
