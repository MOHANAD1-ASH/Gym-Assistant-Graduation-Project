import type { NutritionTarget } from '@/contracts/api.types';
import { httpRequest } from '@/shared/api/httpClient';

export const dashboardApi = {
  getNutritionTarget: () => httpRequest<NutritionTarget>('/nutrition/target'),
  submitWeeklyCheckIn: (payload: { weightKg: number; bodyFatPct?: number }) =>
    httpRequest('/check-ins', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
