import type { WorkoutSessionSummary } from '@/contracts/api.types';
import { httpRequest } from '@/shared/api/httpClient';
import { enqueueOfflineMutation } from '@/shared/utils/offlineSync';

export const sessionApi = {
  saveSession: async (summary: WorkoutSessionSummary): Promise<void> => {
    if (!navigator.onLine) {
      enqueueOfflineMutation({
        endpoint: '/workout-sessions',
        method: 'POST',
        payload: summary,
      });
      return;
    }

    await httpRequest('/workout-sessions', {
      method: 'POST',
      body: JSON.stringify(summary),
    });
  },
};
