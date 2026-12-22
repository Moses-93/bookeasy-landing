'use client';

import Link from 'next/link';

import { useTranslations } from 'next-intl';

import Brand from './Brand';

const INSTAGRAM_URL =
  process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/bookeasy.ua';
const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'bookeasy.ua@gmail.com';

const resolveSupportHref = (value: string | null): string | null => {
  if (!value) return null;

  const emailValue = value.replace(/^mailto:/i, '').trim();
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);
  if (!isValidEmail) return null;

  const normalized = emailValue.toLowerCase();
  if (normalized.endsWith('@gmail.com')) {
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailValue)}`;
  }

  return `mailto:${emailValue}`;
};

const Footer = () => {
  const t = useTranslations('common.footer');
  const currentYear = new Date().getFullYear();
  const supportHref = resolveSupportHref(SUPPORT_EMAIL);

  return (
    <footer className="border-border bg-card border-t px-6 py-6 sm:py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:gap-4 md:flex-row">
        <Brand to="/" />

        <p className="text-muted-foreground text-sm">© {currentYear} BOOKEASY</p>

        <div className="text-muted-foreground flex w-full flex-col items-center gap-2 text-sm md:w-auto md:flex-row md:items-center md:gap-4">
          {INSTAGRAM_URL ? (
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-foreground text-center">
              Instagram
            </a>
          ) : null}
          {supportHref ? (
            <a href={supportHref} className="hover:text-foreground text-center">
              {t('support')}
            </a>
          ) : null}
          <Link href="/terms" className="hover:text-foreground text-center">
            {t('terms')}
          </Link>
          <Link href="/privacy-policy" className="hover:text-foreground text-center">
            {t('privacy')}
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
