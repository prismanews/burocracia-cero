# Contrato mínimo de ficha de ayuda — Burocracia Cero v0.4.3 (vigente en v0.4.4)

Contrato previo a los datos: ninguna ficha entra en el catálogo si no lo
cumple. Lo hace cumplir `datos/esquema.js` (estructural + editorial) y lo
prueba `pruebas/pruebas.js`. CamelCase, como el resto de `datos.js`.

## Campos obligatorios

| Campo | Tipo | Regla |
|---|---|---|
| `id` | texto slug | `[a-z0-9-]` |
| `tipo` | enum | `prestacion` (derecho sujeto a requisitos) u `orientacion` (recurso/puerta de entrada, sin requisitos cerrados). No forzar una orientación al molde de prestación. |
| `titulo`, `categoria`, `descripcion`, `advertencia`, `situacion` | texto | No vacíos. La advertencia dice qué comprobar; nunca afirma que la persona tiene derecho. |
| `ambito` / `ambitoNivel` | texto / enum | Legible («España», «Fuenlabrada») + `estatal`/`autonomico`/`municipal`. |
| `organismo` | texto | Quién regula/gestiona. Sin canal mezclado: nada de «X / Y». |
| `canalTramite` | texto o `null` | Dónde se pide o se entra (sede, comercializadora de referencia, centros…). Separado de `organismo`. `null` solo si no consta canal específico (esquema-v043); las fichas reales lo llevan relleno. |
| `estado` | enum | `vigente` / `pendiente_revision` / `caducada` (almacenado; la publicación se calcula, no se muta). |
| `vigenciaDesde` / `vigenciaHasta` | fecha o `null` | Vigencia **legal**. `null` = no consta fecha; nunca inventarla. |
| `fechaVerificacion`, `fechaRevisionEditorial`, `proximaRevision` | fecha | Control **editorial**, distinto de la vigencia legal. `proximaRevision` vencida ⇒ fuera del catálogo hasta reverificar; no es caducidad legal y la interfaz lo dice así. |
| `fuenteNombre`, `fuenteUrl` | texto / URL https | Fuente oficial **específica** (página de requisitos/trámite, no la raíz del sitio si existe página concreta). |
| `fuenteComprobada`, `fuenteRevisadaUrl`, `resultadoRevision` | bool / URL / enum | Trazabilidad: URL revisada idéntica carácter a carácter a la publicada; solo `confirmada` publica; `modificada`, `no_vigente` y `pendiente_revision` bloquean. |
| `alcanceFuente` | enum | `raiz_sitio` o `ficha_o_requisito_especifico`, coherente con `fuenteUrl` (raíz = ruta `/`). Una raíz institucional acredita el enlace, no respalda requisitos concretos: con `raiz_sitio` no hay trazabilidad completa ni publicación. Las 3 fichas actuales son específicas. |
| `responsableRevision` | texto | Persona, rol o entidad identificable. Prohibidos genéricos («Revisión editorial del proyecto», «pendiente»…): el validador los rechaza. Si no hay persona, rol + entidad y declarar que no es revisión jurídica. |
| `requisitos` | lista de objetos | **Itemizados** (esquema-v043): mínimo 2 ítems `{texto, fuenteUrl, verificado}`, sin duplicados. `verificado: true` exige `fuenteUrl` https válida; sin verificar o como texto legacy se lee pero **no publica** hasta migrar. En `orientacion`, ítems de qué pedir/comprobar, no requisitos inventados. |
| `claves` | lista de textos | Para buscador/cuestionario. |
| `historial` | lista de objetos | Regla exacta de `esquema.js`: lista no vacía y cronológica; cada entrada, `fecha` real y `autor` identificable **o** `PENDIENTE_REVISION` (válido estructuralmente, bloquea publicar); al menos uno de `resumen` o `cambio` como texto no vacío (si vienen ambos, ambos deben ser texto no vacío); `referenciaAfectada` **opcional** estructuralmente (si viene, texto no vacío; documentarla cuando sea necesaria para justificar el cambio y su fuente es criterio editorial/publicación, distinto de la validez estructural); `version` opcional con formato `x.y.z`. Las fechas futuras se rechazan en la capa editorial/publicación. |
| `certeza` | texto | Qué nivel de seguridad declara la ficha. |

## Contrato de claves esperadas (regresión)

En `datos/esquema.js`, no improvisado en cada test:

1. **Heredadas obligatorias** (`CLAVES_HEREDADAS_OBLIGATORIAS`):
   `titulo`, `descripcion`, `categoria`, `situacion`, `claves`,
   `advertencia`. Ninguna desaparece silenciosamente al migrar.
2. **Nuevas v0.4.3** (`CLAVES_V043_OBLIGATORIAS`): `tipo`,
   `ambitoNivel`, `requisitos`, `vigenciaDesde`, `vigenciaHasta`,
   `proximaRevision`, `resultadoRevision`, `responsableRevision`,
   `fuenteUrl`, `fuenteRevisadaUrl`, `alcanceFuente`, `historial`.
3. **Condicionadas** (`CLAVES_CONDICIONADAS`), con regla explícita:
   `organismo` (texto; `PENDIENTE_REVISION` bloquea publicar),
   `canalTramite` (clave presente, texto o `null` si no consta),
   `fechaVerificacion` y `fechaRevisionEditorial` (fecha real no
   futura para publicar). `aprobadoPublicacion` **no** es clave de
   datos: se calcula, nunca se almacena.

`CLAVES_FICHA_V043` fija el inventario completo real (28 claves);
la regresión exige el conjunto exacto por ficha.
`auditarFusionFicha(antes, despues, clavesEsperadas?)` hace el diff
en dos niveles —claves con `Object.hasOwn` (el prototipo no cuenta)
y valores con comparación estructural estable (el orden de
propiedades no es un cambio)— sin mutar nada.

## Capas: modelo, contrato, vista, pintado

- **Modelo**: `datos/datos.js`, fuente única de fichas.
- **Contrato**: `datos/esquema.js`. Valida estructura y editorial y
  decide publicación. Los campos UI heredados (`titulo`, `categoria`,
  `descripcion`, `advertencia`, `situacion`, `certeza`, `fuenteNombre`,
  `claves`) se validan **solo aquí**.
- **Vista**: `assets/vista.js`. Convierte una ficha publicable en
  etiquetas/textos de presentación, sin mutarla y sin revalidar.
- **Pintado**: `assets/render.js` pinta las ayudas solo desde el
  modelo de vista (`textContent`, enlaces https sin credenciales;
  el panel editorial no se monta en la página pública) y
  `assets/app.js` el resto (HTML, buscador, cuestionario). Ninguno
  decide publicación ni tiene fallback por estado almacenado.
- Orden de carga: datos → esquema → provider → vista → render → app.

## Reglas de cierre

- Los cuatro estados v0.4.2 (`estructuraValida`, `vigentePorFechas`,
  `editorialRevisado`, `aprobadoPublicacion`) y los cinco del
  esquema-v043 (`estructuraValida`, `vigenciaLegalEvaluada`,
  `revisionEditorialVigente`, `trazabilidadCompleta`,
  `aprobadoPublicacion`) en verdadero para publicar.
  `vigenciaLegalEvaluada` mira solo `vigenciaDesde/Hasta` contra
  `fechaLegalRef`; `proximaRevision` es control editorial contra
  `fechaEditorialRef`, nunca caducidad legal.
- `PENDIENTE_REVISION` (en `organismo`, `responsableRevision`, un
  requisito o un autor de historial) es marcador de trabajo
  estructuralmente válido que bloquea la publicación.
- `resultadoRevision: "no_vigente"` bloquea aunque el estado
  almacenado sea `vigente`; solo `confirmada` publica.
- API del borrador: `validarEstructuraFichaV043(ficha)` →
  `{valida, errores}` y `evaluarFichaV043(ficha, {fechaLegalRef,
  fechaEditorialRef})` → `{estados, diagnostico, errores, avisos}`,
  sin mutar la ficha. Pruebas: `pruebas/pruebas.js` y
  `pruebas/pruebas-esquema-v043.js`.
- Ninguna fecha inventada: vigencia legal desconocida = `null` + control
  editorial fechado.
- Ningún requisito sin respaldo en la fuente citada; si la fuente no lo
  dice, no entra o entra como «comprobar en la fuente».
- La interfaz distingue vigencia legal de control editorial y muestra
  tipo, organismo, canal, requisitos itemizados y responsable.

## Contraste contrato ↔ esquema (2026-12-30, v0.4.4)

Revisión punto por punto de este contrato contra `datos/esquema.js`:

- `pendiente_revision` (estado y resultadoRevision) bloquea en la
  regla central de publicación, no solo en un test: solo `confirmada`
  + estado `vigente` + los estados en verdadero publican.
- `alcanceFuente` se exige coherente con la URL (raíz = ruta `/`) y
  una raíz no da trazabilidad completa: acredita el enlace, no
  certifica jurídicamente ningún requisito.
- Historial se valida solo en `esquema.js` con la regla exacta de la
  tabla: `autor` identificable o `PENDIENTE_REVISION` (bloquea
  publicar), `resumen` **o** `cambio` (si vienen ambos, ambos texto
  no vacío), `referenciaAfectada` opcional y `version` opcional
  `x.y.z`, en orden cronológico; la suficiencia de la descripción y
  de la referencia para publicar es criterio editorial, distinto de
  la validez estructural. Añadir una entrada no borra ni muta las
  anteriores ni altera `estadoRevision`/`revisor`;
  `vista.js`/`render.js` no reimplementan criterios de historial.
- Catálogo público y panel editorial no comparten referencias
  mutables: el modelo de vista va congelado en profundidad y el
  panel editorial no se monta en la página pública.
- Divergencias encontradas y corregidas en este contraste: el
  contrato no citaba `render.js` en capas/orden de carga ni el enum
  completo de `resultadoRevision`; cabeceras de versión de
  `app.js`/`provider.js`/`vista.js`/`render.js` y pie de `index.html`
  alineadas a v0.4.4; endpoint BYOK (`provider.js`) cerrado a https
  con hostname DNS público con punto (sin `localhost`/`.local`),
  sin espacios ni credenciales embebidas, validado antes de
  cualquier envío (la clave nunca viaja por http); respuesta
  anómala (no-JSON, `choices` vacío o contenido no textual) se
  rechaza con error claro sin volcar el cuerpo.
