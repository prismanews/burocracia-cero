"use strict";
/* Pruebas de Burocracia Cero v0.6.1 — ejecutar: node pruebas/pruebas.js */
const assert = require("assert");
global.window = {};
require("../datos/datos.js");
const D = global.window.BC_DATOS;
const { analizar, extraerPlazos, sumarPlazo, fechaCivil, diasEntre, sugerirRespuesta, generarICS, textoCompartir, enlaceWhatsApp, estadoResultado, distincionResultado, tarjetaResumen, fichaOrientacion, privacidadModo, nombreModo, extraerFechaCarta, extraerEnlaceOficial, detenerVoz, limpiarCarta, detectarSensibles, limpiarTextoFoto, textoFotoUtil, OCR_FOTO, validarFotoArchivo, accionPrincipal, serializarCaso, deserializarCaso, selloGenerado, VERSION_BC, TEXTO_EJEMPLO_APREMIO, esTextoEjemplo } =
  require("../assets/app.js");

const iso = d => d && [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"),
  String(d.getDate()).padStart(2, "0")].join("-");
let n = 0;
const ok = (cond, msg) => { assert(cond, msg); n++; };

/* --- Plazos: meses con ajuste de fin de mes --- */
ok(iso(sumarPlazo("2026-01-31", { meses: 1, modalidad: "meses" })) === "2026-02-28",
  "31 ene + 1 mes = 28 feb, no marzo");
ok(iso(sumarPlazo("2024-01-31", { meses: 1, modalidad: "meses" })) === "2024-02-29",
  "31 ene + 1 mes en bisiesto = 29 feb");
ok(iso(sumarPlazo("2026-01-15", { meses: 1, modalidad: "meses" })) === "2026-02-15",
  "meses de fecha a fecha");
ok(iso(sumarPlazo("2026-03-31", { meses: 1, modalidad: "meses" })) === "2026-04-30",
  "31 mar + 1 mes = 30 abr");

/* --- Plazos: hábiles vs naturales vs sin modalidad --- */
const pHab = extraerPlazos("en el plazo de 10 días hábiles")[0];
ok(pHab.modalidad === "habiles" && pHab.etiquetaModalidad === "días hábiles", "detecta hábiles");
const pNat = extraerPlazos("en el plazo de 10 días naturales")[0];
ok(pNat.modalidad === "naturales" && pNat.etiquetaModalidad === "días naturales", "detecta naturales");
const pSin = extraerPlazos("en el plazo de 10 días")[0];
ok(pSin.modalidad === "no-especificado", "sin modalidad no se asume ninguna");
ok(extraerPlazos("plazo de diez días hábiles")[0].cantidad === 10, "números en letra");
/* Viernes 2026-12-25 (festivo, pero el cálculo no conoce festivos):
   1 hábil desde el jueves 24 = viernes 25; 1 natural igual.
   Desde viernes 25: 1 hábil = lunes 28; 1 natural = sábado 26. */
ok(iso(sumarPlazo("2026-12-25", { cantidad: 1, modalidad: "habiles" })) === "2026-12-28",
  "hábiles salta fin de semana");
ok(iso(sumarPlazo("2026-12-25", { cantidad: 1, modalidad: "naturales" })) === "2026-12-26",
  "naturales cuenta el sábado");
const rSin = analizar("Notificación. Tiene un plazo de 10 días para responder a este requerimiento administrativo.", "2026-12-21", "2026-12-21");
ok(rSin.plazos[0].limiteNaturales && rSin.plazos[0].limiteHabiles,
  "sin modalidad se calculan ambas interpretaciones");
ok(rSin.advertencias.some(a => a.includes("hábiles o naturales")), "avisa de modalidad desconocida");

/* --- Días restantes por fecha civil, sin efecto de la hora --- */
ok(diasEntre(new Date(2026, 11, 30, 23, 59), "2026-12-31") === 1, "hora tardía no resta un día");
ok(diasEntre(new Date(2026, 11, 30, 0, 1), "2026-12-31") === 1, "hora temprana no suma un día");
ok(iso(fechaCivil("2026-12-30")) === "2026-12-30", "fecha ISO se lee como civil local");
ok(fechaCivil("2026-02-31") === null, "fecha imposible rechazada");

/* --- Varios plazos: no se mezclan --- */
const ejemplo = "AGENCIA TRIBUTARIA. Providencia de apremio. Se le requiere para que en el plazo de 10 días hábiles efectúe el pago de 342,18 euros, advirtiéndole de que, en caso contrario, se procederá al embargo de sus bienes. Contra esta providencia podrá interponer recurso de reposición en el plazo de un mes.";
const r = analizar(ejemplo, "2026-12-21", "2026-12-21");
ok(r.plazos.length === 2, "detecta los dos plazos del ejemplo");
ok(r.tipoId === "apremio", "apremio manda sobre el embargo condicional");
const embargo = r.tiposDetectados.find(t => t.etiqueta === "Embargo");
ok(embargo && embargo.condicional === true, "embargo marcado como condicional");
ok(r.advertencias.some(a => a.includes("varios plazos")), "avisa de varios plazos");
ok(r.advertencias.some(a => a.includes("No tomes decisiones")), "aviso fuerte de no decidir solo con esto");
ok(r.certezaNivel !== "alta", "la certeza nunca se declara alta");

/* --- Embargo solo condicional no se presenta como efectivo --- */
const rCond = analizar("Ayuntamiento. Si no paga la multa, en caso contrario se procederá al embargo de su cuenta en el plazo de 15 días naturales.", "2026-12-21", "2026-12-21");
ok(rCond.nivel !== "rojo" || rCond.condicional, "embargo condicional no es rojo efectivo sin matiz");

/* --- Resolución favorable --- */
const rVerde = analizar("Seguridad Social. Resolución estimatoria: se concede la prestación solicitada.", null, "2026-12-21");
ok(rVerde.tipoId === "resolucion-estimatoria" && rVerde.nivel === "verde", "estimatoria en verde");
const rDes = analizar("Seguridad Social. Resolución desestimatoria: se desestima su solicitud.", null, "2026-12-21");
ok(rDes.tipoId === "resolucion-desestimatoria", "desestimatoria no se confunde con estimatoria");

/* --- Fuente de datos única y fichas completas --- */
ok(D.version === "0.7.12", "datos v0.7.12");
ok(D.plantillas.every(p => p.version && p.fechaRevision && p.estadoRevision && p.normativa),
  "cada plantilla lleva versión, fecha, estado de revisión y referencia");
ok(D.ayudas.every(a => a.estado !== "vigente" || (a.fuenteUrl && a.fechaVerificacion && a.proximaRevision)),
  "ayuda verificada exige fuente y fechas");
const fs = require("fs"), path = require("path");
ok(!fs.existsSync(path.join(__dirname, "..", "datos", "ayudas.json")), "sin ayudas.json duplicado");
ok(!fs.existsSync(path.join(__dirname, "..", "datos", "plantillas.json")), "sin plantillas.json duplicado");


/* --- v0.4.0 viralidad/producto --- */
ok(typeof r.siNo === "string" && r.siNo.length > 20, "resultado incluye qué pasa si no haces nada");
const ics = generarICS("2027-01-15", "Fecha límite orientativa: Providencia de apremio");
ok(ics.includes("BEGIN:VCALENDAR") && ics.includes("DTSTART;VALUE=DATE:20270115"), "ICS con fecha de todo el día");
ok(ics.includes("DTEND;VALUE=DATE:20270116") && ics.includes("TRIGGER:-P1D"), "ICS fin exclusivo y aviso día anterior");
ok(ics.includes("orientativo") && ics.includes("Confirma el plazo real"), "ICS declara que es orientativo");
ok(generarICS(null) === null && generarICS("no-es-fecha") === null, "ICS sin fecha válida no genera nada");
const compartir = textoCompartir("https://ejemplo.org/burocracia-cero/");
ok(compartir.includes("carta de la Administración") && compartir.includes("https://ejemplo.org"), "texto de compartir genérico con enlace");
ok(!compartir.includes("342") && !compartir.includes("apremio") && !compartir.includes("Hacienda"),
  "compartir nunca incluye carta, importe ni organismo");
ok(enlaceWhatsApp("https://ejemplo.org/").startsWith("https://wa.me/?text="), "enlace WhatsApp");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
ok(html.includes("¿Has recibido una carta que no entiendes?") && html.includes("Pega tu carta y te la explicamos en palabras sencillas") && html.includes("Explicar mi carta"), "v0.5: portada humana, un botón principal");
ok(html.includes('property="og:image" content="https://prismanews.github.io/burocracia-cero/image.png"') && html.includes('name="twitter:image" content="https://prismanews.github.io/burocracia-cero/image.png"') && !html.includes("burocracia-cero/og.png"), "Open Graph/Twitter con image.png absoluta de GitHub Pages");
ok(html.includes("Preparar un borrador") && html.includes("Ayudas que podrías pedir") && html.includes("Nuestros principios"), "v0.5: caminos en lenguaje de persona");
ok(html.includes('id="btn-contraste"') && html.includes('id="btn-letra"'), "letra grande y contraste alto");
ok(!html.includes("recorrido-fijo"), "v0.7.0: sin barra de pasos");
ok(fs.existsSync(path.join(__dirname, "..", "image.png")), "image.png existe (archivo servido, subido por Óscar)");
const app = fs.readFileSync(path.join(__dirname, "..", "assets", "app.js"), "utf8");
ok(app.includes("Qué puedes hacer ahora") && app.includes('"Tu carta"}, en palabras sencillas'), "v0.5: resultado en bloques humanos");
ok(app.includes("speechSynthesis"), "escuchar explicación");

/* --- v0.4.0 esquema/validador sin fecha fija, provider, principio rector --- */
const esquema = require("../datos/esquema.js");
ok(esquema.validarDatos(D).length === 0, "validador: datos reales sin errores");
/* Fecha de referencia explícita: la suite no depende del día en que se ejecute. */
const hoyISO = "2026-12-30";
const manana = "2026-12-31";
const ayer = "2026-12-29";
const base = {...D.ayudas[0], proximaRevision: manana, vigenciaHasta: null};
ok(esquema.ayudaVisible(base, hoyISO) === true, "ayuda vigente visible");
ok(esquema.ayudaVisible({...base, estado:"caducada"}, hoyISO) === false, "caducada no se muestra como vigente");
ok(esquema.ayudaVisible({...base, estado:"pendiente_revision"}, hoyISO) === false, "pendiente no se muestra");
ok(esquema.ayudaVisible({...base, vigenciaHasta: ayer}, hoyISO) === false, "vigencia vencida oculta");
ok(esquema.ayudaVisible({...base, proximaRevision: ayer}, hoyISO) === false, "sin reverificar a tiempo: caducidad editorial");
ok(esquema.validarAyuda({...base, fuenteUrl:"http://ejemplo.org"}).length > 0, "fuente no https rechazada");
ok(esquema.validarPlantilla({...D.plantillas[0], exclusiones: []}).length > 0, "plantilla sin exclusiones rechazada");
ok(esquema.validarPlantilla({...D.plantillas[0], cuerpo:"Hola {inventado}"}).length > 0, "hueco sin campo rechazado");
ok(D.plantillas.every(p => p.exclusiones.length && p.historial.length && p.ambito && p.revisor), "plantillas con trazabilidad completa");

/* --- v0.4.2 validador refinado: fecha inyectable, fechas reales,
       estructural ≠ editorial, tipos, vigente vencida excluida --- */
ok(esquema.esIsoDate("2026-02-28") && !esquema.esIsoDate("2026-02-31"), "fecha imposible 31 feb rechazada");
ok(!esquema.esIsoDate("2026-13-01") && !esquema.esIsoDate("2026-2-3") && !esquema.esIsoDate(20260203) && !esquema.esIsoDate(null), "fechas mal formadas/tipos rechazados");
ok(esquema.esIsoDate("2024-02-29") && !esquema.esIsoDate("2026-02-29"), "bisiesto real sí, no bisiesto no");
const ref = "2026-12-30";
const buena = {...D.ayudas[0]};
ok(esquema.validarAyudaEstructural(buena).length === 0, "ayuda real pasa estructural");
ok(esquema.condicionPublicacionAyuda(buena, ref).publicable === true, "ayuda real publicable en fecha de referencia");
ok(esquema.condicionPublicacionAyuda(buena, "2027-02-01").publicable === false, "misma ficha deja de ser publicable tras proximaRevision (fecha inyectada)");
const vencida = {...buena, vigenciaHasta: "2026-12-01"};
ok(esquema.validarAyudaEstructural(vencida).length === 0, "vigente vencida puede pasar estructural");
const condVencida = esquema.condicionPublicacionAyuda(vencida, ref);
ok(condVencida.publicable === false && condVencida.estadoCalculado === "caducada", "vigente vencida excluida, estado calculado caducada");
ok(vencida.estado === "vigente", "no se muta el estado almacenado");
ok(esquema.ayudaVisible(vencida, ref) === false && esquema.filtrarAyudasPublicables([buena, vencida], ref).length === 1, "filtro de publicables excluye vencida");
const sinRevision = {...buena, responsableRevision: null, fechaRevisionEditorial: null};
ok(esquema.validarAyudaEstructural(sinRevision).length === 0, "sin revisión editorial aún pasa estructural");
ok(esquema.condicionPublicacionAyuda(sinRevision, ref).publicable === false, "sin revisión editorial no se presenta verificada");
ok(esquema.condicionPublicacionAyuda({...buena, responsableRevision: "Pendiente de asignar"}, ref).publicable === false, "responsable pendiente no publica");
ok(esquema.validarAyudaEstructural([]).length > 0 && esquema.validarAyudaEstructural(null).length > 0, "array/null no son objeto ayuda");
ok(esquema.validarAyudaEstructural({...buena, id: 42}).length > 0, "id no texto rechazado");
ok(esquema.validarAyudaEstructural({...buena, requisitos: "texto suelto"}).length > 0, "requisitos debe ser lista");
ok(esquema.validarAyudaEstructural({...buena, requisitos: ["ok", "  "]}).length > 0, "requisitos con texto vacío rechazado");
ok(esquema.validarAyudaEstructural({...buena, fuenteUrl: "https://"}).length > 0, "URL https sin host rechazada");
ok(esquema.validarAyudaEstructural({...buena, fuenteUrl: "https://user:pass@ejemplo.org/"}).length > 0, "URL con credenciales rechazada");
ok(esquema.validarAyudaEstructural({...buena, ambitoNivel: "galactico"}).length > 0, "ambitoNivel fuera de enum rechazado");
ok(esquema.validarAyudaEstructural({...buena, vigenciaDesde: "2026-02-31"}).length > 0, "vigenciaDesde imposible rechazada");
ok(esquema.condicionPublicacionAyuda(buena, "2026-02-31").publicable === false, "fecha de referencia imposible no publica");
ok(esquema.validarPlantillaEstructural(D.plantillas[0]).length === 0, "plantilla real pasa estructural");
ok(esquema.validarPlantillaEditorial(D.plantillas[0], ref).some(m => m.includes("borrador")), "plantilla pendiente jurídica: borrador, no modelo validado");
ok(esquema.validarPlantillaEstructural({...D.plantillas[0], historial: [{version: "0.4.1", fecha: "2026-02-31", cambio: "x"}]}).length > 0, "historial con fecha imposible rechazado");
ok(esquema.validarPlantillaEstructural({...D.plantillas[0], campos: [["nombre"]]}).length > 0, "campos sin etiqueta rechazados");
ok(esquema.validarDatosEditorial(D, ref).every(m => m.startsWith("plantilla")), "editorial: ayudas reales publicables, solo plantillas pendientes");

/* --- v0.4.2 cuatro estados, fuente comprobada, revisiones no futuras --- */
const condBuena = esquema.condicionPublicacionAyuda(buena, ref);
ok(condBuena.estados.estructuraValida && condBuena.estados.vigentePorFechas &&
   condBuena.estados.editorialRevisado && condBuena.estados.aprobadoPublicacion,
   "cuatro estados en verdadero para ayuda real");
ok(condBuena.requiereRevision === false && condBuena.motivos.length === 0, "aprobada no requiere revisión");
ok(esquema.evaluarPublicacionAyuda(buena, ref).publicable === true, "alias evaluarPublicacionAyuda");
ok(D.ayudas.every(a => a.fuenteComprobada === true && a.fuenteRevisadaUrl === a.fuenteUrl &&
   a.resultadoRevision === "confirmada"), "fuente comprobada trazable en las 3 ayudas");
const condVenc = esquema.condicionPublicacionAyuda(vencida, ref);
ok(condVenc.estados.estructuraValida && !condVenc.estados.vigentePorFechas &&
   condVenc.estados.editorialRevisado && !condVenc.estados.aprobadoPublicacion,
   "vencida: estructura y editorial ok, vigencia y aprobación no");
const condSinRev = esquema.condicionPublicacionAyuda(sinRevision, ref);
ok(condSinRev.estados.estructuraValida && condSinRev.estados.vigentePorFechas &&
   !condSinRev.estados.editorialRevisado && !condSinRev.estados.aprobadoPublicacion,
   "sin revisión: no se colapsa en un booleano");
ok(esquema.condicionPublicacionAyuda({...buena, fuenteComprobada: false}, ref).estados.editorialRevisado === false,
   "fuenteComprobada=false no es editorial revisado");
ok(esquema.condicionPublicacionAyuda({...buena, fuenteRevisadaUrl: "https://ejemplo.org/otra"}, ref).publicable === false,
   "fuente revisada distinta de la publicada no publica");
ok(esquema.condicionPublicacionAyuda({...buena, fuenteRevisadaUrl: buena.fuenteUrl + "?"}, ref).publicable === false,
   "URL exacta: ni un carácter de diferencia (sin normalizar)");
ok(esquema.condicionPublicacionAyuda({...buena, resultadoRevision: "modificada"}, ref).publicable === false,
   "resultado modificada no publica hasta reconfirmar");
ok(esquema.condicionPublicacionAyuda({...buena, resultadoRevision: "no_vigente"}, ref).publicable === false,
   "resultado no_vigente no publica");
ok(esquema.validarAyudaEstructural({...buena, resultadoRevision: "inventado"}).length > 0,
   "resultadoRevision fuera de enum rechazado estructuralmente");
ok(esquema.validarAyudaEstructural({...buena, fuenteComprobada: "sí"}).length > 0,
   "fuenteComprobada no booleano rechazado");
ok(esquema.condicionPublicacionAyuda({...buena, fechaRevisionEditorial: "2027-01-15"}, ref)
     .motivos.some(m => m.includes("futura")), "revisión editorial futura rechazada");
ok(esquema.condicionPublicacionAyuda({...buena, fechaVerificacion: "2027-01-15"}, ref)
     .motivos.some(m => m.includes("futura")), "verificación futura rechazada");
ok(esquema.condicionPublicacionAyuda({...buena, fechaRevisionEditorial: "2027-01-15"}, ref)
     .estados.editorialRevisado === false, "revisión futura no cuenta como revisada");
ok(esquema.validarPlantillaEditorial({...D.plantillas[0], fechaRevision: "2027-01-15"}, ref)
     .some(m => m.includes("futura")), "plantilla con revisión futura rechazada");
ok(esquema.validarPlantillaEditorial({...D.plantillas[0],
     historial: [{version: "0.4.2", fecha: "2027-01-15", cambio: "x"}]}, ref)
     .some(m => m.includes("futura")), "historial con fecha futura rechazado");
ok(esquema.validarDatosEditorial({...D, fechaRevision: "2027-01-15"}, ref)
     .some(m => m.includes("futura")), "datos con fechaRevision futura rechazados");
ok(esquema.esIsoDate("0099-02-28") && !esquema.esIsoDate("0099-02-29"),
   "años 0-99 no se mapean a 1900-1999");
const condEstado = esquema.condicionPublicacionAyuda({...buena, estado: "pendiente_revision"}, ref);
ok(condEstado.estados.editorialRevisado && !condEstado.estados.aprobadoPublicacion && condEstado.requiereRevision,
   "estado almacenado pendiente bloquea aprobación aunque todo lo demás pase");
ok([condBuena, condVenc, condSinRev, condEstado].every(c =>
     c.requiereRevision === !c.estados.aprobadoPublicacion),
   "requiereRevision es exactamente la negación de aprobadoPublicacion");

/* --- v0.4.2 diagnóstico separado + adversas de los casos pegados --- */
ok(condBuena.diagnostico.estructura.length === 0 && condBuena.diagnostico.vigencia.length === 0 &&
   condBuena.diagnostico.editorial.length === 0 && condBuena.diagnostico.estado.length === 0,
   "diagnóstico vacío en ayuda aprobada");
ok(condVenc.diagnostico.vigencia.length > 0 && condVenc.diagnostico.editorial.length === 0 &&
   condVenc.diagnostico.estructura.length === 0, "vencida: el motivo cae solo en vigencia");
ok(condSinRev.diagnostico.editorial.length > 0 && condSinRev.diagnostico.vigencia.length === 0,
   "sin revisión: el motivo cae solo en editorial");
ok(condEstado.diagnostico.estado.length === 1 && condEstado.diagnostico.editorial.length === 0,
   "pendiente: el motivo cae solo en estado");
const condRota = esquema.condicionPublicacionAyuda({...buena, id: 42}, ref);
ok(condRota.diagnostico.estructura.length > 0 && !condRota.estados.estructuraValida &&
   condRota.motivos.some(m => m.startsWith("estructural:")), "rota: motivo en estructura y plano compatible");
ok(esquema.condicionPublicacionAyuda(null, ref).diagnostico.estructura.length > 0 &&
   esquema.condicionPublicacionAyuda([], ref).publicable === false, "null/array con diagnóstico, no excepción");
ok(esquema.condicionPublicacionAyuda(buena, "no-es-fecha").estados.estructuraValida === false,
   "fecha de referencia inválida: estructura no válida");
ok(esquema.condicionPublicacionAyuda({...buena, vigenciaDesde: "2027-01-01"}, ref)
     .estados.vigentePorFechas === false, "vigencia aún no iniciada no es vigente por fechas");
ok(esquema.condicionPublicacionAyuda({...buena, vigenciaHasta: ref}, ref).publicable === true,
   "borde: vigenciaHasta = fecha de referencia aún publica");
ok(esquema.condicionPublicacionAyuda({...buena, proximaRevision: ref}, ref).publicable === true,
   "borde: proximaRevision = fecha de referencia aún publica");
ok(esquema.condicionPublicacionAyuda({...buena, fechaRevisionEditorial: ref, fechaVerificacion: ref}, ref)
     .publicable === true, "borde: revisión hoy no es futura");
ok(esquema.condicionPublicacionAyuda({...buena, fuenteRevisadaUrl: null}, ref)
     .diagnostico.editorial.some(m => m.includes("exactamente")), "sin URL revisada: motivo editorial exacto");
ok(esquema.condicionPublicacionAyuda({...buena, resultadoRevision: null}, ref).publicable === false,
   "sin resultado de revisión no publica");
const condCad = esquema.condicionPublicacionAyuda({...buena, estado: "caducada"}, ref);
ok(condCad.estados.editorialRevisado && condCad.estados.vigentePorFechas &&
   !condCad.estados.aprobadoPublicacion && condCad.estadoCalculado === "caducada",
   "caducada almacenada bloquea aprobación aunque fechas y editorial pasen");
ok(esquema.condicionPublicacionAyuda({...buena, vigenciaDesde: "2026-12-01", vigenciaHasta: "2026-12-01"}, ref)
     .publicable === false, "vigencia de un día ya pasada no publica");

/* --- v0.4.3 contrato mínimo de ficha de ayuda --- */
ok(fs.existsSync(path.join(__dirname, "..", "datos", "CONTRATO-FICHA-AYUDA.md")), "contrato de ficha documentado");
ok(D.ayudas.every(a => esquema.TIPOS_AYUDA.includes(a.tipo) && a.canalTramite && a.historial.length >= 2),
  "cada ficha: tipo, canal e historial por ficha");
ok(D.ayudas.find(a => a.id === "servicios-sociales-fuenlabrada").tipo === "orientacion" &&
   D.ayudas.filter(a => a.tipo === "prestacion").length === 2, "orientación separada de prestación");
ok(!D.ayudas.some(a => a.organismo.includes(" / ")), "organismo sin canal mezclado");
ok(D.ayudas.every(a => a.requisitos.length >= 2), "requisitos itemizados, no una frase");
ok(D.ayudas.every(a => esquema.esResponsableIdentificable(a.responsableRevision)), "responsable identificable en fichas reales");
ok(!esquema.esResponsableIdentificable("Revisión editorial del proyecto") &&
   !esquema.esResponsableIdentificable("pendiente") && !esquema.esResponsableIdentificable("equipo"),
  "responsables genéricos rechazados");
const ficha = {...D.ayudas[0]};
ok(esquema.validarAyudaEstructural({...ficha, tipo: "ayuda"}).length > 0, "tipo no válido rechazado");
ok(esquema.validarAyudaEstructural({...ficha, canalTramite: ""}).length > 0, "sin canal rechazada");
ok(esquema.validarAyudaEstructural({...ficha, organismo: "MITECO / comercializadora"}).length > 0, "organismo con canal mezclado rechazado");
ok(esquema.validarAyudaEstructural({...ficha, requisitos: ["solo uno"]}).length > 0, "requisito único en frase rechazado");
ok(esquema.validarAyudaEstructural({...ficha, requisitos: ["a", "A"]}).length > 0, "requisitos duplicados rechazados");
ok(esquema.validarAyudaEstructural({...ficha, historial: []}).length > 0, "sin historial rechazada");
ok(esquema.validarAyudaEstructural({...ficha, historial: [{version:"0.4.3",fecha:"2026-12-30",cambio:"x",autor:"equipo"}]}).length > 0,
  "historial con autor genérico rechazado");
ok(esquema.condicionPublicacionAyuda({...ficha, responsableRevision: "Revisión editorial del proyecto"}, ref)
     .estados.editorialRevisado === false, "responsable genérico no pasa editorial");
ok(esquema.condicionPublicacionAyuda({...ficha, historial: [{version:"0.4.3",fecha:"2027-01-15",cambio:"x",autor:ficha.responsableRevision}]}, ref)
     .estados.editorialRevisado === false, "historial futuro no pasa editorial");
ok(D.ayudas.every(a => esquema.condicionPublicacionAyuda(a, ref).publicable), "las 3 fichas publicables a 2026-12-30");
ok(esquema.condicionPublicacionAyuda({...ficha, resultadoRevision:"pendiente_revision"}, ref).publicable===false,
  "resultadoRevision pendiente_revision bloquea publicación");
ok(esquema.condicionPublicacionAyuda({...ficha, resultadoRevision:"modificada"}, ref).publicable===false,
  "resultadoRevision modificada bloquea hasta reconfirmar");
ok(D.ayudas.every(a => a.vigenciaHasta === null && a.proximaRevision === "2027-01-26"),
  "vigencia legal no inventada; control editorial fechado");
const vistaSrc = fs.readFileSync(path.join(__dirname, "..", "assets", "vista.js"), "utf8");
ok(vistaSrc.includes("Información revisada: comprobado el") && fs.readFileSync(path.join(__dirname,"..","assets","render.js"),"utf8").includes("Dónde se pide o se entra"),
  "interfaz distingue vigencia legal de control editorial y muestra canal");

/* --- esquema-v043 integrado: 5 estados, PENDIENTE_REVISION,
       requisitos {texto,fuenteUrl,verificado}, historial v043 --- */
const FECHAS043 = { fechaLegalRef: ref, fechaEditorialRef: ref };
ok(D.ayudas.every(a => a.requisitos.every(r => r && typeof r === "object" &&
     r.texto && r.verificado === true && r.fuenteUrl === a.fuenteUrl)),
  "v043: requisitos reales como objetos verificados contra su fuente");
ok(D.ayudas.every(a => a.historial.every(h => h.resumen && h.referenciaAfectada && h.autor)),
  "v043: historial real con resumen y referenciaAfectada");
const snapshot043 = JSON.stringify(ficha);
const ev043 = esquema.evaluarFichaV043(ficha, FECHAS043);
ok(ev043.estados.estructuraValida && ev043.estados.vigenciaLegalEvaluada &&
   ev043.estados.revisionEditorialVigente && ev043.estados.trazabilidadCompleta &&
   ev043.estados.aprobadoPublicacion, "v043: cinco estados en verdadero en ficha real");
ok(JSON.stringify(ficha) === snapshot043, "v043: evaluar no muta la ficha original");
ok(esquema.validarEstructuraFichaV043(ficha).valida === true, "v043: wrapper estructural {valida,errores}");
ok(ev043.diagnostico.comparacionUrl === "estricta_literal" &&
   ev043.diagnostico.requiereCorreccionEstructura === false &&
   ev043.diagnostico.requiereCompletarDatos === false &&
   ev043.diagnostico.requiereRevisionEditorial === false, "v043: diagnóstico separado sin pendientes");
const pend043 = esquema.evaluarFichaV043({...ficha, responsableRevision: "PENDIENTE_REVISION"}, FECHAS043);
ok(pend043.estados.estructuraValida === true && pend043.estados.trazabilidadCompleta === false &&
   pend043.estados.aprobadoPublicacion === false, "v043: PENDIENTE_REVISION válido estructural, bloquea publicación");
ok(pend043.avisos.some(a => a.includes("PENDIENTE_REVISION")), "v043: aviso de marcador pendiente");
ok(esquema.evaluarFichaV043({...ficha, organismo: "PENDIENTE_REVISION"}, FECHAS043)
     .estados.aprobadoPublicacion === false, "v043: organismo pendiente bloquea");
ok(esquema.evaluarFichaV043({...ficha, requisitos: ficha.requisitos.map((r,i)=>i?r:{...r,texto:"PENDIENTE_REVISION"})}, FECHAS043)
     .estados.aprobadoPublicacion === false, "v043: requisito pendiente bloquea");
ok(esquema.evaluarFichaV043({...ficha, historial: [{fecha:ref,autor:"PENDIENTE_REVISION",resumen:"Alta",referenciaAfectada:"ficha"}]}, FECHAS043)
     .estados.aprobadoPublicacion === false, "v043: autor de historial pendiente bloquea");
const reqSinUrl043 = esquema.evaluarFichaV043(
  {...ficha, requisitos: ficha.requisitos.map((r,i)=>i?r:{...r,fuenteUrl:null})}, FECHAS043);
ok(reqSinUrl043.estados.estructuraValida === false, "v043: verificado:true sin fuenteUrl https falla estructura");
const reqNoVer043 = esquema.evaluarFichaV043(
  {...ficha, requisitos: ficha.requisitos.map((r,i)=>i?r:{...r,verificado:false,fuenteUrl:null})}, FECHAS043);
ok(reqNoVer043.estados.estructuraValida === true && reqNoVer043.estados.trazabilidadCompleta === false &&
   reqNoVer043.estados.aprobadoPublicacion === false, "v043: requisito no verificado no publica");
const noVig043 = esquema.evaluarFichaV043({...ficha, resultadoRevision: "no_vigente"}, FECHAS043);
ok(noVig043.estados.revisionEditorialVigente === false && noVig043.estados.aprobadoPublicacion === false &&
   ficha.estado === "vigente", "v043: no_vigente bloquea aunque estado almacenado sea vigente");
const revVenc043 = esquema.evaluarFichaV043({...ficha, proximaRevision: "2026-12-01", fechaVerificacion: "2026-11-01", fechaRevisionEditorial: "2026-11-01"}, FECHAS043);
ok(revVenc043.estados.vigenciaLegalEvaluada === true && revVenc043.estados.revisionEditorialVigente === false &&
   revVenc043.estados.vigentePorFechas === false && revVenc043.estadoCalculado === "necesita_revision",
  "v043: proximaRevision vencida es control editorial, no caducidad legal");
ok(revVenc043.avisos.some(a => a.includes("no implica caducidad legal")), "v043: aviso distingue control editorial de caducidad legal");
const legalVenc043 = esquema.evaluarFichaV043({...ficha, vigenciaHasta: "2026-12-01"}, FECHAS043);
ok(legalVenc043.estados.vigenciaLegalEvaluada === false && legalVenc043.estadoCalculado === "caducada",
  "v043: vigenciaHasta vencida sí es caducidad legal");
ok(esquema.evaluarFichaV043({...ficha, vigenciaDesde: "2027-06-01"},
     {fechaLegalRef: "2027-01-01", fechaEditorialRef: ref}).estados.vigenciaLegalEvaluada === false,
  "v043: fechaLegalRef inyectable separada de la editorial");
const legacy043 = esquema.evaluarFichaV043(
  {...ficha, requisitos: ficha.requisitos.map(r => r.texto)}, FECHAS043);
ok(legacy043.estados.estructuraValida === true && legacy043.estados.trazabilidadCompleta === false &&
   legacy043.estados.aprobadoPublicacion === false,
  "v043: requisitos legacy texto se leen pero no publican hasta migrar");
ok(esquema.evaluarFichaV043({...ficha, canalTramite: null}, FECHAS043).estados.estructuraValida === true,
  "v043: canalTramite null admitido como en el borrador");
ok(vistaSrc.includes("requisitoTexto") && fs.readFileSync(path.join(__dirname,"..","assets","render.js"),"utf8").includes("requisitosTextos"),
  "v043: vista extrae requisito.texto (y legacy), app solo pinta");

ok(esquema.validarAyudaEstructural({...ficha, certeza: ""}).length > 0 &&
   esquema.validarAyudaEstructural({...ficha, titulo: ""}).length > 0 &&
   esquema.validarAyudaEstructural({...ficha, advertencia: ""}).length > 0,
  "v043: campos UI heredados validados solo en esquema.js");
ok(app.includes("window.BC_ESQUEMA.ayudaVisible(a)") && !app.includes('a.estado==="vigente"'),
  "v043: app.js no duplica la decisión de publicación (sin fallback por estado)");
ok(html.indexOf("datos/datos.js") < html.indexOf("datos/esquema.js") &&
   html.indexOf("datos/esquema.js") < html.indexOf("assets/vista.js") &&
   html.indexOf("assets/vista.js") < html.indexOf("assets/app.js"),
  "v043: orden de carga modelo -> contrato -> vista -> pintado");

/* --- Modelo de vista: capas, inmutabilidad y fechas válidas --- */
const vista = require("../assets/vista.js");
const congelada = JSON.parse(JSON.stringify(ficha));
(function congela(o){ Object.freeze(o); Object.values(o).forEach(v=>{
  if (v && typeof v === "object") congela(v); }); })(congelada);
const snapCongelada = JSON.stringify(congelada);
const vFicha = vista.vistaAyuda(congelada);
ok(vFicha && vFicha.titulo === ficha.titulo && vFicha.tipoEtiqueta === "Prestación" &&
   vFicha.requisitosTextos.length === ficha.requisitos.length &&
   vFicha.requisitosTextos[0] === ficha.requisitos[0].texto, "vista: ficha real a etiquetas/textos");
ok(JSON.stringify(congelada) === snapCongelada, "vista: no muta la ficha (congelada en profundidad)");
vFicha.requisitosTextos.push("inventado"); vFicha.titulo = "inventado";
ok(JSON.stringify(congelada) === snapCongelada && ficha.titulo !== "inventado",
  "vista: mutar la vista no toca el modelo");
ok(vFicha.vigenciaEtiqueta.includes("no indica una fecha de fin") &&
   vFicha.controlEditorialEtiqueta.includes("2026-12-30") &&
   vFicha.controlEditorialEtiqueta.includes("2027-01-26"),
  "vista: vigencia legal null y control editorial fechado, separados");
ok(vista.vistaAyuda({...ficha, vigenciaHasta: "2027-12-31"}).vigenciaEtiqueta ===
   "La fuente oficial indica vigencia hasta el 2027-12-31", "vista: fecha legal válida se pinta");
ok(vista.vistaAyuda({...ficha, vigenciaHasta: "2027-02-31"}).vigenciaEtiqueta
     .includes("no indica una fecha de fin"), "vista: fecha imposible no se pinta como constatada");
ok(vista.vistaAyuda({...ficha, fechaVerificacion: "ayer", proximaRevision: null})
     .controlEditorialEtiqueta.includes("Información pendiente de revisión"),
  "vista: control editorial sin fechas válidas no inventa fechas");
ok(vista.vistaAyuda({...ficha, canalTramite: null}).canalTramite.includes("No consta"),
  "vista: canal null con etiqueta honesta");
ok(vista.vistaAyuda(null) === null && vista.vistaAyuda([]) === null, "vista: entrada no ficha -> null");
ok(vista.vistasAyudasPublicables(D.ayudas, ref).length === 3, "vista: 3 publicables a fecha de referencia");
ok(vista.vistasAyudasPublicables(D.ayudas, "2027-02-01").length === 0,
  "vista: tras proximaRevision, ninguna publicable (decide el contrato)");
ok(vista.vistasAyudasPublicables([{...ficha, responsableRevision: "PENDIENTE_REVISION"}], FECHAS043).length === 0,
  "vista: PENDIENTE_REVISION no llega a la vista publicable");
ok(app.includes("construirModeloVistaFicha(a)")&&app.includes("renderizarCatalogoPublico(modelos"), "vista: app pinta desde el modelo de vista");
n+=require("./pruebas-render.js")();

/* --- Contrato de claves esperadas + alcanceFuente (regresión) --- */
ok(esquema.CLAVES_HEREDADAS_OBLIGATORIAS.join() ===
   "titulo,descripcion,categoria,situacion,claves,advertencia",
  "claves: nivel heredado fijado");
ok(esquema.CLAVES_V043_OBLIGATORIAS.includes("alcanceFuente") &&
   esquema.CLAVES_CONDICIONADAS.includes("canalTramite") &&
   !esquema.CLAVES_FICHA_V043.includes("aprobadoPublicacion"),
  "claves: v043 + condicionadas; aprobadoPublicacion se calcula, no se almacena");
ok(D.ayudas.every(a =>
     esquema.CLAVES_HEREDADAS_OBLIGATORIAS.every(k => Object.hasOwn(a, k)) &&
     esquema.CLAVES_V043_OBLIGATORIAS.every(k => Object.hasOwn(a, k)) &&
     esquema.CLAVES_CONDICIONADAS.every(k => Object.hasOwn(a, k))),
  "claves: las 3 fichas reales cumplen los tres niveles");
ok(D.ayudas.every(a =>
     JSON.stringify(Object.keys(a).sort()) ===
     JSON.stringify([...esquema.CLAVES_FICHA_V043].sort())),
  "claves: inventario exacto de 28 claves por ficha, sin pérdidas ni añadidos silenciosos");
ok(D.ayudas.every(a => a.alcanceFuente === "ficha_o_requisito_especifico"),
  "alcanceFuente: las 3 fuentes reales son páginas específicas, no raíces");
const sinClave = {...ficha}; delete sinClave.claves;
const auditPerdida = esquema.auditarFusionFicha(ficha, sinClave);
ok(auditPerdida.okClaves === false && auditPerdida.faltanClaves.includes("claves") &&
   auditPerdida.clavesPerdidas.includes("claves"),
  "auditor: clave heredada perdida detectada (Object.hasOwn)");
const reordenada = {}; Object.keys(ficha).reverse().forEach(k => reordenada[k] = ficha[k]);
ok(esquema.auditarFusionFicha(ficha, reordenada).cambiosValor.length === 0,
  "auditor: comparación estable, el orden de propiedades no es un cambio");
const auditValor = esquema.auditarFusionFicha(ficha, {...ficha, titulo: "Otro"});
ok(auditValor.okClaves === true && auditValor.cambiosValor.length === 1 &&
   auditValor.cambiosValor[0].campo === "titulo",
  "auditor: diff de valores en segundo nivel");
ok(esquema.auditarFusionFicha(null, null).okClaves === false &&
   esquema.auditarFusionFicha(ficha, []).faltanClaves.length > 0,
  "auditor: entradas no objeto, evaluación controlada sin excepción");
const raiz = {...ficha, fuenteUrl: "https://www.seg-social.es/",
  fuenteRevisadaUrl: "https://www.seg-social.es/", alcanceFuente: "raiz_sitio",
  requisitos: ficha.requisitos.map(r => ({...r, fuenteUrl: "https://www.seg-social.es/"}))};
const evRaiz = esquema.evaluarFichaV043(raiz, FECHAS043);
ok(evRaiz.estados.estructuraValida === true &&
   evRaiz.estados.trazabilidadCompleta === false &&
   evRaiz.estados.aprobadoPublicacion === false &&
   evRaiz.motivos.some(m => m.includes("raíz de sitio")),
  "alcanceFuente: raíz coherente es estructural, pero no respalda requisitos ni publica");
ok(esquema.validarAyudaEstructural({...raiz, alcanceFuente: "ficha_o_requisito_especifico"})
     .some(x => x.includes("alcanceFuente incoherente")) &&
   esquema.validarAyudaEstructural({...ficha, alcanceFuente: "raiz_sitio"})
     .some(x => x.includes("alcanceFuente incoherente")) &&
   esquema.validarAyudaEstructural({...ficha, alcanceFuente: undefined}).length > 0,
  "alcanceFuente: incoherencia con la URL y ausencia rechazadas");

/* --- v0.4.4 fase A editorial de plantillas (bloqueo jurídico intacto) --- */
const PL = Object.fromEntries(D.plantillas.map(p => [p.id, p]));
ok(D.plantillas.length === 6 && D.plantillas.every(p =>
  p.version === "0.4.4" && p.historial[p.historial.length - 1].version === p.version &&
  p.historial.every(h => h.autor && h.resumen && h.referenciaAfectada)),
  "fase A: versión e historial coherentes con autor en las 6");
ok(D.plantillas.every(p => /pendiente de revisión jurídica/i.test(p.estadoRevision) &&
  /pendiente de revisión jurídica/i.test(p.revisor)),
  "fase A: las 6 siguen pendientes de revisión jurídica profesional");
ok(esquema.validarDatosEditorial(D, ref).length === 6 &&
  esquema.validarDatosEditorial(D, ref).every(m => m.startsWith("plantilla") && m.includes("borrador")),
  "fase A: editorial sigue bloqueando exactamente las 6 plantillas");
ok(new Set(D.plantillas.map(p => p.exclusiones.join("|"))).size === 6 &&
  D.plantillas.every(p => p.exclusiones.length >= 2 && p.viasPosteriores.length && p.subcasos.length),
  "fase A: exclusiones propias, vías posteriores y subcasos por plantilla");
ok(D.plantillas.every(p => p.fuenteComprobada === true && /^https:\/\//.test(p.fuenteUrl) &&
  p.fechaComprobacionFuente === "2026-12-30" && p.alcanceFuente && p.justificacionDni),
  "fase A: fuente oficial, alcance, fecha de comprobación y justificación DNI");
ok(!PL["fianza-alquiler"].cuerpo.includes("en el plazo de diez días") &&
  PL["fianza-alquiler"].cuerpo.includes("no lo presento como plazo legal") &&
  PL["fianza-alquiler"].normativa.includes("un mes desde la entrega de llaves"),
  "fianza: retirado el plazo legal de diez días; interés tras un mes");
ok(PL["alegacion-multa"].campos.some(c => c[0] === "fechaNotificacion") &&
  PL["alegacion-multa"].exclusiones.some(x => x.includes("resolución sancionadora")) &&
  PL["alegacion-multa"].normativa.includes("20 días naturales"),
  "multa: fase de alegaciones, fecha de notificación y descuento DGT");
ok(PL["subsanacion"].campos.some(c => c[0] === "relacion") &&
  PL["subsanacion"].exclusiones.some(x => x.includes("cualquier requerimiento")) &&
  PL["subsanacion"].normativa.includes("previa resolución"),
  "subsanación: alcance art. 68 acotado y relación punto por punto");
ok(["distancia","horaPrevista","horaReal","avisoPrevio","compensacion","reembolso","gastos"]
  .every(id => PL["reclamacion-vuelo"].campos.some(c => c[0] === id)) &&
  PL["reclamacion-vuelo"].viasPosteriores.some(x => x.includes("AESA")),
  "vuelo: distancia/horas/aviso y conceptos separados, vía AESA");
ok(!PL["baja-servicio"].cuerpo.includes("revocar cualquier autorización de domiciliación") &&
  PL["baja-servicio"].cuerpo.includes("no es una orden de revocación") &&
  PL["baja-servicio"].campos.some(c => c[0] === "permanencia"),
  "baja: separada de la revocación bancaria, con permanencia");
ok(!PL["reclamacion-consumo"].cuerpo.includes("plazo razonable") &&
  PL["reclamacion-consumo"].subcasos.length >= 5 &&
  PL["reclamacion-consumo"].campos.some(c => c[0] === "plazoSolicitado"),
  "consumo: subcasos y plazo concreto, sin «plazo razonable»");
ok(esquema.validarPlantillaEstructural({...PL["fianza-alquiler"], fuenteUrl: null}).length > 0 &&
  esquema.validarPlantillaEstructural({...PL["fianza-alquiler"], fuenteComprobada: false}).length > 0 &&
  esquema.validarPlantillaEditorial({...PL["fianza-alquiler"], fuenteComprobada: false,
    fuenteUrl: null, fechaComprobacionFuente: null}, ref)
    .some(m => m.includes("fuente oficial pendiente")),
  "validador: fuente comprobada sin URL/fecha rechazada; pendiente bloquea editorial");
ok(esquema.validarPlantillaEstructural({...PL["fianza-alquiler"], version: "0.2.0"}).length > 0 &&
  esquema.validarPlantillaEstructural({...PL["fianza-alquiler"],
    historial: [{version:"0.4.4",fecha:"2026-12-30",cambio:"x"}]}).length > 0,
  "validador: versión incoherente e historial sin autor rechazados");


const provider = require("../assets/provider.js");
ok(provider.PRINCIPIO.includes("nunca inventa derechos ni plazos"), "principio rector declarado");
ok(provider.SISTEMA.includes("no consta en el texto") && provider.SISTEMA.includes("fuente oficial"), "prompt IA con principio rector");
(async () => {
  const rules = provider.crearProveedor("rules");
  const rr = await rules.resumir(ejemplo, r);
  ok(rr.borradorAsistido === false && rr.texto.includes("Qué es"), "rules es el motor principal, no borrador asistido");
  let byokSinClave = false;
  try { await provider.crearProveedor("byok", {}).resumir(ejemplo, r); } catch(e) { byokSinClave = true; }
  ok(byokSinClave, "BYOK sin clave no envía nada");
  for (const ep of ["http://api.ejemplo.com/v1", "javascript:alert(1)",
      "https://user:pass@api.ejemplo.com/v1", "https://", "no-es-url", "//api.ejemplo.com/v1",
      "https://localhost/v1", "https://localhost:8443/v1", "https://api.local/v1",
      "https://sinpunto/v1", " https://api.ejemplo.com/v1", "https://api.ejemplo.com/v1 ",
      "https://api.ejemplo.com/v 1", "https://127.0.0.1/v1"]) {
    let rechazado = false;
    try { provider.crearProveedor("byok", {clave: "x", endpoint: ep}); } catch(e) { rechazado = true; }
    ok(rechazado, "endpoint BYOK rechazado: " + ep);
  }
  ok(provider.endpointSeguro("https://api.groq.com/openai/v1/chat/completions")
       .startsWith("https://api.groq.com/"), "endpoint BYOK https válido aceptado");
  for (const resp of [{ok:true,json:async()=>{throw new Error("no json")}},
      {ok:true,json:async()=>({})},{ok:true,json:async()=>({choices:[]})},
      {ok:true,json:async()=>({choices:[{message:{content:"  "}}]})},
      {ok:true,json:async()=>({choices:[{message:{content:42}}]})},
      {ok:false,status:500,json:async()=>({error:"detalle interno"})}]) {
    let rechazada=false;
    try { await provider.textoRespuestaByok(resp); } catch(e) { rechazada=!String(e.message).includes("detalle interno"); }
    ok(rechazada, "respuesta BYOK anómala rechazada sin volcar cuerpo");
  }
  ok(await provider.textoRespuestaByok({ok:true,json:async()=>({choices:[{message:{content:"Claro"}}]})})==="Claro",
     "respuesta BYOK válida aceptada");
  const truncada = await provider.respuestaByok({ok:true,json:async()=>(
    {choices:[{message:{content:"Explicación parcial"},finish_reason:"length"}]})});
  ok(truncada.texto==="Explicación parcial" && truncada.truncada===true &&
     truncada.finishReason==="length",
     "BYOK finish_reason length marcado truncada");
  const completa = await provider.respuestaByok({ok:true,json:async()=>(
    {choices:[{message:{content:"Explicación completa"},finish_reason:"stop"}]})});
  ok(completa.truncada===false && completa.finishReason==="stop",
     "BYOK finish_reason stop no truncada");
  const sinMotivo = await provider.respuestaByok({ok:true,json:async()=>(
    {choices:[{message:{content:"Sin motivo"}}]})});
  ok(sinMotivo.truncada===false && sinMotivo.finishReason===null,
     "BYOK sin finish_reason no inventa truncamiento");
  const appJs = require("fs").readFileSync(
    require("path").join(__dirname, "..", "assets", "app.js"), "utf8");
  ok(appJs.includes("r.truncada") && appJs.includes("Respuesta truncada") &&
     appJs.includes("no la tomes como explicación completa"),
     "UI avisa si la respuesta BYOK está truncada");
  /* Historial: reglas opcionales exactas del contrato. */
  const fichaHist = D.ayudas[0];
  const conHist = h => esquema.validarAyudaEstructural({...fichaHist, historial:[h]});
  ok(conHist({fecha:"2026-12-30",autor:"PENDIENTE_REVISION",cambio:"x"}).length===0,
     "historial: autor pendiente estructural, cambio sin resumen/referencia");
  ok(conHist({fecha:"2026-12-30",autor:fichaHist.responsableRevision,resumen:"x"}).length===0,
     "historial: resumen sin cambio/referencia/version");
  ok(conHist({fecha:"2026-12-30",autor:fichaHist.responsableRevision}).length>0 &&
     conHist({fecha:"2026-12-30",autor:fichaHist.responsableRevision,resumen:"x",referenciaAfectada:""}).length>0 &&
     conHist({fecha:"2026-12-30",autor:fichaHist.responsableRevision,resumen:"x",version:"v1"}).length>0,
     "historial: sin resumen/cambio, referencia vacía o versión mala rechazados");
  ok(conHist({fecha:"2026-12-30",autor:fichaHist.responsableRevision,cambio:"x",resumen:""}).length>0 &&
     conHist({fecha:"2026-12-30",autor:fichaHist.responsableRevision,resumen:"x",cambio:""}).length>0,
     "historial: resumen o cambio vacío presente rechazado aunque el otro valga");
  ok(esquema.validarAyudaEstructural({...fichaHist, historial:[
       {fecha:"2026-12-30",autor:fichaHist.responsableRevision,resumen:"a"},
       {fecha:"2026-12-29",autor:fichaHist.responsableRevision,resumen:"b"}]})
     .some(m => m.includes("cronológico")),
     "historial: fuera de orden cronológico rechazado");
  const histAntes = JSON.parse(JSON.stringify(fichaHist.historial));
  const fichaAmpliada = {...fichaHist, historial:[...fichaHist.historial,
    {fecha:"2026-12-30",autor:fichaHist.responsableRevision,resumen:"Entrada nueva"}]};
  ok(esquema.validarAyudaEstructural(fichaAmpliada).length===0 &&
     JSON.stringify(fichaHist.historial)===JSON.stringify(histAntes) &&
     JSON.stringify(fichaAmpliada.historial.slice(0,-1))===JSON.stringify(histAntes),
     "historial: añadir entrada no muta ni borra las anteriores");
  const plantillaSnap = JSON.stringify(D.plantillas[0]);
  esquema.validarPlantillaEditorial(D.plantillas[0], "2026-12-30");
  ok(JSON.stringify(D.plantillas[0])===plantillaSnap &&
     D.plantillas[0].estadoRevision.includes("Pendiente") &&
     D.plantillas[0].revisor.includes("Pendiente"),
     "historial/validación: no altera estadoRevision ni revisor de plantilla");
  let modoMalo = false;
  try { provider.crearProveedor("magia"); } catch(e) { modoMalo = true; }
  ok(modoMalo, "modo de proveedor no válido rechazado");
  ok(html.includes("Opciones avanzadas") && html.includes("No se envía a una IA en el modo básico"), "v0.5: IA tras puerta discreta, núcleo sin IA");
  ok(html.includes("datos/esquema.js") && html.includes("assets/provider.js"), "esquema y provider cargados");
  const fs2 = require("fs"), path2 = require("path");
  ok(fs2.existsSync(path2.join(__dirname, "..", "CONTRIBUTING.md")), "checklist PR presente");
  /* Cierre pre-beta: textos y coherencia con la publicación. */
  ok(!html.includes("sin publicar") && html.includes("Beta pública ciudadana"),
     "pre-beta: pie coherente con publicación");
  ok(!html.includes("qué plazo tienes") && !html.includes("en 10 segundos") &&
     !html.includes("Plantillas abiertas"),
     "pre-beta: promesas de plazo/tiempo rebajadas");
  ok(html.includes("Groq") && html.includes("Solo se envía si activas tu propia clave (BYOK)") &&
     !html.includes("la garantiza que el código es abierto"),
     "pre-beta: privacidad BYOK matizada y proveedor nombrado");
  ok(html.includes("CC BY-SA 4.0")&&html.includes("ovalero@gmail.com") &&
     html.includes("github.com/prismanews/burocracia-cero"),
     "pre-beta: repo enlazado, licencia decidida y contacto decidido");
  ok(html.includes("<noscript>") && html.includes('data-caso="bono-social"') &&
     html.includes("Escuchar explicación"),
     "pre-beta: noscript, casos accionables, escuchar presentación");
  ok(appJs.includes("Elige un escrito") && appJs.includes("clave-byok\").value=\"\"") &&
     appJs.includes('e.key==="Enter"'),
     "pre-beta: selector sin preselección, borrar todo, Enter en buscador");
  /* v0.5 humana: orden, plazo honesto, sellos, acciones */
  ok(html.indexOf('id="traductor"') < html.indexOf('id="escritos"') &&
     html.indexOf('id="traductor"') < html.indexOf("Otras opciones, sin prisa"),
     "v0.5: la carta manda, caminos secundarios después");
  ok(html.indexOf("BYOK") > html.indexOf('id="btn-traducir"') &&
     !html.slice(0, html.indexOf('id="traductor"')).includes("BYOK"),
     "v0.5: nada técnico antes del recorrido");
  ok(html.includes("Explicar mi carta") && html.includes("Probar con una carta de ejemplo") &&
     html.includes("Información pendiente de revisión") && html.includes("Consulta la fuente oficial"),
     "v0.5: verbos humanos y sellos precisos");
  const appJs2 = fs.readFileSync(path.join(__dirname,"..","assets","app.js"),"utf8");
  ok(appJs2.includes("La carta indica este plazo") &&
     appJs2.includes("No hemos encontrado un plazo claro") &&
     appJs2.includes("Conviene comprobarlo cuanto antes") &&
     !appJs2.includes("no corre prisa"),
     "v0.5: plazo sin falsa calma");
  ok(appJs2.includes("Copiar explicación en texto") && appJs2.includes("Guardar recordatorio del plazo") &&
     appJs2.includes("Ver de dónde sale esta información") &&
     appJs2.includes("no certifica el plazo"),
     "v0.5: acciones humanas y trazabilidad detrás");
  /* v0.5.1 dos pantallas: menos scroll, plazo visible, borrar separado */
  ok(html.includes('id="pantalla-entrada"') && html.includes('id="pantalla-resultado"') &&
     !html.includes("recorrido-fijo"),
     "v0.7.0: sin barra de pasos en primera pantalla");
  ok(html.indexOf("Sin contraseñas ni códigos. Si puedes, quita tu DNI.") > -1 &&
     html.indexOf("Sin contraseñas ni códigos. Si puedes, quita tu DNI.") < html.indexOf('id="carta"') &&
     html.includes("[DATO OMITIDO]"),
     "v0.7.0: aviso breve de seguridad antes de pegar, detalle en Más opciones");
  ok(html.includes('class="seccion-plegable" id="escritos"') &&
     html.includes('class="seccion-plegable" id="ayudas-seccion"') &&
     html.includes('class="seccion-plegable" id="privacidad"'),
     "v0.5.1: secciones secundarias plegadas");
  ok(appJs2.includes("mostrarPantalla(2)") && appJs2.includes("btn-volver") &&
     appJs2.includes("distincion-entendemos") && appJs2.includes("window.confirm"),
     "v0.5.1: resultado compacto, plazo visible, borrar con confirmación");
  ok(appJs2.indexOf("distincion-entendemos") < appJs2.indexOf("Qué conviene comprobar y dónde"),
     "v0.5.1: el plazo nunca va dentro de un desplegable");
  /* v0.5.2 tipografía coherente y ejemplo con destino claro */
  const css = fs.readFileSync(path.join(__dirname,"..","assets","estilo.css"),"utf8");
  ok(css.includes("v0.5.2: una sola escala tipográfica") && css.includes("body{font-size:18px") &&
     css.includes(".frase-principal{font-size:1.15em") && css.includes(".meta{font-size:.9em"),
     "v0.5.2: escala tipográfica única en em, letra grande escala todo");
  ok(appJs2.includes('abrirSeccion("ejemplo-seccion")') &&
     !html.includes("btn-ejemplo-hero") &&
     html.includes(">Ver el ejemplo explicado<"),
     "v0.5.2/v0.6.8: ejemplo sin enlaces secundarios que obliguen a buscarlo");
  ok(appJs2.includes('desplazarA(document.getElementById("pantalla-resultado")'),
     "v0.5.2: el resultado aterriza en el resultado, no arriba del todo");
  /* v0.5.3 respuesta sugerida automática: no elegir entre tipos */
  const sugReq = analizar("Ayuntamiento. Requerimiento de subsanación: se le requiere para que en el plazo de 10 días hábiles aporte la documentación que falta en su solicitud.", null, "2026-12-21");
  ok(sugReq.respuestaSugerida && sugReq.respuestaSugerida.plantillaId === "subsanacion",
     "v0.5.3: un requerimiento sugiere subsanación ya elegida");
  const sugMulta = analizar("Ayuntamiento. Boletín de denuncia por infracción de tráfico. Podrá formular alegaciones en el plazo de 20 días naturales o pagar con reducción.", null, "2026-12-21");
  ok(sugMulta.respuestaSugerida && sugMulta.respuestaSugerida.plantillaId === "alegacion-multa",
     "v0.5.3: una denuncia en alegaciones sugiere alegaciones a la multa");
  ok(analizar(ejemplo, "2026-12-21", "2026-12-21").respuestaSugerida === null,
     "v0.5.3: el apremio del ejemplo no sugiere un escrito al azar");
  ok(sugerirRespuesta("Resolución sancionadora por la que se impone una multa de 200 euros. Podrá interponer recurso de reposición en un mes.") === null,
     "v0.5.3: una sanción ya resuelta no sugiere alegaciones");
  ok(sugerirRespuesta("Su vuelo sufrió un retraso de cinco horas; la aerolínea no le ofreció asistencia.").plantillaId === "reclamacion-vuelo" &&
     sugerirRespuesta("Terminó el alquiler, entregué las llaves y no me devuelven la fianza de la vivienda.").plantillaId === "fianza-alquiler" &&
     sugerirRespuesta("Quiero dar de baja el servicio y que cesen los cobros de la operadora.").plantillaId === "baja-servicio" &&
     sugerirRespuesta("Me han hecho un cargo indebido; presento hoja de reclamaciones.").plantillaId === "reclamacion-consumo",
     "v0.5.3: vuelo, fianza, baja y consumo se sugieren por sus señales");
  ok(sugerirRespuesta("Seguridad Social. Resolución estimatoria: se concede la prestación solicitada.") === null &&
     sugerirRespuesta("Carta sin señales reconocibles sobre un asunto general de la oficina.") === null,
     "v0.5.3: sin encaje seguro no se sugiere nada");
  ok(D.plantillas.some(p => p.id === sugReq.respuestaSugerida.plantillaId) &&
     appJs2.includes("Tu respuesta, ya elegida para ti") &&
     appJs2.includes("Preparar este borrador") &&
     appJs2.includes("no tenemos un borrador que encaje con seguridad") &&
     appJs2.includes("abrirRespuestaSugerida") &&
     !appJs2.includes('id="enlace-respuesta"'),
     "v0.5.3: la interfaz propone el borrador y retira el enlace genérico");
  ok(html.includes("el tipo de escrito ya viene elegido para ti") &&
     html.includes("puedes cambiarlo si no encaja"),
     "v0.5.3: el generador avisa de que el tipo viene elegido y se puede cambiar");
  /* v0.5.7 jerarquía: campo primero, técnico plegado, lenguaje claro */
  const iTitulo=html.indexOf("¿Has recibido una carta que no entiendes?");
  const iFrase=html.indexOf("Pega tu carta y te la explicamos en palabras sencillas");
  const iCarta=html.indexOf('id="carta"');
  const iTecnico=html.indexOf("Opciones avanzadas");
  ok(iTitulo>-1 && iTitulo<iFrase && iFrase<iCarta && iCarta<iTecnico &&
     !html.slice(0,iCarta).includes("BYOK") && !html.slice(0,iCarta).includes("WebLLM"),
     "v0.5.7: título, frase y campo antes que lo técnico");
  ok(html.includes('<details class="detalle" id="funciones-avanzadas"><summary>Opciones avanzadas</summary>') &&
     !html.includes('id="funciones-avanzadas" open'),
     "v0.5.7: desplegable técnico cerrado por defecto");
  ok(html.indexOf('class="linea-confianza"')>html.indexOf('id="btn-traducir"') &&
     html.indexOf("Sin contraseñas ni códigos")<iCarta &&
     html.includes("[DATO OMITIDO]"),
     "v0.7.0: seguridad breve antes de pegar y línea legal tras el botón");
  ok(html.indexOf('id="ejemplo-seccion"')>html.indexOf('id="btn-traducir"') &&
     html.indexOf("providencia de apremio")>iCarta,
     "v0.5.7: ejemplo de apremio después del primer paso");
  ok(appJs2.includes("¿Y ahora qué hago?") && appJs2.includes("guarda la fecha") &&
     appJs2.includes("pide cita o llama al organismo") &&
     appJs2.includes("busca ayuda presencial") &&
     appJs2.includes("ahora-que-cierre"),
     "v0.5.7: cierre con acciones concretas, sin teléfonos inventados");
  ok(html.includes("la IA explica, nunca inventa derechos ni plazos ni sustituye a la fuente oficial"),
     "v0.5.7: principio rector literal");
  const datosJs=fs.readFileSync(path.join(__dirname,"..","datos","datos.js"),"utf8");
  ok(html.includes("BYOK significa usar tu propia clave") &&
     html.includes("Groq es la empresa configurada") &&
     html.includes("IA local significa inteligencia artificial en tu navegador") &&
     html.includes("WebLLM es el programa") && html.includes("esm.run, una página de descargas") &&
     datosJs.includes("tarifa regulada (PVPC, la tarifa oficial") &&
     datosJs.includes("el IPREM es el indicador oficial de ingresos"),
     "v0.5.7: siglas explicadas en superficie");
  ok(html.includes('id="resultado" aria-live="polite"') &&
     html.includes('<label class="etiqueta-carta" for="carta">') && html.includes('<label for="modo-ia">') &&
     html.includes('<label for="clave-byok">') && html.includes('<label for="plantilla">') &&
     html.includes('<label for="busca-ayuda">'),
     "v0.5.7: aria-live en resultados y labels en campos");
  ok(css.includes(":focus-visible") && css.includes("outline:3px") &&
     css.includes("prefers-reduced-motion") && css.includes("min-height:52px"),
     "v0.5.7: foco visible, botones grandes y reduced-motion");
  ok(html.includes('id="btn-parar-voz"') && appJs2.includes("btn-parar-voz-resultado") &&
     appJs2.includes("function pararVoz") && appJs2.includes("detenerVoz(window.speechSynthesis)"),
     "v0.5.7: voz alta iniciable, pausable y detenible");
  ok(html.includes("Hoy hay tres ayudas comprobadas") && html.includes("Una es local, de Fuenlabrada") &&
     html.includes("No es una lista completa") && html.includes("solo tras comprobar cada una"),
     "v0.5.7: catálogo honesto, tres ayudas y ampliación con reverificación");
  ok(!html.includes("El traductor por reglas es la vía principal") &&
     !html.includes("Límites del traductor") && html.includes("Límites de esta herramienta"),
     "v0.5.7: sin sujetos técnicos en superficie");
  /* v0.5.7 sobrio con golpe visual, sin fuentes de terceros */
  ok(css.includes("#FAF7F2") && css.includes("#1A1A1A") && css.includes("#1B4D3E") &&
     css.includes(".btn-grande{background:var(--color-action-dark)") &&
     css.includes("#2E7D32") && css.includes("#B45309") && css.includes("#B91C1C"),
     "v0.5.7: paleta papel, verde botella y naranja teja con AA documentado");
  ok(css.includes("Georgia,Charter") && css.includes("Atkinson Hyperlegible") &&
     !html.includes("fonts.googleapis") && !css.includes("fonts.googleapis") &&
     !html.includes("fonts.gstatic"),
     "v0.5.7: tipografía del sistema, sin descargar fuentes de terceros");
  ok(css.includes("body.letra-grande{font-size:23px}") && css.includes("line-height:1.6"),
     "v0.5.7: base 18px, letra grande 23px, interlineado 1.6");
  /* v0.5.7 impacto sobrio y viralidad honesta */
  ok(html.includes('id="carta-doblada"') && css.includes(".carta-doblada.desdoblada") &&
     appJs2.includes('classList.toggle("desdoblada"'),
     "v0.5.7: carta doblada SVG que se desdobla al pegar");
  const estApremio=estadoResultado(analizar(ejemplo,"2026-12-21","2026-12-21"));
  const estReq=estadoResultado(sugReq);
  const estOk=estadoResultado(analizar("Seguridad Social. Resolución estimatoria: se concede la prestación solicitada.","2026-12-21","2026-12-21"));
  ok(estApremio.titulo==="Esta carta es seria: busca ayuda presencial" && estReq.titulo==="Revisa el plazo" &&
     estOk.titulo==="Entendido" && estOk.frase.includes("No significa que no corra prisa"),
     "v0.5.7: semáforo de tres estados sin falsa calma");
  const tarjeta=tarjetaResumen(analizar(ejemplo,"2026-12-21","2026-12-21"));
  ok(tarjeta.texto.includes("Providencia de apremio") && !tarjeta.texto.includes("342") &&
     !tarjeta.texto.includes("AGENCIA") && tarjeta.texto.includes("Generado con Burocracia Cero v0.7.12") &&
     appJs2.includes("btn-imagen-tarjeta") && appJs2.includes("toBlob"),
     "v0.5.7: tarjeta compartible sin datos ni texto de la carta, imagen PNG por canvas");
  ok(compartir.includes("He usado Burocracia Cero para entender una carta de la Administración") &&
     compartir.includes("Puedes empezar sin enviar tus datos a ninguna IA") &&
     !compartir.includes("2 minutos"),
     "v0.5.7: compartir genérico y honesto, sin promesas");
  ok(html.includes("Ejemplos ficticios de prueba") && html.includes("No son casos reales") &&
     html.includes("Ejemplo ficticio: un requerimiento") && html.includes("Ejemplo ficticio: una ayuda para la luz"),
     "v0.5.7: ejemplos ficticios etiquetados, ningún caso real inventado");
  ok(!html.includes("🔊") && !appJs2.includes("🔊") && css.includes("border-radius:12px") &&
     css.includes("0 2px 8px rgba(0,0,0,0.06)") && css.includes("aparecer 200ms"),
     "v0.5.7: sin emojis en interfaz principal, radios y sombras sobrias, fade 200ms");
  ok(css.includes("--color-bg:#FAF7F2") && css.includes("--color-primary:#1B4D3E") &&
     css.includes("--color-action:#E4572E") && css.includes("--color-action-dark:#C2441F") &&
     css.includes("--font-size-base:1.125rem") && css.includes("--touch-target:44px") &&
     css.includes("prefers-color-scheme:dark") && css.includes("--transition-fast:0ms"),
     "v0.5.7: tokens exactos, dark mode y reduced-motion a 0ms");

  /* v0.5.7 cierre: fuentes honestas y contraste documentado */
  ok(html.includes("Fuentes del sistema, sin peticiones externas") &&
     html.includes("Usamos fuentes del sistema para no hacer peticiones externas; las originales se pueden autoalojar") &&
     html.includes("Fraunces y Atkinson se cargarían con font-display: swap") &&
     html.includes("Siempre con reserva del sistema si fallan") &&
     html.includes('href="CONTRAST.md"'),
     "v0.5.7: fuentes del sistema explicadas y enlace a CONTRAST.md en el desplegable técnico");
  const contrastMd=fs.readFileSync(path.join(__dirname,"..","CONTRAST.md"),"utf8");
  const luminancia=hex=>{const c=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255)
    .map(v=>v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4));
    return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2];};
  const ratio=(a,b)=>{const x=luminancia(a),y=luminancia(b);
    return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);};
  ok(ratio("#E4572E","#141816")>=3 && ratio("#E4572E","#1E2421")>=3 &&
     ratio("#F08A5D","#141816")>=3 && ratio("#F08A5D","#1E2421")>=3 &&
     ratio("#E4572E","#FAF7F2")>=3 && ratio("#E4572E","#FFFFFF")>=3,
     "v0.5.7: foco claro y oscuro supera 3:1 sobre fondo y superficie");
  ok(ratio("#F2EFE9","#141816")>=4.5 && ratio("#B8B2A7","#1E2421")>=4.5 &&
     ratio("#FFFFFF","#C2441F")>=4.5 && ratio("#FFFFFF","#E4572E")<4.5,
     "v0.5.7: texto oscuro AA y desviación del botón principal justificada");
  ok(contrastMd.includes("15,61:1") && contrastMd.includes("13,76:1") &&
     contrastMd.includes("foco #E4572E / fondo oscuro #141816 | 4,86:1") &&
     contrastMd.includes("foco oscuro actual #F08A5D / fondo | 7,25:1") &&
     contrastMd.includes("foco oscuro actual / superficie | 6,39:1"),
     "v0.5.7: CONTRAST.md reporta ratios oscuro y de foco por combinación");
  /* v0.5.7 compartir: marcador único de carta sintética fuera del payload */
  const marcador="MARCADOR-UNICO-98765";
  const cartaSintetica="AGENCIA TRIBUTARIA. Providencia de apremio "+marcador+
    ". Se le requiere para que en el plazo de 10 días hábiles efectúe el pago de 987,65 euros, "+
    "advirtiéndole de que, en caso contrario, se procederá al embargo de sus bienes.";
  const rMarcador=analizar(cartaSintetica,"2026-12-21","2026-12-21");
  const payloadCompartir=decodeURIComponent(enlaceWhatsApp("https://prismanews.github.io/burocracia-cero/").split("?text=")[1]);
  ok(!payloadCompartir.includes(marcador) && !payloadCompartir.includes("987") &&
     !payloadCompartir.includes(rMarcador.explicacion) && !payloadCompartir.includes(rMarcador.tipo) &&
     payloadCompartir===textoCompartir("https://prismanews.github.io/burocracia-cero/"),
     "v0.5.7: Compartir genérico no incluye carta, resumen, importe ni tipo detectado");
  const tarjetaMarcador=tarjetaResumen(rMarcador);
  ok(!tarjetaMarcador.texto.includes(marcador) && !tarjetaMarcador.texto.includes("987") &&
     !tarjetaMarcador.texto.includes(rMarcador.explicacion) && !tarjetaMarcador.texto.includes("AGENCIA"),
     "v0.5.7: tarjeta compartible tampoco incluye marcador, importe ni explicación");
  /* v0.5.7 foco visible y orden de teclado */
  const reglaFoco=css.slice(css.lastIndexOf("\na:focus-visible"));
  ok(["a:focus-visible","button:focus-visible","input:focus-visible","select:focus-visible",
      "textarea:focus-visible","summary:focus-visible"].every(sel=>reglaFoco.includes(sel)) &&
     reglaFoco.includes("outline:var(--focus-ring) solid var(--color-focus)") &&
     css.includes("--focus-ring:3px"),
     "v0.5.7: :focus-visible con anillo de 3px en todos los interactivos");
  ok(!/tabindex="[1-9]/.test(html) && !/tabindex="[1-9]/.test(appJs2),
     "v0.5.7: sin tabindex positivo, orden de teclado = orden del documento");
  /* v0.5.7 aria-live se actualiza al explicar */
  ok(html.includes('id="resultado" aria-live="polite"') &&
     appJs2.includes('$("resultado").innerHTML=') &&
     appJs2.indexOf('$("resultado").innerHTML=')<appJs2.lastIndexOf("mostrarPantalla(2)") &&
     appJs2.includes('id="resultado-titulo"') && appJs2.includes('focus:$("resultado-titulo")'),
     "v0.5.7: aria-live polite en resultados, se rellena al explicar y el foco va al título");
  /* v0.5.7 Parar voz detiene la síntesis (simulada) */
  let cancelaciones=0;
  const sintesisFalsa={speaking:true,paused:false,cancel(){cancelaciones++;this.speaking=false;}};
  ok(detenerVoz(sintesisFalsa)===true && cancelaciones===1 && sintesisFalsa.speaking===false &&
     detenerVoz(null)===false && detenerVoz({})===false &&
     appJs2.includes("detenerVoz(window.speechSynthesis)") &&
     appJs2.includes('$("btn-parar-voz").addEventListener("click",pararVoz)') &&
     appJs2.includes('$("btn-parar-voz-resultado").addEventListener("click",pararVoz)'),
     "v0.5.7: Parar voz llama a cancel() y restaura el estado (síntesis simulada)");
  /* v0.5.7 imagen para compartir regenerada 1200x630; servida como image.png */
  const og=fs.readFileSync(path.join(__dirname,"..","image.png"));
  ok(og.readUInt32BE(16)===1200 && og.readUInt32BE(20)===630 &&
     og.subarray(1,4).toString()==="PNG",
     "v0.5.7: image.png es PNG de 1200x630 servido en GitHub Pages");

  /* v0.6.0 bloque 1: limpiar carta sin tocar fechas de plazo */
  const sucia="DNI 12345678Z, NIE X1234567L, tel 612 34 56 78, correo a@b.es, "+
    "IBAN ES12 3456 7890 1234 5678 9012, expediente ABC/2026/001234, "+
    "fecha de nacimiento 03/04/1980, carta de 12/03/2026, plazo 10 días, 342,18 euros";
  const limpia=limpiarCarta(sucia);
  ok(!limpia.texto.includes("12345678Z")&&!limpia.texto.includes("X1234567L")&&
     !limpia.texto.includes("612")&&!limpia.texto.includes("a@b.es")&&
     !limpia.texto.includes("ES12")&&!limpia.texto.includes("ABC/2026")&&
     !limpia.texto.includes("03/04/1980")&&limpia.texto.includes("12/03/2026")&&
     limpia.texto.includes("10 días")&&limpia.texto.includes("342,18")&&
     limpia.total>=7,"v0.6.0: Limpiar oculta DNI/NIE/IBAN/teléfono/correo/expediente/nacimiento y conserva fecha y plazo");
  ok(detectarSensibles(sucia).total===limpia.total&&detectarSensibles("plazo de 10 días hábiles").total===0,
     "v0.6.0: chequeo suave detecta sensibles sin falsos positivos de plazo");
  /* v0.6.0 bloque 1: guardar caso solo serializa, recuperar valida */
  const caso=deserializarCaso(serializarCaso({carta:"Mi carta",fechaNotificacion:"2026-12-21",
    plantillaId:"subsanacion",campos:{organismo:"Ayuntamiento"},documento:"Borrador"}));
  ok(caso.carta==="Mi carta"&&caso.campos.organismo==="Ayuntamiento"&&
     deserializarCaso("no json")===null&&deserializarCaso("{}")===null,
     "v0.6.0: caso guardado se serializa y recupera; basura se rechaza");
  ok(html.includes("Guardar en mi móvil")&&html.includes("Borrar mi carta y lo guardado")&&
     html.includes("Se guarda solo en tu navegador; si borras datos del navegador, se pierde")&&
     appJs2.includes("localStorage.setItem(CLAVE_CASO")&&
     appJs2.includes("localStorage.removeItem(CLAVE_CASO)")&&
     appJs2.includes("recuperarCaso()")&&!appJs2.includes("setInterval"),
     "v0.6.0: guardar visible y expreso, recuperar al volver, borrar elimina; sin autoguardado");
  ok(html.includes("Ocultar mis datos personales")&&html.includes("Deshacer: mostrar mis datos otra vez")&&
     html.includes("Probar con una carta de ejemplo")&&
     appJs2.includes("avisoSensiblesResultado")&&!appJs2.includes("Seguir sin limpiar")&&
     appJs2.includes("Leyendo tu carta…")&&appJs2.includes("btn-deshacer-borrar"),
     "v0.6.0: limpiar con deshacer, ejemplo botón, aviso suave no bloqueante y Leyendo tu carta");
  /* v0.6.0 bloque 2: pasos, camino único, tres bloques, acción principal */
  ok(!html.includes('id="recorrido"')&&html.includes("Pega aquí tu carta"),
     "v0.7.0: sin barra de pasos, una cosa por pantalla");
  ok(html.includes("Otras opciones, sin prisa")&&html.includes("El camino principal es tu carta")&&
     appJs2.includes("Ver ayudas para comprobar")&&appJs2.includes("btn-ver-ayudas-resultado"),
     "v0.6.0: camino principal único; respuesta y ayudas desde el resultado, resto secundario");
  ok(appJs2.includes("Lo que dice tu carta")&&appJs2.includes("Lo que entendemos")&&
     appJs2.includes("Qué te piden:")&&appJs2.includes("Qué plazo tienes:")&&
     appJs2.includes("Con tan poco texto no podemos explicarla bien"),
     "v0.6.8: resultado distingue dice/entendemos con salida segura");
  const rRiesgo=analizar("Providencia de apremio, pague en 10 días hábiles","2026-12-21","2026-12-21");
  const rCalma=analizar("Resolución estimatoria, se concede la prestación","2026-12-21","2026-12-21");
  ok(accionPrincipal(rRiesgo).clave==="ayuda-presencial"&&
     accionPrincipal({...rCalma,fechaLimite:new Date(2027,0,20),diasRestantes:30}).clave==="guardar-fecha"&&
     appJs2.includes("accion-principal"),
     "v0.6.0: una acción principal; riesgo = ayuda presencial cuanto antes");
  ok(appJs2.includes("Prueba a pegar el párrafo donde te piden algo")&&
     appJs2.includes("busca ayuda presencial"),
     "v0.6.0: errores explican y dan salida");
  /* v0.6.0 bloque 3: cognitiva */
  ok(appJs2.includes("Escuchar despacio")&&appJs2.includes("hablarDespacio(bloquesParaEscuchar)")&&
     appJs2.includes("u.rate=0.85")&&html.includes('id="btn-ayuda-carta"')&&
     html.includes("expedientes (el número de tu trámite)")&&
     html.includes("providencia de apremio</strong> (orden de cobro forzoso)"),
     "v0.6.0: lectura despacio por bloques, ayuda ? y vocabulario explicado");
  /* v0.6.0 bloque 4: mapa, tipos honestos, cita genérica, sello */
  const mapa=fs.readFileSync(path.join(__dirname,"..","mapa.html"),"utf8");
  const tipos=fs.readFileSync(path.join(__dirname,"..","TIPOS-CARTA.md"),"utf8");
  ok(!mapa.includes("<script")&&mapa.includes("Mapa de la burocracia")&&
     mapa.includes("reconoce 12 tipos")&&html.includes('href="mapa.html"')&&
     tipos.includes("pendiente de revisión")&&tipos.includes("Cubiertos hoy (12"),
     "v0.6.0: mapa estático sin JS y tipos contados solo los cubiertos hoy");
  ok(html.includes("Cómo pedir cita en Servicios Sociales de tu ayuntamiento")&&
     html.includes("No hay una única web para toda España")&&
     selloGenerado("2026-12-30").includes("Generado con Burocracia Cero v"+VERSION_BC)&&
     tarjetaResumen(rRiesgo).texto.includes("Orientativo"),
     "v0.6.0: cita genérica sin inventar y sello versión+fecha+orientativo");
  /* v0.6.1: contacto y licencia decididos por Óscar */
  const mailtoContacto="mailto:ovalero@gmail.com?subject=Burocracia%20Cero%3A%20error%20o%20mejora";
  ok(html.includes("Código")&&html.includes("CC BY-SA 4.0")&&
     html.includes('href="LICENSE"')&&html.includes('href="LICENSE-TEXTOS.md"')&&
     !html.includes("Licencia: pendiente")&&
     html.includes("La licencia no valida las plantillas")&&
     html.includes("Cómo contribuir")&&
     html.includes("¿Ves un error?")&&html.includes(mailtoContacto)&&
     html.includes(">ovalero@gmail.com</a>")&&
     !html.includes("cuando haya contacto")&&!html.includes("Contacto: pendiente")&&
     html.includes("No envíes cartas con datos personales")&&
     html.includes("Beta pública ciudadana v0.7.12")&&
     html.includes("assets/estilo.css?v=0.7.12")&&html.includes("assets/app.js?v=0.7.12")&&
     mapa.includes(mailtoContacto)&&mapa.includes("Beta pública v0.7.12"),
     "v0.6.1: contacto ovalero@gmail.com y doble licencia MIT/CC BY-SA visibles, assets versionados");
  const lic=fs.readFileSync(path.join(__dirname,"..","LICENSE"),"utf8");
  const licTextos=fs.readFileSync(path.join(__dirname,"..","LICENSE-TEXTOS.md"),"utf8");
  ok(lic.includes("MIT License")&&lic.includes("Óscar Valero Romero")&&
     licTextos.includes("CC BY-SA 4.0")&&licTextos.includes("borradores pendientes de")&&
     mapa.includes("CC BY-SA 4.0")&&!mapa.includes("Licencia: pendiente"),
     "v0.6.1: LICENSE MIT y LICENSE-TEXTOS CC BY-SA sin validar plantillas");
  /* v0.6.2: pie legible en claro y oscuro (fallo iPhone de Óscar) */
  const cssPie=fs.readFileSync(path.join(__dirname,"..","assets","estilo.css"),"utf8");
  ok(cssPie.includes("--color-on-primary-dark:#FAF7F2")&&
     cssPie.includes("--color-on-primary-dark:#F2EFE9")&&
     cssPie.includes("footer{background:var(--color-primary-dark);color:var(--color-on-primary-dark)}")&&
     !cssPie.includes("footer{background:var(--color-primary-dark);color:var(--color-bg)}")&&
     ratio("#FAF7F2","#123529")>=4.5&&ratio("#FDBA74","#123529")>=4.5&&
     ratio("#F2EFE9","#0E2019")>=4.5&&ratio("#FDBA74","#0E2019")>=4.5,
     "v0.6.2: texto y enlaces del pie AA en claro y oscuro, sin color de fondo como texto");
  ok(cssPie.includes(".camino{color:var(--color-text)}")&&
     cssPie.includes("pre.documento{background:var(--color-surface);color:var(--color-text)")&&
     ratio("#F2EFE9","#3A423E")>=4.5&&ratio("#141816","#7FB69E")>=4.5&&
     ratio("#141816","#81C784")>=4.5,
     "v0.6.2: auditoría oscuro, tarjetas/documento/pasos sin texto oscuro sobre oscuro");
  /* v0.6.3: carta seria no es herramienta insegura; ejemplo etiquetado */
  ok(estApremio.frase.includes("cobro forzoso")&&estApremio.frase.includes("puede acabar en embargo")&&
     !estApremio.frase.includes("no tenemos un borrador seguro")&&
     !estApremio.titulo.startsWith("Busca ayuda"),
     "v0.6.3: semáforo rojo del apremio habla del riesgo de la carta, no de duda de la herramienta");
  const estSinBorrador=estadoResultado({nivel:"ambar",tipoId:"citacion",respuestaSugerida:null});
  ok(estSinBorrador.titulo==="Revisa el plazo"&&estSinBorrador.clave!=="ayuda"&&
     estSinBorrador.frase.includes("no ofrecemos un borrador seguro"),
     "v0.7.1: sin borrador seguro no es rojo enorme, se explica con calma");
  ok(esTextoEjemplo(TEXTO_EJEMPLO_APREMIO)&&esTextoEjemplo("Ejemplo ficticio. Ayuntamiento.")&&
     !esTextoEjemplo("Mi carta de Hacienda de verdad")&&
     appJs2.includes("Esto es un ejemplo de prueba")&&
     appJs2.includes("No es tu carta ni un caso real")&&
     appJs2.includes('esEjemplo?"Este ejemplo":"Tu carta"')&&
     appJs2.includes("resultadoEsEjemplo=true")&&
     appJs2.includes("resultadoEsEjemplo=false"),
     "v0.6.3: resultado del ejemplo etiquetado visible y se limpia al editar a mano");
  /* v0.6.3: títulos AA y pasos sin recorte en 390px/letra grande */
  const css63=cssPie.slice(cssPie.indexOf("/* v0.6.3"));
  ok(css63.includes(".resultado-simple h3")&&css63.includes("color:var(--color-primary)")&&
     ratio("#1B4D3E","#FFFFFF")>=4.5&&ratio("#7FB69E","#1E2421")>=4.5&&
     ratio("#5d2113","#1E2421")<4.5&&
     !appJs2.includes('style="color:#7a2e1d"'),
     "v0.6.3: título del resultado y similares con token primario AA en claro y oscuro");
  ok(css63.includes("grid-template-columns:repeat(3,minmax(0,1fr))")&&
     css63.includes("overflow:visible")&&css63.includes("white-space:normal")&&
     css63.includes("min-width:0"),
     "v0.6.3: barra de pasos en rejilla de tres columnas, cabe sin recorte ni scroll lateral");

  /* v0.6.4: ficha de orientación ciudadana imprimible */
  const cartaConMarcador="AGENCIA TRIBUTARIA. Providencia de apremio a MARCADOR-UNICO-98765 con DNI 12345678Z. Pague 342,18 euros en el plazo de 10 días hábiles o se procederá al embargo.";
  const ficha=fichaOrientacion(analizar(cartaConMarcador,null,"2026-12-30"),{fecha:"2026-12-30"});
  ok(ficha.secciones.length===6&&
     ficha.texto.includes("BUROCRACIA CERO")&&ficha.texto.includes("Mi carta, explicada")&&
     ficha.texto.includes("Ficha de orientación ciudadana")&&ficha.texto.includes("No es asesoramiento jurídico")&&
     ficha.texto.includes("1. ¿Qué significa esta carta?")&&ficha.texto.includes("2. ¿Qué me están pidiendo?")&&
     ficha.texto.includes("3. ¿Qué debo hacer ahora?")&&ficha.texto.includes("4. ¿Hay un plazo?")&&
     ficha.texto.includes("5. ¿Qué debo verificar?")&&ficha.texto.includes("6. ¿Dónde puedo comprobarlo?")&&
     ficha.texto.includes("Información orientativa. La carta original y el organismo competente siguen siendo la referencia.")&&
     ficha.texto.includes("la IA explica, nunca inventa derechos ni plazos ni sustituye a la fuente oficial"),
     "v0.6.4: ficha con encabezado, seis secciones fijas y pie honesto");
  ok(!ficha.texto.includes("MARCADOR-UNICO-98765")&&!ficha.texto.includes("12345678Z")&&
     !ficha.texto.includes("342,18")&&!ficha.texto.includes(cartaConMarcador)&&
     ficha.texto.includes("no lo incluimos en esta ficha"),
     "v0.6.4: ficha sin texto original, marcador personal, DNI ni importe");
  ok(ficha.texto.includes("10 días hábiles")&&ficha.texto.includes("Sale de la frase de plazo de tu carta")&&
     ficha.texto.includes("no calculamos un día límite")&&
     !ficha.texto.includes("caso resuelto")&&!/fiabilidad:?\s*\d/i.test(ficha.texto),
     "v0.6.4: plazo con procedencia y cómputo a comprobar, sin inventar día límite ni puntuación");
  const fichaEjemplo=fichaOrientacion(analizar(TEXTO_EJEMPLO_APREMIO,null,"2026-12-30"),{esEjemplo:true,fecha:"2026-12-30"});
  ok(fichaEjemplo.texto.includes("Ejemplo de prueba, no es tu carta")&&
     appJs2.includes("Llevarme la explicación impresa")&&appJs2.includes('id="btn-ficha"'),
     "v0.6.4: ficha del ejemplo etiquetada y botón claro en el resultado");
  const cssFicha=fs.readFileSync(path.join(__dirname,"..","assets","estilo.css"),"utf8");
  ok(html.includes('id="ficha-imprimible"')&&
     cssFicha.includes("body.imprimir-ficha>*{display:none!important}")&&
     cssFicha.includes("body.imprimir-ficha #ficha-imprimible{display:block!important}")&&
     cssFicha.includes(".ficha-papel{color:#000;background:#fff;font-size:13pt")&&
     appJs2.includes('document.body.classList.add("imprimir-ficha")')&&
     appJs2.includes('document.body.classList.remove("imprimir-ficha","imprimir-borrador")'),
     "v0.6.4: impresión solo de la ficha, letra grande y blanco y negro");

  /* v0.6.5: impresión nativa, ausencia adaptada y contexto mínimo */
  ok(appJs2.includes("window.print()")&&cssFicha.includes("@media print")&&
     cssFicha.includes("@page{size:A4;margin:18mm 16mm}")&&
     cssFicha.includes("body.imprimir-ficha button,body.imprimir-ficha nav")&&
     !/jspdf|html2pdf|pdfmake/i.test(appJs2+html),
     "v0.6.5: impresión nativa A4 con márgenes, sin librerías PDF ni botones/navegación en papel");
  const fichaSin=fichaOrientacion(analizar("Carta rara sin organismo, sin plazo y sin enlace. Fecha de nacimiento: 3 de mayo de 1980. Notificada el 20 de diciembre de 2026.",null,"2026-12-30"),{fecha:"2026-12-30"});
  ok(fichaSin.contexto[0].startsWith("No consta en lo que has pegado:")&&
     fichaSin.contexto[1]==="Catálogo consultado: v"+VERSION_BC+" · Ficha generada: 30 de diciembre de 2026"&&
     fichaSin.secciones[3].texto.includes("No consta un plazo en lo pegado")&&
     !fichaSin.texto.includes("no identificado en el texto analizado")&&
     fichaSin.secciones.every(x=>x.texto.trim().length>0)&&
     !/hash|sha-?256/i.test(fichaSin.texto),
     "v0.7.1: ausencias compactas en una línea, nunca en blanco, catálogo+fecha y sin hash");
  const cartaConContexto="AGENCIA TRIBUTARIA. Fecha: 12 de diciembre de 2026. Providencia de apremio. Pague en el plazo de 10 días hábiles. Información: https://sede.agenciatributaria.gob.es/Sede/inicio.html?caso=12345";
  const fichaCon=fichaOrientacion(analizar(cartaConContexto,null,"2026-12-30"),{fecha:"2026-12-30"});
  ok(fichaCon.contexto[0]==="Organismo remitente: Hacienda / Agencia Tributaria"&&
     fichaCon.contexto[1]==="Fecha de la carta: 12 de diciembre de 2026"&&
     fichaCon.texto.includes("Enlace oficial que consta en tu carta: https://sede.agenciatributaria.gob.es/Sede/inicio.html")&&
     !fichaCon.texto.includes("caso=12345")&&appJs2.includes('class="ficha-contexto"'),
     "v0.6.5: contexto con organismo, fecha de la carta y enlace oficial sin parámetros del caso");
  ok(extraerFechaCarta("Fuenlabrada, a 5 de diciembre de 2026\nRequerimiento")&&
     iso(extraerFechaCarta("Fecha: 05/12/2026. Requerimiento"))==="2026-12-05"&&
     extraerFechaCarta("Notificada el 20 de diciembre de 2026. Plazo de 10 días.")===null&&
     extraerFechaCarta("Fecha de nacimiento: 3 de mayo de 1980")===null&&
     extraerFechaCarta("Comparecer el 15 de enero de 2027")===null&&
     extraerEnlaceOficial("Visite https://ejemplo.com/ayuda")===null,
     "v0.6.5: fecha de la carta solo si consta como documento; enlace solo oficial, nada por deducción");

  /* v0.6.6: sin manual; guía integrada, ejemplo instantáneo y hoja A4 */
  const hoja=fs.readFileSync(path.join(__dirname,"..","hoja-asociaciones.html"),"utf8");
  ok(!fs.existsSync(path.join(__dirname,"..","manual.html"))&&
     !html.includes("manual.html")&&!/manual de usuario|para torpes/i.test(html+appJs2),
     "v0.6.6: no hay manual ni página manual.html");
  ok(html.includes("Pega aquí tu carta")&&html.includes("Probar con una carta de ejemplo")&&
     html.includes("Pega al menos un párrafo de tu carta")&&
     appJs2.includes("Lo que dice tu carta")&&appJs2.includes("Más opciones")&&
     html.includes("elige el tipo de escrito, completa tus datos")&&
     html.includes("elige tu situación o busca por una palabra"),
     "v0.6.6: una frase clara encima de donde hay que tocar en cada paso");
  ok(html.includes("Pegar lo que has copiado")&&html.includes("Ocultar mis datos personales")&&
     html.includes("Borrar mi carta y lo guardado")&&
     appJs2.includes("Llevarme la explicación impresa")&&
     appJs2.includes("Copiar resumen sin datos personales")&&
     appJs2.includes("Descargar imagen sin datos personales")&&
     appJs2.includes("Escuchar explicación")&&
     !html.includes(">Limpiar mi carta<")&&!html.includes(">Borrar todo<")&&
     !appJs2.includes("Copiar tarjeta sin datos"),
     "v0.6.6: botones que dicen la acción sin necesitar explicación");
  ok(html.indexOf('id="btn-ejemplo"')<html.indexOf('id="carta"')&&
     appJs2.includes('$("btn-ejemplo").addEventListener("click",()=>cargarEjemplo(false))')&&
     html.includes("Probar con una carta de ejemplo"),
     "v0.6.6: ejemplo visible junto al botón principal y texto cargado sin explicar");
  ok(html.includes('id="como-funciona"')&&html.includes("Cómo funciona esto")&&
     html.includes("1. Pon la carta")&&html.includes("2. Lee lo importante")&&
     html.includes("3. Da el siguiente paso")&&
     html.includes("no sustituye a un abogado")&&
     html.indexOf('id="como-funciona"')>html.indexOf('id="btn-traducir"'),
     "v0.6.6: tarjeta única de tres pasos, discreta tras el campo de la carta");
  const privacidadModalidad="tu carta se lee en tu móvil o tu ordenador y no se envía a una IA en el modo básico";
  ok(html.includes(privacidadModalidad)&&hoja.includes(privacidadModalidad)&&
     appJs2.includes("se envía a Groq")&&hoja.includes("La IA externa es opcional y solo envía tu texto si tú la activas")&&
     html.includes("el alojamiento registra la visita")&&hoja.includes("el alojamiento registra la visita")&&
     !/no guardamos nada en ningún servidor/i.test(html+hoja),
     "v0.6.6: privacidad por modalidad, sin frase absoluta");
  ok(hoja.includes("prismanews.github.io/burocracia-cero")&&
     hoja.includes("Código QR para abrir Burocracia Cero")&&hoja.includes("<svg")&&
     hoja.includes("ovalero@gmail.com")&&hoja.includes("@page{size:A4")&&
     hoja.includes("Orientación, no asesoramiento jurídico")&&
     fs.existsSync(path.join(__dirname,"..","hoja-asociaciones.pdf")),
     "v0.6.6: hoja A4 para asociaciones con QR local, enlace, límites y contacto; PDF local");

  /* v0.6.8: secuencia exacta y copia única de botones */
  ok(html.indexOf("Probar con una carta de ejemplo")<html.indexOf('id="carta"')&&
     html.includes("ejemplo-discreto")&&html.includes("etiqueta-carta")&&
     !html.includes("btn-ejemplo-hero")&&
     appJs2.includes('$("btn-ejemplo").addEventListener("click",()=>cargarEjemplo(false))'),
     "v0.6.8 aceptación 1: ejemplo anclado encima del campo, etiqueta literal, rellena y enseña el texto sin explicar");
  ok(html.includes('id="btn-traducir" class="btn-grande btn-explicar" disabled')&&
     html.includes(">Explicar mi carta</button>")&&
     !html.includes("Preparar ficha A4")&&!html.includes('class="etapas-posteriores"')&&
     appJs2.includes('id="btn-ficha">Llevarme la explicación impresa</button>')&&
     !appJs2.includes('id="btn-imprimir-ficha"')&&
     appJs2.indexOf('id="btn-ficha">Llevarme la explicación impresa</button>')<appJs2.indexOf('id="vista-previa-ficha"')&&
     appJs2.indexOf('id="vista-previa-ficha"')<appJs2.indexOf("<summary>Más opciones</summary>")&&
     appJs2.includes('previa.classList.remove("oculto")'),
     "v0.7.7: vista previa justo debajo de llevar impresa, sin botón apagado");
  ok(html.includes('id="privacidad-modo-entrada"')&&html.includes('id="privacidad-modo-avanzado"')&&
     appJs2.includes("actualizarPrivacidadModo()")&&appJs2.includes("privacidadModo(modo)")&&
     privacidadModo("rules").includes("No se envía a una IA en el modo básico")&&
     privacidadModo("byok").includes("se envía a Groq")&&
     privacidadModo("local").includes("descarga código y un modelo de terceros")&&
     [privacidadModo("rules"),privacidadModo("local"),privacidadModo("byok")].every(x=>x.includes("El alojamiento registra la visita"))&&
     fichaOrientacion(analizar(ejemplo,null,"2026-12-30"),{modo:"byok",fecha:"2026-12-30"}).texto.includes(privacidadModo("byok"))&&
     !/no guardamos nada en ningún servidor|privacidad absoluta garantizada/i.test(html+appJs2),
     "v0.6.8 aceptación 3: privacidad junto al modo activo, cambia con el modo y coincide con la ficha A4");
  const botonesUnicos=html+appJs2;
  ok(!/Explícame esta carta|Explicar este ejemplo|Explicar con el modo elegido|Ver un ejemplo explicado al momento|Leer el antes y el después|Probar este ejemplo ficticio|Imprimir mi carta explicada|Imprimir borrador \/ guardar PDF|Borrar texto y resultado|Escuchar en voz alta|Léeme esto despacio/.test(botonesUnicos)&&
     botonesUnicos.includes("Explicar con este modo")&&botonesUnicos.includes("Ver el ejemplo explicado")&&
     botonesUnicos.includes("Imprimir o guardar el borrador")&&
     (botonesUnicos.match(/Borrar mi carta y lo guardado/g)||[]).length>=2&&
     (botonesUnicos.match(/Escuchar explicación/g)||[]).length>=2&&
     botonesUnicos.includes('id="voz-despacio"> Escuchar despacio'),
     "v0.6.8: un verbo por acción, borrar con alcance real y despacio como opción");
  ok(html.includes('id="distintivo-ejemplo"')&&html.includes("Esto es una carta de ejemplo. No es la tuya.")&&
     appJs2.includes('distintivo.hidden=!esEjemplo')&&
     !/aria-label="[^"]*(Explícame|Escuchar en voz alta|Léeme|Borrar texto)/.test(botonesUnicos)&&
     !/title="[^"]*(Explícame|Escuchar en voz alta|Léeme|Borrar texto)/.test(botonesUnicos),
     "v0.6.8: distintivo discreto de ejemplo ficticio y aria/title sin nombres viejos");

  /* Chequeo preventivo iPhone Safari, en este orden */
  const cargarEjemploSrc=appJs2.slice(appJs2.indexOf("function cargarEjemplo"),appJs2.indexOf('$("btn-ejemplo").addEventListener'));
  ok(cargarEjemploSrc.includes('texto=TEXTO_EJEMPLO_APREMIO')&&cargarEjemploSrc.includes('$("carta").value=texto')&&
     cargarEjemploSrc.includes('dispatchEvent(new Event("input"')&&
     cargarEjemploSrc.includes('dispatchEvent(new Event("change"')&&
     cargarEjemploSrc.indexOf('dispatchEvent(new Event("input"')<cargarEjemploSrc.indexOf("actualizarEtapas()")&&
     cargarEjemploSrc.includes('if(traducir){$("btn-traducir").click();}'),
     "iPhone Safari 1: ejemplo rellena modelo, dispara input/change y mismo flujo manual en el mismo gesto");
  const cssPrint=css.slice(css.indexOf("Chequeo preventivo iPhone Safari"));
  ok(cssPrint.includes("@media print")&&cssPrint.includes("overflow:visible!important")&&
     cssPrint.includes("max-height:none!important")&&cssPrint.includes("position:static!important")&&
     cssPrint.includes("transition:none!important")&&cssPrint.includes("animation:none!important")&&
     cssPrint.includes("body.imprimir-ficha #ficha-imprimible")&&cssPrint.includes(".ficha-papel *"),
     "iPhone Safari 2: print sin overflow/max-height/sticky/fixed/transiciones que corten la ficha");
  const imprimirFichaSrc=appJs2.slice(appJs2.indexOf('$("btn-ficha").addEventListener'),appJs2.indexOf('$("btn-copiar-resumen")'));
  ok(appJs2.indexOf('$("ficha-imprimible").innerHTML=htmlFicha')<appJs2.indexOf("previa.innerHTML=")&&
     imprimirFichaSrc.includes('document.body.classList.add("imprimir-ficha")')&&
     imprimirFichaSrc.includes("window.print();")&&
     !/setTimeout|confirm\(|alert\(/.test(imprimirFichaSrc),
     "iPhone Safari 3: ficha ya poblada y window.print directo, sin timeout largo ni modales");
  /* v0.6.8: auditoría cliente exigente + fricción de entrada */
  const distEjemplo=distincionResultado(analizar(ejemplo,null,"2026-12-31"),"La carta indica este plazo: 10 días hábiles.");
  const distDesconocida=distincionResultado(analizar("Hola, esto es un texto sin señales administrativas claras ni organismo ni plazo alguno para probar.",null,"2026-12-31"),"");
  ok(appJs2.includes("Lo que dice tu carta")&&appJs2.includes("Lo que entendemos")&&
     distEjemplo.dice.some(x=>x.includes("Plazo mencionado: 10 días hábiles"))&&
     distEjemplo.entendemos.some(x=>x.includes("Parece:"))&&
     distDesconocida.dice.every(x=>x.trim().length>0)&&
     distDesconocida.dice.filter(x=>x.startsWith("No consta en lo que has pegado")).length===1&&
     distDesconocida.entendemos.join(" ").includes("no sabemos qué tipo de carta es")&&
     distDesconocida.entendemos.join(" ").includes("Pega un trozo más grande"),
     "v0.6.8: resultado distingue lo que dice de lo que entendemos, anti-vacío y salida segura");
  ok(html.indexOf("Puedes pegar un trozo")<html.indexOf('id="btn-traducir"')&&
     html.indexOf('id="btn-ejemplo"')<html.indexOf('id="carta"')&&
     html.indexOf('id="btn-traducir"')<html.indexOf('id="btn-limpiar"')&&
     html.includes("Tu carta se lee en tu móvil o tu ordenador")&&
     html.includes('<a href="#privacidad">Privacidad</a>')&&
     html.includes('class="detalle mas-opciones-entrada"')&&
     html.indexOf('id="btn-traducir"')<html.indexOf("Más opciones, sin prisa")&&
     !html.includes("Preparar ficha A4"),
     "v0.7.0: entrada limpia, trozo antes del botón, privacidad breve y secundarias plegadas");
  ok(html.includes("Si tu carta no está entre los ejemplos, también puedes probar. Si no la reconocemos, te lo diremos sin inventar")&&
     html.indexOf("Si tu carta no está entre los ejemplos")>html.indexOf("Más opciones, sin prisa"),
     "v0.7.0: frase de cobertura en Más opciones, sin cartel en primera vista");
  ok(html.includes('id="quien-detras"')&&html.includes("Quién está detrás de Burocracia Cero")&&
     html.includes("Óscar Valero Romero")&&html.includes("vecino de Fuenlabrada")&&
     html.includes("responsabilidad editorial")&&html.includes("ovalero@gmail.com")&&
     html.includes("No ofrecemos atención personalizada"),
     "v0.6.8: quién está detrás, autoría y sin atención personalizada");
  const vistaSrc=fs.readFileSync(path.join(__dirname,"..","assets","vista.js"),"utf8");
  const renderSrc2=fs.readFileSync(path.join(__dirname,"..","assets","render.js"),"utf8");
  ok(vistaSrc.includes("Última comprobación:")&&renderSrc2.includes("ayuda-comprobada")&&
     renderSrc2.indexOf("ayuda-comprobada")<renderSrc2.indexOf("Organismo:"),
     "v0.6.8: fecha de última comprobación visible en cada ayuda");
  /* v0.6.9: SEO técnico, papel, avanzadas al final, accesibilidad compacta */
  const robots=fs.readFileSync(path.join(__dirname,"..","robots.txt"),"utf8");
  const sitemap=fs.readFileSync(path.join(__dirname,"..","sitemap.xml"),"utf8");
  const hoja69=fs.readFileSync(path.join(__dirname,"..","hoja-asociaciones.html"),"utf8");
  ok(html.includes('<link rel="canonical" href="https://prismanews.github.io/burocracia-cero/">')&&
     mapa.includes('<link rel="canonical" href="https://prismanews.github.io/burocracia-cero/mapa.html">')&&
     hoja69.includes('<link rel="canonical" href="https://prismanews.github.io/burocracia-cero/hoja-asociaciones.html">')&&
     robots.includes("Sitemap: https://prismanews.github.io/burocracia-cero/sitemap.xml")&&
     sitemap.includes("<loc>https://prismanews.github.io/burocracia-cero/</loc>")&&
     sitemap.includes("mapa.html")&&sitemap.includes("hoja-asociaciones.html"),
     "v0.6.9: canonical absoluto, robots y sitemap de páginas indexables");
  ok(html.includes('"@type":"WebApplication"')&&html.includes('"price":"0"')&&
     !html.includes("aggregateRating")&&!html.includes("reviewCount")&&
     new Set([html,mapa,hoja69].map(x=>(x.match(/<title>([^<]+)<\/title>/)||[])[1])).size===3&&
     new Set([html,mapa,hoja69].map(x=>(x.match(/name="description" content="([^"]+)"/)||[])[1])).size===3,
     "v0.6.9: Schema WebApplication honesto sin valoraciones y títulos/descripciones únicos");
  ok(html.includes("¿Tu carta está en papel?")&&html.includes("Texto en vivo")&&
     html.includes("Google Lens")&&html.includes("leemos el texto en tu móvil")&&
     html.indexOf("¿Tu carta está en papel?")>html.indexOf('id="btn-traducir"'),
     "v0.6.9/v0.7.2: ayuda discreta para cartas en papel y foto leída en el móvil");
  ok(!html.includes("¿Cómo funciona por dentro?")&&
     html.indexOf('id="funciones-avanzadas"')>html.indexOf('id="contribuir"')&&
     html.includes("Sin inteligencia artificial: reglas claras (recomendado)"),
     "v0.6.9: Opciones avanzadas al final, modo básico recomendado por delante");
  ok(html.includes("barra-accesible-compacta")&&
     html.indexOf("barra-accesible-compacta")>html.indexOf('id="btn-traducir"')&&
     html.indexOf("barra-accesible-compacta")<html.indexOf("Más opciones, sin prisa")&&
     html.includes("A+ Letra más grande")&&html.includes("Contraste alto")&&html.includes("Escuchar explicación"),
     "v0.6.9: accesibilidad compacta visible sin competir con la tarea");
  /* v0.7.0: ejemplo que se ve antes de explicar y scroll estable */
  ok(appJs2.includes('$("btn-ejemplo").addEventListener("click",()=>cargarEjemplo(false))')&&
     appJs2.includes('$("btn-probar-ejemplo").addEventListener("click",()=>cargarEjemplo(true))')&&
     appJs2.includes('if(caso==="ejemplo"){cargarEjemplo(false);return;}')&&
     appJs2.includes('$("btn-ejemplo-requerimiento").addEventListener("click",()=>cargarEjemplo(false,'),
     "v0.7.0: probar ejemplo solo carga; ver ejemplo explicado es acción separada y explícita");
  ok(cargarEjemploSrc.includes('desplazarA($("distintivo-ejemplo"))')&&
     cargarEjemploSrc.includes("Ejemplo cargado en la caja. Lee el texto")&&
     cargarEjemploSrc.indexOf("actualizarEtapas()")<cargarEjemploSrc.indexOf('desplazarA($("distintivo-ejemplo"))')&&
     !cargarEjemploSrc.includes('desplazarA(document.getElementById("pantalla-resultado")'),
     "v0.7.0: ejemplo aterriza en distintivo y campo, sin saltar al resultado");
  ok(appJs2.includes("function desplazarA")&&
     appJs2.includes('window.matchMedia("(prefers-reduced-motion: reduce)")')&&
     appJs2.includes('behavior:movimientoReducido()?"auto":"smooth"')&&
     appJs2.includes("requestAnimationFrame(()=>{")&&
     appJs2.includes("foco.focus({preventScroll:true})")&&
     !appJs2.includes('scrollIntoView({behavior:"smooth"'),
     "v0.7.0: un solo scroll por acción, reduced-motion y foco sin segundo salto");
  ok(appJs2.includes("e.preventDefault()")&&
     appJs2.includes('history.pushState(null,"","#"+id)')&&
     appJs2.includes('el.tagName==="DETAILS"?el.querySelector("summary"):el')&&
     appJs2.includes('destino.setAttribute("tabindex","-1")')&&
     html.includes('<main id="contenido" tabindex="-1">'),
     "v0.7.0: anclas sin salto nativo duplicado y foco en destino");
  const css610=css.slice(css.indexOf("/* v0.6.10"));
  ok(css610.includes("html{scroll-padding-top:92px}")&&
     css610.includes("#pantalla-resultado")&&css610.includes("#distintivo-ejemplo")&&
     css610.includes("scroll-margin-top:92px")&&
     css610.includes("@media (prefers-reduced-motion:reduce)")&&
     appJs2.includes('desplazarA(document.getElementById("pantalla-resultado"),{block:"start",focus:$("resultado-titulo")})'),
     "v0.6.10: hueco para aterrizaje y aterrizaje estable en título del resultado");
  /* v0.7.0: primera pantalla sin cartelera, plegable no escondido */
  const iTit=html.indexOf("¿Has recibido una carta que no entiendes?");
  const iEje=html.indexOf('id="btn-ejemplo"'), iCampo=html.indexOf('id="carta"');
  const iBtn=html.indexOf('id="btn-traducir"'), iLinea=html.indexOf('id="privacidad-modo-entrada"');
  ok(iTit>0&&iTit<iEje&&iEje<iCampo&&iCampo<iBtn&&iBtn<iLinea,
     "v0.7.0: orden titular, ejemplo, campo, botón y línea de confianza");
  const primera=html.slice(iTit,iLinea);
  ok(!primera.includes("aviso-legal")&&!primera.includes("frase-cobertura")&&
     !primera.includes("ayuda-papel")&&!primera.includes("aviso-privacidad")&&
     !primera.includes("fecha-notificacion")&&!primera.includes("btn-guardar-caso")&&
     !primera.includes("recorrido")&&!primera.includes("tarjeta"),
     "v0.7.0: sin carteles ni controles secundarios en primera vista");
  ok(html.indexOf("Más opciones, sin prisa")>iLinea&&
     html.indexOf('id="como-funciona"')>iBtn&&html.indexOf('id="ayudas-seccion"')>iBtn&&
     html.indexOf('id="funciones-avanzadas"')>html.indexOf('id="ayudas-seccion"'),
     "v0.7.0: cómo funciona, ayudas y avanzadas debajo y plegadas");
  ok(["Ayudas que podrías pedir","Preparar un borrador","Privacidad y límites","Opciones avanzadas",
      "Para ver ayudas comprobadas","Para dejar tu respuesta casi lista",
      "Para saber qué pasa con tu carta","Solo si quieres usar inteligencia artificial"]
     .every(t=>html.includes(t)),
     "v0.7.0: títulos plegables en llano con frase de para qué sirve");
  const css70=css.slice(css.indexOf("/* v0.7.0"));
  ok(css70.includes(".recorrido-fijo{display:none}")&&css70.includes(".carta-doblada{display:none}")&&
     css70.includes(".btn-explicar{width:100%")&&css70.includes("min-height:52px")&&
     css70.includes("details.seccion-plegable>summary"),
     "v0.7.0: sin barra de pasos ni adorno, botón grande y plegables señalizados");
  ok(appJs2.includes("mas-opciones-resultado")&&appJs2.includes("Borrar o compartir")&&
     !appJs2.includes("Lee los dos bloques")&&
     appJs2.indexOf("ahora-que-cierre")<appJs2.indexOf("respuesta-sugerida"),
     "v0.7.0: resultado limpio, acción principal y secundarias plegadas");
  /* v0.7.1: distintivo de ejemplo oculto al entrar (fallo iPhone) */
  const mDist=html.match(/<p class="distintivo-ejemplo[^"]*" id="distintivo-ejemplo"[^>]*>/);
  ok(!!mDist&&mDist[0].includes("oculto")&&mDist[0].includes("hidden")&&
     !html.includes("Ejemplo ficticio cargado")&&
     html.includes("Esto es una carta de ejemplo. No es la tuya.")&&
     css.includes(".oculto{display:none!important}")&&
     css.includes(".distintivo-ejemplo.oculto,.distintivo-ejemplo[hidden]{display:none!important}")&&
     !css.slice(css.lastIndexOf("/* v0.7.1")).includes("dashed"),
     "v0.7.1: estado inicial sin distintivo visible y redacción amable sin pastilla cartel");
  ok(appJs2.includes('const esEjemplo=esTextoEjemplo($("carta").value)')&&
     appJs2.includes('distintivo.classList.toggle("oculto",!esEjemplo);distintivo.hidden=!esEjemplo;')&&
     !esTextoEjemplo("")&&!esTextoEjemplo("Mi carta propia de Hacienda con un plazo de diez días hábiles para alegar."),
     "v0.7.1: distintivo solo con ejemplo y desaparece al pegar carta propia");
  /* v0.7.1: caso real iPhone, texto corto sin clasificar */
  const rCorto=analizar("Basura vivienda cuota 140,00 plazo hasta el 30/11/2926",null,"2026-12-31");
  const estCorto=estadoResultado(rCorto);
  const distCorto=distincionResultado(rCorto,"");
  ok(rCorto.importes.includes("140,00")&&rCorto.fechasMencionadas[0].texto==="30/11/2926"&&
     distCorto.dice.some(x=>x.includes("Importe que aparece: 140,00"))&&
     distCorto.dice.some(x=>x.includes("Fecha que aparece: 30/11/2926"))&&
     distCorto.dice.filter(x=>x.startsWith("No consta en lo que has pegado")).length===1&&
     !distCorto.dice.join(" ").includes("no identificado en el texto analizado")&&
     estCorto.clave==="calma"&&estCorto.titulo.includes("Con tan poco texto")&&
     accionPrincipal(rCorto).titulo.includes("Pega un trozo más grande")&&
     distCorto.dice.length<=3&&distCorto.entendemos.length<=2,
     "v0.7.1: texto corto detecta importe y fecha, ausencias compactas y tono calmado sin rojo");

  /* v0.7.2 foto en el móvil; v0.7.5 lectura automática al elegir */
  ok(html.includes("Hacer una foto de la carta")&&html.includes("Elegir una foto")&&
     html.includes('id="foto-camara" type="file" accept="image/*" capture="environment"')&&
     html.includes('id="foto-elegir" type="file" accept="image/*"')&&
     html.indexOf('id="carta"')<html.indexOf('id="btn-foto-camara"')&&
     html.indexOf('id="btn-foto-elegir"')<html.indexOf('id="btn-traducir"'),
     "v0.7.2: botones grandes de foto junto al campo, cámara y elegir");
  ok(html.includes("La primera vez se descarga un programa de lectura de unos 6 MB. Tu foto no sale de tu móvil.")&&
     html.indexOf('id="btn-foto-elegir"')<html.indexOf("foto-aviso-descarga")&&
     html.indexOf("foto-aviso-descarga")<html.indexOf('id="btn-traducir"')&&
     !html.includes("btn-foto-leer")&&!html.includes("Leer la foto")&&!html.includes("foto-confirmar")&&
     html.includes('id="btn-foto-parar" class="secundario">Parar</button>')&&
     html.includes('id="foto-barra"')&&html.includes("Leyendo tu foto…")&&
     !html.includes("tesseract.min.js")&&
     appJs2.includes("cargarTesseract")&&appJs2.includes("OCR_FOTO.script")&&
     appJs2.includes("leerFoto(archivo)")&&appJs2.includes("async function leerFoto(archivo)")&&
     !appJs2.includes("fotoPendiente"),
     "v0.7.5: aviso breve junto a botones, lectura automática sin paso intermedio y Parar");
  ok(OCR_FOTO.idioma==="spa"&&OCR_FOTO.pesoAproximadoMB===6&&
     OCR_FOTO.script.startsWith("https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/")&&
     OCR_FOTO.langPath.includes("@tesseract.js-data/spa@1.0.0/4.0.0_best_int")&&
     privacidadModo("foto").includes("tu foto se lee en tu móvil")&&
     privacidadModo("foto").includes("descarga código y datos de español de terceros")&&
     html.includes("Foto de la carta:")&&html.includes("desde jsDelivr el programa de lectura Tesseract.js"),
     "v0.7.2: OCR español en dispositivo y privacidad por modalidad actualizada");
  ok(limpiarTextoFoto("  Línea   uno \r\n\r\n\r\n Línea dos  ")==="Línea uno\n\nLínea dos"&&
     textoFotoUtil("Texto de una carta administrativa con plazo de diez días.")&&
     !textoFotoUtil("corto")&&
     appJs2.includes("Revisa el texto leído: puede tener errores, sobre todo en fechas e importes")&&
     appJs2.includes('$("carta").value=texto')&&
     !appJs2.slice(appJs2.indexOf("async function leerFoto"),appJs2.indexOf("btn-letra")).includes('btn-traducir").click'),
     "v0.7.2: texto leído editable en la caja, aviso de errores y nunca explicar automáticamente");
  ok(appJs2.includes("No hemos podido leer texto suficiente en la foto")&&
     appJs2.includes("Texto en vivo en iPhone o Google Lens en Android")&&
     appJs2.includes("trabajadorFoto.terminate()")&&
     css.includes(".foto-boton,.foto-panel button{min-height:56px"),
     "v0.7.2: fallo calmado con guía Texto en vivo/Lens y botones grandes");
  /* v0.7.3: recibo/tasa local leído por foto (texto sintético,
     sin nombre, dirección ni referencias de nadie) */
  const reciboSintetico=[
    "Diputación Provincial de Ejemplo","Patronato de Recaudación Provincial",
    "ORGANISMO: VILLAEJEMPLO","PERIODO: 2026 - ANUAL",
    "CONCEPTO: TASA DE RECOGIDA DE BASURA",
    "BASURA/VIVIENDAS 140,00 0,00","Cuota 140,00 Deuda 140,00",
    "Obligado al pago","Importe a ingresar 140,00 €",
    "Plazo para el pago 16/09/2026 al 30/11/2026"].join("\n");
  const rRecibo=analizar(reciboSintetico,null,"2026-10-01");
  const distRecibo=distincionResultado(rRecibo,"");
  ok(rRecibo.tipoId==="recibo-tasa"&&rRecibo.organismo.includes("Villaejemplo")&&
     rRecibo.organismo.includes("Diputación Provincial de Ejemplo")&&
     rRecibo.concepto==="Tasa de Recogida de Basura"&&
     rRecibo.importePrincipal==="140,00 €"&&rRecibo.importes[0]==="140,00 €"&&
     rRecibo.plazoPago.texto==="16/09/2026 al 30/11/2026"&&
     distRecibo.dice.some(x=>x.includes("Plazo para el pago: 16/09/2026 al 30/11/2026"))&&
     distRecibo.dice.some(x=>x.includes("Importe principal: 140,00 €"))&&
     !distRecibo.dice.join(" ").includes("organismo,")&&
     distRecibo.entendemos.join(" ").includes("Es un recibo para pagar")&&
     distRecibo.entendemos.join(" ").includes("domiciliado")&&
     distRecibo.entendemos.join(" ").includes("pueden aplicarse recargos")&&
     estadoResultado(rRecibo).titulo.includes("Es un recibo para pagar")&&
     accionPrincipal(rRecibo).titulo.includes("domiciliación"),
     "v0.7.3: recibo de tasa por foto, organismo, concepto, importe y plazo de pago");
  const rReciboVencido=analizar(reciboSintetico,null,"2026-12-31");
  ok(estadoResultado(rReciboVencido).titulo==="El plazo de pago ya ha pasado"&&
     accionPrincipal(rReciboVencido).titulo.includes("comprueba si ya está pagado")&&
     !estadoResultado(rReciboVencido).frase.includes("apremio"),
     "v0.7.3: recibo vencido sin confundirlo con apremio ni inventar recargo");
  const rLargo=analizar("Texto administrativo largo sin señales conocidas que podamos clasificar con nuestras reglas actuales. ".repeat(8),null,"2026-12-31");
  ok(!rLargo.textoCorto&&!rLargo.tipoId&&
     estadoResultado(rLargo).titulo==="No reconocemos este tipo de carta"&&
     !estadoResultado(rLargo).titulo.includes("tan poco texto"),
     "v0.7.3: texto largo sin clasificar nunca dice «con tan poco texto»");
  ok(html.includes("reconocemos 12 tipos")&&mapa.includes("reconoce 12 tipos")&&
     appJs2.includes("No tienes que preparar ningún escrito"),
     "v0.7.3: doce tipos y recibo sin borrador innecesario");
  /* v0.7.4: foto que solo lee el encabezado del recibo (sintético):
     organismo + concepto de tasa clasifica aunque falten importe y
     plazo, diciendo que no constan y dónde mirarlos. */
  const reciboParcial=[
    "Diputación Provincial de Ejemplo","Patronato de Recaudación Provincial",
    "ORGANISMO: VILLAEJEMPLO","PERIODO: 2026 - ANUAL",
    "CONCEPTO: TASA DE RECOGIDA DE BASURA",
    "01/01/2026 31/12/2026"].join("\n");
  const rParcial=analizar(reciboParcial,null,"2026-12-31");
  const distParcial=distincionResultado(rParcial,"");
  ok(rParcial.tipoId==="recibo-tasa"&&rParcial.organismo.includes("Villaejemplo")&&
     rParcial.concepto==="Tasa de Recogida de Basura"&&!rParcial.importes.length&&!rParcial.plazoPago&&
     estadoResultado(rParcial).titulo.includes("Es un recibo para pagar")&&
     distParcial.dice.join(" ").includes("importe")&&
     distParcial.entendemos.join(" ").includes("No consta el plazo de pago en lo que hemos leído")&&
     distParcial.entendemos.join(" ").includes("Importe: no consta en lo que hemos leído")&&
     distParcial.entendemos.join(" ").includes("parte baja del recibo original"),
     "v0.7.4: encabezado organismo+concepto tasa clasifica sin importe ni plazo");
  ok(analizar("CONCEPTO: recogida de basura\nImporte a ingresar 10,00 €",null,"2026-12-31").tipoId==="recibo-tasa"&&
     analizar("CONCEPTO: recogida de basura\nPlazo para el pago 01/09/2026 al 30/11/2026",null,"2026-10-01").tipoId==="recibo-tasa",
     "v0.7.4: concepto + importe o plazo también clasifica como recibo");
  ok(analizar("tasa",null,"2026-12-31").tipoId===null&&
     analizar("Hay una tasa en este texto sin más contexto administrativo conocido.",null,"2026-12-31").tipoId===null&&
     analizar("CONCEPTO: una cosa cualquiera sin dinero ni fechas",null,"2026-12-31").tipoId===null,
     "v0.7.4: una palabra suelta o concepto sin contexto no clasifica");
  /* v0.7.6: auditorías — foto con límite, SRI y arranque defensivo */
  ok(validarFotoArchivo({type:"image/jpeg",size:1024}).ok&&
     !validarFotoArchivo({type:"image/jpeg",size:OCR_FOTO.maxFotoBytes+1}).ok&&
     validarFotoArchivo({type:"image/jpeg",size:OCR_FOTO.maxFotoBytes+1}).mensaje.includes("más de 20 MB")&&validarFotoArchivo({type:"image/jpeg",size:OCR_FOTO.maxFotoBytes+1}).mensaje.includes("Texto en vivo")&&
     !validarFotoArchivo({type:"application/pdf",size:10}).ok&&
     OCR_FOTO.maxFotoBytes===20*1024*1024&&
     appJs2.indexOf("validarFotoArchivo(archivo)")<appJs2.indexOf("leerFoto(archivo)"),
     "v0.7.6: límite de peso de foto en bytes antes de decodificar, mensaje amable");
  ok(OCR_FOTO.scriptIntegrity.startsWith("sha384-")&&
     appJs2.includes("sc.integrity=OCR_FOTO.scriptIntegrity")&&
     appJs2.includes('sc.crossOrigin="anonymous"')&&
     OCR_FOTO.workerPath.includes("@5.1.1/")&&OCR_FOTO.corePath.endsWith("@5.1.1"),
     "v0.7.6: Tesseract fijado a 5.1.1 con SRI y crossOrigin en el script principal");
  ok(html.includes('id="aviso-arranque"')&&
     appJs2.includes("const faltanDatos=!window.BC_DATOS||!window.BC_ESQUEMA||!window.BC_VISTA||!window.BC_RENDER")&&
     appJs2.includes("avisoArranque();")&&
     appJs2.includes("las ayudas no se pueden mostrar ahora"),
     "v0.7.6: arranque defensivo con mensaje claro si faltan datos o esquema");
  /* v0.7.7: recibo IBI real por OCR, caso sintético sin datos personales */
  const reciboIbi="PATRONATO DE RECAUDACION PROVINCIAL PERIODO VOLUNTARIO CARTA DE PAGO\n"+
    "ORGANISMO: VILLAEJEMPLO Fecha Límite de Pago · Diputación Provincial de Ejemplo Periodo Voluntario Ejemplar Para E\n"+
    "CONCEPTO: 1.8.1. (urbana E Inmuebles Ds) 16/09/2024\n"+
    "Fecha Límite de Pago 16/09/2024\nAntigüedad del inmueble: 80 años";
  const rIbi=analizar(reciboIbi,null,"2026-12-31");
  ok(rIbi.organismo==="Villaejemplo · Diputación Provincial de Ejemplo"&&
     !/Fecha|Periodo|Ejemplar/.test(rIbi.organismo),
     "v0.7.7: organismo OCR cortado ante Fecha/Periodo/Ejemplar/Diputación");
  ok(rIbi.concepto==="1.8.1. (urbana E Inmuebles Ds)"&&rIbi.tipoId==="recibo-tasa",
     "v0.7.7: concepto OCR sin fecha pegada y sin inventar I.B.I.");
  ok(rIbi.plazos.length===0&&rIbi.plazoPago&&rIbi.plazoPago.hasta==="16/09/2024"&&
     rIbi.fechaLimite&&rIbi.fechaLimite.getFullYear()===2024&&
     distincionResultado(rIbi,"").dice.some(x=>x==="Plazo para el pago: hasta el 16/09/2024")&&
     analizar("Puede recurrir en el plazo de 2 años.",null,"2026-12-31").plazos.length===1&&
     analizar("Tiene 80 años y plazo de 20 años.",null,"2026-12-31").plazos.length===0,
     "v0.7.7: años solo plazo con contexto y tope; Fecha Límite de Pago manda");
  ok(appJs2.includes("htmlFicha+botonImprimir")&&
     !appJs2.includes("botonImprimir+htmlFicha")&&
     appJs2.includes('class="btn-imprimir-ficha">Imprimir o guardar PDF</button>')&&
     !appJs2.includes('btn-imprimir-ficha" class="secundario" disabled')&&
     css.includes(".vista-previa-ficha .btn-imprimir-ficha{display:block;width:100%"),
     "v0.7.9: un solo botón imprimir, al final de la vista previa, siempre activo");
  /* v0.7.8: un solo toque en «Explicar mi carta» (fallo iPhone de Óscar).
     El aviso de datos personales no bloquea ni queda escondido en un
     desplegable cerrado: se explica en el mismo toque y el aviso se
     ve arriba del resultado. */
  const handlerExplicar=appJs2.slice(appJs2.indexOf('$("btn-traducir").addEventListener'),
    appJs2.indexOf("function explicarCarta"));
  ok(handlerExplicar.includes("avisoSensiblesResultado=sensibles.total")&&
     handlerExplicar.includes("setTimeout(()=>explicarCarta(texto),60)")&&
     !handlerExplicar.includes("return;")&&
     !appJs2.includes("btn-seguir-sin-limpiar")&&!appJs2.includes("btn-limpiar-y-seguir"),
     "v0.7.8: un toque explica; el aviso de datos personales no bloquea");
  ok(appJs2.includes("Datos personales:</strong>")&&
     appJs2.includes("Nada se ha enviado en el modo básico")&&
     html.indexOf('id="estado-entrada"')<html.indexOf("Más opciones, sin prisa")&&
     html.indexOf('id="estado-entrada"')>html.indexOf('id="btn-traducir"'),
     "v0.7.8: aviso visible en el resultado y estado fuera del desplegable cerrado");
  /* v0.7.9: Óscar probó imprimir arriba y abajo; con el de abajo
     basta y el de arriba le imprimió las secciones plegables.
     Un solo botón al final y @media print que oculta todo salvo
     la ficha, con la última palabra en la hoja de estilos. */
  ok((appJs2.match(/class="btn-imprimir-ficha">Imprimir o guardar PDF<\/button>/g)||[]).length===1&&
     appJs2.includes("htmlFicha+botonImprimir")&&
     !appJs2.includes("botonImprimir+htmlFicha")&&
     appJs2.includes('previa.querySelector(".btn-imprimir-ficha")'),
     "v0.7.9: un único botón «Imprimir o guardar PDF», solo abajo");
  const cssPrintFicha=css.slice(css.lastIndexOf("/* v0.7.9: imprimir la ficha"));
  ok(cssPrintFicha.includes("body.imprimir-ficha>*:not(#ficha-imprimible){display:none!important}")&&
     cssPrintFicha.includes("body.imprimir-ficha #ficha-imprimible{display:block!important")&&
     cssPrintFicha.includes("body.imprimir-ficha details")&&
     !appJs2.includes("escritosEstabaAbierto")&&
     appJs2.includes("void document.body.offsetHeight;"),
     "v0.7.9: al imprimir solo sale la ficha; sin abrir escritos ni capturar antes de maquetar");
  /* v0.7.10: la ficha impresa cabe en una hoja A4 (Óscar: dos
     folios es excesivo), sin bajar de 11pt de cuerpo. */
  const cssUnaHoja=css.slice(css.lastIndexOf("/* v0.7.10: la ficha, en una sola hoja A4"));
  ok(cssUnaHoja.includes("@page{size:A4;margin:12mm}")&&
     cssUnaHoja.includes("body.imprimir-ficha .ficha-papel{font-size:11pt;line-height:1.35")&&
     !/font-size:(?:[0-9]|10)(?:\.\d+)?pt/.test(cssUnaHoja)&&
     cssUnaHoja.includes("body.imprimir-ficha .ficha-papel h3{font-size:12.5pt"),
     "v0.7.10: ficha en una hoja A4, cuerpo 11pt mínimo legible");
  /* v0.7.11: imprimir el borrador, solo el borrador. Óscar lo
     imprimió y salieron las secciones plegables de la página.
     Mismo mecanismo que la ficha: contenedor propio fuera de main
     y clase en body con la última palabra en la hoja. */
  ok(html.includes('<div id="borrador-imprimible" class="solo-impresion"')&&
     html.indexOf('id="borrador-imprimible"')>html.indexOf("</main>")&&
     appJs2.includes('papel.textContent=$("documento").textContent;')&&
     appJs2.includes('document.body.classList.add("imprimir-borrador");')&&
     !appJs2.includes('addEventListener("beforeprint"')&&
     appJs2.includes('classList.remove("imprimir-ficha","imprimir-borrador")'),
     "v0.7.11: el borrador se copia a su contenedor y no abre escritos al imprimir");
  const cssPrintBorrador=css.slice(css.lastIndexOf("/* v0.7.11: imprimir el borrador"));
  ok(cssPrintBorrador.includes("body.imprimir-borrador>*:not(#borrador-imprimible){display:none!important}")&&
     cssPrintBorrador.includes("body.imprimir-borrador #borrador-imprimible{display:block!important")&&
     cssPrintBorrador.includes("body.imprimir-borrador details")&&
     cssPrintBorrador.includes("font-size:11pt;line-height:1.4")&&
     !/font-size:(?:[0-9]|10)(?:\.\d+)?pt/.test(cssPrintBorrador),
     "v0.7.11: al imprimir solo sale el borrador, 11pt mínimo, una hoja si cabe");
  /* v0.7.12: TODA impresión, solo el documento y en una hoja.
     Ficha y borrador ya; faltaban imprimir genérico, mapa y hoja
     de asociaciones. */
  const cssGenerico=css.slice(css.lastIndexOf("/* v0.7.12: TODA impresión"));
  ok(cssGenerico.includes("body:not(.imprimir-ficha):not(.imprimir-borrador) details")&&
     cssGenerico.includes("body:not(.imprimir-ficha):not(.imprimir-borrador) #pantalla-entrada")&&
     cssGenerico.includes("font-size:11pt;line-height:1.4")&&
     !/font-size:(?:[0-9]|10)(?:\.\d+)?pt/.test(cssGenerico)&&
     !appJs2.includes('addEventListener("beforeprint"'),
     "v0.7.12: imprimir genérico sin cabecera, plegables, botones ni entrada");
  const hojaAsoc=fs.readFileSync(path.join(__dirname,"..","hoja-asociaciones.html"),"utf8");
  ok(hojaAsoc.includes("@media print{@page{size:A4;margin:12mm}")&&
     hojaAsoc.includes("font-size:12.5pt")&&hojaAsoc.includes("button{display:none!important}")&&
     !hojaAsoc.includes("font-size:15pt"),
     "v0.7.12: hoja de asociaciones en una hoja A4 al imprimir, sin botón");
  ok(mapa.includes('<p class="noprint"><a href="./">Volver a Burocracia Cero</a>'),
     "v0.7.12: mapa impreso sin la línea de volver");
  console.log("OK — " + n + " comprobaciones superadas (Burocracia Cero v0.7.12)");
})().catch(e=>{console.error(e);process.exitCode=1;});
