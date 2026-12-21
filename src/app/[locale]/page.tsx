import { hasLocale } from 'next-intl';

import LandingPage from '@/components/marketing/LandingPage';
import { getAllMessages } from '@/i18n/messages';
import { routing } from '@/i18n/routing';
import { buildLandingJsonLd } from '@/i18n/seo';

interface PageProps {
  params: Promise<{ locale: string }>;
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
