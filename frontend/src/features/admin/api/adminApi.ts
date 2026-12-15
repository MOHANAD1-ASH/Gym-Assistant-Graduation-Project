import { httpRequest } from '@/shared/api/httpClient';

export const adminApi = {
  getAnalytics: () => httpRequest('/admin/analytics'),
  getAiFeedback: () => httpRequest('/admin/ai-feedback'),
};
