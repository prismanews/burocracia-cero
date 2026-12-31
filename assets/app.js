"use strict";
/* Burocracia Cero v0.7.11 — traductor por reglas, generador y catálogo
   funcionan en el navegador. La IA local es opcional, experimental y
   solo descarga código/modelo de terceros tras confirmación expresa.
   Ningún resultado de esta página es asesoramiento jurídico. */

function normaliza(s){return (s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

/* Fechas siempre como fecha civil local (sin hora), para que la hora del
   dispositivo no desplace el cálculo un día. */
function fechaCivil(valor){
  if(!valor) return null;
  if(valor instanceof Date){
    if(isNaN(valor)) return null;
    return new Date(valor.getFullYear(),valor.getMonth(),valor.getDate());
  }
  const m=String(valor).trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if(m){
    const d=new Date(+m[1],+m[2]-1,+m[3]);
    return (d.getFullYear()===+m[1]&&d.getMonth()===+m[2]-1&&d.getDate()===+m[3])?d:null;
  }
  const d=new Date(valor);
  return isNaN(d)?null:new Date(d.getFullYear(),d.getMonth(),d.getDate());
}
function diasEntre(desde,hasta){
  const a=fechaCivil(desde),b=fechaCivil(hasta);
  if(!a||!b) return null;
  return Math.round((b-a)/86400000);
}
function formatoFecha(d){
  const f=fechaCivil(d); if(!f) return "";
  return f.toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
}

const ORGANISMOS=[
 ["Hacienda / Agencia Tributaria",["agencia tributaria","hacienda","aeat"]],
 ["Seguridad Social",["seguridad social","tgss","inss"]],
 ["SEPE (empleo)",["sepe","servicio publico de empleo"]],
 ["Ayuntamiento / policía local",["ayuntamiento","policia local","multa de trafico","denuncia de trafico"]],
 ["Diputación / recaudación local",["diputacion provincial","diputacion","patronato de recaudacion","recaudacion provincial","organismo autonomo de recaudacion"]],
 ["Comunidad autónoma",["comunidad de madrid","consejeria"]],
 ["Juzgado",["juzgado","diligencias previas","procedimiento judicial"]],
 ["Empresa / banco",["banco","compania","operadora","factura"]]
];
/* peso = prioridad si varias señales conviven. Una mención condicional
   («en caso contrario, se procederá al embargo») no equivale a que el
   embargo ya sea efectivo: se marca como condicional y pierde peso. */
const TIPOS=[
 {id:"apremio",etiqueta:"Providencia de apremio",patrones:["providencia de apremio"],peso:90,nivel:"rojo",
  explicacion:"Parece un cobro forzoso de una deuda, normalmente con recargos.",
  paso:"Comprueba qué deuda es, si ya estaba pagada y qué plazo exacto da la notificación. Valora con ayuda cualificada si pagar, pedir fraccionamiento o recurrir; no decidas solo por este resumen."},
 {id:"embargo",etiqueta:"Embargo",patrones:["embargo","embargar"],peso:85,nivel:"rojo",
  explicacion:"Se menciona una posible retención de dinero o bienes por una deuda.",
  paso:"Comprueba si el embargo ya es efectivo o solo una advertencia futura, qué deuda es y qué cantidades podrían ser inembargables. Busca ayuda urgente (Servicios Sociales / justicia gratuita)."},
 {id:"resolucion-desestimatoria",etiqueta:"Resolución desestimatoria",patrones:["resolucion desestimatoria","se desestima","desestimar"],peso:75,nivel:"ambar",
  explicacion:"Parece que han denegado lo pedido.",
  paso:"Mira el motivo, si cabe recurso y su plazo exacto en la notificación; a veces basta aportar el documento que faltaba."},
 {id:"resolucion-estimatoria",etiqueta:"Resolución estimatoria",patrones:["resolucion estimatoria","se estima la solicitud","se concede","conceder la prestacion"],peso:75,nivel:"verde",
  explicacion:"Parece que han dado la razón o concedido lo pedido.",
  paso:"Comprueba importes, fechas y condiciones. Guarda la resolución y revisa si impone alguna obligación posterior."},
 {id:"requerimiento",etiqueta:"Requerimiento",patrones:["requerimiento","se le requiere","requiriendole"],peso:70,nivel:"ambar",
  explicacion:"Parece que piden documentos o corregir una solicitud.",
  paso:"Adjunta solo lo que piden, por el canal indicado, y guarda el justificante. Si no respondes, pueden cerrar tu solicitud."},
 {id:"subsanacion",etiqueta:"Subsanación",patrones:["subsan"],peso:70,nivel:"ambar",
  explicacion:"Parece que falta algo en una solicitud y dan plazo para completarlo.",
  paso:"Completa lo pedido dentro del plazo y guarda el justificante de registro."},
 {id:"sancion",etiqueta:"Sanción",patrones:["sancion","sancionador"],peso:65,nivel:"ambar",
  explicacion:"Se menciona una sanción impuesta o propuesta.",
  paso:"Revisa hechos, pruebas, si es propuesta o firme y el plazo de alegaciones o recurso antes de pagar."},
 {id:"denuncia",etiqueta:"Denuncia / multa",patrones:["denuncia","multa","boletin de denuncia"],peso:60,nivel:"ambar",
  explicacion:"Parece que atribuyen una infracción, por ejemplo una multa.",
  paso:"Decide con la notificación delante: pagar con descuento o alegar. En algunos procedimientos pagar puede cerrar la vía de alegar."},
 {id:"liquidacion",etiqueta:"Liquidación",patrones:["liquidacion"],peso:60,nivel:"ambar",
  explicacion:"Parece que calculan una cantidad a pagar.",
  paso:"Comprueba periodo, concepto e importe. Si no cuadra, pregunta por la revisión dentro del plazo indicado."},
 {id:"citacion",etiqueta:"Citación",patrones:["citacion","se le cita","comparecer"],peso:55,nivel:"ambar",
  explicacion:"Parece una citación para comparecer un día concreto.",
  paso:"Apunta día, hora, lugar y qué debes llevar. Si no puedes ir, avisa antes por escrito y guarda constancia."},
 {id:"recibo-tasa",etiqueta:"Recibo / tasa local",patrones:[],peso:62,nivel:"ambar",
  explicacion:"Es un recibo para pagar una tasa o un impuesto local. No es una multa: es el cobro periódico o anual de ese concepto.",
  paso:"Comprueba el concepto, el importe y el plazo de pago. Mira si ya está domiciliado en tu banco para no pagarlo dos veces. Si no cuadra, pregunta al organismo antes de que acabe el plazo."},
 {id:"notificacion",etiqueta:"Notificación",patrones:["notificacion"],peso:20,nivel:"gris",
  explicacion:"Comunicación oficial. Desde su entrega suelen contar los plazos.",
  paso:"Lee qué piden exactamente y busca la fecha límite y la vía de respuesta en el propio documento."}
];
const MARCAS_CONDICIONALES=[
 "en caso contrario","si no","de no ","en caso de","podra","podria",
 "se procedera","se procederia","advertiendole","advirtiendole",
 "podra interponer","podra recurrir","en el supuesto","llegado el caso"
];

function contexto(textoNorm,pos,radio){
  return textoNorm.slice(Math.max(0,pos-radio),pos+radio);
}
function esCondicional(textoNorm,pos){
  const c=contexto(textoNorm,pos,110);
  return MARCAS_CONDICIONALES.some(m=>c.includes(m));
}
function detectarTipos(texto){
  const t=normaliza(texto); const hallazgos=[];
  for(const tipo of TIPOS){
    let mejor=null;
    for(const patron of tipo.patrones){
      const p=normaliza(patron); let desde=0;
      while(true){
        const pos=t.indexOf(p,desde); if(pos<0) break;
        const condicional=esCondicional(t,pos);
        const candidato={tipo,patron,pos,condicional,
          puntos:tipo.peso+(pos<300?8:0)-(condicional?45:0)};
        if(!mejor||candidato.puntos>mejor.puntos) mejor=candidato;
        desde=pos+p.length;
      }
    }
    if(mejor) hallazgos.push(mejor);
  }
  /* Recibo/tasa local: hacen falta señales con contexto juntas. Una
     sola palabra («cuota», «tasa», «concepto») no basta. Pero una foto
     puede leer solo el encabezado y perder importe/plazo de la parte
     baja: organismo + concepto de tasa/impuesto ya clasifica, y
     también concepto + importe o plazo. Lo que falte se dirá después,
     sin inventarlo. */
  const senalesRecibo=[
    "importe a ingresar","plazo para el pago","plazo de pago","obligado al pago",
    "tasa de","impuesto sobre","recibo","cuota tarifa","importe principal",
    "concepto:","periodo:"].filter(f=>t.includes(f));
  const recibo=TIPOS.find(x=>x.id==="recibo-tasa");
  const conceptoRecibo=extraerConcepto(texto);
  const conceptoNorm=normaliza(conceptoRecibo||"");
  const conceptoTributario=/(^|\s)(tasa|impuesto|tributo|arbitrio)(\s|$)/.test(conceptoNorm);
  const hayOrganismo=!!extraerOrganismoExplicito(texto)||detectarOrganismos(texto).length>0;
  const hayImporte=extraerImportes(texto).length>0;
  const hayPlazo=!!extraerPlazoPago(texto)||extraerPlazos(texto).length>0||
    t.includes("plazo para el pago")||t.includes("plazo de pago");
  const reciboCompleto=senalesRecibo.length>=3&&
    (t.includes("importe a ingresar")||t.includes("plazo para el pago")||t.includes("obligado al pago"));
  const reciboParcial=(hayOrganismo&&conceptoTributario)||
    (!!conceptoRecibo&&(hayImporte||hayPlazo));
  if(recibo&&(reciboCompleto||reciboParcial))
    hallazgos.push({tipo:recibo,patron:senalesRecibo.slice(0,3).join(" + ")||"concepto",
      pos:Math.max(0,t.indexOf(senalesRecibo[0]||"concepto")),condicional:false,
      puntos:recibo.peso+Math.min(12,senalesRecibo.length*2)});
  return hallazgos.sort((a,b)=>b.puntos-a.puntos);
}
function detectarOrganismos(texto){
  const t=normaliza(texto); const lista=[];
  for(const [nombre,claves] of ORGANISMOS){
    const pos=Math.min(...claves.map(k=>{const i=t.indexOf(k);return i<0?Infinity:i;}));
    if(pos!==Infinity) lista.push({nombre,pos});
  }
  return lista.sort((a,b)=>a.pos-b.pos).map(x=>x.nombre);
}

const NUMEROS={un:1,una:1,uno:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,quince:15,veinte:20,treinta:30,sesenta:60,noventa:90};
const RE_NUM="(\\d{1,3}|un|una|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|quince|veinte|treinta|sesenta|noventa)";
function numero(s){return /^\d+$/.test(s)?+s:NUMEROS[s];}

function extraerPlazos(texto){
  const t=normaliza(texto); const plazos=[]; const vistos=new Set();
  const anade=(p,pos)=>{
    const clave=p.cantidad+"|"+p.unidad+"|"+p.modalidad+"|"+Math.floor(pos/40);
    if(vistos.has(clave)) return; vistos.add(clave);
    p.fragmento=String(texto).slice(Math.max(0,pos-55),pos+75).replace(/\s+/g," ").trim();
    plazos.push(p);
  };
  let m;
  const reDias=new RegExp(RE_NUM+"\\s*dias?\\s*(habiles|naturales)?","g");
  while((m=reDias.exec(t))){
    const cantidad=numero(m[1]); if(!cantidad) continue;
    const modalidad=m[2]==="habiles"?"habiles":(m[2]==="naturales"?"naturales":"no-especificado");
    anade({cantidad,unidad:"días",modalidad,
      etiquetaModalidad:modalidad==="habiles"?"días hábiles":modalidad==="naturales"?"días naturales":"días (el texto no dice si hábiles o naturales)",
      habiles:modalidad==="habiles"},m.index);
  }
  const reMeses=new RegExp(RE_NUM+"\\s*mes(?:es)?\\b","g");
  while((m=reMeses.exec(t))){
    const cantidad=numero(m[1]); if(!cantidad) continue;
    anade({cantidad,unidad:cantidad===1?"mes":"meses",modalidad:"meses",etiquetaModalidad:cantidad===1?"mes":"meses",meses:cantidad},m.index);
  }
  const reAnos=new RegExp(RE_NUM+"\\s*anos?\\b","g");
  while((m=reAnos.exec(t))){
    const cantidad=numero(m[1]);
    /* «80 años» en un recibo OCR no es un plazo: años solo con
       contexto claro de plazo y tope razonable. */
    if(!cantidad||cantidad>10) continue;
    const contextoPlazo=t.slice(Math.max(0,m.index-90),m.index+m[0].length+45);
    if(!/(plazo|dentro de|antes de|hasta|venc|prescri|recurso|alegar|pagar|ingreso|presentar|reclamar)/.test(contextoPlazo)) continue;
    anade({cantidad,unidad:cantidad===1?"año":"años",modalidad:"anos",etiquetaModalidad:cantidad===1?"año":"años",meses:cantidad*12},m.index);
  }
  return plazos;
}
function extraerPlazo(texto){return extraerPlazos(texto)[0]||null;}

function extraerImportes(texto){
  const r=[];const vistos=new Set();
  const anade=v=>{
    const limpio=String(v).replace(/\s+/g," ").trim();
    const clave=limpio.replace(/\s*(?:€|euros?)$/i,"").replace(/\./g,"");
    if(limpio&&!vistos.has(clave)&&r.length<5){vistos.add(clave);r.push(limpio);}
  };
  let m;
  /* Primero el importe principal etiquetado: en un recibo OCR hay
     muchos 0,00 y cuotas parciales que no deben taparlo. */
  const rePrincipal=/(?:importe\s+a\s+ingresar|importe\s+principal|total\s+a\s+pagar|importe\s+total|a\s+ingresar)\D{0,20}?(\d{1,3}(?:\.\d{3})*,\d{2}|\d+,\d{2})\s*(€|euros?)?/gi;
  while((m=rePrincipal.exec(texto))) anade(m[1]+(m[2]?" €":""));
  const re=/(\d{1,3}(?:\.\d{3})*(?:,\d{2})?|\d+(?:,\d{2})?)\s*(?:€|euros?)/gi;
  while((m=re.exec(texto))) anade(m[0]);
  /* Sin moneda solo con palabra de dinero delante, para no confundir
     fechas ni plazos: «cuota 140,00», «deuda 85,50». */
  const reContexto=/(?:cuota|importe|cantidad|deuda|pago|total|recibo|tasa|precio|saldo)\D{0,12}?(\d{1,3}(?:\.\d{3})*,\d{2}|\d+,\d{2})/gi;
  while((m=reContexto.exec(texto))) anade(m[1]);
  const sinCeros=r.filter(x=>!/^0,00/.test(x));
  return sinCeros.length?sinCeros:r;
}
function importePrincipalDe(texto,importes){
  const m=String(texto??"").match(/(?:importe\s+a\s+ingresar|importe\s+principal|total\s+a\s+pagar|importe\s+total|a\s+ingresar)\D{0,20}?(\d{1,3}(?:\.\d{3})*,\d{2}|\d+,\d{2})\s*(€|euros?)?/i);
  if(m) return m[1]+" €";
  return null;
}
function valorLineaBonito(v){
  const limpio=String(v??"").replace(/\s+/g," ").replace(/[|]+$/,"").trim();
  if(!limpio) return null;
  if(limpio===limpio.toUpperCase())
    return limpio.toLowerCase().replace(/(^|\s)([a-záéíóúñ])/g,(x,a,b)=>a+b.toUpperCase())
      .replace(/\b(De|Del|La|El|Los|Las|Y)\b/g,x=>x.toLowerCase());
  return limpio;
}
/* Organismo explícito del encabezado OCR: «ORGANISMO: X» manda;
   Diputación/Ayuntamiento/Patronato del membrete lo completa. */
function cortarValorOcr(v){
  let limpio=String(v??"").replace(/\s+/g," ").trim();
  /* OCR aplana columnas: «TORREMOLINOS Fecha Límite de Pago ·
     Diputación… Periodo Voluntario Ejemplar Para E» no es el nombre. */
  const corte=limpio.search(/\s+(?:Fecha\b|Periodo\b|Per[ií]odo\b|Ejemplar\b|Diputaci[oó]n\b|CARTA\s+DE\s+PAGO\b|CONCEPTO\s*:|Obligado\s+al\s+pago\b|·)/i);
  if(corte>0) limpio=limpio.slice(0,corte);
  return limpio.replace(/[·|\-:]+$/,"").trim();
}
function extraerOrganismoExplicito(texto){
  const t=String(texto??"");
  const partes=[];
  const mOrg=t.match(/organismo\s*:\s*([^\n\r|]{2,90})/i);
  if(mOrg){const v=valorLineaBonito(cortarValorOcr(mOrg[1])); if(v) partes.push(v);}
  const membrete=[
    /diputaci[oó]n\s+provincial\s+de\s+[A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]{1,40}/i,
    /ayuntamiento\s+de\s+[A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]{1,40}/i,
    /patronato\s+de\s+recaudaci[oó]n(?:\s+provincial)?/i,
    /organismo\s+aut[oó]nomo\s+de\s+recaudaci[oó]n[^\n\r|]{0,40}/i];
  for(const re of membrete){
    const m=t.match(re);
    if(m){const v=valorLineaBonito(cortarValorOcr(m[0]));
      if(v&&!partes.some(x=>normaliza(x)===normaliza(v))) partes.push(v);
      if(partes.length>=2) break;}
  }
  return partes.length?partes.join(" · "):null;
}
function extraerConcepto(texto){
  const m=String(texto??"").match(/concepto\s*:\s*([^\n\r|]{3,90})/i);
  if(!m) return null;
  /* Sin inventar: si OCR lee «1.8.1. (urbana…) 16/09/2024», se deja
     legible tal cual pero sin la fecha pegada al concepto. */
  const limpio=cortarValorOcr(m[1])
    .replace(/\b\d{1,2}[\/-]\d{1,2}[\/-]\d{2,4}\b/g," ")
    .replace(/\s+/g," ").replace(/[·|\-:]+$/,"").trim();
  return limpio.length>=3?valorLineaBonito(limpio):null;
}
/* Plazo de pago con fechas escritas, típico de recibos:
   «Plazo para el pago 16/09/2026 al 30/11/2026». */
function extraerPlazoPago(texto){
  const crudo=String(texto??"");
  const m=crudo.match(/plazo\s+(?:para\s+el\s+pago|de\s+pago)\D{0,25}?(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})\s*(?:al|a|-|–|hasta(?:\s+el)?)\s*(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})/i);
  if(!m){
    /* «Fecha Límite de Pago 16/09/2024» manda como plazo del recibo. */
    const limite=crudo.match(/fecha\s+l[ií]mite\s+de\s+pago\D{0,20}?(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})/i)
      ||crudo.match(/fecha\s+fin\s+voluntaria\D{0,20}?(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})/i);
    if(!limite) return null;
    const hasta=fechaCartaValida(+limite[1],+limite[2],+limite[3]);
    if(!hasta) return null;
    const fmtLimite=d=>String(d.getDate()).padStart(2,"0")+"/"+String(d.getMonth()+1).padStart(2,"0")+"/"+d.getFullYear();
    return {desde:null,hasta:fmtLimite(hasta),desdeFecha:null,hastaFecha:hasta,
      texto:"hasta el "+fmtLimite(hasta),esFechaLimite:true};
  }
  const desde=fechaCartaValida(+m[1],+m[2],+m[3]);
  const hasta=fechaCartaValida(+m[4],+m[5],+m[6]);
  if(!desde||!hasta) return null;
  const fmt=d=>String(d.getDate()).padStart(2,"0")+"/"+String(d.getMonth()+1).padStart(2,"0")+"/"+d.getFullYear();
  return {desde:fmt(desde),hasta:fmt(hasta),desdeFecha:desde,hastaFecha:hasta,
    texto:fmt(desde)+" al "+fmt(hasta)};
}
/* Fechas escritas en el texto, tal cual aparecen («plazo hasta el
   30/11/2026»). No son la fecha de la carta ni un día límite calculado:
   se muestran como dato detectado y se avisa si el año parece errata. */
function extraerFechasMencionadas(texto){
  const r=[];const vistos=new Set();let m;
  const re=/\b(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})\b/g;
  while((m=re.exec(String(texto??"")))&&r.length<5){
    const dia=+m[1],mes=+m[2],ano=+m[3];
    if(dia<1||dia>31||mes<1||mes>12) continue;
    if(vistos.has(m[0])) continue; vistos.add(m[0]);
    r.push({texto:m[0],dia,mes,ano,anoRaro:ano<2000||ano>2100});
  }
  return r;
}

/* Cómputo orientativo, empezando el día siguiente a la notificación.
   - Meses/años: de fecha a fecha; si el mes destino no tiene ese día
     (31 de enero + 1 mes), vence el último día de ese mes (28/29 feb).
   - Días hábiles: excluye sábados y domingos, NO festivos (no hay
     calendario oficial cargado): la fecha real puede ser posterior.
   - Días naturales: cuentan todos los días.
   - Sin modalidad: no se asume ninguna; el llamador muestra ambas.
   Si el último día cae en fin de semana/festivo, en muchos procedimientos
   se prorroga al siguiente hábil, pero no en todos: hay que confirmarlo. */
function sumarPlazo(desde,plazo){
  const inicio=fechaCivil(desde); if(!inicio||!plazo) return null;
  if(plazo.meses){
    const destino=new Date(inicio.getFullYear(),inicio.getMonth()+plazo.meses,1);
    const ultimoDia=new Date(destino.getFullYear(),destino.getMonth()+1,0).getDate();
    return new Date(destino.getFullYear(),destino.getMonth(),Math.min(inicio.getDate(),ultimoDia));
  }
  const d=new Date(inicio); let n=plazo.cantidad;
  const habiles=plazo.modalidad==="habiles"||plazo.habiles===true;
  while(n>0){
    d.setDate(d.getDate()+1);
    if(!habiles||(d.getDay()!==0&&d.getDay()!==6)) n--;
  }
  return d;
}
function limitesDePlazo(fechaNotificacion,plazo){
  if(!fechaNotificacion||!plazo) return {};
  if(plazo.modalidad==="no-especificado"){
    return {
      limiteNaturales:sumarPlazo(fechaNotificacion,{...plazo,modalidad:"naturales",habiles:false}),
      limiteHabiles:sumarPlazo(fechaNotificacion,{...plazo,modalidad:"habiles",habiles:true})
    };
  }
  return {limite:sumarPlazo(fechaNotificacion,plazo)};
}

/* Fecha de la carta: solo si consta como fecha del documento
   («Fecha: …», «emitida/dictada/firmada el …», «Madrid, a …»).
   Nunca se deduce de un plazo, de la notificación, del nacimiento,
   de los hechos ni de una comparecencia: si no consta así, null. */
const MESES_CARTA={enero:1,febrero:2,marzo:3,abril:4,mayo:5,junio:6,julio:7,agosto:8,septiembre:9,setiembre:9,octubre:10,noviembre:11,diciembre:12};
function fechaCartaValida(dia,mes,ano){
  if(ano<100) ano+=2000;
  if(ano<1990||ano>2100) return null;
  const d=new Date(ano,mes-1,dia);
  return (d.getFullYear()===ano&&d.getMonth()===mes-1&&d.getDate()===dia)?d:null;
}
function extraerFechaCarta(texto){
  const t=String(texto??"");
  const etiqueta="(?:fecha(?:\\s+de\\s+(?:la\\s+)?(?:carta|resoluci[oó]n|emisi[oó]n|firma|documento))?|emitida\\s+el|dictada\\s+el|firmada\\s+el|expedida\\s+el)";
  let m=t.match(new RegExp(etiqueta+"\\s*[:\\-]?\\s*(\\d{1,2})\\s+de\\s+(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)\\s+de\\s+(\\d{4})","i"));
  if(m) return fechaCartaValida(+m[1],MESES_CARTA[m[2].toLowerCase()],+m[3]);
  m=t.match(new RegExp(etiqueta+"\\s*[:\\-]?\\s*(\\d{1,2})[\\/\\-](\\d{1,2})[\\/\\-](\\d{2,4})","i"));
  if(m) return fechaCartaValida(+m[1],+m[2],+m[3]);
  m=t.match(/(?:^|\n)\s*[A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]{1,30},\s*a\s+(\d{1,2})\s+de\s+(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)\s+de\s+(\d{4})/);
  if(m) return fechaCartaValida(+m[1],MESES_CARTA[m[2].toLowerCase()],+m[3]);
  m=t.match(/(?:^|\n)\s*[A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]{1,30},\s*(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})\s*(?:\n|$)/);
  if(m) return fechaCartaValida(+m[1],+m[2],+m[3]);
  return null;
}
/* Enlace oficial: solo el que consta en el propio texto y apunta a un
   dominio oficial reconocible. Se quitan parámetros y fragmento, que
   pueden llevar datos del caso. Si no consta, null: no se inventa. */
function extraerEnlaceOficial(texto){
  const urls=String(texto??"").match(/https?:\/\/[^\s<>"')]+/gi)||[];
  for(const cruda of urls){
    try{
      const u=new URL(cruda.replace(/[.,;:]+$/,""));
      const h=u.hostname.toLowerCase();
      if(h.endsWith(".gob.es")||h==="seg-social.es"||h.endsWith(".seg-social.es"))
        return u.origin+u.pathname;
    }catch(e){/* URL ilegible: se ignora, no se inventa otra */}
  }
  return null;
}

function analizar(texto,fechaNotificacion,hoy){
  const t=normaliza(texto);
  const organismos=detectarOrganismos(texto);
  const organismoExplicito=extraerOrganismoExplicito(texto);
  const organismo=organismoExplicito||organismos[0]||"No identificado con seguridad";
  const hallazgos=detectarTipos(texto);
  const principal=hallazgos[0]||null;
  const tipo=principal?principal.tipo:null;
  const plazos=extraerPlazos(texto).map(p=>({...p,...limitesDePlazo(fechaNotificacion,p)}));
  const plazo=plazos[0]||null;
  const importes=extraerImportes(texto);
  const fechaCarta=extraerFechaCarta(texto);
  const enlaceOficial=extraerEnlaceOficial(texto);
  const fechasMencionadas=extraerFechasMencionadas(texto);
  const concepto=extraerConcepto(texto);
  const plazoPago=extraerPlazoPago(texto);
  const importePrincipal=importePrincipalDe(texto,importes);
  const textoCorto=String(texto).trim().length<140||String(texto).trim().split(/\s+/).length<22;

  /* Fecha límite principal: la más temprana de las calculadas, solo como
     señal de urgencia orientativa. Si la modalidad no consta, se usa la
     interpretación natural (la más temprana) para no dar falsa calma. */
  let fechaLimite=plazoPago?plazoPago.hastaFecha:null;
  if(!plazoPago) for(const p of plazos){
    for(const f of [p.limite,p.limiteNaturales,p.limiteHabiles]){
      if(f&&(!fechaLimite||f<fechaLimite)) fechaLimite=f;
    }
  }
  const diasRestantes=fechaLimite?diasEntre(hoy||new Date(),fechaLimite):null;

  let nivel=tipo?tipo.nivel:"gris";
  if(principal&&principal.condicional&&nivel==="rojo") nivel="ambar";
  let motivo="";
  if(diasRestantes!==null){
    if(diasRestantes<0){nivel="rojo";motivo=(tipo&&tipo.id==="recibo-tasa")
      ?"El plazo de pago que indica el recibo ya ha pasado. Comprueba si ya estaba pagado o domiciliado; si no, pregunta al organismo cuanto antes, porque pueden aplicarse recargos."
      :"Según la fecha de notificación indicada, algún plazo mencionado podría haber vencido. Aun así, pregunta cuanto antes: a veces cabe recurso, reapertura o el cómputo es otro.";}
    else if(diasRestantes<=5){nivel="rojo";motivo="Quedan pocos días según el cálculo orientativo más prudente.";}
    else if(diasRestantes<=15&&nivel==="verde"){nivel="ambar";motivo="Hay un plazo corriendo: no lo dejes para el final.";}
  }

  const advertencias=[
    "No tomes decisiones de pago o de recurso basándote únicamente en este resultado: es una clasificación por palabras clave, no una lectura jurídica completa."
  ];
  if(hallazgos.length>1) advertencias.push("El texto contiene señales de varios tipos de documento ("+hallazgos.map(h=>h.tipo.etiqueta.toLowerCase()).join(", ")+"). La clasificación principal es la señal más fuerte, no una certeza.");
  if(principal&&principal.condicional) advertencias.push("La señal principal aparece en un contexto condicional («si no…», «en caso contrario…»): puede ser una advertencia de algo futuro, no un hecho ya efectivo.");
  if(plazos.length>1) advertencias.push("Se han detectado varios plazos. Pueden corresponder a trámites distintos (pagar, alegar, recurrir…): no los mezcles.");
  if(plazos.some(p=>p.modalidad==="no-especificado")) advertencias.push("Algún plazo no dice si es en días hábiles o naturales: se muestran ambas interpretaciones y ninguna debe darse por segura.");
  if(plazos.some(p=>p.modalidad==="habiles")) advertencias.push("El cálculo en días hábiles excluye sábados y domingos pero no festivos, porque no hay calendario oficial cargado: la fecha real puede ser posterior.");
  if(fechaLimite&&(fechaLimite.getDay()===0||fechaLimite.getDay()===6)) advertencias.push("La fecha orientativa cae en fin de semana: en muchos procedimientos el plazo se prorroga al siguiente día hábil, pero no en todos. Confírmalo.");

  let certezaNivel="baja",certeza;
  if(tipo&&!principal.condicional&&hallazgos.length===1&&(organismos.length||organismoExplicito)){
    certezaNivel="media";
    certeza="Media: una sola señal clara y organismo reconocido, pero sigue siendo clasificación por reglas, no lectura jurídica completa.";
  }else if(tipo){
    certeza="Baja-media: hay señales, pero con ambigüedad (varios tipos, contexto condicional u organismo no claro). Lee el documento entero.";
  }else{
    certeza="Baja: no se reconoció el tipo; hace falta leer el documento entero o pedir ayuda presencial.";
  }

  const SI_NO={
    "apremio":"La deuda puede seguir en cobro forzoso, con recargos, y llegar a un embargo. No lo dejes dormir: pregunta cuanto antes qué opciones tienes.",
    "embargo":"Pueden retener dinero o bienes hasta cubrir la deuda. Busca ayuda urgente para comprobar cantidades y límites.",
    "resolucion-desestimatoria":"La denegación puede quedar firme y cerrarse el plazo para recurrir o aportar lo que faltaba.",
    "resolucion-estimatoria":"Probablemente nada malo, pero comprueba condiciones y fechas: algunas concesiones exigen justificar después.",
    "requerimiento":"Pueden cerrar tu solicitud como si la hubieras retirado (desistimiento).",
    "subsanacion":"Pueden tenerte por desistido y archivar la solicitud.",
    "sancion":"La sanción puede hacerse firme y exigirse con recargos; también puede perderse el descuento por pronto pago si lo había.",
    "denuncia":"La multa puede hacerse firme, perder el descuento y acabar en cobro forzoso.",
    "liquidacion":"La cantidad puede exigirse con recargos si vence el plazo de pago.",
    "recibo-tasa":"Si no pagas dentro del plazo, pueden aplicarse recargos y la deuda puede pasar a cobro forzoso. No sabemos el recargo concreto de tu caso: pregúntalo al organismo. Comprueba también si ya está domiciliado, para no pagarlo dos veces.",
    "citacion":"No comparecer puede tener consecuencias según el procedimiento: avisa antes si no puedes ir.",
    "notificacion":"Los plazos pueden seguir corriendo aunque no la leas. Localiza qué piden y hasta cuándo."
  };
  const siNo=SI_NO[r_tipoId(tipo)]||"No lo sabemos sin leer el documento entero: localiza qué piden, qué plazo dan y qué advierten si no respondes.";
  function r_tipoId(t){return t?t.id:null;}
  const glosario=(typeof window!=="undefined"&&window.BC_DATOS?window.BC_DATOS.glosario:[])
    .filter(([k])=>t.includes(normaliza(k)));

  return {organismo,organismos,
    tipo:tipo?tipo.etiqueta:"Documento sin clasificar",
    tipoId:tipo?tipo.id:null,condicional:!!(principal&&principal.condicional),
    tiposDetectados:hallazgos.map(h=>({etiqueta:h.tipo.etiqueta,patron:h.patron,condicional:h.condicional})),
    explicacion:tipo?tipo.explicacion:"No hemos reconocido el tipo de documento con las reglas actuales.",
    nivel,siguientePaso:tipo?tipo.paso:"Lee el encabezado y busca: qué te piden, qué plazo dan y dónde responder o recurrir.",
    plazo,plazos,importes,fechaLimite,diasRestantes,motivo,glosario,fechaCarta,enlaceOficial,fechasMencionadas,textoCorto,
    certeza,certezaNivel,advertencias,siNo,concepto,plazoPago,importePrincipal,
    respuestaSugerida:sugerirRespuesta(texto,{tipoId:tipo?tipo.id:null})};
}


/* Respuesta sugerida automática: la persona no tiene que adivinar qué
   tipo de escrito es su carta. Solo se sugiere un borrador cuando las
   señales encajan con una de las seis plantillas; si no encaja con
   seguridad (apremio, embargo, liquidación, resolución, citación o
   carta sin clasificar) se devuelve null y la interfaz lo dice en vez
   de hacerle elegir uno al azar. Sugerir no valida la plantilla: sigue
   siendo un borrador pendiente de revisión jurídica profesional. */
function sugerirRespuesta(texto,analisis){
  const t=normaliza(texto);
  const tiene=(...frases)=>frases.some(f=>t.includes(f));
  const tipoId=analisis&&analisis.tipoId!==undefined?analisis.tipoId
    :((detectarTipos(texto)[0]||{}).tipo||{}).id||null;
  if(t.includes("vuelo")&&tiene("retraso","cancelacion","cancelado","denegacion de embarque","aerolinea"))
    return {plantillaId:"reclamacion-vuelo",
      motivo:"Tu carta habla de un vuelo con retraso, cancelación o denegación de embarque."};
  if(t.includes("fianza")&&tiene("alquiler","arrendador","arrendatario","llaves","vivienda"))
    return {plantillaId:"fianza-alquiler",
      motivo:"Tu carta habla de la fianza de un alquiler."};
  if(tiene("dar de baja","doy de baja","baja del servicio","solicitud de baja","cesen los cobros","cese de cobros"))
    return {plantillaId:"baja-servicio",
      motivo:"Parece que quieres dar de baja un servicio y que dejen de cobrarte."};
  if(tiene("hoja de reclamaciones","reclamacion de consumo","cobro indebido","cargo indebido"))
    return {plantillaId:"reclamacion-consumo",
      motivo:"Parece una reclamación a una empresa por un cobro o un servicio."};
  if(tipoId==="requerimiento"||tipoId==="subsanacion")
    return {plantillaId:"subsanacion",
      motivo:"Te piden aportar o corregir algo de tu solicitud: la respuesta es atender ese requerimiento, punto por punto."};
  if((tipoId==="denuncia"||tipoId==="sancion")&&
     !tiene("resolucion sancionadora","resolucion por la que se impone","sancion firme","recurso de reposicion","recurso de alzada"))
    return {plantillaId:"alegacion-multa",
      motivo:"Parece una denuncia o propuesta de sanción todavía en fase de alegaciones. Si ya hubiera una resolución dictada, este borrador no sirve: compruébalo en tu carta."};
  return null;
}

/* Calendario .ics generado en el dispositivo: recordatorio orientativo
   el día de la fecha límite estimada, con aviso el día anterior. No es
   la fecha legal segura: el propio evento lo dice. */
function fechaICS(d){
  const f=fechaCivil(d); if(!f) return "";
  return f.getFullYear()+String(f.getMonth()+1).padStart(2,"0")+String(f.getDate()).padStart(2,"0");
}
function escaparICS(t){return String(t??"").replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\n/g,"\\n");}
function generarICS(fechaLimite,titulo){
  const inicio=fechaICS(fechaLimite); if(!inicio) return null;
  const finD=fechaCivil(fechaLimite); finD.setDate(finD.getDate()+1);
  const ahora=new Date();
  const sello=ahora.getUTCFullYear()+String(ahora.getUTCMonth()+1).padStart(2,"0")+String(ahora.getUTCDate()).padStart(2,"0")+"T"+String(ahora.getUTCHours()).padStart(2,"0")+String(ahora.getUTCMinutes()).padStart(2,"0")+String(ahora.getUTCSeconds()).padStart(2,"0")+"Z";
  return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Burocracia Cero//ES","CALSCALE:GREGORIAN",
    "BEGIN:VEVENT","UID:burocracia-cero-"+inicio+"@local","DTSTAMP:"+sello,
    "DTSTART;VALUE=DATE:"+inicio,"DTEND;VALUE=DATE:"+fechaICS(finD),
    "SUMMARY:"+escaparICS(titulo||"Fecha límite orientativa de tu carta"),
    "DESCRIPTION:"+escaparICS("Recordatorio orientativo calculado por Burocracia Cero. Confirma el plazo real en tu notificación: festivos, modalidad (hábiles/naturales) y régimen del procedimiento pueden cambiarlo. No decidas pagos ni recursos solo por este recordatorio."),
    "BEGIN:VALARM","TRIGGER:-P1D","ACTION:DISPLAY","DESCRIPTION:Mañana vence el plazo orientativo de tu carta. Confírmalo en la notificación.","END:VALARM",
    "END:VEVENT","END:VCALENDAR"].join("\r\n");
}
/* Compartir: texto genérico de la herramienta. Nunca incluye la carta,
   el resultado, importes ni organismos detectados. */
function textoCompartir(url){
  return "He usado Burocracia Cero para entender una carta de la Administración. Puedes empezar sin enviar tus datos a ninguna IA. Pruébalo"+(url?": "+url:"");
}
/* Semáforo honesto de tres estados. «Entendido» solo dice que hemos
   reconocido qué tipo de carta parece: nunca que no corra prisa. */
function estadoResultado(r){
  if(r.nivel==="verde"&&r.respuestaSugerida!==undefined&&r.tipoId==="resolucion-estimatoria")
    return {clave:"entendido",icono:"✓",titulo:"Entendido",
      frase:"Hemos entendido qué tipo de carta parece. No significa que no corra prisa: confirma el plazo en tu carta."};
  /* Carta seria no es lo mismo que herramienta insegura: el rojo
     habla del riesgo de la carta (apremio/embargo), no de una duda
     sobre la lectura. La falta de borrador seguro se explica en su
     bloque, como decisión prudente. */
  if(r.tipoId==="apremio"||r.tipoId==="embargo"||(r.nivel==="rojo"&&r.tipoId!=="recibo-tasa"))
    return {clave:"ayuda",icono:"!",titulo:"Esta carta es seria: busca ayuda presencial",
      frase:r.tipoId==="embargo"
        ?"Un embargo puede quitarte dinero o bienes si no actúas. Por eso conviene pedir ayuda presencial. Guarda la fecha y lleva tu carta original."
        :"Un apremio es un cobro forzoso y puede acabar en embargo si no actúas. Por eso conviene pedir ayuda presencial. Guarda la fecha y lleva tu carta original."};
  if(r.tipoId==="recibo-tasa"&&r.diasRestantes!==null&&r.diasRestantes!==undefined&&r.diasRestantes<0)
    return {clave:"ayuda",icono:"!",titulo:"El plazo de pago ya ha pasado",
      frase:"Comprueba si el recibo ya estaba pagado o domiciliado en tu banco. Si no, pregunta al organismo cuanto antes: pueden aplicarse recargos."};
  if(r.tipoId==="recibo-tasa")
    return {clave:"plazo",icono:"◷",titulo:"Es un recibo para pagar: revisa el plazo",
      frase:"Comprueba el importe y si ya está domiciliado, para no pagarlo dos veces. Confirma el último día de pago en el recibo original."};
  if(r.textoCorto)
    return {clave:"calma",icono:"i",titulo:"Con tan poco texto no podemos explicarla bien",
      frase:"Pega un trozo más grande de tu carta o prueba con el ejemplo. Sin prisa: no pasa nada por intentarlo otra vez."};
  if(!r.tipoId)
    return {clave:"calma",icono:"i",titulo:"No reconocemos este tipo de carta",
      frase:"Hay texto suficiente, pero no encaja con los tipos que conocemos. No inventamos una explicación: mira el encabezado, quién la firma y qué te piden, o pide ayuda presencial con la carta original."};
  if(!r.respuestaSugerida)
    return {clave:"plazo",icono:"◷",titulo:"Revisa el plazo",
      frase:"Para esta carta no ofrecemos un borrador seguro, así que no te hacemos elegir uno al azar. Guarda la fecha y confírmala en tu carta original."};
  return {clave:"plazo",icono:"◷",titulo:"Revisa el plazo",
    frase:"Hemos reconocido la carta, pero el plazo manda. Confírmalo en tu carta original antes de actuar."};
}
const TEXTO_EJEMPLO_APREMIO="AGENCIA TRIBUTARIA. Providencia de apremio. Transcurrido el plazo de ingreso en periodo voluntario sin haberse efectuado el pago de la deuda de 342,18 euros, se dicta providencia de apremio, requiriéndole para que en el plazo de 10 días hábiles efectúe el pago, advirtiéndole de que, en caso contrario, se procederá al embargo de sus bienes. Contra esta providencia podrá interponer recurso de reposición en el plazo de un mes.";
function esTextoEjemplo(texto){
  const t=String(texto??"").trim();
  return t===TEXTO_EJEMPLO_APREMIO||t.startsWith("Ejemplo ficticio.");
}
/* Tarjeta compartible sin datos personales: solo tipo genérico,
   estado prudente del plazo y siguiente paso genérico. Nunca el
   texto de la carta, ni organismo, ni fechas personales. */
/* Distinción de confianza en el resultado: lo detectado en el texto
   frente a nuestra interpretación orientativa. Lo que no consta se
   dice con anti-vacío, nunca se rellena por deducción. */
function distincionResultado(r,fechaImportante){
  const organismo=r.organismo&&r.organismo!=="No identificado con seguridad"?r.organismo:null;
  const fechaCarta=fechaCivil(r.fechaCarta);
  const dice=[];const faltan=[];
  if(organismo) dice.push("Organismo: "+organismo); else faltan.push("organismo");
  if(r.concepto) dice.push("Concepto: "+r.concepto);
  if(fechaCarta) dice.push("Fecha de la carta: "+formatoFecha(fechaCarta)); else faltan.push("fecha de la carta");
  if(r.plazoPago) dice.push("Plazo para el pago: "+r.plazoPago.texto);
  else if(r.plazos&&r.plazos.length)
    dice.push("Plazo mencionado: "+r.plazos.map(x=>x.cantidad+" "+x.etiquetaModalidad).join("; "));
  else if(r.fechasMencionadas&&r.fechasMencionadas.length)
    dice.push("Fecha que aparece: "+r.fechasMencionadas.map(f=>f.texto+(f.anoRaro?" (revisa el año, parece una errata)":"")).join(", "));
  else faltan.push("plazo");
  if(r.importePrincipal) dice.push("Importe principal: "+r.importePrincipal);
  else if(r.importes&&r.importes.length) dice.push("Importe que aparece: "+r.importes.join(", "));
  else faltan.push("importe");
  if(r.enlaceOficial) dice.push("Enlace oficial: "+r.enlaceOficial); else faltan.push("enlace oficial");
  if(faltan.length)
    dice.push("No consta en lo que has pegado: "+faltan.join(", ")+". Míralo en el encabezado o el pie.");
  const entendemos=r.tipoId==="recibo-tasa"?[
    "Es un recibo para pagar"+(r.concepto?": "+r.concepto.toLowerCase():" una tasa o impuesto local")+(r.importePrincipal?". Importe principal: "+r.importePrincipal:"")+".",
    "Qué tienes que hacer: "+r.siguientePaso,
    "Qué plazo tienes: "+(r.plazoPago?(r.plazoPago.desde?("puedes pagar del "+r.plazoPago.texto+". Confírmalo en el recibo original."):("el último día de pago que indica el recibo es el "+r.plazoPago.hasta+". Confírmalo en el recibo original.")):((r.plazos&&r.plazos.length&&fechaImportante)?fechaImportante:"No consta el plazo de pago en lo que hemos leído. Míralo en la parte baja del recibo original, donde suele poner «Plazo para el pago».")),
    ...(!r.importePrincipal&&!(r.importes&&r.importes.length)?["Importe: no consta en lo que hemos leído. Míralo en la parte baja del recibo original, donde suele poner «Importe a ingresar»."]:[]),
    "Si no pagas en plazo: "+r.siNo
  ]:r.tipoId?[
    "Parece: "+r.tipo+(r.condicional?" (se menciona como posibilidad, puede no ser efectivo todavía)":"")+(organismo?" de "+organismo:"")+". "+r.explicacion,
    "Qué te piden: "+r.siguientePaso,
    "Qué plazo tienes: "+(fechaImportante||"No hemos encontrado un plazo claro. Compruébalo en tu carta original.")
  ]:[
    "Con lo pegado no sabemos qué tipo de carta es, y no inventamos una explicación.",
    r.textoCorto?"Pega un trozo más grande, con el encabezado y el párrafo donde te piden algo."
      :"Mira el encabezado, quién la firma y el párrafo donde te piden algo. Si hay dinero o un plazo corto en juego, pide ayuda presencial."
  ];
  return {dice,entendemos};
}
function tarjetaResumen(r){
  const estado=estadoResultado(r);
  const plazo=r.plazoPago
    ? "La carta indica este plazo de pago: "+r.plazoPago.texto+". Confírmalo en la carta original."
    : r.plazos&&r.plazos.length
    ? "La carta indica este plazo: "+r.plazos.map(p=>p.cantidad+" "+p.etiquetaModalidad).join("; ")+". Confírmalo en la carta original."
    : "No hemos encontrado un plazo claro. Conviene comprobarlo cuanto antes.";
  return {titulo:"Mi carta, en palabras sencillas",tipo:r.tipo,estado:estado.titulo,plazo,
    paso:r.siguientePaso,
    texto:"Mi carta, en palabras sencillas\nTipo de carta: "+r.tipo+"\nEstado: "+estado.titulo+"\nPlazo: "+plazo+"\nSiguiente paso: "+r.siguientePaso+"\n"+selloGenerado()};
}

/* Ficha de orientación ciudadana para llevar impresa. Se genera en el
   dispositivo y, por defecto, no incluye el texto original, nombres,
   DNI ni importes: solo la explicación orientativa y qué verificar. */
/* Privacidad por modalidad: mismo texto junto al modo activo y en
   la ficha A4. Sin absolutos: el alojamiento registra la visita y la
   IA externa solo envía si la persona la activa. */
function privacidadModo(modo){
  if(modo==="foto") return "Privacidad en este modo: tu foto se lee en tu móvil o tu ordenador y no se envía a ningún servidor por esta herramienta. La primera vez se descarga código y datos de español de terceros (Tesseract.js desde jsDelivr, unos 6 MB); esos servidores verán tu conexión. El alojamiento registra la visita.";
  if(modo==="byok") return "Privacidad en este modo: si explicas con este modo, tu carta se envía a Groq, la empresa configurada. El alojamiento registra la visita.";
  if(modo==="local") return "Privacidad en este modo: tu carta se procesa en tu navegador y no se envía a una IA externa por esta herramienta. Se descarga código y un modelo de terceros; esos servidores registran la conexión. El alojamiento registra la visita.";
  return "Privacidad en este modo: tu carta se lee en tu móvil o tu ordenador. No se envía a una IA en el modo básico. El alojamiento registra la visita.";
}
function nombreModo(modo){return modo==="byok"?"IA externa con tu clave":modo==="local"?"IA en tu navegador":modo==="foto"?"foto leída en tu móvil":"básico";}
/* Foto de la carta (v0.7.2): OCR en el dispositivo con Tesseract.js,
   cargado solo tras confirmar. Nada se descarga al entrar. La foto
   no sale del móvil; se descarga código/datos de terceros. */
/* Versión fijada (5.1.1) para que el SRI sea verificable: con "@5"
   el archivo cambiaría sin avisar y el hash dejaría de valer. El SRI
   cubre el script principal; worker/core/datos los carga Tesseract
   por dentro y no admiten integrity desde aquí. */
const OCR_FOTO={script:"https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js",
  scriptIntegrity:"sha384-GJqSu7vueQ9qN0E9yLPb3Wtpd7OrgK8KmYzC8T1IysG1bcvxvIO4qtYR/D3A991F",
  workerPath:"https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/worker.min.js",
  corePath:"https://cdn.jsdelivr.net/npm/tesseract.js-core@5.1.1",
  langPath:"https://cdn.jsdelivr.net/npm/@tesseract.js-data/spa@1.0.0/4.0.0_best_int",
  idioma:"spa",pesoAproximadoMB:6,maxFotoBytes:20*1024*1024};
function validarFotoArchivo(archivo){
  if(!archivo) return {ok:false,mensaje:"No hemos recibido ninguna foto. Elige una imagen de tu carta, o pega el texto en la caja."};
  if(archivo.type&&!String(archivo.type).startsWith("image/"))
    return {ok:false,mensaje:"Eso no parece una foto. Elige una imagen de tu carta, o pega el texto en la caja."};
  if(typeof archivo.size==="number"&&archivo.size>OCR_FOTO.maxFotoBytes)
    return {ok:false,mensaje:"Esa foto pesa demasiado para leerla en el móvil (más de 20 MB). No pasa nada: prueba con una foto más ligera, copia el texto con Texto en vivo en iPhone o Google Lens en Android, o pégalo en la caja."};
  return {ok:true,mensaje:""};
}
function limpiarTextoFoto(texto){
  return String(texto??"").replace(/\r\n?/g,"\n")
    .split("\n").map(l=>l.replace(/[ \t]+/g," ").trim()).join("\n")
    .replace(/\n{3,}/g,"\n\n").trim();
}
function textoFotoUtil(texto){return limpiarTextoFoto(texto).length>=30;}
const NO_IDENTIFICADO="No identificado en el texto analizado — comprobar en el encabezado o pie de la notificación";
function fichaOrientacion(r,opciones){
  const o=opciones||{};
  const accion=accionPrincipal(r);
  let fecha=o.fecha?new Date(o.fecha):new Date();
  if(isNaN(fecha)) fecha=new Date();
  const fechaTexto=fecha.toLocaleDateString("es-ES",{day:"numeric",month:"long",year:"numeric"});
  /* Contexto mínimo para quien atiende, sin texto íntegro ni datos
     personales. Lo que no consta se dice, no se deja en blanco. */
  const organismoConocido=r.organismo&&r.organismo!=="No identificado con seguridad"?r.organismo:null;
  const fechaCarta=fechaCivil(r.fechaCarta);
  const fechaCartaTexto=fechaCarta?fechaCarta.toLocaleDateString("es-ES",{day:"numeric",month:"long",year:"numeric"}):null;
  const faltanContexto=[];
  if(!organismoConocido) faltanContexto.push("organismo");
  if(!fechaCartaTexto) faltanContexto.push("fecha de la carta");
  if(!r.enlaceOficial) faltanContexto.push("enlace oficial");
  const contexto=[
    ...(organismoConocido?["Organismo remitente: "+organismoConocido]:[]),
    ...(fechaCartaTexto?["Fecha de la carta: "+fechaCartaTexto]:[]),
    ...(r.fechasMencionadas&&r.fechasMencionadas.length?["Fecha que aparece en lo pegado: "+r.fechasMencionadas.map(f=>f.texto+(f.anoRaro?" (revisa el año, parece una errata)":"")).join(", ")]:[]),
    ...(faltanContexto.length?["No consta en lo que has pegado: "+faltanContexto.join(", ")+". Míralo en el encabezado o el pie."]:[]),
    "Catálogo consultado: v"+VERSION_BC+" · Ficha generada: "+fechaTexto
  ];
  const plazo=r.plazoPago
    ? "El recibo indica plazo para el pago: "+r.plazoPago.texto+". Confírmalo en el recibo original y comprueba si ya está domiciliado."
    : r.plazos&&r.plazos.length
    ? "Tu carta menciona: "+r.plazos.map(p=>p.cantidad+" "+p.etiquetaModalidad).join("; ")+
      ". Sale de la frase de plazo de tu carta. El cómputo debe comprobarse: festivos, modalidad y fecha de notificación pueden cambiar el día límite."+
      (r.fechaLimite
        ? " Contando desde la fecha de notificación que indicaste, el día límite orientativo sería el "+formatoFecha(r.fechaLimite)+". No es una fecha certificada."
        : " Como no consta la fecha en que te llegó, no calculamos un día límite.")
    : (r.fechasMencionadas&&r.fechasMencionadas.length
      ? "En lo pegado aparece esta fecha: "+r.fechasMencionadas.map(f=>f.texto+(f.anoRaro?" (revisa el año, parece una errata)":"")).join(", ")+". Comprueba en tu carta si es el último día para actuar."
      : "No consta un plazo en lo pegado. Míralo en el encabezado o el pie antes de dar por hecho que no hay plazo.");
  const verificar=[];
  if(!r.tipoId) verificar.push("Pega un trozo más grande, con encabezado y el párrafo donde te piden algo.");
  else{
    if(r.plazos&&r.plazos.length&&!r.fechaLimite) verificar.push("La fecha en que te llegó la carta, para poder contar el plazo.");
    if(r.plazos&&r.plazos.some(p=>p.modalidad==="no-especificado")) verificar.push("Si los días son hábiles o naturales.");
    if(r.importes&&r.importes.length) verificar.push("El importe exacto en tu carta original (no lo incluimos en esta ficha).");
    if(r.tipoId==="recibo-tasa") verificar.push("Si el recibo ya está domiciliado en tu banco, para no pagarlo dos veces.");
    verificar.push(r.siNo);
  }
  const secciones=[
    {titulo:"1. ¿Qué significa esta carta?",
     texto:r.tipoId&&r.explicacion?("Parece: "+r.tipo+(organismoConocido?" de "+organismoConocido:"")+". "+r.explicacion)
       :"Con lo pegado no sabemos qué tipo de carta es. Pega un trozo más grande o prueba con el ejemplo."},
    {titulo:"2. ¿Qué me están pidiendo?",
     texto:r.tipoId&&r.siguientePaso?r.siguientePaso
       :"No consta en lo pegado. Míralo en el párrafo donde te piden algo."},
    {titulo:"3. ¿Qué debo hacer ahora?",
     texto:accion&&accion.titulo?(accion.titulo+". "+(accion.detalle||"")):"Pega un trozo más grande antes de responder."},
    {titulo:"4. ¿Hay un plazo?",texto:plazo},
    {titulo:"5. ¿Qué debo verificar?",texto:verificar.join(" ")},
    {titulo:"6. ¿Dónde puedo comprobarlo?",
     texto:(r.enlaceOficial
       ? "Enlace oficial que consta en tu carta: "+r.enlaceOficial+". "
       : "")+
       (organismoConocido
         ? "También en tu carta original y en el organismo que la firma: "+organismoConocido+". Lleva esta ficha y la carta original."
         : "En el organismo que firma tu carta. Lleva esta ficha y la carta original.")}
  ];
  const encabezado="BUROCRACIA CERO\nMi carta, explicada\nFicha de orientación ciudadana"+
    (fechaTexto?" · Fecha de elaboración: "+fechaTexto:"")+" · v"+VERSION_BC+
    "\nNo es asesoramiento jurídico."+
    (o.esEjemplo?"\nEjemplo de prueba, no es tu carta.":"");
  const pie="Información orientativa. La carta original y el organismo competente siguen siendo la referencia.\n"+
    privacidadModo(o.modo||"rules")+"\n"+
    "Recuerda: la IA explica, nunca inventa derechos ni plazos ni sustituye a la fuente oficial.";
  return {encabezado,contexto,secciones,pie,privacidad:privacidadModo(o.modo||"rules"),esEjemplo:!!o.esEjemplo,
    texto:encabezado+"\n\n"+contexto.join("\n")+"\n\n"+secciones.map(x=>x.titulo+"\n"+x.texto).join("\n\n")+"\n\n"+pie};
}
function enlaceWhatsApp(url){return "https://wa.me/?text="+encodeURIComponent(textoCompartir(url));}
/* Parar voz: cancela la síntesis activa. Función pura para poder
   probarla con una síntesis simulada sin navegador. */
function detenerVoz(sintesis){
  if(sintesis&&typeof sintesis.cancel==="function"){sintesis.cancel();return true;}
  return false;
}
const VERSION_BC="0.7.11";
/* Limpiar mi carta: patrones prudentes. No toca fechas (rompería los
   plazos), importes ni plazos cortos. Sustituye por [DATO OMITIDO]. */
const PATRONES_SENSIBLES=[
 ["correo",/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g],
 ["IBAN",/\bES\d{2}(?:[ ]?\d{4}){5}\b/gi],
 ["DNI",/\b\d{8}[ ]?[A-HJ-NP-TV-Z]\b/gi],
 ["NIE",/\b[XYZ]\d{7}[ ]?[A-HJ-NP-TV-Z]\b/gi],
 ["teléfono",/(?<!\d)(?:\+34[ ]?)?[6789](?:[ ]?\d){8}(?!\d)/g],
 ["fecha de nacimiento",/(fecha de nacimiento|nacido el|nacida el|nacimiento:)\s*\d{1,2}[/-]\d{1,2}[/-]\d{2,4}/gi],
 ["expediente",/\b(?=[A-Z0-9/.-]*\d)(?![0-9]{1,2}[/-][0-9]{1,2}[/-][0-9]{2,4}\b)[A-Z0-9]{3,}(?:[/-][A-Z0-9]{2,}){2,}\b/gi],
 ["número largo",/(?<!\d)\d{9,}(?!\d)/g]
];
function limpiarCarta(texto){
  let salida=String(texto??""); const hallazgos=[];
  for(const [tipo,patron] of PATRONES_SENSIBLES){
    let cantidad=0;
    salida=salida.replace(patron,(m,g1)=>{cantidad++;
      return tipo==="fecha de nacimiento"&&g1?g1+" [DATO OMITIDO]":"[DATO OMITIDO]";});
    if(cantidad) hallazgos.push({tipo,cantidad});
  }
  return {texto:salida,hallazgos,total:hallazgos.reduce((a,h)=>a+h.cantidad,0)};
}
function detectarSensibles(texto){
  const r=limpiarCarta(texto);
  return {total:r.total,hallazgos:r.hallazgos};
}
/* Una sola acción principal recomendada según el estado. */
function accionPrincipal(r){
  if(r.textoCorto&&!r.tipoId&&r.nivel!=="rojo"&&r.tipoId!=="apremio"&&r.tipoId!=="embargo")
    return {clave:"pegar-mas",titulo:"Pega un trozo más grande",
      detalle:"Con el encabezado y el párrafo donde te piden algo podremos explicarla mejor. O prueba primero con el ejemplo."};
  if(r.tipoId==="recibo-tasa"){
    if(r.diasRestantes!==null&&r.diasRestantes!==undefined&&r.diasRestantes<0)
      return {clave:"recibo-vencido",titulo:"Hoy: comprueba si ya está pagado",
        detalle:"Mira en tu banco si el recibo estaba domiciliado. Si no estaba pagado, pregunta al organismo cuanto antes qué debes ahora, porque pueden aplicarse recargos."};
    return {clave:"recibo-pagar",titulo:"Hoy: comprueba la domiciliación y guarda la fecha",
      detalle:"Si ya está domiciliado, no lo pagues otra vez. Si no, paga dentro del plazo que indica el recibo y guarda el justificante."};
  }
  const riesgo=r.nivel==="rojo"||r.tipoId==="apremio"||r.tipoId==="embargo"||
    (r.diasRestantes!==null&&r.diasRestantes!==undefined&&r.diasRestantes<=5);
  if(riesgo) return {clave:"ayuda-presencial",
    titulo:"Hoy: busca ayuda presencial cuanto antes",
    detalle:"Hay riesgo de perder un derecho o un plazo corto. Acude a Servicios Sociales, pide justicia gratuita o ve al organismo. Lleva tu carta original."};
  if(r.fechaLimite) return {clave:"guardar-fecha",
    titulo:"Hoy: guarda esta fecha",
    detalle:"Pulsa «Guardar recordatorio del plazo» y confirma el plazo en tu carta original. Después, pide cita o llama al organismo."};
  if(r.plazos&&r.plazos.length) return {clave:"buscar-fecha",
    titulo:"Hoy: busca la fecha en tu carta",
    detalle:"Apunta cuándo te llegó y qué plazo da. Si no aparece, pregunta al organismo cuanto antes."};
  return {clave:"comprobar-fuente",
    titulo:"Hoy: comprueba tu caso en la fuente oficial",
    detalle:"Revisa tu carta original y la web u oficina del organismo. Si algo no cuadra, pide cita o llama."};
}
/* Guardar caso: solo con acción expresa, solo en tu móvil o tu ordenador. */
const CLAVE_CASO="burocracia-cero-caso-v1";
function serializarCaso(caso){
  return JSON.stringify({version:VERSION_BC,guardadoEn:caso.guardadoEn||new Date().toISOString(),
    carta:caso.carta||"",fechaNotificacion:caso.fechaNotificacion||"",
    plantillaId:caso.plantillaId||"",campos:caso.campos||{},documento:caso.documento||""});
}
function deserializarCaso(texto){
  try{
    const c=JSON.parse(texto);
    if(!c||typeof c.carta!=="string") return null;
    return {version:String(c.version||""),guardadoEn:String(c.guardadoEn||""),
      carta:c.carta,fechaNotificacion:String(c.fechaNotificacion||""),
      plantillaId:String(c.plantillaId||""),
      campos:(c.campos&&typeof c.campos==="object")?c.campos:{},
      documento:String(c.documento||"")};
  }catch(e){return null;}
}
function selloGenerado(fecha){
  const f=fecha?new Date(fecha):new Date();
  const dia=isNaN(f)?"":f.toLocaleDateString("es-ES",{day:"numeric",month:"long",year:"numeric"});
  return "Generado con Burocracia Cero v"+VERSION_BC+(dia?" el "+dia:"")+". Orientativo, no asesoramiento jurídico.";
}

if(typeof document!=="undefined"){
const $=id=>document.getElementById(id);
const D=window.BC_DATOS||{ayudas:[],plantillas:[],glosario:[]};
const faltanDatos=!window.BC_DATOS||!window.BC_ESQUEMA||!window.BC_VISTA||!window.BC_RENDER;
function avisoArranque(){
  if(!faltanDatos) return;
  const mensaje="Algo no ha cargado bien y las ayudas no se pueden mostrar ahora. Recarga la página; si sigue igual, prueba más tarde. Tu carta sigue sin salir de tu móvil en el modo básico.";
  estado($("estado-ayudas"),mensaje,"error");
  const aviso=$("aviso-arranque");
  if(aviso){aviso.hidden=false;aviso.textContent=mensaje;}
}
function estado(el,mensaje,tipo){
  if(!el) return;
  el.innerHTML=mensaje?'<div class="'+(tipo==="error"?"error":"confirmacion")+'" role="'+(tipo==="error"?"alert":"status")+'">'+esc(mensaje)+"</div>":"";
}

let ultimoResultado=null, textoParaEscuchar="", bloquesParaEscuchar=[], avisoSensiblesPara="", avisoSensiblesResultado="", resultadoEsEjemplo=false;
/* Dos pantallas: 1 pegar, 2 leer y actuar. Reducir desplazamiento,
   no información: lo secundario vive plegado debajo. */
function mostrarPantalla(n){
  $("pantalla-entrada").classList.toggle("oculto",n!==1);
  $("pantalla-resultado").classList.toggle("oculto",n!==2);
  marcarPaso(n===1?1:2);
  const p2=$("paso-2"); if(p2&&ultimoResultado) p2.disabled=false;
}
function actualizarPrivacidadModo(){
  const modo=$("modo-ia")?$("modo-ia").value:"rules";
  const texto="<strong>Modo activo: "+esc(nombreModo(modo))+".</strong> "+esc(privacidadModo(modo).replace("Privacidad en este modo: ",""));
  const av=$("privacidad-modo-avanzado"); if(av) av.innerHTML=texto;
  const en=$("privacidad-modo-entrada");
  if(en) en.innerHTML="<strong>Orientación, no asesoramiento jurídico.</strong> "+esc(privacidadModo(modo).replace("Privacidad en este modo: ",""))+' <a href="#privacidad">Privacidad</a>';
}
function actualizarEtapas(){
  const valido=$("carta").value.trim().length>=30;
  const distintivo=$("distintivo-ejemplo");
  if(distintivo){const esEjemplo=esTextoEjemplo($("carta").value);distintivo.classList.toggle("oculto",!esEjemplo);distintivo.hidden=!esEjemplo;}
  const btn=$("btn-traducir"); if(btn) btn.disabled=!valido;
  const ayuda=$("ayuda-explicar");
  if(ayuda) ayuda.classList.toggle("oculto",!valido);
  if(ayuda) ayuda.textContent=valido
    ?"Pulsa «Explicar mi carta» para ver qué dice, qué te piden y qué plazo aparece."
    :"Pega al menos un párrafo de tu carta para poder explicarla. Sin cuenta.";
}
function abrirSeccion(id){
  const el=document.getElementById(id);
  if(el&&el.tagName==="DETAILS") el.open=true;
  return el;
}
/* v0.7.1: un solo desplazamiento por acción. En iOS Safari, sumar
   el salto nativo del ancla, scrollIntoView y focus() hacía que la
   página subiera y bajara a lo loco. Todo pasa por desplazarA():
   respeta prefers-reduced-motion y enfoca sin volver a desplazar. */
const movimientoReducido=()=>!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
function desplazarA(el,opciones={}){
  if(!el) return;
  const block=opciones.block||"start";
  const foco=opciones.focus||null;
  requestAnimationFrame(()=>{
    el.scrollIntoView({behavior:movimientoReducido()?"auto":"smooth",block});
    if(foco) foco.focus({preventScroll:true});
  });
}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{
  const href=a.getAttribute("href");
  if(!href||href==="#") return;
  const id=decodeURIComponent(href.slice(1));
  const el=abrirSeccion(id);
  if(!el) return;
  e.preventDefault();
  if(location.hash!=="#"+id) history.pushState(null,"","#"+id);
  const destino=el.tagName==="DETAILS"?el.querySelector("summary"):el;
  if(destino&&!destino.hasAttribute("tabindex")&&!/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(destino.tagName)) destino.setAttribute("tabindex","-1");
  desplazarA(el,{focus:destino});
}));
if(location.hash) abrirSeccion(location.hash.slice(1));
window.addEventListener("hashchange",()=>abrirSeccion(location.hash.slice(1)));
let escritosEstabaAbierto=false;
window.addEventListener("beforeprint",()=>{if(document.body.classList.contains("imprimir-ficha")||document.body.classList.contains("imprimir-borrador"))return;const e=$("escritos");escritosEstabaAbierto=!!(e&&e.open);if(e)e.open=true;});
window.addEventListener("afterprint",()=>{const e=$("escritos");if(e)e.open=escritosEstabaAbierto;document.body.classList.remove("imprimir-ficha","imprimir-borrador");});
function hablar(texto,btn){
  if(!("speechSynthesis" in window)){
    if(btn)btn.textContent="Sin voz en este navegador";return;
  }
  if(window.speechSynthesis.speaking&&!window.speechSynthesis.paused){window.speechSynthesis.pause();if(btn)btn.textContent="▶ Seguir escuchando";return;}
  if(window.speechSynthesis.paused){window.speechSynthesis.resume();if(btn)btn.textContent="⏸ Pausar lectura";return;}
  const u=new SpeechSynthesisUtterance(texto);u.lang="es-ES";u.rate=0.95;
  if(btn){btn.dataset.texto=btn.textContent;btn.textContent="⏸ Pausar lectura";
    u.onend=u.onerror=()=>{btn.textContent=btn.dataset.texto;};}
  window.speechSynthesis.speak(u);
}
function hablarDespacio(bloques){
  if(!("speechSynthesis" in window)) return false;
  detenerVoz(window.speechSynthesis);
  for(const bloque of bloques){
    const u=new SpeechSynthesisUtterance(bloque);u.lang="es-ES";u.rate=0.85;
    window.speechSynthesis.speak(u);
  }
  return true;
}
function pararVoz(){
  if("speechSynthesis" in window) detenerVoz(window.speechSynthesis);
  document.querySelectorAll("[data-texto]").forEach(b=>{b.textContent=b.dataset.texto;});
  const bp=$("btn-escuchar-pagina"); if(bp) bp.innerHTML=bp.dataset.etiqueta||"Escuchar explicación";
}
function compartirWhatsApp(){
  window.open(enlaceWhatsApp(location.href.split("#")[0]),"_blank","noopener");
}

/* --- Portada y barra accesible --- */
$("btn-pegar").addEventListener("click",async()=>{
  mostrarPantalla(1);
  desplazarA(document.getElementById("traductor"));
  $("carta").focus({preventScroll:true});
  try{
    const t=await navigator.clipboard.readText();
    if(t&&t.trim().length>=30&&!$("carta").value.trim()){
      $("carta").value=t;actualizarEtapas();
      estado($("estado-entrada"),"Texto pegado desde tu portapapeles. Revisa que es tu carta y pulsa «Explicar mi carta».","ok");
    }else if(!$("carta").value.trim()){
      estado($("estado-entrada"),"No hemos encontrado texto para pegar. Pega tu carta a mano en la caja.","error");
    }
  }catch(e){
    estado($("estado-entrada"),"Tu navegador no nos deja pegar por ti. Pega tu carta a mano en la caja.","error");
  }
});

/* --- Foto de la carta: leer en el móvil, sin enviarla --- */
let trabajadorFoto=null, lecturaFotoCancelada=false, promesaTesseract=null;
function mostrarFoto(id,mostrar){const el=$(id);if(el){el.classList.toggle("oculto",!mostrar);el.hidden=!mostrar;}}
function avisoFoto(mensaje,tipo){estado($("foto-aviso"),mensaje,tipo);}
function cargarTesseract(){
  if(window.Tesseract&&window.Tesseract.createWorker) return Promise.resolve(window.Tesseract);
  if(promesaTesseract) return promesaTesseract;
  promesaTesseract=new Promise((resolve,reject)=>{
    const sc=document.createElement("script");
    sc.src=OCR_FOTO.script;sc.async=true;sc.integrity=OCR_FOTO.scriptIntegrity;sc.crossOrigin="anonymous";
    sc.onload=()=>window.Tesseract?resolve(window.Tesseract):reject(new Error("sin Tesseract"));
    sc.onerror=()=>{promesaTesseract=null;reject(new Error("descarga"));};
    document.head.appendChild(sc);
  });
  return promesaTesseract;
}
async function prepararFoto(archivo){
  /* Reduce fotos enormes para que el móvil no se ahogue. Si algo
     falla, se usa el archivo tal cual. */
  try{
    const url=URL.createObjectURL(archivo);
    try{
      const img=await new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=url;});
      const maximo=2200, escala=Math.min(1,maximo/Math.max(img.naturalWidth,img.naturalHeight));
      if(escala>=1) return archivo;
      const lienzo=document.createElement("canvas");
      lienzo.width=Math.round(img.naturalWidth*escala);lienzo.height=Math.round(img.naturalHeight*escala);
      lienzo.getContext("2d").drawImage(img,0,0,lienzo.width,lienzo.height);
      return await new Promise(resolve=>lienzo.toBlob(b=>resolve(b||archivo),"image/jpeg",0.92));
    }finally{URL.revokeObjectURL(url);}
  }catch(e){return archivo;}
}
function elegirFoto(input){
  const archivo=input.files&&input.files[0];
  input.value="";
  if(!archivo) return;
  const fotoValida=validarFotoArchivo(archivo);
  if(!fotoValida.ok){avisoFoto(fotoValida.mensaje,"error");return;}
  avisoFoto("","");
  leerFoto(archivo);
}
$("btn-foto-camara").addEventListener("click",()=>$("foto-camara").click());
$("btn-foto-elegir").addEventListener("click",()=>$("foto-elegir").click());
$("foto-camara").addEventListener("change",e=>elegirFoto(e.currentTarget));
$("foto-elegir").addEventListener("change",e=>elegirFoto(e.currentTarget));
$("btn-foto-parar").addEventListener("click",async()=>{
  lecturaFotoCancelada=true;
  if(trabajadorFoto){try{await trabajadorFoto.terminate();}catch(e){} trabajadorFoto=null;}
  mostrarFoto("foto-progreso",false);
  avisoFoto("Lectura parada. Tu foto no ha salido de tu móvil. Puedes intentarlo otra vez o pegar el texto.","ok");
});
async function leerFoto(archivo){
  lecturaFotoCancelada=false;
  mostrarFoto("foto-progreso",true);avisoFoto("","");
  desplazarA($("foto-progreso"));
  const barra=$("foto-barra"), estadoFoto=$("foto-estado");
  barra.value=0;estadoFoto.textContent="Descargando el programa de lectura (solo la primera vez)…";
  try{
    const Tesseract=await cargarTesseract();
    if(lecturaFotoCancelada) return;
    estadoFoto.textContent="Leyendo tu foto…";
    const imagen=await prepararFoto(archivo);
    if(lecturaFotoCancelada) return;
    trabajadorFoto=await Tesseract.createWorker(OCR_FOTO.idioma,1,{
      workerPath:OCR_FOTO.workerPath,corePath:OCR_FOTO.corePath,langPath:OCR_FOTO.langPath,
      logger:m=>{
        if(!m||typeof m.progress!=="number") return;
        const pct=Math.max(0,Math.min(100,Math.round(m.progress*100)));
        barra.value=pct;
        estadoFoto.textContent=m.status==="recognizing text"
          ?"Leyendo tu foto… "+pct+" %"
          :"Preparando la lectura… "+pct+" %";
      },
      errorHandler:()=>{}
    });
    if(lecturaFotoCancelada){try{await trabajadorFoto.terminate();}catch(e){}trabajadorFoto=null;return;}
    const resultado=await trabajadorFoto.recognize(imagen);
    try{await trabajadorFoto.terminate();}catch(e){} trabajadorFoto=null;
    if(lecturaFotoCancelada) return;
    mostrarFoto("foto-progreso",false);
    const texto=limpiarTextoFoto(resultado&&resultado.data?resultado.data.text:"");
    if(!textoFotoUtil(texto)){
      avisoFoto("No hemos podido leer texto suficiente en la foto. Prueba con más luz y la carta recta, o copia el texto con Texto en vivo en iPhone o Google Lens en Android y pégalo en la caja.","error");
      return;
    }
    $("carta").value=texto;
    $("carta").dispatchEvent(new Event("input",{bubbles:true}));
    $("carta").dispatchEvent(new Event("change",{bubbles:true}));
    resultadoEsEjemplo=false;actualizarEtapas();mostrarPantalla(1);
    avisoFoto("Revisa el texto leído: puede tener errores, sobre todo en fechas e importes. Cuando esté bien, pulsa «Explicar mi carta».","ok");
    desplazarA($("carta"),{focus:$("carta")});
  }catch(e){
    if(trabajadorFoto){try{await trabajadorFoto.terminate();}catch(x){}trabajadorFoto=null;}
    mostrarFoto("foto-progreso",false);
    if(!lecturaFotoCancelada)
      avisoFoto("No hemos podido leer la foto en tu móvil. No pasa nada: copia el texto con Texto en vivo en iPhone o Google Lens en Android y pégalo en la caja.","error");
  }
}
$("btn-letra").addEventListener("click",()=>{
  const grande=document.body.classList.toggle("letra-grande");
  $("btn-letra").setAttribute("aria-pressed",grande?"true":"false");
  $("btn-letra").textContent=grande?"A Letra normal":"A+ Letra más grande";
});
$("btn-contraste").addEventListener("click",()=>{
  const alto=document.body.classList.toggle("contraste-alto");
  $("btn-contraste").setAttribute("aria-pressed",alto?"true":"false");
  $("btn-contraste").lastChild.textContent=alto?"Contraste normal":"Contraste alto";
});
function marcarPaso(n){
  document.querySelectorAll("#recorrido li").forEach(li=>{
    const paso=+li.dataset.paso;
    li.classList.toggle("actual",paso===n);
    li.classList.toggle("hecho",paso<n);
    if(paso===n) li.setAttribute("aria-current","step"); else li.removeAttribute("aria-current");
  });
}
const _p1=$("paso-1"); if(_p1) _p1.addEventListener("click",()=>{mostrarPantalla(1);
  desplazarA(document.getElementById("traductor"));$("carta").focus({preventScroll:true});});
const _p2=$("paso-2"); if(_p2) _p2.addEventListener("click",()=>{if(ultimoResultado){mostrarPantalla(2);
  desplazarA(document.getElementById("pantalla-resultado"));}});
$("btn-ayuda-carta").addEventListener("click",e=>{
  const ayuda=$("ayuda-carta-linea");const abrir=ayuda.classList.toggle("oculto")===false;
  e.currentTarget.setAttribute("aria-expanded",abrir?"true":"false");});
let textoAntesDeLimpiar=null, temporizadorDeshacer=null;
function ofrecerDeshacer(){
  const b=$("btn-deshacer-limpieza");b.classList.remove("oculto");
  clearTimeout(temporizadorDeshacer);
  temporizadorDeshacer=setTimeout(()=>{b.classList.add("oculto");textoAntesDeLimpiar=null;},30000);
}
$("btn-limpiar").addEventListener("click",()=>{
  const original=$("carta").value;
  if(!original.trim()){estado($("estado-entrada"),"Pega primero tu carta. Después podrás limpiarla aquí.","error");$("carta").focus();return;}
  const r=limpiarCarta(original);
  if(!r.total){estado($("estado-entrada"),"No hemos encontrado DNI, IBAN, teléfono, correo ni expedientes. Revisa también direcciones y datos de otras personas.","ok");return;}
  textoAntesDeLimpiar=original;$("carta").value=r.texto;
  $("carta").dispatchEvent(new Event("input"));
  estado($("estado-entrada"),"Carta limpia: hemos ocultado "+r.total+" dato(s) ("+r.hallazgos.map(h=>h.tipo+" ×"+h.cantidad).join(", ")+"). Las fechas de la carta se quedan, porque dan el plazo. Revisa direcciones y datos de otras personas.","ok");
  ofrecerDeshacer();
});
$("btn-deshacer-limpieza").addEventListener("click",()=>{
  if(textoAntesDeLimpiar===null) return;
  $("carta").value=textoAntesDeLimpiar;textoAntesDeLimpiar=null;actualizarEtapas();
  $("btn-deshacer-limpieza").classList.add("oculto");
  estado($("estado-entrada"),"Limpieza deshecha. Tu carta vuelve a estar como antes.","ok");$("carta").focus();
});
$("carta").addEventListener("input",()=>{avisoSensiblesPara="";resultadoEsEjemplo=false;actualizarEtapas();});
/* Guardar caso: solo si la persona pulsa el botón. Nada sale. */
function recogerCaso(){
  const campos={};
  document.querySelectorAll("#campos input,#campos textarea").forEach(c=>{campos[c.id.replace("campo-","")]=c.value;});
  return {carta:$("carta").value,fechaNotificacion:$("fecha-notificacion").value,
    plantillaId:sel.value,campos,documento:$("documento").textContent};
}
function guardarCaso(){
  if(!$("carta").value.trim()){estado($("estado-entrada"),"Pega primero tu carta. Después podrás guardarla en tu móvil o tu ordenador.","error");mostrarPantalla(1);$("carta").focus();return;}
  try{
    localStorage.setItem(CLAVE_CASO,serializarCaso(recogerCaso()));
    estado($("estado-entrada"),"Caso guardado en tu móvil o tu ordenador. Se guarda solo en tu navegador; si borras datos del navegador, se pierde. Quien use este dispositivo podrá verlo.","ok");
    const g=$("btn-guardar-caso-resultado"); if(g) g.textContent="Guardado en tu móvil";
  }catch(e){
    estado($("estado-entrada"),"Este navegador no ha dejado guardar el caso. Tu carta sigue en pantalla.","error");
  }
}
$("btn-guardar-caso").addEventListener("click",guardarCaso);
function recuperarCaso(){
  let crudo=null;
  try{crudo=localStorage.getItem(CLAVE_CASO);}catch(e){}
  const caso=crudo?deserializarCaso(crudo):null;
  if(!caso||!caso.carta.trim()) return;
  $("carta").value=caso.carta;actualizarEtapas();$("fecha-notificacion").value=caso.fechaNotificacion||"";
  if(caso.plantillaId){sel.value=caso.plantillaId;pintarCampos();
    for(const [id,valor] of Object.entries(caso.campos||{})){
      const campo=$("campo-"+id); if(campo) campo.value=valor;
    }}
  if(caso.documento){$("documento").textContent=caso.documento;$("zona-documento").classList.remove("oculto");}
  const fecha=caso.guardadoEn?new Date(caso.guardadoEn).toLocaleDateString("es-ES",{day:"numeric",month:"long"}):"";
  $("aviso-caso-guardado").innerHTML='<div class="confirmacion" role="status">Hemos recuperado tu caso guardado'+(fecha?" el "+esc(fecha):"")+' en tu móvil o tu ordenador. Se guarda solo en tu navegador; si borras datos del navegador, se pierde. Si este dispositivo es compartido, pulsa «Borrar mi carta y lo guardado» al terminar.</div>';
  if(caso.carta.trim().length>=30){avisoSensiblesPara=caso.carta.trim();$("btn-traducir").click();}
}
$("btn-escuchar-pagina").addEventListener("click",e=>{
  hablar(textoParaEscuchar||"Burocracia Cero. Si te ha llegado una carta oficial que no entiendes, pégala en esta página y te la explicamos en español claro: qué te piden, qué plazo menciona y qué puedes hacer. Es gratis, sin cuenta, y tu carta se analiza en tu propio dispositivo. Es una orientación, no asesoramiento jurídico.",e.currentTarget);
});
$("btn-compartir").addEventListener("click",compartirWhatsApp);
$("btn-parar-voz").addEventListener("click",pararVoz);
$("btn-escuchar-pagina").dataset.etiqueta=$("btn-escuchar-pagina").innerHTML;
$("carta").addEventListener("input",e=>{
  const svg=$("carta-doblada");
  if(svg) svg.classList.toggle("desdoblada",e.currentTarget.value.trim().length>=30);
});
const btnPie=$("btn-compartir-pie"); if(btnPie) btnPie.addEventListener("click",compartirWhatsApp);

/* --- Traductor --- */
/* Un solo toque explica. Antes, si la carta parecía contener datos
   personales, el primer toque solo dejaba un aviso dentro de «Más
   opciones» (cerrado, invisible en el iPhone) y hacía falta un
   segundo toque: parecía que el botón no hacía nada. Ahora el aviso
   no bloquea: se explica en el mismo toque y el aviso se ve arriba
   del resultado. En modo básico nada se envía; ocultar los datos
   sigue disponible en «Más opciones, sin prisa». */
$("btn-traducir").addEventListener("click",()=>{
  const texto=$("carta").value.trim();
  const sensibles=texto.length>=30?detectarSensibles(texto):{total:0,hallazgos:[]};
  avisoSensiblesPara=texto;
  avisoSensiblesResultado=sensibles.total
    ?"Tu carta parece contener "+sensibles.hallazgos.map(h=>h.tipo).join(", ")+". Nada se ha enviado en el modo básico. Si quieres, vuelve a tu carta y oculta esos datos en «Más opciones, sin prisa»."
    :"";
  estado($("estado-entrada"),"Leyendo tu carta…","ok");
  setTimeout(()=>explicarCarta(texto),60);
});
function explicarCarta(texto){
  const fecha=$("fecha-notificacion").value||null;
  if(texto.length<30){
    estado($("estado-entrada"),"Pega un poco más de texto: con dos líneas no se puede clasificar nada con honestidad. Prueba a pegar el párrafo donde te piden algo, o pulsa «Probar con una carta de ejemplo».","error");
    $("carta").focus(); return;
  }
  if(fecha){
    const f=fechaCivil(fecha);
    if(!f){estado($("estado-entrada"),"La fecha de notificación no es válida. Corrigela o déjala en blanco.","error");$("fecha-notificacion").focus();return;}
    if(diasEntre(new Date(),f)>0){estado($("estado-entrada"),"La fecha de notificación está en el futuro: revisa el día indicado o déjala en blanco.","error");$("fecha-notificacion").focus();return;}
  }
  const r=analizar(texto,fecha);
  const esEjemplo=resultadoEsEjemplo||esTextoEjemplo(texto);
  const semaforo=estadoResultado(r);
  const plazoHtml=r.plazos.length?r.plazos.map(p=>{
    let limite="";
    if(p.limite) limite="<br>Contando desde tu fecha de notificación, la fecha límite <strong>orientativa</strong> sería el <strong>"+esc(formatoFecha(p.limite))+"</strong>.";
    if(p.limiteNaturales&&p.limiteHabiles) limite="<br>Como no consta la modalidad, orientativamente: si fueran naturales, el <strong>"+esc(formatoFecha(p.limiteNaturales))+"</strong>; si fueran hábiles (sin festivos), el <strong>"+esc(formatoFecha(p.limiteHabiles))+"</strong>. Ninguna de las dos es segura sin confirmarlo en la notificación.";
    return "<li><strong>"+p.cantidad+" "+esc(p.etiquetaModalidad)+"</strong>"+limite+
      (p.fragmento?'<br><span class="meta">En el texto: «'+esc(p.fragmento)+'»</span>':"")+"</li>";
  }).join(""):"";
  ultimoResultado=r; estado($("estado-entrada"),"",""); pararVoz();
  const plazoTexto=r.plazoPago
    ? "La carta indica este plazo de pago: "+r.plazoPago.texto+"."
    : r.plazos.length
    ? "La carta indica este plazo: "+r.plazos.map(p=>p.cantidad+" "+p.etiquetaModalidad).join("; ")+"."
    : "No hemos encontrado un plazo claro. Conviene comprobarlo cuanto antes en la carta original.";
  const fechaImportante=r.plazoPago
    ? plazoTexto+" El último día que indica el recibo es el "+formatoFecha(r.plazoPago.hastaFecha)+(r.diasRestantes!==null?(r.diasRestantes<0?" (ese plazo ya ha pasado)":r.diasRestantes===0?" (hoy)":" (quedan "+r.diasRestantes+" días)"):"")+". Confírmalo en el recibo original."
    : r.fechaLimite
    ? plazoTexto+" Contando desde la fecha que has indicado, el recordatorio orientativo sería el "+formatoFecha(r.fechaLimite)+(r.diasRestantes!==null?(r.diasRestantes<0?" (ya habría pasado según esta estimación)":r.diasRestantes===0?" (hoy, según esta estimación)":" (quedan "+r.diasRestantes+" días según esta estimación)"):"")+". Ojo: los días hábiles, los festivos y la fecha de notificación no están confirmados; el recordatorio ayuda a no olvidarlo, no certifica el plazo."
    : plazoTexto+(r.plazos.length?" Sin la fecha en que te llegó no podemos estimar el día límite.":"");
  const plantillaSugerida=r.respuestaSugerida?D.plantillas.find(p=>p.id===r.respuestaSugerida.plantillaId):null;
  const accion=accionPrincipal(r);
  const queDice=r.tipoId?("Qué dice. "+r.tipo+" de "+r.organismo+". "+r.explicacion)
    :"Qué dice. No lo sé con esta carta: revisa el encabezado y quién la firma. Puede que sea un documento que aún no cubrimos.";
  const quePiden=r.tipoId?("Qué te piden. "+r.siguientePaso)
    :"Qué te piden. No lo sé con esta carta: revisa el párrafo donde te piden algo. Si no aparece, busca ayuda presencial.";
  const quePlazo="Qué plazo tienes. "+fechaImportante;
  const distincion=distincionResultado(r,fechaImportante);
  bloquesParaEscuchar=[...(esEjemplo?["Esto es un ejemplo de prueba. No es tu carta ni un caso real."]:[]),
    "Lo que dice tu carta. "+distincion.dice.join(". "),
    "Lo que entendemos. "+distincion.entendemos.join(" "),queDice,quePiden,quePlazo,
    "¿Y ahora qué hago? "+accion.titulo+". "+accion.detalle,
    "Esto es una orientación, no asesoría legal. No decidas pagos ni recursos solo por esta explicación."];
  textoParaEscuchar=bloquesParaEscuchar.join(" ")+" "+" "+(plantillaSugerida?"Respuesta sugerida: ya te hemos elegido el borrador «"+plantillaSugerida.titulo+"», no tienes que elegir entre tipos de escrito. Es un borrador pendiente de revisión, revísalo antes de usarlo.":"Para esta carta no tenemos un borrador que encaje con seguridad, así que no te hacemos elegir uno al azar.")+" Qué conviene comprobar: "+r.siNo+" "+selloGenerado();
  $("resultado").innerHTML=`
   <button type="button" id="btn-volver" class="secundario volver">← Volver a mi carta</button>
   ${avisoSensiblesResultado?'<p class="aviso" role="note"><strong>Datos personales:</strong> '+esc(avisoSensiblesResultado)+'</p>':""}
   ${esEjemplo?'<p class="ejemplo-etiqueta" role="note"><strong>Esto es un ejemplo de prueba.</strong> No es tu carta ni un caso real.</p>':""}
   <div class="semaforo semaforo-${semaforo.clave}" role="status"><span class="semaforo-icono" aria-hidden="true">${semaforo.icono}</span><div><strong>${esc(semaforo.titulo)}</strong><br>${esc(semaforo.frase)}${r.motivo?"<br>"+esc(r.motivo):""}
   <br><span class="meta">Resumen orientativo. Si no estamos seguros, lo decimos.</span></div></div>
   <div class="resultado-simple">
    <h3 tabindex="-1" id="resultado-titulo">${esEjemplo?"Este ejemplo":"Tu carta"}, en palabras sencillas</h3>
    <section class="distincion distincion-dice" aria-labelledby="titulo-dice">
     <h4 id="titulo-dice">Lo que dice tu carta</h4>
     <p class="meta">Datos detectados en el texto que has pegado. Si algo no consta, lo decimos.</p>
     <ul>${distincion.dice.map(x=>"<li>"+esc(x)+"</li>").join("")}</ul>
    </section>
    <section class="distincion distincion-entendemos" aria-labelledby="titulo-entendemos">
     <h4 id="titulo-entendemos">Lo que entendemos</h4>
     <p class="meta">Interpretación orientativa, no una lectura jurídica completa.</p>
     ${distincion.entendemos.map(x=>"<p>"+esc(x)+"</p>").join("")}
    </section>
    <div class="ahora-que-cierre">
     <h4>¿Y ahora qué hago?</h4>
     <p class="accion-principal"><strong>${esc(accion.titulo)}.</strong> ${esc(accion.detalle)}</p>
     <p class="meta">Después, sin prisa: guarda la fecha, comprueba tu caso en la fuente oficial y pide cita o llama al organismo con los datos de tu carta. Si puedes perder un derecho, busca ayuda presencial antes de que venza el plazo.</p>
     <p class="meta">${esc(selloGenerado())}</p>
    </div>
    <div class="respuesta-sugerida">
     ${plantillaSugerida?`
     <h4>Tu respuesta, ya elegida para ti</h4>
     <p>Por lo que dice tu carta, el borrador que encaja es <strong>${esc(plantillaSugerida.titulo)}</strong>. ${esc(r.respuestaSugerida.motivo)}</p>
     <p>No tienes que elegir entre tipos de escrito: te lo dejamos preparado y solo tendrás que completar tus datos. <span class="sello">Información pendiente de revisión</span></p>
     <p class="meta">Es un borrador para revisar, no un documento listo para presentar. Comprueba que coincide con tu carta; si no encaja, puedes ver los demás.</p>
     <div class="respuesta-acciones noprint">
      <button type="button" id="btn-respuesta-sugerida">Preparar este borrador de respuesta</button>
      <button type="button" id="btn-otros-escritos" class="secundario">Este borrador no encaja: ver otros</button>
     </div>`:`
     ${r.tipoId==="recibo-tasa"?`<h4>No tienes que preparar ningún escrito</h4><p>Es un recibo: comprueba si ya está domiciliado y, si no, paga dentro del plazo y guarda el justificante. Solo si el importe no cuadra, pregunta al organismo.</p>`:r.textoCorto?`<h4>¿Y la respuesta?</h4><p>Primero pega un trozo más grande. Con eso veremos si encaja un borrador.</p>`:`<h4>Y ahora, ¿qué respuesta preparo?</h4>
     <p>Para esta carta <strong>no tenemos un borrador que encaje con seguridad</strong>, así que no te hacemos elegir uno al azar: un escrito equivocado puede hacerte perder el plazo bueno.</p>
     <p>Guarda la fecha, sigue el paso de arriba y, si hay dinero o un plazo corto en juego, pide ayuda presencial (Servicios Sociales, justicia gratuita o el propio organismo) antes de responder.</p>`}
     <div class="respuesta-acciones noprint">
      <button type="button" id="btn-otros-escritos" class="secundario">Ver los escritos disponibles</button>
     </div>`}
    </div>
    <div class="resultado-acciones noprint">
     <button type="button" id="btn-ficha">Llevarme la explicación impresa</button>
    </div>
    <div id="vista-previa-ficha" class="vista-previa-ficha oculto" aria-live="polite"></div>
    <details class="detalle mas-opciones-resultado noprint"><summary>Más opciones</summary>
    <div class="resultado-acciones">
     <button type="button" id="btn-copiar-resumen" class="secundario">Copiar explicación en texto</button>
     <button type="button" id="btn-copiar-tarjeta" class="secundario">Copiar resumen sin datos personales</button>
     <button type="button" id="btn-imagen-tarjeta" class="secundario">Descargar imagen sin datos personales</button>
     <button type="button" id="btn-guardar-caso-resultado" class="secundario">Guardar en mi móvil</button>
     <button type="button" id="btn-ver-ayudas-resultado" class="secundario">Ver ayudas para comprobar</button>
     <button type="button" id="btn-escuchar-resultado" class="secundario"><svg class="icono" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16 9c1.2 1.6 1.2 4.4 0 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg> Escuchar explicación</button>
     <label class="opcion-voz"><input type="checkbox" id="voz-despacio"> Escuchar despacio</label>
     <button type="button" id="btn-parar-voz-resultado" class="secundario"><svg class="icono" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="6" y="6" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/></svg> Parar voz</button>
     ${r.fechaLimite?'<button type="button" id="btn-ics" class="secundario"><svg class="icono" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="4" y="6" width="16" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 10h16M8 4v4M16 4v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg> Guardar recordatorio del plazo</button>':""}
    </div>
    </details>
    <details class="detalle noprint"><summary>Borrar o compartir</summary>
    <div class="borrar-zona">
     <button type="button" id="btn-borrar-resultado" class="secundario borrar">Borrar mi carta y lo guardado</button>
    </div>
    <p class="meta">¿Alguien con una carta parecida? <button type="button" id="btn-compartir-resultado" class="enlace-boton oscuro">Compartir por WhatsApp</button> — solo va un texto genérico: nunca tu carta ni este resultado.</p>
    </details>
   </div>
   <details class="detalle">
    <summary>Qué conviene comprobar y dónde</summary>
    <p>${esc(r.siNo)}</p>
    <p>Compruébalo en tu carta original y en la web o la oficina de ${esc(r.organismo)}. Esto es una orientación, no asesoría legal.</p>
   </details>
   <details class="detalle">
    <summary>Qué puedes hacer ahora, paso a paso</summary>
    <div class="ahora-que">
    <p>Marca lo que vayas haciendo. Solo vive en esta pestaña: no se guarda ni se envía.</p>
    <label><input type="checkbox"> He confirmado el plazo y la fecha en la carta original</label>
    <label><input type="checkbox"> He reunido los documentos que me piden (o las pruebas, si reclamo)</label>
    <label><input type="checkbox"> He preparado mi respuesta o pedido ayuda presencial</label>
    <label><input type="checkbox"> Al presentarla, guardaré el justificante con fecha y hora</label>
    </div>
   </details>
   <details class="detalle">
    <summary>Ver de dónde sale esta información</summary>
    ${r.organismos.length>1?`<p><strong>También se menciona:</strong> ${esc(r.organismos.slice(1).join(", "))}</p>`:""}
    ${r.tiposDetectados.length?`<p class="meta"><strong>Señales detectadas:</strong> ${r.tiposDetectados.map(s=>esc(s.etiqueta)+" («"+esc(s.patron)+"»"+(s.condicional?", condicional":"")+")").join(" · ")}</p>`:""}
    <h4>Plazos que menciona la carta</h4>
    ${r.plazos.length?`<ul>${plazoHtml}</ul>`:"<p>No se ha detectado un plazo escrito.</p>"}
    <div class="aviso"><strong>Antes de decidir:</strong><ul>${r.advertencias.map(a=>"<li>"+esc(a)+"</li>").join("")}</ul></div>
    <p class="meta"><strong>Nivel de certeza:</strong> ${esc(r.certeza)} Esto orienta, no sustituye asesoramiento jurídico ni administrativo.</p>
   </details>
   ${r.glosario.length?`<details class="detalle"><summary>Palabras difíciles de tu carta</summary><ul>${r.glosario.map(([k,v])=>`<li><strong>${esc(k)}:</strong> ${esc(v)}</li>`).join("")}</ul></details>`:""}`;
  $("btn-volver").addEventListener("click",()=>{mostrarPantalla(1);desplazarA(document.getElementById("traductor"));$("carta").focus({preventScroll:true});});
  const btnSugerida=$("btn-respuesta-sugerida");
  if(btnSugerida) btnSugerida.addEventListener("click",()=>abrirRespuestaSugerida(plantillaSugerida.id,r,fecha));
  $("btn-otros-escritos").addEventListener("click",()=>{
    sel.value="";pintarCampos();
    desplazarA(abrirSeccion("escritos"),{block:"start"});
    sel.focus({preventScroll:true});
  });
  $("btn-escuchar-resultado").addEventListener("click",e=>{
    if($("voz-despacio").checked){hablarDespacio(bloquesParaEscuchar);return;}
    hablar(textoParaEscuchar,e.currentTarget);
  });
  $("btn-guardar-caso-resultado").addEventListener("click",guardarCaso);
  $("btn-ver-ayudas-resultado").addEventListener("click",()=>{marcarPaso(3);
    desplazarA(abrirSeccion("ayudas-seccion"),{block:"start"});});
  $("btn-parar-voz-resultado").addEventListener("click",pararVoz);

  /* Un paso claro: al pulsar, la vista previa aparece justo debajo
     y al final, tras revisarla, un solo botón grande «Imprimir o
     guardar PDF», siempre activo. Óscar probó arriba y abajo y
     con el de abajo basta: un solo botón, sin duplicar. */
  $("btn-ficha").addEventListener("click",()=>{
    const modo=$("modo-ia").value;
    const ficha=fichaOrientacion(r,{esEjemplo,modo});
    const htmlFicha='<article class="ficha-papel" aria-label="Ficha de orientación ciudadana">'+
      '<header><p class="ficha-marca">BUROCRACIA CERO</p><h2>Mi carta, explicada</h2>'+
      '<p>Ficha de orientación ciudadana · '+esc(new Date().toLocaleDateString("es-ES",{day:"numeric",month:"long",year:"numeric"}))+' · v'+VERSION_BC+'</p>'+
      '<p><strong>No es asesoramiento jurídico.</strong></p>'+
      (ficha.esEjemplo?'<p class="ficha-ejemplo"><strong>Ejemplo de prueba, no es tu carta.</strong></p>':"")+'</header>'+
      '<div class="ficha-contexto">'+ficha.contexto.map(x=>'<p>'+esc(x)+'</p>').join("")+'</div>'+
      ficha.secciones.map(x=>'<section><h3>'+esc(x.titulo)+'</h3><p>'+esc(x.texto)+'</p></section>').join("")+
      '<footer><p>'+esc(ficha.pie).replace(/\n/g,"<br>")+'</p></footer></article>';
    $("ficha-imprimible").innerHTML=htmlFicha;
    const botonImprimir='<button type="button" class="btn-imprimir-ficha">Imprimir o guardar PDF</button>';
    const previa=$("vista-previa-ficha");
    previa.innerHTML='<h4>Vista previa de tu explicación impresa</h4><p class="meta">Revísala aquí. Al final tienes el botón grande para imprimirla o guardarla en PDF.</p>'+
      htmlFicha+botonImprimir;
    previa.classList.remove("oculto");
    previa.querySelector(".btn-imprimir-ficha").addEventListener("click",()=>{
      document.body.classList.add("imprimir-ficha");
      /* Reflujo forzado: en iPhone la vista de impresión puede
         capturar la página antes de aplicar la clase si no se
         le da al navegador un instante de maquetación. */
      void document.body.offsetHeight;
      window.print();
    });
    desplazarA(previa,{block:"start"});
  });
  $("btn-copiar-resumen").addEventListener("click",async e=>{
    try{await navigator.clipboard.writeText(textoParaEscuchar);e.currentTarget.textContent="¡Resumen copiado!";}
    catch(err){e.currentTarget.textContent="No se pudo copiar: selecciónalo a mano";}
  });
  $("btn-copiar-tarjeta").addEventListener("click",async e=>{
    try{await navigator.clipboard.writeText(tarjetaResumen(r).texto);e.currentTarget.textContent="¡Tarjeta copiada!";}
    catch(err){e.currentTarget.textContent="No se pudo copiar la tarjeta";}
  });
  $("btn-imagen-tarjeta").addEventListener("click",()=>{
    const t=tarjetaResumen(r);
    const lienzo=document.createElement("canvas");lienzo.width=1200;lienzo.height=630;
    const ctx=lienzo.getContext("2d");
    ctx.fillStyle="#FAF7F2";ctx.fillRect(0,0,1200,630);
    ctx.fillStyle="#1B4D3E";ctx.fillRect(0,0,1200,110);
    ctx.fillStyle="#FAF7F2";ctx.font="700 44px Georgia,serif";ctx.fillText("Burocracia Cero",60,72);
    ctx.fillStyle="#1A1A1A";ctx.font="700 52px Georgia,serif";
    const envolver=(texto,x,y,ancho,alto,fuente)=>{
      ctx.font=fuente;const palabras=String(texto).split(" ");let linea="";
      for(const palabra of palabras){
        if(ctx.measureText(linea+" "+palabra).width>ancho&&linea){ctx.fillText(linea,x,y);y+=alto;linea=palabra;}
        else linea=linea?linea+" "+palabra:palabra;
      }
      if(linea)ctx.fillText(linea,x,y);
      return y+alto;
    };
    let y=envolver(t.titulo,60,190,1080,62,"700 52px Georgia,serif");
    y=envolver("Tipo de carta: "+t.tipo,60,y+16,1080,48,"400 38px system-ui,sans-serif");
    y=envolver("Estado: "+t.estado,60,y+8,1080,48,"700 38px system-ui,sans-serif");
    y=envolver("Plazo: "+t.plazo,60,y+8,1080,44,"400 34px system-ui,sans-serif");
    y=envolver("Siguiente paso: "+t.paso,60,y+8,1080,44,"400 34px system-ui,sans-serif");
    ctx.fillStyle="#44403C";ctx.font="400 28px system-ui,sans-serif";
    ctx.fillText(selloGenerado()+" Sin datos de tu carta.",60,590);
    lienzo.toBlob(b=>{
      if(!b)return;
      const enlace=document.createElement("a");enlace.href=URL.createObjectURL(b);
      enlace.download="burocracia-cero-resumen.png";document.body.appendChild(enlace);enlace.click();enlace.remove();
      setTimeout(()=>URL.revokeObjectURL(enlace.href),1000);
    },"image/png");
  });
  $("btn-borrar-resultado").addEventListener("click",()=>$("btn-borrar").click());
  $("btn-compartir-resultado").addEventListener("click",compartirWhatsApp);
  const btnIcs=$("btn-ics");
  if(btnIcs) btnIcs.addEventListener("click",()=>{
    const ics=generarICS(r.fechaLimite,"Fecha límite orientativa: "+r.tipo);
    if(!ics) return;
    const b=new Blob([ics],{type:"text/calendar;charset=utf-8"});
    const a=document.createElement("a");a.href=URL.createObjectURL(b);
    a.download="burocracia-cero-fecha-limite.ics";document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  });
  mostrarPantalla(2);
  desplazarA(document.getElementById("pantalla-resultado"),{block:"start",focus:$("resultado-titulo")});
}
let casoAntesDeBorrar=null, temporizadorDeshacerBorrar=null;
$("btn-borrar").addEventListener("click",()=>{
  if($("carta").value.trim()&&!window.confirm("¿Borrar tu carta, el resultado, los formularios y el caso guardado en tu móvil o tu ordenador? Podrás deshacerlo durante unos segundos.")) return;
  casoAntesDeBorrar=recogerCaso();
  try{localStorage.removeItem(CLAVE_CASO);}catch(e){}
  $("aviso-caso-guardado").innerHTML="";
  $("carta").value="";$("fecha-notificacion").value="";$("clave-byok").value="";
  $("modo-ia").value="rules";$("zona-byok").classList.add("oculto");iaConfirmada=false;actualizarPrivacidadModo();actualizarEtapas();
  sel.value="";pintarCampos();
  document.querySelectorAll("#campos input,#campos textarea").forEach(c=>c.value="");
  $("documento").textContent="";$("zona-documento").classList.add("oculto");estado($("estado-escrito"),"","");
  $("busca-ayuda").value="";mostrarPantalla(1);
  $("resultado").innerHTML="";$("salida-ia").innerHTML="";ultimoResultado=null;textoParaEscuchar="";resultadoEsEjemplo=false;
  pararVoz();
  $("estado-entrada").innerHTML='<div class="confirmacion" role="status">Todo borrado: carta, clave, formularios, borrador y caso guardado. <button type="button" id="btn-deshacer-borrar" class="secundario">Deshacer</button></div>';
  clearTimeout(temporizadorDeshacerBorrar);
  temporizadorDeshacerBorrar=setTimeout(()=>{casoAntesDeBorrar=null;
    const b=$("btn-deshacer-borrar"); if(b) b.remove();},5000);
  $("btn-deshacer-borrar").addEventListener("click",()=>{
    if(!casoAntesDeBorrar) return;
    $("carta").value=casoAntesDeBorrar.carta;actualizarEtapas();$("fecha-notificacion").value=casoAntesDeBorrar.fechaNotificacion||"";
    if(casoAntesDeBorrar.plantillaId){sel.value=casoAntesDeBorrar.plantillaId;pintarCampos();
      for(const [id,valor] of Object.entries(casoAntesDeBorrar.campos||{})){
        const campo=$("campo-"+id); if(campo) campo.value=valor;}}
    if(casoAntesDeBorrar.documento){$("documento").textContent=casoAntesDeBorrar.documento;$("zona-documento").classList.remove("oculto");}
    casoAntesDeBorrar=null;
    estado($("estado-entrada"),"Borrado deshecho. Tu carta vuelve a estar en pantalla, sin guardar.","ok");
  });
  $("carta").focus();
});
function verEjemplo(){
  const seccion=abrirSeccion("ejemplo-seccion");
  desplazarA(seccion,{block:"start"});
  $("titulo-ejemplo").focus({preventScroll:true});
}
function cargarEjemplo(traducir,texto=TEXTO_EJEMPLO_APREMIO){
  /* Mismo flujo que la entrada manual: valor, eventos input/change y
     etapas dependientes habilitadas en el mismo gesto. No solo
     textarea.value. «Probar con una carta de ejemplo» solo carga y
     enseña el texto; explicar es el siguiente toque de la persona.
     Solo «Ver el ejemplo explicado» explica directamente. */
  $("carta").value=texto;
  $("carta").dispatchEvent(new Event("input",{bubbles:true}));
  $("carta").dispatchEvent(new Event("change",{bubbles:true}));
  resultadoEsEjemplo=true;actualizarEtapas();
  mostrarPantalla(1);
  if(traducir){$("btn-traducir").click();}
  else{
    $("ayuda-explicar").textContent="Ejemplo cargado en la caja. Lee el texto y, cuando quieras, pulsa «Explicar mi carta».";
    estado($("estado-entrada"),"Ejemplo cargado en la caja. Lee el texto y, cuando quieras, pulsa «Explicar mi carta».","ok");
    desplazarA($("distintivo-ejemplo"));
  }
}
$("btn-ejemplo").addEventListener("click",()=>cargarEjemplo(false));
$("btn-probar-ejemplo").addEventListener("click",()=>cargarEjemplo(true));
$("btn-ejemplo-requerimiento").addEventListener("click",()=>cargarEjemplo(false,
  "Ejemplo ficticio. Ayuntamiento. Requerimiento de subsanación: se le requiere para que en el plazo de 10 días hábiles aporte el documento que falta en su solicitud. Si no lo aporta, se le tendrá por desistido."));
$("btn-ejemplo-bono").addEventListener("click",()=>{
  $("busca-ayuda").value="bono social";buscarAyudas();
  desplazarA(abrirSeccion("ayudas-seccion"));
});

/* --- Explicación asistida: provider rules/byok/local desacoplado.
   Principio rector: la IA explica, nunca inventa derechos/plazos ni sustituye la fuente. --- */
let iaConfirmada=false;
$("modo-ia").addEventListener("change",()=>{
  actualizarPrivacidadModo();
  $("zona-byok").classList.toggle("oculto",$("modo-ia").value!=="byok");
  iaConfirmada=false;$("salida-ia").innerHTML="";
});
$("btn-ia").addEventListener("click",async()=>{
  const texto=$("carta").value.trim();const salida=$("salida-ia");const modo=$("modo-ia").value;
  if(texto.length<30){estado(salida,"Pega primero el texto de la carta.","error");$("carta").focus();return;}
  if(modo!=="rules"&&!iaConfirmada){
    const detalle=modo==="local"
      ?"Activarás la IA local (inteligencia artificial en tu navegador). Se descargará un programa de terceros llamado WebLLM. Llega desde esm.run, una página de descargas. También se descargará un modelo. Esos servidores verán tu conexión. El modelo puede quedar guardado en tu navegador. Puede ocupar mucho espacio y fallar en iPhone."
      :"Activarás BYOK (usar tu propia clave de un servicio de IA). Tu carta se enviará a Groq, la empresa configurada (api.groq.com). Una clave de otra empresa no servirá. Tu clave solo vive en esta pestaña y no se guarda.";
    salida.innerHTML='<div class="aviso" role="alert"><strong>Antes de seguir:</strong><ul><li>'+esc(detalle)+'</li><li>La IA solo explica: nunca inventa derechos ni plazos ni sustituye la fuente oficial. Su respuesta es un borrador asistido.</li><li>La herramienta funciona igual sin IA.</li></ul><button type="button" id="btn-ia-confirmar">Entiendo, continuar</button> <button type="button" id="btn-ia-cancelar" class="secundario">Cancelar</button></div>';
    $("btn-ia-cancelar").addEventListener("click",()=>{salida.innerHTML="";estado(salida,"Cancelado. No se ha descargado ni enviado nada.","ok");});
    $("btn-ia-confirmar").addEventListener("click",()=>{iaConfirmada=true;$("btn-ia").click();});
    return;
  }
  const btn=$("btn-ia");btn.disabled=true;
  salida.innerHTML='<div class="tarjeta" role="status">Preparando explicación…</div>';
  try{
    const proveedor=window.BC_PROVIDER.crearProveedor(modo,{clave:$("clave-byok").value.trim()});
    const analisis=analizar(texto,$("fecha-notificacion").value||null);
    const r=await proveedor.resumir(texto,analisis,p=>{salida.innerHTML='<div class="tarjeta" role="status">Preparando IA local: '+esc(p.text||"")+"</div>";});
    salida.innerHTML='<div class="tarjeta"><h3>'+(r.borradorAsistido?"Explicación asistida (borrador)":"Explicación por reglas")+'</h3>'+(r.truncada?'<p class="aviso" role="alert"><strong>Respuesta truncada:</strong> el proveedor la cortó por longitud; no la tomes como explicación completa.</p>':"")+'<p>'+esc(r.texto).replace(/\n/g,"<br>")+'</p><p class="meta">'+esc(r.principio)+' Contrasta plazos, importes y obligaciones con el documento original y la fuente oficial. No decidas pagos ni recursos solo por esta explicación.</p></div>';
  }catch(e){
    estado(salida,"No ha podido completarse ("+(e.message||e)+"). Esta herramienta sigue explicando con reglas claras.","error");
  }finally{btn.disabled=false;}
});

/* --- Generador de escritos (borradores, no documentos listos) --- */
const sel=$("plantilla");
const opcionInicial=document.createElement("option");opcionInicial.value="";opcionInicial.textContent="Elige un escrito";sel.appendChild(opcionInicial);
D.plantillas.forEach(p=>{const o=document.createElement("option");o.value=p.id;o.textContent=p.titulo;sel.appendChild(o);});
function pintarCampos(){
  const p=D.plantillas.find(x=>x.id===sel.value);
  if(!p){$("plantilla-info").innerHTML="<p>Elige un tipo de escrito para ver cuándo usarlo, sus avisos y sus campos.</p>";$("campos").innerHTML="";estado($("estado-escrito"),"","");return;}
  $("plantilla-info").innerHTML=
    "<p><strong>Cuándo:</strong> "+esc(p.cuando)+"</p>"+
    '<p class="aviso"><strong>Aviso de esta plantilla:</strong> '+esc(p.aviso)+"</p>"+
    '<p class="meta">Plantilla v'+esc(p.version||D.version)+" · Revisada el "+esc(p.fechaRevision||D.fechaRevision)+
    " · Información pendiente de revisión (borrador, sin revisión jurídica profesional)"+
    (p.normativa?"<br>Referencia orientativa: "+esc(p.normativa):"")+
    (p.fuenteUrl&&/^https:\/\/[^\s]+$/.test(p.fuenteUrl)
      ?'<br>Fuente oficial comprobada el '+esc(p.fechaComprobacionFuente||"")+': <a href="'+esc(p.fuenteUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(p.fuenteNombre||p.fuenteUrl)+"</a> (alcance: "+esc(p.alcanceFuente||"")+")"
      :"<br>Fuente oficial: pendiente de comprobar")+
    "<br>Ámbito: "+esc(p.ambito||"")+
    (p.subcasos?"<br><strong>Subcasos:</strong> "+p.subcasos.map(esc).join(" · "):"")+
    (p.exclusiones?"<br><strong>No lo uses si:</strong> "+p.exclusiones.map(esc).join(" "):"")+
    (p.viasPosteriores?"<br><strong>Después:</strong> "+p.viasPosteriores.map(esc).join(" "):"")+
    (p.justificacionDni?"<br>DNI/NIE: "+esc(p.justificacionDni):"")+
    "<br>Es un borrador para revisar, no un documento listo para presentar ni asesoramiento jurídico.</p>";
  $("campos").innerHTML=p.campos.map(([id,et])=>
    `<label for="campo-${id}">${esc(et)}</label>`+
    (["hechos","pruebas","documentos","fundamentos","relacion","gastos","pendientes","desperfectos","peticion","reclamacionPrevia"].includes(id)
      ?`<textarea id="campo-${id}" rows="3"></textarea>`
      :`<input id="campo-${id}" type="text" autocomplete="off">`)).join("");
  estado($("estado-escrito"),"","");
}
sel.addEventListener("change",pintarCampos);pintarCampos();
/* Abre tu borrador con el tipo ya elegido y rellena solo los datos
   claros que ya constan (organismo detectado, fecha que indicó la
   persona, plazo que menciona la carta y fecha de hoy). Nada de
   nombre, DNI ni expediente: eso lo pone la persona y lo revisa. */
function abrirRespuestaSugerida(plantillaId,r,fechaNotificacion){
  marcarPaso(3);
  sel.value=plantillaId;pintarCampos();
  const rellenar=(id,valor)=>{
    const campo=$("campo-"+id);
    if(campo&&valor&&!campo.value.trim()) campo.value=valor;
  };
  if(r&&r.organismos&&r.organismos.length) rellenar("organismo",r.organismos[0]);
  if(fechaNotificacion) rellenar("fechaNotificacion",formatoFecha(fechaNotificacion));
  if(r&&r.plazos&&r.plazos.length)
    rellenar("plazoIndicado",r.plazos[0].cantidad+" "+r.plazos[0].etiquetaModalidad);
  rellenar("fechaEscrito",new Date().toLocaleDateString("es-ES",{day:"numeric",month:"long",year:"numeric"}));
  estado($("estado-escrito"),"Ya está elegido el borrador que encaja con tu carta y rellenados solo los datos claros. Revísalos, completa el resto y, si no encaja, cambia el tipo de escrito arriba.","ok");
  desplazarA(abrirSeccion("escritos"),{block:"start"});
  $("titulo-escritos").focus({preventScroll:true});
}

function huecosSinCompletar(){
  return ($("documento").textContent.match(/\[[^\]]+\]/g)||[]);
}
$("btn-generar").addEventListener("click",()=>{
  const p=D.plantillas.find(x=>x.id===sel.value);
  if(!p){estado($("estado-escrito"),"Elige primero un tipo de escrito.","error");sel.focus({preventScroll:true});return;}
  let texto=p.cuerpo; const vacios=[];
  p.campos.forEach(([id,et])=>{
    const v=$("campo-"+id).value.trim();
    if(!v) vacios.push(et);
    texto=texto.split("{"+id+"}").join(v||"["+et+"]");
  });
  $("documento").textContent=texto;
  $("zona-documento").classList.remove("oculto");
  if(vacios.length){
    estado($("estado-escrito"),"Borrador generado con "+vacios.length+" hueco(s) sin completar: "+vacios.join("; ")+". Complétalos en el formulario y vuelve a generar, o edita el texto tras copiarlo. No lo presentes con corchetes.","error");
  }else{
    estado($("estado-escrito"),"Borrador generado sin huecos. Revísalo entero, comprueba plazo y destinatario, y guarda el justificante al presentarlo.","ok");
  }
  desplazarA($("zona-documento"));
  $("documento-titulo").focus({preventScroll:true});
});
$("btn-copiar").addEventListener("click",async()=>{
  const huecos=huecosSinCompletar();
  try{
    await navigator.clipboard.writeText($("documento").textContent);
    $("btn-copiar").textContent="¡Copiado!";
    estado($("estado-escrito"),huecos.length?"Copiado, pero quedan "+huecos.length+" hueco(s) entre corchetes por completar.":"Copiado. Revísalo antes de presentarlo.",huecos.length?"error":"ok");
  }catch(e){
    estado($("estado-escrito"),"No se pudo copiar automáticamente: selecciona el texto del borrador y cópialo a mano.","error");
  }
});
$("btn-descargar").addEventListener("click",()=>{
  const huecos=huecosSinCompletar();
  const b=new Blob([$("documento").textContent],{type:"text/plain;charset=utf-8"});
  const a=document.createElement("a");a.href=URL.createObjectURL(b);
  a.download="borrador-burocracia-cero.txt";document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  estado($("estado-escrito"),huecos.length?"Descargado con "+huecos.length+" hueco(s) sin completar: no lo presentes así.":"Borrador descargado. Revísalo antes de presentarlo.",huecos.length?"error":"ok");
});
$("btn-imprimir").addEventListener("click",()=>{
  const huecos=huecosSinCompletar();
  if(huecos.length) estado($("estado-escrito"),"Ojo: el borrador tiene "+huecos.length+" hueco(s) sin completar. Se imprimirá solo el borrador.","error");
  /* Igual que la ficha: el borrador se copia a un contenedor propio
     fuera de main y solo eso sale en papel. Sin esto, el iPhone
     imprimía la página entera con sus secciones plegables. */
  const papel=document.createElement("pre");
  papel.className="borrador-papel";
  papel.textContent=$("documento").textContent;
  $("borrador-imprimible").replaceChildren(papel);
  document.body.classList.add("imprimir-borrador");
  void document.body.offsetHeight;
  window.print();
});

/* --- Catálogo de ayudas: modelo -> contrato -> vista -> pintado ---
   Modelo datos.js; contrato esquema.js decide publicación; vista.js
   convierte a etiquetas/textos; aquí solo se pinta HTML y se busca.
   Sin esquema/vista cargados no se muestra ninguna: nada de fallback
   por estado almacenado, que duplicaría la validación editorial. */
function pintarAyudas(lista,mensaje){
  const modelos=(window.BC_VISTA&&window.BC_RENDER)
    ?lista.map(a=>window.BC_VISTA.construirModeloVistaFicha(a)):[];
  const pintadas=window.BC_RENDER
    ?window.BC_RENDER.renderizarCatalogoPublico(modelos,$("ayudas")):0;
  if(mensaje) estado($("estado-ayudas"),mensaje,pintadas?"ok":"error");
  else if(lista.length&&!pintadas) estado($("estado-ayudas"),"Algo no ha cargado bien y las ayudas no se pueden mostrar ahora. Recarga la página; si sigue igual, prueba más tarde.","error");
}
const verificadas=window.BC_ESQUEMA?D.ayudas.filter(a=>window.BC_ESQUEMA.ayudaVisible(a)):[];
pintarAyudas(verificadas);
avisoArranque();
function buscarAyudas(){
  const q=normaliza($("busca-ayuda").value.trim());
  const lista=verificadas.filter(a=>!q||normaliza([a.id,a.titulo,a.descripcion,a.categoria,a.organismo,a.canalTramite,(a.claves||[]).join(" "),(a.requisitos||[]).map(r=>typeof r==="string"?r:(r&&r.texto)||"").join(" ")].join(" ")).includes(q));
  pintarAyudas(lista,q?lista.length+" ayuda(s) con información revisada para «"+$("busca-ayuda").value.trim()+"».":"Mostrando todas las ayudas con información revisada.");
}
$("btn-buscar-ayuda").addEventListener("click",buscarAyudas);
$("busca-ayuda").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();buscarAyudas();}});
$("btn-cuestionario").addEventListener("click",()=>{
  const situacion=$("q-situacion").value;
  const lista=verificadas.filter(a=>a.claves.some(k=>situacion.includes(k))||situacion==="todo");
  pintarAyudas(lista,lista.length+" ayuda(s) con información revisada según tu situación. Comprueba requisitos en la fuente oficial: aparecer aquí no garantiza tener derecho.");
  desplazarA($("ayudas"));
});
/* Casos frecuentes: cada uno lleva a su módulo, no son adorno. */
document.querySelectorAll("[data-caso]").forEach(btn=>btn.addEventListener("click",()=>{
  const caso=btn.dataset.caso;
  if(caso==="ejemplo"){cargarEjemplo(false);return;}
  if(caso==="traductor"){mostrarPantalla(1);desplazarA(document.getElementById("traductor"));$("carta").focus({preventScroll:true});return;}
  if(caso==="bono-social"){$("busca-ayuda").value="bono social";buscarAyudas();desplazarA(abrirSeccion("ayudas-seccion"));return;}
  sel.value=caso;pintarCampos();desplazarA(abrirSeccion("escritos"));sel.focus({preventScroll:true});
}));
actualizarPrivacidadModo();actualizarEtapas();recuperarCaso();actualizarEtapas();

}
if(typeof module!=="undefined") module.exports={analizar,extraerPlazo,extraerPlazos,extraerImportes,sumarPlazo,fechaCivil,diasEntre,detectarTipos,sugerirRespuesta,generarICS,textoCompartir,enlaceWhatsApp,estadoResultado,distincionResultado,tarjetaResumen,fichaOrientacion,privacidadModo,nombreModo,extraerFechaCarta,extraerEnlaceOficial,extraerFechasMencionadas,extraerOrganismoExplicito,extraerConcepto,extraerPlazoPago,NO_IDENTIFICADO,detenerVoz,limpiarCarta,detectarSensibles,accionPrincipal,serializarCaso,deserializarCaso,selloGenerado,limpiarTextoFoto,textoFotoUtil,OCR_FOTO,validarFotoArchivo,VERSION_BC,CLAVE_CASO,TEXTO_EJEMPLO_APREMIO,esTextoEjemplo};
