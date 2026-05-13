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

MFE remotes (`designer-3d`, `ai-studio`) **cannot** use `vite dev` when consumed by the shell — the shell's browser caches module URLs from the dev server and F5 won't pick up changes. Use `dev:remote` instead:

```bash
pnpm dev   # runs shell in vite dev + remotes in dev:remote + api in dev
```

`dev:remote` = `vite build && concurrently 'vite build --watch' 'vite preview --port <N>'`

- Initial build completes before `preview` starts serving
- `build --watch` rebuilds on every source change (new content hashes in dist/)
- `preview` reads dist/ from disk on each request — F5 picks up new version
- **Expect a ~3-5s window of 404 on `remoteEntry.js`** while the watch rebuild runs after a change

After making a change to a remote: wait for `built in Xms` in the terminal, then F5 in the shell browser.

## Architecture

**Ports:** shell `:3000` · designer-3d `:3001` · ai-studio `:3002` · api `:4000`

All four apps are a **Vite + React** stack. The README mentions Next.js — that is outdated; the shell is plain Vite.

### Module Federation

Shell is the MF host (`@module-federation/vite`). Remotes expose:
- `designer3d/GarmentScene` ← `apps/designer-3d`
- `aiStudio/AIStudio` ← `apps/ai-studio`

Shell consumes them with:
```tsx
const GarmentScene = lazy(() =>
  import('designer3d/GarmentScene').then(m => ({ default: m.default ?? m }))
);
```
The `.then(m => ({ default: m.default ?? m }))` wrapper is required — `@module-federation/vite` can return a non-standard module shape that breaks `React.lazy` without it.

Remote entry URLs default to `http://localhost:3001` / `http://localhost:3002`. Override for other environments with:
```
VITE_DESIGNER_REMOTE_URL=https://…
VITE_AI_STUDIO_REMOTE_URL=https://…
```

Remote TypeScript types are declared in `apps/shell/types/remotes.d.ts`.

All MF shared singletons: `react`, `react-dom`, `react/jsx-runtime`, `zustand`, `@imagiwear/store`. Adding a new shared package requires updating `shared` in every app's `vite.config.ts`.

### Shared store (`packages/store`)

Zustand store with `subscribeWithSelector`. Shared as MF singleton so all MFEs operate on the **same instance**:

```ts
import { useGarmentStore } from '@imagiwear/store';
// currentTextureUrl, garmentColor, setTextureUrl, setGarmentColor, reset
```

The package exports raw TypeScript source (`"main": "./src/index.ts"`) — there is no build step for this package.

State flow: AIStudio generates a Pollinations.ai image URL (synchronous — just URL construction, no async fetch) → calls `setTextureUrl(url)` → GarmentScene reads `currentTextureUrl` and applies it as a Three.js texture via `useLoader(THREE.TextureLoader, url)`. `TexturedGarment` must be inside a `<Suspense>` boundary because `useLoader` suspends.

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
3. Add the remote to shell's `vite.config.ts` under `remotes`
4. Declare types in `apps/shell/types/remotes.d.ts`
5. Consume in shell with `lazy(() => import('myRemote/MyComp').then(m => ({ default: m.default ?? m })))`

## Tooling

- **Biome** handles both lint and format (no ESLint/Prettier) — single quotes, 2-space indent, 100-char line width
- **Turborepo** orchestrates builds — `type-check` depends on `^build` so packages must be built first
- **pnpm workspaces** — workspace packages referenced as `workspace:*`
