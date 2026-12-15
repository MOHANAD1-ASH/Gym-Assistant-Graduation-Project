/**
 * Contracts aligned with GymAssistant AI Service Phase 1 Milestone 1 Plan.
 * Mirrors exported schemas in contracts/ai-service/v1/.
 */

export type UserType = 'beginner' | 'trained';

export type ValidationStatus =
  | 'valid'
  | 'valid_with_warnings'
  | 'insufficient_data'
  | 'invalid';

export type IssueSeverity = 'info' | 'warning' | 'error';

export type Provenance = 'manual' | 'ocr' | 'device' | 'derived';

export type CanonicalUnit = 'kg' | 'cm' | 'kcal' | 'pct';

export interface ObservedValue<T = number> {
  value: T;
  unit: CanonicalUnit;
  provenance: Provenance;
  recorded_at: string;
  device?: string;
}

export interface ValidationIssue {
  field: string;
  reason_code: string;
  severity: IssueSeverity;
  message: string;
  suggestion?: string;
  requires_confirmation: boolean;
}

export interface DerivedBodyMetrics {
  bmi: number | null;
  lbm_kg: number | null;
  fat_mass_kg: number | null;
  age_years: number | null;
}

export interface ValidationReport {
  schema_version: string;
  request_id: string;
  status: ValidationStatus;
  derived_values: DerivedBodyMetrics;
  issues: ValidationIssue[];
}

export type GoalType =
  | 'lose_fat'
  | 'gain_muscle'
  | 'maintain'
  | 'recomposition'
  | 'athletic_performance';

export interface UserGoalInput {
  type: GoalType;
  target_weight_kg: number;
  timeframe_weeks: number;
}
