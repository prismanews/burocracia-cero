# Borrador de registro — Reverificación completa bono-social (antes del 2027-01-26)

Borrador breve de solo lectura / registro previo para documentar la
reverificación completa de `bono-social` en Burocracia Cero v0.4.4
(ventana previa al 26 de enero de 2027). Mantiene intactas las fronteras
del cierre: sin modificar el repositorio, sin mutar entradas previas de
`historial[]` y sin alterar el bloqueo jurídico (`PENDIENTE_REVISION`) de
las seis plantillas.

- **Ficha:** `bono-social` · **Versión base:** v0.4.4 (corte 2026-12-30)
- **Fecha real de comprobación:** YYYY-MM-DD (nunca futura; actualizar
  `fechaVerificacion` y `fechaRevisionEditorial`)
- **Persona / rol revisor:** revision-editorial-documental
- **Fuente oficial contrastada:**
  https://www.miteco.gob.es/es/energia/pobreza-energetica/pe-001/requisitos.html
- **Paridad de URLs:** `fuenteUrl` = `fuenteRevisadaUrl`
  ([sí / actualizada a la par]) · `vigenciaDesde`/`vigenciaHasta`: `null`
  salvo fecha legal expresa

## Contraste de requisitos y campos clave

- **Titularidad y contrato:** titular en vivienda habitual; PVPC ≤ 10 kW
  ([verificado / desfasado]).
- **Supuestos y circunstancias:** renta ≤ 1,5×IPREM (14 pagas) con
  incrementos, familia numerosa, pensión mínima, IMV; discapacidad
  ≥ 33 %, violencia de género, terrorismo, dependencia II/III,
  monoparental ([verificado / revisar `verificado: false`]).
- **Separación institucional y textos:** `organismo` (MITECO) ≠
  `canalTramite` (COR con PVPC); `descripcion`, `advertencia` y `certeza`
  coherentes sin copiar porcentajes ni euros
  ([ok / requiere reescritura]).
- **Parciales críticas:** si falta respaldo en umbral, descuento,
  vigencia o elegibilidad, pasa a `pendiente_revision` y sale del
  catálogo activo.

## Dictamen y entrada aditiva en `historial[]`

- **`resultadoRevision`:** [confirmada / modificada (bloqueada hasta
  reconfirmar) / pendiente_revision / no_vigente]
- **`proximaRevision`:** [YYYY-MM-DD (~4 semanas o acortada) / sin
  prorrogar si hay bloqueo]

```json
{
  "version": "0.4.4",
  "fecha": "YYYY-MM-DD",
  "autor": "revision-editorial-documental",
  "cambio": "reverificacion_completa_bono_social",
  "resumen": "Reverificación completa frente a MITECO (pe-001/requisitos.html): [resultado y alcance de requisitos]. Sin mutar historial previo ni alterar las seis plantillas.",
  "referenciaAfectada": "https://www.miteco.gob.es/es/energia/pobreza-energetica/pe-001/requisitos.html"
}
```

## Validación de cierre (si se aplica en local)

Ejecutar `node datos/validar.js`,
`node datos/validar.js --editorial --fecha=YYYY-MM-DD`,
`node pruebas/pruebas.js`, `node pruebas/pruebas-esquema-v043.js` y
`node pruebas/pruebas-render.js`.

Si hubo cambios de contenido, subir versión/`fechaRevision` del conjunto
en `datos/datos.js` y regenerar el ZIP solo tras autorización expresa
(sin tocar GitHub Pages sin permiso).
