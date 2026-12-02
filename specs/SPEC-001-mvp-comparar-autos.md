---
id: SPEC-001
titulo: MVP que compara auto eléctrico y a nafta (nuevo y usado)
issue: "#40"
creada: 2026-12-01
---

# SPEC-001: MVP que compara auto eléctrico y a nafta (nuevo y usado)

## Problema

Una persona en Uruguay que piensa comprar un auto no tiene dónde comparar, con sus propios recorridos, cuánto le cuesta por mes un
auto eléctrico frente a uno a nafta, nuevo o usado. Las cuentas de energía, mantenimiento, patente, seguro e impuestos están
dispersas y cambian según el auto. La web todavía no muestra nada útil: este es su primer MVP, con foco en el auto eléctrico.

## Qué se investigó

- **Repo:** monorepo con `apps/web` (React 19 + Vite, solo una portada con título y versiones), `packages/engine` y
  `packages/data` (solo exportan su versión). Tests: `apps/web/test/build.test.ts` (E-6, build) y `e2e/home.e2e.ts` (E-8, portada).
- **Vaults:** vacías (solo la plantilla). No hay reglas de cálculo ni valores cargados.
- **Afuera:** [[2026-12-01-costo-auto-uy-synthesis]] (vault business). Con fuente están:
  - las tarifas de UTE: simple, doble horario y carga pública;
  - la nafta Súper (90,45 $/l);
  - las alícuotas de patente;
  - los precios 0 km del BYD Seagull y del Chevrolet Onix;
  - el dólar.

  También hay, con fuente secundaria o aproximada:
  - el consumo del Seagull: 9,4 a 9,6 kWh/100 km, sin ciclo de medición;
  - el precio de un Onix usado 2018-2021: mediana US$ 11.495 en 48 avisos.

  Seguro y depreciación son estimaciones (`aproximado`). Faltan con fuente el consumo del Onix y el mantenimiento a nafta.

## Alternativas y decisión

Decisiones de producto que tomó la persona en la primera ronda:

| Tema | Decidimos | Por qué |
| --- | --- | --- |
| Qué costo se muestra | **Costo total mensual:** uso (energía o nafta, mantenimiento, patente, seguro) más la compra repartida en los meses (depreciación) | Muestra si el eléctrico, más caro al comprarlo, se paga solo. Si se mostrara solo el uso, el eléctrico ganaría siempre |
| Qué autos se comparan | **Un auto típico fijo por tipo** (eléctrico, nafta nuevo, nafta usado), con datos investigados y fuente | Hay menos datos que mantener; elegir modelos queda para después |
| Dónde se carga el eléctrico | **Lo elige la persona** (en casa con tarifa simple de UTE, en casa con doble horario o en cargadores públicos) y el cálculo de la energía cambia según lo que elija | Cambia mucho el costo de la energía |
| Para qué parte del país | **Todo Uruguay** | La patente, la nafta y la luz tienen precio nacional. El seguro se toma como un valor de referencia nacional |

## Preguntas abiertas

- Valores de Uruguay a investigar con `research` (ninguno está en las vaults): tarifas residenciales simple y doble horario de UTE
  y precio de la carga pública; precio de la nafta súper 95 (URSEA/ANCAP); patente SUCIVE para eléctrico y nafta; precio y consumo
  de un auto típico eléctrico, nafta nuevo y nafta usado; mantenimiento; seguro; depreciación; cotización del dólar (BCU).
