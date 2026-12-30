# Checklist bono social — enero de 2027

Revisión temprana de la ficha `bono-social` de Burocracia Cero.
Complementa `CHECKLIST-REVERIFICACION.md`; no lo sustituye.
Plantilla de registro de la pasada temprana:
`BORRADOR-PASADA-TEMPRANA-BONO-SOCIAL.md`.
Plantilla de registro de la reverificación completa:
`BORRADOR-REVERIFICACION-COMPLETA-BONO-SOCIAL.md`.

**Estado de partida (2026-12-30):** ficha `confirmada`, reverificada
contra MITECO, `proximaRevision: 2027-01-26`, `vigenciaDesde/Hasta:
null`. La ficha no cita porcentajes de descuento ni importes en euros:
remite a la fuente. Eso es deliberado y debe mantenerse salvo decisión
editorial expresa.

Fuente oficial de la ficha:
https://www.miteco.gob.es/es/energia/pobreza-energetica/pe-001/requisitos.html

## Por qué dos pasadas

Los descuentos reforzados temporales del bono social suelen revisarse
con el cambio de año. Una sola reverificación a finales de enero
llegaría tarde si el 1 de enero cambia el porcentaje: la ficha seguiría
siendo cierta (no promete cifras), pero conviene comprobar pronto que
`descripcion` y `advertencia` no quedan desfasadas y dejar constancia.

- **Pasada temprana** (primera semana laborable de enero, orientativo
  2027-01-04): solo detectar cambios de año. No mueve
  `proximaRevision` por sí sola.
- **Reverificación completa** (antes del martes 2027-01-26,
  idealmente la semana anterior): la del checklist general, con esta
  lista como detalle de la ficha.

## Pasada temprana — cambio de año

- [ ] Abrir la fuente MITECO y comprobar que sigue viva, es la página
      específica de requisitos y no redirige a raíz ni a otra cosa.
- [ ] Separar **régimen ordinario** de **medidas coyunturales**:
      comprobar por separado porcentajes de descuento, prohibición de
      corte y límites de renta ordinarios frente a posibles prórrogas,
      topes o vencimientos vigentes a partir de enero de 2027. Una
      medida temporal no se da por ordinaria ni al revés.
- [ ] Buscar en la fuente (y, si la página remite a ella, en la nota o
      norma enlazada) si los porcentajes de descuento temporales han
      cambiado para 2027 o si se anuncia fecha de fin/prórroga.
      Anotar lo que conste, con fecha; si no consta nada nuevo,
      anotar también eso. No copiar porcentajes a la ficha.
- [ ] Comprobar que `advertencia` sigue siendo cierta tal cual:
      «El descuento depende de tu contrato y circunstancias; los
      porcentajes temporales constan en la fuente, compruébalos allí».
      Si el descuento temporal hubiera desaparecido, la palabra
      «temporales» dejaría de ser exacta: reescribir desde la fuente.
- [ ] Comprobar que `descripcion` no promete ningún descuento
      concreto ni caducado.
- [ ] Vigilar el IPREM de referencia: la ficha cita el multiplicador
      (1,5×IPREM de 14 pagas), no el importe. Si cambia el IPREM o el
      multiplicador, el texto debe seguir coincidiendo con la fuente.
- [ ] Si hubo cambio relevante aunque el texto de la ficha no cambie:
      registrarlo en `historial[]` con fecha real y la URL comprobada
      como `referenciaAfectada`. Si no hubo ningún cambio, no hace
      falta entrada; basta la reverificación completa posterior.
- [ ] No tocar `proximaRevision` en esta pasada salvo que se haga ya
      la reverificación completa de abajo.

## Reverificación completa — antes del 2027-01-26

Requisitos, uno a uno contra el texto vigente de la fuente:

- [ ] Titular del contrato de electricidad en la vivienda habitual.
- [ ] PVPC con potencia contratada ≤ 10 kW.
- [ ] Supuestos alternativos: renta de la unidad de convivencia
      ≤ 1,5×IPREM (14 pagas) con incrementos por miembros; familia
      numerosa; pensionista con pensión mínima sin otros ingresos por
      encima del límite citado; beneficiario del IMV.
- [ ] Circunstancias especiales que elevan el límite: discapacidad
      ≥ 33 %, violencia de género, víctima de terrorismo, dependencia
      grado II o III, familia monoparental.
- [ ] Cada requisito conserva `fuenteUrl` específica y
      `verificado: true` solo si la fuente lo respalda hoy. Si un
      requisito cambió, reescribir su `texto` desde la fuente; si ya
      no consta, `verificado: false` o retirarlo. Nunca dejarlo
      verificado sin respaldo.
- [ ] `descripcion`, `advertencia` y `certeza` («Sujeto a requisitos»)
      siguen siendo ciertos y no prometen cifras.
- [ ] `organismo` (MITECO) y `canalTramite` (comercializadora de
      referencia, COR, con PVPC) siguen separados y correctos: el
      trámite no se hace en MITECO.
- [ ] Si la fuente cambió de URL: actualizar `fuenteUrl` y
      `fuenteRevisadaUrl` a la par (comparación literal exacta),
      revisar `alcanceFuente` y las `fuenteUrl` de cada requisito.
- [ ] `vigenciaDesde/Hasta`: rellenar solo si consta fecha legal
      documentada en la fuente; si no, dejar `null`. No inventarla
      a partir de la fecha de revisión editorial.

## Decisión y registro

- [ ] `resultadoRevision`: `confirmada` solo si todo cuadra contra la
      fuente abierta hoy; `modificada` si hubo cambios de contenido
      (no publica hasta reconfirmar); `pendiente_revision` o
      `no_vigente` si no se pudo comprobar (bloquean publicación).
- [ ] Actualizar `fechaVerificacion` y `fechaRevisionEditorial` a la
      fecha real de la comprobación, nunca futura.
- [ ] Fijar la nueva `proximaRevision` (~4 semanas; acortar si la
      fuente anuncia un cambio con fecha, por ejemplo fin de un
      descuento temporal).
- [ ] Añadir entrada a `historial[]` sin borrar ni mutar las
      anteriores: `{version, fecha, cambio, autor, resumen,
      referenciaAfectada}`, autor identificable (rol editorial, sin
      revisión jurídica) y la URL comprobada como referencia.
- [ ] Regla dura: si no se puede reverificar, la ficha pasa a
      `pendiente_revision` y sale del catálogo antes que prorrogar
      `proximaRevision` sin abrir la fuente.
- [ ] **Reverificación parcial:** si lo pendiente afecta a un dato
      crítico (umbrales, cuantías/descuentos, vigencia o elegibilidad),
      el efecto operativo es el mismo que en «no reverificada»:
      `pendiente_revision`, fuera del catálogo activo. Solo una
      parcial sobre datos no críticos puede documentarse como límite
      sin bloquear, y debe quedar escrita en `historial[]`.

### Evidencias de cierre → campos reales

| Evidencia | Campo(s) |
|---|---|
| Fecha de revisión y persona revisora | Nueva entrada cronológica en `historial[]` (autor identificable o `PENDIENTE_REVISION`, sin mutar entradas previas); `fechaVerificacion` y `fechaRevisionEditorial` con la fecha real |
| Fuentes consultadas | `fuenteUrl` y `fuenteRevisadaUrl` (URL exacta, a la par), `alcanceFuente` y `referenciaAfectada` en historial; distinguir raíz institucional de norma/ficha específica |
| Cambios realizados / pendientes | `resumen`/`cambio` de la entrada de historial; requisitos con `verificado` según respaldo actual |
| Estado final | `resultadoRevision` (`confirmada` / `modificada` / `pendiente_revision` / `no_vigente`) |
| Próxima revisión | `proximaRevision` solo si la evidencia lo respalda; `vigenciaDesde/Hasta` en `null` si no consta acreditación expresa |

## Cierre

```bash
node datos/validar.js
node datos/validar.js --editorial --fecha=<fecha real de reverificación>
node pruebas/pruebas.js
node pruebas/pruebas-esquema-v043.js
node pruebas/pruebas-render.js
```

- [ ] Estructural OK; editorial sin errores de ayudas (las 6
      plantillas seguirán bloqueadas hasta su revisión jurídica: es
      lo esperado y no afecta a esta ficha).
- [ ] Ficha `bono-social` publicable a la fecha de reverificación,
      con `proximaRevision` futura, o bloqueada a propósito si no se
      pudo comprobar.
- [ ] Si hubo cambios de contenido, subir `version`/`fechaRevision`
      del conjunto en `datos/datos.js` y regenerar el ZIP.
