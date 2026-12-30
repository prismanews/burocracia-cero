# Plantillas para iterar Burocracia Cero

## 1) Prompt corto de iteración

Contexto: Burocracia Cero ayuda a entender cartas de la Administración
en palabras sencillas. Persona sin informática, carta en la mano.

Reglas fijas intocables:

- Principio literal: «la IA explica, nunca inventa derechos ni plazos
  ni sustituye a la fuente oficial».
- Las reglas funcionan en el dispositivo. Nada sale salvo BYOK (tu
  propia clave) o IA local confirmada expresamente.
- Avisos de privacidad y límites siempre visibles donde toquen.
- Nunca pedir contraseñas, códigos SMS ni datos bancarios completos.
- Antes de pegar: eliminar DNI, IBAN, expedientes, direcciones,
  teléfonos y datos de terceras personas ([DATO OMITIDO]).

Tarea concreta: [RELLENAR: qué cambiar, dónde y para quién].

Restricciones:

- Español claro, frases de máximo 15 palabras, una idea por frase.
- Sin jerga sin traducir: cada sigla se explica la primera vez.
- Accesibilidad AA completa: contraste, foco, teclado, labels,
  aria-live, voz parable, botones de 44×44 px como mínimo.
- No eliminar funciones: mover a desplegable si estorban.
- Sin inventar datos, teléfonos, casos reales ni certezas.

Entregable: bloque modificado + una línea de qué cambió y por qué.

## 2) Plantilla de revisión (checklist)

### Honestidad
- [ ] Frase literal del principio presente.
- [ ] Límites de esta herramienta: palabras clave, puede equivocarse.
- [ ] Límites de plazos: orientativo, días hábiles sin festivos.
- [ ] Límites de tu borrador: pendiente de revisión jurídica.
- [ ] Avisos de privacidad con excepciones BYOK e IA local.
- [ ] Nada de contraseñas, SMS ni datos bancarios completos.

### Jerarquía
- [ ] Título, una frase y campo primero.
- [ ] Lo técnico plegado y cerrado («¿Cómo funciona por dentro?»).
- [ ] Aviso legal visible antes de pegar, junto al campo.
- [ ] Cierre «¿Y ahora qué hago?» con acciones concretas.

### Lenguaje claro
- [ ] Frases de máximo 15 palabras en la superficie principal.
- [ ] Siglas explicadas la primera vez (BYOK, Groq, IA local, WebLLM,
      esm.run, PVPC, IPREM).
- [ ] Voz activa y segunda persona.
- [ ] Sin «el traductor», «el generador» ni «el catálogo» como sujetos.

### Accesibilidad
- [ ] Foco visible y navegación completa por teclado.
- [ ] Label en todos los campos y aria-live en resultados.
- [ ] Voz alta iniciable, pausable y detenible.
- [ ] Contraste AA y botones de 44×44 px como mínimo.
- [ ] Letra grande y prefers-reduced-motion.
- [ ] Estado nunca solo por color: icono y texto.

### Funcionalidad
- [ ] Entender la carta, plazos, tu borrador y las ayudas funcionan.
- [ ] Nada eliminado sin justificar; si estorba, va a desplegable.

Entregable de la revisión: fallos encontrados y corrección concreta de
cada uno. Si algo no se puede corregir sin romper una función, decirlo
explícitamente en vez de inventar una solución.
