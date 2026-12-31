/* Burocracia Cero — FUENTE DE DATOS ÚNICA (v0.7.12).
   Ayudas, plantillas y glosario viven solo aquí. No duplicar en JSON:
   si se actualiza una ficha, se actualiza en este archivo y sube la versión.
   Regla: ayuda sin fuente oficial y fecha de verificación no se muestra.
   Requisitos v043: {texto, fuenteUrl, verificado}; verificado:true exige
   fuenteUrl https. PENDIENTE_REVISION bloquea publicación.
   Plantillas v0.4.4: fase A editorial según INSPECCION-PLANTILLAS-JURIDICAS.md;
   siguen siendo borradores pendientes de revisión jurídica profesional. */
window.BC_DATOS = {
  "version": "0.7.12",
  "fechaRevision": "2026-12-30",
  "ayudas": [
    {
      "id": "imv",
      "tipo": "prestacion",
      "titulo": "Ingreso Mínimo Vital",
      "categoria": "Sin ingresos",
      "ambito": "España",
      "ambitoNivel": "estatal",
      "estado": "vigente",
      "responsableRevision": "Mantenimiento del catálogo — Burocracia Cero (rol editorial, sin revisión jurídica)",
      "fechaRevisionEditorial": "2026-12-30",
      "fechaVerificacion": "2026-12-30",
      "proximaRevision": "2027-01-26",
      "certeza": "Sujeto a requisitos",
      "descripcion": "Prestación sujeta a residencia, vulnerabilidad económica y unidad de convivencia. Empieza por el simulador oficial.",
      "fuenteNombre": "Seguridad Social — Ingreso Mínimo Vital (requisitos y simulador)",
      "fuenteUrl": "https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/PrestacionesPensionesTrabajadores/65850d68-8d06-4645-bde7-05374ee42ac7",
      "fuenteComprobada": true,
      "fuenteRevisadaUrl": "https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/PrestacionesPensionesTrabajadores/65850d68-8d06-4645-bde7-05374ee42ac7",
      "alcanceFuente": "ficha_o_requisito_especifico",
      "resultadoRevision": "confirmada",
      "organismo": "Seguridad Social",
      "canalTramite": "Sede electrónica de la Seguridad Social; antes, simulador oficial del Ingreso Mínimo Vital",
      "vigenciaDesde": null,
      "vigenciaHasta": null,
      "requisitos": [
        {
          "texto": "Residencia legal y efectiva en España de forma continuada durante el año anterior a la solicitud (con excepciones citadas en la fuente: menores incorporados, víctimas de trata o de violencia de género)",
          "fuenteUrl": "https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/PrestacionesPensionesTrabajadores/65850d68-8d06-4645-bde7-05374ee42ac7",
          "verificado": true
        },
        {
          "texto": "Situación de vulnerabilidad económica: ingresos, rentas y patrimonio dentro de los límites de la fuente",
          "fuenteUrl": "https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/PrestacionesPensionesTrabajadores/65850d68-8d06-4645-bde7-05374ee42ac7",
          "verificado": true
        },
        {
          "texto": "Unidad de convivencia constituida de forma continuada al menos los seis meses anteriores (si se pide como unidad)",
          "fuenteUrl": "https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/PrestacionesPensionesTrabajadores/65850d68-8d06-4645-bde7-05374ee42ac7",
          "verificado": true
        },
        {
          "texto": "Condiciones personales según se pida como beneficiario individual o titular de la unidad (edad y situación, según la fuente)",
          "fuenteUrl": "https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/PrestacionesPensionesTrabajadores/65850d68-8d06-4645-bde7-05374ee42ac7",
          "verificado": true
        }
      ],
      "advertencia": "No afirmes tener derecho sin comprobar requisitos y situación actual en la fuente o el simulador.",
      "situacion": "no-llego-a-fin-de-mes",
      "claves": [
        "ingresos",
        "dinero",
        "familia",
        "hijos",
        "paro"
      ],
      "historial": [
        {
          "version": "0.4.2",
          "fecha": "2026-12-26",
          "cambio": "Ficha verificada contra la fuente oficial citada",
          "autor": "Mantenimiento del catálogo — Burocracia Cero (rol editorial, sin revisión jurídica)",
          "resumen": "Ficha verificada contra la fuente oficial citada",
          "referenciaAfectada": "https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/PrestacionesPensionesTrabajadores/65850d68-8d06-4645-bde7-05374ee42ac7"
        },
        {
          "version": "0.4.3",
          "fecha": "2026-12-30",
          "cambio": "Contrato v0.4.3: tipo, canal, requisitos itemizados y fuente específica de requisitos/simulador reverificada",
          "autor": "Mantenimiento del catálogo — Burocracia Cero (rol editorial, sin revisión jurídica)",
          "resumen": "Contrato v0.4.3: tipo, canal, requisitos itemizados y fuente específica de requisitos/simulador reverificada",
          "referenciaAfectada": "datos/CONTRATO-FICHA-AYUDA.md"
        },
        {
          "version": "0.4.3",
          "fecha": "2026-12-30",
          "cambio": "Integración esquema-v043: requisitos {texto, fuenteUrl, verificado} e historial con resumen/referenciaAfectada",
          "autor": "Mantenimiento del catálogo — Burocracia Cero (rol editorial, sin revisión jurídica)",
          "resumen": "Integración esquema-v043: requisitos {texto, fuenteUrl, verificado} e historial con resumen/referenciaAfectada",
          "referenciaAfectada": "datos/esquema.js (esquema-v043)"
        }
      ]
    },
    {
      "id": "bono-social",
      "tipo": "prestacion",
      "titulo": "Bono social eléctrico",
      "categoria": "Luz y suministros",
      "ambito": "España",
      "ambitoNivel": "estatal",
      "estado": "vigente",
      "responsableRevision": "Mantenimiento del catálogo — Burocracia Cero (rol editorial, sin revisión jurídica)",
      "fechaRevisionEditorial": "2026-12-30",
      "fechaVerificacion": "2026-12-30",
      "proximaRevision": "2027-01-26",
      "certeza": "Sujeto a requisitos",
      "descripcion": "Descuento en la luz. Debes ser titular del contrato. Necesitas la tarifa regulada (PVPC, la tarifa oficial de la luz). También debes cumplir un criterio de renta u otra circunstancia.",
      "fuenteNombre": "MITECO — Requisitos del bono social eléctrico",
      "fuenteUrl": "https://www.miteco.gob.es/es/energia/pobreza-energetica/pe-001/requisitos.html",
      "fuenteComprobada": true,
      "fuenteRevisadaUrl": "https://www.miteco.gob.es/es/energia/pobreza-energetica/pe-001/requisitos.html",
      "alcanceFuente": "ficha_o_requisito_especifico",
      "resultadoRevision": "confirmada",
      "organismo": "MITECO",
      "canalTramite": "Comercializadora de referencia (COR, la compañía oficial de la tarifa regulada), con contrato en la tarifa regulada (PVPC)",
      "vigenciaDesde": null,
      "vigenciaHasta": null,
      "requisitos": [
        {
          "texto": "Ser titular del contrato de electricidad de la vivienda habitual",
          "fuenteUrl": "https://www.miteco.gob.es/es/energia/pobreza-energetica/pe-001/requisitos.html",
          "verificado": true
        },
        {
          "texto": "Tener la tarifa regulada de la luz (PVPC, la tarifa oficial; potencia contratada igual o inferior a 10 kW)",
          "fuenteUrl": "https://www.miteco.gob.es/es/energia/pobreza-energetica/pe-001/requisitos.html",
          "verificado": true
        },
        {
          "texto": "Cumplir alguno de estos supuestos de la fuente: renta de la unidad de convivencia igual o inferior a 1,5 veces el IPREM de 14 pagas (el IPREM es el indicador oficial de ingresos que usa la Administración) (con incrementos por miembros), título de familia numerosa, pensionista con pensión mínima y sin otros ingresos por encima del límite citado, o beneficiario del Ingreso Mínimo Vital",
          "fuenteUrl": "https://www.miteco.gob.es/es/energia/pobreza-energetica/pe-001/requisitos.html",
          "verificado": true
        },
        {
          "texto": "Circunstancias especiales de la fuente (discapacidad igual o superior al 33 %, violencia de género, víctima de terrorismo, dependencia grado II o III, familia monoparental) pueden elevar el límite de renta",
          "fuenteUrl": "https://www.miteco.gob.es/es/energia/pobreza-energetica/pe-001/requisitos.html",
          "verificado": true
        }
      ],
      "advertencia": "El descuento depende de tu contrato y circunstancias; los porcentajes temporales constan en la fuente, compruébalos allí.",
      "situacion": "suministros",
      "claves": [
        "luz",
        "factura",
        "electricidad",
        "suministro"
      ],
      "historial": [
        {
          "version": "0.4.2",
          "fecha": "2026-12-26",
          "cambio": "Ficha verificada contra la fuente oficial citada",
          "autor": "Mantenimiento del catálogo — Burocracia Cero (rol editorial, sin revisión jurídica)",
          "resumen": "Ficha verificada contra la fuente oficial citada",
          "referenciaAfectada": "https://www.miteco.gob.es/es/energia/pobreza-energetica/pe-001/requisitos.html"
        },
        {
          "version": "0.4.3",
          "fecha": "2026-12-30",
          "cambio": "Contrato v0.4.3: organismo y canal separados, requisitos itemizados desde la página MITECO reverificada",
          "autor": "Mantenimiento del catálogo — Burocracia Cero (rol editorial, sin revisión jurídica)",
          "resumen": "Contrato v0.4.3: organismo y canal separados, requisitos itemizados desde la página MITECO reverificada",
          "referenciaAfectada": "datos/CONTRATO-FICHA-AYUDA.md"
        },
        {
          "version": "0.4.3",
          "fecha": "2026-12-30",
          "cambio": "Integración esquema-v043: requisitos {texto, fuenteUrl, verificado} e historial con resumen/referenciaAfectada",
          "autor": "Mantenimiento del catálogo — Burocracia Cero (rol editorial, sin revisión jurídica)",
          "resumen": "Integración esquema-v043: requisitos {texto, fuenteUrl, verificado} e historial con resumen/referenciaAfectada",
          "referenciaAfectada": "datos/esquema.js (esquema-v043)"
        }
      ]
    },
    {
      "id": "servicios-sociales-fuenlabrada",
      "tipo": "orientacion",
      "titulo": "Servicios Sociales de Fuenlabrada",
      "categoria": "Cuidados y emergencia",
      "ambito": "Fuenlabrada",
      "ambitoNivel": "municipal",
      "estado": "vigente",
      "responsableRevision": "Mantenimiento del catálogo — Burocracia Cero (rol editorial, sin revisión jurídica)",
      "fechaRevisionEditorial": "2026-12-30",
      "fechaVerificacion": "2026-12-30",
      "proximaRevision": "2027-01-26",
      "certeza": "Orientación confirmada",
      "descripcion": "Puerta local para emergencia social, dependencia, cuidados y derivación a otros recursos. Es orientación, no una prestación con requisitos cerrados.",
      "fuenteNombre": "Ayuntamiento de Fuenlabrada — Promoción de la autonomía y prevención de la dependencia",
      "fuenteUrl": "https://www.ayto-fuenlabrada.es/w/promocion-autonomia-prevencion-dependencia",
      "fuenteComprobada": true,
      "fuenteRevisadaUrl": "https://www.ayto-fuenlabrada.es/w/promocion-autonomia-prevencion-dependencia",
      "alcanceFuente": "ficha_o_requisito_especifico",
      "resultadoRevision": "confirmada",
      "organismo": "Ayuntamiento de Fuenlabrada",
      "canalTramite": "Centros de Servicios Sociales de Fuenlabrada (91 492 28 00; Loranca, 91 604 50 50)",
      "vigenciaDesde": null,
      "vigenciaHasta": null,
      "requisitos": [
        {
          "texto": "Pedir valoración u orientación municipal según la necesidad: no hay una lista cerrada de requisitos en esta ficha",
          "fuenteUrl": "https://www.ayto-fuenlabrada.es/w/promocion-autonomia-prevencion-dependencia",
          "verificado": true
        },
        {
          "texto": "Ámbito local: recurso de Fuenlabrada",
          "fuenteUrl": "https://www.ayto-fuenlabrada.es/w/promocion-autonomia-prevencion-dependencia",
          "verificado": true
        },
        {
          "texto": "En la fuente constan, entre otros, ayuda a domicilio, teleasistencia, centro de día, comida a domicilio y ayudas técnicas y de habitabilidad",
          "fuenteUrl": "https://www.ayto-fuenlabrada.es/w/promocion-autonomia-prevencion-dependencia",
          "verificado": true
        }
      ],
      "advertencia": "Recurso local: ámbito Fuenlabrada. Cada servicio puede tener su propia valoración.",
      "situacion": "cuidados-emergencia",
      "claves": [
        "dependencia",
        "mayor",
        "cuidados",
        "emergencia",
        "familia"
      ],
      "historial": [
        {
          "version": "0.4.2",
          "fecha": "2026-12-26",
          "cambio": "Ficha verificada contra la fuente oficial citada",
          "autor": "Mantenimiento del catálogo — Burocracia Cero (rol editorial, sin revisión jurídica)",
          "resumen": "Ficha verificada contra la fuente oficial citada",
          "referenciaAfectada": "https://www.ayto-fuenlabrada.es/w/promocion-autonomia-prevencion-dependencia"
        },
        {
          "version": "0.4.3",
          "fecha": "2026-12-30",
          "cambio": "Contrato v0.4.3: tipo orientacion, canal con centros y teléfonos de la fuente reverificada",
          "autor": "Mantenimiento del catálogo — Burocracia Cero (rol editorial, sin revisión jurídica)",
          "resumen": "Contrato v0.4.3: tipo orientacion, canal con centros y teléfonos de la fuente reverificada",
          "referenciaAfectada": "datos/CONTRATO-FICHA-AYUDA.md"
        },
        {
          "version": "0.4.3",
          "fecha": "2026-12-30",
          "cambio": "Integración esquema-v043: requisitos {texto, fuenteUrl, verificado} e historial con resumen/referenciaAfectada",
          "autor": "Mantenimiento del catálogo — Burocracia Cero (rol editorial, sin revisión jurídica)",
          "resumen": "Integración esquema-v043: requisitos {texto, fuenteUrl, verificado} e historial con resumen/referenciaAfectada",
          "referenciaAfectada": "datos/esquema.js (esquema-v043)"
        }
      ]
    }
  ],
  "plantillas": [
    {
      "id": "alegacion-multa",
      "titulo": "Alegaciones a una multa",
      "cuando": "Te han notificado una denuncia o propuesta sancionadora y aún estás en fase de alegaciones. No es para recurrir una resolución ya dictada.",
      "aviso": "Comprueba fase, fecha de notificación y plazo en la notificación. En tráfico DGT, alegar renuncia al descuento del 50 % según la fuente oficial. Borrador pendiente de revisión jurídica.",
      "version": "0.4.4",
      "fechaRevision": "2026-12-30",
      "estadoRevision": "Pendiente de revisión jurídica profesional",
      "normativa": "En tráfico DGT, la fuente oficial distingue alegación frente a denuncia notificada y recurso tras resolución; indica 20 días naturales para alegar y renuncia al descuento del 50 % al alegar. Otros procedimientos pueden tener plazos y efectos distintos.",
      "ambito": "Tráfico DGT; para ayuntamientos u otras sanciones, solo orientativo y manda la notificación",
      "revisor": "Pendiente de revisión jurídica profesional",
      "exclusiones": [
        "No usar si ya hay resolución sancionadora: entonces puede tocar recurso, no alegaciones",
        "No usar si pagaste con descuento sin comprobar antes sus efectos en tu procedimiento",
        "No usar como formulario de identificación de otro conductor si el organismo exige su propio trámite",
        "No usar en procedimientos penales o con plazo ya vencido sin asesoramiento"
      ],
      "historial": [
        {
          "version": "0.4.0",
          "fecha": "2026-12-30",
          "cambio": "Trazabilidad, exclusiones y ámbito añadidos; sigue pendiente revisión jurídica",
          "autor": "Mantenimiento editorial — Burocracia Cero (fase A, sin revisión jurídica)",
          "resumen": "Trazabilidad, exclusiones y ámbito añadidos; sigue pendiente revisión jurídica",
          "referenciaAfectada": "INSPECCION-PLANTILLAS-JURIDICAS.md"
        },
        {
          "version": "0.4.4",
          "fecha": "2026-12-30",
          "cambio": "Fase A editorial según inspección: alcance, campos, exclusiones, fuente y vías; sigue pendiente revisión jurídica profesional",
          "autor": "Mantenimiento editorial — Burocracia Cero (fase A, sin revisión jurídica)",
          "resumen": "Fase A editorial según inspección; no es revisión jurídica ni modelo validado",
          "referenciaAfectada": "INSPECCION-PLANTILLAS-JURIDICAS.md"
        }
      ],
      "campos": [
        [
          "nombre",
          "Tu nombre y apellidos"
        ],
        [
          "dni",
          "DNI/NIE (solo si procede para identificarte)"
        ],
        [
          "domicilio",
          "Domicilio o medio para notificaciones"
        ],
        [
          "organismo",
          "Organismo que tramita"
        ],
        [
          "expediente",
          "Nº de expediente/boletín"
        ],
        [
          "tipoProcedimiento",
          "Tipo: tráfico DGT, municipal u otra sanción"
        ],
        [
          "fase",
          "Fase indicada en la notificación (denuncia/propuesta)"
        ],
        [
          "fechaNotificacion",
          "Fecha en que te notificaron (abre el plazo)"
        ],
        [
          "fechaHechos",
          "Fecha de los hechos"
        ],
        [
          "conductor",
          "Quién conducía, si procede identificarlo"
        ],
        [
          "hechos",
          "Hechos: qué pasó, en tus palabras"
        ],
        [
          "fundamentos",
          "Fundamentos: por qué no procede la sanción"
        ],
        [
          "pruebas",
          "Pruebas que propones o adjuntas"
        ],
        [
          "direccionDestinatario",
          "Dirección o canal del destinatario"
        ],
        [
          "anexos",
          "Anexos numerados (1. …, 2. …)"
        ],
        [
          "lugar",
          "Lugar de firma"
        ],
        [
          "fechaEscrito",
          "Fecha del escrito"
        ],
        [
          "medioPresentacion",
          "Medio de presentación (registro, sede, correo…)"
        ]
      ],
      "cuerpo": "A {organismo}\n{direccionDestinatario}\n\nD./Dña. {nombre}, con documento de identificación {dni} (cumplimentar solo si procede) y domicilio o medio a efectos de notificaciones en {domicilio}, en relación con el expediente {expediente} ({tipoProcedimiento}; fase: {fase}), notificado el {fechaNotificacion}, comparece y EXPONE:\n\n1. Hechos (fecha de los hechos: {fechaHechos}; conductor/a, si procede: {conductor}): {hechos}\n\n2. Fundamentos de la alegación: {fundamentos}\n\n3. Prueba que propongo o adjunto: {pruebas}\n\nAnexos numerados: {anexos}\n\nPor lo expuesto, SOLICITO que se tengan por presentadas en plazo estas alegaciones, se valore la prueba y, si procede, se archive el expediente o no se imponga la sanción propuesta.\n\nPresentación: {medioPresentacion}. En {lugar}, a {fechaEscrito}.\n\nFirma: {nombre}",
      "fuenteNombre": "DGT — Presentación de alegación o recurso a una multa",
      "fuenteUrl": "https://sede-org.dgt.gob.es/en/multas/presentacion-de-alegacion-o-recurso-a-una-multa/index.html",
      "fuenteComprobada": true,
      "fechaComprobacionFuente": "2026-12-30",
      "alcanceFuente": "procedimiento_trafico_dgt",
      "viasPosteriores": [
        "Si se dicta resolución, comprueba en su notificación el recurso y plazo aplicables",
        "Guarda justificante de presentación y la notificación completa"
      ],
      "subcasos": [
        "Tráfico DGT",
        "Multa municipal u otra sanción (confirmar procedimiento)"
      ],
      "justificacionDni": "Solo para identificar a la persona denunciada ante el organismo; no lo incluyas si el canal ya te identifica y no lo pide."
    },
    {
      "id": "reclamacion-vuelo",
      "titulo": "Reclamación por retraso o cancelación de vuelo",
      "cuando": "Tu vuelo sufrió gran retraso, cancelación o denegación de embarque y reclamas primero a la aerolínea operadora.",
      "aviso": "Reclama primero a la aerolínea operadora por canal con constancia. Separa compensación, reembolso y gastos; ninguno es automático sin comprobar incidencia y circunstancias. Borrador pendiente de revisión jurídica.",
      "version": "0.4.4",
      "fechaRevision": "2026-12-30",
      "estadoRevision": "Pendiente de revisión jurídica profesional",
      "normativa": "Reglamento (CE) 261/2004. AESA distingue reembolso, atención/gastos y compensación fija (250–600 € según distancia y circunstancias); en gran retraso, la compensación se valora desde 3 horas de retraso a la llegada al destino final.",
      "ambito": "Vuelos cubiertos por el Reglamento (CE) 261/2004; competencia AESA según origen/destino y aerolínea operadora",
      "revisor": "Pendiente de revisión jurídica profesional",
      "exclusiones": [
        "No usar para equipaje perdido o dañado: AESA indica que sigue otra vía (Convenio de Montreal)",
        "No usar para daños en destino (hotel, entradas) como si fueran compensación del Reglamento 261/2004",
        "No usar si aceptaste voluntariamente no embarcar a cambio de una contraprestación acordada",
        "No des por segura la compensación si la aerolínea alega circunstancias extraordinarias: pide que las acredite"
      ],
      "historial": [
        {
          "version": "0.4.0",
          "fecha": "2026-12-30",
          "cambio": "Trazabilidad, exclusiones y ámbito añadidos; sigue pendiente revisión jurídica",
          "autor": "Mantenimiento editorial — Burocracia Cero (fase A, sin revisión jurídica)",
          "resumen": "Trazabilidad, exclusiones y ámbito añadidos; sigue pendiente revisión jurídica",
          "referenciaAfectada": "INSPECCION-PLANTILLAS-JURIDICAS.md"
        },
        {
          "version": "0.4.4",
          "fecha": "2026-12-30",
          "cambio": "Fase A editorial según inspección: alcance, campos, exclusiones, fuente y vías; sigue pendiente revisión jurídica profesional",
          "autor": "Mantenimiento editorial — Burocracia Cero (fase A, sin revisión jurídica)",
          "resumen": "Fase A editorial según inspección; no es revisión jurídica ni modelo validado",
          "referenciaAfectada": "INSPECCION-PLANTILLAS-JURIDICAS.md"
        }
      ],
      "campos": [
        [
          "nombre",
          "Tu nombre y apellidos"
        ],
        [
          "dni",
          "DNI/NIE (solo si procede)"
        ],
        [
          "aerolinea",
          "Aerolínea operadora"
        ],
        [
          "reserva",
          "Código de reserva"
        ],
        [
          "vuelo",
          "Nº de vuelo"
        ],
        [
          "fechaHechos",
          "Fecha del vuelo"
        ],
        [
          "ruta",
          "Ruta (origen → destino final)"
        ],
        [
          "tipoIncidencia",
          "Tipo: gran retraso, cancelación o denegación"
        ],
        [
          "distancia",
          "Distancia aproximada del vuelo (km)"
        ],
        [
          "horaPrevista",
          "Hora prevista de llegada al destino final"
        ],
        [
          "horaReal",
          "Hora real de llegada / alternativa ofrecida"
        ],
        [
          "avisoPrevio",
          "Cuándo te avisaron de la cancelación o cambio"
        ],
        [
          "hechos",
          "Qué ocurrió"
        ],
        [
          "compensacion",
          "Compensación que solicitas y por qué tramo de distancia"
        ],
        [
          "reembolso",
          "Reembolso que solicitas, si no viajaste"
        ],
        [
          "gastos",
          "Gastos de atención acreditados (comida, hotel, transporte)"
        ],
        [
          "direccionDestinatario",
          "Dirección o canal del destinatario"
        ],
        [
          "anexos",
          "Anexos numerados (1. …, 2. …)"
        ],
        [
          "lugar",
          "Lugar de firma"
        ],
        [
          "fechaEscrito",
          "Fecha del escrito"
        ],
        [
          "medioPresentacion",
          "Medio de presentación (registro, sede, correo…)"
        ]
      ],
      "cuerpo": "A {aerolinea}\n{direccionDestinatario}\n\nD./Dña. {nombre}, con documento de identificación {dni} (cumplimentar solo si procede), reserva {reserva}, EXPONE:\n\nQue tenía reserva en el vuelo {vuelo}, ruta {ruta}, del día {fechaHechos}. Incidencia: {tipoIncidencia}. Distancia aproximada: {distancia} km. Llegada prevista al destino final: {horaPrevista}. Llegada real o alternativa ofrecida: {horaReal}. Aviso previo recibido: {avisoPrevio}. Hechos: {hechos}\n\nSOLICITO, separando conceptos:\n1. Compensación: {compensacion}.\n2. Reembolso, si procede: {reembolso}.\n3. Gastos de atención acreditados: {gastos}.\n\nSi alegan circunstancias extraordinarias u otra causa de exención, solicito que la identifiquen y acrediten. Anexos numerados: {anexos}\n\nPresentación: {medioPresentacion}. En {lugar}, a {fechaEscrito}.\n\nFirma: {nombre}",
      "fuenteNombre": "AESA — Preguntas frecuentes sobre derechos de los pasajeros",
      "fuenteUrl": "https://www.seguridadaerea.gob.es/es/preguntas-frecuentes-derechos-pasajeros",
      "fuenteComprobada": true,
      "fechaComprobacionFuente": "2026-12-30",
      "alcanceFuente": "derechos_pasajeros_y_via_aesa",
      "viasPosteriores": [
        "Reclama primero a la aerolínea y conserva justificante; AESA indica esperar al menos un mes su respuesta",
        "Si no responde o no te satisface, valora la vía ADR ante AESA si tu vuelo y competencia encajan (vuelos desde el 02/06/2023)",
        "AESA indica cinco años desde el vuelo para reclamar a la compañía y un año desde la reclamación previa para acudir a AESA: reverifica antes de usar"
      ],
      "subcasos": [
        "Gran retraso a la llegada",
        "Cancelación",
        "Denegación de embarque"
      ],
      "justificacionDni": "Solo si la aerolínea lo necesita para identificar la reserva; la referencia de reserva puede bastar."
    },
    {
      "id": "fianza-alquiler",
      "titulo": "Reclamación de la fianza del alquiler",
      "cuando": "Terminó el alquiler, entregaste las llaves y reclamas la liquidación y devolución del saldo de la fianza.",
      "aviso": "Adjunta contrato, entrega de llaves y acta/fotos si existen. Exige liquidación documentada de descuentos. Borrador pendiente de revisión jurídica.",
      "version": "0.4.4",
      "fechaRevision": "2026-12-30",
      "estadoRevision": "Pendiente de revisión jurídica profesional",
      "normativa": "LAU art. 36.4: el saldo de la fianza a restituir devenga interés legal transcurrido un mes desde la entrega de llaves sin restitución. No consta en ese precepto un plazo legal de diez días para devolverla.",
      "ambito": "Arrendamiento urbano en España; depósito autonómico y contrato pueden añadir reglas propias",
      "revisor": "Pendiente de revisión jurídica profesional",
      "exclusiones": [
        "No usar si aún no entregaste la posesión o las llaves",
        "No afirmar devolución íntegra si reconoces rentas, suministros o desperfectos pendientes: pide liquidación documentada",
        "No confundir fianza con garantías adicionales o avales, que pueden seguir reglas del contrato",
        "No presentar como plazo legal un plazo que solo pides tú en el escrito"
      ],
      "historial": [
        {
          "version": "0.4.0",
          "fecha": "2026-12-30",
          "cambio": "Trazabilidad, exclusiones y ámbito añadidos; sigue pendiente revisión jurídica",
          "autor": "Mantenimiento editorial — Burocracia Cero (fase A, sin revisión jurídica)",
          "resumen": "Trazabilidad, exclusiones y ámbito añadidos; sigue pendiente revisión jurídica",
          "referenciaAfectada": "INSPECCION-PLANTILLAS-JURIDICAS.md"
        },
        {
          "version": "0.4.4",
          "fecha": "2026-12-30",
          "cambio": "Fase A editorial según inspección: alcance, campos, exclusiones, fuente y vías; sigue pendiente revisión jurídica profesional",
          "autor": "Mantenimiento editorial — Burocracia Cero (fase A, sin revisión jurídica)",
          "resumen": "Fase A editorial según inspección; no es revisión jurídica ni modelo validado",
          "referenciaAfectada": "INSPECCION-PLANTILLAS-JURIDICAS.md"
        }
      ],
      "campos": [
        [
          "nombre",
          "Tu nombre y apellidos"
        ],
        [
          "dni",
          "DNI/NIE (solo si procede)"
        ],
        [
          "arrendador",
          "Nombre del arrendador/a o agencia"
        ],
        [
          "vivienda",
          "Dirección de la vivienda"
        ],
        [
          "fechaHechos",
          "Fecha de entrega de llaves/posesión"
        ],
        [
          "estadoEntrega",
          "Estado a la entrega y acta/fotos si existen"
        ],
        [
          "importe",
          "Importe de la fianza (€)"
        ],
        [
          "garantias",
          "Garantías adicionales, si las hubo"
        ],
        [
          "pendientes",
          "Cantidades pendientes que reconoces o te reclaman"
        ],
        [
          "desperfectos",
          "Desperfectos que te atribuyen y tu respuesta"
        ],
        [
          "deposito",
          "Depósito autonómico: consta o no consta"
        ],
        [
          "plazoSolicitado",
          "Plazo que pides para responder/devolver (lo fijas tú; no es plazo legal)"
        ],
        [
          "hechos",
          "Qué te han dicho hasta ahora"
        ],
        [
          "direccionDestinatario",
          "Dirección o canal del destinatario"
        ],
        [
          "anexos",
          "Anexos numerados (1. …, 2. …)"
        ],
        [
          "lugar",
          "Lugar de firma"
        ],
        [
          "fechaEscrito",
          "Fecha del escrito"
        ],
        [
          "medioPresentacion",
          "Medio de presentación (registro, sede, correo…)"
        ]
      ],
      "cuerpo": "A {arrendador}\n{direccionDestinatario}\n\nD./Dña. {nombre}, con documento de identificación {dni} (cumplimentar solo si procede), EXPONE:\n\nQue fui arrendatario/a de la vivienda sita en {vivienda} y entregué las llaves o la posesión el {fechaHechos}. Estado a la entrega: {estadoEntrega}.\n\nQue la fianza asciende a {importe} €. Garantías adicionales: {garantias}. Cantidades pendientes: {pendientes}. Desperfectos atribuidos: {desperfectos}. Depósito autonómico: {deposito}. Circunstancias: {hechos}\n\nSOLICITO la liquidación documentada y la devolución del saldo que corresponda, con justificación detallada de cualquier descuento. Te pido respuesta y devolución en el plazo que fijo en este escrito: {plazoSolicitado}. Ese plazo es una petición mía, no lo presento como plazo legal. Si ya transcurrió un mes desde la entrega de llaves sin restitución del saldo debido, solicito también el interés legal que pueda corresponder conforme al art. 36.4 de la LAU.\n\nAnexos numerados: {anexos}\n\nPresentación: {medioPresentacion}. En {lugar}, a {fechaEscrito}.\n\nFirma: {nombre}",
      "fuenteNombre": "BOE — Ley 29/1994 de Arrendamientos Urbanos, art. 36",
      "fuenteUrl": "https://www.boe.es/eli/es/l/1994/11/24/29/con",
      "fuenteComprobada": true,
      "fechaComprobacionFuente": "2026-12-30",
      "alcanceFuente": "norma_general_fianza",
      "viasPosteriores": [
        "Pide liquidación documentada de cualquier descuento y justificante del depósito autonómico si se depositó",
        "Si no hay acuerdo, valora mediación o vía judicial con asesoramiento; guarda contrato, entrega de llaves y comunicaciones"
      ],
      "subcasos": [
        "Vivienda",
        "Uso distinto de vivienda (revisar contrato)"
      ],
      "justificacionDni": "Solo para identificarte frente al arrendador si no consta ya en el contrato o lo necesita para la devolución."
    },
    {
      "id": "baja-servicio",
      "titulo": "Baja de un servicio y cese de cobros",
      "cuando": "Quieres comunicar la baja a la empresa y pedir confirmación y liquidación final.",
      "aviso": "Envía la baja por medio con constancia y pide referencia y confirmación escrita. Revocar domiciliación ante el banco no sustituye la baja. Borrador pendiente de revisión jurídica.",
      "version": "0.4.4",
      "fechaRevision": "2026-12-30",
      "estadoRevision": "Pendiente de revisión jurídica profesional",
      "normativa": "En telecomunicaciones, la fuente oficial indica derecho a darse de baja en cualquier momento por los métodos del contrato (incluido el usado para contratar) y baja en un plazo de dos días desde la comunicación. Permanencia y ventajas devueltas deben revisarse en el contrato.",
      "ambito": "Telecomunicaciones con fuente oficial citada; otros servicios, según contrato y normativa de consumidores",
      "revisor": "Pendiente de revisión jurídica profesional",
      "exclusiones": [
        "No usar como orden al banco: revocar una domiciliación se pide a tu banco y no sustituye la baja",
        "No usar para portabilidad si quieres conservar el número: sigue el trámite del nuevo operador",
        "No des por inexistente una permanencia o penalización sin leer el contrato",
        "No fijes una fecha de efectos imposible sin comprobar preaviso y sector"
      ],
      "historial": [
        {
          "version": "0.4.0",
          "fecha": "2026-12-30",
          "cambio": "Trazabilidad, exclusiones y ámbito añadidos; sigue pendiente revisión jurídica",
          "autor": "Mantenimiento editorial — Burocracia Cero (fase A, sin revisión jurídica)",
          "resumen": "Trazabilidad, exclusiones y ámbito añadidos; sigue pendiente revisión jurídica",
          "referenciaAfectada": "INSPECCION-PLANTILLAS-JURIDICAS.md"
        },
        {
          "version": "0.4.4",
          "fecha": "2026-12-30",
          "cambio": "Fase A editorial según inspección: alcance, campos, exclusiones, fuente y vías; sigue pendiente revisión jurídica profesional",
          "autor": "Mantenimiento editorial — Burocracia Cero (fase A, sin revisión jurídica)",
          "resumen": "Fase A editorial según inspección; no es revisión jurídica ni modelo validado",
          "referenciaAfectada": "INSPECCION-PLANTILLAS-JURIDICAS.md"
        }
      ],
      "campos": [
        [
          "nombre",
          "Tu nombre y apellidos"
        ],
        [
          "dni",
          "DNI/NIE (solo si procede)"
        ],
        [
          "empresa",
          "Empresa"
        ],
        [
          "contrato",
          "Nº de contrato/cliente"
        ],
        [
          "servicio",
          "Servicio contratado"
        ],
        [
          "sector",
          "Sector (telecomunicaciones, gimnasio, suscripción…)"
        ],
        [
          "fechaSolicitud",
          "Fecha en que comunicas la baja"
        ],
        [
          "fechaEfectos",
          "Fecha de efectos que solicitas"
        ],
        [
          "permanencia",
          "Permanencia o penalización que consta en tu contrato"
        ],
        [
          "referencia",
          "Referencia de la gestión, si ya te la dieron"
        ],
        [
          "direccionDestinatario",
          "Dirección o canal del destinatario"
        ],
        [
          "anexos",
          "Anexos numerados (1. …, 2. …)"
        ],
        [
          "lugar",
          "Lugar de firma"
        ],
        [
          "fechaEscrito",
          "Fecha del escrito"
        ],
        [
          "medioPresentacion",
          "Medio de presentación (registro, sede, correo…)"
        ]
      ],
      "cuerpo": "A {empresa}\n{direccionDestinatario}\n\nD./Dña. {nombre}, con documento de identificación {dni} (cumplimentar solo si procede), titular del contrato {contrato} relativo a {servicio} (sector: {sector}), EXPONE:\n\nQue con fecha {fechaSolicitud} manifiesto mi voluntad inequívoca de dar de baja el servicio, con efectos solicitados desde el {fechaEfectos}. Permanencia o penalización que consta en mi contrato: {permanencia}. Referencia previa de la gestión, si existe: {referencia}.\n\nSOLICITO confirmación escrita de la baja, fecha efectiva, número de referencia y liquidación final detallada, sin nuevos cargos por periodos posteriores a la baja efectiva salvo cantidades legítimamente devengadas que se detallen.\n\nEste escrito comunica la baja a la empresa; no es una orden de revocación de domiciliación a mi banco.\n\nAnexos numerados: {anexos}\n\nPresentación: {medioPresentacion}. En {lugar}, a {fechaEscrito}.\n\nFirma: {nombre}",
      "fuenteNombre": "Oficina de Atención al Usuario de Telecomunicaciones — Cómo darse de baja con su operador",
      "fuenteUrl": "https://usuariosteleco.digital.gob.es/te-interesa/consejos-practicos/darse-de-baja-con-su-operador",
      "fuenteComprobada": true,
      "fechaComprobacionFuente": "2026-12-30",
      "alcanceFuente": "subcaso_telecomunicaciones",
      "viasPosteriores": [
        "Pide número de referencia y documento acreditativo si la baja es telefónica",
        "En telecomunicaciones, si la baja no se tramita conforme a la normativa, valora reclamación ante la Oficina de Atención al Usuario de Telecomunicaciones",
        "La revocación de domiciliación, si procede, hazla separadamente ante tu banco"
      ],
      "subcasos": [
        "Telecomunicaciones",
        "Gimnasio o suscripción",
        "Otro servicio (revisar contrato)"
      ],
      "justificacionDni": "Solo si la empresa lo necesita para identificar al titular del contrato."
    },
    {
      "id": "subsanacion",
      "titulo": "Respuesta a un requerimiento / subsanación",
      "cuando": "Te han requerido subsanar una solicitud de iniciación o aportar documentos preceptivos que faltaban.",
      "aviso": "Manda el plazo del requerimiento. Presenta por registro válido, relaciona punto por punto lo pedido y guarda justificante. Borrador pendiente de revisión jurídica.",
      "version": "0.4.4",
      "fechaRevision": "2026-12-30",
      "estadoRevision": "Pendiente de revisión jurídica profesional",
      "normativa": "Ley 39/2015 art. 68: si la solicitud de iniciación no reúne los requisitos, se requiere subsanar o aportar documentos en diez días, con aviso de desistimiento previa resolución; ampliación prudencial hasta cinco días fuera de procedimientos selectivos o de concurrencia competitiva y con dificultades especiales.",
      "ambito": "Procedimiento administrativo en España; manda el requerimiento y la norma específica del procedimiento",
      "revisor": "Pendiente de revisión jurídica profesional",
      "exclusiones": [
        "No usar para cualquier requerimiento: audiencia, instrucción o alegaciones pueden seguir otro trámite y plazo",
        "No des por ampliado el plazo sin que el órgano lo acuerde o conste",
        "No uses la ampliación del art. 68.2 en procedimientos selectivos o de concurrencia competitiva sin comprobarlo",
        "No presentes documentos distintos de los pedidos sin explicar su relación punto por punto"
      ],
      "historial": [
        {
          "version": "0.4.0",
          "fecha": "2026-12-30",
          "cambio": "Trazabilidad, exclusiones y ámbito añadidos; sigue pendiente revisión jurídica",
          "autor": "Mantenimiento editorial — Burocracia Cero (fase A, sin revisión jurídica)",
          "resumen": "Trazabilidad, exclusiones y ámbito añadidos; sigue pendiente revisión jurídica",
          "referenciaAfectada": "INSPECCION-PLANTILLAS-JURIDICAS.md"
        },
        {
          "version": "0.4.4",
          "fecha": "2026-12-30",
          "cambio": "Fase A editorial según inspección: alcance, campos, exclusiones, fuente y vías; sigue pendiente revisión jurídica profesional",
          "autor": "Mantenimiento editorial — Burocracia Cero (fase A, sin revisión jurídica)",
          "resumen": "Fase A editorial según inspección; no es revisión jurídica ni modelo validado",
          "referenciaAfectada": "INSPECCION-PLANTILLAS-JURIDICAS.md"
        }
      ],
      "campos": [
        [
          "nombre",
          "Tu nombre y apellidos"
        ],
        [
          "dni",
          "DNI/NIE (solo si procede)"
        ],
        [
          "organismo",
          "Organismo"
        ],
        [
          "expediente",
          "Nº de expediente"
        ],
        [
          "fechaNotificacion",
          "Fecha en que te notificaron el requerimiento"
        ],
        [
          "plazoIndicado",
          "Plazo exacto que indica el requerimiento"
        ],
        [
          "tipoRequerimiento",
          "Qué te piden exactamente"
        ],
        [
          "relacion",
          "Relación punto por punto: pedido → documento o corrección"
        ],
        [
          "documentos",
          "Documentos que adjuntas, numerados"
        ],
        [
          "hechos",
          "Aclaración adicional"
        ],
        [
          "direccionDestinatario",
          "Dirección o canal del destinatario"
        ],
        [
          "anexos",
          "Anexos numerados (1. …, 2. …)"
        ],
        [
          "lugar",
          "Lugar de firma"
        ],
        [
          "fechaEscrito",
          "Fecha del escrito"
        ],
        [
          "medioPresentacion",
          "Medio de presentación (registro, sede, correo…)"
        ]
      ],
      "cuerpo": "A {organismo}\n{direccionDestinatario}\n\nD./Dña. {nombre}, con documento de identificación {dni} (cumplimentar solo si procede), en relación con el expediente {expediente}, EXPONE:\n\nQue el requerimiento me fue notificado el {fechaNotificacion}, con el plazo indicado de {plazoIndicado}. Lo requerido es: {tipoRequerimiento}.\n\nRelación punto por punto entre lo requerido y lo que aporto o corrijo:\n{relacion}\n\nDocumentos adjuntos: {documentos}. Aclaración: {hechos}.\n\nAnexos numerados: {anexos}\n\nSOLICITO que se tenga por atendido el requerimiento en los términos anteriores y continúe la tramitación de mi solicitud, con constancia de la fecha de presentación.\n\nPresentación: {medioPresentacion}. En {lugar}, a {fechaEscrito}.\n\nFirma: {nombre}",
      "fuenteNombre": "BOE — Ley 39/2015, art. 68",
      "fuenteUrl": "https://www.boe.es/eli/es/l/2015/10/01/39/con",
      "fuenteComprobada": true,
      "fechaComprobacionFuente": "2026-12-30",
      "alcanceFuente": "norma_general_subsanacion",
      "viasPosteriores": [
        "Presenta por registro válido y guarda justificante con fecha y hora",
        "Si necesitas ampliación y tu procedimiento lo permite, solicítala al órgano explicando la dificultad y no des por hecho que se concede",
        "Si se dicta resolución de desistimiento, comprueba en ella el recurso y plazo"
      ],
      "subcasos": [
        "Subsanación de solicitud de iniciación",
        "Aportación de documentos preceptivos"
      ],
      "justificacionDni": "Solo para identificarte en el expediente si el registro no te identifica ya."
    },
    {
      "id": "reclamacion-consumo",
      "titulo": "Reclamación de consumo",
      "cuando": "Reclamas primero a la empresa por un bien, servicio o cobro, con petición concreta y cuantificada.",
      "aviso": "Reclama a la empresa por medio con constancia, concreta y cuantifica la petición y comprueba la vía de tu subcaso y comunidad. Borrador pendiente de revisión jurídica.",
      "version": "0.4.4",
      "fechaRevision": "2026-12-30",
      "estadoRevision": "Pendiente de revisión jurídica profesional",
      "normativa": "Normativa general de consumidores y normativa sectorial/autonómica según el subcaso. La fuente enlazada es la norma general, no acredita por sí sola el procedimiento concreto de tu reclamación.",
      "ambito": "Consumo en España; vía y plazo concretos según subcaso, sector y comunidad autónoma",
      "revisor": "Pendiente de revisión jurídica profesional",
      "exclusiones": [
        "No usar como sustituto de la hoja oficial de reclamaciones si tu comunidad exige ese modelo",
        "No usar sin identificar subcaso cuando telecomunicaciones, energía, transporte o finanzas tienen vía sectorial propia",
        "No usar para lesiones, intoxicación, muerte o indicios de delito sin asesoramiento",
        "No amenaces con arbitraje o juicio si no vas a ejercer esa vía"
      ],
      "historial": [
        {
          "version": "0.4.0",
          "fecha": "2026-12-30",
          "cambio": "Trazabilidad, exclusiones y ámbito añadidos; sigue pendiente revisión jurídica",
          "autor": "Mantenimiento editorial — Burocracia Cero (fase A, sin revisión jurídica)",
          "resumen": "Trazabilidad, exclusiones y ámbito añadidos; sigue pendiente revisión jurídica",
          "referenciaAfectada": "INSPECCION-PLANTILLAS-JURIDICAS.md"
        },
        {
          "version": "0.4.4",
          "fecha": "2026-12-30",
          "cambio": "Fase A editorial según inspección: alcance, campos, exclusiones, fuente y vías; sigue pendiente revisión jurídica profesional",
          "autor": "Mantenimiento editorial — Burocracia Cero (fase A, sin revisión jurídica)",
          "resumen": "Fase A editorial según inspección; no es revisión jurídica ni modelo validado",
          "referenciaAfectada": "INSPECCION-PLANTILLAS-JURIDICAS.md"
        }
      ],
      "campos": [
        [
          "nombre",
          "Tu nombre y apellidos"
        ],
        [
          "dni",
          "DNI/NIE (solo si procede)"
        ],
        [
          "empresa",
          "Empresa"
        ],
        [
          "contrato",
          "Nº de pedido/contrato"
        ],
        [
          "subcaso",
          "Subcaso (bien, servicio, teleco, energía, transporte…)"
        ],
        [
          "fechaHechos",
          "Fecha de la compra o del problema"
        ],
        [
          "importe",
          "Importe afectado (€)"
        ],
        [
          "hechos",
          "Qué pasó, con fechas"
        ],
        [
          "reclamacionPrevia",
          "Reclamación previa y respuesta, si ya la hubo"
        ],
        [
          "peticion",
          "Qué pides, concretado y cuantificado"
        ],
        [
          "plazoSolicitado",
          "Fecha o plazo concreto que pides para responder"
        ],
        [
          "pruebas",
          "Pruebas que adjuntas"
        ],
        [
          "direccionDestinatario",
          "Dirección o canal del destinatario"
        ],
        [
          "anexos",
          "Anexos numerados (1. …, 2. …)"
        ],
        [
          "lugar",
          "Lugar de firma"
        ],
        [
          "fechaEscrito",
          "Fecha del escrito"
        ],
        [
          "medioPresentacion",
          "Medio de presentación (registro, sede, correo…)"
        ]
      ],
      "cuerpo": "A {empresa}\n{direccionDestinatario}\n\nD./Dña. {nombre}, con documento de identificación {dni} (cumplimentar solo si procede), en relación con {contrato} (subcaso: {subcaso}; importe afectado: {importe} €), EXPONE:\n\nQue el día {fechaHechos} ocurrió lo siguiente: {hechos}\n\nReclamación previa y respuesta, si la hubo: {reclamacionPrevia}. Pruebas que adjunto: {pruebas}.\n\nSOLICITO: {peticion}. Pido respuesta escrita antes de {plazoSolicitado}, plazo concreto que fijo en esta reclamación sin presentarlo como plazo legal general.\n\nAnexos numerados: {anexos}\n\nPresentación: {medioPresentacion}. En {lugar}, a {fechaEscrito}.\n\nFirma: {nombre}",
      "fuenteNombre": "BOE — Texto refundido de la Ley General para la Defensa de los Consumidores y Usuarios",
      "fuenteUrl": "https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555",
      "fuenteComprobada": true,
      "fechaComprobacionFuente": "2026-12-30",
      "alcanceFuente": "normativa_general_no_procedimiento",
      "viasPosteriores": [
        "Guarda reclamación previa a la empresa, respuesta o constancia del silencio y el plazo aplicable a tu subcaso",
        "Después valora OMIC o servicio autonómico de consumo, organismo sectorial si existe, arbitraje de consumo si hay convenio/adhesión, o vía judicial",
        "Comprueba prescripción y garantía aplicables a tu subcaso antes de darlos por vigentes"
      ],
      "subcasos": [
        "Bien o producto",
        "Servicio",
        "Telecomunicaciones",
        "Energía",
        "Transporte",
        "Compra en línea"
      ],
      "justificacionDni": "Solo si la empresa lo necesita para identificar la compra o el contrato."
    }
  ],
  "glosario": [
    [
      "requerimiento",
      "Te piden algo: un documento o una corrección. Suele tener plazo."
    ],
    [
      "subsanación",
      "Corregir o completar lo que falta en tu solicitud."
    ],
    [
      "providencia de apremio",
      "La deuda pasa a cobro forzoso, con recargos. Actúa ya."
    ],
    [
      "embargo",
      "Pueden retener dinero de tu cuenta, nómina o bienes por una deuda."
    ],
    [
      "recurso de reposición",
      "Pedir al mismo órgano que dictó el acto que lo revise."
    ],
    [
      "recurso de alzada",
      "Pedir al órgano superior que revise la decisión."
    ],
    [
      "silencio administrativo",
      "La Administración no contesta en plazo; según el caso, puede equivaler a sí o a no. No lo des por hecho."
    ],
    [
      "desistimiento",
      "Si no respondes a un requerimiento, pueden cerrar tu solicitud como si la hubieras retirado."
    ],
    [
      "notificación fehaciente",
      "Comunicación oficial que deja constancia de entrega y fecha; desde ahí cuentan los plazos."
    ],
    [
      "días hábiles",
      "Normalmente de lunes a viernes, sin festivos. Confirma el calendario aplicable."
    ],
    [
      "alegaciones",
      "Tu versión y tus pruebas antes de que decidan."
    ],
    [
      "resolución",
      "La decisión final de la Administración sobre tu caso."
    ]
  ]
};
if (typeof module !== "undefined") module.exports = window.BC_DATOS;
