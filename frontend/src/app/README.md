# `src/app/`

Application shell, dependency wiring, and navigation setup.

## Files to Build Here
- `App.tsx` — Root component wrapping `AppProviders` and `AppRouter` (plus ErrorBoundary).
- `providers.tsx` — Configures `PersistQueryClientProvider` (IndexedDB offline cache per NFR-13) and `I18nextProvider`.
- `router.tsx` — Route table connecting `pages/` with `guards/`.
