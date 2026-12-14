# `src/app/guards/`

Route guards enforcing authentication, consent, onboarding, and role access.

## Files to Build Here
- `ProtectedRoute.tsx` — Redirects unauthenticated users to `/login` (FR-1).
- `ConsentGuard.tsx` — Blocks plan generation/viewing until the medical disclaimer is accepted (FR-7).
- `OnboardingGuard.tsx` — Redirects incomplete profiles to `/onboarding` (FR-2).
- `RoleGuard.tsx` — Enforces role-based access control (`user` vs `admin`, NFR-8).
