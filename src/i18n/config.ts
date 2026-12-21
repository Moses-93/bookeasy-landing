import { enGB, uk } from 'date-fns/locale';

import { routing } from './routing';

import type { Locale as DateFnsLocale } from 'date-fns';

export type Locale = (typeof routing.locales)[number];

export const DEFAULT_LOCALE: Locale = routing.defaultLocale;

export interface LocaleMeta {
  bcp47: string;
  ogLocale: string;
  intlNumberLocale: string;
  dateFnsLocale: DateFnsLocale;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  uk: {
    bcp47: 'uk-UA',
    ogLocale: 'uk_UA',
    intlNumberLocale: 'uk-UA',
    dateFnsLocale: uk,
  },
  en: {
    bcp47: 'en-GB',
    ogLocale: 'en_GB',
    intlNumberLocale: 'en-GB',
    dateFnsLocale: enGB,
  },
};

export function isLocale(value: string): value is Locale {
  return (routing.locales as readonly string[]).includes(value);
}

export function resolveLocale(value?: string | null): Locale {
  if (value && isLocale(value)) {
    return value;
  }
  return routing.defaultLocale;
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'uk' ? 'en' : 'uk';
}

export function getDateFnsLocale(locale: Locale): DateFnsLocale {
  return LOCALE_META[locale].dateFnsLocale;
}
