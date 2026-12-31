# Burocracia Cero — dónde estamos y por dónde seguimos

Actualizado: 31/12/2026. Versión: v0.7.12 (toda impresión limpia: solo el documento y una hoja; ficha, borrador, genérico, mapa y hoja de asociaciones).

## En una frase

La web está publicada y funciona como beta pública discreta; no está anunciada
en redes y no hace falta tocar nada más hoy.

- Web: https://prismanews.github.io/burocracia-cero/
- Repositorio: https://github.com/prismanews/burocracia-cero (rama `main`)

## Qué está hecho

- v0.5.0 humana (30/12/2026): portada tranquila con un solo botón, resultado en bloques y plazo sin falsa calma.
- v0.5.1 (30/12/2026): dos pantallas (Paso 1 de 2 pon tu carta → Paso 2 de 2 lee y actúa), resultado compacto con plazo siempre visible, borrar separado con confirmación y secciones secundarias plegadas, tras la prueba de Óscar en el móvil. Traductor por reglas y plazos orientativos, sin cambios de fondo.
- v0.5.2 (30/12/2026): una sola escala de tamaños de letra (sin saltos raros; «Letra más grande» escala todo) y «Ver un ejemplo» lleva al ejemplo, no a otro sitio.
- v0.5.3 (30/12/2026): respuesta sugerida automática. Al explicar la carta ya no hay que elegir el tipo de escrito: si encaja con un borrador, viene elegido («Preparar este borrador», con los datos claros rellenados); si no encaja con seguridad (como el apremio del ejemplo), se dice y no se hace elegir uno al azar.
- v0.5.6 (30/12/2026): campo primero. Título, una frase y la caja para pegar la carta, sin portada que compita; aviso legal y de privacidad junto al campo; lo técnico plegado en «¿Cómo funciona por dentro?» con las siglas explicadas; ejemplo después del primer paso; cierre «¿Y ahora qué hago?» con acciones concretas; botón «Parar voz».
- v0.5.6 (30/12/2026): sobrio con un golpe visual. Papel cálido, verde botella en títulos, botón principal naranja teja con texto oscuro (AA), sello «0» junto a la marca y tipografía del sistema sin descargar fuentes de terceros. Fraunces/Atkinson autoalojadas quedan como mejora si Óscar sube los woff2.
- v0.5.6 (30/12/2026): tokens de diseño exactos con ratios AA documentados, modo oscuro verificado y plantillas de iteración/checklist en `PROMPTS-ITERACION.md`.
- v0.6.0 (30/12/2026): bloques 1–5 de uso real; 349 comprobaciones; tipos futuros solo estructura pendiente de revisión en `TIPOS-CARTA.md`; prueba con 5–10 personas reales pendiente.
- v0.7.3 (31/12/2026): nuevo tipo recibo/tasa local (12 tipos) tras prueba real de Óscar con foto de un recibo; organismo desde «ORGANISMO: X» y membrete Diputación/Ayuntamiento/Patronato, concepto, importe principal y plazo de pago con fechas; explicación en llano con domiciliación y recargos sin cifra inventada; texto largo sin clasificar ya no dice «con tan poco texto»; 414 comprobaciones.
- v0.7.12 (31/12/2026): Óscar amplió: limpiar TODOS los documentos e impresiones, solo el documento, una página y bonito. Imprimir genérico sin cabecera/pie/plegables/botones/entrada (título y resultado 11pt), mapa sin línea de volver, hoja de asociaciones a una hoja (12.5pt, QR 150px) y `beforeprint` sin abrir secciones. 434 comprobaciones.
- v0.7.11 (31/12/2026): Óscar imprimió el borrador de respuesta y salieron las secciones plegables. Mismo mecanismo que la ficha: contenedor `#borrador-imprimible` fuera de `main`, clase `imprimir-borrador`, solo el borrador en papel, 11pt/1.4 y una hoja si cabe. 431 comprobaciones.
- v0.7.10 (31/12/2026): Óscar imprimió la ficha y dos folios es excesivo. `@media print` compacta a una hoja A4: márgenes 12mm, cuerpo 11pt/1.35 mínimo legible para mayores, títulos 18/12.5pt, espaciados compactos. 429 comprobaciones.
- v0.7.9 (31/12/2026): Óscar probó el botón imprimir arriba y abajo; con el de abajo basta y el de arriba le imprimió las secciones plegables. Fuera el de arriba, un solo botón al final de la vista previa; `@media print` oculta todo salvo `#ficha-imprimible` (última palabra en CSS), reflujo antes de imprimir y `beforeprint` sin abrir escritos con la ficha. 428 comprobaciones.
- v0.7.8 (31/12/2026): Óscar notó que «Explicar mi carta» pedía dos toques. Causa: con datos personales detectados, el primer toque solo dejaba el aviso dentro de «Más opciones» cerrado, invisible. Ahora un toque explica y el aviso se ve arriba del resultado; estado de entrada fuera del desplegable. 426 comprobaciones.
- v0.7.7 (31/12/2026): fallos del recibo IBI de Óscar corregidos con caso sintético sin datos personales; vista previa justo debajo de «Llevarme la explicación impresa» y botón grande «Imprimir o guardar PDF» arriba y abajo, siempre activo. 424 comprobaciones.
- v0.7.6 (31/12/2026): foto con tope de 20 MB antes de decodificar y alternativas en el mensaje; Tesseract 5.1.1 fijado con SRI sha384 + crossOrigin (worker/core sin integrity posible desde la página); aviso visible si faltan BC_DATOS/BC_ESQUEMA/BC_VISTA/BC_RENDER; tests con fecha de referencia explícita y bloque asíncrono con catch y exitCode 1 (verificado forzando un fallo: sale 1); guía paso a paso regenerada con botones actuales y comillas limpias (tres ayudas comprobadas, verificado en datos); imágenes «¿Es fiable?» y textos de anuncio con privacidad por modalidad. Imágenes y PDF son binarios: quedan en local/ZIP, no suben por el conector de texto. 420 comprobaciones.
- v0.7.5 (31/12/2026): tras prueba de Óscar, fuera el botón intermedio «Leer la foto»: al hacer o elegir la foto la lectura empieza sola; aviso breve de descarga de unos 6 MB y foto sin salir del móvil junto a los botones, antes de elegir; progreso «Leyendo tu foto…» con porcentaje y «Parar»; texto editable con aviso de revisar como antes; 417 comprobaciones.
- v0.7.4 (31/12/2026): umbral de recibo/tasa bajado tras segunda foto real: organismo + concepto de tasa clasifica aunque la lectura no capture importe/plazo de la parte baja (se dice que no constan y dónde mirarlos); concepto + importe o plazo también; una palabra suelta sigue sin clasificar; 417 comprobaciones.
- v0.7.2 (31/12/2026): «Hacer una foto de la carta» y «Elegir una foto» junto al campo; OCR en el dispositivo con Tesseract.js cargado solo tras confirmar la descarga de unos 6 MB, foto sin salir del móvil, progreso y cancelar, texto editable con aviso de errores y nunca explicación automática; fallo calmado con guía Texto en vivo/Google Lens; 410 comprobaciones.
- v0.7.1 (31/12/2026): distintivo de ejemplo oculto al entrar, texto corto detecta importe/fecha y tono calmado.
- v0.7.0 (31/12/2026): primera pantalla radical sin cartelera (titular, ejemplo, campo, botón grande, una línea de confianza), sin barra de pasos; todo lo demás plegado debajo con títulos en llano y frase de para qué sirve; lenguaje muy amigable sin informática; resultado limpio con secundarias plegadas; 402 comprobaciones.
- v0.6.10 (31/12/2026): ejemplo principal solo carga y enseña el texto con distintivo, sin explicar ni saltar al resultado; «Ver el ejemplo explicado» separado; un solo scroll por acción en anclas/botones, reduced-motion, foco sin segundo salto, hueco para barra de pasos y aterrizaje estable en resultado; 396 comprobaciones.
- v0.6.9 (31/12/2026): SEO técnico básico (canonical, robots, sitemap, Schema WebApplication honesto), ayuda para cartas en papel, «Opciones avanzadas» al final y accesibilidad compacta visible; sin dominio propio ni analítica; 391 comprobaciones.
- v0.6.8 (31/12/2026): resultado dice/entendemos con anti-vacío y salida segura, entrada limpia sin ficha, frase de cobertura, quién está detrás y fecha de comprobación visible en ayudas; 386 comprobaciones.
- v0.6.7 (30/12/2026): ejemplo anclado encima del campo con etiqueta literal y mismo flujo manual, verbos por etapa con posteriores deshabilitados hasta explicación/vista previa, privacidad junto al modo activo coincidente con la ficha A4, copia única de botones, distintivo de ejemplo ficticio y chequeo preventivo iPhone Safari; 381 comprobaciones.
- v0.6.6 (30/12/2026): sin manual de usuario; guía integrada en el flujo, botones que dicen la acción, ejemplo explicado a un clic junto al botón principal, tarjeta «Cómo funciona esto» de tres pasos, privacidad por modalidad sin frase absoluta y hoja A4 para asociaciones con QR local (`hoja-asociaciones.html` y PDF local); 373 comprobaciones.
- v0.6.5 (30/12/2026): ficha con contexto mínimo (organismo, fecha de la carta si consta, catálogo y fecha de generación, sin hash), ausencia adaptada a cada campo, A4 con márgenes y papel sin botones ni navegación; 366 comprobaciones.
- v0.6.4 (30/12/2026): «Llévate tu carta explicada», ficha imprimible/PDF generada en local, sin texto original ni importes, seis secciones y solo la ficha en impresión; 362 comprobaciones.
- v0.6.3 (30/12/2026): semáforo rojo reencuadrado («Esta carta es seria: busca ayuda presencial», riesgo del apremio, no duda de la herramienta), ejemplo etiquetado «Esto es un ejemplo de prueba», título del resultado AA en oscuro y barra de pasos sin recorte en 390px/letra grande; 357 comprobaciones.
- v0.6.2 (30/12/2026): pie en oscuro corregido tras captura iPhone de Óscar; token `--color-on-primary-dark`, ratios AA en `CONTRAST.md`, auditoría de superficies oscuras y 352 comprobaciones.
- v0.6.1 (30/12/2026): contacto decidido por Óscar, ovalero@gmail.com, visible en pie y «Cómo contribuir» con mailto prudente; licencia decidida: código MIT (`LICENSE`) y textos CC BY-SA 4.0 (`LICENSE-TEXTOS.md`), sin validar plantillas. Portada estática verificada: servía v0.6.0 con «Guardar en este dispositivo» y «Limpiar mi carta» en HTML, sin «Paso 1 de 2»; «¿Y ahora qué hago?» vive en el resultado JS.
- v0.5.7 (30/12/2026): fuentes del sistema explicadas en el desplegable técnico, ratios claro/oscuro en `CONTRAST.md` enlazado desde la página, tests de compartir sin carta ni resumen, foco 3 px, aria-live y «Parar voz» con síntesis simulada; imagen para compartir regenerada y subida por Óscar como `image.png`, con la meta apuntando a ella.
- Seis plantillas de escritos, presentadas como **borradores** pendientes de
  revisión jurídica profesional. No son modelos validados.
- Tres ayudas verificadas el 30/12/2026: Ingreso Mínimo Vital, bono social
  eléctrico y Servicios Sociales de Fuenlabrada.
- IA opcional y separada: con clave propia (BYOK, proveedor Groq nombrado) o
  local en el navegador. Sin IA, la herramienta funciona igual.
- Correcciones pre-beta aplicadas y desplegadas el 30/12/2026: pie de beta,
  privacidad matizada, fechas de comprobación visibles, «Borrar todo» completo.
- Documentos de auditoría, guion de pruebas en iPhone y borradores de
  reverificación del bono social subidos al repositorio el 30/12/2026.
- Comprobado el 30/12/2026: los 28 archivos de texto del proyecto coinciden
  byte a byte (SHA-256) entre el ordenador y GitHub Pages. Validación
  estructural OK, 434 comprobaciones OK (v0.7.12), y el validador editorial bloquea
  exactamente las seis plantillas, como debe ser.

## Imagen para compartir

Hecho: Óscar subió la imagen a mano como `image.png` a la raíz del
repo (es binaria y la subida automática solo admite texto) y la meta
`og:image`/`twitter:image` apunta a
https://prismanews.github.io/burocracia-cero/image.png. La copia
local de origen se conserva como `og.png`.

## Por dónde seguimos, en orden

1. **Tú, cuando quieras:** probar la web en tu iPhone
   con el guion `GUION-PRUEBAS-IPHONE.md`: pegar una carta de prueba, escuchar
   la explicación, compartir por WhatsApp, guardar el plazo en el calendario.
   Con tu veredicto en el móvil se decide si ya es compartible.
2. **Hecho:** licencia (MIT + CC BY-SA 4.0) y contacto
   (ovalero@gmail.com) decididos por Óscar el 30/12/2026.
3. **4 de enero de 2027 (orientativo):** pasada temprana del bono social en la
   fuente de MITECO, por si cambian los descuentos temporales con el año nuevo.
   Borrador listo en `BORRADOR-PASADA-TEMPRANA-BONO-SOCIAL.md`.
4. **Antes del 26 de enero de 2027:** reverificación completa de las tres
   ayudas. Si alguna no se puede reverificar, sale del catálogo antes que
   prorrogar su fecha sin abrir la fuente.
5. **Cuando haya profesional:** revisión jurídica de las seis plantillas
   (fase B). Hasta entonces siguen como borradores bloqueados.
6. **Anuncio en redes:** solo cuando tú veas la beta compartible en el móvil.
   Nada se anuncia sin tu sí.

## Lo que no hay que hacer

- No presentar las plantillas como listas para presentar ni validadas.
- No prometer privacidad absoluta: con BYOK el texto sale hacia el proveedor
  de la clave; la IA local descarga código de terceros.
- No mover fechas de revisión de ayudas sin abrir la fuente oficial.
