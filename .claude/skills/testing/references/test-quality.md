# Calidad de los tests

Un test bueno **falla cuando el código está mal**. Todo lo de abajo apunta a eso.

## Aserciones

| Mal | Bien | Por qué |
| --- | --- | --- |
| `expect(r).toBeDefined()` | `expect(r).toBe(52)` | Lo primero pasa con cualquier valor |
| `expect(() => f()).not.toThrow()` | `expect(f()).toEqual(esperado)` | Que corra no dice que esté bien |
| `expect(costo).toBe(km * precio)` | `expect(costo).toBe(6.33)` | Copiar la fórmula del código repite su error (falta de oráculo independiente) |
| `toBeTruthy()` sobre un booleano esperado | `toBe(false)` | `toBeTruthy` acepta muchos valores |
| Sin aserción, solo snapshot enorme | Aserción sobre los campos que importan | Un snapshot se actualiza sin pensar |

El valor esperado sale del **oráculo** del plan (cálculo a mano con la regla, valor de `valores-actuales` con su fuente, golden set), no del código.

## Mocks

- Mockeá **los bordes** (red, reloj, servicios externos), nunca la lógica que estás probando.
- Si mockeás la función que calcula, el test no prueba nada.
- Respuestas grabadas de servicios: guardalas con fecha y de dónde salieron.

## Tests inestables

- Sin dependencia de la hora actual, el orden de ejecución ni la red: inyectá el reloj y los datos.
- Si un test falla a veces, no lo reintentes: arreglá la causa o marcalo y avisá.

## Mutation testing

La herramienta introduce errores chicos en el código (cambiar `>` por `>=`, `+` por `-`, borrar un bloque) y corre los tests.
Si ningún test falla, el error **sobrevive**: ese comportamiento no está verificado.

| Estado del mutante | Qué significa | Qué hacer |
| --- | --- | --- |
| Killed / Timeout | Un test lo detectó | Nada |
| Survived | Ningún test lo detectó | Agregá o fortalecé un test que falle con ese cambio |
| NoCoverage | Ningún test ejecuta esa línea | Falta un escenario o es código muerto |
| Equivalente | El cambio no altera el comportamiento (ej. reordenar sumas) | Justificalo en la evidencia; no agregues tests inútiles |

Priorizá los mutantes vivos en el motor de cálculo y en los bordes de las reglas (`<` vs `<=`, tramos, redondeos).

## Cobertura

- Cobertura de **ramas** es más útil que de líneas.
- 100% de cobertura con aserciones débiles no vale nada; por eso el mutation score manda.
- Código sin cobertura en el cambio: o falta un escenario, o el código sobra.
