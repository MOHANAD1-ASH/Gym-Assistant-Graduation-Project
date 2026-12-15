import type { LanguageCode } from '@/contracts/api.types';

const KEYS = {
  language: 'ga_language',
  accessToken: 'ga_access_token',
  offlineQueue: 'ga_offline_queue',
} as const;

export const storage = {
  getLanguage(): LanguageCode {
    const val = localStorage.getItem(KEYS.language);
    return val === 'ar' ? 'ar' : 'en';
  },
  setLanguage(lang: LanguageCode) {
    localStorage.setItem(KEYS.language, lang);
  },
  getToken(): string | null {
    return localStorage.getItem(KEYS.accessToken);
  },
  setToken(token: string | null) {
    if (token) {
      localStorage.setItem(KEYS.accessToken, token);
    } else {
      localStorage.removeItem(KEYS.accessToken);
    }
  },
  getOfflineQueue<T>(): T[] {
    try {
      const raw = localStorage.getItem(KEYS.offlineQueue);
      return raw ? (JSON.parse(raw) as T[]) : [];
    } catch {
      return [];
    }
  },
  setOfflineQueue<T>(items: T[]) {
    localStorage.setItem(KEYS.offlineQueue, JSON.stringify(items));
  },
};
