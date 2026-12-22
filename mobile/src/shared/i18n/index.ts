import { getLocales } from 'expo-localization';
import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';

import { languages, toLanguage } from './languages';
import en from './locales/en.json';
import si from './locales/si.json';
import ta from './locales/ta.json';

export const i18n = createInstance();

void i18n.use(initReactI18next).init({
  resources: { en, si, ta },
  lng: toLanguage(getLocales()[0]?.languageCode),
  supportedLngs: languages,
  fallbackLng: 'en',
  defaultNS: 'common',
  interpolation: { escapeValue: false },
});
