# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Proyecto

Arcade Vault: plataforma para jugar online y competir por puntuación. Aún es el scaffold de `create-next-app`; no hay juegos, datos ni backend.

## Comandos

```bash
npm run dev      # servidor de desarrollo
npm run build    # build de producción
npm run start    # sirve el build
npm run lint     # ESLint (flat config); un archivo: npx eslint app/page.tsx
npx next typegen && npx tsc --noEmit   # typecheck (typegen genera LayoutProps, PageProps, etc.)
```

No hay framework de tests configurado.

## Flujo de trabajo: Spec Driven Design

Las funcionalidades se desarrollan con `/spec` (especificar) y luego `/spec-impl` (implementar). Vienen de https://github.com/Klerith/fernando-skills; si no están disponibles:

```bash
npx skills@latest add Klerith/fernando-skills
```

## Arquitectura

Next.js 16 (App Router, `app/`), React 19, TypeScript estricto, Tailwind 4. Alias `@/*` apunta a la raíz del repo.

Configuración no estándar en `next.config.ts`:

- `cacheComponents: true`: los datos son dinámicos por defecto; se cachea explícitamente con `use cache` / `cacheLife` / `cacheTag`. No se admite el export `runtime` en rutas. La navegación usa `<Activity>`, así que el estado de los componentes **se conserva** al cambiar de ruta y los effects se limpian y recrean (relevante para game loops, timers, audio y listeners).
- `partialPrefetching: true`: los `<Link>` precargan solo el App Shell de cada ruta; `prefetch={true}` para precargar más.
- Tailwind se compila con el loader `@tailwindcss/turbopack` (regla `turbopack.rules`), no con PostCSS. Los tokens de tema se definen en CSS con `@theme` en `app/globals.css`; no hay `tailwind.config`.
