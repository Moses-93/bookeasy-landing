import type { Locale } from '@/i18n/config';

export const APP_STORE_ID = '6843340738';
export const APP_STORE_URL = 'https://apps.apple.com/app/bookeasy-clients-visits/id6843340738';
export const APPLE_DEVELOPER_URL =
  'https://apps.apple.com/developer/andrii-moiseienko/id6843340740';
export const APP_STORE_NAME = 'BOOKEASY: Clients & Visits';
export const APP_STORE_MIN_OS = 'iOS 16.4+';

export const APP_STORE_BADGE_PATHS: Record<Locale, string> = {
  uk: '/badges/app-store-uk.svg',
  en: '/badges/app-store-en.svg',
};

export const SOCIAL_LINKS = {
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/bookeasy.ua',
  telegram: 'https://t.me/BookEasyAppBot',
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'bookeasy.ua@gmail.com',
} as const;
