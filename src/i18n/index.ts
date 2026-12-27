import { en } from './en';
import { es } from './es';

export type TranslationKey = keyof typeof en;

export const locales = ['en', 'es'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const languageTags: Record<Locale, string> = { en: 'en-US', es: 'es-ES' };

export const languageNames: Record<Locale, string> = { en: 'English', es: 'Español' };

const labels: Record<Locale, Record<TranslationKey, string>> = { en, es };

export function useTranslations(locale: Locale) {
  return (key: TranslationKey): string => labels[locale][key];
}

export function localeStaticPaths() {
  return locales.map((lang) => ({ params: { lang } }));
}

export function localeOf(pathname: string): Locale {
  return locales.find((locale) => pathname.split('/')[1] === locale) ?? defaultLocale;
}

export function localizePath(pathname: string, target: Locale): string {
  const segments = pathname.split('/').filter(Boolean);
  if (locales.some((locale) => locale === segments[0])) segments.shift();
  return `/${[target, ...segments].join('/')}`;
}
