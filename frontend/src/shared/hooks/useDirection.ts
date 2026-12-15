import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import type { LanguageCode } from '@/contracts/api.types';
import { storage } from '@/shared/utils/storage';

export function useDirection() {
  const { i18n } = useTranslation();
  const lang: LanguageCode = i18n.language === 'ar' ? 'ar' : 'en';
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    storage.setLanguage(lang);
  }, [lang, dir]);

  const toggleLanguage = () => {
    void i18n.changeLanguage(lang === 'ar' ? 'en' : 'ar');
  };

  return { lang, dir, toggleLanguage };
}
