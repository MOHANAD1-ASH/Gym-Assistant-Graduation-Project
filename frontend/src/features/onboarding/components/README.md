# `src/features/onboarding/components/`

- `OnboardingWizard.tsx` — Step container with progress indicator.
- `StepBasicProfile.tsx` — `BirthDate`, `Sex`, `Height`, `ActivityLevel`, `Level` (`beginner | trained`).
- `StepGoalSetup.tsx` — Goal enum + `target_weight_kg` + `timeframe_weeks`.
- `StepMedicalFlags.tsx` — Predefined `MedicalCondition` selector (`NameEn`/`NameAr`, shows `RequiresDoctor` alert per FR-8).
- `StepInjuries.tsx` — `BodyArea` + `Injury` notes.
- `StepScheduleEquip.tsx` — `AvailableWorkoutDays`, allergies/preferences, and equipment.
