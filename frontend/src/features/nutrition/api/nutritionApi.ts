import type { Meal, MealItem } from '@/contracts/api.types';
import { httpRequest } from '@/shared/api/httpClient';

export const nutritionApi = {
  getMealsByDate: (dateIso: string) =>
    httpRequest<Meal[]>(`/meals?date=${encodeURIComponent(dateIso)}`),
  analyzeFoodPhoto: (file: File) => {
    const formData = new FormData();
    formData.append('photo', file);
    return httpRequest<{
      overallConfidence: number;
      processingMs: number;
      items: MealItem[];
    }>('/meals/analyze-photo', {
      method: 'POST',
      body: formData,
    });
  },
  saveMeal: (meal: Omit<Meal, 'mealId'>) =>
    httpRequest<Meal>('/meals', {
      method: 'POST',
      body: JSON.stringify(meal),
    }),
};
