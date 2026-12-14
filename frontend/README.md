# GymAssistant — Frontend (React Web)

React + TypeScript + Vite web frontend for the Smart Personalized Health & Fitness Application.

## Architecture Rule
Dependencies flow in one direction only:
`app/` -> `pages/` -> `features/` -> `shared/` (and `contracts/`)

- `features/*` must never import internals from another `features/*` module.
- Root setup files to place here: `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `.gitignore`, `.env.example`.
