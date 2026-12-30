# Burocracia Cero — Lista de cierre pre-beta

Fecha: 2026-12-30. Estado: beta pública ciudadana en
https://prismanews.github.io/burocracia-cero/ (repo
`prismanews/burocracia-cero`). No anunciar como producto terminado ni
como herramienta jurídica cerrada.

## Hecho en esta pasada

- [x] Pie coherente: «Beta pública ciudadana v0.4.4», fuera «sin publicar».
- [x] Privacidad matizada: en modo por reglas la carta no sale del
  dispositivo; solo se envía si se activa BYOK, y el proveedor
  configurado se nombra: Groq (`api.groq.com`). Clave de otro
  proveedor no sirve, y se dice.
- [x] Fuera la frase «la garantiza que el código es abierto»: el código
  publicado permite revisar, no garantiza privacidad.
- [x] Promesas rebajadas: «qué plazo menciona», fuera «en 10 segundos»,
  «plantillas revisables» en vez de «abiertas».
- [x] Ayudas: fecha de comprobación y próxima revisión visibles en la
  tarjeta pública; catálogo presentado como piloto de tres ayudas.
- [x] Enlace al repositorio en el pie.
- [x] «Borrar todo» borra todo: carta, fecha, clave BYOK, modo IA,
  campos de plantilla, borrador y buscador.
- [x] «Escuchar presentación» hasta que hay explicación; entonces
  «Escuchar explicación».
- [x] Casos frecuentes accionables: multa/fianza/vuelo abren su
  plantilla, Hacienda carga el ejemplo, SEPE lleva al traductor,
  bono social busca en ayudas.
- [x] Buscador de ayudas: busca también en id, categoría, organismo,
  canal y requisitos («IMV» encuentra el Ingreso Mínimo Vital);
  Enter ejecuta la búsqueda.
- [x] Selector de escrito sin preselección: «Elige un escrito».
- [x] SVG decorativo oculto a tecnología de asistencia; aviso
  `<noscript>`; más `scroll-margin` para la barra accesible fija.
- [x] Pruebas: 281 comprobaciones, 32 de render, esquema-v043 OK;
  editorial sigue bloqueando las 6 plantillas (esperado).

## Pendiente de Óscar (no inventar)

- [ ] Licencia de reutilización del código: el repo es público sin
  licencia, eso no concede permisos. Decidir licencia o dejarlo así
  a sabiendas. La web ya avisa de que está pendiente.
- [ ] Contacto/responsable visible: correo o canal que Óscar elija.
  Sin inventar ninguno.
- [x] Imagen para compartir subida por Óscar a la raíz del repo
  como `image.png` (binario; el conector no puede) y meta
  `og:image`/`twitter:image` apuntando a ella. Copia local de
  origen: `og.png`.
- [ ] Juzgar la web en su móvil: ¿compartible ya como beta?
- [ ] Revisión jurídica profesional de las 6 plantillas (fase B):
  sin ella siguen borradores bloqueados.
- [ ] Prueba en iPhone: voz, portapapeles, WhatsApp, `.ics`, BYOK e
  IA local.
- [ ] Reverificación de ayudas antes del 2027-01-26 (pasada temprana
  del bono social a comienzos de enero).

## Antes de anunciar en redes

1. `image.png` subido (hecho) y vista previa comprobada en WhatsApp.
2. Licencia y contacto decididos por Óscar, o anuncio que no prometa
   código abierto reutilizable.
3. Texto de anuncio como beta ciudadana piloto (tres ayudas), no
   buscador general de España ni herramienta jurídica.
