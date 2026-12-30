# Guion de pruebas manuales en iPhone — Burocracia Cero v0.5.5

Guion de solo lectura y observación para probar la web publicada
(<https://prismanews.github.io/burocracia-cero/>) en iPhone con Safari,
preferiblemente en pestaña privada para aislar la caché y no dejar datos
pegados. No modifica el repositorio ni altera el bloqueo jurídico de las
seis plantillas.

Objetivo: verificar el comportamiento real en iOS frente a las fronteras
de v0.5.5 — reglas como vía principal, privacidad honesta,
`endpointSeguro()` en `assets/provider.js` y propagación de
`truncada`/`finishReason` con aviso visible en `assets/app.js`.

## Preparación previa (sin datos reales)

- **Texto sintético único:** una carta ficticia sin DNI, IBAN, teléfono ni
  número de expediente real (por ejemplo, una providencia de apremio o un
  requerimiento genérico de prueba).
- **Entorno:** iPhone con iOS actualizado, Safari en pestaña privada,
  sonido activado y, para BYOK, una clave de prueba revocable o de
  presupuesto mínimo. El proveedor BYOK actual es Groq
  (`api.groq.com`); una clave de otro proveedor debe dar error claro.
- **Registro:** anotar en cada bloque **OK**, **FALLO** o **PARCIAL**, la
  versión/fecha visible en el pie (beta pública ciudadana v0.5.5,
  30/12/2026) y cualquier mensaje de error, sin copiar secretos.

## Matriz de pruebas

| Bloque | Acción en Safari (iPhone) | Qué comprobar | Criterio de fallo / alerta |
| --- | --- | --- | --- |
| 1. Portapapeles | Copiar el texto sintético; pulsar «Vamos a entender tu carta», explicar una carta de prueba (debe pasar a Paso 2 de 2 sin scroll largo) y después «Borrar texto y resultado» confirmando. | El texto entra limpio, sin saltos rotos. «Borrar todo» limpia carta, fecha, clave BYOK, modo IA, campos de plantilla, borrador y buscador, sin rastro visible. | Queda texto tras borrar, o el pegado/teclado se bloquea en iOS. |
| 2. Voz (TTS) | Pulsar «Explícame esta carta» y después «Escuchar». | Locución en español; letra grande o contraste alto no cortan ni desincronizan el control. | Silencio prolongado sin aviso, caída de pestaña o bloqueo de la interfaz. |
| 3. WhatsApp | Pulsar «Compartir por WhatsApp» tras traducir la carta de prueba. | Se abre la hoja/app con texto genérico de la herramienta, sin el cuerpo de la carta ni el resumen. | El mensaje incluye texto pegado o la interpretación de la carta. |
| 4. Calendario (.ics) | Introducir fecha de notificación de prueba y generar/descargar el `.ics`. | iOS ofrece vista previa o guardar el evento, con aviso orientativo (sin festivos) y respeto del día siguiente o de la ambigüedad de modalidad. | Descarga corrupta, fecha invertida o ausencia de advertencia de cómputo. |
| 5. BYOK | Elegir modo BYOK; probar primero endpoints inválidos (`http://`, `localhost`, IP literal) y luego el válido con clave de prueba. | Rechaza endpoints no HTTPS o no públicos sin volcar el cuerpo de error; la clave no persiste tras cerrar la pestaña; si la respuesta se corta (`finish_reason: "length"`), aparece el aviso visible de respuesta truncada. | Acepta `http://` o IP, expone clave o cuerpo bruto, u oculta el truncamiento como explicación cerrada. |
| 6. WebLLM (IA local) | Activar «IA local en tu navegador» y aceptar la descarga explícita. | Advierte de la descarga de terceros (esm.run/CDN) y de la caché; la salida se mantiene como borrador asistido sin pisar plazos ni importes del motor por reglas. | Descarga silenciosa sin aviso o sobrescritura del cómputo por reglas. |
| 7. Casos frecuentes y ayudas | Pulsar «Una multa», «El bono social» y buscar «IMV» en ayudas, también con Enter. | Multa abre su plantilla; bono social busca en ayudas; «IMV» encuentra el Ingreso Mínimo Vital; las tarjetas muestran fecha de comprobación y próxima revisión. | Botones sin acción, búsqueda sin resultados o fechas ausentes. |
| 8. Respuesta sugerida y plantillas | Explicar un requerimiento de prueba y pulsar «Preparar este borrador»; explicar después el ejemplo de apremio. Abrir también el selector sin venir de una carta. | El requerimiento propone su borrador ya elegido, con los datos claros rellenados y sello de pendiente de revisión; el apremio no sugiere ningún escrito al azar; sin carta previa, el selector empieza en «Elige un escrito». | Hay que adivinar el tipo, se sugiere un escrito que no encaja o se presenta como modelo validado. |

## Cierre de sesión y trazabilidad

- **Limpieza:** cerrar la pestaña privada, revocar o rotar la clave BYOK
  si era de prueba y comprobar que no queda ninguna captura con datos
  sensibles.
- **Reporte de hallazgos:** separar fallo de UX/iOS (Safari, hoja de
  compartir, `.ics`), deriva de seguridad/BYOK (endpoint, truncada,
  exposición de clave o cuerpo de error) y observación editorial, sin
  tocar `estadoRevision` ni `revisor` de las seis plantillas.
- **Dictamen:** la beta no se anuncia hasta completar este guion en el
  iPhone de Óscar y juzgar la web compartible en móvil.

## Plantilla de acta (copiar y rellenar)

```markdown
# Acta de pruebas manuales — iPhone (v0.5.5)

Fecha / hora: YYYY-MM-DD HH:MM
Origen probado: https://prismanews.github.io/burocracia-cero/
Pie visible: beta pública ciudadana v0.5.5 (30/12/2026)
Dispositivo / navegador: iPhone · iOS X.Y · Safari (pestaña privada: sí/no)
Persona revisora: <rol o inicial>
Datos de prueba: texto sintético sin DNI, IBAN, teléfono ni expediente real.

| Bloque | Estado (OK / PARCIAL / FALLO) | Evidencia / observación clave | ¿Afecta a cierre v0.5.5? |
| --- | --- | --- | --- |
| Portapapeles |  | Pegado limpio; «Borrar todo» vacía la vista sin rastro. |  |
| Voz (TTS) |  | Locución activa; sin corte con letra grande o contraste alto. |  |
| WhatsApp |  | Comparte enlace genérico; no incluye carta ni resumen. |  |
| Calendario (.ics) |  | Evento válido con aviso orientativo (sin festivos). |  |
| BYOK |  | Rechaza no-HTTPS/IP; sin clave persistente; aviso de truncada/finishReason. |  |
| WebLLM (esm.run) |  | Aviso previo de descarga/caché; no pisa reglas de plazos/importes. |  |
| Casos frecuentes y ayudas |  | Botones accionables; «IMV» y Enter funcionan; fechas visibles. |  |
| Respuesta sugerida |  | Tipo ya elegido si encaja; sin sugerencia al azar si no; borrador pendiente de revisión jurídica. |  |

Hallazgos agrupados: <UX/iOS · seguridad/BYOK · editorial/copy>
Fronteras intactas: sin cambios en datos/datos.js, sin tocar
estadoRevision/revisor de las seis plantillas y sin publicar ni modificar
el repositorio sin autorización expresa.
Acción pendiente: <ninguna / registrar incidencia en frente correspondiente>
```
