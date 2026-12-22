'use client';

import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';
import { SOCIAL_LINKS } from '@/lib/app-store';

import AppStoreBadge from './AppStoreBadge';
import Brand from './Brand';

const LINK_CLASS =
  'inline-block py-0.5 text-[13px] leading-snug text-white/76 transition-[color,opacity] duration-150 ease-out hover:text-white active:opacity-65 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white/75 motion-reduce:transition-opacity contrast-more:text-white/92';

const HEADING_CLASS =
  'text-[11px] leading-tight font-semibold tracking-[0.08em] whitespace-nowrap text-white uppercase';

const Footer = () => {
  const t = useTranslations('common.footer');
  const currentYear = new Date().getUTCFullYear();

  return (
    <footer className="bg-gradient-to-b from-[#430C1C] to-[#310814] text-white">
      <div className="mx-auto max-w-5xl px-5 pt-9 pb-7 md:px-6 md:pt-14 md:pb-8">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-start md:gap-12">
          <div className="flex max-w-full flex-col items-start md:max-w-[22rem]">
            <Brand dark align="left" to="/" />
            <p className="mt-2.5 text-sm leading-relaxed text-white/76 contrast-more:text-white/92">
              {t('description')}
            </p>
            <div className="mt-5">
              <AppStoreBadge surface="dark" />
            </div>
          </div>

          <nav
            aria-label={t('navAriaLabel')}
            className="grid w-full grid-cols-2 gap-5 md:flex md:w-auto md:flex-row md:gap-18">
            <div className="flex min-w-0 flex-col md:min-w-[8.5rem]">
              <h2 className={HEADING_CLASS}>{t('contactHeading')}</h2>
              <ul className="mt-2.5 flex flex-col gap-1.5">
                <li>
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK_CLASS}>
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK_CLASS}>
                    Telegram
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SOCIAL_LINKS.supportEmail}`} className={LINK_CLASS}>
                    {t('support')}
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex min-w-0 flex-col md:min-w-[8.5rem]">
              <h2 className={HEADING_CLASS}>{t('legalHeading')}</h2>
              <ul className="mt-2.5 flex flex-col gap-1.5">
                <li>
                  <Link href="/terms" locale="uk" className={LINK_CLASS}>
                    {t('terms')}
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" locale="uk" className={LINK_CLASS}>
                    {t('privacy')}
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-8 border-t border-white/10 pt-4 contrast-more:border-white/28 md:mt-12 md:pt-5">
          <p className="text-xs leading-snug tracking-[0.01em] text-white/65 contrast-more:text-white/85">
            {t('copyright', { year: currentYear })}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
