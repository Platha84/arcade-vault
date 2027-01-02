# SPEC 01 — MVP visual de Arcade Vault

> **Status:** Implementado
> **Depends on:** —
> **Date:** 2027-01-02
> **Objective:** Portar a Next.js todas las pantallas de `resources/templates/` como interfaz navegable con datos ficticios, sin juegos ni backend.

## Scope

**In:**

- Rutas:

  | Ruta | Pantalla | Plantilla |
  |---|---|---|
  | `/` | Biblioteca | `biblioteca.jsx` |
  | `/games/[id]` | Detalle | `detalle.jsx` |
  | `/games/[id]/play` | Reproductor | `reproductor.jsx` |
  | `/login` | Acceso | `auth.jsx` |
  | `/hall-of-fame` | Salón de la Fama | `salon.jsx` |

- Nav (con menú móvil) y footer comunes, en el layout raíz (`nav.jsx`, `app.jsx`).
- Biblioteca: búsqueda por nombre, filtro por categoría, estado "NO HAY RESULTADOS", efecto tilt en las tarjetas.
- Detalle: portada, etiquetas, estadísticas y top 10 ficticio.
- Reproductor: el placeholder de la plantilla tal cual (puntuación simulada con timer, nivel, pausa, FIN, modal, guardar, reiniciar, salir). Se sustituirá por los juegos reales.
- Acceso: pestañas iniciar sesión / crear cuenta, botón de invitado.
- Salón: pestañas por juego, podio y tabla.
- Datos ficticios en `app/data/`.
- Reemplazo de la página de ejemplo de `create-next-app`.

**Out of scope (for future specs):**

- Juegos reales.
- Autenticación real, sesión o estado de usuario (incluido Google/GitHub).
- Persistencia de cualquier tipo (`localStorage`, base de datos), API.
- Fila "TU MEJOR MARCA" del Salón, nombre de usuario y cerrar sesión en el Nav (requieren usuario).
- Sistema real de créditos (el contador es texto fijo).
- Tests automáticos.

## Data model

`app/data/games.ts`:

```ts
export type Category = "ARCADE" | "PUZZLE" | "SHOOTER" | "VERSUS";
export type GameColor = "cyan" | "magenta" | "yellow" | "green";

export interface Game {
  id: string;
  title: string;
  short: string;
  long: string;
  cat: Category;
  cover: string; // clase CSS: cover-bricks, cover-tetro...
  color: GameColor;
  best: number;
  plays: string;
}

export const GAMES: Game[]; // los 8 juegos de data.jsx
export const CATS: Array<"TODOS" | Category>;
```

`app/data/scores.ts`:

```ts
export interface ScoreRow {
  rank: number;
  name: string;
  score: number;
  date: string; // DD/MM/YYYY
}

export const PLAYERS: string[];
export function seededScores(seed: number, count?: number): ScoreRow[];
```

Semillas iguales a la plantilla: Detalle `id.length * 17 + 3` (10 filas); Salón `id.length * 23 + 7` (12 filas).

## Implementation plan

Antes de escribir código, leer las guías relevantes en `node_modules/next/dist/docs/` (ver `AGENTS.md`). Usar `/frontend-design` para la interfaz.

1. Crear `app/data/games.ts` y `app/data/scores.ts` a partir de `data.jsx`.
2. Crear `components/Nav.tsx` y `components/Footer.tsx`; añadirlos a `app/layout.tsx` con `<main className="av-main">`.
3. Biblioteca: `components/Library.tsx`, `components/GameCard.tsx`; reescribir `app/page.tsx`.
4. Detalle: `app/games/[id]/page.tsx` con `generateStaticParams` y `notFound()` para ids desconocidos.
5. Reproductor: `app/games/[id]/play/page.tsx` y `components/GamePlayer.tsx`.
6. Acceso: `app/login/page.tsx` y `components/AuthForm.tsx`.
7. Salón: `app/hall-of-fame/page.tsx` y `components/HallOfFame.tsx`.
8. Eliminar los SVG sin uso de `public/`; pasar `npm run lint` y `npm run build`; comparar cada pantalla con la plantilla en escritorio y móvil.

Estilos: reutilizar las clases ya presentes en `app/globals.css`; los estilos inline de la plantilla pasan a utilidades Tailwind.

## Acceptance criteria

- [x] `npm run build` y `npm run lint` terminan sin errores.
- [x] Las cinco rutas cargan por URL directa y se ven como su plantilla.
- [x] `/games/no-existe` y `/games/no-existe/play` muestran 404.
- [x] El Nav marca "Biblioteca" en `/`, detalle y reproductor, y "Salón de la Fama" en `/hall-of-fame`.
- [x] El menú hamburguesa abre y cierra en móvil, y se cierra al navegar.
- [x] Buscar y filtrar por categoría actualiza la rejilla; sin coincidencias aparece "NO HAY RESULTADOS".
- [x] Clic en una tarjeta o en "JUGAR" lleva a `/games/[id]`; "JUGAR AHORA" lleva a `/games/[id]/play`.
- [x] En el reproductor la puntuación sube; PAUSA la detiene y REANUDAR la continúa.
- [x] FIN abre el modal; GUARDAR muestra "PUNTUACIÓN GUARDADA"; "JUGAR DE NUEVO" reinicia.
- [x] Salir del reproductor y volver a entrar empieza una partida nueva.
- [x] En `/login`, la pestaña "CREAR CUENTA" añade el campo de correo; enviar el formulario o "JUGAR COMO INVITADO" lleva a `/`.
- [x] Los botones GOOGLE y GITHUB no hacen nada.
- [x] Cambiar de pestaña en el Salón actualiza podio y tabla.
- [x] Nada se escribe en `localStorage`.
- [x] Sin errores de hidratación ni de consola.

## Decisions

- **Rutas reales en inglés**, en lugar del routing por hash. Los textos de la interfaz siguen en español.
- **Clases de `globals.css` + Tailwind** para el resto. Descartado reescribir todo en utilidades y CSS Modules.
- **Reproductor placeholder con simulación**, copiado de la plantilla. Descartada la versión estática.
- **Login solo navega**, sin estado de usuario. Descartado guardarlo en memoria o `localStorage`. Consecuencia: el Nav siempre muestra "Iniciar Sesión" y el jugador es "INVITADO".
- **Guardar puntuación solo confirma.** La persistencia irá con la base de datos.
- **Datos en `app/data/`** (carpeta, dos archivos), fáciles de sustituir por la base de datos.
- **Componentes en `components/`** en la raíz; las páginas quedan como Server Components y solo lo interactivo es cliente.

## Risks

- `cacheComponents` usa `<Activity>` y conserva el estado entre rutas: el reproductor debe resetearse al salir y el timer limpiarse en el effect.
- Con `cacheComponents`, `params` y `usePathname` en rutas dinámicas pueden exigir `<Suspense>`; verificar en la documentación local.
- `.av-bg` y `.av-noise` son fijos; comprobar que el contenido queda por encima.
