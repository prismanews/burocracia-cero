# Contraste — Burocracia Cero v0.5.7

Ratios calculados con la fórmula WCAG (luminancia relativa) el
30/12/2026. AA texto normal: 4,5:1. AA elementos grandes y foco: 3:1.
Este archivo es la referencia única; `CONTRASTE-TOKENS.md` solo apunta
aquí para que no haya dos tablas que se desincronicen.

## Modo claro

| Combinación | Ratio | AA |
|---|---|---|
| texto #1A1A1A / fondo #FAF7F2 | 16,29:1 | Sí |
| texto / superficie #FFFFFF | 17,40:1 | Sí |
| muted #5A5A5A / fondo | 6,45:1 | Sí |
| muted / superficie | 6,90:1 | Sí |
| blanco / primary #1B4D3E | 9,64:1 | Sí |
| blanco / action #E4572E | 3,68:1 | **No (texto normal)** |
| blanco / action-dark #C2441F | 5,07:1 | Sí |
| primary / fondo | 9,02:1 | Sí |
| primary / superficie | 9,64:1 | Sí |
| action / fondo | 3,45:1 | Solo grande/foco |
| action / superficie | 3,68:1 | Solo grande/foco |
| success #2E7D32 / fondo | 4,80:1 | Sí |
| warning #B45309 / fondo | 4,70:1 | Sí |
| error #B91C1C / fondo | 6,05:1 | Sí |
| info #0F3D5C / fondo | 10,67:1 | Sí |
| success / superficie | 5,13:1 | Sí |
| warning / superficie | 5,02:1 | Sí |
| error / superficie | 6,47:1 | Sí |
| info / superficie | 11,40:1 | Sí |
| foco #E4572E / fondo | 3,45:1 | Sí (no textual, ≥3:1) |
| foco #E4572E / superficie | 3,68:1 | Sí (no textual, ≥3:1) |

**Desviación necesaria por AA:** el botón principal no usa blanco
sobre `--color-action` (3,68:1). Usa `--color-action-dark` #C2441F con
texto blanco (5,07:1). `--color-action` queda para el anillo de foco
y acentos grandes, donde 3,45:1 sobre fondo y 3,68:1 sobre superficie
superan el 3:1 exigido a elementos no textuales.

## Modo oscuro (prefers-color-scheme)

La paleta oscura exacta no llegó en el encargo transmitido; se derivó
de los tokens claros y se verificó igual. Si Óscar pasa la paleta
exacta, se sustituye y se recalcula. Ratios por combinación, no solo
«AA»:

| Combinación | Ratio | AA |
|---|---|---|
| texto #F2EFE9 / fondo #141816 | 15,61:1 | Sí |
| texto / superficie #1E2421 | 13,76:1 | Sí |
| muted #B8B2A7 / fondo | 8,50:1 | Sí |
| muted / superficie | 7,49:1 | Sí |
| blanco / primary oscuro botón #2E7D5B | 5,00:1 | Sí |
| blanco / action-dark #C2441F | 5,07:1 | Sí |
| primary texto #7FB69E / fondo | 7,75:1 | Sí |
| primary texto / superficie | 6,84:1 | Sí |
| action #F08A5D / fondo | 7,25:1 | Sí |
| action / superficie | 6,39:1 | Sí |
| success #81C784 / fondo | 8,90:1 | Sí |
| warning #FFB74D / fondo | 10,35:1 | Sí |
| error #EF9A9A / fondo | 8,33:1 | Sí |
| info #90CAF9 / fondo | 10,24:1 | Sí |
| success / superficie | 7,85:1 | Sí |
| warning / superficie | 9,13:1 | Sí |
| error / superficie | 7,34:1 | Sí |
| info / superficie | 9,03:1 | Sí |
| pie #FAF7F2 / primary-dark #0E2019 | 15,86:1 | Sí |
| foco #E4572E / fondo oscuro #141816 | 4,86:1 | Sí (no textual, ≥3:1) |
| foco #E4572E / superficie oscura #1E2421 | 4,29:1 | Sí (no textual, ≥3:1) |
| foco oscuro actual #F08A5D / fondo | 7,25:1 | Sí (no textual, ≥3:1) |
| foco oscuro actual / superficie | 6,39:1 | Sí (no textual, ≥3:1) |
| foco #E4572E / fondo #12110F | 5,12:1 | Sí (no textual, ≥3:1) |
| foco oscuro actual #F08A5D / fondo #12110F | 7,64:1 | Sí (no textual, ≥3:1) |
| botón acción #C2441F / superficie oscura | 3,11:1 | Sí (elemento grande, ≥3:1) |

El foco claro #E4572E ya cumpliría sobre oscuro (4,86:1 y 4,29:1);
el token oscuro actual #F08A5D lo supera con más margen (7,25:1 y
6,39:1), así que no hace falta ajustar ningún token de foco.

## Imagen para compartir (`image.png`, copia local de origen `og.png`)

| Combinación | Ratio | AA |
|---|---|---|
| título #1A1A1A / papel #FAF7F2 | 16,29:1 | Sí |
| apoyo #5A5A5A / papel | 6,45:1 | Sí |
| verde botella #1B4D3E / papel #FAF7F2 | 9,02:1 | Sí |
| teja oscuro #C2441F / papel | 4,75:1 | Sí |
| texto #1A1A1A / papel | 16,29:1 | Sí |

## Fuentes

Fraunces y Atkinson Hyperlegible están declaradas en los tokens con
fallback del sistema. Sin woff2 autoalojados la página usa las fuentes
ya instaladas en el dispositivo y **no descarga nada de Google ni de
terceros**, para no hacer peticiones externas. Cuando Óscar suba los
woff2 se añadirán autoalojadas con `font-display: swap` y fallback del
sistema.


## Pie v0.6.2 (fallo iPhone en oscuro, corregido)

El pie usaba `--color-bg` como color de texto; en oscuro ese token es
`#141816` sobre fondo `#0E2019` (1,06:1, ilegible). Ahora usa el token
`--color-on-primary-dark`.

| Combinación | Ratio |
|---|---:|
| texto pie claro #FAF7F2 / fondo pie #123529 | 12,54:1 |
| enlaces pie claro #FDBA74 / fondo pie #123529 | 7,95:1 |
| texto pie oscuro #F2EFE9 / fondo pie #0E2019 | 14,77:1 |
| enlaces pie oscuro #FDBA74 / fondo pie #0E2019 | 10,05:1 |

## Títulos v0.6.3 (captura iPhone, corregido)

El título «Tu carta, en palabras sencillas» heredaba `#5d2113` con
más especificidad que la regla de tokens: 1,27:1 sobre superficie
oscura. Ahora los títulos del resultado y similares usan
`--color-primary`.

| Combinación | Ratio |
|---|---:|
| título claro #1B4D3E / superficie #FFFFFF | 9,64:1 |
| título oscuro #7FB69E / superficie #1E2421 | 6,84:1 |
| etiqueta ejemplo texto claro #1A1A1A / superficie | 17,40:1 |
| etiqueta ejemplo texto oscuro #F2EFE9 / superficie | 13,76:1 |
