# Revisar un AGENTS.md

Preguntas para revisar un `AGENTS.md` (o `CLAUDE.md`). Sirven al escribirlo, al cambiar de modelo y cada vez que el agente repite un error.

El agente lo carga al empezar cada sesión, así que cada línea cuesta en cada tarea. Por cada problema, cita la línea y di qué falla y adónde va. No reescribas el archivo entero: propón qué borrar, qué mover y qué acortar.

## 1. ¿Cada línea pasa el triaje?

> Las tres preguntas van en orden. La primera con respuesta "sí" decide.

- **¿El agente lo deduce leyendo el código?** El stack que dice `package.json`, las carpetas con nombre obvio, lo que muestra un comando. Se borra.
- **¿Un test, el build o un hook lo puede imponer?** Si romperlo es grave, se escribe la comprobación y se borra la línea: una línea es una sugerencia; una comprobación falla aunque el agente no la lea.
- **¿Ninguna de las dos?** Se queda en una línea corta y con su porqué, o se cambia por un enlace a su documento.

## 2. ¿Cada enlace se sigue cuando hace falta, y solo entonces?

> Un enlace conecta las palabras con que se pide un cambio con el documento que lo explica.

- **¿El "cuándo" nombra un tipo de cambio?** "Antes de escribir una spec" sí; "antes de tocar suscripciones" es demasiado amplio: el agente lo sigue en casi cualquier tarea.
- **¿Usa las palabras con que se pediría el cambio?** Si el documento las usa también, el enlace sobra: la búsqueda ya lo encuentra.
- **¿El documento al que apunta está al día?** Uno viejo confunde más que uno que falta. Si una decisión se reemplazó, tiene que decirlo el propio documento.

## 3. ¿"Terminado" se puede comprobar?

- **¿Están los comandos exactos?** Levantar, probar todo, probar un archivo, lint, con sus condiciones (por ejemplo, "necesita `pnpm dev` levantado").
- **¿Dice qué revisar a mano?** Lo que ningún comando comprueba, como que una página se vea bien.

## 4. ¿Sobra algo con el modelo actual?

> Con modelos frontier, las instrucciones de más cuestan y no mejoran el resultado. Con modelos más chicos o viejos, mide antes de borrar.

- **¿Hay MAYÚSCULAS, IMPORTANT o MUST?** Cámbialos por el porqué.
- **¿Hay rituales como "revisa dos veces" o "sé cuidadoso"?** Se borran; el criterio de terminado se queda.
- **¿Hay reglas que el modelo ya no necesita?** Cada una se agregó por un error; si ya no ocurre, se quita.
- **¿Contradice otra instrucción, global o de otra carpeta?** Una de las dos sobra; el agente no sabe cuál manda.
- **¿Pasa de 60 líneas?** Lo que sobra va a su documento, a un `AGENTS.md` en su carpeta o a una skill.
- **¿Hay un bloque que escribe una herramienta** (por ejemplo, `next dev`)? Se deja: se vuelve a generar solo.
