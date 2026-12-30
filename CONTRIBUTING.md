# Contribuir a Burocracia Cero

**Principio rector: la IA explica, nunca inventa derechos ni plazos ni sustituye la fuente oficial.**
El núcleo es determinista (reglas + plantillas revisadas). La IA es opcional y su salida es borrador asistido.

## Checklist de PR (obligatoria)

### Ayuda nueva o actualizada
- [ ] Fuente oficial https citada (`fuenteUrl`, `fuenteNombre`, `organismo`)
- [ ] `ambito` legible + `ambitoNivel` (`estatal`/`autonomico`/`municipal`), `vigenciaDesde`/`vigenciaHasta` (o `null` si no consta)
- [ ] `estado`: `vigente` solo si comprobada hoy; si no, `pendiente_revision` o `caducada`
- [ ] `responsableRevision`, `fechaRevisionEditorial`, `fechaVerificacion` y `proximaRevision` reales y **no futuras**; sin revisión editorial la ficha no se publica aunque pase lo estructural
- [ ] Fuente comprobada: `fuenteComprobada: true`, `fuenteRevisadaUrl` idéntica carácter a carácter a `fuenteUrl` (sin normalizar; si la URL cambia, recomprobar) y `resultadoRevision: "confirmada"` (si es `modificada`/`no_vigente`, no se publica hasta reconfirmar)
- [ ] Estados en verdadero: los cuatro v0.4.2 y los cinco esquema-v043 (`vigenciaLegalEvaluada`, `revisionEditorialVigente`, `trazabilidadCompleta`…; lo comprueba `evaluarFichaV043`/`condicionPublicacionAyuda`)
- [ ] Contrato de ficha (`datos/CONTRATO-FICHA-AYUDA.md`): `tipo` (`prestacion`/`orientacion`), `canalTramite` separado de `organismo` (sin «X / Y»), `historial` por ficha con autor identificable
- [ ] `responsableRevision` identificable (persona, rol o entidad); genéricos tipo «Revisión editorial del proyecto» rechazados por el validador
- [ ] `requisitos` itemizados como objetos `{texto, fuenteUrl, verificado}` (mínimo 2; `verificado: true` solo con fuente https) y `advertencia`: qué debe comprobar la persona; nunca afirmar que tiene derecho. Sin `PENDIENTE_REVISION` en fichas publicables
- [ ] Fuente oficial específica (requisitos/trámite), no la raíz del sitio si existe página concreta; vigencia legal `null` si no consta, sin inventar fechas
- [ ] `node pruebas/pruebas.js`, `node pruebas/pruebas-esquema-v043.js` y `node datos/validar.js --editorial` revisados (salida 1 = no publicable)
- [ ] Capas sin duplicar: modelo `datos.js`, contrato `esquema.js` (única validación, también de campos UI heredados), vista `assets/vista.js`, pintado `assets/app.js`

### Plantilla nueva o actualizada
- [ ] Norma/fuente citada (`normativa`), `ambito`, `revisor` identificado o «pendiente de revisión jurídica profesional»
- [ ] `exclusiones`: cuándo NO usarla (plazo vencido, acto firme, hechos no acreditables…)
- [ ] `historial` con versión, fecha y cambio; subir `version` de la plantilla
- [ ] Lenguaje de borrador: nunca «listo para presentar» sin revisión profesional
- [ ] Todos los huecos `{campo}` definidos en `campos` (lo comprueba el validador)

### Código
- [ ] Sin enviar textos del usuario a servidores salvo modo BYOK explícito y avisado
- [ ] IA nunca sobrescribe plazos, importes ni campos normativos de las reglas
- [ ] Accesibilidad: teclado, foco visible, letra grande, contraste, no solo color
- [ ] Pruebas adversas añadidas si tocas plazos/clasificador (sin fecha, condicionales, varios organismos)
