"use strict";
/* Regresión DOM/estática del renderizado de ayudas (v0.5.7).
   Ejecutar: node pruebas/pruebas-render.js  (también la corre pruebas.js)
   DOM falso mínimo: registra elementos creados y texto; si un dato
   con HTML se insertara como markup, aparecerían nodos extra. */
const assert = require("assert");
const fs = require("fs"), path = require("path");
const render = require("../assets/render.js");
const vista = require("../assets/vista.js");
global.window = global.window || {};
require("../datos/datos.js");
const D = global.window.BC_DATOS;
const FECHAS = { fechaLegalRef: "2026-12-30", fechaEditorialRef: "2026-12-30" };

class El {
  constructor(tag, doc) {
    this.tagName = tag.toUpperCase(); this.ownerDocument = doc;
    this.children = []; this.className = ""; this.attrs = {};
    this._texto = ""; this.classList = { _s: new Set(),
      add: c => this.classList._s.add(c) };
  }
  set textContent(v) { this._texto = String(v); this.children = []; }
  get textContent() {
    return this._texto + this.children.map(c => c.textContent).join("");
  }
  appendChild(c) { this.children.push(c); return c; }
  replaceChildren() { this.children = []; this._texto = ""; }
  setAttribute(k, v) { this.attrs[k] = v; }
  get firstChild() { return this.children[0] || null; }
  removeChild(c) { this.children = this.children.filter(x => x !== c); }
  buscar(tag, acc) {
    acc = acc || [];
    this.children.forEach(c => { if (c.tagName === tag) acc.push(c); c.buscar(tag, acc); });
    return acc;
  }
}
function nuevoContenedor() {
  const doc = { createElement: t => new El(t, doc) };
  return new El("div", doc);
}

module.exports = function pruebasRender() {
  let n = 0; const ok = (c, m) => { assert(c, m); n++; };
  const ficha = D.ayudas[0];
  const aprobada = vista.construirModeloVistaFicha(ficha, FECHAS);
  ok(aprobada.vista.bucket === "catalogo_activo", "render: ficha real aprobada -> catálogo activo");
  const pubFecha = nuevoContenedor();
  render.renderizarCatalogoPublico([aprobada], pubFecha);
  ok(pubFecha.textContent.includes("Última comprobación: 30/12/2026") &&
     pubFecha.textContent.indexOf("Última comprobación: 30/12/2026") < pubFecha.textContent.indexOf("Organismo:") &&
     pubFecha.textContent.includes("comprobado el 2026-12-30") &&
     pubFecha.textContent.includes("antes del 2027-01-26"),
     "render: fecha de comprobación y próxima revisión visibles");
  ok(Object.isFrozen(aprobada) && Object.isFrozen(aprobada.vista),
    "render: modelo de vista inmutable");

  /* Aislamiento público/editorial */
  const pendiente = vista.construirModeloVistaFicha(
    { ...ficha, responsableRevision: "PENDIENTE_REVISION" }, FECHAS);
  ok(pendiente.vista.bucket === "entorno_editorial", "render: pendiente -> entorno editorial");
  const pub = nuevoContenedor();
  ok(render.renderizarCatalogoPublico([aprobada, pendiente], pub) === 1,
    "render: público pinta solo aprobadas");
  ok(pub.buscar("ARTICLE").length === 1, "render: una sola tarjeta pública");
  const ed = nuevoContenedor();
  ok(render.renderizarPanelEditorial([aprobada, pendiente], ed) === 1,
    "render: panel editorial pinta solo no aprobadas");
  ok(!ed.textContent.includes(ficha.titulo) || ed.buscar("SECTION").length === 1,
    "render: aprobada no se duplica en editorial");

  /* Público sin avisos/errores/alerta; editorial con listas */
  const conAvisos = { fichaResumen: aprobada.fichaResumen,
    vista: { ...aprobada.vista, avisos: ["AVISO-INTERNO"], errores: ["ERROR-INTERNO"],
      alertaEditorialInterna: true, textoControlEditorial: "CONTROL-INTERNO" } };
  const pub2 = nuevoContenedor();
  render.renderizarCatalogoPublico([conAvisos], pub2);
  ok(!/AVISO-INTERNO|ERROR-INTERNO|CONTROL-INTERNO/.test(pub2.textContent),
    "render: catálogo público no filtra avisos/errores/alerta editorial");
  const edModelo = { fichaResumen: aprobada.fichaResumen,
    vista: { ...pendiente.vista, avisos: ["AVISO-INTERNO"], errores: ["ERROR-INTERNO"],
      alertaEditorialInterna: true, textoControlEditorial: "Volveremos a comprobarlo antes del 2027-01-26" } };
  const ed2 = nuevoContenedor();
  render.renderizarPanelEditorial([edModelo], ed2);
  ok(ed2.textContent.includes("AVISO-INTERNO") && ed2.textContent.includes("ERROR-INTERNO"),
    "render: panel editorial muestra avisos y errores");
  ok(ed2.buscar("UL").length >= 2 && ed2.buscar("LI").length >= 2,
    "render: avisos/errores como listas con contenedor");
  ok(ed2.textContent.includes("Volveremos a comprobarlo"),
    "render: alerta editorial solo en panel");

  /* Seguridad DOM: HTML en datos entra como texto */
  const xss = { fichaResumen: { ...aprobada.fichaResumen,
      titulo: "<script>alert(1)</script>", descripcion: "<img src=x onerror=alert(1)>",
      requisitosTextos: ["<b>requisito</b>"] },
    vista: aprobada.vista };
  const pub3 = nuevoContenedor();
  render.renderizarCatalogoPublico([xss], pub3);
  ok(pub3.buscar("SCRIPT").length === 0 && pub3.buscar("IMG").length === 0 &&
     pub3.buscar("B").length === 0, "render: HTML de datos no crea nodos");
  ok(pub3.textContent.includes("<script>alert(1)</script>"),
    "render: título peligroso queda como texto literal");

  /* Enlaces seguros */
  const doc = nuevoContenedor().ownerDocument;
  ok(render.crearEnlaceSeguro("https://ejemplo.gob.es/ficha", "Fuente", doc) !== null,
    "enlace: https con hostname válido");
  ["javascript:alert(1)", "http://ejemplo.gob.es/", "https://:443/x",
   "https://user:pass@ejemplo.gob.es/", "no es url", "", null, 42]
    .forEach(u => ok(render.crearEnlaceSeguro(u, "x", doc) === null,
      "enlace rechazado: " + String(u)));
  const enlace = render.crearEnlaceSeguro("https://ejemplo.gob.es/ficha", "Fuente", doc);
  ok(enlace.rel === "noopener noreferrer", "enlace: rel seguro");

  /* Malformados no rompen */
  const pub4 = nuevoContenedor();
  ok(render.renderizarCatalogoPublico([null, undefined, {}, [], aprobada], pub4) === 1,
    "render: modelos malformados no rompen el catálogo");
  ok(render.renderizarCatalogoPublico(null, nuevoContenedor()) === 0,
    "render: lista null -> vacío controlado");
  ok(render.renderizarPanelEditorial([null, {}], nuevoContenedor()) === 0,
    "render: panel con malformados -> vacío controlado");

  /* Estáticos: frontera de capas */
  const renderSrc = fs.readFileSync(path.join(__dirname, "..", "assets", "render.js"), "utf8");
  ok(!renderSrc.includes("innerHTML"), "estático: render.js sin innerHTML");
  ok(!/\.evaluacion|proximaRevision|vigenciaHasta|resultadoRevision|fuenteRevisadaUrl/.test(renderSrc),
    "estático: render.js no reinterpreta evaluación/fechas/estados");
  const appSrc = fs.readFileSync(path.join(__dirname, "..", "assets", "app.js"), "utf8");
  const pintar = appSrc.slice(appSrc.indexOf("function pintarAyudas"),
    appSrc.indexOf("const verificadas="));
  ok(!pintar.includes("innerHTML") && pintar.includes("renderizarCatalogoPublico"),
    "estático: pintarAyudas delega en render DOM, sin innerHTML");
  ok(!/proximaRevision|vigenciaHasta|resultadoRevision|fuenteRevisadaUrl/.test(pintar),
    "estático: pintarAyudas no compara fechas/estados/URLs");
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  ok(html.indexOf("assets/render.js") > html.indexOf("assets/vista.js") &&
     html.indexOf("assets/render.js") < html.indexOf("assets/app.js"),
    "estático: render.js cargado entre vista.js y app.js");
  return n;
};
if (require.main === module)
  console.log("OK — " + module.exports() + " comprobaciones de renderizado superadas");
