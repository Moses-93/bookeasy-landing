import { cookies, headers } from 'next/headers';
import { notFound } from 'next/navigation';

import { type CountryCode, isSupportedCountry } from 'libphonenumber-js';
import { hasLocale } from 'next-intl';

import { BookingFlow } from '@/components/booking';
import { resolveLocale } from '@/i18n/config';
import { getAllMessages } from '@/i18n/messages';
import { redirect } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { buildMasterJsonLd, buildMasterMetadata } from '@/i18n/seo';
import {
  fetchAvailableDates,
  fetchMasterCustomization,
  fetchPublicMasterProfile,
  fetchServices,
} from '@/lib/api';
import type { IPublicMasterProfile, IService } from '@/lib/types';

import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ locale: string; masterToken: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, masterToken } = await params;
  const activeLocale = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  const messages = await getAllMessages(activeLocale);

  try {
    const profile = await fetchPublicMasterProfile(masterToken);
    const customization = await fetchMasterCustomization(profile.masterId).catch(() => null);
    const defaultLocale = resolveLocale(customization?.language);

    return buildMasterMetadata({
      masterToken,
      profile,
      activeLocale,
      defaultLocale,
      messages,
    });
  } catch {
    return {
      title: messages.metadata.masterNotFoundTitle,
      robots: { index: false, follow: false },
    };
  }
}

export default async function MasterPage({ params }: PageProps) {
  const { locale, masterToken } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  let profile: IPublicMasterProfile;
  try {
    profile = await fetchPublicMasterProfile(masterToken);
  } catch (error) {
    console.error('[MasterPage Error] Failed to fetch master profile:', error);
    notFound();
  }

  const [services, availableDates, customization, messages, headersList, cookieStore] =
    await Promise.all([
      fetchServices(profile.masterId).catch(() => [] as IService[]),
      fetchAvailableDates(profile.masterId).catch(() => [] as string[]),
      fetchMasterCustomization(profile.masterId).catch(() => null),
      getAllMessages(locale),
      headers(),
      cookies(),
    ]);

  const masterLocale = resolveLocale(customization?.language);
  const preferredLocaleCookie = cookieStore.get('NEXT_LOCALE')?.value;
  if (
    locale === routing.defaultLocale &&
    masterLocale !== locale &&
    preferredLocaleCookie !== locale
  ) {
    redirect({ href: `/m/${masterToken}`, locale: masterLocale });
  }

  const jsonLd = buildMasterJsonLd({
    masterToken,
    profile,
    services,
    activeLocale: locale,
    defaultLocale: masterLocale,
    messages,
  });

  const countryHeader =
    headersList.get('x-client-country') ?? headersList.get('x-vercel-ip-country');
  const defaultCountry: CountryCode =
    countryHeader && isSupportedCountry(countryHeader) ? countryHeader : 'UA';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BookingFlow
        masterId={profile.masterId}
        masterToken={masterToken}
        masterInfo={profile}
        services={services}
        availableDates={availableDates}
        showContactForm={true}
        customization={customization}
        defaultCountry={defaultCountry}
      />
    </>
  );
}
