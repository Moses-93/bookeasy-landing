import { headers } from 'next/headers';
import { notFound } from 'next/navigation';

import { type CountryCode, isSupportedCountry } from 'libphonenumber-js';

import { BookingFlow } from '@/components/booking';
import {
  fetchAvailableDates,
  fetchMasterCustomization,
  fetchPublicMasterProfile,
  fetchServices,
} from '@/lib/api';
import type { IPublicMasterProfile, IService } from '@/lib/types';

import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ masterToken: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { masterToken } = await params;
  try {
    const profile = await fetchPublicMasterProfile(masterToken);
    const description =
      profile.contact.about ||
      `Онлайн-запис на послуги до майстра ${profile.name}. Оберіть зручний час та забронюйте візит онлайн.`;

    const pageUrl = `https://bookeasy.com.ua/m/${masterToken}`;
    const imageUrl =
      profile.avatarUrl || profile.coverUrl || 'https://bookeasy.com.ua/og-image.png';

    return {
      title: `Онлайн-запис — ${profile.name}`,
      description,
      alternates: {
        canonical: pageUrl,
      },
      openGraph: {
        title: `Онлайн-запис — ${profile.name}`,
        description,
        type: 'profile',
        url: pageUrl,
        images: [{ url: imageUrl }],
      },
      twitter: {
        card: 'summary_large_image',
        title: `Онлайн-запис — ${profile.name}`,
        description,
        images: [imageUrl],
      },
    };
  } catch {
    return {
      title: 'Сторінку майстра не знайдено',
      robots: {
        index: false,
        follow: false,
      },
    };
  }
}

export default async function MasterPage({ params }: PageProps) {
  const { masterToken } = await params;

  let profile: IPublicMasterProfile;
  try {
    profile = await fetchPublicMasterProfile(masterToken);
  } catch (error) {
    console.error('[MasterPage Error] Failed to fetch master profile:', error);
    notFound();
  }

  const [services, availableDates, customization] = await Promise.all([
    fetchServices(profile.masterId).catch(() => [] as IService[]),
    fetchAvailableDates(profile.masterId).catch(() => [] as string[]),
    fetchMasterCustomization(profile.masterId).catch(() => null),
  ]);

  let priceRange: string | undefined = undefined;
  if (services.length > 0) {
    const prices = services.map((s) => Number(s.price));
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    priceRange = min === max ? `${min} UAH` : `${min} - ${max} UAH`;
  }
  const currentUrl = `https://bookeasy.com.ua/m/${masterToken}`;
  const sameAs = [
    profile.contact.instagramLink,
    profile.contact.telegramLink,
    profile.contact.googleMapsLink,
  ].filter(Boolean);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': currentUrl,
    name: profile.name,
    ...(currentUrl ? { url: currentUrl } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(priceRange ? { priceRange } : {}),
    ...(profile.avatarUrl || profile.coverUrl
      ? { image: profile.avatarUrl || profile.coverUrl }
      : {}),
    ...(profile.contact.address
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: profile.contact.address,
            addressCountry: 'UA',
          },
        }
      : {}),
    ...(profile.contact.about ? { description: profile.contact.about } : {}),
    ...(profile.contact.phoneNumber ? { telephone: profile.contact.phoneNumber } : {}),
    ...(services.length > 0
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Послуги майстра',
            itemListElement: services.map((service, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: service.title,
                  ...(service.description ? { description: service.description } : {}),
                },
                price: service.price,
                priceCurrency: 'UAH',
                availability: 'https://schema.org/InStock',
              },
            })),
          },
        }
      : {}),
  };

  const headersList = await headers();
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
