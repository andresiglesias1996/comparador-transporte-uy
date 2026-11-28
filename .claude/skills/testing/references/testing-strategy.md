# Estrategia de testing (guía operativa)

Cómo elegir y escribir el test de cada escenario en este proyecto. La política general (niveles, CI, dónde vive cada cosa)
está en la wiki: `vaults/technical/testing/strategy.md`. Esta guía no la repite: la aplica.

## Qué tipo de test para cada parte

| Parte del sistema | Tipo (en el plan) | Cómo |
| --- | --- | --- |
| Motor de cálculo (reglas `R-xx`) | `unit` (con propiedades) | Funciones puras, sin red ni archivos. Valores esperados calculados a mano. Propiedades de `strategy` (ej. subir la nafta nunca mejora al auto a nafta) |
| Datos (`data/*.yaml`) | `unit` sobre el esquema | Todo valor tiene fuente, fecha, vigencia y estado; nada vencido sin aviso |
| API (`apps/api`, Fastify) | `integration` con `inject` | Cada ruta: entrada válida, entrada inválida (400 con mensaje) y error de un servicio externo, sin levantar el servidor |
| Ruteo y servicios externos | `integration` con respuestas grabadas | Interfaz propia + respuesta fija (no llamar al servicio real en CI). Un test de contrato por servicio |
| Casos de negocio completos | `regression` (golden set) | Perfiles de `vaults/technical/testing/golden-set.md` de punta a punta |
| Pantallas: estados | `screen` (Vitest + Testing Library + axe, en jsdom) sobre `<Screen>.states.ts` | Un caso por estado de pantalla de la SPEC (vacío, cargando, error, no viable…): se renderiza con esos datos y se verifica lo que muestra (avisos, textos, orden, etiquetas de verificación) y la accesibilidad. Los escribe el trabajo de tests antes del código; sobre el prototipo aprobado pueden pasar desde el inicio |
| Componentes propios de `packages/ui` | `unit`, solo si tienen lógica | Ej. formato de moneda o etiqueta según el estado de verificación. Un componente que solo pinta no lleva test propio: lo cubren los tests `screen` |
| Pantallas: flujos | `e2e` (Playwright), pocos | Solo los flujos críticos (cargar recorridos → ver resultados); chequeo de accesibilidad con axe; capturas en celular y escritorio como evidencia, no como comparación |

Regla de proporción: muchos unit, algunos de integración, pocos E2E. Un E2E por cada flujo crítico, no por cada criterio.

**No se testea:** los componentes de shadcn/ui (código de terceros), Tailwind ni los prototipos de las alternativas.
Tampoco se toma una captura de pantalla como test: un cambio de estilo no es un error.

## Del escenario al test

1. **Nombre:** `E-n` + regla + qué prueba. Ej.: `test_E3_R01_costo_km_nafta` o `it('E-3 R-01 costo por km de nafta', …)`.
2. **Estructura AAA:** preparar (datos del plan) → actuar (una llamada) → verificar (el resultado esperado del plan).
3. **Datos:** los de la columna "Datos de entrada" del plan. Si usás valores de `current-values`, citá la variable, no copies el número suelto.
4. **Un comportamiento por test.** Si un escenario tiene varios resultados, varios tests `E-n` o una tabla de casos.

## Casos límite a buscar siempre

- Cero y negativos (km, precios, viajes).
- Máximos razonables (km por año, distancias en bici).
- Datos faltantes o `pendiente` / `por-revalidar` en `current-values`.
- Medios no viables (sin cochera, sin línea de ómnibus, edad mínima del monopatín).
- Bordes de reglas (horizonte exacto en R-08, tramos del IMESI en R-11, cambio de año en vigencias).
- Redondeo de dinero (nunca float para montos).
