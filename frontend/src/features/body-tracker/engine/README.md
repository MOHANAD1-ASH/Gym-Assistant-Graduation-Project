# `src/features/body-tracker/engine/`

Pure client-side pose geometry, rep-counting state machine, and audio cue helpers.

## Files to Build Here
- `angleCalculator.ts` — Joint angle math for the 3–5 MVP exercises.
- `repStateMachine.ts` — Phase transitions, rep counter (>=90% accuracy target NFR-14), and per-rep form accuracy percentage.
- `audioCueService.ts` — Web Speech / Web Audio cues for real-time mistake feedback (e.g., "knees too far forward", FR-22).
