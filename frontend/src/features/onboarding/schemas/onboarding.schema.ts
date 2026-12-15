import { z } from 'zod';

export const onboardingSchema = z.object({
  birthDate: z.string().min(1),
  sex: z.enum(['male', 'female']),
  heightCm: z.number().min(90).max(250),
  weightKg: z.number().min(25).max(300),
  level: z.enum(['beginner', 'trained']),
  activityLevel: z.string().min(1),
  goalType: z.enum([
    'lose_fat',
    'gain_muscle',
    'maintain',
    'recomposition',
    'athletic_performance',
  ]),
  targetWeightKg: z.number().min(25).max(300),
  timeframeWeeks: z.number().int().min(1).max(104),
  conditionIds: z.array(z.string()),
  availableWorkoutDays: z.array(z.string()).min(1),
});

export type OnboardingDraft = z.infer<typeof onboardingSchema>;
