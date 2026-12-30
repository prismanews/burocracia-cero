# Inspección de las 6 plantillas — incidencias jurídicas, fuentes y bloqueos

Fecha: 2026-12-30 · Estado: **inspección editorial, no revisión jurídica profesional**
Datos inspeccionados: `datos/datos.js` (v0.4.3), validador `datos/esquema.js`

## Resultado del validador

`node datos/validar.js --editorial --fecha=2026-12-30` → salida 1, 6 errores,
uno por plantilla: «pendiente de revisión jurídica profesional: es borrador,
no modelo validado». Estructuralmente pasan; editorialmente **ninguna es
publicable como modelo validado**. Cambiar `estadoRevision`/`revisor` sin
revisión profesional sería falsear el registro: no hacerlo.

## Hallazgos comunes a las 6

1. **Exclusiones copiadas idénticas** en todas («plazo vencido o acto firme»,
   «hechos no acreditables»): no encajan en vuelo, fianza, baja ni consumo.
   Cada plantilla necesita exclusiones propias.
2. **Sin `fuenteUrl` ni alcance de fuente**: `normativa` es texto libre
   orientativo, sin enlace oficial comprobable ni fecha de comprobación,
   a diferencia de las fichas de ayuda v0.4.3.
3. **Ámbito genérico** («España (confirmar procedimiento concreto)») en todas:
   no distingue estatal/autonómico/municipal ni sector.
4. **Versión incoherente**: plantilla `version: 0.2.0` con historial `0.4.0`;
   `fechaRevision` 2026-12-30 sin revisor identificado (pendiente).
5. **Historial sin autor** y una sola entrada genérica.
6. Cuerpo sin dirección del destinatario, sin numeración de anexos, con
   lugar/fecha en blanco y firma sin identificación del medio de presentación.
   DNI pedido en todas sin justificar necesidad en cada caso (minimización).
7. Ninguna advierte de **prescripción** ni de vías posteriores (recurso,
   AESA, OMIC/arbitraje, juzgado) de forma específica y enlazada.

## Por plantilla

### 1. alegacion-multa — riesgo ALTO (plazos)
- Mezcla denuncia, propuesta y sanción firme; el escrito solo sirve en fase
  de alegaciones. Si ya hay resolución, toca recurso (reposición/alzada/
  contencioso), no alegaciones.
- No distingue tráfico de otras sanciones: en tráfico DGT indica 20 días
  naturales para alegar y pago reducido del 50 % con renuncia a alegar;
  otros procedimientos tienen plazos y efectos distintos.
- Campo `fechaHechos` pero no fecha de notificación, que es la que abre plazo.
- Pide «archivo o anulación» sin apartado de fundamentos ni identificación
  del conductor cuando proceda.
- Fuente a contrastar: DGT, «¿Cómo puedo recurrir una multa de Tráfico?»
  https://www-pr.dgt.es/es/tramites/2020/1123-Recurrir-multas.shtml
  (página antigua: reverificar en sede DGT actual antes de enlazar).

### 2. reclamacion-vuelo — riesgo MEDIO
- Mezcla retraso, cancelación y denegación de embarque en un solo texto sin
  pedir distancia, hora prevista/real de llegada ni aviso previo, datos que
  determinan compensación (250/400/600 €; retraso llegada ≥3 h; circunstancias
  extraordinarias). «La compensación que corresponda» traslada el cálculo al
  usuario sin guiarlo.
- Gastos y compensación se piden juntos sin separar atención/reembolso.
- No menciona paso posterior: reclamación previa a la aerolínea y, si no hay
  respuesta satisfactoria, resolución alternativa de litigios ante AESA
  (vuelos desde 02/06/2023); equipaje y daños quedan fuera de esa vía.
- Fuentes: AESA retrasos https://www.seguridadaerea.gob.es/es/node/259 ·
  AESA ADR https://sede.seguridadaerea.gob.es/sede-aesa/node/5626

### 3. fianza-alquiler — riesgo ALTO (afirmación de plazo)
- El cuerpo exige devolución «en el plazo de diez días»: la LAU art. 36.4
  no fija diez días; el saldo a restituir devenga interés legal transcurrido
  un mes desde la entrega de llaves sin restitución. El plazo de diez días
  es una exigencia del reclamante, no un plazo legal: debe decirse así o
  retirarse.
- Presupone «devolución íntegra» y «estado acreditado» sin campos para
  rentas/suministros pendientes, desperfectos ni garantías adicionales.
- No contempla depósito autonómico de la fianza ni reclamación de intereses.
- Fuente: LAU art. 36 (texto consolidado BOE; contrastar en boe.es antes de
  enlazar, no usar resúmenes de terceros como fuente).

### 4. baja-servicio — riesgo MEDIO
- Fecha de efectos elegida por el usuario sin advertir preaviso, permanencia
  o penalización pactada, ni que en telecomunicaciones hay reglas propias
  (plazo de baja, portabilidad) distintas de gimnasio/suscripción.
- Revocación de domiciliación redactada en el mismo escrito a la empresa:
  la orden de no adeudo se da al banco; mezclarlo puede confundir.
- Aviso correcto: revocar domiciliación no sustituye la baja.
- Fuente pendiente de fijar por sector (teleco: Oficina de Atención al
  Usuario de Telecomunicaciones; resto: normativa de consumidores/contrato).
  No enlazar hasta verificar página oficial vigente.

### 5. subsanacion — riesgo ALTO (plazos)
- Art. 68 Ley 39/2015: diez días hábiles con carácter general, ampliables
  en ciertos casos; no todo «requerimiento» es subsanación del art. 68
  (puede ser trámite de audiencia, aportación en instrucción, etc.).
- Aviso correcto sobre desistimiento, pero falta: previa resolución,
  cómputo desde notificación, registro válido y justificante.
- Pide «se tenga por subsanado» sin relacionar documentos con lo requerido
  punto por punto.
- Fuente: Ley 39/2015 art. 68 (BOE, texto consolidado; enlazar solo tras
  verificar URL oficial exacta).

### 6. reclamacion-consumo — riesgo MEDIO (excesiva genericidad)
- Tan genérica que no orienta: garantía legal de bienes, servicios,
  telecomunicaciones, energía y transporte tienen vías y plazos distintos;
  hojas de reclamaciones y respuesta de la empresa varían por comunidad
  autónoma; arbitraje de consumo no se menciona en el cuerpo.
- «Plazo razonable» sin concretar ni advertir prescripción.
- Petición abierta («qué pides») sin ejemplos guiados ni cuantificación.
- Fuente: normativa de consumidores + organismo sectorial/autonómico según
  caso; fijar por subcaso antes de enlazar.

## Bloqueos y orden recomendado

- **Bloqueo común**: revisión jurídica profesional pendiente. Hasta entonces:
  lenguaje de borrador, avisos visibles, nunca «listo para presentar».
- **Prioridad de corrección editorial** (sin esperar al jurista):
  1. Fianza: corregir/retirar el «plazo de diez días» como si fuera legal.
  2. Multa y subsanación: separar fases y pedir fecha de notificación.
  3. Exclusiones propias por plantilla; `fuenteUrl` oficial específica o
     marcador pendiente; ámbito real; versión/historial coherentes con autor.
  4. Vuelo: campos de distancia/horas y paso AESA. Consumo: subcasos.
- **No resolver a ciegas**: ninguna incidencia se cierra cambiando el estado;
  se cierra con fuente oficial contrastada y, para el fondo jurídico, con
  profesional identificado en `revisor` e historial.

*Inspección hecha el 2026-12-30 sobre el código real; las URLs citadas son
las devueltas por la búsqueda oficial de ese día y deben reverificarse
antes de incorporarlas a `datos.js`.*
