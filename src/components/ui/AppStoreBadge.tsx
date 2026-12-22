'use client';

import Image from 'next/image';

import { useLocale, useTranslations } from 'next-intl';

import type { Locale } from '@/i18n/config';
import { APP_STORE_BADGE_PATHS, APP_STORE_URL } from '@/lib/app-store';

interface AppStoreBadgeProps {
  surface: 'light' | 'dark';
  size?: 'sm' | 'lg';
}

const AppStoreBadge = ({ surface, size = 'sm' }: AppStoreBadgeProps) => {
  const locale = useLocale() as Locale;
  const t = useTranslations('common.appStore');

  const focusClass =
    surface === 'dark' ? 'focus-visible:outline-white/75' : 'focus-visible:outline-ring';
  const heightClass = size === 'lg' ? 'h-12' : 'h-10';

  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('badgeAriaLabel')}
      className={`inline-flex rounded-lg transition-[transform,opacity] duration-100 ease-out hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-[3px] active:scale-[0.97] motion-reduce:transform-none motion-reduce:transition-opacity motion-reduce:active:scale-100 ${focusClass}`}>
      <Image
        src={APP_STORE_BADGE_PATHS[locale]}
        alt=""
        aria-hidden="true"
        width={144}
        height={48}
        className={`block w-auto ${heightClass}`}
      />
    </a>
  );
};

export default AppStoreBadge;
