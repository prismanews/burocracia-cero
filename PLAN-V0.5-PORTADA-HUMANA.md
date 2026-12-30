# Burocracia Cero v0.5 — Plan de portada humana

**Fecha:** 2026-12-30  
**Estado:** implementado como v0.5.0 el 2026-12-30 por decisión de Óscar («Haz la v0.5 humana»). Pendiente su prueba en iPhone y su juicio de compartibilidad; sin anunciar.  
**Idea rectora:** que parezca alguien que te ayuda a entender una carta, no una aplicación informática.

> No diseñamos para que una persona aprenda a usar Burocracia Cero. Diseñamos Burocracia Cero para que pueda usarlo sin aprender nada nuevo.

> La complejidad se queda dentro; la tranquilidad se ofrece fuera. No se quita rigor al proyecto: se deja de mostrarle al ciudadano toda la complejidad que necesitamos para garantizar ese rigor.

**Regla de diseño v0.5:** una persona que nunca ha utilizado la herramienta debe poder empezar a entender su carta sin leer instrucciones, sin conocer términos informáticos y sin tener miedo a equivocarse. La carta manda, no el menú.

## 1. Diagnóstico honesto de la portada actual (v0.4.4)

La base ya es buena y no hay que tirarla: titular humano («¿Te ha llegado una carta que no entiendes?»), «Respira. Vamos por partes», botón «Pegar mi carta», ejemplo antes/después, tres caminos, recorrido guiado, funciones de IA ya plegadas en «Funciones avanzadas» y plantillas presentadas como borradores.

El problema no es el tono de cada pieza: es **la suma**. Antes de llegar a pegar la carta, una persona preocupada se encuentra, en este orden:

1. Hero con dos notas seguidas sobre IA, reglas y privacidad.
2. Barra de accesibilidad con cuatro botones.
3. Navegación de cuatro enlaces.
4. Sección «Tres caminos» completa.
5. Ejemplo antes/después con seis casos frecuentes.
6. Aviso jurídico desplegable.
7. Recién entonces, el traductor.

Cada bloque defiende su sitio por separado; juntos producen la sensación de «esto es para gente que sabe». La v0.5 no añade funciones: **resta decisiones y reordena**.

## 2. Qué debe sentir la persona en 3 segundos

- «Aquí puedo poner mi carta».
- «No tengo que saber informática».
- «No me van a hacer sentir tonto».
- «Me van a explicar qué significa».
- «Voy a saber qué puedo hacer después».

Si la primera pantalla no comunica eso sin leer letra pequeña, la v0.5 no ha cumplido.

## 3. Primera pantalla propuesta (móvil primero)

Orden exacto, sin competir elementos:

```text
BUROCRACIA CERO

¿Has recibido una carta
que no entiendes?

Te ayudamos a comprender qué significa,
qué te están pidiendo y qué pasos puedes dar.

[ Vamos a entender tu carta ]      <- único botón principal

No necesitas saber de informática.
Puedes empezar sin enviar tu documento
a una inteligencia artificial.

Ver un ejemplo sin usar mi carta   <- enlace discreto
```

Reglas de esta pantalla:

- **Un solo botón principal.** «Ver un ejemplo» baja a enlace secundario; no compite en tamaño ni color.
- Fuera de la primera pantalla: notas sobre IA/reglas, chips de características, barra de cuatro botones, navegación de módulos y dibujo si empuja el botón fuera de la vista en móvil.
- La frase de privacidad de entrada es una sola y en lenguaje llano: «Puedes empezar sin enviar tu documento a una inteligencia artificial». El detalle honesto (alojamiento, BYOK, IA local) sigue existiendo, pero en su sección, no como peaje de entrada.
- Tipografía cómoda por defecto: nadie debería necesitar encontrar el A+ para leer la portada. El A+ y el contraste siguen disponibles, pero como ayuda discreta, no como barra protagonista.
- Un único acento sobrio reservado a lo urgente (plazos y avisos importantes). Nada de estética de hacker ni de oficina gris: papel limpio, bordes suaves.

## 4. Los tres caminos, con protagonista absoluto

Se mantienen los tres caminos, pero dejan de ser una sección que bloquea la entrada:

1. **Quiero entender una carta.** ← protagonista; es el botón principal y el primer contenido.
2. Quiero preparar una respuesta.
3. Quiero saber qué ayuda puedo solicitar.

Los caminos 2 y 3 aparecen **después** del recorrido de la carta (o como enlaces tranquilos al final de la primera pantalla), con el mismo lenguaje de persona, no de módulo: nada de «1 · 2 · 3» como si fuera un temario, nada de «catálogo piloto» en la puerta.

## 5. Recorrido «Entender una carta» en tres pasos visibles

La persona no se enfrenta a un formulario: se le acompaña.

**Paso 1 — Pon aquí el texto de tu carta**
- Recuadro claro y grande.
- «Puedes copiar un fragmento. No hace falta que pongas toda la carta».
- Ejemplo dentro del recuadro: «Se le requiere para que aporte la documentación…».
- Aviso breve y humano, sin tecnicismos: no hacen falta contraseñas, códigos ni datos bancarios.
- La fecha de notificación sigue opcional y plegada («¿Cuándo te llegó? Solo si quieres estimar el plazo»).

**Paso 2 — Pulsa para entenderla**
- Botón único con verbo humano: **«Explícame esta carta»** (sustituye a «Traducir a español claro», que suena a herramienta).
- «Borrar todo» visible y cerca, pensado para quien usa el móvil en un autobús o una sala de espera. Borra de verdad todo, como ya hace v0.4.4.
- El ejemplo se ofrece como «Probar con una carta de ejemplo», sin miedo y sin usar datos propios.

**Paso 3 — Lee la explicación**
Estructura fija, bloques cortos, en este orden:

1. **En pocas palabras** — qué significa la carta, en una frase. (En la interfaz pública, «en palabras sencillas» antes que «en cristiano»: igual de cercano y más universal.)
2. **Qué te están pidiendo** — con palabras sencillas.
3. **¿Hay un plazo?** — destacado solo si la carta lo menciona; nunca inventado, y **nunca afirmar que algo «no corre prisa» si no podemos verificarlo**: nada de clasificación automática de urgencia que genere falsa tranquilidad. Los estados posibles se dicen así, tal cual:
   - «La carta indica este plazo» (con el plazo tal como aparece en la carta).
   - «No hemos encontrado un plazo claro».
   - «Conviene comprobarlo cuanto antes».
   
   Si hay fecha, «Guardar recordatorio» (.ics) en un clic. El calendario es **una ayuda, no una decisión jurídica**: el plazo se muestra con su fuente (la propia carta) y se advierte si el cálculo de días hábiles, los festivos o la fecha de notificación no están confirmados.
4. **Qué puedes hacer ahora** — pasos concretos, marcables.
5. **Qué conviene comprobar** — lo que no podemos asegurar, dicho sin jerga.
6. **Dónde comprobarlo** — enlace oficial claro y aviso sencillo: «Esto es una orientación, no asesoría legal».

Acciones humanas al final del resultado, con esas etiquetas: **Copiar resumen**, **Escuchar en voz alta**, **Guardar recordatorio**, **Borrar todo**. Compartir por WhatsApp sigue compartiendo solo la herramienta, nunca la carta ni el resumen.

Criterio de calidad del paso 3: si una persona tiene que releer la explicación tres veces, todavía no está conseguida.

## 6. Lo técnico, detrás de una puerta discreta

- BYOK, IA local/WebLLM, modos, claves y descargas de terceros: todo tras un único enlace discreto **«Opciones avanzadas (opcional)»**, al final del recorrido. Ya están plegados en v0.4.4; en v0.5 además dejan de aparecer en textos de portada.
- Lenguaje de estado en llano, pero preciso: **«Información revisada»**, **«Información pendiente de revisión»** y **«Consulta la fuente oficial»** en superficie. No se pone «Revisado» a secas si solo ha habido revisión editorial y no jurídica: la confianza es uno de los activos principales del proyecto y el sello no debe prometer más de lo comprobado. `PENDIENTE_REVISION`, `historial[]`, esquemas y validadores viven en la documentación y el código, no en la cara de la persona.
- La trazabilidad no se pierde: fuente oficial, fecha de comprobación y próxima revisión siguen visibles en cada ayuda, pero redactadas como las leería un vecino («Comprobado el 30/12/2026 en la web oficial»), no como campos de base de datos.
- Principio rector intacto y visible donde importa (antes de activar IA), no en la puerta: la IA explica, nunca inventa derechos ni plazos ni sustituye la fuente oficial.

## 7. Qué se mueve, qué se queda, qué no se toca

| Elemento v0.4.4 | v0.5 |
|---|---|
| Titular + «Respira. Vamos por partes» | Se queda; es lo mejor de la portada |
| Botones «Pegar mi carta» / «Ver un ejemplo» al mismo nivel | Un principal («Vamos a entender tu carta»); ejemplo como enlace |
| Dos notas hero sobre IA y privacidad | Una frase llana; detalle a su sección |
| Chips Gratis/Sin cuenta/Letra grande/Escuchar | Fuera de la primera pantalla |
| Barra de accesibilidad de 4 botones | Ayuda discreta; lectura cómoda por defecto |
| Navegación de módulos | Fuera de la entrada; caminos 2 y 3 tras el recorrido |
| «Tres caminos» como sección previa | Camino 1 protagonista; 2 y 3 después |
| Antes/después + 6 casos frecuentes | Se queda, pero después de la entrada; casos como ejemplos reconocibles (multa/apremio, ayuda/bono, requerimiento) |
| Aviso jurídico desplegable antes del traductor | Aviso sencillo junto al resultado y en su sección; no como peaje |
| «Traducir a español claro» | «Explícame esta carta» |
| Funciones avanzadas plegadas | «Opciones avanzadas (opcional)», al final |
| Seis plantillas en revisión jurídica | **No se toca**: siguen borradores bloqueados, lenguaje llano «Información pendiente de revisión» |
| Reglas como vía principal, BYOK con `endpointSeguro()`, aviso de truncada | **No se toca**: cambia la superficie, no las fronteras |
| Ayudas con fuente/fecha/revisión | Se queda; redacción vecinal |

## 8. Orden de trabajo propuesto

1. **Solo la entrada**: primera pantalla + botón único + frase de privacidad llana. Algo visible y juzgable en el móvil el mismo día.
2. **Recorrido completo** «Entender una carta»: pasos 1–3 con la estructura de resultado de §5 y acciones humanas.
3. **Reordenar el resto**: caminos 2 y 3, ejemplo/casos, principios y privacidad detrás del recorrido; «Opciones avanzadas (opcional)» al final.
4. **Prueba con ojos nuevos**: guion iPhone ya preparado (`GUION-PRUEBAS-IPHONE.md`) más una prueba de comprensión: enseñar la primera pantalla 5 segundos a alguien que no la conozca y preguntar «¿qué harías aquí?». Si duda, se sigue restando. Y la prueba que más dice: darle la web a una persona sin conocimientos informáticos, pedirle que introduzca una carta y observar dónde se detiene, qué pregunta y qué le genera inseguridad. Eso dirá mucho más que una revisión estética hecha solo por técnicos.
5. Solo después, decidir anuncio/compartir. La compartibilidad la juzga Óscar en su móvil, como hasta ahora.

## 9. Criterios de aceptación v0.5

- En móvil, sin hacer scroll: titular, frase de ayuda, botón principal y frase «No necesitas saber de informática».
- Ninguna mención a BYOK, WebLLM, esquemas o revisiones técnicas antes del resultado.
- Del botón principal a la explicación: pegar → «Explícame esta carta» → bloques de §5, sin decisiones intermedias obligatorias.
- Resultado legible de una pasada: en pocas palabras / qué te piden / plazo si lo hay / qué hacer ahora / qué comprobar / dónde comprobarlo.
- «Borrar todo» visible y efectivo; compartir nunca incluye carta ni resumen.
- Plantillas siguen como borradores en revisión; ninguna promesa nueva de derechos, plazos o precisión.
- Ningún estado de urgencia afirma «no corre prisa» sin verificación; plazo solo en los tres estados de §5, y el recordatorio .ics advierte si días hábiles, festivos o notificación no están confirmados.
- Ningún sello dice «Revisado» a secas tras revisión solo editorial: «Información revisada» / «Información pendiente de revisión» / «Consulta la fuente oficial».
- Pruebas existentes en verde y acta iPhone sin regresiones (voz, portapapeles, WhatsApp, .ics).

## 10. Decisiones que son de Óscar

- ¿Botón principal «Vamos a entender tu carta» o mantener «Pegar mi carta»?
- ¿El dibujo de la carta se queda si no empuja el botón en móvil, o fuera?
- ¿Caminos 2 y 3 visibles al final de la primera pantalla como enlaces tranquilos, o solo tras el recorrido?
- Licencia y contacto siguen pendientes de su decisión; la v0.5 no los inventa.
- Imagen para compartir: subida por Óscar como `image.png` a la raíz del repo; la meta apunta a `image.png` (copia local de origen `og.png`).
