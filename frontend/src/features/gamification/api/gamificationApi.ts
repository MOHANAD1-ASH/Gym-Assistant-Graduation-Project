import type { UserStreak } from '@/contracts/api.types';
import { httpRequest } from '@/shared/api/httpClient';

export const gamificationApi = {
  getStreaks: () => httpRequest<UserStreak[]>('/gamification/streaks'),
};
