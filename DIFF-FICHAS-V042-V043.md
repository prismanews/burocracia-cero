# Diff de fichas de ayuda — v0.4.2 → v0.4.3

Fecha de referencia: 2026-12-30. Comparación ejecutada sobre el código real:
`datos/datos.js` del ZIP `burocracia-cero-v0.4.2.zip` frente al `datos/datos.js`
actual v0.4.3. Fichas: `imv`, `bono-social`, `servicios-sociales-fuenlabrada`.

**Condición de diseño fijada:** el parche parcial con marcadores
`PENDIENTE_REVISION` **no** es el estado definitivo de las fichas ni se ha
aplicado como tal. Sustituir `requisitos` por un único marcador conservaría las
claves heredadas pero perdería temporalmente los requisitos anteriores; por eso
el diff se hace en dos niveles (claves y contenido) y la migración real
itemizó requisitos verificados contra fuente oficial en vez de degradar las
fichas. `resultadoRevision: "pendiente_revision"` existe en el enum y bloquea
la publicación, pero ninguna de las tres fichas lo usa: constan `confirmada`
con reverificación del 2026-12-30.

## Nivel 1 — Claves del objeto

En las tres fichas, idéntico resultado:

- **Claves eliminadas: ninguna.** Se conservan las 24 claves v0.4.2, incluidas
  las heredadas `titulo`, `descripcion`, `categoria`, `situacion`, `claves`,
  `certeza`, `advertencia` y `fuenteNombre`.
- **Claves añadidas (3):** `tipo`, `canalTramite`, `historial`.
- Total: 24 → 27 claves por ficha.

## Nivel 2 — Contenido de los campos

### Comunes a las tres fichas

| Campo | v0.4.2 | v0.4.3 |
|---|---|---|
| `responsableRevision` | «Revisión editorial del proyecto» (genérico) | «Mantenimiento del catálogo — Burocracia Cero (rol editorial, sin revisión jurídica)» |
| `fechaVerificacion` | 2026-12-26 | 2026-12-30 |
| `fechaRevisionEditorial` | 2026-12-26 | 2026-12-30 |
| `requisitos` | 1 frase resumen (array de textos) | Ítems `{texto, fuenteUrl, verificado: true}` con la fuente oficial de la ficha |
| `historial` | — | 3 entradas (v0.4.2 y dos de migración v0.4.3) con autor, resumen y referencia afectada |
| `vigenciaDesde` / `vigenciaHasta` | `null` / `null` | sin cambio: `null` / `null` (no constan; no se inventan) |
| `proximaRevision` | 2027-01-26 | sin cambio (control editorial, no caducidad legal) |
| `estado` / `resultadoRevision` | `vigente` / `confirmada` | sin cambio |
| `fuenteComprobada` | `true` | sin cambio |

### `imv`

- `tipo`: — → `prestacion`. `canalTramite`: — → sede electrónica de la
  Seguridad Social; antes, simulador oficial.
- `fuenteUrl` y `fuenteRevisadaUrl` (a la par, coincidencia literal):
  `https://imv.seg-social.es/` (raíz) →
  página específica de requisitos/simulador de la Seguridad Social. La raíz ya
  no se presenta como fuente de requisitos verificados.
- `fuenteNombre`: «Seguridad Social» → «Seguridad Social — Ingreso Mínimo
  Vital (requisitos y simulador)».
- `requisitos`: 1 frase → 4 ítems verificados (residencia continuada con
  excepciones, vulnerabilidad económica, unidad de convivencia de seis meses,
  condiciones personales según modalidad).
- `advertencia`: ampliada con «en la fuente o el simulador».

### `bono-social`

- `tipo`: — → `prestacion`.
- `organismo`: «MITECO / comercializadora de referencia» (mezclado) →
  «MITECO». `canalTramite`: — → «Comercializadora de referencia (COR), con
  contrato PVPC».
- `fuenteUrl`/`fuenteRevisadaUrl`: sin cambio (ya era la página de requisitos
  de MITECO). `fuenteNombre` precisado.
- `requisitos`: 1 frase → 4 ítems verificados (titular vivienda habitual,
  PVPC ≤ 10 kW, supuestos alternativos con 1,5×IPREM y demás, circunstancias
  especiales).
- `advertencia`: ampliada (porcentajes temporales, comprobar en la fuente).

### `servicios-sociales-fuenlabrada`

- `tipo`: — → `orientacion` (no prestación con requisitos cerrados).
- `canalTramite`: — → centros de Servicios Sociales con teléfonos que constan
  en la fuente (91 492 28 00; Loranca, 91 604 50 50).
- `descripcion`: ampliada («Es orientación, no una prestación con requisitos
  cerrados»). `fuenteNombre` precisado con el programa municipal.
- `requisitos`: 1 frase → 3 ítems verificados de orientación (valoración
  municipal sin lista cerrada, ámbito local, servicios que constan en la
  fuente). No se inventan requisitos de acceso.
- `advertencia`: ampliada («Cada servicio puede tener su propia valoración»).

## Orden de validación aplicado

1. Diff de claves conservadas: ninguna clave perdida (arriba).
2. Diff de valores modificados: arriba, campo a campo.
3. Validación estructural v0.4.3: `node datos/validar.js` → OK.
4. Validación editorial: `node datos/validar.js --editorial
   --fecha=2026-12-30` → salida 1 solo por las 6 plantillas pendientes de
   revisión jurídica; las 3 ayudas son publicables.
5. Publicación bloqueada para `pendiente_revision` (y `no_vigente`,
   `modificada` sin reconfirmar): cubierto por pruebas.
6. Regresión catálogo público / panel editorial: `node pruebas/pruebas.js`
   → 217 comprobaciones; `node pruebas/pruebas-render.js` → 31.

## Precisiones que quedan

- El responsable sigue siendo un rol editorial identificable, no una persona
  ni revisión jurídica; consta así en el propio campo.
- Sin reverificación antes del 2027-01-26, las tres fichas saldrán del
  catálogo activo por control editorial vencido, sin que eso afirme caducidad
  legal.
- Este diff describe la migración ya aplicada y verificada; el parche parcial
  con marcadores queda como especificación de cómo se trataría una ficha sin
  evidencia, no como estado de estas tres.
