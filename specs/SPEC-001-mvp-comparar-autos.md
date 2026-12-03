---
id: SPEC-001
titulo: MVP que compara autos de un catálogo de a dos, con foco en el eléctrico
issue: "#40"
creada: 2026-12-01
---

# SPEC-001: MVP que compara autos de un catálogo de a dos, con foco en el eléctrico

## Problema

Una persona en Uruguay que piensa comprar un auto no sabe todavía cuál le conviene, ni si un eléctrico le sirve. No tiene dónde
ver las opciones del mercado y compararlas, con sus propios recorridos, por lo que le cuestan por mes: energía o nafta,
mantenimiento, patente, seguro y lo que pierde de valor el auto. Esas cuentas están dispersas y cambian según el auto. La web
todavía no muestra nada útil: este es su primer MVP, con foco en el auto eléctrico.

## Qué se investigó

- **Repo:** monorepo con `apps/web` (React 19 + Vite, solo una portada con título y versiones), `packages/engine` y
  `packages/data` (solo exportan su versión). Tests: `apps/web/test/build.test.ts` (E-6, build) y `e2e/home.e2e.ts` (E-8, portada).
  El flujo de pantallas y de tests (skills `design-screens` y `testing`) necesita cosas que el repo no tenía, así que entran en
  esta SPEC y ya se instalaron en esta rama (ver "Base ya instalada"):
  - el sistema de diseño: `packages/ui` con shadcn/ui y Tailwind;
  - la galería de prototipos en `/galeria`;
  - los tests de pantalla con Testing Library y axe.
- **Vaults:** no había reglas de cálculo ni valores cargados.
- **Afuera:** [[2026-12-01-costo-auto-uy-synthesis]] y [[2026-12-02-costo-auto-uy-catalog]] (vault business). Con fuente están:
  - las tarifas de UTE: simple, doble horario y carga pública;
  - la nafta Súper (90,45 $/l);
  - las alícuotas de patente;
  - los precios 0 km de los seis autos nuevos del catálogo (Autoblog, diciembre de 2026);
  - el dólar.

  Con fuente secundaria o aproximada:
  - el consumo y la autonomía del BYD Seagull y del BYD Yuan Pro (prensa uruguaya, sin ciclo de consumo; autonomía CLTC o NEDC);
  - el service de un BYD (USD 130 cada 20.000 km);
  - el precio de un Onix usado 2018-2021: mediana US$ 11.495 en 48 avisos de Mercado Libre;
  - el seguro;
  - la depreciación.

  Con dato de Brasil, provisorio y `por-revalidar` (la persona lo aprobó el 2026-12-01 para el Onix):
  - el consumo del Onix y del HB20 (PBEV 2026 de INMETRO);
  - el mantenimiento del Onix (services a precio fijo).

  Con dato de otro país, provisorio y `por-revalidar`: el consumo del Dongfeng Nammi (ficha homologada de Chile, 6,7 km/kWh) y el
  del Renault Kwid (ficha de Renault Argentina, 15,4 / 22,7 km/l).

  Sin dato: el mantenimiento del Nammi, el HB20 y el Kwid. Se usa el de un auto parecido, marcado `aproximado` (ver decisiones).

## Alternativas y decisión

Decisiones de producto que tomó la persona:

| Tema | Decidimos | Por qué |
| --- | --- | --- |
| Qué costo se muestra | **Costo total mensual:** uso (energía o nafta, mantenimiento, patente, seguro) más la compra repartida en los meses (depreciación) | Muestra si el eléctrico, más caro al comprarlo, se paga solo. Si se mostrara solo el uso, el eléctrico ganaría siempre |
| Cómo se llega a la comparación (2026-12-02) | **Primero un catálogo de autos; la persona elige dos y hace un "vs" con sus recorridos. Puede hacer varios vs seguidos** | La persona no sabe todavía qué auto quiere. Antes se suponía un auto típico por tipo, como si ya lo hubiera elegido |
| Qué autos tiene el catálogo (2026-12-02) | **Siete:** BYD Seagull EV300, BYD Yuan Pro GS, Dongfeng Nammi 330, Chevrolet Onix LT 1.0, Hyundai HB20 1.0 Comfort, Renault Kwid Evolution 1.0 SCe y Chevrolet Onix usado 2018-2021 | Los más vendidos de 2025 (ACAU) en eléctricos y a nafta, más un usado. Reemplaza a los tres autos típicos fijos |
| Cuántos autos por vs | **Dos** | Se lee mejor que una tabla de muchos, y cada vs responde una duda concreta |
| Dónde se carga el eléctrico | **Lo elige la persona** (en casa con tarifa simple de UTE, en casa con doble horario o en cargadores públicos) y el cálculo de la energía cambia según lo que elija | Cambia mucho el costo de la energía |
| Para qué parte del país | **Todo Uruguay** | La patente, la nafta y la luz tienen precio nacional. El seguro se toma como un valor de referencia nacional |
| Datos que faltan en Uruguay | **Dato de Brasil como provisorio**, marcado `por-revalidar` y avisado en la web | Permite avanzar; se reemplaza cuando se consiga el dato de URSEA o un presupuesto de un concesionario |
| Autos del catálogo con datos que faltan (2026-12-02) | **Buscar una vez más el consumo y, para el mantenimiento que falta, usar el de un auto parecido**, marcado `aproximado` y avisado en la web. El consumo del Nammi (Chile) y del Kwid (Argentina) entran como `por-revalidar` | Se descartaron dejarlos sin poder elegirlos y sacarlos del catálogo: son de los más vendidos |

Supuestos de cálculo que propuso el orquestador y **confirmó la persona** (2026-12-01). La persona preguntó por el descuento de patente
del eléctrico: ya está en R-05 (3 % contra 5 % en 0 km). Las exoneraciones de cada intendencia y la patente 2027 quedan `pendiente`.

| Tema | Propuesta | Alternativa descartada |
| --- | --- | --- |
| Ciudad o ruta | La persona marca cada recorrido como ciudad o ruta. Los autos a nafta usan su consumo de ciudad o de ruta. Los eléctricos usan un único consumo | Un único consumo mixto: obliga a inventar qué parte es ciudad |
| Cuánto tiempo se tiene el auto | 5 años, fijo y dicho en la web | Que lo elija la persona: suma un campo más al MVP |
| Depreciación | Caída anual compuesta: 6,9 % para un 0 km y 10 % para un usado. Se derivan de los factores del comparador (70 % del 0 km a los 5 años; 45 % a los 8 años). Los eléctricos usan la misma tasa que un 0 km a nafta, porque no hay dato de reventa de eléctricos en Uruguay | Los escalones del comparador tal cual: hacen que el usado pierda más dólares que el nuevo, cosa que no tiene sentido |
| Precio de la luz en casa | El kWh del tramo de 101 a 600 kWh de la tarifa simple (8,452 $/kWh), o el fuera de punta de la doble horario (4,771 $/kWh). Las dos con IVA (× 1,22), porque el decreto parece no incluirlo | Calcular la factura completa del hogar: pide el consumo de la casa |
| Carga pública | Corriente alterna (10,4 $/kWh) más un cargo base de 54,8 $ por carga, contando una carga por cada batería llena del auto | Carga rápida: es más cara y no es la de todos los días |
| Seguro | El mismo para todos los autos: $U 16.625 por año (BSE, terceros completo) | Seguro distinto por auto: no hay fuente por modelo |
| Patente | Alícuota sobre el precio del auto sin IVA (precio / 1,22). Eléctrico 3 %, nafta 0 km 5 %, nafta usado 4,5 % | Patente en pesos por modelo: no hay fuente |
| Recomendación | El auto del vs con menor costo total mensual. Si el otro está a menos de 5 % de distancia, la web dice que están parejos y explica en qué gana cada uno | Recomendar siempre el más barato aunque la diferencia sea mínima |

Supuestos nuevos del catálogo que propuso el orquestador (2026-12-02). La persona eligió cómo tratar los datos que faltan; el resto
queda para revisar con la SPEC:

| Tema | Propuesta | Alternativa descartada |
| --- | --- | --- |
| Mantenimiento que falta | Yuan Pro y Nammi: el service de BYD (USD 130 cada 20.000 km), porque la fuente habla de BYD en general y el Nammi es un eléctrico chico parecido. HB20 y Kwid: los services del Onix de Brasil, porque son autos a nafta 1.0 del mismo segmento. Todos `aproximado` | Dejarlos `pendiente` (decisión de la persona) |
| Viabilidad del eléctrico | Si el recorrido más largo del día (ida y vuelta, si lo es) supera la autonomía declarada, la web avisa que ese auto no llega sin cargar en el camino. Muestra el ciclo (CLTC o NEDC) y dice que la autonomía real suele ser menor | Inventar un porcentaje de autonomía real: no hay fuente |
| Varios vs | Los recorridos y el lugar de carga se cargan una vez y quedan para todos los vs. La persona cambia uno de los dos autos o arma otro vs, y los vs que ya hizo en la visita quedan en una lista corta para volver | Empezar de cero en cada vs: obliga a cargar los recorridos otra vez |

## Qué se hace

1. La web muestra un catálogo con los siete autos. Cada uno con su nombre, si es eléctrico o a nafta, si es 0 km o usado, su
   precio en USD, su consumo y, si es eléctrico, su autonomía declarada con el ciclo. Los datos no verificados llevan su aviso.
2. La persona elige dos autos distintos y arma un vs.
3. La persona carga uno o más recorridos habituales. Cada uno tiene distancia en km, si es de ida y vuelta, cuántas veces por
   semana y si es en ciudad o en ruta. La web calcula los km por mes y los muestra.
4. Si en el vs hay un eléctrico, la persona elige dónde lo carga: en casa con tarifa simple, en casa con doble horario o en
   cargadores públicos.
5. La web muestra para cada uno de los dos autos:
   - el costo total mensual en UYU, desglosado en energía o nafta, mantenimiento, patente, seguro y depreciación;
   - el precio en USD;
   - si es eléctrico, si llega a hacer el recorrido más largo sin cargar en el camino.
6. La web recomienda uno de los dos y explica por qué, en lenguaje simple.
7. Cada valor usado muestra su fecha y su estado. El nombre de la fuente se muestra solo si es un organismo oficial uruguayo (por
   ejemplo UTE, IMPO, Presidencia, MIEM o DGI), sin link. Los `por-revalidar`, `aproximado` y `pendiente` llevan un aviso visible.
8. Si la persona cambia los recorridos, el lugar de carga o un auto del vs, todo se recalcula en el momento y los recorridos no se pierden.
9. La persona puede hacer varios vs en la misma visita, y volver a los anteriores desde una lista corta.
10. La web tiene su sistema de diseño (`packages/ui` con shadcn/ui y Tailwind) y, solo en desarrollo, la galería `/galeria`
    con cada estado de cada pantalla a 375 px y a 1280 px.

**Fuera de alcance:**
- Otros medios de transporte: ómnibus, bici, monopatín y moto.
- Todos los autos del mercado, filtros y buscador: el catálogo tiene siete.
- Más de dos autos en un mismo vs.
- Cuentas de usuario y guardar recorridos o vs entre visitas.
- Financiación y costo del dinero.
- Wallbox, garaje y peajes.
- Tiempo de viaje: es el mismo para todos los autos.

## Criterios de aceptación

- [ ] CA-1: el catálogo muestra los siete autos con nombre, eléctrico o nafta, 0 km o usado, precio en USD, consumo y, en los
  eléctricos, autonomía con su ciclo.
- [ ] CA-2: el vs se arma con dos autos distintos; no se puede elegir el mismo dos veces.
- [ ] CA-3: los km por mes salen de los recorridos cargados. Ejemplo: 20 km, ida y vuelta, 5 veces por semana → 866,67 km/mes.
- [ ] CA-4: para cada auto del vs se ven el costo total mensual en UYU y su desglose en cinco componentes, y la suma del desglose es el total.
- [ ] CA-5: el lugar de carga se pide solo si hay un eléctrico en el vs, y cambiarlo cambia solo la energía de los eléctricos.
  Ejemplo (CA-3, Seagull): simple 840 $, doble horario 474 $ y pública 996 $.
- [ ] CA-6: el consumo de un auto a nafta depende de si el recorrido es en ciudad o en ruta.
- [ ] CA-7: la web recomienda el auto del vs con menor costo total y explica la diferencia por mes y en qué componente gana. Si
  están a menos de 5 %, dice que están parejos.
- [ ] CA-8: si un eléctrico no llega a hacer el recorrido más largo con su autonomía declarada, el vs lo avisa junto a ese auto.
- [ ] CA-9: cambiar un auto del vs o armar otro mantiene los recorridos y el lugar de carga; los vs anteriores de la visita se
  pueden volver a abrir.
- [ ] CA-10: cada valor muestra fecha y estado; el nombre de la fuente aparece solo si es oficial uruguaya, y ninguna fuente lleva link. Los valores `por-revalidar`, `aproximado` y `pendiente` tienen un aviso visible junto al número que afectan.
- [ ] CA-11: sin recorridos, o con valores inválidos (distancia ≤ 0, veces por semana fuera de 1 a 14), la web no calcula y dice qué corregir.
- [ ] CA-12: se usa bien en el celular (375 px) y en la compu.
- [ ] CA-13: las pantallas usan los componentes de `packages/ui`. En desarrollo, `/galeria` muestra cada estado a 375 px y a
  1280 px, y no aparece en el build de producción.

## Reglas de cálculo

Valores y fuentes en `packages/data` y en la nota de valores vigentes de la vault business, que se crea al desarrollar. Constante:
4,3333 semanas por mes (52 / 12). Cada regla se aplica a cada uno de los dos autos del vs, con los datos de ese auto.

- **R-01 km por mes:** `km_mes = Σ (km × (ida_y_vuelta ? 2 : 1) × veces_semana) × 52 / 12`, separado en ciudad y ruta.
- **R-02 energía de un eléctrico:** `kWh_mes = km_mes × consumo_kWh_100 / 100`.
  - Casa, tarifa simple: `kWh_mes × 8,452 × 1,22`.
  - Casa, doble horario: `kWh_mes × 4,771 × 1,22`.
  - Pública: `kWh_mes × 10,4 + (kWh_mes / batería_kWh) × 54,8`.
- **R-03 nafta:** `litros_mes = km_ciudad / km_por_litro_ciudad + km_ruta / km_por_litro_ruta` y `costo = litros_mes × 90,45`.
- **R-04 mantenimiento:** `km_mes × monto_por_intervalo / intervalo_km × cotización` de la moneda del monto.
  - BYD (Seagull; también Yuan Pro y Nammi, `aproximado`): USD 130 cada 20.000 km.
  - Onix (nuevo y usado; también HB20 y Kwid, `aproximado`): R$ 4.524 cada 60.000 km, con el real a 7,25 $.
- **R-05 patente:** `precio_USD / 1,22 × alícuota × dólar / 12`.
- **R-06 seguro:** `16.625 / 12` para cada auto.
- **R-07 depreciación:** `precio_USD × (1 − (1 − tasa)^5) / 60 × dólar`, con tasa 6,9 % (0 km) o 10 % (usado).
- **R-08 total:** la suma de R-02 o R-03, R-04, R-05, R-06 y R-07.
- **R-09 recomendación:** el auto del vs con menor total. Si `(mayor − menor) / menor < 5 %`, se dice que están parejos.
- **R-10 viabilidad de un eléctrico:** `km_dia_max = máx (km × (ida_y_vuelta ? 2 : 1))` entre los recorridos. Si
  `km_dia_max > autonomía declarada`, el auto no llega sin cargar en el camino.

El dólar es 40,188 $ (interbancario al 30/10/2026).

### Datos de cada auto

| Auto | Precio USD | Consumo | Batería y autonomía | Mantenimiento | Patente | Depreciación |
| --- | --- | --- | --- | --- | --- | --- |
| BYD Seagull EV300 | 18.990 | 9,4 kWh/100 km | 30,08 kWh; 300 km CLTC | BYD | 3 % | 6,9 % |
| BYD Yuan Pro GS | 27.990 | 12,2 kWh/100 km | 45,12 kWh; 380 km NEDC | BYD (aproximado) | 3 % | 6,9 % |
| Dongfeng Nammi 330 | 18.990 | 14,93 kWh/100 km (6,7 km/kWh, Chile) | 31,4 kWh; 330 km CLTC (237 km WLTP) | BYD (aproximado) | 3 % | 6,9 % |
| Chevrolet Onix LT 1.0 | 18.990 | 13,7 / 17,7 km/l (Brasil) | — | Onix (Brasil) | 5 % | 6,9 % |
| Hyundai HB20 1.0 Comfort | 16.990 | 13,3 / 15,4 km/l (Brasil) | — | Onix (aproximado) | 5 % | 6,9 % |
| Renault Kwid Evolution 1.0 SCe | 14.500 | 15,4 / 22,7 km/l (Argentina) | — | Onix (aproximado) | 5 % | 6,9 % |
| Chevrolet Onix usado 2018-2021 | 11.495 | 13,7 / 17,7 km/l (Brasil) | — | Onix (Brasil) | 4,5 % | 10 % |

## Componentes afectados

| Parte | Qué cambia | Tests existentes afectados |
| --- | --- | --- |
| `packages/data` | Valores con fuente, fecha, vigencia y estado; catálogo de siete autos | Ninguno |
| `packages/engine` | Reglas R-01 a R-10 como funciones puras | Ninguno |
| `packages/ui` (instalado) | Sistema de diseño: shadcn/ui, Tailwind y componentes base | Ninguno |
| `apps/web` | Catálogo, vs, recorridos, lugar de carga, resultados y fuentes; galería `/galeria` solo en desarrollo; entorno de tests de pantalla | E-8 (`e2e/home.e2e.ts`): la portada cambia y el test se actualiza. E-6 (build): se suma que `/galeria` no esté en producción |
| Vault business | Nota de valores vigentes, nota del catálogo y una nota por regla, al cerrar el desarrollo | Ninguno |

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
  pais: 'UY' | 'BR' | 'AR' | 'CL'
  oficial: boolean      // organismo público uruguayo: la web muestra su nombre
}

export interface Valor {
  descripcion: string   // texto que ve la persona: "Nafta Súper"
  valor: number | null  // null solo si el estado es 'pendiente'
  unidad: string        // "$/l", "kWh/100 km", "USD"
  fuente: Fuente | null // null solo si el estado es 'pendiente'
  vigenteDesde: string | null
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

export const VALORES: Record<IdValor, Valor & { id: IdValor }>
```

`src/autos.ts`:

```ts
export type IdAuto =
  | 'byd-seagull-ev300' | 'byd-yuan-pro-gs' | 'dongfeng-nammi-330'
  | 'chevrolet-onix-lt' | 'hyundai-hb20-comfort' | 'renault-kwid-evolution'
  | 'chevrolet-onix-usado'

interface AutoBase {
  id: IdAuto
  nombre: string                     // "BYD Seagull EV300"
  condicion: '0km' | 'usado'
  precioUsd: Valor
  mantenimiento: { monto: Valor; cadaKm: number; moneda: 'USD' | 'BRL' } | Valor   // un Valor 'pendiente' si falta
  alicuotaPatente: IdValor
  tasaDepreciacion: IdValor
}

export interface AutoElectrico extends AutoBase {
  tipo: 'electrico'
  bateriaKwh: Valor
  consumoKwh100: Valor
  autonomiaKm: Valor & { ciclo: 'CLTC' | 'NEDC' | 'WLTP' }
}

export interface AutoNafta extends AutoBase {
  tipo: 'nafta'
  kmPorLitroCiudad: Valor
  kmPorLitroRuta: Valor
}

export type Auto = AutoElectrico | AutoNafta

export const CATALOGO: readonly Auto[]   // los siete, en el orden en que se muestran
export const ANIOS_TENENCIA = 5
```

`src/index.ts` reexporta todo y mantiene `DATA_VERSION`. Los valores son los de las notas de investigación, con su estado tal cual.

### `packages/engine`

`src/recorridos.ts`:

```ts
export interface Recorrido { km: number; idaYVuelta: boolean; vecesPorSemana: number; tipo: 'ciudad' | 'ruta' }
export interface KmMes { ciudad: number; ruta: number; total: number }
export type ErrorRecorrido = { indice: number; campo: 'km' | 'vecesPorSemana'; mensaje: string }

export const SEMANAS_POR_MES = 52 / 12
export function validarRecorridos(r: readonly Recorrido[]): ErrorRecorrido[]   // km > 0 y ≤ 2000; veces entero de 1 a 14
export function kmPorMes(r: readonly Recorrido[]): KmMes                        // R-01
export function kmDiaMaximo(r: readonly Recorrido[]): number                    // R-10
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

export type AutoMotor =
  | { id: string; tipo: 'electrico'; precioUsd: number; consumoKwh100: number; bateriaKwh: number; autonomiaKm: number
      mantenimiento: MantenimientoMotor; alicuota: number; tasa: number }
  | { id: string; tipo: 'nafta'; precioUsd: number; kmPorLitroCiudad: number; kmPorLitroRuta: number
      mantenimiento: MantenimientoMotor; alicuota: number; tasa: number }
export interface MantenimientoMotor { monto: number; cadaKm: number; cotizacion: number }

export interface CostoAuto {
  auto: string
  componentes: Record<Componente, number>   // UYU por mes, sin redondear
  total: number
}

export function energiaElectrico(kwhMes: number, lugar: LugarCarga, bateriaKwh: number, p: Parametros): number      // R-02
export function costoNafta(km: KmMes, kmPorLitroCiudad: number, kmPorLitroRuta: number, p: Parametros): number      // R-03
export function mantenimiento(kmTotal: number, m: MantenimientoMotor): number                                       // R-04
export function patente(precioUsd: number, alicuota: number, p: Parametros): number                                // R-05
export function seguro(p: Parametros): number                                                                      // R-06
export function depreciacion(precioUsd: number, tasa: number, p: Parametros): number                               // R-07
export function costoAuto(auto: AutoMotor, km: KmMes, lugar: LugarCarga, p: Parametros): CostoAuto                // R-08
export function llegaSinCargar(kmDiaMax: number, autonomiaKm: number): boolean                                     // R-10
```

`AutoMotor` es la forma numérica del auto. Así el motor no depende de `@ctu/data`; la web hace la conversión, y un auto con un
dato `pendiente` no se puede convertir (ver "Errores y casos borde").

`src/recomendacion.ts`:

```ts
export const UMBRAL_PAREJOS = 0.05
export interface Recomendacion {
  ganador: string
  otro: string
  diferenciaMes: number               // UYU
  diferenciaPorcentaje: number        // (mayor − menor) / menor
  parejos: boolean
  componenteQueMasPesa: Componente    // donde el ganador le saca más ventaja al otro
}
export function recomendar(a: CostoAuto, b: CostoAuto): Recomendacion   // R-09; si hay empate exacto, gana a
```

`src/index.ts` reexporta todo y mantiene `ENGINE_VERSION`.

### `packages/ui` (sistema de diseño)

- Paquete `@ctu/ui` con shadcn/ui (`components.json` en `packages/ui`), Tailwind CSS v4 con `@tailwindcss/vite`, y las utilidades
  `cn` (`clsx` + `tailwind-merge`) y `class-variance-authority`.
- Componentes base, sacados de shadcn/ui sin cambiar su estilo: `Button`, `Input`, `Label`, `Select`, `Card`, `Alert`, `Badge`
  y `Switch`. Los que sume la pantalla elegida se agregan igual, con la CLI de shadcn.
- Estilo: el tema por defecto de shadcn/ui (base `neutral`). No hay identidad visual propia en este MVP.
- Dependencias de producción: las que pide shadcn/ui (`radix-ui`, `lucide-react`, `clsx`, `tailwind-merge`,
  `class-variance-authority`, `tailwindcss`). Cada versión se fija exacta, como en el resto del repo.

### Galería `/galeria`

- `apps/web/src/galeria/Galeria.tsx` busca con `import.meta.glob` los `screens/**/*.states.ts`, incluidos los de `_alternatives`.
  - Compara las alternativas de una pantalla lado a lado, con el mismo estado y el mismo tamaño.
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
- `.claude/launch.json` (`web-dev`, para la galería);
- `DESIGN.md` (pedido de la persona, 2026-12-03): fuente de verdad de las decisiones visuales, con los tokens `warning` y `success`
  sumados al tema para el estado del dato y el más barato del vs. Las reglas de frontend (leerlo antes de cada cambio, usar tokens y
  componentes existentes, no sumar estilos sin justificar, revisar cómo se ve) están en `AGENTS.md` y en las skills de diseño y
  desarrollo. Sin imagen de referencia: la identidad visual queda para una SPEC aparte.

### `apps/web`

- `src/HomePage.tsx` pasa a ser el comparador: catálogo, vs, recorridos, lugar de carga, resultados, recomendación y fuentes. Los
  componentes y su orden salen de `design-screens`.
- `src/parametros.ts`: `parametrosDesdeDatos(): Parametros` y `autoMotor(a: Auto): AutoMotor | { faltan: string[] }`, que convierten
  `@ctu/data` al formato del motor y dicen qué datos faltan.
- Estado en React (`useState`): recorridos, lugar de carga, el vs actual (dos `IdAuto`) y la lista de vs de la visita. No se guarda
  nada entre visitas. Se recalcula en cada cambio.
- Montos: se redondean al peso solo al mostrarlos, con `Intl.NumberFormat('es-UY')`. Ejemplo: `$ 7.839`.
- Un valor con estado distinto de `verificado` muestra un aviso, por ejemplo "Dato de Brasil, provisorio".
- El pie mantiene `Motor … · Datos …`.

### Errores y casos borde

- Recorridos inválidos: se marca el campo, se muestra un mensaje en español y no se muestran resultados.
- Sin recorridos: se pide cargar el primero, y la web arranca con uno vacío.
- 0 km por mes no puede pasar, porque la validación exige km > 0.
- El mismo auto dos veces: no se puede elegir; el catálogo lo muestra ya elegido.
- Un auto con un dato `pendiente` que el cálculo necesita no se puede elegir para un vs y el catálogo dice qué le falta. Hoy
  ninguno de los siete está así: es para cuando un dato venza o se saque.

### Tests (dónde)

- Hay que sumar los proyectos `engine` y `data` en `vitest.config.ts`.
- Los E2E (`e2e/*.e2e.ts`) cubren el comportamiento de la web. E-7 usa un viewport de 375 px.
- E-8 se actualiza para la nueva portada.

## Pantallas

### Brief (igual para todas las alternativas)

- **Historia:** como persona que piensa comprar un auto y no sabe cuál, veo las opciones, elijo dos y, con mis recorridos de
  siempre, veo cuál me sale más barato por mes, por qué y si el eléctrico me sirve. Después pruebo con otros dos.
- **Lo que hace:**
  - recorrer el catálogo y elegir dos autos;
  - cargar, editar y borrar recorridos (km, ida y vuelta, veces por semana, ciudad o ruta);
  - elegir dónde carga el eléctrico, si hay uno en el vs;
  - leer el resultado;
  - cambiar un auto del vs, armar otro y volver a uno anterior.
- **Lo que necesita ver:**
  - en el catálogo: nombre, eléctrico o nafta, 0 km o usado, precio en USD, consumo, autonomía con su ciclo (eléctricos) y los
    avisos de datos no verificados o que faltan;
  - en el vs: los km por mes; el costo total mensual de cada auto y su desglose en cinco componentes; el precio en USD; si el
    eléctrico llega; la recomendación y su porqué; la fuente, la fecha y el estado de cada valor; el supuesto de 5 años con el auto.
- **Datos reales:** los de "Datos de cada auto" y los escenarios del plan de pruebas. No se inventa ningún número.
- **Pantalla:** `comparador` (`apps/web/src/screens/comparador/`). Es de presentación: recibe por props el catálogo, el vs actual,
  los recorridos, los errores, el lugar de carga, los costos, la recomendación, la viabilidad y los vs anteriores, y avisa los
  cambios con callbacks.
- **Estados** (las claves son las mismas en todas las alternativas, para que la galería las ponga lado a lado):
  - `catalogo`: nada elegido, sin recorridos;
  - `un-auto`: el Seagull elegido, falta el segundo;
  - `vs-sin-recorridos`: Seagull vs Onix LT, con un recorrido vacío;
  - `vs-resultado`: Seagull vs Onix LT con E-1;
  - `vs-electricos`: Seagull vs Yuan Pro con E-1 (E-10);
  - `vs-carga-publica`: Seagull vs Onix LT con E-1 y carga pública;
  - `vs-no-llega`: Seagull vs Yuan Pro con E-11 (el Seagull no llega);
  - `vs-parejos`: Kwid vs Onix usado con E-1 (E-4, a 2,5 %);
  - `varios-vs`: después de tres vs, con la lista para volver;
  - `error-validacion`: distancia 0.
- **Criterios de éxito:**
  - **CE-1:** en 375 px, el catálogo deja comparar a simple vista precio, tipo y consumo de los autos.
  - **CE-2:** elegir dos autos y cargar el recorrido de E-1 lleva como máximo 7 interacciones.
  - **CE-3:** en 375 px, con un recorrido cargado, se ven la recomendación y el total de los dos autos sin desplazarse.
  - **CE-4:** el desglose se puede comparar componente por componente entre los dos autos.
  - **CE-5:** el aviso de un valor no verificado se ve junto al número que afecta, no solo al pie.
  - **CE-6:** cambiar un auto o el lugar de carga actualiza el resultado sin perder los recorridos, y se ve cómo volver a un vs anterior.
  - **CE-7:** todo se opera con teclado, cada campo tiene su etiqueta y el foco se ve.

### Perfiles propuestos (segunda ronda)

| | A · Catálogo y después vs | B · Arena con dos lugares |
| --- | --- | --- |
| Arquitectura | Dos vistas: catálogo → vs. Del vs se vuelve al catálogo para cambiar un auto | Una sola página: arriba dos lugares vacíos ("Auto 1" vs "Auto 2"), abajo el catálogo; con los dos lugares llenos aparece el vs |
| Qué va primero | El catálogo, grande; en el vs, la recomendación | Los dos lugares y el catálogo; los recorridos aparecen al llenar los dos |
| Navegación | Botón "Comparar" con dos elegidos; "Cambiar auto" y la lista de vs anteriores en el vs | Ninguna: se toca un auto para ponerlo o sacarlo de un lugar; los vs anteriores como fichas arriba |
| Interacción | Elegir con casillas en las tarjetas; recalcula en vivo en el vs | Tocar una tarjeta la pone en el primer lugar libre; recalcula en vivo |
| Densidad | Media: tarjetas del catálogo con foto genérica por tipo y datos clave | Alta: catálogo en lista compacta, vs en dos columnas con el desglose en filas |

### Segunda ronda de prototipos (2026-12-02 y 2026-12-03)

| Criterio | A · Catálogo y después vs | B · Arena con dos lugares | B con el orden del vs de A (elegida) |
| --- | --- | --- | --- |
| CE-1 | Parcial: tarjetas altas, entran 2 o 3 por pantalla | Cumple: lista compacta | Cumple |
| CE-2 | Cumple (6) | Cumple (4 a 7) | Cumple (4 a 7) |
| CE-3 | Parcial: al editar los recorridos el resultado sale de vista | Parcial: los recorridos empujan los totales | Cumple: totales fijos junto a la arena |
| CE-4 | Cumple | Cumple | Cumple |
| CE-5 | Cumple | Cumple | Cumple |
| CE-6 | Cumple, pero hay que ir y volver al catálogo | Cumple, con un toque | Cumple |
| CE-7 | Cumple en código, sin probar con teclado | Cumple en código, sin probar con teclado | Cumple en código, sin probar con teclado |

**Elegida (la persona, 2026-12-03):** B con el orden del vs de A. Una sola página: arena fija con "Auto 1" vs "Auto 2" y los dos
totales pegados debajo; vs anteriores como fichas arriba; con los dos lugares llenos, recomendación → recorridos → lugar de carga →
km por mes y viabilidad → tabla de desglose → supuesto de 5 años → fuentes; al final, el catálogo en lista compacta. Se eligió porque
deja ver el catálogo y los dos elegidos a la vez, cambiar un auto con un toque (lo que pide hacer varios vs) y, con los totales
fijos, no perder el resultado al editar.

Decisiones que salieron de verla:
- Con los dos lugares llenos, tocar un tercer auto reemplaza al Auto 2.
- Llevan insignia junto al número solo los valores `por-revalidar`, `aproximado` y `pendiente`; los `secundario` se ven en las fuentes.
- El estado de un componente y de un total es el peor de los valores que usa.
- El recorrido nuevo arranca con ida y vuelta y en ciudad.

**Textos clave:** "¿Qué auto te conviene?" · "Auto 1" / "Auto 2" / "Tocá un auto de la lista" · "Te conviene el … / Te sale $ X menos
por mes que el … (N %). Donde más gana es en …" · "Están parejos" · "El … no llega sin cargar en el camino… La autonomía real suele
ser menor." · "Cargá tu primer recorrido" · "Corregí los recorridos para ver el resultado" · "La distancia tiene que ser mayor que 0 km."

**Props** (en `apps/web/src/screens/comparador/tipos.ts`): `catalogo`, `lugares: [IdAuto | null, IdAuto | null]`, `recorridos`
(campos como texto, para mostrar vacío o "0"), `errores`, `lugarCarga`, `resultado: ResultadoVs | null`, `anteriores`,
`anioTenencia`; callbacks `onTocarAuto`, `onSacarLugar`, `onCambiarRecorrido`, `onAgregarRecorrido`, `onQuitarRecorrido`,
`onCambiarCarga`, `onAbrirAnterior`. Cada costo trae `componentes`, el estado de cada componente, `total`, `viabilidad` y `fuentes`
(etiqueta, valor, fuente, fecha, estado; `fuente` es `null` si no es oficial). La pantalla no calcula: el reemplazo del Auto 2 y la lista de anteriores los maneja la web.

Pendiente para el desarrollo:
- Ajustar la pantalla a `DESIGN.md`: los colores de paleta (`amber-*`, `emerald-*`, `slate-*`) pasan a los tokens `warning` y
  `success` (los íconos de tipo, a `text-muted-foreground`), y los tamaños `text-[10px]` y `text-[11px]` a `text-xs`.
- `packages/ui` no tiene grupo de opciones ni casilla: los botones de ciudad o ruta y del lugar de carga están hechos a mano y se
  pasan a componentes de shadcn.
- El motor no da el estado por componente: lo arma la web desde `@ctu/data`.
- En "parejos", la SPEC pide decir en qué gana cada uno y el motor solo da el componente del ganador.
- Las fechas de varias fuentes (UTE, nafta, seguro, depreciación) no están en la SPEC: el prototipo usa la fecha de la investigación.

### Primera ronda de prototipos (2026-12-02)

Se probaron tres maneras de comparar tres autos fijos (A · Todo en una, B · Paso a paso, C · Tabla comparativa). La tabla de C, con
la tarjeta de recomendación y los mensajes de error de B, fue la que mejor cumplió. La persona señaló que la premisa estaba mal:
la web suponía que ya sabía qué autos comparar. Por eso cambió a catálogo y vs, y se hace una segunda ronda. Lo que sirve de la
primera ronda:
- la diferencia en porcentaje y en qué componente gana cada auto (para "parejos");
- el estado de cada componente y de cada total (el peor de sus componentes);
- los textos de validación, y qué hacer con un campo vacío o con coma decimal;
- revisar los links de fuentes que armaron los agentes sin abrirlos;
- la fuente del IVA del 22 %.

## Plan de pruebas

Borrador. Los resultados esperados se calcularon a mano con las reglas R-01 a R-10.

| ID | Escenario | Datos de entrada | Resultado esperado | Cubre | Oráculo |
| --- | --- | --- | --- | --- | --- |
| E-1 | Eléctrico contra nafta | Seagull vs Onix LT. 20 km, ida y vuelta, 5 por semana, ciudad, carga en casa con tarifa simple | 866,67 km/mes. Totales: Seagull 7.838,74 $; Onix LT 14.010,55 $. Recomienda el Seagull | CA-3, CA-4, CA-7, R-01 a R-09 | Cálculo a mano |
| E-2 | Lugar de carga | E-1 con doble horario y con pública | Energía del Seagull 474,19 $ y 995,67 $; el Onix no cambia | CA-5 | Cálculo a mano |
| E-3 | Ciudad y ruta | E-1 más 100 km, ida y vuelta, 1 por semana, ruta | 1.733,33 km/mes; Onix 112,22 l/mes; nafta 10.150,71 $ | CA-6 | Cálculo a mano |
| E-4 | Parejos | Kwid vs Onix usado con E-1 | Kwid 11.858,73 $; Onix usado 12.154,00 $; diferencia 295,27 $ (2,5 %): dice que están parejos y que el Kwid gana en nafta | CA-7 | Cálculo a mano |
| E-5 | Entradas inválidas | Distancia 0, 15 veces por semana, sin recorridos | No calcula y dice qué corregir | CA-11 | Criterio |
| E-6 | Fuentes y avisos | Cualquier cálculo | Cada valor muestra fecha y estado. La tarifa de UTE y la nafta muestran el nombre de su fuente oficial; el precio de Autoblog y los datos de Brasil, Chile y Argentina no muestran fuente. Ninguna fuente lleva link. Los datos de otro país y los aproximados llevan aviso | CA-10 | `packages/data` |
| E-7 | Celular | Viewport de 375 px | Se pueden elegir dos autos, cargar un recorrido y ver los resultados sin scroll horizontal | CA-12 | Inspección (E2E) |
| E-9 | Galería solo en desarrollo | Build de producción | El build no incluye el código de la galería, y `/galeria` muestra la portada | CA-13 | Criterio |
| E-10 | Dos eléctricos | Seagull vs Yuan Pro con E-1 | Yuan Pro: energía 1.090,26 $, mantenimiento 226,39 $, patente 2.305,05 $, seguro 1.385,42 $, depreciación 5.634,87 $, total 10.641,99 $. Recomienda el Seagull por 2.803,25 $ al mes; donde más gana es la depreciación. Con pública, energía del Yuan Pro 1.228,04 $ (batería 45,12 kWh) | CA-4, CA-5, CA-7 | Cálculo a mano |
| E-11 | Viabilidad | Seagull vs Yuan Pro; un recorrido de 160 km, ida y vuelta, 1 por semana, ruta | Recorrido más largo del día: 320 km. El Seagull (300 km CLTC) no llega; el Yuan Pro (380 km NEDC) sí | CA-8, R-10 | Cálculo a mano |
| E-13 | Autos con datos de otro país | E-1 para el Nammi, el HB20 y el Kwid | Nammi 8.332,52 $ (energía 1.333,82 $). HB20 13.505,49 $ (nafta 5.893,99 $, mantenimiento 473,76 $). Kwid 11.858,73 $ (nafta 5.090,26 $). Cada uno avisa su dato de otro país y su mantenimiento aproximado | CA-4, CA-10 | Cálculo a mano |
| E-12 | Catálogo y vs | Elegir el Seagull dos veces; armar Seagull vs Onix LT y cambiar el Onix por el HB20 | No deja elegir el mismo auto dos veces; al cambiar de auto los recorridos siguen y el vs anterior queda en la lista | CA-1, CA-2, CA-9 | Criterio |

Tests de pantalla (proyecto `screen`, sobre `apps/web/src/screens/comparador/`):

| ID | Escenario | Datos de entrada | Resultado esperado | Cubre | Oráculo |
| --- | --- | --- | --- | --- | --- |
| E-14 | Cada estado de la galería | Las 10 claves de `Comparador.states.ts` | Cada estado se renderiza sin errores y muestra lo que su clave dice (por ejemplo, `vs-no-llega` muestra el aviso del Seagull) | Brief | Criterio |
| E-15 | Accesibilidad | Estados `catalogo`, `vs-resultado` y `error-validacion` | Sin violaciones de axe (salvo contraste, que se revisa en la galería); cada campo con su etiqueta | CE-7 | axe-core |
| E-16 | Tercer auto | Dos lugares llenos y un toque a otro auto | Se llama `onTocarAuto` y la web reemplaza al Auto 2; los recorridos siguen | CE-6 | Criterio |
| E-17 | Avisos junto al número | `vs-resultado` | El total y la nafta del Onix llevan "por revalidar"; ningún valor `secundario` lleva insignia | CE-5 | Criterio |

Mutation testing: aplica a `packages/engine` (reglas R-01 a R-10).

## Cambios durante el desarrollo

| Fecha | Qué cambió | Por qué | Decisión |
| --- | --- | --- | --- |
| 2026-12-03 | Las fuentes se muestran sin link, y el nombre solo si es un organismo oficial uruguayo (CA-10, E-6, tipo `Fuente` con `oficial`) | La persona no quiere que la web muestre ni enlace fuentes que no son oficiales | Aprobado por la persona en la sesión; falta el "Aprobada" en el issue |
| 2026-12-03 | Las tarifas residenciales de UTE quedan `verificado`, sin aviso, aunque sigue sin confirmar si el decreto incluye IVA. El seguro pasa a `aproximado`, como en la investigación | La fuente es el decreto oficial; la persona prefirió no mostrar el aviso en la energía de cada eléctrico | Decisión de la persona en la sesión; falta el "Aprobada" en el issue |
| 2026-12-03 | El test de CE-3 elige dos autos antes de mirar el recorrido nuevo | El test contradecía la pantalla aprobada (los recorridos aparecen con los dos lugares llenos) | La persona eligió corregir el test |

## Riesgos

- Entre un eléctrico y un nafta de precio parecido, el eléctrico gana casi siempre: la depreciación empata y el eléctrico gasta mucho
  menos en energía. Es lo que dicen los datos, pero conviene revisarlo con datos verificados.
- Los valores de Brasil y los aproximados pueden mover los totales. La web los avisa.
- El consumo del Nammi es homologado y los de los BYD no dicen el ciclo: el Nammi puede salir peor parado de lo que es.
- La autonomía CLTC y NEDC es optimista: un eléctrico puede no llegar aunque R-10 diga que sí. La web lo avisa.
- La tarifa de carga pública vence el 31/12/2026: hay que revalidarla en enero.
- Los precios 0 km cambian seguido: se revisan antes de publicar.

## Preguntas abiertas

- Cuando un tercer auto reemplaza al Auto 2, si el vs reemplazado queda en la lista de anteriores (propuesta: sí).
- Viabilidad: si se avisa al superar la autonomía declarada o antes (por ejemplo, con un margen). No hay fuente para el margen.
- Abiertas a propósito (no frenan el desarrollo; la web avisa las que tienen un valor `por-revalidar` o `aproximado`):
  - consumo de los autos en Uruguay (los de Brasil, Chile y Argentina) y mantenimiento de cada modelo;
  - autonomía WLTP de los eléctricos;
  - IVA de la tarifa de UTE: las tarifas residenciales quedan `verificado` y sin aviso (decisión de la persona, 2026-12-03);
  - exoneraciones de patente de cada intendencia y patente 2027;
  - cotización del real del BCU.
