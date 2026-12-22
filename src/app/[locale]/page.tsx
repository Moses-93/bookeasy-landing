import { hasLocale } from 'next-intl';

import LandingPage from '@/components/marketing/LandingPage';
import { getAllMessages } from '@/i18n/messages';
import { routing } from '@/i18n/routing';
import { buildLandingJsonLd, buildLandingMetadata } from '@/i18n/seo';

import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  const messages = await getAllMessages(validLocale);
  return buildLandingMetadata(validLocale, messages);
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  const validLocale = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;

  const messages = await getAllMessages(validLocale);
  const jsonLd = buildLandingJsonLd(validLocale, messages);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingPage />
    </>
  );
}
