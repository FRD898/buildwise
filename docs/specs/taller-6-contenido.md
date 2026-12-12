# Contenido de taller 6

| Campo | Valor |
|-------|-------|
| **Estado** | Borrador |
| **Módulo** | Contenido del curso |
| **Depende de** | `templates/agents-md.md`, `criterios/revisar-agents-md.md` y sus entradas en `lib/catalogo.ts`; punto de control `taller-06-inicio` (un `AGENTS.md` genérico, sin enlaces) y la rama `taller-06-mapa`, con el mapa recomendado ya probado |
| **Diseño técnico** | Ninguno (el render ya está en [Renderizado de talleres (MDX)](./render-talleres.md)) |
| **ADR relacionado** | [Formato de contenido para talleres](../adrs/content-format-for-workshops.md), [Estructura de presentación en clase](../adrs/estructura-de-presentacion-en-clase.md) |

---

## 1. Resumen

Hasta el taller 5, el alumno escribió lo que el proyecto decidió (brief, decisión de producto, ADR, specs, diseño). Pero el agente no recuerda nada entre sesiones: solo sabe lo que está en su contexto, y busca por palabras. Lo que vive con otro vocabulario no lo encuentra, aunque esté escrito.

El taller 6 enseña qué ve el agente, por qué se degrada y cómo se administra, y convierte el `AGENTS.md` mínimo en un **mapa**: pocas líneas con lo que el agente no puede deducir y enlaces que dicen cuándo leer cada documento. Lo que no puede romperse no va en el mapa: va en una comprobación.

Lo demuestra con una prueba ciega: un agente sin historia recibe un pedido genérico, en vivo, una vez sin mapa y una vez con el mapa recomendado (rama `taller-06-mapa`, congelada). Antes de clase se repitió cinco veces por versión (sin mapa 0 de 5, con mapa 5 de 5), como respaldo. El conector no se toca.

**Lo que respalda el taller** (cada cifra, con su fuente en la página):
- El contexto se degrada antes de llenarse (*context rot*: OpenAI, Google, Anthropic, Chroma), y lo del medio se usa peor (*Lost in the Middle*).
- Buscar por palabras falla con otro vocabulario (NoLiMa).
- Más texto no es mejor resultado (Gloaguen et al., Lulla et al., IFScale; Anthropic recomienda menos de 200 líneas).
- Con modelos frontier, las reglas de más sobran (Anthropic, *Unhobbling agent harnesses*).
- Una regla sin excepciones va en una comprobación, no en el archivo de instrucciones (documentación de Claude Code).

## 2. Alcance

**Incluye**
- **Apertura y Pregunta:** los cuatro tiempos del ADR. La Pregunta, *"¿Alguna vez el agente olvidó algo que le dijiste hace un rato?"*, se retoma en el Cierre.
- **Concepto, tres ideas:**
  - *El escritorio del agente es limitado:* qué es el contexto, *context rot*, lo del medio, y `/context`, `/clear`, `/compact`.
  - *`AGENTS.md` es un mapa, no un manual:* el agente busca palabras; el mapa tiene lo que no puede deducir y enlaces con su "cuándo"; las capas de Buildwise; la evidencia.
  - *Lo que no puede romperse va en una comprobación:* el ejemplo del catálogo.
- **Aplicación, cinco partes:** prueba sin mapa; triaje del `AGENTS.md` de partida, que explica el mapa recomendado (preparado antes de clase); prueba con ese mapa; comparar los dos resultados; conectar un MCP y verlo en `/context`.
- **Cierre:** la Pregunta retomada, el entregable (`taller-06-fin`) y por qué no se probó en vivo que respete lo descartado.
- **Para tu proyecto:** tres ejercicios (mirar el escritorio, triaje del propio `AGENTS.md`, ¿respeta lo descartado?), con la plantilla `agents-md` y los criterios `revisar-agents-md`.
- **Extra:** ¿seguir, limpiar o compactar?; `AGENTS.md`, `CLAUDE.md` y `/init`; auditar las instrucciones; lo que sobra con modelos frontier; MCP y lo que viene; lecturas.
- **Forma:** cada diapositiva cabe en una pantalla, con una tabla o hasta cuatro viñetas.

**No incluye — y por qué**
- Tocar el conector — lo fija el plan del taller 6.
- Generar el `AGENTS.md` con `/init` en vivo — lo generado no mejora los resultados (Gloaguen et al.).
- Reglas por carpeta (`.claude/rules`) — son de Claude Code y Buildwise es chico; se menciona un `AGENTS.md` por paquete.
- Subagentes (taller 8), revisores de contexto limpio (taller 9) y descripciones de herramientas (taller 10).
- Probar en vivo que respete lo descartado — se negó con y sin mapa; queda como ejercicio.
- Construir antes de clase lo que la prueba pide, o nombrar dónde va — la prueba dejaría de probar el mapa.
- Minutos, guion y cuestionario — viven fuera de este repo.

## 3. Cómo lo usa quien lo usa

**El alumno**

1. Sigue la sesión en vivo → apuesta antes de cada prueba y ve al mismo pedido fallar sin mapa y resolverse con él.
2. Abre la página después → encuentra los prompts, la tabla de triaje y qué observar en cada parte.
3. Se suma en el taller 6 o no tiene proyecto propio → parte de `taller-06-inicio`.
4. Quiere aplicarlo a su proyecto → hace los tres ejercicios, con la plantilla y los criterios.
5. Usa otro agente (Codex, Cursor, OpenCode) → el mapa es el mismo `AGENTS.md`.

**El docente, en vivo**

6. Una prueba en vivo sale distinto de lo esperado → muestra las ejecuciones previas (0 de 5 y 5 de 5): un enlace es una sugerencia.
7. Context7 no conecta → muestra los números de `/context` medidos antes.
8. El tiempo se atrasa → recorta Context7 primero.

## 4. Criterios de aceptación

- **TALLER6-1** — La página debe mostrar las secciones en el orden del ADR de estructura: Apertura, Pregunta, Concepto, Aplicación, Cierre, Extra.
- **TALLER6-2** — La página debe tener como máximo tres ideas en Concepto.
- **TALLER6-3** — La página debe mostrar la Pregunta, y el Cierre debe retomarla.
- **TALLER6-4** — La primera idea debe decir qué entra en el contexto y qué hace cada uno de `/context`, `/clear` y `/compact`.
- **TALLER6-5** — La segunda idea debe explicar por qué la búsqueda por palabras no encuentra lo que vive con otro vocabulario, y qué dos cosas tiene un mapa.
- **TALLER6-6** — La segunda idea debe mostrar las capas de Buildwise y cuándo ve el agente cada una.
- **TALLER6-7** — Cada cifra de la investigación debe enlazar su fuente.
- **TALLER6-8** — La tercera idea debe mostrar un ejemplo de Buildwise en que una comprobación impone una regla.
- **TALLER6-9** — Cada parte de Aplicación debe decir qué observar y mostrar su prompt o comando completo, listo para copiar.
- **TALLER6-10** — La página debe pedir la apuesta antes de cada prueba.
- **TALLER6-11** — La página no debe nombrar la ruta ni los archivos que la prueba espera que el agente cree.
- **TALLER6-12** — El triaje debe mostrar la tabla de triaje y la trampa del bloque de Next.js.
- **TALLER6-13** — El Cierre debe dar los tres ejercicios, la plantilla de `AGENTS.md` y sus criterios de revisión.
- **TALLER6-14** — La página debe referirse a sesiones anteriores por número ("en el taller 4"), nunca con fechas relativas.

## 5. Preguntas abiertas

Ninguna.
