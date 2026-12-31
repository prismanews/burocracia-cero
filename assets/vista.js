/* Modelo de vista de ayudas — Burocracia Cero v0.5.7 (esquema-v043).
   Capas, sin duplicar responsabilidades:
   - Modelo: datos/datos.js (fichas, fuente única).
   - Contrato: datos/esquema.js (validación estructural/editorial y
     decisión de publicación; campos UI heredados validados solo ahí).
   - Vista: este archivo. Convierte una ficha YA publicable en un objeto
     de presentación (etiquetas y textos listos para pintar). No valida
     ni decide publicación por su cuenta: para filtrar usa esquema.js.
     No muta la ficha: devuelve objetos y listas nuevos.
   - Pintado: assets/render.js (DOM de ayudas) y assets/app.js
     (resto de la página, buscador, cuestionario). */
(function () {
"use strict";
const esquema = (typeof window !== "undefined" && window.BC_ESQUEMA) ||
  (typeof require !== "undefined" ? require("../datos/esquema.js") : null);

function fechaEtiqueta(valor) {
  return esquema && esquema.esIsoDate(valor) ? valor : null;
}

/* Ficha -> vista. Defensiva con fechas: una fecha no válida nunca se
   pinta como si constara; se dice que no consta. La publicación ya la
   decidió esquema.js; esto solo presenta. */
function vistaAyuda(a) {
  if (!a || typeof a !== "object" || Array.isArray(a)) return null;
  const vigenciaHasta = fechaEtiqueta(a.vigenciaHasta);
  const verificada = fechaEtiqueta(a.fechaVerificacion);
  const proxima = fechaEtiqueta(a.proximaRevision);
  return {
    id: a.id,
    tipo: a.tipo,
    tipoEtiqueta: a.tipo === "orientacion" ? "Orientación" : "Prestación",
    titulo: a.titulo,
    descripcion: a.descripcion,
    categoria: a.categoria,
    ambito: a.ambito,
    certeza: a.certeza,
    organismo: a.organismo,
    canalTramite: a.canalTramite || "No consta canal específico en la ficha",
    fuenteNombre: a.fuenteNombre,
    fuenteUrl: a.fuenteUrl,
    vigenciaEtiqueta: vigenciaHasta
      ? "La fuente oficial indica vigencia hasta el " + vigenciaHasta
      : "La fuente oficial no indica una fecha de fin en esta ficha",
    controlEditorialEtiqueta: (verificada && proxima)
      ? "Información revisada: comprobado el " + verificada +
        " en la web oficial. Volveremos a comprobarlo antes del " + proxima +
        " (esa fecha es nuestro control, no la caducidad de la ayuda)"
      : "Información pendiente de revisión: sin fecha válida de comprobación",
    comprobacionEtiqueta: verificada
      ? "Última comprobación: " + verificada.slice(8,10) + "/" + verificada.slice(5,7) + "/" + verificada.slice(0,4)
      : "Última comprobación: no consta fecha válida",
    responsableRevision: a.responsableRevision,
    requisitosEtiqueta: a.tipo === "orientacion"
      ? "Qué puedes pedir o comprobar" : "Requisitos a comprobar en la fuente",
    requisitosTextos: (Array.isArray(a.requisitos) ? a.requisitos : [])
      .map(r => esquema ? esquema.requisitoTexto(r)
        : (r && typeof r === "object" ? r.texto : r))
      .filter(t => typeof t === "string" && t.trim().length > 0),
    advertencia: a.advertencia || ""
  };
}

/* Solo fichas publicables según el contrato, ya como vistas.
   fechaReferencia inyectable (legacy o {fechaLegalRef, fechaEditorialRef}). */
function vistasAyudasPublicables(ayudas, fechaReferencia) {
  if (!esquema || !Array.isArray(ayudas)) return [];
  return esquema.filtrarAyudasPublicables(ayudas, fechaReferencia)
    .map(vistaAyuda).filter(Boolean);
}

function congelarProfundo(v){
  if(!v||typeof v!=="object") return v;
  Object.freeze(v);
  Object.values(v).forEach(congelarProfundo);
  return v;
}
/* Modelo completo para render.js: la decisión la toma esquema.js;
   aquí solo se empaqueta (inmutable) fichaResumen + vista. app.js y
   render.js leen vista.*, nunca reevalúan fechas ni estados. */
function construirModeloVistaFicha(ficha, fechas){
  const evaluacion = esquema ? esquema.evaluarFichaV043(ficha, fechas||{})
    : {estados:{estructuraValida:false,aprobadoPublicacion:false},
       diagnostico:{requiereRevisionEditorial:true},avisos:[],errores:["sin esquema cargado"]};
  const estados=evaluacion.estados||{}, diag=evaluacion.diagnostico||{};
  const resumen=vistaAyuda(ficha);
  const proxima=ficha&&typeof ficha==="object"?fechaEtiqueta(ficha.proximaRevision):null;
  const aprobado=estados.aprobadoPublicacion===true;
  return congelarProfundo({
    fichaResumen:resumen,
    evaluacion,
    vista:{
      bucket:aprobado?"catalogo_activo":"entorno_editorial",
      mostrarEnCatalogoActivo:aprobado,
      mostrarEnEntornoEditorial:!aprobado,
      alertaEditorialInterna:estados.estructuraValida===true&&diag.requiereRevisionEditorial===true,
      textoCaducidadLegal:resumen?resumen.vigenciaEtiqueta:"La fuente oficial no indica una fecha de fin en esta ficha",
      textoControlEditorial:proxima?"Volveremos a comprobarlo antes del "+proxima
        :"Información pendiente de revisión",
      avisos:Array.isArray(evaluacion.avisos)?evaluacion.avisos.slice():[],
      errores:Array.isArray(evaluacion.errores)?evaluacion.errores.slice():[]
    }
  });
}
const api = { vistaAyuda, vistasAyudasPublicables, construirModeloVistaFicha };
if (typeof window !== "undefined") window.BC_VISTA = api;
if (typeof module !== "undefined") module.exports = api;
})();
