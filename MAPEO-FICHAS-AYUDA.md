# Burocracia Cero — Mapeo real de fichas de ayuda e incompatibilidades

Fecha de referencia de la comprobación: **2026-12-30**.
Fuente inspeccionada: `datos/datos.js` v0.4.2 (3 ayudas) y validador real
`datos/esquema.js`. No es un mapeo inventado: sale de las claves que existen.

## Resultado en una frase

Las 3 fichas (`imv`, `bono-social`, `servicios-sociales-fuenlabrada`) pasan
hoy los cuatro estados —`estructuraValida`, `vigentePorFechas`,
`editorialRevisado`, `aprobadoPublicacion`— y son publicables a 2026-12-30.
Pero pasan con tres debilidades reales que el validador no caza: vigencia
legal desconocida (`null`), responsable editorial genérico y requisitos en
una sola frase genérica. Detalle abajo.

## 1. Mapeo campo a campo

Esquema propuesto en la discusión (snake_case) frente a lo que hay en
`datos.js` (camelCase, ya migrado en v0.4.x):

| Campo propuesto | Campo real en datos.js | Transformación | Observaciones |
|---|---|---|---|
| `id` | `id` | Ninguna | Slug válido en las 3. |
| `ambito` (enum estatal/autonomico/municipal) | `ambitoNivel` (enum) + `ambito` (texto: «España» / «Fuenlabrada») | Renombrar enum a `ambitoNivel`; conservar texto como ámbito legible | Si `ambito` pasa a ser solo enum se pierde el lugar concreto. Mantener ambos campos, como ya está. |
| `organismo` | `organismo` (+ `fuenteNombre` casi duplicado) | Ninguna | En bono social, `organismo` mezcla «MITECO / comercializadora de referencia»: dos actores en un campo. `fuenteNombre` duplica a `organismo` en IMV y Fuenlabrada. |
| `vigencia_desde` (obligatoria) | `vigenciaDesde: null` en las 3 | **Incompatible si se exige obligatoria** | No consta fecha de inicio de vigencia de ninguna; inventarla sería falso. El validador real la admite `null` y no bloquea. |
| `vigencia_hasta` (opcional) | `vigenciaHasta: null` en las 3 | Ninguna | Sin fecha de fin conocida: correcto no inventarla. La caducidad práctica la marca `proximaRevision`, que es caducidad editorial, no legal — no confundirlas. |
| `fuente_url` | `fuenteUrl` | Renombrar | HTTPS válida en las 3. IMV apunta a la raíz `https://imv.seg-social.es/`, menos trazable que una página de requisitos (bono social sí enlaza requisitos; Fuenlabrada, página concreta). |
| `ultima_revision` | Ambiguo: `fechaVerificacion` y `fechaRevisionEditorial`, ambas `2026-12-26` | Elegir una o mantener ambas con significado distinto | Hoy coinciden porque vienen heredadas de Te Corresponde. Si se fusionan en `ultima_revision` se pierde la distinción verificar fuente ≠ revisar editorialmente. Recomendación: mantener ambas. |
| `estado` | `estado: "vigente"` | Ninguna | Estado almacenado; la publicación se calcula y no lo muta. Correcto. |
| `requisitos` (array) | `requisitos`: array de **1 frase genérica** | Desglosar en requisitos itemizados | Pasa el validador (lista no vacía) pero no informa: «Residencia, vulnerabilidad económica y unidad de convivencia según norma vigente…» es un resumen, no requisitos comprobables uno a uno. |
| `advertencia` | `advertencia` | Ninguna | Presente y prudente en las 3. |
| `revisionEditorial.fuente_comprobada` | `fuenteComprobada: true` | Aplanar en la ficha | Presente en las 3. |
| `revisionEditorial.resultado_revision` | `resultadoRevision: "confirmada"` | Aplanar | Presente en las 3. |
| `revisionEditorial.responsable_revision` | `responsableRevision: "Revisión editorial del proyecto"` | **Sustituir por responsable identificable** | Pasa el validador (no empieza por «pendiente») pero no identifica a nadie: trazabilidad débil. Es la incompatibilidad editorial más seria. |
| `revisionEditorial.fecha_revision` | `fechaRevisionEditorial: "2026-12-26"` | Renombrar | No futura respecto a 2026-12-30. Correcta. |
| `revisionEditorial.fuente_revisada_url` | `fuenteRevisadaUrl` = `fuenteUrl` exacta | Ninguna | Coincidencia literal en las 3, como exige la regla estricta documentada. |
| — (sin equivalente propuesto) | `titulo`, `categoria`, `descripcion`, `certeza`, `situacion`, `claves`, `proximaRevision` | Conservar como campos de producto/UI | `proximaRevision: "2027-01-26"` es clave: al pasar esa fecha las 3 fichas dejan de ser publicables automáticamente hasta reverificar. `certeza` («Sujeto a requisitos») es lenguaje prudente útil. |
| `historial` (propuesto para plantillas) | **Ausente en ayudas** | Añadir si se quiere trazabilidad de cambios por ficha | Hoy solo hay versión global del conjunto (0.4.2). No bloquea publicación, pero no se sabe qué cambió en cada ficha ni cuándo. |

## 2. Incompatibilidades por ficha

### Comunes a las tres
1. **Vigencia legal desconocida**: `vigenciaDesde`/`vigenciaHasta` en `null`.
   Con el esquema propuesto literal (`vigencia_desde` obligatoria) las 3
   serían inválidas. Decisión necesaria: o se documenta «sin vigencia
   fechada conocida, reverificación editorial el 2027-01-26» como estado
   legítimo (lo que hace el validador real), o se buscan fechas oficiales.
   No rellenar con fechas inventadas.
2. **Responsable editorial genérico**: «Revisión editorial del proyecto» no
   es auditable. Falta persona o entidad responsable identificable.
3. **Requisitos no itemizados**: una frase resumen por ficha. Para el
   cuestionario «¿me corresponde?» hacen falta requisitos separados y
   comprobables, con fuente.
4. **Sin historial por ficha** ni autor de la ficha.
5. **Caducidad editorial próxima**: `proximaRevision` 2027-01-26 en las 3;
   sin reverificación, el catálogo se queda vacío ese día. Es el sistema
   funcionando, pero hay que tenerlo previsto.

### Específicas
- **imv**: `fuenteUrl` es la raíz del sitio, no la página de requisitos ni
  el simulador que la propia descripción recomienda. Mejorar enlace y
  recomprobar (la regla de URL exacta obliga a actualizar
  `fuenteRevisadaUrl` a la vez).
- **bono-social**: `organismo` mezcla administración (MITECO) y actor que
  tramita (comercializadora de referencia). Separar `organismo` y
  `dondeSeTramita` o equivalente.
- **servicios-sociales-fuenlabrada**: es orientación local, no una ayuda con
  requisitos cerrados; `certeza: "Orientación confirmada"` lo refleja bien.
  Su `requisitos` («Valoración municipal según necesidad») no es un
  requisito: es el procedimiento. Marcar tipo de ficha (prestación /
  orientación) evitaría forzarla al mismo molde.

## 3. Qué no es incompatible (comprobado ejecutando)

- Validación estructural del conjunto: OK (salida 0) a 2026-12-30.
- Validación editorial: las ayudas no generan errores; los 6 errores son de
  las plantillas pendientes de revisión jurídica, no de las ayudas.
- Fechas reales ISO, ninguna futura, `proximaRevision` posterior a
  verificación, URLs HTTPS sin credenciales, coincidencia literal
  fuente/comprobada, ids slug únicos, `ambitoNivel` en el enum.

## 4. Orden recomendado (fichas antes que plantillas)

1. Decidir responsable editorial identificable y vigencia `null` documentada.
2. Itemizar requisitos con fuente por ficha; corregir enlace IMV y separar
   organismo/trámite en bono social; tipo de ficha para orientación local.
3. Añadir `historial` por ayuda con el mismo criterio que plantillas.
4. Solo entonces, esquema de plantillas con igual trazabilidad (ya existe
   base: exclusiones, historial y revisión jurídica pendiente declarada).
5. Reverificar las 3 fichas antes del 2027-01-26 o asumirán estado
   `necesita_revision` y saldrán del catálogo activo.
