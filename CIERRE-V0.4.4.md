# Burocracia Cero v0.4.4 — Resumen de cierre / auditoría

Fecha de cierre: 2026-12-30. Estado: prototipo local, **sin publicar**. No hay
repositorio ni GitHub Pages; crearlos requiere el sí expreso de Óscar.

Principio rector: **la IA puede ayudar a explicar; nunca debe inventar
derechos, modificar plazos oficiales ni sustituir una fuente normativa.**
La herramienta funciona sin IA; la IA es complemento opcional, no reclamo.

## Qué contiene v0.4.4

- **Traductor por reglas** de cartas administrativas: señales a la vista,
  semáforo orientativo, plazos con modalidad (hábiles/naturales/no
  especificada/meses), ambas interpretaciones si no consta modalidad,
  certeza nunca alta y aviso de no decidir pago/recurso solo con el
  resultado. Días hábiles sin calendario de festivos: cómputo orientativo.
- **Catálogo de ayudas** con contrato formal (`datos/CONTRATO-FICHA-AYUDA.md`):
  tres fichas (`imv`, `bono-social`, `servicios-sociales-fuenlabrada`),
  28 claves exactas por ficha, requisitos itemizados con fuente,
  `alcanceFuente`, historial por ficha y `proximaRevision: 2027-01-26`
  (control editorial, no caducidad legal). Vigencia legal `null`: no se
  inventa. Si no se reverifican, salen del catálogo activo automáticamente.
- **Seis plantillas** de escrito como borradores, con fase A editorial
  aplicada (ver `FASE-A-PLANTILLAS.md`): exclusiones propias, subcasos,
  vías posteriores, justificación del DNI, destinatario/anexos/lugar/fecha/
  medio de presentación, fuente oficial con alcance y fecha de
  comprobación (2026-12-30), versión e historial coherentes con autor
  editorial.
- **Capas separadas**: datos → esquema → provider → vista → render → app.
  La interfaz no reinterpreta reglas jurídicas/editoriales: consume el
  modelo de vista (congelado) y pinta con `textContent`; enlaces solo
  HTTPS con hostname y sin credenciales. Catálogo público y panel editorial
  separados; el panel no se monta en la página pública.
- **Provider desacoplado** `rules` / `byok` / `local`, con salida marcada
  como borrador asistido. Privacidad honesta: sin cuentas ni analítica,
  pero cargar la página conecta con el alojamiento, la IA local descarga
  código/modelo de terceros si se activa y BYOK envía el texto al
  proveedor elegido por la persona.

## Correcciones de fondo en esta versión

1. **Fianza**: retirado el «plazo de diez días» como plazo legal; el plazo
   pedido se rotula como petición propia y se cita el art. 36.4 LAU
   (interés legal transcurrido un mes desde la entrega de llaves).
2. **Multa**: acotada a denuncia/propuesta en fase de alegaciones, con
   exclusión si ya hay resolución; fecha de notificación; dato DGT
   (20 días naturales; alegar renuncia al descuento del 50 %) sin
   generalizarlo a otros procedimientos.
3. **Subsanación**: acotada al art. 68 Ley 39/2015, no a cualquier
   requerimiento; relación punto por punto pedido → aportado.
4. **Vuelo**: tipo de incidencia, distancia, horas, aviso previo y
   conceptos separados; vía AESA/ADR con límites; equipaje excluido.
5. **Baja**: el cuerpo ya no revoca la domiciliación ante la empresa
   (eso va al banco); permanencia/penalización del contrato.
6. **Consumo**: subcasos e importe cuantificado; fuera el «plazo
   razonable» sin contexto; vías OMIC/autonómica, sectorial y arbitraje.

## Fronteras cerradas en la auditoría

- **BYOK/HTTPS**: `endpointSeguro()` exige https, hostname DNS público con
  punto y TLD alfabético, sin credenciales embebidas y sin espacios;
  rechaza `localhost`, `*.local`, hosts sin punto e IPs literales. Se
  valida al construir el proveedor y el endpoint queda fijado en el
  cierre; la clave se comprueba en `resumir()`, no al crear la instancia.
- **Respuesta BYOK defensiva**: forma validada antes de usar
  (`choices[0].message.content` textual no vacío), errores sin volcar el
  cuerpo de la respuesta. `finish_reason: "length"` marca
  `truncada: true` y la UI muestra aviso visible de respuesta incompleta;
  nunca se presenta como explicación cerrada.
- **Contrato ↔ esquema**: `pendiente_revision` bloquea en la regla central
  de elegibilidad, no solo en tests; `alcanceFuente` coherente con la URL
  (una raíz acredita enlace, no certifica jurídicamente); historial
  validado solo en `datos/esquema.js`, sin reimplementación en vista/render.
- **Historial**: lista no vacía cronológica; fecha ISO válida; autor
  identificable o `PENDIENTE_REVISION` (válido estructuralmente, bloquea
  publicar); al menos uno de `cambio`/`resumen`, y si vienen ambos, ambos
  texto no vacío; `version` opcional `x.y.z`; `referenciaAfectada`
  opcional estructuralmente (documentarla es criterio editorial).
  Añadir una entrada no muta las anteriores ni altera estados.
- **Cabeceras de versión** alineadas a v0.4.4 en los módulos; las
  referencias históricas en datos/historial/README se conservan como historia.

## Verificación ejecutada al cierre (2026-12-30)

| Comprobación | Resultado |
|---|---|
| `node datos/validar.js` | OK estructural |
| `node datos/validar.js --editorial --fecha=2026-12-30` | Salida 1, exactamente 6 errores: el bloqueo jurídico |
| `node pruebas/pruebas.js` | 274 comprobaciones superadas |
| `node pruebas/pruebas-render.js` | 31 comprobaciones superadas |
| `node pruebas/pruebas-esquema-v043.js` | OK |
| ZIP | `unzip -t` sin errores; pruebas repetidas sobre el ZIP extraído |

Esto acredita consistencia técnica de la versión, **no validez legal** de
los modelos.

## Bloqueo que permanece (a propósito)

Las seis plantillas siguen `Pendiente de revisión jurídica profesional` en
`estadoRevision` y `revisor`. Sanear editorialmente no equivale a validar
jurídicamente: cambiar esos campos sin un profesional identificado en
`revisor` e historial falsearía la trazabilidad. El validador editorial
debe seguir mostrando los seis bloqueos hasta la fase B.

## Pendiente (decisión de Óscar)

1. **Fase B**: revisión jurídica profesional de plantillas y plazos.
2. **Reverificación de ayudas** antes del 2027-01-26 según
   `CHECKLIST-REVERIFICACION.md`, con atención temprana al bono social
   tras el cambio de año. Regla dura: si no se puede reverificar, pasa a
   `pendiente_revision` antes que prorrogar la fecha sin abrir la fuente.
3. **Prueba en dispositivos reales**: voz, portapapeles, WhatsApp, `.ics`,
   BYOK e IA local en iPhone.
4. **Publicación**: repo/GitHub Pages, responsable/contacto y aviso legal
   definitivos, solo con su sí expreso.

## Mensaje de commit sugerido (si algún día hay repo)

```
Burocracia Cero v0.4.4: fase A editorial de plantillas y cierre de auditoría

- Plantillas saneadas editorialmente (fianza sin plazo inventado, multa y
  subsanación acotadas por fase, vuelo/baja/consumo con subcasos), con
  fuentes oficiales, alcance y exclusiones propias. Bloqueo jurídico
  intacto: las seis siguen pendientes de revisión profesional.
- Catálogo de ayudas con contrato formal, historial y reverificación
  editorial 2027-01-26; pendiente_revision bloquea en la regla central.
- BYOK: endpoint HTTPS estricto, respuesta defensiva y aviso de truncada.
- 274 comprobaciones de regresión, 31 de render, esquema-v043 OK.
```
