# Checklist de reverificación — fichas de ayudas

**Vence el martes 2027-01-26** (`proximaRevision` de las tres fichas).
Es control editorial, no caducidad legal: si no se reverifica para esa
fecha, las fichas salen del catálogo activo automáticamente. Reverificar
antes, idealmente la semana anterior, y registrar cada paso.

Estado de partida (2026-12-30): las tres fichas `confirmada`,
reverificadas contra su fuente oficial, responsable editorial
«Mantenimiento del catálogo — Burocracia Cero (rol editorial, sin
revisión jurídica)», `vigenciaDesde/Hasta: null` (sin fecha legal
constatada; no inventarla).

## Procedimiento común (por ficha)

- [ ] Abrir `fuenteUrl` y comprobar que sigue viva, es la página
      específica (no raíz) y no redirige a otra cosa.
- [ ] Contrastar cada requisito de `requisitos[]` contra el texto
      actual de la fuente, uno a uno. Si un requisito cambió, reescribir
      su `texto` desde la fuente; si ya no consta, `verificado: false`
      o retirarlo — nunca dejarlo verificado sin respaldo.
- [ ] Comprobar `descripcion`, `advertencia`, `organismo` y
      `canalTramite` contra la fuente (teléfonos y canales incluidos).
- [ ] Si la fuente cambió de URL: actualizar `fuenteUrl` y
      `fuenteRevisadaUrl` a la par (comparación literal exacta) y
      revisar `alcanceFuente`.
- [ ] Si aparece fecha legal de vigencia documentada, rellenar
      `vigenciaDesde/Hasta`; si no consta, dejar `null`.
- [ ] Decidir `resultadoRevision`: `confirmada` solo si todo cuadra;
      `modificada` si hubo cambios (no publica hasta reconfirmar);
      `pendiente_revision` o `no_vigente` si no se pudo comprobar
      (bloquean publicación, probado en tests aunque hoy ninguna ficha
      los usa).
- [ ] Actualizar `fechaVerificacion` y `fechaRevisionEditorial` a la
      fecha real de la comprobación (nunca futura) y fijar la nueva
      `proximaRevision` (criterio actual: ~4 semanas; acortar si la
      fuente anuncia cambios).
- [ ] Añadir entrada a `historial[]` de la ficha:
      `{version, fecha, cambio, autor, resumen, referenciaAfectada}`
      con autor identificable y la URL comprobada como referencia.
- [ ] Ejecutar validación y pruebas (abajo) antes de darla por buena.

## Por ficha

### `imv` — Ingreso Mínimo Vital (prestación, estatal)

Fuente: Seguridad Social, requisitos y simulador —
https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/PrestacionesPensionesTrabajadores/65850d68-8d06-4645-bde7-05374ee42ac7

- [ ] Residencia continuada el año anterior y excepciones citadas.
- [ ] Vulnerabilidad económica: límites de ingresos, rentas y patrimonio.
- [ ] Unidad de convivencia de seis meses.
- [ ] Condiciones personales por modalidad (individual / titular).
- [ ] Simulador oficial sigue enlazado y canal = sede electrónica.
- [ ] Vigilar cambios normativos de inicio de año (cuantías/límites):
      si la fuente actualiza cifras, la ficha no cita cifras propias,
      pero `descripcion`/`advertencia` deben seguir siendo ciertas.

### `bono-social` — Bono social eléctrico (prestación, estatal)

Detalle y pasada temprana de enero en
`CHECKLIST-BONO-SOCIAL-ENERO-2027.md`.

Fuente: MITECO, requisitos —
https://www.miteco.gob.es/es/energia/pobreza-energetica/pe-001/requisitos.html

- [ ] Titular del contrato en vivienda habitual.
- [ ] PVPC con potencia ≤ 10 kW.
- [ ] Supuestos: renta ≤ 1,5×IPREM (14 pagas) con incrementos,
      familia numerosa, pensionista con mínima, beneficiario IMV.
- [ ] Circunstancias especiales que elevan el límite (discapacidad
      ≥33 %, violencia de género, terrorismo, dependencia II/III,
      monoparental).
- [ ] Porcentajes de descuento temporales: la ficha remite a la
      fuente; comprobar que la advertencia sigue valiendo si cambian
      a principio de año. **Ojo enero:** los descuentos reforzados
      temporales suelen revisarse con el cambio de año; si en enero
      MITECO publica porcentajes o límites nuevos, la ficha no cita
      cifras propias, pero hay que confirmar que `descripcion` y
      `advertencia` no prometen el descuento anterior y registrar el
      cambio en `historial[]` aunque el texto no cambie.
- [ ] `organismo` MITECO y `canalTramite` comercializadora de
      referencia (COR) siguen separados y correctos.

### `servicios-sociales-fuenlabrada` — Servicios Sociales (orientación, municipal)

Fuente: Ayuntamiento de Fuenlabrada —
https://www.ayto-fuenlabrada.es/w/promocion-autonomia-prevencion-dependencia

- [ ] La página sigue siendo la del programa y el ámbito es local.
- [ ] Servicios citados (ayuda a domicilio, teleasistencia, centro de
      día, comida a domicilio, ayudas técnicas/habitabilidad).
- [ ] Teléfonos del canal: 91 492 28 00 y Loranca 91 604 50 50.
- [ ] Sigue siendo orientación sin requisitos cerrados inventados;
      `tipo: "orientacion"` y `certeza` coherentes.

## Cierre

```bash
node datos/validar.js
node datos/validar.js --editorial --fecha=<fecha real de reverificación>
node pruebas/pruebas.js
node pruebas/pruebas-esquema-v043.js
node pruebas/pruebas-render.js
```

- [ ] Estructural OK; editorial sin errores de ayudas (las 6
      plantillas seguirán fallando hasta su revisión jurídica: eso es
      esperado y no bloquea las fichas).
- [ ] Las tres fichas publicables a la fecha de reverificación y con
      nueva `proximaRevision` futura.
- [ ] Subir `version`/`fechaRevision` del conjunto en `datos/datos.js`
      si hubo cambios de contenido, y regenerar el ZIP.
- [ ] Si alguna ficha no se pudo reverificar: dejarla en
      `pendiente_revision` (sale del catálogo) antes que prorrogar la
      fecha sin comprobar. Nunca mover `proximaRevision` sin abrir la
      fuente.
- [ ] Reverificación parcial sobre dato crítico (umbrales,
      cuantías/descuentos, vigencia o elegibilidad) = no reverificada:
      `pendiente_revision`. Detalle y mapeo de evidencias a campos en
      `CHECKLIST-BONO-SOCIAL-ENERO-2027.md` para `bono-social`.
