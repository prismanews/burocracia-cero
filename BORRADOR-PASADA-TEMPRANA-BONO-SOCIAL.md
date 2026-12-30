# Borrador de registro — Pasada temprana bono-social (2027-01-04)

Borrador breve de solo lectura / registro previo para documentar la pasada
temprana de `bono-social` en Burocracia Cero v0.4.4 el 4 de enero de 2027
(orientativo). Respeta el contrato de datos sin modificar el repositorio,
sin mutar entradas previas de `historial[]` ni alterar el bloqueo jurídico
(`PENDIENTE_REVISION`) de las seis plantillas.

- **Ficha:** `bono-social` · **Versión de referencia:** v0.4.4 (corte 2026-12-30)
- **Fecha real de comprobación:** 2027-01-04 (no mover `proximaRevision`
  2027-01-26 salvo reverificación completa)
- **Persona / rol revisor:** revision-editorial-documental
- **Fuente comprobada:**
  https://www.miteco.gob.es/es/energia/pobreza-energetica/pe-001/requisitos.html
- **Estado de URL y alcance:** [activa / redirigida / caída] ·
  `vigenciaDesde`/`vigenciaHasta`: `null` (sin fecha legal expresa acreditada)

## Dictamen de cambio de año (sin copiar cifras a la ficha)

- **Régimen ordinario vs. medidas temporales:**
  [sin novedades / prórroga / vencimiento / cambio de multiplicador IPREM]
- **Coherencia de `descripcion` y `advertencia`:**
  [vigente tal cual / requiere reescritura por desfase]
- **Decisión operativa:** [sin entrada en historial (sin cambios) /
  registrar entrada aditiva por novedad relevante / bloquear a
  `pendiente_revision` y retirar del catálogo]

## Propuesta de entrada aditiva en `historial[]`

Solo si hubo cambio relevante o bloqueo:

```json
{
  "version": "0.4.4",
  "fecha": "2027-01-04",
  "autor": "revision-editorial-documental",
  "cambio": "pasada_temprana_cambio_ano",
  "resumen": "Pasada temprana sobre MITECO (pe-001/requisitos.html): [anotar hallazgo concreto o ausencia de cambios]. Sin alterar proximaRevision (2027-01-26) ni las seis plantillas.",
  "referenciaAfectada": "https://www.miteco.gob.es/es/energia/pobreza-energetica/pe-001/requisitos.html"
}
```

## Fronteras intactas

- **Sin mutación previa:** no se editan ni eliminan entradas anteriores de
  `historial[]`.
- **Bloqueo jurídico aislado:** `estadoRevision` y `revisor` de las seis
  plantillas permanecen intactos.
- **Sin publicación:** no implica tocar repositorio, regenerar ZIP ni
  publicar en GitHub Pages sin autorización expresa.
