import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { storage } from '@/shared/utils/storage';
import arCommon from './ar/common.json';
import enCommon from './en/common.json';

void i18n.use(initReactI18next).init({
  resources: {
    en: { common: enCommon },
    ar: { common: arCommon },
  },
  lng: storage.getLanguage(),
  fallbackLng: 'en',
  defaultNS: 'common',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
