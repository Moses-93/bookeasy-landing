'use client';

import { useId, useState } from 'react';

import { LayoutGroup, motion, useReducedMotion } from 'framer-motion';

import { type Locale, LOCALE_META } from '@/i18n/config';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

interface LanguageSwitcherProps {
  activeLocale: Locale;
  href: string;
  variant?: 'default' | 'floating';
  ariaLabel?: string;
}

const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function setLocaleCookie(targetLocale: Locale) {
  document.cookie = `NEXT_LOCALE=${targetLocale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
}

export default function LanguageSwitcher({
  activeLocale,
  href,
  variant = 'default',
  ariaLabel = 'Language',
}: LanguageSwitcherProps) {
  const pillId = useId();
  const shouldReduceMotion = useReducedMotion();
  const [optimistic, setOptimistic] = useState<{ base: Locale; target: Locale } | null>(null);

  const displayLocale = optimistic?.base === activeLocale ? optimistic.target : activeLocale;

  const handleSelect = (targetLocale: Locale) => {
    setLocaleCookie(targetLocale);
    if (targetLocale !== activeLocale) {
      setOptimistic({ base: activeLocale, target: targetLocale });
    }
  };

  const containerClasses =
    variant === 'floating'
      ? 'inline-flex items-center rounded-full bg-card/85 p-0.5 text-xs font-semibold shadow-sm ring-1 ring-border backdrop-blur-md'
      : 'inline-flex items-center rounded-full bg-foreground/5 p-0.5 text-xs font-semibold ring-1 ring-border';

  return (
    <LayoutGroup id={pillId}>
      <div role="group" aria-label={ariaLabel} className={containerClasses}>
        {routing.locales.map((locale) => {
          const isActive = displayLocale === locale;
          return (
            <Link
              key={locale}
              href={href}
              locale={locale}
              hrefLang={locale}
              aria-current={activeLocale === locale ? 'page' : undefined}
              onClick={() => handleSelect(locale)}
              className={`relative rounded-full px-2.5 py-1 transition-colors ${
                isActive ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}>
              {isActive ? (
                <motion.span
                  layoutId={`lang-pill-${pillId}`}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 500, damping: 30 }
                  }
                  className="bg-primary absolute inset-0 rounded-full shadow-xs"
                />
              ) : null}
              <span className="relative z-10">{LOCALE_META[locale].shortLabel}</span>
            </Link>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
