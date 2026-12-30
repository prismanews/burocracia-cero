/* Esquema y validador Burocracia Cero v0.4.4 (fase A editorial de plantillas). Sin dependencias.
   Dos capas separadas a propósito:
   - Estructural: tipos, campos, fechas reales y coherencia interna.
     Que pase NO significa que la ficha esté revisada ni sea publicable.
   - Editorial: responsable, fuente comprobada y fechas de revisión,
     evaluados contra una fecha de referencia INYECTABLE (por defecto, hoy
     civil local). La condición de publicación se calcula; nunca se muta
     el estado almacenado en los datos.
   Cuatro estados explícitos, sin colapsar en un booleano:
   estructuraValida, vigentePorFechas, editorialRevisado y
   aprobadoPublicacion (este último exige además estado "vigente").
   Integración esquema-v043 (borrador pegado, adaptado a las fichas
   reales sin romper v0.4.3): se añaden vigenciaLegalEvaluada,
   revisionEditorialVigente y trazabilidadCompleta; requisitos como
   objetos {texto, fuenteUrl, verificado}; historial con
   {fecha, autor, resumen, referenciaAfectada} además de
   {version, cambio} heredados; y PENDIENTE_REVISION como marcador
   de trabajo estructuralmente válido que bloquea la publicación.
   Divergencias deliberadas del borrador: se mantienen obligatorios
   los campos de UI de las fichas reales (titulo, descripcion,
   advertencia, fuenteNombre, claves…) y el mínimo de 2 requisitos
   del contrato v0.4.3; canalTramite admite null como en el borrador
   (las fichas reales lo llevan relleno). Los requisitos legacy como
   texto se siguen leyendo (estructura), pero sin objeto verificado
   no hay trazabilidad completa y no publican hasta migrar. */
(function () {
"use strict";
const ESTADOS_AYUDA = ["vigente", "pendiente_revision", "caducada"];
const AMBITOS_NIVEL = ["estatal", "autonomico", "municipal"];
const RESULTADOS_REVISION = ["confirmada", "modificada", "no_vigente", "pendiente_revision"];
const TIPOS_AYUDA = ["prestacion", "orientacion"];
const ALCANCES_FUENTE = ["raiz_sitio", "ficha_o_requisito_especifico"];
/* Alcances de fuente de plantilla (fase A): una fuente general o de
   subcaso no acredita el procedimiento concreto de todos los casos. */
const ALCANCES_FUENTE_PLANTILLA = ["procedimiento_trafico_dgt",
  "derechos_pasajeros_y_via_aesa", "norma_general_fianza",
  "subcaso_telecomunicaciones", "norma_general_subsanacion",
  "normativa_general_no_procedimiento"];
/* Contrato de claves esperadas (regresión v0.4.3), en tres niveles.
   Ninguna clave heredada desaparece silenciosamente al migrar. */
const CLAVES_HEREDADAS_OBLIGATORIAS = Object.freeze([
  "titulo", "descripcion", "categoria", "situacion", "claves", "advertencia"]);
const CLAVES_V043_OBLIGATORIAS = Object.freeze([
  "tipo", "ambitoNivel", "requisitos", "vigenciaDesde", "vigenciaHasta",
  "proximaRevision", "resultadoRevision", "responsableRevision",
  "fuenteUrl", "fuenteRevisadaUrl", "alcanceFuente", "historial"]);
/* Condicionadas: no todas obligatorias en toda ficha, pero con regla
   explícita (ver validarAyudaEstructural / condición de publicación):
   - organismo: texto obligatorio; PENDIENTE_REVISION bloquea publicar.
   - canalTramite: clave obligatoria, valor texto o null si no consta.
   - fechaVerificacion / fechaRevisionEditorial: fecha real no futura
     para publicar; sin ellas no hay trazabilidad completa.
   aprobadoPublicacion NO es clave de datos: se calcula, nunca se almacena. */
const CLAVES_CONDICIONADAS = Object.freeze([
  "canalTramite", "organismo", "fechaVerificacion", "fechaRevisionEditorial"]);
/* Inventario completo real de una ficha v0.4.3 (28 claves): si una ficha
   pierde o gana una clave sin actualizar este contrato, la regresión falla. */
const CLAVES_FICHA_V043 = Object.freeze([
  "id", "tipo", "titulo", "categoria", "ambito", "ambitoNivel", "estado",
  "responsableRevision", "fechaRevisionEditorial", "fechaVerificacion",
  "proximaRevision", "certeza", "descripcion", "fuenteNombre", "fuenteUrl",
  "fuenteComprobada", "fuenteRevisadaUrl", "alcanceFuente",
  "resultadoRevision", "organismo", "canalTramite", "vigenciaDesde",
  "vigenciaHasta", "requisitos", "advertencia", "situacion", "claves",
  "historial"]);
const MARCADOR_PENDIENTE = "PENDIENTE_REVISION";
const esMarcadorPendiente = v => typeof v === "string" && v.trim() === MARCADOR_PENDIENTE;
/* Texto de un requisito v043 {texto,...} o legacy (cadena). */
const requisitoTexto = r => typeof r === "string" ? r :
  (r && typeof r === "object" && !Array.isArray(r) ? r.texto : null);
function tieneMarcadorPendiente(a) {
  if (!a || typeof a !== "object" || Array.isArray(a)) return false;
  return esMarcadorPendiente(a.organismo) || esMarcadorPendiente(a.responsableRevision) ||
    (Array.isArray(a.requisitos) && a.requisitos.some(r => esMarcadorPendiente(requisitoTexto(r)))) ||
    (Array.isArray(a.historial) && a.historial.some(h => h && esMarcadorPendiente(h.autor)));
}
/* Responsable identificable (contrato v0.4.3): persona, rol o entidad.
   Genéricos que no identifican a nadie: rechazados aunque "suenen" bien. */
const RESPONSABLE_GENERICO = /^(pendiente\b.*|revisi[oó]n editorial( del proyecto)?|equipo( editorial)?|proyecto|administraci[oó]n|desconocid[oa]|sin (revisar|responsable)|n\/?a)$/i;
function esResponsableIdentificable(v) {
  return esTexto(v) && v.trim().length >= 8 && !RESPONSABLE_GENERICO.test(v.trim());
}

const esObjeto = v => v !== null && typeof v === "object" && !Array.isArray(v);
const esTexto = v => typeof v === "string" && v.trim().length > 0;
const esListaTextos = v => Array.isArray(v) && v.length > 0 && v.every(esTexto);

/* Comparación estructural estable: el orden de propiedades no cuenta. */
function canonico(v) {
  if (Array.isArray(v)) return "[" + v.map(canonico).join(",") + "]";
  if (v && typeof v === "object")
    return "{" + Object.keys(v).sort().map(k =>
      JSON.stringify(k) + ":" + canonico(v[k])).join(",") + "}";
  return JSON.stringify(v === undefined ? null : v);
}
const igualesEstables = (x, y) => canonico(x) === canonico(y);
/* Diff de fusión en dos niveles (claves y valores) sin mutar nada.
   Object.hasOwn: las propiedades del prototipo no cuentan como clave. */
function auditarFusionFicha(antes, despues, clavesEsperadas) {
  const a = esObjeto(antes) ? antes : {};
  const d = esObjeto(despues) ? despues : {};
  const esperadas = Array.isArray(clavesEsperadas) && clavesEsperadas.length
    ? clavesEsperadas : CLAVES_FICHA_V043;
  const faltanClaves = esperadas.filter(k => !Object.hasOwn(d, k));
  const clavesNuevas = Object.keys(d).filter(k => !Object.hasOwn(a, k));
  const clavesPerdidas = Object.keys(a).filter(k => !Object.hasOwn(d, k));
  const cambiosValor = [...new Set([...Object.keys(a), ...Object.keys(d)])]
    .filter(k => !igualesEstables(a[k], d[k]))
    .map(campo => ({ campo, antes: a[campo], despues: d[campo] }));
  return { okClaves: faltanClaves.length === 0 && clavesPerdidas.length === 0,
    faltanClaves, clavesPerdidas, clavesNuevas, cambiosValor };
}

/* Fecha ISO real: rechaza 2026-02-31, 2026-13-01, tipos no string, etc. */
function esIsoDate(valor) {
  if (typeof valor !== "string") return false;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valor);
  if (!m) return false;
  const y = Number(m[1]), mes = Number(m[2]), dia = Number(m[3]);
  /* setUTCFullYear evita que Date.UTC mapee años 0-99 a 1900-1999. */
  const f = new Date(0);
  f.setUTCFullYear(y, mes - 1, dia);
  return f.getUTCFullYear() === y && f.getUTCMonth() === mes - 1 && f.getUTCDate() === dia;
}
function hoyCivil() {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0")].join("-");
}
/* Resuelve la fecha de referencia: inyectable en pruebas; si viene mal, error. */
function fechaReferenciaValida(ref, errores) {
  if (ref === undefined || ref === null) return hoyCivil();
  if (!esIsoDate(ref)) { errores.push("fechaReferencia debe ser una fecha real AAAA-MM-DD"); return null; }
  return ref;
}
function httpsOk(v) {
  if (!esTexto(v) || /\s/.test(v)) return false;
  try {
    const u = new URL(v);
    return u.protocol === "https:" && u.hostname.includes(".") && !u.username && !u.password;
  } catch (e) { return false; }
}
function textosObligatorios(obj, campos, e) {
  campos.forEach(k => { if (!esTexto(obj[k])) e.push(k + " debe ser texto no vacío"); });
}
function fechaOpcional(obj, k, e) {
  if (obj[k] !== null && obj[k] !== undefined && !esIsoDate(obj[k]))
    e.push(k + " debe ser fecha real AAAA-MM-DD o null");
}

/* ---------- Ayudas: capa estructural ----------
   Campos UI heredados (titulo, categoria, descripcion, advertencia,
   situacion, certeza, fuenteNombre, claves): se validan SOLO aquí.
   assets/app.js los pinta/busca, no los revalida ni decide publicación. */
function validarAyudaEstructural(a) {
  if (!esObjeto(a)) return ["ayuda debe ser un objeto (no array ni null)"];
  const e = [];
  textosObligatorios(a, ["id", "titulo", "categoria", "ambito", "organismo", "estado",
    "fuenteNombre", "fuenteUrl", "descripcion", "advertencia", "situacion", "certeza"], e);
  if (a.canalTramite === undefined ||
      (a.canalTramite !== null && !esTexto(a.canalTramite)))
    e.push("canalTramite debe ser null o texto no vacío");
  if (!TIPOS_AYUDA.includes(a.tipo))
    e.push("tipo debe ser prestacion u orientacion");
  if (esTexto(a.organismo) && a.organismo.includes(" / "))
    e.push("organismo no debe mezclar el canal de tramitación (usa canalTramite)");
  if (esTexto(a.id) && !/^[a-z0-9][a-z0-9-]*$/.test(a.id)) e.push("id debe ser slug [a-z0-9-]");
  if (esTexto(a.estado) && !ESTADOS_AYUDA.includes(a.estado))
    e.push("estado no válido: " + a.estado);
  if (!AMBITOS_NIVEL.includes(a.ambitoNivel))
    e.push("ambitoNivel debe ser estatal, autonomico o municipal");
  if (esTexto(a.fuenteUrl) && !httpsOk(a.fuenteUrl))
    e.push("fuenteUrl debe ser URL https válida, sin credenciales");
  /* alcanceFuente: una raíz institucional no respalda requisitos concretos.
     Debe declarar su alcance y ser coherente con la URL publicada. */
  if (!ALCANCES_FUENTE.includes(a.alcanceFuente))
    e.push("alcanceFuente debe ser raiz_sitio o ficha_o_requisito_especifico");
  else if (httpsOk(a.fuenteUrl)) {
    const ruta = new URL(a.fuenteUrl).pathname;
    const esRaiz = ruta === "/" || ruta === "";
    if (esRaiz && a.alcanceFuente !== "raiz_sitio")
      e.push("alcanceFuente incoherente: fuenteUrl es la raíz del sitio");
    if (!esRaiz && a.alcanceFuente === "raiz_sitio")
      e.push("alcanceFuente incoherente: fuenteUrl no es la raíz del sitio");
  }
  ["vigenciaDesde", "vigenciaHasta"].forEach(k => fechaOpcional(a, k, e));
  if (esIsoDate(a.vigenciaDesde) && esIsoDate(a.vigenciaHasta) && a.vigenciaHasta < a.vigenciaDesde)
    e.push("vigenciaHasta anterior a vigenciaDesde");
  if (!Array.isArray(a.requisitos) || a.requisitos.length < 2)
    e.push("requisitos itemizados: lista de al menos 2 ítems comprobables");
  else {
    a.requisitos.forEach((r, i) => {
      if (typeof r === "string") { /* legacy v0.4.3: legible, no trazable */
        if (!esTexto(r)) e.push("requisitos[" + i + "] texto vacío");
        return;
      }
      if (!esObjeto(r)) { e.push("requisitos[" + i + "] debe ser objeto {texto, fuenteUrl, verificado}"); return; }
      if (!esTexto(r.texto)) e.push("requisitos[" + i + "].texto obligatorio");
      if (typeof r.verificado !== "boolean") e.push("requisitos[" + i + "].verificado debe ser booleano");
      if (r.fuenteUrl !== null && r.fuenteUrl !== undefined && !httpsOk(r.fuenteUrl))
        e.push("requisitos[" + i + "].fuenteUrl debe ser null o URL https válida, sin credenciales");
      if (r.verificado === true && !httpsOk(r.fuenteUrl))
        e.push("requisitos[" + i + "] verificado sin fuenteUrl https válida");
    });
    const textos = a.requisitos.map(requisitoTexto).filter(esTexto);
    if (new Set(textos.map(x => x.trim().toLowerCase())).size !== textos.length)
      e.push("requisitos con ítems duplicados");
  }
  if (!Array.isArray(a.historial) || !a.historial.length)
    e.push("historial por ficha obligatorio");
  else {
    let anterior = null;
    a.historial.forEach((h, i) => {
      /* v043 {fecha, autor, resumen, referenciaAfectada} + heredados
         {version, cambio}. PENDIENTE_REVISION como autor es válido
         estructuralmente y bloquea publicación (trazabilidad). */
      const autorOk = esResponsableIdentificable(h && h.autor) || esMarcadorPendiente(h && h.autor);
      if (!esObjeto(h) || !esIsoDate(h.fecha) || !autorOk ||
          !(esTexto(h.cambio) || esTexto(h.resumen)) ||
          (h.version !== undefined && !/^\d+\.\d+\.\d+$/.test(h.version || "")) ||
          (h.resumen !== undefined && !esTexto(h.resumen)) ||
          (h.cambio !== undefined && !esTexto(h.cambio)) ||
          (h.referenciaAfectada !== undefined && !esTexto(h.referenciaAfectada)))
        e.push("historial[" + i + "] debe ser {fecha real, autor identificable o PENDIENTE_REVISION, resumen/cambio, referenciaAfectada}");
      else {
        if (anterior && h.fecha < anterior) e.push("historial no cronológico");
        anterior = h.fecha;
      }
    });
  }
  if (!esListaTextos(a.claves)) e.push("claves debe ser lista no vacía de textos");
  /* Campos editoriales: estructuralmente pueden faltar (la ficha existe),
     pero si vienen, deben tener tipo y fecha reales. */
  if (a.responsableRevision !== undefined && a.responsableRevision !== null &&
      !esTexto(a.responsableRevision))
    e.push("responsableRevision debe ser texto no vacío o null");
  ["fechaVerificacion", "fechaRevisionEditorial", "proximaRevision"]
    .forEach(k => fechaOpcional(a, k, e));
  if (a.fuenteComprobada !== undefined && typeof a.fuenteComprobada !== "boolean")
    e.push("fuenteComprobada debe ser booleano");
  if (a.fuenteRevisadaUrl !== undefined && a.fuenteRevisadaUrl !== null &&
      !httpsOk(a.fuenteRevisadaUrl))
    e.push("fuenteRevisadaUrl debe ser URL https válida, sin credenciales, o null");
  if (a.resultadoRevision !== undefined && a.resultadoRevision !== null &&
      !RESULTADOS_REVISION.includes(a.resultadoRevision))
    e.push("resultadoRevision debe ser confirmada, modificada, no_vigente o pendiente_revision");
  if (esIsoDate(a.fechaVerificacion) && esIsoDate(a.proximaRevision) &&
      a.proximaRevision < a.fechaVerificacion)
    e.push("proximaRevision anterior a fechaVerificacion");
  return e;
}

/* ---------- Ayudas: capa editorial / condición de publicación ----------
   No muta `a`: devuelve el estado calculado y los motivos. */
function condicionPublicacionAyuda(a, fechaReferencia) {
  /* fechaReferencia: "AAAA-MM-DD" (legacy, vale para legal y editorial)
     o {fechaLegalRef, fechaEditorialRef} del esquema-v043. */
  let fechaLegalRef = fechaReferencia, fechaEditorialRef = fechaReferencia;
  if (fechaReferencia && typeof fechaReferencia === "object") {
    fechaLegalRef = fechaReferencia.fechaLegalRef;
    fechaEditorialRef = fechaReferencia.fechaEditorialRef;
    fechaReferencia = fechaEditorialRef;
  }
  /* Diagnóstico separado por estado: cada motivo cae en su cubeta
     (estructura / vigencia / editorial / estado) y `motivos` es la
     lista plana compatible. Así se sabe QUÉ estado falla y por qué,
     sin mezclar un error de tipos con una revisión vencida. */
  const diagnostico = { estructura: [], vigencia: [], editorial: [], estado: [],
    requiereRevisionEditorial: true, requiereCompletarDatos: true,
    requiereCorreccionEstructura: true, comparacionUrl: "estricta_literal" };
  const avisos = [];
  const erroresRef = [];
  const ref = fechaReferenciaValida(fechaEditorialRef, erroresRef);
  const refLegal = fechaReferenciaValida(fechaLegalRef, erroresRef);
  diagnostico.estructura.push(...erroresRef);
  const estructurales = validarAyudaEstructural(a);
  const estructuraValida = estructurales.length === 0 && erroresRef.length === 0;
  diagnostico.estructura.push(...estructurales);
  const plano = () => [
    ...diagnostico.estructura.map(x => "estructural: " + x),
    ...diagnostico.vigencia, ...diagnostico.editorial, ...diagnostico.estado];
  if (!esObjeto(a) || ref === null || refLegal === null)
    return { publicable: false, estadoCalculado: "no_publicable",
      requiereRevision: true,
      estados: { estructuraValida: false, vigentePorFechas: false,
        editorialRevisado: false, vigenciaLegalEvaluada: false,
        revisionEditorialVigente: false, trazabilidadCompleta: false,
        aprobadoPublicacion: false },
      diagnostico, avisos, errores: diagnostico.estructura, motivos: plano() };

  /* Vigencia LEGAL (esquema-v043): solo vigenciaDesde/Hasta contra
     fechaLegalRef. proximaRevision NO entra aquí: es control
     editorial, no caducidad legal. */
  const vigenciaLegalEvaluada = estructuraValida &&
    (!esIsoDate(a.vigenciaDesde) || a.vigenciaDesde <= refLegal) &&
    (!esIsoDate(a.vigenciaHasta) || a.vigenciaHasta >= refLegal);
  /* Vigencia por fechas (legacy v0.4.2): rango iniciado y no vencido (los bordes
     cuentan: vigenciaHasta o proximaRevision = fecha de referencia
     aún están vigentes ese día) y reverificación no vencida. */
  const vigentePorFechas =
    (!esIsoDate(a.vigenciaDesde) || a.vigenciaDesde <= refLegal) &&
    (!esIsoDate(a.vigenciaHasta) || a.vigenciaHasta >= refLegal) &&
    esIsoDate(a.proximaRevision) && a.proximaRevision >= ref;
  if (esIsoDate(a.vigenciaDesde) && a.vigenciaDesde > refLegal)
    diagnostico.vigencia.push("vigencia aún no iniciada (" + a.vigenciaDesde + ")");
  if (esIsoDate(a.vigenciaHasta) && a.vigenciaHasta < refLegal)
    diagnostico.vigencia.push("vigencia vencida el " + a.vigenciaHasta +
      " aunque el estado almacenado sea '" + a.estado + "'");
  if (!esIsoDate(a.proximaRevision))
    diagnostico.vigencia.push("sin proximaRevision real");
  else if (a.proximaRevision < ref)
    diagnostico.vigencia.push("revisión vencida el " + a.proximaRevision +
      ": necesita reverificación");

  /* Revisión editorial auditable: responsable identificado, revisión y
     verificación no futuras (igual a la fecha de referencia vale), y
     fuente comprobada con resultado "confirmada".
     URL exacta: comparación carácter a carácter, SIN normalizar
     (barra final, mayúsculas o parámetros cuentan como diferencia).
     Si la URL publicada cambia, hay que recomprobarla y actualizar
     fuenteRevisadaUrl; no se acepta una URL "equivalente". */
  const marcadorPendiente = tieneMarcadorPendiente(a);
  if (marcadorPendiente) {
    diagnostico.editorial.push("contiene PENDIENTE_REVISION: válido como borrador, bloqueado para publicación");
    avisos.push("Contiene PENDIENTE_REVISION: válido como borrador, bloqueado para publicación.");
  }
  const requisitosTrazables = Array.isArray(a.requisitos) && a.requisitos.length >= 2 &&
    a.requisitos.every(r => esObjeto(r) && esTexto(r.texto) &&
      !esMarcadorPendiente(r.texto) && r.verificado === true && httpsOk(r.fuenteUrl));
  if (!requisitosTrazables)
    diagnostico.editorial.push("requisitos sin trazabilidad completa: cada ítem debe ser {texto, fuenteUrl https, verificado:true} (los textos legacy no publican hasta migrar)");
  const responsableOk = esResponsableIdentificable(a.responsableRevision);
  if (!responsableOk)
    diagnostico.editorial.push("sin responsable de revisión editorial identificado");
  if (!esIsoDate(a.fechaRevisionEditorial))
    diagnostico.editorial.push("sin fechaRevisionEditorial real: no consta revisión editorial");
  else if (a.fechaRevisionEditorial > ref)
    diagnostico.editorial.push("fechaRevisionEditorial futura (" +
      a.fechaRevisionEditorial + ") respecto a la fecha de referencia");
  if (!esIsoDate(a.fechaVerificacion))
    diagnostico.editorial.push("sin fechaVerificacion real");
  else if (a.fechaVerificacion > ref)
    diagnostico.editorial.push("fechaVerificacion futura (" + a.fechaVerificacion +
      ") respecto a la fecha de referencia");
  if (a.fuenteComprobada !== true)
    diagnostico.editorial.push("fuente no comprobada: falta fuenteComprobada=true");
  if (a.resultadoRevision !== "confirmada")
    diagnostico.editorial.push("resultadoRevision no es 'confirmada': " +
      (a.resultadoRevision || "sin registrar"));
  (Array.isArray(a.historial) ? a.historial : []).forEach((h, i) => {
    if (esObjeto(h) && esIsoDate(h.fecha) && h.fecha > ref)
      diagnostico.editorial.push("historial[" + i + "].fecha futura (" + h.fecha + ")");
  });
  if (!httpsOk(a.fuenteRevisadaUrl) || a.fuenteRevisadaUrl !== a.fuenteUrl)
    diagnostico.editorial.push(
      "fuenteRevisadaUrl no coincide exactamente con fuenteUrl publicada");
  if (a.alcanceFuente !== "ficha_o_requisito_especifico")
    diagnostico.editorial.push(
      "alcanceFuente no es ficha_o_requisito_especifico: una raíz de sitio no respalda requisitos verificados");
  const editorialRevisado = responsableOk && !marcadorPendiente && requisitosTrazables &&
    esIsoDate(a.fechaRevisionEditorial) && a.fechaRevisionEditorial <= ref &&
    esIsoDate(a.fechaVerificacion) && a.fechaVerificacion <= ref &&
    a.fuenteComprobada === true && a.resultadoRevision === "confirmada" &&
    a.alcanceFuente === "ficha_o_requisito_especifico" &&
    httpsOk(a.fuenteRevisadaUrl) && a.fuenteRevisadaUrl === a.fuenteUrl &&
    Array.isArray(a.historial) && a.historial.length > 0 &&
    a.historial.every(h => esObjeto(h) && esIsoDate(h.fecha) && h.fecha <= ref);

  if (a.estado !== "vigente")
    diagnostico.estado.push("estado almacenado: " + a.estado);
  /* Estados esquema-v043. revisionEditorialVigente mira solo
     resultadoRevision y proximaRevision (control editorial);
     trazabilidadCompleta exige fuente comprobada exacta, responsable
     identificable, sin marcadores y requisitos verificados. La
     aprobación sigue siendo el superconjunto estricto v0.4.3:
     solo resultadoRevision "confirmada" publica. */
  const revisionEditorialVigente = estructuraValida &&
    a.resultadoRevision === "confirmada" &&
    esIsoDate(a.proximaRevision) && a.proximaRevision >= ref;
  const trazabilidadCompleta = estructuraValida && !marcadorPendiente &&
    responsableOk && requisitosTrazables &&
    a.alcanceFuente === "ficha_o_requisito_especifico" &&
    a.fuenteComprobada === true &&
    httpsOk(a.fuenteRevisadaUrl) && a.fuenteRevisadaUrl === a.fuenteUrl &&
    esIsoDate(a.fechaVerificacion) && a.fechaVerificacion <= ref &&
    esIsoDate(a.fechaRevisionEditorial) && a.fechaRevisionEditorial <= ref &&
    Array.isArray(a.historial) && a.historial.length > 0 &&
    a.historial.every(h => esObjeto(h) && esIsoDate(h.fecha) && h.fecha <= ref &&
      !esMarcadorPendiente(h.autor));
  if (esIsoDate(a.proximaRevision) && a.proximaRevision < ref)
    avisos.push("Control editorial vencido: necesita revisión editorial (no implica caducidad legal).");
  if (a.resultadoRevision === "no_vigente")
    avisos.push("resultadoRevision es 'no_vigente': publicación bloqueada.");
  if (a.resultadoRevision === "pendiente_revision")
    avisos.push("Revisión editorial pendiente: publicación bloqueada hasta confirmarla.");
  const aprobadoPublicacion = estructuraValida && vigentePorFechas &&
    vigenciaLegalEvaluada && revisionEditorialVigente && trazabilidadCompleta &&
    editorialRevisado && a.estado === "vigente";
  diagnostico.requiereRevisionEditorial = !revisionEditorialVigente || a.estado !== "vigente";
  diagnostico.requiereCompletarDatos = !trazabilidadCompleta;
  diagnostico.requiereCorreccionEstructura = !estructuraValida;
  let estadoCalculado = "vigente";
  if (!aprobadoPublicacion) {
    estadoCalculado = (esIsoDate(a.vigenciaHasta) && a.vigenciaHasta < refLegal) ||
      a.estado === "caducada" ? "caducada" : "necesita_revision";
    if (!estructuraValida) estadoCalculado = "no_publicable";
  }
  return { publicable: aprobadoPublicacion, estadoCalculado,
    requiereRevision: !aprobadoPublicacion,
    estados: { estructuraValida, vigentePorFechas, editorialRevisado,
      vigenciaLegalEvaluada, revisionEditorialVigente, trazabilidadCompleta,
      aprobadoPublicacion },
    diagnostico, avisos, errores: diagnostico.estructura, motivos: plano() };
}
/* --- API esquema-v043 (nombres del borrador pegado) --- */
function validarEstructuraFichaV043(ficha) {
  const errores = validarAyudaEstructural(ficha);
  return { valida: errores.length === 0, errores };
}
function evaluarFichaV043(ficha, fechas) {
  /* No muta la ficha: devuelve objetos nuevos (estados/diagnostico/avisos). */
  return condicionPublicacionAyuda(ficha, fechas || {});
}
function validarAyudaEditorial(a, fechaReferencia) {
  return condicionPublicacionAyuda(a, fechaReferencia).motivos;
}
function ayudaVisible(a, fechaReferencia) {
  return condicionPublicacionAyuda(a, fechaReferencia).publicable;
}
function filtrarAyudasPublicables(ayudas, fechaReferencia) {
  if (!Array.isArray(ayudas)) return [];
  return ayudas.filter(a => ayudaVisible(a, fechaReferencia));
}

/* ---------- Plantillas ---------- */
function validarPlantillaEstructural(p) {
  if (!esObjeto(p)) return ["plantilla debe ser un objeto (no array ni null)"];
  const e = [];
  textosObligatorios(p, ["id", "titulo", "cuando", "aviso", "version", "estadoRevision",
    "normativa", "ambito", "revisor", "cuerpo", "fuenteNombre", "alcanceFuente",
    "justificacionDni"], e);
  if (esTexto(p.alcanceFuente) && !ALCANCES_FUENTE_PLANTILLA.includes(p.alcanceFuente))
    e.push("alcanceFuente de plantilla no válido: " + p.alcanceFuente);
  if (typeof p.fuenteComprobada !== "boolean")
    e.push("fuenteComprobada debe ser booleano");
  if (p.fuenteUrl !== null && !httpsOk(p.fuenteUrl))
    e.push("fuenteUrl debe ser null o URL https válida sin credenciales");
  if (p.fechaComprobacionFuente !== null && !esIsoDate(p.fechaComprobacionFuente))
    e.push("fechaComprobacionFuente debe ser null o fecha real AAAA-MM-DD");
  if (p.fuenteComprobada === true && (!httpsOk(p.fuenteUrl) || !esIsoDate(p.fechaComprobacionFuente)))
    e.push("fuente comprobada exige fuenteUrl https y fechaComprobacionFuente real");
  if (p.fuenteComprobada === false && (p.fuenteUrl !== null || p.fechaComprobacionFuente !== null))
    e.push("fuente no comprobada: fuenteUrl y fechaComprobacionFuente deben ser null (marcador pendiente, no enlace sin verificar)");
  if (esTexto(p.id) && !/^[a-z0-9][a-z0-9-]*$/.test(p.id)) e.push("id debe ser slug [a-z0-9-]");
  if (esTexto(p.version) && !/^\d+\.\d+\.\d+$/.test(p.version))
    e.push("version debe ser semver X.Y.Z");
  if (!esIsoDate(p.fechaRevision)) e.push("fechaRevision debe ser fecha real AAAA-MM-DD");
  if (!Array.isArray(p.campos) || !p.campos.length ||
      !p.campos.every(c => Array.isArray(c) && c.length === 2 && esTexto(c[0]) && esTexto(c[1])))
    e.push("campos debe ser lista no vacía de pares [id, etiqueta] de texto");
  if (!esListaTextos(p.exclusiones) || p.exclusiones.length < 2)
    e.push("exclusiones obligatorias: al menos 2 textos propios con cuándo NO usarla");
  if (!esListaTextos(p.viasPosteriores))
    e.push("viasPosteriores obligatorias: lista de textos con el paso siguiente");
  if (!esListaTextos(p.subcasos))
    e.push("subcasos obligatorios: lista de textos con los casos que cubre");
  if (!Array.isArray(p.historial) || !p.historial.length)
    e.push("historial de modificaciones obligatorio");
  else p.historial.forEach((h, i) => {
    if (!esObjeto(h) || !esTexto(h.version) || !esIsoDate(h.fecha) || !esTexto(h.cambio) ||
        !esTexto(h.autor) || !esTexto(h.resumen) || !esTexto(h.referenciaAfectada))
      e.push("historial[" + i + "] debe ser objeto {version, fecha real, cambio, autor, resumen, referenciaAfectada}");
  });
  if (Array.isArray(p.historial) && p.historial.length && esTexto(p.version) &&
      esObjeto(p.historial[p.historial.length - 1]) &&
      p.historial[p.historial.length - 1].version !== p.version)
    e.push("version de plantilla incoherente con la última entrada del historial");
  const definidos = (Array.isArray(p.campos) ? p.campos : [])
    .filter(c => Array.isArray(c)).map(c => c[0]);
  if (new Set(definidos).size !== definidos.length) e.push("campos con id duplicado");
  [...String(p.cuerpo || "").matchAll(/\{(\w+)\}/g)].map(m => m[1])
    .forEach(u => { if (!definidos.includes(u)) e.push("hueco {" + u + "} sin campo definido"); });
  return e;
}
/* Editorial de plantilla: un borrador pendiente de revisión jurídica pasa
   lo estructural pero NO se presenta como modelo validado. */
function validarPlantillaEditorial(p, fechaReferencia) {
  const motivos = [];
  const ref = fechaReferenciaValida(fechaReferencia, motivos);
  motivos.push(...validarPlantillaEstructural(p).map(x => "estructural: " + x));
  if (!esObjeto(p) || ref === null) return motivos;
  if (!esTexto(p.revisor) || /^pendiente/i.test(p.revisor.trim()) ||
      /pendiente/i.test(p.estadoRevision || ""))
    motivos.push("pendiente de revisión jurídica profesional: es borrador, no modelo validado");
  if (p.fuenteComprobada !== true)
    motivos.push("fuente oficial pendiente de comprobar: no presentar como referencia verificada");
  if (esIsoDate(p.fechaComprobacionFuente) && p.fechaComprobacionFuente > ref)
    motivos.push("fechaComprobacionFuente futura (" + p.fechaComprobacionFuente +
      ") respecto a la fecha de referencia");
  if (esIsoDate(p.fechaRevision) && p.fechaRevision > ref)
    motivos.push("fechaRevision futura (" + p.fechaRevision +
      ") respecto a la fecha de referencia");
  (Array.isArray(p.historial) ? p.historial : []).forEach((h, i) => {
    if (esObjeto(h) && esIsoDate(h.fecha) && h.fecha > ref)
      motivos.push("historial[" + i + "].fecha futura (" + h.fecha + ")");
  });
  return motivos;
}

/* ---------- Conjunto de datos ---------- */
function validarDatos(d) { /* solo estructural */
  const errores = [];
  if (!esObjeto(d)) return ["datos debe ser un objeto"];
  if (!/^\d+\.\d+\.\d+$/.test(d.version || "")) errores.push("version debe ser semver X.Y.Z");
  if (!esIsoDate(d.fechaRevision)) errores.push("fechaRevision debe ser fecha real AAAA-MM-DD");
  if (!Array.isArray(d.ayudas)) errores.push("ayudas debe ser lista");
  if (!Array.isArray(d.plantillas)) errores.push("plantillas debe ser lista");
  const ids = new Set();
  (Array.isArray(d.ayudas) ? d.ayudas : []).forEach(a => {
    validarAyudaEstructural(a).forEach(x => errores.push("ayuda " + (esObjeto(a) && a.id || "?") + ": " + x));
    if (esObjeto(a)) { if (ids.has(a.id)) errores.push("id duplicado " + a.id); ids.add(a.id); }
  });
  (Array.isArray(d.plantillas) ? d.plantillas : []).forEach(p => {
    validarPlantillaEstructural(p).forEach(x => errores.push("plantilla " + (esObjeto(p) && p.id || "?") + ": " + x));
    if (esObjeto(p)) { if (ids.has(p.id)) errores.push("id duplicado " + p.id); ids.add(p.id); }
  });
  return errores;
}
function validarDatosEditorial(d, fechaReferencia) {
  const errores = [];
  if (!esObjeto(d)) return ["datos debe ser un objeto"];
  const ref = fechaReferenciaValida(fechaReferencia, errores);
  if (ref !== null && esIsoDate(d.fechaRevision) && d.fechaRevision > ref)
    errores.push("datos: fechaRevision futura (" + d.fechaRevision + ")");
  (Array.isArray(d.ayudas) ? d.ayudas : []).forEach(a =>
    validarAyudaEditorial(a, fechaReferencia)
      .forEach(x => errores.push("ayuda " + (esObjeto(a) && a.id || "?") + ": " + x)));
  (Array.isArray(d.plantillas) ? d.plantillas : []).forEach(p =>
    validarPlantillaEditorial(p, fechaReferencia)
      .forEach(x => errores.push("plantilla " + (esObjeto(p) && p.id || "?") + ": " + x)));
  return errores;
}

const api = {
  ESTADOS_AYUDA, AMBITOS_NIVEL, RESULTADOS_REVISION, TIPOS_AYUDA,
  ALCANCES_FUENTE, ALCANCES_FUENTE_PLANTILLA, CLAVES_HEREDADAS_OBLIGATORIAS, CLAVES_V043_OBLIGATORIAS,
  CLAVES_CONDICIONADAS, CLAVES_FICHA_V043, auditarFusionFicha, igualesEstables,
  esResponsableIdentificable, esIsoDate, hoyCivil, MARCADOR_PENDIENTE,
  esMarcadorPendiente, tieneMarcadorPendiente, requisitoTexto,
  esUrlHttpsValida: httpsOk, validarEstructuraFichaV043, evaluarFichaV043,
  validarAyudaEstructural, validarAyudaEditorial,
  validarAyuda: validarAyudaEstructural, /* compat: estructural, no publicable */
  condicionPublicacionAyuda, evaluarPublicacionAyuda: condicionPublicacionAyuda,
  ayudaVisible, filtrarAyudasPublicables,
  validarPlantillaEstructural, validarPlantillaEditorial,
  validarPlantilla: validarPlantillaEstructural,
  validarDatos, validarDatosEditorial
};
if (typeof window !== "undefined") window.BC_ESQUEMA = api;
if (typeof module !== "undefined") module.exports = api;
})();
