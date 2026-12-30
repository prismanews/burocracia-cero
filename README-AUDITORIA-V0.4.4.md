# README de auditoría unificado — Burocracia Cero v0.4.4

Corte de referencia: v0.4.4 (2026-12-30) · Modo: solo lectura y trazabilidad.
Fronteras intactas: sin mutar `historial[]` previo, 6 plantillas en
`PENDIENTE_REVISION`, sin editar el repositorio, regenerar el ZIP ni desplegar
a GitHub Pages sin autorización expresa de Óscar.

Estado real al cerrar este documento (2026-12-30): beta pública ciudadana
v0.4.4 publicada por decisión expresa de Óscar en
<https://prismanews.github.io/burocracia-cero/>; el pie ya dice «Beta pública
ciudadana v0.4.4 (30/12/2026)». Diff ZIP vs. web ya ejecutado: 24 de 25
archivos idénticos byte a byte (SHA-256); la única diferencia es `og.png`,
presente en el ZIP y aún no subido al repositorio (404 en la web). Este
documento queda en local y en el ZIP; no se ha subido al repo.

Documentos que unifica (no los sustituye):

- `CIERRE-V0.4.4.md` — resumen de cierre y verificación.
- `LISTA-CIERRE-PRE-BETA.md` — correcciones previas a anunciar y pendientes.
- `GUION-PRUEBAS-IPHONE.md` — matriz de pruebas y plantilla de acta.
- `CHECKLIST-REVERIFICACION.md` y `CHECKLIST-BONO-SOCIAL-ENERO-2027.md`.
- `BORRADOR-PASADA-TEMPRANA-BONO-SOCIAL.md` (2027-01-04, orientativo).
- `BORRADOR-REVERIFICACION-COMPLETA-BONO-SOCIAL.md` (antes del 2027-01-26).
- `datos/CONTRATO-FICHA-AYUDA.md` — contrato y contraste con `esquema.js`.

## [A] Acta de pruebas manuales — iPhone (Safari)

Fecha / hora: YYYY-MM-DD HH:MM
Origen probado: https://prismanews.github.io/burocracia-cero/ · Pie visible:
beta pública ciudadana v0.4.4 (30/12/2026)
Dispositivo / navegador: iPhone · iOS X.Y · Safari (pestaña privada: sí/no)
Persona revisora: <rol o inicial>
Datos de prueba: texto sintético sin DNI, IBAN, teléfono ni expediente real.

| Bloque | Estado (OK/PARCIAL/FALLO) | Evidencia / observación clave | ¿Afecta a cierre v0.4.4? |
| --- | --- | --- | --- |
| Portapapeles |  | Pegado limpio; «Borrar todo» vacía carta, clave y campos sin rastro. |  |
| Voz (TTS) |  | Locución activa; sin corte con letra grande o contraste alto. «Escuchar presentación» antes de traducir. |  |
| WhatsApp |  | Comparte enlace genérico; NO incluye carta ni resumen. |  |
| Calendario (.ics) |  | Evento válido con aviso orientativo (sin festivos). |  |
| BYOK |  | Rechaza no-HTTPS/IP/localhost; clave no persistente; aviso de truncada/finishReason. Proveedor nombrado: Groq. |  |
| WebLLM (esm.run) |  | Aviso previo de descarga/caché; no pisa reglas de plazos/importes. |  |
| Casos frecuentes / ayudas |  | Casos accionables; buscador encuentra «IMV» y Enter ejecuta; fechas de comprobación visibles. |  |
| Plantillas |  | Selector sin preselección («Elige un escrito»); borradores bloqueados. |  |

Hallazgos agrupados: UX/iOS: … | Seguridad/BYOK: … | Editorial/copy: …
Acción pendiente: <ninguna / registrar incidencia en el frente correspondiente>

Detalle completo de la matriz y criterio de fallo por bloque:
`GUION-PRUEBAS-IPHONE.md`.

## [B] Pasada temprana bono-social (2027-01-04, orientativo)

Fuente: https://www.miteco.gob.es/es/energia/pobreza-energetica/pe-001/requisitos.html
Estado URL: [activa/redirigida/caída] · `vigenciaDesde/Hasta: null`
Dictamen: [sin novedades/prórroga/vencimiento/cambio IPREM] ·
Decisión: [sin entrada/aditiva/bloquear a `pendiente_revision`]

Entrada en `historial[]` solo si hubo cambio relevante o bloqueo:

```json
{
  "version": "0.4.4",
  "fecha": "2027-01-04",
  "autor": "revision-editorial-documental",
  "cambio": "pasada_temprana_cambio_ano",
  "resumen": "Pasada temprana sobre MITECO (pe-001/requisitos.html): [hallazgo o ausencia de cambios]. Sin alterar proximaRevision (2027-01-26) ni las seis plantillas.",
  "referenciaAfectada": "https://www.miteco.gob.es/es/energia/pobreza-energetica/pe-001/requisitos.html"
}
```

Plantilla completa: `BORRADOR-PASADA-TEMPRANA-BONO-SOCIAL.md`.

## [C] Reverificación completa bono-social (antes del 2027-01-26)

Fecha real: YYYY-MM-DD (nunca futura) · Paridad de URLs:
`fuenteUrl = fuenteRevisadaUrl` ([sí/actualizada a la par])
Requisitos: titular en vivienda habitual, PVPC ≤ 10 kW, renta ≤ 1,5×IPREM
(14 pagas) con incrementos, supuestos y circunstancias especiales,
separación `organismo` (MITECO) ≠ `canalTramite` (COR con PVPC), coherencia
de `descripcion`/`advertencia`/`certeza` sin copiar porcentajes ni euros.
Parcial crítica (umbral, descuento, vigencia o elegibilidad sin respaldo)
→ `pendiente_revision` y fuera del catálogo activo, sin prorrogar por inercia.
`resultadoRevision`: [confirmada/modificada —bloqueada hasta
reconfirmar—/pendiente_revision/no_vigente] ·
`proximaRevision`: [YYYY-MM-DD (~4 semanas o acortada)/sin prorrogar si hay bloqueo]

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

Plantilla completa: `BORRADOR-REVERIFICACION-COMPLETA-BONO-SOCIAL.md`.

## [D] Reglas de `historial[]`

- Aditivo puro: nunca mutar ni borrar entradas previas; orden cronológico.
- `fecha`: ISO válida (YYYY-MM-DD), nunca futura respecto a la comprobación
  real; coherente con `fechaVerificacion`/`fechaRevisionEditorial`.
- `autor`: identificable, o `PENDIENTE_REVISION` como marcador de trabajo
  válido estructuralmente que bloquea la publicación; nunca vacío.
- Al menos uno de `cambio`/`resumen`; si van ambos, ambos texto no vacío y
  coherentes entre sí.
- `referenciaAfectada`: opcional estructuralmente; si viene, texto no vacío
  y coherente con la URL comprobada (`fuenteUrl`/`fuenteRevisadaUrl` a la par).
  Documentarla cuando justifique el cambio o la fuente es criterio editorial.
- `version`: opcional, formato `x.y.z`.
- Invalida o bloquea: mutar entradas anteriores, fechas futuras, URLs
  caducadas o redirigidas a raíz sin reflejarlo en `alcanceFuente`, y mezclar
  la edición de `historial[]` con cambios en `estadoRevision`/`revisor` de
  las seis plantillas.

La regla exacta vive en `datos/esquema.js` y está descrita en
`datos/CONTRATO-FICHA-AYUDA.md`; este resumen no la sustituye.

## [E] Evidencias mínimas de cierre

- `unzip -t` sin errores y contraste SHA-256 ZIP vs. GitHub Pages contra el
  árbol real del repositorio (no solo referencias `href`/`src` de
  `index.html`, que no inventarían el hosting), excluyendo de forma explícita
  la documentación interna que no se espera publicar. Ya ejecutado el
  2026-12-30: 24/25 idénticos; falta solo `og.png` en la web. Nota: Pages
  sirve la raíz entera del repo, así que los documentos internos subidos son
  accesibles por URL directa aunque no estén enlazados; es documentación del
  proyecto y el repo ya es público, sin datos personales.
- `node datos/validar.js` OK estructural;
  `node datos/validar.js --editorial --fecha=YYYY-MM-DD` con salida 1 solo
  por los 6 bloqueos jurídicos; suites `pruebas/pruebas.js`,
  `pruebas/pruebas-esquema-v043.js` y `pruebas/pruebas-render.js` en verde
  (al cierre pre-beta: 281 + 32 comprobaciones y esquema OK).
- Acta iPhone archivada, BYOK truncada/finishReason revisado (apartado
  siguiente), copy del pie coherente con el despliegue y permiso expreso de
  Óscar para publicar o anunciar. Licencia de reutilización y contacto:
  pendientes de su decisión, sin inventar.

## Comprobación BYOK — propagación de `truncada` y `finishReason`

Objetivo: verificar que el truncamiento viaja de `assets/provider.js` a la UI
sin marcarse como completado ni filtrar secretos. Estado al 2026-12-30:
confirmado en el código y, por identidad de hash en el diff, en el bundle
servido; falta solo su comportamiento en iPhone/Safari (acta [A]).

1. Origen en `provider.js`: `respuestaByok()` valida defensivamente
   `choices[0].message.content` (texto no vacío, sin volcar el cuerpo en
   errores) y devuelve `{texto, truncada, finishReason}`, con
   `truncada: true` solo si `finish_reason === "length"`.
2. Recepción: `resumir()` en modo BYOK propaga `truncada` y `finishReason`
   junto a `texto`, `tipo`, `borradorAsistido` y `principio`; no se descartan
   al normalizar.
3. UI en `app.js`: si `r.truncada`, aviso visible `role="alert"` antes del
   texto —«Respuesta truncada: el proveedor la cortó por longitud; no la
   tomes como explicación completa»—; nunca se presenta como explicación
   cerrada ni como lista para presentar.
4. Frontera de transporte: `endpointSeguro()` exige HTTPS con hostname DNS
   público con punto y TLD alfabético, sin credenciales embebidas ni
   espacios; rechaza `http:`, `javascript:`, `localhost`, `*.local`, hosts
   sin punto e IPs literales. Se valida al construir el proveedor y el
   endpoint queda fijado en el cierre; la clave se comprueba en `resumir()`
   y no persiste tras cerrar la pestaña. Proveedor por defecto nombrado en
   la interfaz: Groq (`api.groq.com`); una clave de otro proveedor no sirve.
5. Privacidad: en modo por reglas la carta no sale del dispositivo; solo se
   envía al proveedor si la persona activa expresamente BYOK, bajo las
   condiciones de ese proveedor. No pegar DNI, IBAN, expedientes ni datos
   de terceros.
