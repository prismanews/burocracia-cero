"use strict";
/* Pruebas esquema-v043 (runner pegado, adaptado a las fichas reales).
   Ejecutar: node pruebas/pruebas-esquema-v043.js
   Adaptaciones respecto al borrador pegado, sin cambiar su intención:
   - CommonJS como el resto del proyecto (no ESM), sobre datos/esquema.js.
   - La ficha base es una real de datos.js: el ejemplo pegado no traía
     campos UI heredados (titulo, descripcion, certeza, advertencia…)
     ni el mínimo de 2 requisitos del contrato v0.4.3, y sin eso la
     estructura real no pasa. canalTramite null sí se admite. */
const assert = require("assert");
global.window = {};
require("../datos/datos.js");
const D = global.window.BC_DATOS;
const { evaluarFichaV043, esIsoDate } = require("../datos/esquema.js");

const FECHAS = { fechaLegalRef: "2026-12-30", fechaEditorialRef: "2026-12-30" };
const baseValida = JSON.parse(JSON.stringify(D.ayudas[0]));
const snapshotAntes = structuredClone(baseValida);

/* Fechas gregorianas imposibles y límites */
assert.equal(esIsoDate("2026-02-31"), false);
assert.equal(esIsoDate("2026-02-29"), false);
assert.equal(esIsoDate("2024-02-29"), true);

/* 1. Caso positivo, sin mutar la ficha */
const ok = evaluarFichaV043(baseValida, FECHAS);
assert.equal(ok.estados.estructuraValida, true);
assert.equal(ok.estados.vigenciaLegalEvaluada, true);
assert.equal(ok.estados.revisionEditorialVigente, true);
assert.equal(ok.estados.trazabilidadCompleta, true);
assert.equal(ok.estados.aprobadoPublicacion, true);
assert.deepEqual(baseValida, snapshotAntes);

/* 2. PENDIENTE_REVISION: estructuralmente válido, bloquea publicación */
const pendiente = evaluarFichaV043(
  { ...baseValida, responsableRevision: "PENDIENTE_REVISION" }, FECHAS);
assert.equal(pendiente.estados.estructuraValida, true);
assert.equal(pendiente.estados.trazabilidadCompleta, false);
assert.equal(pendiente.estados.aprobadoPublicacion, false);

/* 3. verificado:true sin fuenteUrl https falla estructura */
const reqSinUrl = evaluarFichaV043(
  { ...baseValida,
    requisitos: baseValida.requisitos.map((r, i) =>
      i ? r : { ...r, fuenteUrl: null, verificado: true }) }, FECHAS);
assert.equal(reqSinUrl.estados.estructuraValida, false);

/* 4. resultadoRevision "no_vigente" bloquea aunque estado sea "vigente" */
const noVigente = evaluarFichaV043(
  { ...baseValida, resultadoRevision: "no_vigente" }, FECHAS);
assert.equal(noVigente.estados.revisionEditorialVigente, false);
assert.equal(noVigente.estados.aprobadoPublicacion, false);

/* 5. proximaRevision vencida: revisión editorial, no caducidad legal.
   (Fechas de verificación anteriores, como exige el contrato real:
   proximaRevision no puede ser anterior a fechaVerificacion.) */
const revisionVencida = evaluarFichaV043(
  { ...baseValida, proximaRevision: "2026-12-01",
    fechaVerificacion: "2026-11-01", fechaRevisionEditorial: "2026-11-01" },
  FECHAS);
assert.equal(revisionVencida.estados.vigenciaLegalEvaluada, true);
assert.equal(revisionVencida.estados.revisionEditorialVigente, false);
assert.equal(revisionVencida.diagnostico.requiereRevisionEditorial, true);
assert.equal(revisionVencida.estados.aprobadoPublicacion, false);

/* Las 3 fichas reales publican a fecha de referencia */
for (const a of D.ayudas)
  assert.equal(evaluarFichaV043(a, FECHAS).estados.aprobadoPublicacion, true, a.id);

console.log("OK — Pruebas esquema-v043 superadas.");
