'use client';

import { useId, useState } from 'react';

import Link from 'next/link';

import { motion, useReducedMotion } from 'framer-motion';

import type { Locale } from '@/i18n/config';

interface LanguageSwitcherProps {
  activeLocale: Locale;
  ukHref: string;
  enHref: string;
  variant?: 'default' | 'floating';
  ariaLabel?: string;
}

const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function setLocaleCookie(targetLocale: Locale) {
  document.cookie = `NEXT_LOCALE=${targetLocale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
}

export default function LanguageSwitcher({
  activeLocale,
  ukHref,
  enHref,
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
      ? 'inline-flex items-center rounded-full bg-white/85 p-0.5 text-xs font-semibold shadow-sm ring-1 ring-black/5 backdrop-blur-md'
      : 'inline-flex items-center rounded-full bg-[#2C050C]/5 p-0.5 text-xs font-semibold ring-1 ring-[#2C050C]/10';

  const items: { locale: Locale; label: string; href: string }[] = [
    { locale: 'uk', label: 'UA', href: ukHref },
    { locale: 'en', label: 'EN', href: enHref },
  ];

  return (
    <div role="group" aria-label={ariaLabel} className={containerClasses}>
      {items.map((item) => {
        const isActive = displayLocale === item.locale;
        return (
          <Link
            key={item.locale}
            href={item.href}
            hrefLang={item.locale}
            aria-current={activeLocale === item.locale ? 'page' : undefined}
            onClick={() => handleSelect(item.locale)}
            className={`relative rounded-full px-2.5 py-1 transition-colors ${
              isActive ? 'text-white' : 'text-[#5A3D42] hover:text-[#2C050C]'
            }`}>
            {isActive ? (
              <motion.span
                layoutId={`lang-pill-${pillId}`}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 500, damping: 35 }
                }
                className="absolute inset-0 rounded-full bg-[#2B030A] shadow-xs"
              />
            ) : null}
            <span className="relative z-10">{item.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
