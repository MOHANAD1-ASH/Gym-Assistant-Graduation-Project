import type { NotificationPreference } from '@/contracts/api.types';
import { httpRequest } from '@/shared/api/httpClient';

export const notificationsApi = {
  getPreferences: () =>
    httpRequest<NotificationPreference[]>('/notifications/preferences'),
  updatePreferences: (prefs: NotificationPreference[]) =>
    httpRequest<NotificationPreference[]>('/notifications/preferences', {
      method: 'PUT',
      body: JSON.stringify(prefs),
    }),
};
