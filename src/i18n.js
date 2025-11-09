import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import translationEN from './locales/en.json';
import translationES from './locales/es.json';
import translationHR from './locales/hr.json';
import translationMK from './locales/mk.json';

const resources = {
  en: {
    translation: translationEN
  },
  es: {
    translation: translationES
  },
  hr: {
    translation: translationHR
  },
  mk: {
    translation: translationMK
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'mk', // Default to Macedonian
    debug: false,
    interpolation: {
      escapeValue: false // React already safes from xss
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    }
  });

export default i18n;
