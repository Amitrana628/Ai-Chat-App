import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import es from './es.json';
import fr from './fr.json';
import hi from './hi.json';
import ar from './ar.json';
import de from './de.json';
import zh from './zh.json';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LANGUAGES = {
  en: {
    translation: en,
  },
  es: {
    translation: es,
  },
  fr: {
    translation: fr,
  },
  ar: {
    translation: ar,
  },
  de: {
    translation: de,
  },
  zh: {
    translation: zh,
  },
  hi: {
    translation: hi,
  },
};

// This is a language detector
const LANGUAGES_DETECTOR = {
  type: 'languageDetector',
  async: true,

  detect: async (callback:(lang:string)=>void) => {
    try {
      const savedLanguage = await AsyncStorage.getItem('Language');
      if (savedLanguage) {
        callback(savedLanguage);
        return;
      }
    } catch (error) {
      console.log(error);
    }
    callback('en'); // default language
  },
  cacheUserLanguage: async (lang: string) => {
    try {
      await AsyncStorage.setItem('Language', lang);
    } catch (error) {
      console.log(error);
    }
  },
};

i18n
  .use(LANGUAGES_DETECTOR as any)
  .use(initReactI18next)
  .init({
    resources: LANGUAGES,
    fallbackLng: 'en',
    defaultNS: 'translation',
    ns: ['translation'],
    react: {
      useSuspense: false,
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
