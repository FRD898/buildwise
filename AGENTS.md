<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Buildwise

App companion del curso "Product Builder con IA": el contenido de los talleres (MDX) y un
conector MCP que entrega plantillas y criterios al agente del alumno. Todo el contenido va en español.

## Comandos
- `pnpm dev` levanta el sitio y el conector en `localhost:3000`.
- `pnpm lint`.
- `pnpm test` necesita `pnpm dev` levantado: prueba el conector en `localhost:3000/mcp`
  (otro puerto con `CONECTOR_URL`). Un solo archivo: `pnpm test <ruta>`.

## Terminado significa
- `pnpm lint` y `pnpm test` en verde.
- Si cambiaste contenido, la página abre en `pnpm dev`.

## Trampas
- Cada archivo de `templates/` o `criterios/` necesita su entrada en `lib/catalogo.ts`;
  `verificarCatalogo()` hace fallar `pnpm dev` y el build si falta.
- Spec y PRD son lo mismo en este repo: viven en `docs/specs/` y se escriben con `templates/prd.md`.

## Dónde está cada cosa
- Antes de agregar una funcionalidad nueva para el alumno (no contenido de un taller):
  lee `docs/product-brief.md` (Qué no es) y `docs/proyecto/decision-producto.md`.
  Ahí está lo que ya se descartó y por qué.
- Para las diapositivas de un taller: `docs/adrs/estructura-de-presentacion-en-clase.md`.
- Antes de tocar el conector (`app/mcp/`, `lib/catalogo.ts`): lee
  `docs/system-design/conector-buildwise.md`. Las reglas que debe cumplir están en
  `docs/specs/conector-buildwise.md`.

## Qué documento toca
| Si vas a… | Va en | Plantilla | Se revisa con |
|---|---|---|---|
| Decidir qué es y qué no es el producto | `docs/product-brief.md` | `templates/product-brief.md` | — |
| Definir qué construir y cómo se acepta (spec o PRD) | `docs/specs/` | `templates/prd.md` | `criterios/revisar-prd.md`, `criterios/que-probar.md` |
| Diseñar algo nuevo o difícil de deshacer | `docs/system-design/` | `templates/diseno-tecnico.md` | `criterios/revisar-diseno.md` |
| Tomar una decisión con alternativas | `docs/adrs/` | `templates/adr.md` | — |
