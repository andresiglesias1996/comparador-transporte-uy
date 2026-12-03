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
  El flujo de pantallas y de tests (skills `design-screens` y `testing`) necesita cosas que el repo todavía no tiene, así que
  entran en esta SPEC:
  - el sistema de diseño: `packages/ui` con shadcn/ui y Tailwind;
  - la galería de prototipos en `/galeria`;
  - los tests de pantalla con Testing Library y axe.
- **Vaults:** no había reglas de cálculo ni valores cargados.
- **Afuera:** [[2026-12-01-costo-auto-uy-synthesis]] (vault business), con sus seis notas. Con fuente están:
  - las tarifas de UTE: simple, doble horario y carga pública;
  - la nafta Súper (90,45 $/l);
  - las alícuotas de patente;
  - los precios 0 km del BYD Seagull y del Chevrolet Onix;
  - el dólar.

  Con fuente secundaria o aproximada:
  - el consumo del Seagull: 9,4 kWh/100 km, sin ciclo de medición;
  - el precio de un Onix usado 2018-2021: mediana US$ 11.495 en 48 avisos de Mercado Libre;
  - el seguro;
  - la depreciación.

  Con dato de Brasil, provisorio y `por-revalidar` (la persona lo aprobó el 2026-12-01):
  - el consumo del Onix (PBEV 2026 de INMETRO);
  - el mantenimiento a nafta (services del Onix a precio fijo).

## Alternativas y decisión

Decisiones de producto que tomó la persona:

| Tema | Decidimos | Por qué |
| --- | --- | --- |
| Qué costo se muestra | **Costo total mensual:** uso (energía o nafta, mantenimiento, patente, seguro) más la compra repartida en los meses (depreciación) | Muestra si el eléctrico, más caro al comprarlo, se paga solo. Si se mostrara solo el uso, el eléctrico ganaría siempre |
| Qué autos se comparan | **Un auto típico fijo por tipo** (eléctrico, nafta nuevo, nafta usado), con datos investigados y fuente | Hay menos datos que mantener; elegir modelos queda para después |
| Dónde se carga el eléctrico | **Lo elige la persona** (en casa con tarifa simple de UTE, en casa con doble horario o en cargadores públicos) y el cálculo de la energía cambia según lo que elija | Cambia mucho el costo de la energía |
| Para qué parte del país | **Todo Uruguay** | La patente, la nafta y la luz tienen precio nacional. El seguro se toma como un valor de referencia nacional |
| Datos que faltan en Uruguay | **Dato de Brasil como provisorio** (consumo y mantenimiento del Onix), marcado `por-revalidar` y avisado en la web | Permite avanzar; se reemplaza cuando se consiga el dato de URSEA o un presupuesto de un concesionario |

Supuestos de cálculo que propuso el orquestador y **confirmó la persona** (2026-12-01). La persona preguntó por el descuento de patente
del eléctrico: ya está en R-05 (3 % contra 5 % en 0 km). Las exoneraciones de cada intendencia y la patente 2027 quedan `pendiente`.

| Tema | Propuesta | Alternativa descartada |
| --- | --- | --- |
| Autos típicos | Eléctrico: BYD Seagull EV300 (US$ 18.990). Nafta nuevo: Chevrolet Onix LT 1.0 (US$ 18.990). Nafta usado: Chevrolet Onix 2018-2021 (US$ 11.495, mediana de avisos) | Seagull EV380 o Surf: más caros y con consumo menos claro |
| Ciudad o ruta | La persona marca cada recorrido como ciudad o ruta. El Onix usa su consumo de ciudad o de ruta. El Seagull usa un único consumo | Un único consumo mixto: obliga a inventar qué parte es ciudad |
| Cuánto tiempo se tiene el auto | 5 años, fijo y dicho en la web | Que lo elija la persona: suma un campo más al MVP |
| Depreciación | Caída anual compuesta: 6,9 % para un 0 km y 10 % para un usado. Se derivan de los factores del comparador (70 % del 0 km a los 5 años; 45 % a los 8 años). El eléctrico usa la misma tasa que el nafta nuevo, porque no hay dato de reventa de eléctricos en Uruguay | Los escalones del comparador tal cual: hacen que el usado pierda más dólares que el nuevo, cosa que no tiene sentido |
| Precio de la luz en casa | El kWh del tramo de 101 a 600 kWh de la tarifa simple (8,452 $/kWh), o el fuera de punta de la doble horario (4,771 $/kWh). Las dos con IVA (× 1,22), porque el decreto parece no incluirlo | Calcular la factura completa del hogar: pide el consumo de la casa |
| Carga pública | Corriente alterna (10,4 $/kWh) más un cargo base de 54,8 $ por carga, contando una carga por cada 30,08 kWh (la batería del EV300) | Carga rápida: es más cara y no es la de todos los días |
| Seguro | El mismo para los tres autos: $U 16.625 por año (BSE, terceros completo) | Seguro distinto por auto: no hay fuente por modelo |
| Patente | Alícuota sobre el precio del auto sin IVA (precio / 1,22). Eléctrico 3 %, nafta 0 km 5 %, nafta usado 4,5 % | Patente en pesos por modelo: no hay fuente |
| Recomendación | El auto con menor costo total mensual. Si el segundo está a menos de 5 % de distancia, la web dice que están parejos y explica en qué gana cada uno | Recomendar siempre el más barato aunque la diferencia sea mínima |

## Qué se hace

1. La persona carga uno o más recorridos habituales. Cada uno tiene distancia en km, si es de ida y vuelta, cuántas veces por
   semana y si es en ciudad o en ruta.
2. La web calcula los km por mes y los muestra.
3. La persona elige dónde carga el eléctrico: en casa con tarifa simple, en casa con doble horario o en cargadores públicos.
4. La web muestra para cada auto (eléctrico, nafta nuevo y nafta usado):
   - el costo total mensual en UYU, desglosado en energía o nafta, mantenimiento, patente, seguro y depreciación;
   - el precio del auto en USD.
5. La web recomienda un auto y explica por qué, en lenguaje simple.
6. Cada valor usado muestra su fuente, su fecha y su estado. Los `por-revalidar`, `aproximado` y `pendiente` llevan un aviso visible.
7. Si la persona cambia los recorridos o el lugar de carga, todo se recalcula en el momento.
8. La web pasa a tener su sistema de diseño (`packages/ui` con shadcn/ui y Tailwind) y, solo en desarrollo, la galería `/galeria`
   con cada estado de cada pantalla a 375 px y a 1280 px.

**Fuera de alcance:**
- Otros medios de transporte: ómnibus, bici, monopatín y moto.
- Elegir marca o modelo.
- Cuentas de usuario y guardar los recorridos.
- Financiación y costo del dinero.
- Wallbox, garaje y peajes.
- Tiempo de viaje: es el mismo para los tres autos.

## Criterios de aceptación

- [ ] CA-1: los km por mes salen de los recorridos cargados. Ejemplo: 20 km, ida y vuelta, 5 veces por semana → 866,67 km/mes.
- [ ] CA-2: para cada auto se ven el costo total mensual en UYU y su desglose en cinco componentes, y la suma del desglose es el total.
- [ ] CA-3: cambiar el lugar de carga cambia solo la energía del eléctrico. Ejemplo (CA-1): simple 840 $, doble horario 474 $ y pública 996 $.
- [ ] CA-4: el consumo del Onix depende de si el recorrido es en ciudad o en ruta.
- [ ] CA-5: la web recomienda el auto de menor costo total y explica la diferencia por mes y en qué componente gana. Si los dos primeros están a menos de 5 %, dice que están parejos.
- [ ] CA-6: cada valor muestra fuente, fecha y estado. Los valores no verificados (consumo y mantenimiento del Onix, de Brasil) tienen un aviso visible.
- [ ] CA-7: sin recorridos, o con valores inválidos (distancia ≤ 0, veces por semana fuera de 1 a 14), la web no calcula y dice qué corregir.
- [ ] CA-8: se usa bien en el celular (375 px) y en la compu.
- [ ] CA-9: la pantalla usa los componentes de `packages/ui`. En desarrollo, `/galeria` muestra cada estado a 375 px y a 1280 px,
  y no aparece en el build de producción.

## Reglas de cálculo

Valores y fuentes en `packages/data` y en la nota de valores vigentes de la vault business, que se crea al desarrollar. Constante:
4,3333 semanas por mes (52 / 12).

- **R-01 km por mes:** `km_mes = Σ (km × (ida_y_vuelta ? 2 : 1) × veces_semana) × 52 / 12`, separado en ciudad y ruta.
- **R-02 energía del eléctrico:** `kWh_mes = km_mes × 9,4 / 100`.
  - Casa, tarifa simple: `kWh_mes × 8,452 × 1,22`.
  - Casa, doble horario: `kWh_mes × 4,771 × 1,22`.
  - Pública: `kWh_mes × 10,4 + (kWh_mes / 30,08) × 54,8`.
- **R-03 nafta:** `litros_mes = km_ciudad / 13,7 + km_ruta / 17,7` y `costo = litros_mes × 90,45`. Se usa igual para el nuevo y el usado.
- **R-04 mantenimiento:**
  - Eléctrico: `km_mes × 130 / 20.000 × dólar`.
  - Nafta: `km_mes × 4.524 / 60.000 × real`, con el real a 7,25 $.
- **R-05 patente:** `precio_USD / 1,22 × alícuota × dólar / 12`.
- **R-06 seguro:** `16.625 / 12` para cada auto.
- **R-07 depreciación:** `precio_USD × (1 − (1 − tasa)^5) / 60 × dólar`, con tasa 6,9 % (0 km) o 10 % (usado).
- **R-08 total:** la suma de R-02 o R-03, R-04, R-05, R-06 y R-07.
- **R-09 recomendación:** el auto con menor total. Si `(segundo − primero) / primero < 5 %`, se dice que están parejos.

El dólar es 40,188 $ (interbancario al 30/10/2026).

## Componentes afectados

| Parte | Qué cambia | Tests existentes afectados |
| --- | --- | --- |
| `packages/data` | Valores con fuente, fecha, vigencia y estado | Ninguno |
| `packages/engine` | Reglas R-01 a R-09 como funciones puras | Ninguno |
| `packages/ui` (nuevo) | Sistema de diseño: shadcn/ui, Tailwind y componentes base (botón, campo, select, tarjeta, aviso) | Ninguno |
| `apps/web` | Formulario de recorridos, elección de carga, resultados y fuentes; Tailwind; galería `/galeria` solo en desarrollo; entorno de tests de pantalla | E-8 (`e2e/home.e2e.ts`): la portada cambia y el test se actualiza. E-6 (build): se suma que `/galeria` no esté en producción |
| Vault business | Nota de valores vigentes y una nota por regla, al cerrar el desarrollo | Ninguno |

Todo corre en el navegador: es una web estática, sin servidor ni base de datos.

## Diseño técnico

**Separación:**
- `packages/data` tiene solo valores: cada número con su fuente.
- `packages/engine` tiene solo reglas, como funciones puras que reciben los valores por parámetro. Así se testea con valores fijos
  y no se rompe cuando cambia un precio.
- `apps/web` junta las dos cosas y muestra el resultado.

No hay dependencias nuevas de producción. Para el mutation testing se suman como devDependencies `@stryker-mutator/core` y
`@stryker-mutator/vitest-runner` (`testing.config.json` ya espera `npx stryker run`), con un `stryker.config.json` que apunta a
`packages/engine/src/**`.

### `packages/data`

`src/valores.ts`:

```ts
export type Estado = 'verificado' | 'secundario' | 'aproximado' | 'por-revalidar' | 'pendiente'

export interface Fuente {
  nombre: string        // "Decreto 339/2025 (IMPO)"
  url: string
  fechaDato: string     // AAAA-MM-DD
  pais: 'UY' | 'BR'
}

export interface Valor {
  id: IdValor
  descripcion: string   // texto que ve la persona: "Nafta Súper"
  valor: number
  unidad: string        // "$/l", "kWh/100 km", "USD"
  fuente: Fuente
  vigenteDesde: string
  vigenteHasta: string | null
  estado: Estado
}

export type IdValor =
  | 'dolar' | 'real' | 'iva'
  | 'ute-simple-kwh' | 'ute-doble-fuera-punta-kwh' | 'ute-publica-ac-kwh' | 'ute-publica-ac-cargo-base'
  | 'nafta-super-litro'
  | 'patente-electrico-0km' | 'patente-nafta-0km' | 'patente-nafta-usado'
  | 'seguro-anual'
  | 'depreciacion-0km' | 'depreciacion-usado'

export const VALORES: Record<IdValor, Valor>
```

`src/autos.ts`:

```ts
export type IdAuto = 'electrico' | 'nafta-nuevo' | 'nafta-usado'

export interface Auto {
  id: IdAuto
  nombre: string                     // "BYD Seagull EV300"
  tipo: 'electrico' | 'nafta'
  precioUsd: Valor
  bateriaKwh?: Valor                 // solo eléctrico
  consumoKwh100?: Valor              // solo eléctrico
  consumoLitrosCiudad100?: Valor     // solo nafta (se guarda en L/100 km: 100 / 13,7)
  consumoLitrosRuta100?: Valor
  mantenimiento: { monto: Valor; cadaKm: number; moneda: 'USD' | 'BRL' }
  alicuotaPatente: IdValor
  tasaDepreciacion: IdValor
}

export const AUTOS: readonly Auto[]
export const ANIOS_TENENCIA = 5
```

`src/index.ts` reexporta todo y mantiene `DATA_VERSION`. Los valores son los de la síntesis, con su estado tal cual
(consumo y mantenimiento del Onix: `por-revalidar`; real, seguro, depreciación y Onix usado: `aproximado`).

### `packages/engine`

`src/recorridos.ts`:

```ts
export interface Recorrido { km: number; idaYVuelta: boolean; vecesPorSemana: number; tipo: 'ciudad' | 'ruta' }
export interface KmMes { ciudad: number; ruta: number; total: number }
export type ErrorRecorrido = { indice: number; campo: 'km' | 'vecesPorSemana'; mensaje: string }

export const SEMANAS_POR_MES = 52 / 12
export function validarRecorridos(r: readonly Recorrido[]): ErrorRecorrido[]   // km > 0 y ≤ 2000; veces entero de 1 a 14
export function kmPorMes(r: readonly Recorrido[]): KmMes                        // R-01
```

`src/costos.ts`:

```ts
export type LugarCarga = 'casa-simple' | 'casa-doble' | 'publica'
export type Componente = 'energia' | 'mantenimiento' | 'patente' | 'seguro' | 'depreciacion'

export interface Parametros {        // la web los arma desde @ctu/data
  dolar: number; real: number; iva: number
  kwhSimple: number; kwhDobleFueraPunta: number; kwhPublica: number; cargoBasePublica: number
  naftaLitro: number; seguroAnual: number; aniosTenencia: number
}

export interface CostoAuto {
  auto: IdAuto
  componentes: Record<Componente, number>   // UYU por mes, sin redondear
  total: number
}

export function energiaElectrico(kwhMes: number, lugar: LugarCarga, bateriaKwh: number, p: Parametros): number   // R-02
export function costoNafta(km: KmMes, litrosCiudad100: number, litrosRuta100: number, p: Parametros): number   // R-03
export function mantenimiento(kmTotal: number, montoPorIntervalo: number, cadaKm: number, cotizacion: number): number // R-04
export function patente(precioUsd: number, alicuota: number, p: Parametros): number                            // R-05
export function seguro(p: Parametros): number                                                                  // R-06
export function depreciacion(precioUsd: number, tasa: number, p: Parametros): number                           // R-07
export function costoAuto(auto: AutoMotor, km: KmMes, lugar: LugarCarga, p: Parametros): CostoAuto            // R-08
```

`AutoMotor` es la forma numérica del auto: los mismos campos que `Auto`, pero como números y no como `Valor`. Así el motor no
depende de `@ctu/data`; la web hace la conversión.

`src/recomendacion.ts`:

```ts
export const UMBRAL_PAREJOS = 0.05
export interface Recomendacion {
  ganador: IdAuto
  segundo: IdAuto
  diferenciaMes: number               // UYU
  parejos: boolean
  componenteQueMasPesa: Componente    // el componente donde el ganador le saca más ventaja al segundo
}
export function recomendar(costos: readonly CostoAuto[]): Recomendacion   // R-09; si hay empate exacto, gana el primero del arreglo
```

`src/index.ts` reexporta todo y mantiene `ENGINE_VERSION`.

### `packages/ui` (sistema de diseño)

- Paquete `@ctu/ui` con shadcn/ui (configuración de monorepo: `components.json` en `packages/ui` y en `apps/web`), Tailwind CSS v4
  con `@tailwindcss/vite`, y las utilidades `cn` (`clsx` + `tailwind-merge`) y `class-variance-authority`.
- Componentes base, sacados de shadcn/ui sin cambiar su estilo: `Button`, `Input`, `Label`, `Select`, `Card`, `Alert`, `Badge`
  y `Switch`.
- Estilo: el tema por defecto de shadcn/ui (base `neutral`). No hay identidad visual propia en este MVP.
- Dependencias nuevas de producción: las que pide shadcn/ui (Radix, `lucide-react`, `clsx`, `tailwind-merge`,
  `class-variance-authority`, `tailwindcss`). Cada versión se fija exacta, como en el resto del repo.

### Galería `/galeria`

- `apps/web/src/galeria/Galeria.tsx` busca con `import.meta.glob` los `screens/**/*.states.ts`, incluidos los de `_alternatives`.
  - Compara las alternativas de una pantalla en columnas, con el mismo estado y el mismo tamaño.
  - Barra fija arriba para elegir la pantalla, el estado, el tamaño (celular de 375 × 720 o compu de 1280 × 800) y el alto
    ("lo que entra en pantalla" o "página completa").
  - Cada estado se muestra en un iframe, así las clases responsive (`md:`) se aplican de verdad.
  - La elección queda en la URL, para compartirla.
- **Convención:** cada `<Pantalla>.states.ts` exporta
  `export const galeria: EntradaGaleria<Props> = { titulo, componente, estados }`, con el tipo de `apps/web/src/galeria/tipos.ts`.
  Cada estado es un juego de props del componente de presentación.
- Solo se monta si `import.meta.env.DEV` y la ruta es `/galeria`. No se suma un router: `main.tsx` elige entre la galería y la
  portada según `location.pathname`. El build de producción no la incluye.

### Tests de pantalla

- Proyecto `screen` en `vitest.config.ts` (`src/**/*.screen.test.tsx`, `environment: 'jsdom'`, setup en `test/setup-screen.ts`).
- Dependencias de desarrollo: `jsdom`, `@testing-library/react`, `@testing-library/jest-dom` y `axe-core`. Se usa `axe-core` directo,
  con el helper `violacionesA11y` de `apps/web/test/axe.ts`, porque `vitest-axe` no se mantiene desde enero de 2025.
  El contraste no se revisa en jsdom: se revisa en la galería.

**Base ya instalada** en esta rama (opción A que eligió la persona, 2026-12-02), antes de comparar las pantallas:
- `packages/ui`, con los ocho componentes;
- Tailwind;
- la galería;
- el proyecto `screen`, con un test de la portada;
- la regla de ESLint que deja los componentes de shadcn como los genera la CLI;
- `.claude/launch.json` (`web-dev`, para la galería).

### `apps/web`

- `src/HomePage.tsx` pasa a ser la pantalla del comparador: formulario de recorridos, lugar de carga, resultados, recomendación y
  fuentes. Los componentes y su orden salen de `design-screens`.
- `src/parametros.ts`: `parametrosDesdeDatos(): Parametros` y `autoMotor(a: Auto): AutoMotor`, que convierten `@ctu/data` al formato
  del motor.
- Estado en React (`useState`). No se guarda nada entre visitas. Se recalcula en cada cambio.
- Montos: se redondean al peso solo al mostrarlos, con `Intl.NumberFormat('es-UY')`. Ejemplo: `$ 7.839`.
- Un valor con estado distinto de `verificado` muestra un aviso, por ejemplo "Dato de Brasil, provisorio".
- El pie mantiene `Motor … · Datos …`.

### Errores y casos borde

- Recorridos inválidos: se marca el campo, se muestra un mensaje en español y no se muestran resultados.
- Sin recorridos: se pide cargar el primero, y la web arranca con uno vacío.
- 0 km por mes no puede pasar, porque la validación exige km > 0.
- Si un valor está `pendiente`, igual se calcula con el número cargado, pero con aviso. En este MVP ningún valor que se usa en el
  cálculo está `pendiente`.

### Tests (dónde)

- Hay que sumar los proyectos `engine` y `data` en `vitest.config.ts`.
- Los E2E (`e2e/*.e2e.ts`) cubren el comportamiento de la web. E-7 usa un viewport de 375 px.
- E-8 se actualiza para la nueva portada.

## Pantallas

### Brief (igual para todas las alternativas)

- **Historia:** como persona que piensa comprar un auto, cargo mis recorridos de siempre y veo cuál de los tres autos me sale más
  barato por mes y por qué.
- **Lo que hace:**
  - cargar, editar y borrar recorridos (km, ida y vuelta, veces por semana, ciudad o ruta);
  - elegir dónde carga el eléctrico;
  - leer el resultado.
- **Lo que necesita ver:**
  - los km por mes;
  - el costo total mensual de cada auto y su desglose en cinco componentes;
  - el precio de cada auto en USD;
  - la recomendación y su porqué;
  - la fuente, la fecha y el estado de cada valor, con los avisos de los no verificados;
  - el supuesto de 5 años con el auto.
- **Datos reales:** los de "Reglas de cálculo" y los escenarios E-1 y E-3. No se inventa ningún número.
- **Pantalla:** `comparador` (`apps/web/src/screens/comparador/`). La pantalla es de presentación: recibe por props los
  recorridos, los errores, el lugar de carga, los costos y la recomendación, y avisa los cambios con callbacks.
- **Estados** (las claves son las mismas en todas las alternativas, para que la galería las ponga lado a lado):
  - `inicial`: un recorrido vacío, sin resultados;
  - `con-resultado`: E-1;
  - `varios-recorridos`: E-3, en ciudad y ruta;
  - `carga-publica`: E-1 con carga pública;
  - `parejos`: dos autos a menos de 5 %;
  - `error-validacion`: distancia 0.
- **Criterios de éxito:**
  - **CE-1:** en 375 px, con un recorrido cargado, se ven la recomendación y el total de los tres autos sin desplazarse.
  - **CE-2:** cargar el recorrido de E-1 lleva como máximo 5 interacciones.
  - **CE-3:** el desglose se puede comparar componente por componente entre los tres autos.
  - **CE-4:** el aviso de un valor no verificado se ve junto al número que afecta, no solo al pie.
  - **CE-5:** cambiar el lugar de carga actualiza el resultado sin perder los recorridos.
  - **CE-6:** todo se opera con teclado, cada campo tiene su etiqueta y el foco se ve.

### Perfiles propuestos

| | A · Todo en una | B · Paso a paso | C · Tabla comparativa |
| --- | --- | --- | --- |
| Arquitectura | Una sola página que se recorre de arriba abajo: recorridos, carga, resultados | Tres pasos: recorridos → carga → resultado | Dos zonas: datos de entrada a un costado y comparación al lado (en celular, arriba y abajo) |
| Qué va primero | El formulario; el resultado se ve abajo | Cada paso, de a uno; al final la recomendación grande | La recomendación y los totales, siempre visibles |
| Navegación | Desplazamiento | Botones Siguiente y Atrás, con indicador de paso | Ninguna: todo a la vista; en celular, una barra fija con la recomendación |
| Interacción | Recalcula en vivo mientras se escribe | Calcula al pasar al paso de resultado | Recalcula en vivo; el desglose se abre por fila |
| Densidad | Media: tres tarjetas, una por auto | Baja: un auto destacado y los otros resumidos | Alta: tabla con los autos en columnas y los componentes en filas |

### Primera ronda de prototipos (2026-12-02)

| Criterio | A · Todo en una | B · Paso a paso | C · Tabla comparativa |
| --- | --- | --- | --- |
| CE-1 | No: el formulario ocupa la primera pantalla en 375 px | Cumple | Cumple (barra fija con los totales) |
| CE-2 | Cumple | Cumple (4) | Cumple (3) |
| CE-3 | Parcial: tarjetas apiladas en celular | Parcial: tabla a un clic | Cumple |
| CE-4 | Cumple | Parcial: el total resume el peor estado | Cumple |
| CE-5 | Cumple | Parcial: hay que volver al paso 2 | Cumple |
| CE-6 | Parcial (sin probar) | Cumple (sin lector de pantalla) | Parcial (sin probar) |

El orquestador recomendó C con la tarjeta de recomendación y los mensajes de error de B. La persona no eligió todavía. Antes
pidió que los prototipos tarden menos y que la galería permita comparar. Por eso se ajustaron el agente de diseño y la galería, y
se hace una segunda ronda.

Hallazgos que van a la SPEC cuando se elija:
- la diferencia en porcentaje y en qué componente gana cada auto (para "parejos");
- el estado de cada componente y de cada total (el peor de sus componentes);
- los textos de validación, y qué hacer con un campo vacío o con coma decimal;
- revisar los links de fuentes que armaron los agentes sin abrirlos;
- la fuente del IVA del 22 %.

## Plan de pruebas

Borrador. Los resultados esperados se calcularon a mano con las reglas R-01 a R-09.

| ID | Escenario | Datos de entrada | Resultado esperado | Cubre | Oráculo |
| --- | --- | --- | --- | --- | --- |
| E-1 | Solo ciudad | 20 km, ida y vuelta, 5 por semana, ciudad, carga en casa con tarifa simple | 866,67 km/mes. Totales: eléctrico 7.838,74 $; nafta nuevo 14.010,55 $; nafta usado 12.154,00 $. Recomienda el eléctrico | CA-1, CA-2, R-01 a R-09 | Cálculo a mano |
| E-2 | Lugar de carga | E-1 con doble horario y con pública | Energía del eléctrico 474,19 $ y 995,67 $; los otros autos no cambian | CA-3 | Cálculo a mano |
| E-3 | Ciudad y ruta | E-1 más 100 km, ida y vuelta, 1 por semana, ruta | 1.733,33 km/mes; 112,22 l/mes; nafta 10.150,71 $ | CA-4 | Cálculo a mano |
| E-4 | Parejos | Totales inventados a 3 % de distancia | Dice que están parejos | CA-5 | Regla R-09 |
| E-5 | Entradas inválidas | Distancia 0, 15 veces por semana, sin recorridos | No calcula y dice qué corregir | CA-7 | Criterio |
| E-6 | Fuentes y avisos | Cualquier cálculo | Cada valor muestra fuente y fecha; consumo y mantenimiento del Onix con aviso | CA-6 | `packages/data` |
| E-9 | Galería solo en desarrollo | Build de producción | El build no incluye el código de la galería, y `/galeria` muestra la portada | CA-9 | Criterio |
| E-7 | Celular | Viewport de 375 px | Se puede cargar un recorrido y ver los resultados sin scroll horizontal | CA-8 | Inspección (E2E) |

Mutation testing: aplica a `packages/engine` (reglas R-01 a R-09).

## Riesgos

- Con estos datos el eléctrico gana siempre. El Seagull y el Onix cuestan lo mismo, así que la depreciación empata y el eléctrico
  gasta mucho menos en energía. Es lo que dicen los datos, pero conviene revisarlo con datos verificados.
- Los valores de Brasil y los aproximados pueden mover los totales. La web los avisa.
- La tarifa de carga pública vence el 31/12/2026: hay que revalidarla en enero.

## Preguntas abiertas

- Pantallas: pendiente de `design-screens`. Los prototipos necesitan que `packages/ui` y `/galeria` ya existan. Falta decidir con
  la persona el orden: primero se construye esa base y después se comparan las pantallas.
- Abiertas a propósito (no frenan el desarrollo, la web las avisa):
  - consumo del Onix y mantenimiento a nafta en Uruguay;
  - IVA de la tarifa de UTE;
  - exoneraciones de patente de cada intendencia y patente 2027;
  - cotización del real del BCU.
