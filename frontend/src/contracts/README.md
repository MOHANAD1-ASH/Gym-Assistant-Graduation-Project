# `src/contracts/`

Shared TypeScript contracts mirrored from Backend DTOs and AI Service JSON Schemas.

## Files to Build Here
- `ai-validation.types.ts` — `ObservedValue` (`value`, `unit`, `provenance`, `recorded_at`, `device?`), `ValidationReport` (`valid | valid_with_warnings | insufficient_data | invalid`), `ValidationIssue`, `DerivedBodyMetrics` (`bmi`, `lbm_kg`, `fat_mass_kg`, `age_years`), and `UserGoalInput` (`type`, `target_weight_kg`, `timeframe_weeks`).
- `api.types.ts` — DTO interfaces aligned with `HealthApp_ERDv1.2` (`UserProfile`, `MedicalCondition`, `Injury`, `InBodyRecord`, `NutritionTarget`, `Meal`, `MealItem`, `Exercise`, `WorkoutPlan`, `WorkoutDay`, `WorkoutSessionSummary`, `ChatMessage`, `UserStreak`, `NotificationPreference`).
