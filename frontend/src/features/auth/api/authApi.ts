import type { UserProfile } from '@/contracts/api.types';
import { httpRequest } from '@/shared/api/httpClient';

export const authApi = {
  getMe: () => httpRequest<UserProfile>('/auth/me'),
  login: (payload: { email: string; password: string }) =>
    httpRequest<{ accessToken: string; user: UserProfile }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  register: (payload: { email: string; password: string }) =>
    httpRequest<{ accessToken: string; user: UserProfile }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  acceptDisclaimer: () =>
    httpRequest<UserProfile>('/auth/disclaimer', { method: 'POST' }),
};
