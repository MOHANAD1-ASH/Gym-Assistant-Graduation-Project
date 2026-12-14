# `src/shared/utils/`

Pure utility helpers.

## Files to Build Here
- `units.ts` — Canonical unit formatters (`kg`, `cm`, `kcal`, `0-100%`).
- `storage.ts` — Typed `localStorage` wrapper for language, auth token, and offline queue.
- `offlineSync.ts` — Queues offline mutations (`WorkoutSession`, `Meal` logs) and flushes them when online (NFR-13).
