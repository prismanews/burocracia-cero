"use strict";
/* CLI del validador: node datos/validar.js [--fecha=AAAA-MM-DD] [--editorial]
   Código de salida 1 si hay errores; 0 si pasa. La fecha de referencia es
   inyectable para comprobar casos históricos/futuros sin depender de hoy. */
global.window = {};
require("./datos.js");
const D = global.window.BC_DATOS;
const esquema = require("./esquema.js");
const args = process.argv.slice(2);
const fechaArg = (args.find(a => a.startsWith("--fecha=")) || "").slice(8) || undefined;
const editorial = args.includes("--editorial");
if (fechaArg !== undefined && !esquema.esIsoDate(fechaArg)) {
  console.error("ERROR: --fecha debe ser una fecha real AAAA-MM-DD");
  process.exit(1);
}
const errores = editorial
  ? esquema.validarDatosEditorial(D, fechaArg)
  : esquema.validarDatos(D);
if (errores.length) {
  console.error((editorial ? "Editorial" : "Estructural") + ": " + errores.length + " error(es)");
  errores.forEach(e => console.error(" - " + e));
  process.exit(1);
}
console.log("OK — validación " + (editorial ? "editorial" : "estructural") +
  " superada (datos v" + D.version +
  (fechaArg ? ", fecha de referencia " + fechaArg : "") + ")");
