import en from './en.json';
import ta from './ta.json';

export type SupportedLocale = 'en' | 'ta';

const translations: Record<SupportedLocale, typeof en> = {
  en,
  ta,
};

let currentLocale: SupportedLocale = 'en';

export const i18n = {
  setLocale(locale: SupportedLocale): void {
    if (translations[locale]) {
      currentLocale = locale;
    }
  },

  getLocale(): SupportedLocale {
    return currentLocale;
  },

  t(keyPath: string, fallback?: string): string {
    const keys = keyPath.split('.');
    let current: any = translations[currentLocale];
    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = current[key];
      } else {
        return fallback || keyPath;
      }
    }
    return typeof current === 'string' ? current : fallback || keyPath;
  },
};

export const t = i18n.t.bind(i18n);
export default i18n;
