# Contraste de tokens — Burocracia Cero v0.5.6

Ratios calculados con la fórmula WCAG (luminancia relativa) el
30/12/2026. AA texto normal: 4,5:1. AA elementos grandes y foco: 3:1.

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
| action / fondo | 3,45:1 | Solo grande/foco |
| success #2E7D32 / fondo | 4,80:1 | Sí |
| warning #B45309 / fondo | 4,70:1 | Sí |
| error #B91C1C / fondo | 6,05:1 | Sí |
| info #0F3D5C / fondo | 10,67:1 | Sí |
| success / superficie | 5,13:1 | Sí |
| warning / superficie | 5,02:1 | Sí |
| error / superficie | 6,47:1 | Sí |
| info / superficie | 11,40:1 | Sí |
| focus #E4572E / fondo | 3,45:1 | Sí (no textual) |

**Desviación necesaria por AA:** el botón principal no usa blanco
sobre `--color-action` (3,68:1). Usa `--color-action-dark` #C2441F con
texto blanco (5,07:1). `--color-action` queda para el anillo de foco
y acentos grandes, donde 3,45:1 supera el 3:1 exigido.

## Modo oscuro (prefers-color-scheme)

La paleta oscura exacta no llegó en el encargo transmitido; se derivó
de los tokens claros y se verificó igual. Si Óscar pasa la paleta
exacta, se sustituye y se recalcula.

| Combinación | Ratio | AA |
|---|---|---|
| texto #F2EFE9 / fondo #141816 | 15,61:1 | Sí |
| texto / superficie #1E2421 | 13,76:1 | Sí |
| muted #B8B2A7 / fondo | 8,50:1 | Sí |
| muted / superficie | 7,49:1 | Sí |
| blanco / primary oscuro #2E7D5B | 5,00:1 | Sí |
| blanco / action-dark #C2441F | 5,07:1 | Sí |
| primary #7FB69E / fondo | 7,75:1 | Sí |
| action #F08A5D / fondo | 7,25:1 | Sí |
| success #81C784 / fondo | 8,90:1 | Sí |
| warning #FFB74D / fondo | 10,35:1 | Sí |
| error #EF9A9A / fondo | 8,33:1 | Sí |
| info #90CAF9 / fondo | 10,24:1 | Sí |

## Fuentes

Fraunces y Atkinson Hyperlegible están declaradas en los tokens con
fallback del sistema. Sin woff2 autoalojados la página usa
Georgia/system-ui y **no descarga nada de Google ni de terceros**.
Cuando Óscar suba los woff2 se añadirán con `font-display: swap`.
