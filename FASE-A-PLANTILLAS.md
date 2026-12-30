# Fase A editorial de plantillas — v0.4.4

Fecha: 2026-12-30 · Base: `INSPECCION-PLANTILLAS-JURIDICAS.md`

Corrección editorial y técnica de las 6 plantillas. **No es revisión
jurídica profesional**: las 6 siguen `Pendiente de revisión jurídica
profesional` en `estadoRevision` y `revisor`, y
`node datos/validar.js --editorial --fecha=2026-12-30` sigue saliendo
con código 1 y exactamente 6 errores, uno por plantilla. Ninguna se
presenta como modelo validado ni «lista para presentar».

## Cambios comunes

- Versión coherente `0.4.4` en datos y plantillas; historial con
  `autor` (rol editorial, sin revisión jurídica), `resumen` y
  `referenciaAfectada`; el validador exige que la última entrada del
  historial coincida con la versión de la plantilla.
- Exclusiones propias por plantilla (mínimo 2), `subcasos`,
  `viasPosteriores` y `justificacionDni` (minimización: el documento
  solo si procede para identificar a la persona o el expediente).
- Fuente oficial enlazada con `fuenteNombre`, `fuenteUrl`,
  `fuenteComprobada`, `fechaComprobacionFuente` (2026-12-30) y
  `alcanceFuente`: una fuente general o de subcaso no acredita el
  procedimiento concreto de todos los casos. El validador rechaza
  fuente «comprobada» sin URL https y fecha, y fuente no comprobada
  con enlace sin verificar (debe ser marcador pendiente con `null`).
- Cuerpo con destinatario y dirección/canal, anexos numerados,
  lugar, fecha y medio de presentación como campos.

## Por plantilla

1. **fianza-alquiler (riesgo alto)**: retirado el «plazo de diez
   días» como si fuera legal. El plazo que pide la persona se rotula
   como petición propia; se cita el art. 36.4 LAU (interés legal
   transcurrido un mes desde la entrega de llaves sin restitución).
   Campos nuevos: estado/acta, pendientes, desperfectos, garantías
   adicionales y depósito autonómico. Fuente: BOE, LAU.
2. **alegacion-multa (riesgo alto)**: acotada a denuncia/propuesta en
   fase de alegaciones; exclusión expresa si ya hay resolución.
   Campos de tipo de procedimiento, fase, fecha de notificación,
   conductor y fundamentos separados de los hechos. Normativa con el
   dato DGT (20 días naturales; alegar renuncia al descuento del
   50 %) y aviso de que otros procedimientos pueden diferir.
   Fuente: sede DGT.
3. **subsanacion (riesgo alto)**: acotada a subsanación de solicitud
   de iniciación (art. 68 Ley 39/2015), no a cualquier requerimiento.
   Campos de fecha de notificación, plazo indicado y relación punto
   por punto pedido → aportado. Desistimiento previa resolución y
   ampliación acotada según la norma. Fuente: BOE, Ley 39/2015.
4. **reclamacion-vuelo (riesgo medio)**: campos de tipo de incidencia,
   distancia, horas prevista/real, aviso previo y conceptos separados
   (compensación / reembolso / gastos). Exclusiones de equipaje y
   daños en destino. Vía posterior AESA/ADR con sus límites.
   Fuente: AESA, preguntas frecuentes de derechos de pasajeros.
5. **baja-servicio (riesgo medio)**: separada la baja ante la empresa
   de la revocación de domiciliación ante el banco (el cuerpo ya no
   revoca en el escrito a la empresa). Campos de sector, fechas y
   permanencia/penalización del contrato. Fuente oficial solo para el
   subcaso telecomunicaciones (alcance declarado); el resto, contrato.
6. **reclamacion-consumo (riesgo medio)**: subcasos (bien, servicio,
   telecomunicaciones, energía, transporte, compra en línea),
   importe y petición cuantificada, plazo concreto pedido en vez de
   «plazo razonable». Vías OMIC/autonómica, sectorial, arbitraje si
   hay convenio y judicial. Fuente: BOE, texto refundido de
   consumidores, declarada como normativa general que no acredita
   por sí sola el procedimiento concreto.

## Verificación

- `node datos/validar.js` → OK estructural (datos v0.4.4).
- `node datos/validar.js --editorial --fecha=2026-12-30` → salida 1,
  6 errores: solo el bloqueo jurídico de las plantillas.
- `node pruebas/pruebas.js` → 241 comprobaciones (13 nuevas de fase A).
- `node pruebas/pruebas-render.js` y
  `node pruebas/pruebas-esquema-v043.js` → OK.

## Fase B pendiente

Revisión jurídica profesional con profesional identificado en
`revisor` e historial. Solo entonces podrán cambiar
`estadoRevision`/`revisor`. Hasta entonces, borradores bloqueados.
