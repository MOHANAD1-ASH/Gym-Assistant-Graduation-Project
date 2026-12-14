# `src/features/body-tracker/api/`

- `sessionApi.ts` — Persists aggregated `WorkoutSessionSummary` (`TotalReps`, `AvgFormAccuracy`, `CommonMistakes`, `Duration`) and queues offline if disconnected. Never uploads raw video (NFR-7).
