# Burocracia Cero — v0.7.12

**La administración habla. Tú entiendes.** Gratis · Abierta · Ciudadana · Privada por diseño.

Prototipo local construido el 2026-12-30 a petición de Óscar (versión ambiciosa por módulos) y corregido el mismo día a v0.2.0 aplicando la auditoría que trajo Óscar y a v0.3.0 aplicando las mejoras de viralidad y la crítica de producto que eligió Óscar (identidad cálida, tres caminos, accesibilidad, recorrido guiado, «¿Y ahora qué?» y principios). Publicado por decisión expresa de Óscar el 2026-12-30 en https://prismanews.github.io/burocracia-cero/ . Las seis plantillas siguen siendo borradores pendientes de revisión jurídica profesional (bloqueo editorial activo). Relacionado con Te Corresponde (congelado v0.1.0, sin publicar): no mezclar ambos proyectos.

## Módulos

1. **Entiende tu carta** (`assets/app.js`): clasificación por reglas verificables con señales detectadas a la vista (organismo, tipos posibles, menciones condicionales), semáforo orientativo con motivo, todos los plazos detectados con su modalidad (hábiles / naturales / no especificada / meses), cálculo orientativo de fechas límite, glosario de burocracés y nivel de certeza declarado (nunca «alta»). Aviso permanente: no decidir pagos ni recursos solo por este resultado. Funciona sin IA.
2. **Recibo/tasa local (v0.7.3, umbral v0.7.4)**: doce tipos reconocidos; un recibo de tasa/impuesto local se explica en llano con organismo del encabezado («ORGANISMO: X», Diputación/Ayuntamiento/Patronato), concepto, importe principal y plazo de pago con fechas, aviso de recargos sin inventar cifra y comprobación de domiciliación. Si la foto solo lee el encabezado, organismo + concepto de tasa (o concepto + importe/plazo) ya clasifica, diciendo que importe/plazo no constan y dónde mirarlos; una palabra suelta no basta. Texto largo sin clasificar ya no dice «con tan poco texto».
3. **Toda impresión limpia (v0.7.12)**: Óscar pidió limpiar todos los documentos e impresiones: solo el documento, una sola página y bonito. Ficha y borrador ya; ahora también el imprimir genérico (sin cabecera, pie, plegables, botones ni pantalla de entrada; título y resultado a 11pt), el mapa (sin línea de volver) y la hoja de asociaciones (12.5pt, QR 150px, una hoja A4). `beforeprint` ya no abre secciones para imprimirlas.
3. **Borrador impreso limpio (v0.7.11)**: Óscar imprimió su borrador de respuesta y salieron mogollón de secciones plegables. Mismo mecanismo que la ficha: el borrador se copia a `#borrador-imprimible`, fuera de `main`, y con la clase `imprimir-borrador` solo eso sale en papel —sin cabecera, secciones, pie ni botones—. Cuerpo 11pt/1.4, una hoja A4 si cabe; si desborda, segunda hoja antes que bajar de 11pt.
3. **Ficha en una hoja (v0.7.10)**: Óscar imprimió la ficha y dos folios es excesivo. `@media print` compacta a una sola hoja A4: márgenes de página 12mm, cuerpo 11pt con interlineado 1.35 (mínimo legible para mayores, no bajar de ahí), títulos 18/12.5pt y espaciados reducidos. Una carta muy larga puede desbordar a la segunda hoja antes que encoger la letra.
3. **Imprimir solo la ficha (v0.7.9)**: un solo botón grande «Imprimir o guardar PDF», al final de la vista previa (Óscar probó arriba y abajo y con el de abajo basta; el de arriba le imprimió las secciones plegables en el iPhone). `@media print` con la clase `imprimir-ficha` oculta todo lo que no sea `#ficha-imprimible` —cabecera, `main`, pie, plegables y botones— con la última palabra en la hoja de estilos, reflujo forzado antes de `window.print()` y `beforeprint` sin abrir «escritos» cuando se imprime la ficha.
3. **Un toque explica (v0.7.8)**: «Explicar mi carta» explica en el primer toque. Antes, si la carta parecía contener datos personales, el primer toque solo dejaba un aviso dentro de «Más opciones» cerrado (invisible en el iPhone) y hacía falta un segundo toque. Ahora el aviso no bloquea: se explica en el mismo toque y el aviso se ve arriba del resultado («Nada se ha enviado en el modo básico»); ocultar los datos sigue en «Más opciones, sin prisa» y el estado de entrada vive fuera del desplegable.
3. **Recibo IBI por foto (v0.7.7)**: organismo OCR cortado ante Fecha/Periodo/Ejemplar/Diputación, concepto sin fecha pegada y sin inventar siglas, «80 años» ya no es plazo (años solo con contexto claro y tope de 10) y «Fecha Límite de Pago» manda como plazo. Imprimir en un paso claro: vista previa justo debajo de «Llevarme la explicación impresa» con «Imprimir o guardar PDF» grande al final, siempre activo, sin botón apagado (desde v0.7.9, solo el de abajo).
3. **Foto de la carta (v0.7.2, automática v0.7.5, endurecida v0.7.6)**: límite de 20 MB comprobado en bytes antes de decodificar, con mensaje calmado y alternativas; Tesseract fijado a 5.1.1 con SRI sha384 y crossOrigin en el script principal (worker/core/datos los carga Tesseract por dentro y no admiten integrity desde aquí); arranque defensivo con aviso visible si faltan datos, esquema, vista o render. **Foto (v0.7.2)**: «Hacer una foto de la carta» o «Elegir una foto» junto al campo, con aviso breve de que la primera vez se descarga un programa de lectura de unos 6 MB y la foto no sale del móvil. Al hacer o elegir la foto, la lectura empieza sola (sin botón intermedio), con progreso «Leyendo tu foto…» y «Parar»; Tesseract.js lee en el dispositivo, el texto queda editable con aviso de errores y nunca se explica automáticamente. Si falla, guía Texto en vivo/Google Lens.
4. **IA local opcional**: dos pasos. Primero muestra las dependencias (código WebLLM desde `esm.run`, modelo desde repositorios/CDN de ese proyecto, conexión visible para esos servidores, posible caché del modelo en el navegador) y solo descarga si la persona confirma. Experimental; puede fallar en iPhone. Sin clave API.
5. **Crea tu borrador de escrito**: 6 plantillas (alegaciones a multa, vuelo, fianza, baja de servicio, subsanación, consumo), cada una con cuándo usarla, aviso reforzado, versión, fecha de revisión, estado («pendiente de revisión jurídica profesional»), referencia normativa orientativa, fuente oficial con alcance y fecha de comprobación, exclusiones propias, subcasos y vías posteriores (fase A editorial v0.4.4, ver `FASE-A-PLANTILLAS.md`). Genera borrador copiable, descargable e imprimible (al imprimir sale solo el borrador), avisando de los huecos sin completar.
6. **Encuentra tus ayudas**: catálogo con solo fichas `verificado` (IMV, bono social eléctrico, Servicios Sociales de Fuenlabrada, heredadas de Te Corresponde con su fecha de verificación), buscador y cuestionario por situación. Regla heredada: sin fuente oficial y fecha, no se publica la ficha; aparecer no garantiza tener derecho.

## Fuente de datos única

Ayudas, plantillas y glosario viven **solo** en `datos/datos.js`. En v0.1.0 existían además `datos/ayudas.json` y `datos/plantillas.json` duplicados y no cargados: eliminados en v0.2.0. Si se actualiza una ficha, se actualiza en `datos.js` y sube la versión.

## Plazos: cómo se calcula (y qué no)

- Cómputo orientativo desde el día siguiente a la fecha de notificación indicada, por fecha civil (la hora del dispositivo no desplaza el resultado).
- Meses/años de fecha a fecha, con ajuste de fin de mes (31 de enero + 1 mes = 28/29 de febrero).
- Días hábiles: excluye sábados y domingos, **no festivos** (no hay calendario oficial cargado); la fecha real puede ser posterior.
- Días naturales: cuentan todos los días.
- Si el texto no dice la modalidad, se muestran **ambas** interpretaciones; no se asume ninguna.
- Si se detectan varios plazos, se listan todos con su fragmento: pueden ser de trámites distintos.
- El régimen de cada procedimiento puede computar distinto (notificación, prórroga si el último día es inhábil, etc.): confirmar siempre en la notificación.

## Privacidad, con matices

Sin cuentas, analítica ni cookies de seguimiento. El código de la página no envía textos ni formularios a ningún servidor ni los guarda salvo que la persona pulse «Guardar en mi móvil» (localStorage, solo en ese navegador; «Borrar mi carta y lo guardado» lo elimina). Pero no se promete «privacidad absoluta»: cargar la página conecta con el servidor que la aloja, y la IA opcional descarga código/modelo de terceros tras confirmación (esos servidores ven la conexión; el modelo puede quedar en caché del navegador; el código de terceros se ejecuta en el navegador). Código abierto auditable; GitHub Pages por sí solo no garantiza privacidad.

## Accesibilidad e interfaz

Enlace de salto, foco visible, botones de al menos 48 px, estados de error/confirmación con `role="alert/status"` y `aria-live`, foco al resultado y al borrador, diseño móvil, `prefers-reduced-motion` e impresión solo del borrador.

## Cómo verlo y probarlo

- Abrir `index.html` en el navegador, o servir la carpeta: `python3 -m http.server` y entrar en `http://localhost:8000`.
- Pruebas de plazos, clasificador y datos: `node pruebas/pruebas.js` (434 comprobaciones en v0.7.12; además `node pruebas/pruebas-render.js` y `node pruebas/pruebas-esquema-v043.js`).

## Cambios v0.1.0 → v0.2.0 (auditoría aplicada)

1. **Plazos**: meses con ajuste de fin de mes; modalidad hábiles/naturales/no especificada distinguida y mostrada; ambas interpretaciones si no consta; varios plazos listados con fragmento; números en letra; días restantes por fecha civil; avisos de festivos y de fin de semana; fecha futura/inválida rechazada con error visible.
2. **Clasificador**: puntuación de señales en vez de primera coincidencia; menciones condicionales detectadas («en caso contrario, se procederá al embargo» ya no equivale a embargo efectivo); tipos y organismos múltiples mostrados; certeza nunca alta; aviso fuerte de no decidir pagos/recursos solo con el resultado.
3. **Privacidad**: fuera las promesas absolutas; dependencias externas y caché del modelo explicadas antes de descargar la IA (confirmación en dos pasos).
4. **Datos**: fuente única `datos/datos.js`; JSON duplicados eliminados.
5. **Plantillas**: versión, fecha, estado de revisión y referencia orientativa por plantilla; avisos reforzados; lenguaje de «borrador», nunca «listo para presentar»; aviso de huecos al generar/copiar/descargar/imprimir.
6. **Interfaz**: errores y confirmaciones visibles, impresión solo del borrador, accesibilidad (salto, foco, roles, tamaño táctil, movimiento reducido) y pruebas automatizadas.

## Cambios v0.2.0 → v0.3.0 (viralidad + producto)

1. **Portada de acción inmediata**: «¿Te ha llegado una carta que no entiendes?» con botones «Pegar mi carta» (intenta leer el portapapeles solo tras el toque y con permiso; si no, pegar a mano) y «Ver un ejemplo» (carga y traduce). Aviso jurídico resumido en una línea desplegable, detalle completo en Privacidad.
2. **Ejemplo antes/después** visible sin pegar nada, con casos frecuentes y botón para probarlo.
3. **Tres caminos**: me ha llegado una carta / quiero responder o reclamar / necesito una ayuda.
4. **Identidad cálida**: terracota/crema, serif en titulares, ilustración carta→bocadillo, microcopy «Respira. Vamos por partes».
5. **Tarjeta de resultado sencilla** primero (qué es / qué tienes que hacer / fecha importante / qué pasa si no haces nada); explicación completa, señales, plazos, advertencias y glosario en desplegables.
6. **Recorrido guiado** 1 Pega → 2 Entiéndela → 3 Decide, con estado visible y `aria-current`; y bloque **«¿Y ahora qué?»** con lista marcable que solo vive en la pestaña.
7. **Accesibilidad**: letra más grande, contraste alto, escuchar explicación (síntesis de voz del navegador, con parar), botones ≥52 px. Sin guardar preferencias.
8. **Compartir por WhatsApp** con texto genérico de la herramienta: nunca la carta, el resultado, importes ni organismos (probado).
9. **Open Graph/Twitter** con `image.png` 1200×630 propio (archivo servido, subido por Óscar; copia local de origen `og.png`). `og:image` y `twitter:image` van como URL absoluta a `https://prismanews.github.io/burocracia-cero/image.png`.
10. **Calendario .ics** generado en el dispositivo desde la fecha límite orientativa, con aviso el día anterior y cautela dentro del evento.
11. **Principios** visibles: clara antes que lista, no te dejamos solo, privada por diseño, cautelosa con tu dinero, para todas las edades, abierta y revisable.

## Pendiente antes de publicar (decisión de Óscar)

- **Revisión jurídica profesional** de plantillas, reglas de plazos y calendario de festivos si se quiere cargar uno oficial.
- Ampliar ayudas solo con verificación y fecha; proceso de propuestas comunitarias (Issues/PR) con revisión.
- Probar IA local en dispositivos reales (incluido su iPhone); decidir si se mantiene y si se fija versión de la dependencia.
- Aviso legal definitivo. Licencia y contacto ya decididos (ver v0.6.1).

## Cambios v0.3.0 → v0.4.0 (consolidación y confianza)

**Principio rector: la IA explica, nunca inventa derechos ni plazos ni sustituye la fuente oficial.** El núcleo determinista (reglas, plazos, plantillas) es el motor principal; la IA es opcional, relegada a «Opciones avanzadas (opcional)», y su salida se marca como borrador asistido sin sobrescribir plazos ni importes.

1. **Esquema y validador** (`datos/esquema.js`, sin dependencias): ayudas con `organismo`, `ambito`, `vigenciaDesde/Hasta`, `estado` (`vigente`/`pendiente_revision`/`caducada`), `requisitos` y `advertencia`; plantillas con `ambito`, `revisor`, `exclusiones` e `historial`. Caducidad editorial: ayuda caducada, pendiente, con vigencia vencida o sin reverificar a tiempo no se muestra como vigente. Sin fecha fija en el validador: se evalúa contra el día de uso.
2. **Proveedor desacoplado** (`assets/provider.js`): interfaz única `rules` (principal, sin red) / `byok` (clave solo en la pestaña, no se guarda; el texto sí sale hacia el proveedor del usuario, avisado) / `local` (WebLLM bajo demanda tras confirmación). Prompt con el principio rector: no afirmar derechos, no calcular fechas, «no consta en el texto» si no consta.
3. **Refinamiento**: portada declara «sin necesidad de IA»; primer paso del traductor simplificado (fecha opcional plegada); voz con pausa/reanudar; «¿Y ahora qué?» se mantiene como corazón del resultado.
4. **Checklist de PR** en `CONTRIBUTING.md`: fuente oficial, vigencia, exclusiones e historial obligatorios.
5. **Pruebas**: 64 comprobaciones (`node pruebas/pruebas.js`), incluidas adversas de esquema/provider con fechas relativas.

## Cambios v0.4.0 → v0.4.1 (validador refinado)

1. **Fecha de referencia inyectable**: `condicionPublicacionAyuda(a, fecha)`, `ayudaVisible(a, fecha)` y `filtrarAyudasPublicables(lista, fecha)`; sin fecha fija clavada, por defecto hoy civil local. CLI: `node datos/validar.js [--fecha=AAAA-MM-DD] [--editorial]`, salida 1 si falla.
2. **Fechas reales**: `esIsoDate` rechaza `2026-02-31`, meses imposibles y tipos no texto.
3. **Estructural ≠ editorial**: pasar `validarAyudaEstructural`/`validarPlantillaEstructural` no hace publicable una ficha. La capa editorial exige `responsableRevision` y `fechaRevisionEditorial` (ayudas) y revisión jurídica no pendiente (plantillas: hoy son borradores y así se declaran).
4. **Tipos estrictos**: objetos no-array, textos no vacíos, `requisitos`/`claves`/`exclusiones` listas de textos, `ambitoNivel` estatal/autonomico/municipal, URL https válida sin credenciales, historial con fechas reales.
5. **Vigente vencida excluida sin mutar datos**: si `vigenciaHasta` o `proximaRevision` pasaron respecto a la fecha de referencia, la condición calculada es `caducada`/`necesita_revision` y no se muestra como vigente; el estado almacenado no se toca.
6. **Pruebas adversas**: 91 comprobaciones (`node pruebas/pruebas.js`).

## Cambios v0.4.1 → v0.4.2 (cuatro estados de publicación)

1. **Cuatro estados explícitos** en `condicionPublicacionAyuda` (alias `evaluarPublicacionAyuda`): `estados.estructuraValida`, `estados.vigentePorFechas`, `estados.editorialRevisado` y `estados.aprobadoPublicacion`, más `requiereRevision` (exactamente la negación de `aprobadoPublicacion`), `diagnostico` separado por cubetas (`estructura`/`vigencia`/`editorial`/`estado`, para saber qué estado falla y por qué) y `motivos` como lista plana compatible. Bordes: vigencia o revisión que vence justo en la fecha de referencia aún cuenta como vigente ese día. Compatibilidad: `publicable`, `estadoCalculado` y `motivos` se mantienen. Una ficha puede pasar estructura y editorial pero no vigencia (vencida), o estructura y vigencia pero no editorial (sin revisar): ya no se colapsa en un booleano.
2. **Fuente comprobada auditable**: cada ayuda declara `fuenteComprobada`, `fuenteRevisadaUrl` (comparación exacta carácter a carácter con `fuenteUrl` publicada, sin normalizar: barra final, mayúsculas o parámetros cuentan como diferencia; si la URL cambia, hay que recomprobarla) y `resultadoRevision` (`confirmada`/`modificada`/`no_vigente`; solo `confirmada` publica). Las 3 ayudas actuales lo llevan migrado desde su verificación del 2026-12-26. La tarjeta muestra «Fuente comprobada».
3. **Revisiones no futuras**: `fechaRevisionEditorial` y `fechaVerificacion` posteriores a la fecha de referencia no cuentan como revisión; igual para `fechaRevision` e `historial` de plantillas y `fechaRevision` del conjunto de datos.
4. **`esIsoDate` con `setUTCFullYear`**: los años 0-99 ya no se mapean a 1900-1999.
5. **Pruebas**: 128 comprobaciones (`node pruebas/pruebas.js`).

## Cambios v0.4.2 → v0.4.3 (catálogo de ayudas)

Contrato mínimo de ficha primero (`datos/CONTRATO-FICHA-AYUDA.md`), hecho
cumplir por el validador, y después migración de las 3 fichas a ese contrato:

1. **`tipo`**: `prestacion` (IMV, bono social) u `orientacion` (Servicios
   Sociales de Fuenlabrada, ya no forzado al molde de prestación).
2. **`canalTramite` separado de `organismo`**: bono social, organismo MITECO
   y canal comercializadora de referencia con PVPC; el validador rechaza
   organismos con canal mezclado («X / Y»).
3. **`historial` por ficha** `{version, fecha, cambio, autor}`, cronológico
   y sin fechas futuras.
4. **Requisitos itemizados** (mínimo 2, sin duplicados), tomados de la
   fuente citada y reverificados el 2026-12-30; en orientación, qué pedir
   o comprobar, sin inventar requisitos cerrados.
5. **Responsable identificable sin inventar persona**: rol + entidad
   («Mantenimiento del catálogo — Burocracia Cero (rol editorial, sin
   revisión jurídica)»); el validador rechaza genéricos como «Revisión
   editorial del proyecto».
6. **Fuentes específicas**: IMV enlaza la página oficial de requisitos y
   simulador de la Seguridad Social, no la raíz; bono social, página de
   requisitos de MITECO; Servicios Sociales, página municipal del programa
   con centros y teléfonos en el canal.
7. **Vigencia legal ≠ control editorial**: `vigenciaDesde/Hasta` siguen
   `null` (no consta fecha; no se inventa) y `proximaRevision`
   (2027-01-26) se presenta en la interfaz como control editorial, no
   como caducidad legal. Sin reverificar para esa fecha, las fichas salen
   del catálogo automáticamente. Procedimiento en
   `CHECKLIST-REVERIFICACION.md`. `pendiente_revision` es estado de
   bloqueo probado en tests aunque ninguna ficha actual lo usa.

## Integración esquema-v043 (dentro de v0.4.3, sin romperla)

Borrador `esquema-v043` pegado por Óscar, integrado adaptando las
fichas reales y manteniendo compatibilidad v0.4.3:

1. **Requisitos como objetos** `{texto, fuenteUrl, verificado}` en las
   3 fichas (fuente = la oficial de cada ficha, reverificada el
   2026-12-30). `verificado: true` exige fuente https; requisito sin
   verificar, o legacy como texto, se lee pero no publica.
2. **Historial v043** `{fecha, autor, resumen, referenciaAfectada}`
   junto a `{version, cambio}` heredados, con entrada de migración.
3. **Cinco estados** además de los cuatro anteriores:
   `vigenciaLegalEvaluada` (solo vigencia legal contra
   `fechaLegalRef`), `revisionEditorialVigente` (`resultadoRevision`
   y `proximaRevision` contra `fechaEditorialRef`),
   `trazabilidadCompleta`, más `avisos` y diagnóstico separado
   (`requiereRevisionEditorial`, `requiereCompletarDatos`,
   `requiereCorreccionEstructura`, `comparacionUrl: "estricta_literal"`).
4. **`PENDIENTE_REVISION`** válido como marcador de trabajo,
   bloquea publicación; `no_vigente` bloquea aunque el estado
   almacenado sea `vigente`; `proximaRevision` vencida pide revisión
   editorial sin ser caducidad legal.
5. **Capas modelo/contrato/vista/pintado**: `datos.js` →
   `esquema.js` (única validación, también de campos UI heredados
   `titulo/descripcion/certeza/advertencia…`, con `certeza` ahora
   obligatoria) → `assets/vista.js` (modelo de vista inmutable,
   fechas inválidas nunca se pintan como constatadas) → `app.js`
   (solo pinta; sin fallback por estado almacenado).
6. **Divergencias deliberadas del borrador**: campos UI heredados
   obligatorios y mínimo de 2 requisitos del contrato v0.4.3 se
   mantienen; `canalTramite: null` sí se admite. API:
   `validarEstructuraFichaV043` y `evaluarFichaV043` en `esquema.js`.
7. **Pruebas**: 184 comprobaciones (`node pruebas/pruebas.js`,
   incluidas regresión de vista, inmutabilidad con ficha congelada y
   fechas válidas/imposibles) más el runner pegado adaptado
   `node pruebas/pruebas-esquema-v043.js`.

## Cambios v0.4.3 → v0.4.4 (fase A editorial de plantillas)

Corrección editorial según `INSPECCION-PLANTILLAS-JURIDICAS.md`, detalle
en `FASE-A-PLANTILLAS.md`. **El bloqueo jurídico se mantiene**: las 6
plantillas siguen pendientes de revisión jurídica profesional y el
validador editorial sigue saliendo con código 1 y 6 errores.

1. **Fianza**: retirado el «plazo de diez días» como plazo legal; el
   plazo pedido se rotula como petición propia y se cita el art. 36.4
   LAU (interés legal tras un mes desde la entrega de llaves).
2. **Multa y subsanación**: fases separadas, fecha de notificación,
   fundamentos y relación punto por punto; alcance acotado (tráfico
   DGT / art. 68 Ley 39/2015) sin generalizar plazos.
3. **Vuelo, baja y consumo**: campos de distancia/horas y conceptos
   separados con vía AESA; baja separada de la revocación bancaria;
   subcasos de consumo y plazo concreto sin «plazo razonable».
4. **Trazabilidad**: exclusiones propias, subcasos, vías posteriores,
   justificación del DNI, fuente oficial con alcance y fecha de
   comprobación, versión e historial coherentes con autor. El
   validador hace cumplir todo eso sin levantar el bloqueo jurídico.
5. **Pruebas**: 241 comprobaciones (`node pruebas/pruebas.js`).

Sitio publicado con GitHub Pages desde la rama `main`: https://prismanews.github.io/burocracia-cero/

## Cambios v0.4.4 → v0.5.0 (portada humana, 2026-12-30)

Calma fuera, trazabilidad dentro. La carta manda, no el menú: primera pantalla con un solo botón («Vamos a entender tu carta»), «No necesitas saber de informática» y ejemplo como enlace discreto. Recorrido en tres pasos (pon aquí tu carta → «Explícame esta carta» → explicación en bloques: en pocas palabras / qué te están pidiendo / ¿hay un plazo? / qué puedes hacer ahora / qué conviene comprobar / dónde comprobarlo). Plazo solo en tres estados honestos («La carta indica este plazo», «No hemos encontrado un plazo claro», «Conviene comprobarlo cuanto antes»); el recordatorio .ics es una ayuda, no certifica el cómputo. Caminos secundarios después del recorrido, con sellos en llano («Información revisada», «Información pendiente de revisión», «Consulta la fuente oficial»); lo técnico (BYOK, IA local) tras «Opciones avanzadas (opcional)» y la trazabilidad tras «Ver de dónde sale esta información». Sin cambios en reglas, datos de ayudas ni en el bloqueo jurídico de las seis plantillas. Ver `PLAN-V0.5-PORTADA-HUMANA.md`.

## Cambios v0.5.0 → v0.5.1 (dos pantallas, menos scroll, 2026-12-30)

A petición de Óscar tras probarla en el móvil («algo complicado con tanto scroll»): reducir el desplazamiento, no la información. El recorrido pasa a dos pantallas —Paso 1 de 2: pon tu carta (aviso de privacidad con [DATO OMITIDO] visible antes de pegar, caja y «Explícame esta carta»); Paso 2 de 2: lee y actúa (resultado compacto: en pocas palabras / ¿qué tienes que hacer? / plazo siempre visible, nunca en un desplegable; acciones juntas Copiar resumen, Escuchar, Guardar recordatorio, Preparar una respuesta; «Borrar texto y resultado» separado y con confirmación; «← Volver a mi carta» sin perder el texto)—. Lo secundario (qué conviene comprobar, lista paso a paso, trazabilidad, glosario, opciones avanzadas) va plegado, y las secciones de ejemplo, escritos, ayudas, principios y privacidad se abren con un toque (los enlaces internos las despliegan solos). Cabecera y barra de lectura más compactas. Sin cambios en reglas, plazos, datos de ayudas, historial ni en el bloqueo jurídico de las seis plantillas. 291 comprobaciones.

## Cambios v0.5.1 → v0.5.2 (tipografía coherente y ejemplo claro, 2026-12-30)

Tras la prueba de Óscar («se ve raro, con mucha diferencia en los tamaños de
letra y saltos; cuando quieres un ejemplo no sé si te lleva al sitio
correcto»): una sola escala tipográfica en `em` sobre el cuerpo (18 px), para
que «Letra más grande» escale la página entera y ningún texto principal quede
más pequeño que el cuerpo (antes el subtítulo y el resultado medían menos que
el texto normal, porque mezclaban `rem` con un cuerpo mayor). Y el ejemplo
ahora hace lo que dice: «Ver un ejemplo» en la portada abre y lleva a la
sección del ejemplo antes/después; «Explicar este ejemplo» lo traduce y
aterriza en el resultado; «Cargar una carta de ejemplo» lo deja en la caja y
señala el botón de explicar. 294 comprobaciones.

## Cambios v0.5.2 → v0.5.3 (respuesta sugerida automática, 2026-12-30)

Tras probar Óscar el ejemplo («te la explica muy bien, pero luego tienes que
seleccionar tú todos los tipos de respuestas; a alguna gente le cuesta»): la
persona ya no elige el tipo de escrito. Al explicar la carta, el resultado
propone **«Tu respuesta, ya elegida para ti»** cuando las señales encajan con
una de las seis plantillas (requerimiento/subsanación, denuncia en fase de
alegaciones, vuelo, fianza, baja de servicio, consumo), con el motivo en
palabras sencillas, sello «Información pendiente de revisión» y un solo botón
«Preparar este borrador» que abre el generador con el tipo ya elegido y solo
los datos claros rellenados (organismo detectado, fecha indicada, plazo que
menciona la carta, fecha de hoy; nunca nombre, DNI ni expediente). «No es
esto: ver otros escritos» deja cambiar. Si la carta no encaja con seguridad
(apremio, embargo, liquidación, resolución ya dictada, citación o sin
clasificar), no se sugiere ningún escrito al azar: se dice y se orienta a
guardar la fecha y pedir ayuda presencial. Sugerir no valida la plantilla:
las seis siguen como borradores bloqueados pendientes de revisión jurídica.
302 comprobaciones.

## Cambios v0.5.3 → v0.5.6 (campo primero y lenguaje claro, 2026-12-30)

Valoración profesional pegada por Óscar y encargo expreso de jerarquía:
lo primero es el título «¿Has recibido una carta que no entiendes?», una
frase y el campo para pegar la carta, con marca mínima y sin portada que
compita. Aviso «Orientación, no asesoramiento jurídico» y aviso de
privacidad con [DATO OMITIDO] visibles junto al campo, antes de pegar.
Todo lo técnico (principio rector literal «la IA explica, nunca inventa
derechos ni plazos ni sustituye a la fuente oficial», BYOK, Groq, IA
local, WebLLM, esm.run, privacidad) va plegado en «¿Cómo funciona por
dentro?», cerrado por defecto, con cada sigla explicada en llano la
primera vez; PVPC e IPREM también se explican junto al término oficial
en la ficha del bono social. El ejemplo de la providencia de apremio va
después del primer paso. El resultado cierra con «¿Y ahora qué hago?»:
guardar la fecha, comprobar en la fuente oficial, pedir cita o llamar
al organismo con los datos de la carta y buscar ayuda presencial si hay
riesgo de perder un derecho, sin teléfonos inventados. Las ayudas dicen
explícitamente que hoy son tres comprobadas (una local de Fuenlabrada),
que no es una lista completa y que se ampliará solo tras reverificar.
Accesibilidad: foco visible, labels en todos los campos, aria-live en
resultados, voz alta con pausa y botón «Parar voz», contraste AA,
botones ≥44 px, letra grande y prefers-reduced-motion. Sin cambios en
reglas, plazos, historial ni en el bloqueo jurídico de las seis
plantillas. 314 comprobaciones.

## Cambios v0.5.4 → v0.5.6 (sobrio con un golpe visual, 2026-12-30)

Principio de Óscar: ni app de ocio ni aburrida; viralidad de «esto me ha
salvado». Papel cálido #FAF7F2, texto #1A1A1A (16,3:1), verde botella
#1B4D3E para títulos y bordes (9,0:1 sobre papel) y un solo acento
fuerte por pantalla: el botón principal en naranja teja #E4572E.
Blanco sobre ese naranja solo da 3,7:1, así que el botón lleva texto
#1A1A1A sobre #E4572E (4,7:1, AA) sin perder el golpe cálido. Éxito
#2E7D32, aviso #B45309 y error #B91C1C, siempre con icono y texto.
Elemento memorable único: sello circular verde con el «0» junto a la
marca, sin dibujo que compita en móvil. Tipografía sin terceros: pilas
del sistema que evocan Fraunces (Georgia/Charter/Iowan Old Style) y
Atkinson Hyperlegible (Atkinson/Source Sans 3/system-ui si están
instaladas); no se descarga nada de Google ni de nadie, para no romper
la promesa de privacidad. Mejora pendiente: Fraunces y Atkinson
Hyperlegible autoalojadas en woff2 cuando Óscar suba los archivos o
autorice otra vía (el conector no sube binarios). Base 18 px, letra
grande 23 px, interlineado 1,6, nada justificado. Impacto sobrio:
carta doblada SVG que se desdobla al pegar (reduced-motion lo anula),
semáforo de tres estados sin falsa calma («Entendido» solo reconoce el
tipo de carta; plazo no claro → «Revisa el plazo»; riesgo o sin
borrador seguro → «Busca ayuda presencial»), tarjeta compartible en
texto e imagen PNG por canvas solo con tipo genérico, estado del plazo
y siguiente paso (nunca texto de la carta, organismo ni fechas
personales), compartir genérico honesto («Puedes empezar sin enviar
tus datos a ninguna IA», sin prometer minutos ni privacidad absoluta),
ejemplos ficticios etiquetados (apremio, requerimiento y bono social;
ningún caso real inventado), iconos de línea fina SVG propios sin
emojis en la interfaz principal, radios 8–12 px, sombras suaves y
fade de 200 ms. Sin modo oscuro nuevo: el contraste alto existente es
el equivalente verificado. 323 comprobaciones.

## Cambios v0.5.5 → v0.5.6 (tokens de diseño y plantillas, 2026-12-30)

Sistema de diseño por tokens CSS exactos de Óscar en `:root` (papel,
verde botella, teja, éxito/aviso/error/info, escala de espaciado 4 px,
radios 6/10/16/999, touch 44 px, foco 3 px, transiciones 150/200 ms y
0 ms con reduced-motion, letra grande 24 px). Desviación AA: blanco
sobre `--color-action` da 3,68:1, así que el botón principal usa
`--color-action-dark` con blanco (5,07:1); ratios claros y oscuros en
`CONTRAST.md`. Modo oscuro por `prefers-color-scheme` con
paleta derivada de los tokens y verificada (la exacta no llegó en el
encargo). Plantillas de iteración y checklist de revisión guardadas en
`PROMPTS-ITERACION.md` y aplicadas como auto-revisión de este corte.
324 comprobaciones.

## Cambios v0.5.6 → v0.5.7 (cierre de la valoración, 2026-12-30)

Fuentes honestas en el desplegable técnico: fuentes del sistema para
no hacer peticiones externas; Fraunces y Atkinson originales podrían
autoalojarse con `font-display: swap` y reserva del sistema.
Contraste documentado en `CONTRAST.md` con ratios por combinación en
claro y en oscuro, enlazado desde el desplegable técnico;
`CONTRASTE-TOKENS.md` queda como puntero. Foco #E4572E sobre fondo
oscuro 4,86:1 y sobre superficie oscura 4,29:1; el token oscuro
actual #F08A5D da 7,25:1 y 6,39:1, sin ajuste necesario. Tests
automáticos nuevos: compartir y tarjeta sin marcador único de carta
sintética ni resumen, `:focus-visible` de 3 px en todos los
interactivos sin tabindex positivo, `aria-live` que se rellena al
explicar y «Parar voz» que llama a `cancel()` con síntesis simulada.
Imagen para compartir regenerada 1200×630 (papel cálido, verde
botella, teja oscuro AA, línea honesta «Puedes empezar sin enviar
tus datos a ninguna IA»). Óscar la subió a mano como `image.png`
(el conector no sube binarios) y `og:image`/`twitter:image` apuntan
a `https://prismanews.github.io/burocracia-cero/image.png`; la
copia local de origen se conserva como `og.png`. 335 comprobaciones.

## Cambios v0.5.7 → v0.6.0 (uso real, 2026-12-30)

Bloques 1–2: guardar caso solo con botón expreso en localStorage (recuperar al volver, borrar todo visible, aviso de navegador/dispositivo compartido), «Limpiar mi carta» (DNI/NIE/IBAN/teléfono/correo/expediente y fecha de nacimiento con contexto claro; nunca fechas de plazo) con aviso suave y deshacer, ejemplo como botón, «Leyendo tu carta…», barra fija 1 Pon tu carta → 2 Lee → 3 Actúa, camino principal único, resultado en tres bloques fijos y una sola acción principal.

Bloques 3–5: «Léeme esto despacio» por bloques, ayuda «?» de una línea, vocabulario explicado, `mapa.html` estático sin JS, estructura de tipos en `TIPOS-CARTA.md` sin rellenar sin fuente (cubiertos hoy: 11 por palabras clave), cita genérica en Servicios Sociales sin inventar, sello versión+fecha+orientativo en lo compartible, licencia/contacto pendientes en `LICENCIA-PENDIENTE.md`, cómo contribuir y assets con `?v=0.6.0`.

## Cambios v0.6.0 → v0.6.1 (contacto y licencia, 2026-12-30)

Contacto decidido por Óscar: ovalero@gmail.com (el mismo de Prisma),
visible en el pie y en «Cómo contribuir», con «¿Ves un error?
Cuéntanoslo por correo» como `mailto:` con asunto prudente y aviso de
no enviar cartas con datos personales. Licencia decidida por Óscar:
código MIT (`LICENSE`, titular Óscar Valero Romero, 2026) y textos
—plantillas, fichas y documentación— CC BY-SA 4.0
(`LICENSE-TEXTOS.md`). Pie y mapa: «Código MIT · Textos CC BY-SA
4.0». La licencia no valida jurídicamente las plantillas: siguen
borradores pendientes de revisión profesional. Constancia de
verificación: la portada estática servida ya era v0.6.0 con
«Guardar en mi móvil» y «Limpiar mi carta» en el HTML, sin
«Paso 1 de 2»; «¿Y ahora qué hago?» vive en el resultado generado
por JS al explicar una carta.


## Cambios v0.6.1 → v0.6.2 (pie oscuro legible, 2026-12-30)

Captura de Óscar en iPhone modo oscuro: el pie se veía casi negro
sobre verde oscuro. Causa: el pie usaba `--color-bg` como color de
texto y en oscuro ese token es el fondo oscuro (1,06:1). Nuevo token
`--color-on-primary-dark` (#FAF7F2 claro / #F2EFE9 oscuro, valores ya
del sistema) con texto 12,54:1 y 14,77:1 y enlaces #FDBA74 a 7,95:1
y 10,05:1. Auditoría del resto en oscuro: tarjetas camino, documento
borrador, desplegables, principios, pasos y números corregidos donde
heredaban texto oscuro sobre superficie oscura. Ratios en
`CONTRAST.md` y test de regresión del pie en ambos modos.

## Cambios v0.6.2 → v0.6.3 (ejemplo sin falsa inseguridad, 2026-12-30)

Óscar probó el ejemplo de Hacienda y el semáforo rojo decía «Hay
riesgo o no tenemos un borrador seguro»: parecía duda de la
herramienta sobre su propio ejemplo. Ahora el rojo distingue carta
seria de herramienta insegura: «Esta carta es seria: busca ayuda
presencial», con el motivo real (un apremio es cobro forzoso y puede
acabar en embargo). La falta de borrador seguro se explica después,
en su bloque, como decisión prudente. El resultado del ejemplo lleva
etiqueta visible «Esto es un ejemplo de prueba» y título «Este
ejemplo, en palabras sencillas». Título del resultado con token
primario AA en claro (9,64:1) y oscuro (6,84:1), antes rojo oscuro
heredado a 1,27:1 en oscuro. Barra de pasos en rejilla de tres
columnas: cabe en 390px y con letra grande, sin recorte lateral.
357 comprobaciones.


## Cambios v0.6.3 → v0.6.4 (ficha para llevar, 2026-12-30)

Botón «Llévate tu carta explicada» en el resultado: genera en el
dispositivo una ficha de orientación ciudadana para imprimir o guardar
como PDF con la impresión del navegador. Solo se imprime la ficha.
Seis secciones fijas (qué significa, qué piden, qué hacer ahora, plazo,
qué verificar y dónde comprobarlo), fecha y versión, y pie orientativo.
Por defecto no incluye el texto original, nombres, DNI ni importes.
Si viene del ejemplo, se etiqueta como ejemplo de prueba. Sin sello de
caso resuelto ni puntuación de fiabilidad. 362 comprobaciones.

## Cambios v0.6.4 → v0.6.5 (ficha redonda, 2026-12-30)

Impresión nativa confirmada: `@media print` en `assets/estilo.css` y
`window.print()`, sin librerías de PDF. A4 con márgenes de 18×16 mm;
en papel solo sale la ficha, sin botones ni navegación. Bloque de
contexto mínimo arriba: organismo remitente, fecha de la carta (solo
si consta como fecha del documento, nunca deducida de notificación,
nacimiento o plazo) y «Catálogo consultado: v0.6.5 · Ficha generada:
fecha», sin hash para el ciudadano. Lo que no consta se dice con texto
adaptado a cada campo (plazo, organismo, fecha, enlace oficial): nunca
en blanco ni rellenado por deducción. Enlace oficial solo si consta en
el texto y es de dominio oficial, sin parámetros del caso.
366 comprobaciones.


## Cambios v0.6.5 → v0.6.6 (sin manual: guía integrada, 2026-12-30)

Decisión de Óscar: nada de manual de usuario. Si una herramienta
pensada para quitar miedo necesita manual, la interfaz no está
terminada. En su lugar, auditoría de comprensión: una frase clara
encima de donde hay que tocar en cada paso (poner la carta, leer el
resultado, elegir acción, preparar escrito y buscar ayudas), sin
salir de pantalla. Botones renombrados para decir la acción sin
explicación: «Pegar desde el portapapeles», «Ocultar mis datos
personales», «Borrar mi carta y lo guardado», «Imprimir mi carta
explicada», «Copiar resumen sin datos personales», «Ver ayudas para
comprobar» y «Guardar recordatorio del plazo». El ejemplo queda
junto al botón principal como «Ver un ejemplo explicado al momento»
y enseña el resultado a un clic. Tarjeta única discreta «Cómo
funciona esto», máximo tres pasos visuales, para familiares,
trabajadores sociales y asociaciones, con qué hace y qué no hace.
Privacidad por modalidad, sin frase absoluta: en modo básico la
carta se lee en el dispositivo y no se envía a ninguna IA; la IA
externa opcional sí envía si se activa; el alojamiento registra la
visita. Hoja suelta A4 para asociaciones y centros de mayores en
`hoja-asociaciones.html` (imprimible, QR generado en local) y PDF
local `hoja-asociaciones.pdf`, con tres pasos, enlace, límites y
contacto. Sin página `manual.html`. 373 comprobaciones.


## Cambios v0.6.6 → v0.6.7 (secuencia y copia única, 2026-12-30)

Ejemplo anclado en la entrada, encima del campo, con etiqueta
literal «Probar con una carta de ejemplo», visible sin buscarlo y
sin enlaces secundarios: rellena el modelo, dispara input/change y
explica por el mismo flujo que la entrada manual en el mismo gesto.
Verbos por etapa: «Explicar mi carta» (deshabilitado hasta pegar un
párrafo válido), «Preparar ficha A4» e «Imprimir o guardar PDF»
(desactivados en la entrada y, en el resultado, imprimir solo se
activa tras preparar y ver la vista previa; nadie imprime antes de
ver la explicación). Privacidad junto al modo activo, en entrada y
en avanzadas, que cambia al cambiar de modo y coincide literalmente
con la ficha A4, sin absolutos. Copia única: «Ver el ejemplo
explicado», «Explicar con este modo», «Imprimir o guardar el
borrador», «Borrar mi carta y lo guardado» en entrada y resultado,
«Escuchar explicación» con «Escuchar despacio» como opción, y
distintivo discreto «Ejemplo ficticio cargado» frente a carta propia
sin cambiar el verbo. Aria-label/title sin nombres viejos.
Chequeo preventivo iPhone Safari con tests estáticos: ejemplo con
eventos y mismo flujo, `@media print` sin overflow/max-height/
sticky/fixed/transiciones en ficha o ancestros, y `window.print()`
directo con la ficha ya poblada, sin timeout largo ni modales.
381 comprobaciones.

## Cambios v0.6.7 → v0.6.8 (confianza y entrada limpia, 2026-12-31)

Auditoría como cliente exigente y de fricción de entrada aplicadas:
resultado con dos bloques, «Lo que dice tu carta» (detectado, con
anti-vacío) y «Lo que entendemos» (interpretación orientativa), y
salida clara si no se interpreta con seguridad. Entrada limpia:
ejemplo, campo y «Explicar mi carta» protagonistas, fragmento antes
del aviso de datos, privacidad breve por modalidad junto al campo
con enlace a la completa, «Ocultar mis datos personales» visible y
ficha/imprimir solo en el resultado como «Llevarme la explicación
impresa». Frase de cobertura antes del formulario. Sección
«Quién está detrás de Burocracia Cero» con autoría y responsabilidad
editorial, sin atención personalizada. Fecha de última comprobación
muy visible en cada ayuda. 386 comprobaciones.

## Cambios v0.6.8 → v0.6.9 (SEO técnico y papel, 2026-12-31)

Tercera auditoría externa aplicada en lo que faltaba: canonical
absoluto en páginas públicas, `robots.txt`, `sitemap.xml` y
Schema.org WebApplication honesto (gratuita, sin valoraciones ni
usuarios inventados), con títulos y descripciones únicos por
página. Ayuda discreta para cartas en papel junto al campo
(Texto en vivo en iPhone, Google Lens en Android, sin prometer
OCR propio). Zona técnica renombrada a «Opciones avanzadas» y
movida al final, con el modo básico recomendado por delante.
Accesibilidad compacta visible (letra grande, contraste,
escuchar) sin competir con la tarea. Sin dominio propio, sin
analítica y sin páginas SEO por problema: decisión de Óscar y
medio plazo. 391 comprobaciones.

## Cambios v0.6.9 → v0.6.10 (ejemplo visible y scroll estable, 2026-12-31)

Prueba de Óscar en iPhone: «Probar con una carta de ejemplo» ya no
explica automáticamente ni salta al resultado. Carga el texto, muestra
el distintivo de ejemplo ficticio y aterriza en el campo para leerlo;
explicar es el siguiente toque. «Ver el ejemplo explicado» sigue siendo
la acción separada que explica directamente. Enlaces internos y botones
usan un solo desplazamiento por acción (`desplazarA`), sin sumar salto
nativo, `scrollIntoView` y `focus()`: respeta `prefers-reduced-motion`,
enfoca con `preventScroll` y deja hueco para la barra de pasos fija con
`scroll-padding-top`/`scroll-margin-top`. Tras explicar, aterrizaje
estable en el título del resultado. 396 comprobaciones.


## Cambios v0.6.10 → v0.7.0 (primera pantalla sin cartelera, 2026-12-31)

Óscar probó en iPhone y seguía viendo mucho cartel y mucho lío. Primera
pantalla radical: nombre pequeño, titular, una frase, ejemplo discreto,
campo, botón grande «Explicar mi carta» y una línea de orientación y
privacidad. Fuera barra de pasos, tarjeta, casos, ayudas, escritos,
principios y controles secundarios de la primera vista: todo plegado
debajo con títulos claros en llano («Ayudas que podrías pedir»,
«Preparar un borrador», «Privacidad y límites», «Opciones avanzadas»)
y frase de para qué sirve al abrir. Plegable no escondido. Lenguaje
muy amigable para quien no sabe informática: «pegar un trozo», «tu
carta se lee en tu móvil», «Guardar en mi móvil». Resultado limpio:
qué dice / qué entendemos / qué hacer / plazo, una acción principal y
secundarias plegadas. 402 comprobaciones.
