import type { Exercise, WorkoutPlan } from '@/contracts/api.types';
import { httpRequest } from '@/shared/api/httpClient';

export const workoutApi = {
  getActivePlan: () => httpRequest<WorkoutPlan>('/workouts/active-plan'),
  swapExercise: (planId: string, dayNo: number, exerciseId: string, replacementId: string) =>
    httpRequest<WorkoutPlan>(`/workouts/plans/${planId}/days/${dayNo}/swap`, {
      method: 'POST',
      body: JSON.stringify({ exerciseId, replacementId }),
    }),
  getAlternatives: (exerciseId: string) =>
    httpRequest<Exercise[]>(`/exercises/${exerciseId}/alternatives`),
};
