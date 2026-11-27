# Estrategia de testing (guía operativa)

Cómo elegir y escribir el test de cada escenario en este proyecto. La política general (niveles, CI, dónde vive cada cosa)
está en la wiki: `vaults/tecnica/testing/estrategia.md`. Esta guía no la repite: la aplica.

## Qué tipo de test para cada parte

| Parte del sistema | Tipo principal | Cómo |
| --- | --- | --- |
| Motor de cálculo (reglas `R-xx`) | Unit + propiedades | Funciones puras, sin red ni archivos. Valores esperados calculados a mano. Propiedades de `estrategia` (ej. subir la nafta nunca mejora al auto a nafta) |
| Datos (`datos/*.yaml`) | Unit sobre el esquema | Todo valor tiene fuente, fecha, vigencia y estado; nada vencido sin aviso |
| Ruteo y servicios externos | Integración con respuestas grabadas | Interfaz propia + respuesta fija (no llamar al servicio real en CI). Un test de contrato por servicio |
| Casos de negocio completos | Regresión (golden set) | Perfiles de `vaults/tecnica/testing/golden-set.md` de punta a punta |
| Interfaz | E2E, pocos | Solo los flujos críticos: cargar recorridos → ver resultados → entender la recomendación |

Regla de proporción: muchos unit, algunos de integración, pocos E2E. Un E2E por cada flujo crítico, no por cada criterio.

## Del escenario al test

1. **Nombre:** `E-n` + regla + qué prueba. Ej.: `test_E3_R01_costo_km_nafta` o `it('E-3 R-01 costo por km de nafta', …)`.
2. **Estructura AAA:** preparar (datos del plan) → actuar (una llamada) → verificar (el resultado esperado del plan).
3. **Datos:** los de la columna "Datos de entrada" del plan. Si usás valores de `valores-actuales`, citá la variable, no copies el número suelto.
4. **Un comportamiento por test.** Si un escenario tiene varios resultados, varios tests `E-n` o una tabla de casos.

## Casos límite a buscar siempre

- Cero y negativos (km, precios, viajes).
- Máximos razonables (km por año, distancias en bici).
- Datos faltantes o `pendiente` / `por-revalidar` en `valores-actuales`.
- Medios no viables (sin cochera, sin línea de ómnibus, edad mínima del monopatín).
- Bordes de reglas (horizonte exacto en R-08, tramos del IMESI en R-11, cambio de año en vigencias).
- Redondeo de dinero (nunca float para montos).
