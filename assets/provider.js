/* Proveedor desacoplado Burocracia Cero v0.5.2.
   PRINCIPIO RECTOR: la IA explica, nunca inventa derechos/plazos ni sustituye la fuente.
   rules = motor principal determinista. byok/local = sugerencia marcada como
   borrador asistido; nunca sobrescriben plazos, importes ni campos normativos. */
(function(){
"use strict";
const PRINCIPIO="La IA explica, nunca inventa derechos ni plazos, ni sustituye la fuente oficial ni el documento original.";
const SISTEMA="Explica en español claro, en máximo 3 puntos, qué parece decir esta notificación. PRINCIPIO RECTOR: "+PRINCIPIO+" No afirmes que la persona tiene derecho a una ayuda, prestación o recurso. No calcules ni inventes fechas límite: solo repite plazos que consten literalmente en el texto, citándolos. Si algo no consta, di «no consta en el texto». Remite siempre a comprobar en la notificación y la fuente oficial.";
/* Endpoint BYOK estricto: https, hostname DNS público con punto,
   sin credenciales embebidas y sin espacios. La clave viaja en
   Authorization; http, user:pass@, localhost o un host sin dominio
   debilitarían el transporte o filtrarían la clave a un destino no
   previsto. Se valida antes de cualquier fetch y al crear el proveedor. */
function endpointSeguro(endpoint){
 if(typeof endpoint!=="string"||!endpoint||/\s/.test(endpoint))
   throw new Error("Endpoint BYOK rechazado: URL https sin espacios");
 let u; try{u=new URL(endpoint);}catch(e){throw new Error("Endpoint BYOK no válido: debe ser una URL https");}
 const host=u.hostname.toLowerCase();
 const dnsPublico=/^(?=.{1,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(host);
 if(u.protocol!=="https:"||!dnsPublico||host==="localhost"||host.endsWith(".localhost")||host.endsWith(".local")||u.username||u.password)
   throw new Error("Endpoint BYOK rechazado: solo https con hostname DNS público con punto y sin credenciales en la URL");
 return u.toString();
}
/* Respuesta BYOK defensiva: un proveedor puede devolver no-JSON,
   error con forma inesperada o choices vacío. Nunca se accede a ciegas
   ni se vuelca el cuerpo (podría traer datos) en el error. */
async function respuestaByok(r){
 if(!r||typeof r.json!=="function")throw new Error("El proveedor respondió de forma no válida");
 if(!r.ok)throw new Error("El proveedor respondió "+(r.status||"con error"));
 let j; try{j=await r.json();}catch(e){throw new Error("El proveedor no devolvió JSON válido");}
 const choice=j&&Array.isArray(j.choices)?j.choices[0]:null;
 const contenido=choice&&choice.message?choice.message.content:null;
 if(typeof contenido!=="string"||!contenido.trim())
   throw new Error("El proveedor devolvió una respuesta vacía o inesperada");
 const finishReason=typeof choice.finish_reason==="string"&&choice.finish_reason?choice.finish_reason:null;
 return{texto:contenido,truncada:finishReason==="length",finishReason};
}
async function textoRespuestaByok(r){return (await respuestaByok(r)).texto;}
function crearProveedor(modo,opciones){
 opciones=opciones||{};
 if(modo==="rules")return{modo:"rules",principio:PRINCIPIO,async resumir(texto,analisis){
   if(!analisis)throw new Error("rules necesita el análisis determinista");
   return{tipo:"reglas",borradorAsistido:false,principio:PRINCIPIO,
     texto:"Qué es: "+analisis.tipo+" de "+analisis.organismo+". "+analisis.explicacion+" Qué hacer: "+analisis.siguientePaso+" Si no haces nada: "+analisis.siNo};
 }};
 if(modo==="byok"){
   const endpoint=endpointSeguro(opciones.endpoint||"https://api.groq.com/openai/v1/chat/completions");
   return{modo:"byok",principio:PRINCIPIO,async resumir(texto){
   if(!opciones.clave)throw new Error("Falta tu clave API (solo vive en esta pestaña)");
   const r=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+opciones.clave},
     body:JSON.stringify({model:opciones.modelo||"llama-3.1-8b-instant",temperature:0.2,messages:[{role:"system",content:SISTEMA},{role:"user",content:String(texto).slice(0,6000)}]})});
   const respuesta=await respuestaByok(r);
   return{tipo:"byok",borradorAsistido:true,principio:PRINCIPIO,texto:respuesta.texto,
     truncada:respuesta.truncada,finishReason:respuesta.finishReason};
 }};}
 if(modo==="local")return{modo:"local",principio:PRINCIPIO,async resumir(texto,analisis,progreso){
   if(typeof navigator!=="undefined"&&!navigator.gpu)throw new Error("Sin WebGPU: la IA local no puede funcionar aquí");
   const webllm=await import("https://esm.run/@mlc-ai/web-llm");
   const motor=await webllm.CreateMLCEngine(opciones.modelo||"Llama-3.2-1B-Instruct-q4f16_1-MLC",{initProgressCallback:progreso});
   const resp=await motor.chat.completions.create({messages:[{role:"system",content:SISTEMA},{role:"user",content:String(texto).slice(0,6000)}],temperature:0.2});
   return{tipo:"local",borradorAsistido:true,principio:PRINCIPIO,texto:resp.choices[0].message.content};
 }};
 throw new Error("Modo no válido: usa rules, byok o local");
}
const api={PRINCIPIO,SISTEMA,crearProveedor,endpointSeguro,respuestaByok,textoRespuestaByok};
if(typeof window!=="undefined")window.BC_PROVIDER=api;
if(typeof module!=="undefined")module.exports=api;
})();
