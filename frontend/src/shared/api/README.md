# `src/shared/api/`

Networking, caching, and offline persistence infrastructure.

## Files to Build Here
- `httpClient.ts` — Fetch/Axios wrapper with HTTPS base URL, JWT Authorization header, token refresh, and typed `ApiError`.
- `queryClient.ts` — TanStack Query client + IndexedDB persister so workout and nutrition plans remain viewable offline (NFR-13).
- `queryKeys.ts` — Centralized typed query key factory for all features.
