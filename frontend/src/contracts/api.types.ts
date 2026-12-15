/**
 * Core API DTOs mapped to HealthApp_ERDv1.2 entities.
 */

export type LanguageCode = 'en' | 'ar';
export type UserRole = 'user' | 'admin';
export type Sex = 'male' | 'female';
export type UserLevel = 'beginner' | 'trained';

export interface UserProfile {
  userId: string;
  email: string;
  role: UserRole;
  level: UserLevel;
  birthDate: string;
  age?: number;
  heightCm: number;
  bmi?: number;
  sex: Sex;
  goal: string;
  activityLevel: string;
  totalPoints: number;
  language: LanguageCode;
  availableWorkoutDays: string[];
  disclaimerAcceptedAt: string | null;
  createdAt: string;
}

export interface MedicalCondition {
  conditionId: string;
  nameEn: string;
  nameAr: string;
  requiresDoctor: boolean;
  description: string;
}

export interface BodyArea {
  bodyAreaId: string;
  name: string;
}

export interface Injury {
  injuryId: string;
  userId: string;
  bodyAreaId: string;
  notes: string;
  isActive: boolean;
  reportedAt: string;
}

export interface InBodyRecord {
  recordId: string;
  userId: string;
  measuredAt: string;
  weightKg: number;
  muscleMassKg?: number;
  bodyFatPct?: number;
  water?: number;
  measuredBmr?: number;
  source: 'manual' | 'OCR';
  reportImageUrl?: string;
  confirmed: boolean;
  waistCm?: number;
  chestCm?: number;
  hipsCm?: number;
}

export interface NutritionTarget {
  targetId: string;
  userId: string;
  inBodyRecordId: string | null;
  effectiveFrom: string;
  bmr: number;
  tdee: number;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
}

export interface MealItem {
  mealId: string;
  lineNo: number;
  foodId: string;
  nameEn?: string;
  nameAr?: string;
  quantity: number;
  unit: string;
  grams: number;
  confidence: number;
  userCorrected: boolean;
  assumption?: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
}

export interface Meal {
  mealId: string;
  userId: string;
  conversationId: string | null;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  loggedAt: string;
  sourceType: 'photo' | 'chat' | 'manual';
  items: MealItem[];
  totalCalories: number;
  totalProteinG: number;
  totalCarbsG: number;
  totalFatG: number;
}

export interface Exercise {
  exerciseId: string;
  name: string;
  difficulty: string;
  demoUrl: string;
  instructionsEn: string;
  instructionsAr?: string;
  isActive: boolean;
  isTrackable: boolean;
}

export interface WorkoutDay {
  planId: string;
  dayNo: number;
  dayOfWeek: string;
  focus: string;
  exercises: Exercise[];
}

export interface WorkoutPlan {
  planId: string;
  userId: string;
  previousPlanId: string | null;
  generatedAt: string;
  goal: string;
  status: 'active' | 'archived' | 'completed';
  completionPct: number;
  days: WorkoutDay[];
}

export interface WorkoutSessionSummary {
  sessionId?: string;
  userId: string;
  planId: string | null;
  dayNo: number | null;
  startedAt: string;
  endedAt: string;
  status: 'completed' | 'aborted';
  durationSec: number;
  totalReps: number;
  avgFormAccuracy: number;
  commonMistakes: string[];
}

export interface ChatMessage {
  conversationId: string;
  messageNo: number;
  sender: 'user' | 'bot';
  text: string;
  sentAt: string;
}

export interface UserStreak {
  userId: string;
  streakType: string;
  currentCount: number;
  longestCount: number;
  lastActivityDate: string;
}

export interface NotificationPreference {
  userId: string;
  notificationType: string;
  isEnabled: boolean;
  preferredTime: string;
  maxPerDay: number;
}
