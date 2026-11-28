---
titulo: Perfiles de usuario
tipo: perfil
area: dominio
tags: [business, perfil]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[factors]]"
  - "[[calculation-rules]]"
---

# Perfiles de usuario

Cada perfil define **contra qué se compara** el auto eléctrico y qué datos hay que pedirle al usuario.

## P1 · Tiene auto a nafta

- **Comparación**: seguir con su auto vs venderlo y comprar un eléctrico (opcional: vs auto a nafta nuevo).
- **Datos a pedir**: modelo y año del auto, consumo, km/año, valor de reventa, gastos actuales (seguro, patente, mantenimiento).
- **Lo que más pesa**: km/año y diferencia de costo por km nafta vs electricidad.

## P2 · Usa bondi (transporte público)

- **Comparación**: seguir en bondi vs comprar un eléctrico (opcional: vs auto a nafta).
- **Datos a pedir**: viajes por mes, tarifa que paga, tiempo de viaje actual, si tiene dónde guardar y cargar el auto.
- **Lo que más pesa**: el eléctrico casi nunca gana en costo contra el bondi; la decisión depende del **valor del tiempo** y la comodidad. La herramienta lo tiene que decir con claridad.

## P3 · Uso mixto

- **Comparación**: combinación actual (ej. auto + bondi) vs eléctrico.
- **Datos a pedir**: lo de P1 y P2 en proporción.

## P4 · Sin movilidad propia ni transporte habitual

- Usa taxi, apps de viaje o se mueve poco.
- **Comparación**: gasto actual en traslados vs eléctrico.

## Condiciones que cruzan todos los perfiles

| Condición | Efecto |
| --- | --- |
| Es estudiante o jubilada | Boleto con descuento (R-13 en [[calculation-rules]]) |
| Edad | Monopatín eléctrico: mínimo 14 a 16 años según el departamento (16 en Montevideo) |
| Fecha de compra del vehículo | Desde 2027 el eléctrico paga IMESI (R-11) |
| Tiene cochera con enchufe | Habilita carga en casa (lo más barato) |
| Vive en departamento sin cochera | Depende de carga pública: más caro y menos práctico |
| Hace viajes largos seguido | Penaliza al eléctrico si no hay carga en ruta |
| Zona de residencia | Cambia tarifa eléctrica, patente y beneficios locales |

## Preguntas abiertas

- TODO: ¿cómo valorar el tiempo ahorrado en P2? (¿lo ingresa el usuario como UYU/hora?)

## Relacionado en la vault técnica

- [golden-set (technical)](obsidian://open?vault=technical&file=testing%2Fgolden-set)
