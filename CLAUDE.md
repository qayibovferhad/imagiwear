# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev              # start all apps concurrently (see dev workflow below)
pnpm build            # build all apps via Turborepo (respects dependency order)
pnpm lint             # Biome lint across all packages
pnpm format           # Biome auto-format
pnpm type-check       # TypeScript check across all apps

# Single package
pnpm --filter @imagiwear/shell dev
pnpm --filter @imagiwear/designer-3d dev:remote
pnpm --filter @imagiwear/api dev
```

## Dev workflow — Module Federation constraint

The shell is **Next.js** (`next dev`). MFE remotes (`designer-3d`, `ai-studio`) are still **Vite**-based and must use `dev:remote` — Vite's dev server caches module URLs and F5 won't pick up changes:

```bash
pnpm dev   # next dev for shell + dev:remote for remotes + api in dev
```

`dev:remote` = `vite build && concurrently 'vite build --watch' 'vite preview --port <N>'`

- Initial build completes before `preview` starts serving
- `build --watch` rebuilds on every source change (new content hashes in dist/)
- `preview` reads dist/ from disk on each request — F5 picks up new version
- **Expect a ~3-5s window of 404 on `remoteEntry.js`** while the watch rebuild runs after a change

After making a change to a remote: wait for `built in Xms` in the terminal, then F5 in the shell browser.

## Architecture

**Ports:** shell `:3000` · designer-3d `:3001` · ai-studio `:3002` · api `:4000`

- **Shell** — Next.js 15 App Router (`apps/shell`). FSD widget layout in `src/widgets/`.
- **Remotes** — Vite + React (`apps/designer-3d`, `apps/ai-studio`).
- **API** — Express + MongoDB (`apps/api`).

### Shell — Next.js App Router

Entry: `src/app/layout.tsx` → `src/app/page.tsx`

- `layout.tsx` is a **Server Component** — imports global CSS, sets `<html>/<body>`
- `page.tsx` is a **Server Component** — assembles the studio layout grid
- Any component that uses React state, effects, Zustand, or browser APIs must have `'use client'` at the top
- CSS variables and Tailwind base styles come from `@/styles/globals.css` (imported in `layout.tsx`)

### Module Federation

Shell is the MF host (`@module-federation/nextjs-mf`). Remotes expose:
- `designer3d/GarmentScene` ← `apps/designer-3d`
- `aiStudio/AIStudio` ← `apps/ai-studio`

Remotes are consumed in Client Components only — `React.lazy` does not work in Server Components:

```tsx
// src/widgets/GarmentSceneLoader/GarmentSceneLoader.tsx
'use client';
const GarmentScene = lazy(() =>
  import('designer3d/GarmentScene').then(m => ({ default: m.default ?? m }))
);
```

Remote entry URLs default to `http://localhost:3001` / `http://localhost:3002`. Override with:
```
NEXT_PUBLIC_DESIGNER_REMOTE_URL=https://…
NEXT_PUBLIC_AI_STUDIO_REMOTE_URL=https://…
```

Note: env vars for Next.js must be prefixed `NEXT_PUBLIC_` to be available in the browser bundle.

Remote TypeScript types are declared in `apps/shell/types/remotes.d.ts`.

MF shared singletons configured in `next.config.ts`: `react`, `react-dom`, `react/jsx-runtime`, `zustand`, `@imagiwear/store`. Adding a new shared package requires updating `shared` in `next.config.ts` AND in every Vite remote's `vite.config.ts`.

### Shared store (`packages/store`)

Zustand store with `subscribeWithSelector`. Shared as MF singleton so all MFEs operate on the **same instance**:

```ts
import { useGarmentStore } from '@imagiwear/store';
// currentTextureUrl, garmentColor, setTextureUrl, setGarmentColor, reset
```

The package exports raw TypeScript source (`"main": "./src/index.ts"`) — there is no build step for this package.

State flow: `StudioPanel` generates a Pollinations.ai image URL → calls `setTextureUrl(url)` → `GarmentScene` reads `currentTextureUrl` and applies it as a Three.js texture.

### API (`apps/api`)

Express + MongoDB (Mongoose) + JWT. Runs via `tsx watch src/index.ts` in dev (no compile step). Env vars validated at startup via `src/config/env.ts` — missing `MONGO_URI` or `JWT_SECRET` crashes immediately. Copy `apps/api/.env.example` to `apps/api/.env` before first run.

Route structure: `src/routes/index.ts` → `auth.routes.ts` / `design.routes.ts` → controllers. Auth middleware at `src/middleware/auth.ts` validates JWT via `verifyToken()`.

| Method | Path                   | Auth | Description           |
|--------|------------------------|------|-----------------------|
| GET    | /health                | —    | Health check          |
| POST   | /api/auth/register     | —    | Create user account   |
| POST   | /api/auth/login        | —    | Issue JWT             |
| POST   | /api/designs/generate  | JWT  | Trigger AI generation |
| GET    | /api/designs           | JWT  | List user designs     |

### Adding a new MFE remote

1. Create `apps/my-remote/` with `vite.config.ts` using `federation({ name, filename: 'remoteEntry.js', exposes, shared })` — mirror the shared config from existing remotes
2. Add `dev:remote` script to the new app's `package.json`
3. Add the remote to shell's `next.config.ts` under `remotes`
4. Declare types in `apps/shell/types/remotes.d.ts`
5. Consume in a `'use client'` component with `lazy(() => import('myRemote/MyComp').then(m => ({ default: m.default ?? m })))`

## Tooling

- **Biome** handles both lint and format (no ESLint/Prettier) — single quotes, 2-space indent, 100-char line width
- **Turborepo** orchestrates builds — `type-check` depends on `^build` so packages must be built first
- **pnpm workspaces** — workspace packages referenced as `workspace:*`
