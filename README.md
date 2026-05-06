# ImagiWear

AI-powered 3D garment customisation platform built as a Turborepo monorepo with
Module Federation micro-frontends.

## Architecture

```
imagiwear/
├── apps/
│   ├── shell/          Next.js 14 (App Router) — MFE host            :3000
│   ├── designer-3d/    React + Vite + Three.js / R3F — remote        :3001
│   ├── ai-studio/      React + Vite + Pollinations AI — remote       :3002
│   └── api/            Express + MongoDB + JWT — REST API             :4000
└── packages/
    └── store/          Zustand shared state (@imagiwear/store)
```

### Module Federation data flow

```
shell (Next.js host)
 ├── import('designer3d/GarmentScene')  ←  designer-3d  :3001
 └── import('aiStudio/AIStudio')        ←  ai-studio    :3002

All MFEs share one Zustand store instance via MF `shared` singletons.
State changes in AIStudio (prompt → textureUrl) are instantly visible in GarmentScene.
```

### API route map

| Method | Path                  | Auth | Description              |
|--------|-----------------------|------|--------------------------|
| GET    | /health               | —    | Health check             |
| POST   | /api/auth/register    | —    | Create user account      |
| POST   | /api/auth/login       | —    | Issue JWT                |
| POST   | /api/designs/generate | JWT  | Trigger AI generation    |
| GET    | /api/designs          | JWT  | List user designs        |

## Prerequisites

| Tool   | Version |
|--------|---------|
| Node   | ≥ 18    |
| pnpm   | ≥ 9     |
| MongoDB | running locally or Atlas URI |

```bash
npm install -g pnpm
```

## Getting started

### 1 — Install all dependencies

```bash
cd imagiwear
pnpm install
```

### 2 — Configure the API

```bash
cp apps/api/.env.example apps/api/.env
# Edit MONGO_URI and JWT_SECRET
```

### 3 — Development workflow

> **Note:** `@originjs/vite-plugin-federation` only works with built output,
> not Vite's HMR dev server. Remote apps must be built + previewed first.

**Terminal A — build & watch remotes**

```bash
pnpm --filter @imagiwear/designer-3d dev   # builds on every change
pnpm --filter @imagiwear/ai-studio dev
```

**Terminal B — serve built remotes**

```bash
pnpm --filter @imagiwear/designer-3d preview   # http://localhost:3001
pnpm --filter @imagiwear/ai-studio preview     # http://localhost:3002
```

**Terminal C — Next.js shell host**

```bash
pnpm --filter @imagiwear/shell dev   # http://localhost:3000
```

**Terminal D — Express API**

```bash
pnpm --filter @imagiwear/api dev   # http://localhost:4000
```

### 4 — One-shot build

```bash
pnpm build   # builds all apps in dependency order via Turborepo
```

## Useful commands

| Command                         | Description                          |
|---------------------------------|--------------------------------------|
| `pnpm build`                    | Build all apps                       |
| `pnpm dev`                      | Start all apps in dev mode           |
| `pnpm lint`                     | Lint with Biome                      |
| `pnpm format`                   | Auto-format with Biome               |
| `pnpm type-check`               | TypeScript check across all apps     |
| `pnpm --filter <pkg> <cmd>`     | Run a command in a single package    |

## Tech stack

| Layer        | Technology                                       |
|--------------|--------------------------------------------------|
| Monorepo     | Turborepo + pnpm workspaces                      |
| Shell host   | Next.js 14 (App Router)                          |
| 3D remote    | React + Vite + Three.js + React Three Fiber      |
| AI remote    | React + Vite + Pollinations AI (no-auth CDN)     |
| Backend      | Express.js + MongoDB (Mongoose) + JWT            |
| Shared state | Zustand (singleton via MF `shared` config)       |
| Styling      | Tailwind CSS (shell) + inline styles (remotes)   |
| Tooling      | Biome (lint + format), TypeScript 5              |

## Shared store API

```typescript
import { useGarmentStore } from '@imagiwear/store';

const {
  currentTextureUrl,   // string | null  — applied as texture in designer-3d
  garmentColor,        // string         — hex colour applied to the mesh
  setTextureUrl,       // (url) => void
  setGarmentColor,     // (hex) => void
  reset,               // () => void
} = useGarmentStore();
```

## Auth flow

```
Client                           API
  │── POST /api/auth/register ──▶│  bcrypt hash + save User to MongoDB
  │◀─ { token, user } ──────────│
  │
  │── POST /api/auth/login ─────▶│  comparePassword → signToken
  │◀─ { token, user } ──────────│
  │
  │── GET /api/designs           │
  │   Authorization: Bearer <token>
  │◀─ authMiddleware validates JWT via verifyToken()
```

## Adding a new MFE remote

1. Create `apps/my-remote/` with a `vite.config.ts` using `federation({ name, exposes, shared })`.
2. Add the remote URL to `apps/shell/next.config.js` under `remotes`.
3. Declare the module in `apps/shell/types/remotes.d.ts`.
4. Consume with `dynamic(() => import('myRemote/MyComponent'), { ssr: false })` in the shell.
