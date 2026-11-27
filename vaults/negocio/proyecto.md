---
titulo: Qué es el proyecto
tipo: concepto
area: dominio
tags: [negocio, concepto]
actualizado: 2026-11-24
responsable: Andrés
relacionados:
  - "[[medios-transporte]]"
  - "[[factores]]"
  - "[[perfiles-usuario]]"
  - "[[reglas-calculo]]"
  - "[[pendientes-negocio]]"
---

# Qué es el proyecto

Una **web que compara medios de transporte** para los recorridos habituales de una persona en Uruguay,
y le muestra qué opciones son viables y cuánto le cuesta cada una, con foco en si conviene un auto eléctrico.

## Problema que resuelve

Decidir cómo moverse (y si comprar un vehículo) depende de muchas variables: distancia, si hay ciclovía,
precio de la nafta y de la luz, tarifas del ómnibus, precio de compra, impuestos, tiempo de viaje.
Las comparaciones que circulan son genéricas y casi nunca parten de los recorridos reales de cada persona.

## Dónde

**Uruguay.** Precios, tarifas, impuestos y normas uruguayos: nafta (URSEA/ANCAP), electricidad y carga pública (UTE),
ómnibus (STM y sistemas departamentales), IMESI y patente (SUCIVE). Los vehículos suelen cotizarse en USD y los gastos en UYU.

## Medios que compara

Auto eléctrico, auto a nafta usado, auto a nafta nuevo, ómnibus, bicicleta, bicicleta eléctrica, monopatín eléctrico y moto.
Detalle de cada uno en [[medios-transporte]].

## Cómo funciona (para la persona)

1. Ingresa sus recorridos habituales (origen, destino, cuántas veces por semana).
2. Cuenta su situación: qué usa hoy, si tiene dónde guardar o cargar un vehículo, presupuesto.
3. La web calcula distancia y tiempo de cada recorrido en cada medio, marca si hay ciclovía y si el medio es viable.
4. Muestra una comparación: costo mensual y acumulado, tiempo, viabilidad y factores no económicos, con un mapa.
5. Explica la recomendación con los supuestos y las fuentes usadas.

## Qué NO hace

- No es asesoramiento financiero: es una estimación con supuestos explícitos.
- No recomienda marcas ni concesionarios.

## Preguntas abiertas

- TODO: horizonte de análisis por defecto (ej. 5 años).
- TODO: cómo tratar la inflación y el tipo de cambio en la proyección.
- TODO: qué cuenta como "viable" para cada medio (distancia máxima en bici, en monopatín, etc.). Ver [[pendientes-negocio]].
