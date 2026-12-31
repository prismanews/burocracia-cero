/* Renderizado DOM de ayudas — Burocracia Cero v0.5.7.
   Frontera de capas: recibe modelos ya calculados por vista.js
   ({fichaResumen, vista}) y solo pinta. No decide publicación: lee
   vista.mostrarEnCatalogoActivo / mostrarEnEntornoEditorial, nunca
   la evaluación ni fechas/estados de la ficha. Todo texto de datos
   entra con textContent (nunca como HTML) y los enlaces solo se
   crean si son https con hostname. */
(function () {
"use strict";
const CLASES_BUCKET = new Map([
  ["catalogo_activo", "bc-panel--publico"],
  ["entorno_editorial", "bc-panel--editorial"]
]);

function documentoDe(contenedor) {
  return (contenedor && contenedor.ownerDocument) ||
    (typeof document !== "undefined" ? document : null);
}
function limpiar(contenedor) {
  if (typeof contenedor.replaceChildren === "function") contenedor.replaceChildren();
  else while (contenedor.firstChild) contenedor.removeChild(contenedor.firstChild);
}
function el(doc, tag, texto, clase) {
  const nodo = doc.createElement(tag);
  if (clase) nodo.className = clase;
  if (texto !== undefined && texto !== null) nodo.textContent = String(texto);
  return nodo;
}
/* Enlace solo https con hostname no vacío y sin credenciales. */
function crearEnlaceSeguro(url, texto, doc) {
  if (typeof url !== "string" || !doc) return null;
  let parsed;
  try { parsed = new URL(url); } catch (e) { return null; }
  if (parsed.protocol !== "https:" || !parsed.hostname ||
      parsed.username || parsed.password) return null;
  const a = doc.createElement("a");
  a.href = parsed.toString();
  a.rel = "noopener noreferrer";
  a.textContent = texto || "Fuente oficial";
  return a;
}
function listaTextos(doc, textos) {
  const ul = doc.createElement("ul");
  (Array.isArray(textos) ? textos : []).forEach(t => {
    if (typeof t === "string" && t.trim()) ul.appendChild(el(doc, "li", t));
  });
  return ul;
}

/* Catálogo público: solo modelos aprobados; sin avisos, errores ni
   alerta editorial interna (eso vive en el panel editorial). */
function renderizarCatalogoPublico(modelos, contenedor) {
  const doc = documentoDe(contenedor);
  if (!doc || !contenedor) return 0;
  limpiar(contenedor);
  const clase = CLASES_BUCKET.get("catalogo_activo");
  if (clase && contenedor.classList) contenedor.classList.add(clase);
  let pintadas = 0;
  (Array.isArray(modelos) ? modelos : []).forEach(modelo => {
    const f = modelo && modelo.fichaResumen, v = modelo && modelo.vista;
    if (!f || !v || v.mostrarEnCatalogoActivo !== true) return;
    const art = el(doc, "article", null, "tarjeta");
    art.appendChild(el(doc, "h3", f.titulo || ""));
    art.appendChild(el(doc, "p", f.descripcion || ""));
    if (f.comprobacionEtiqueta) {
      const pComprobada = el(doc, "p", null, "ayuda-comprobada");
      pComprobada.appendChild(el(doc, "strong", f.comprobacionEtiqueta));
      art.appendChild(pComprobada);
    }
    const meta = [f.tipoEtiqueta, f.categoria, f.ambito, f.certeza]
      .filter(t => typeof t === "string" && t.trim()).join(" · ");
    if (meta) art.appendChild(el(doc, "p", meta, "meta"));
    art.appendChild(el(doc, "p",
      "Organismo: " + (f.organismo || "") +
      " · Dónde se pide o se entra: " + (f.canalTramite || ""), "meta"));
    const pFuente = el(doc, "p", null, "meta");
    pFuente.appendChild(el(doc, "span", "Consulta la fuente oficial: "));
    const enlace = crearEnlaceSeguro(f.fuenteUrl, f.fuenteNombre || "Fuente oficial", doc);
    if (enlace) { pFuente.appendChild(enlace); pFuente.appendChild(el(doc, "span", " (comprobada)")); }
    else pFuente.appendChild(el(doc, "span", "no consta enlace válido en la ficha"));
    art.appendChild(pFuente);
    if (v.textoCaducidadLegal) art.appendChild(el(doc, "p", v.textoCaducidadLegal, "meta"));
    if (f.controlEditorialEtiqueta) art.appendChild(el(doc, "p", f.controlEditorialEtiqueta, "meta"));
    if (f.responsableRevision)
      art.appendChild(el(doc, "p", "Quién lo ha comprobado: " + f.responsableRevision, "meta"));
    art.appendChild(el(doc, "p", (f.requisitosEtiqueta || "Requisitos") + ":", "meta"));
    art.appendChild(listaTextos(doc, f.requisitosTextos));
    if (f.advertencia) art.appendChild(el(doc, "p", f.advertencia, "meta"));
    contenedor.appendChild(art);
    pintadas++;
  });
  if (!pintadas) {
    const vacio = el(doc, "div",
      "Ninguna ayuda verificada coincide todavía. El catálogo crece solo con fuentes oficiales comprobadas, no con promesas.",
      "tarjeta");
    vacio.setAttribute("role", "status");
    contenedor.appendChild(vacio);
  }
  return pintadas;
}

/* Panel editorial (interno, no se monta en la página pública):
   avisos y errores como listas, alerta de control editorial. */
function renderizarPanelEditorial(modelos, contenedor) {
  const doc = documentoDe(contenedor);
  if (!doc || !contenedor) return 0;
  limpiar(contenedor);
  const clase = CLASES_BUCKET.get("entorno_editorial");
  if (clase && contenedor.classList) contenedor.classList.add(clase);
  let pintadas = 0;
  (Array.isArray(modelos) ? modelos : []).forEach(modelo => {
    const f = modelo && modelo.fichaResumen, v = modelo && modelo.vista;
    if (!v || v.mostrarEnEntornoEditorial !== true) return;
    const sec = el(doc, "section", null, "tarjeta");
    sec.appendChild(el(doc, "h4", (f && (f.titulo || f.id)) || "Ficha sin título"));
    if (v.alertaEditorialInterna && v.textoControlEditorial)
      sec.appendChild(el(doc, "p", v.textoControlEditorial, "meta"));
    if (Array.isArray(v.avisos) && v.avisos.length) {
      sec.appendChild(el(doc, "p", "Avisos:", "meta"));
      sec.appendChild(listaTextos(doc, v.avisos));
    }
    if (Array.isArray(v.errores) && v.errores.length) {
      sec.appendChild(el(doc, "p", "Errores:", "meta"));
      sec.appendChild(listaTextos(doc, v.errores));
    }
    contenedor.appendChild(sec);
    pintadas++;
  });
  return pintadas;
}

const api = { crearEnlaceSeguro, renderizarCatalogoPublico, renderizarPanelEditorial };
if (typeof window !== "undefined") window.BC_RENDER = api;
if (typeof module !== "undefined") module.exports = api;
})();
