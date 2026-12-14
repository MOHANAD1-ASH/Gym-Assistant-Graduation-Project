# `src/`

Application source root.

- `main.tsx` — Mounts React root and imports `styles/global.css`.
- `app/` — Bootstrapping, providers, router, and route guards.
- `styles/` — CSS design tokens, RTL rules, and base resets.
- `contracts/` — TypeScript types synced with Backend & AI Service JSON Schemas.
- `shared/` — Reusable UI components, HTTP client, TanStack Query cache, i18n, and helpers.
- `workers/` — Web Workers (on-device MediaPipe Pose tracking).
- `features/` — Isolated domain feature modules.
- `pages/` — Thin route-level page components.
