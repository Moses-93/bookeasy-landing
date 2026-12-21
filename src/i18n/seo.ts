import { TZDate } from '@date-fns/tz';
import { format } from 'date-fns';

import type { IPublicBooking, IPublicMasterProfile, IService } from '@/lib/types';

import { getAlternateLocale, getDateFnsLocale, type Locale, LOCALE_META } from './config';
import { routing } from './routing';

import type { Messages } from './messages';
import type { Metadata } from 'next';

const SITE_URL = 'https://bookeasy.com.ua';

export function buildLandingMetadata(locale: Locale, messages: Messages): Metadata {
  const m = messages.metadata;
  const altLocale = getAlternateLocale(locale);
  const canonicalUrl = locale === routing.defaultLocale ? SITE_URL : `${SITE_URL}/${locale}`;

  return {
    title: {
      default: m.siteTitleDefault,
      template: m.siteTitleTemplate,
    },
    description: m.siteDescription,
    metadataBase: new URL(SITE_URL),
    icons: {
      icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
      apple: '/bookeasy-logo-180.png',
    },
    openGraph: {
      type: 'website',
      locale: LOCALE_META[locale].ogLocale,
      alternateLocale: [LOCALE_META[altLocale].ogLocale],
      siteName: 'BOOKEASY',
      title: m.ogTitle,
      description: m.siteDescription,
      url: canonicalUrl,
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: 'BOOKEASY',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: m.twitterTitle,
      description: m.siteDescription,
      images: ['/og-image.png'],
    },
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: canonicalUrl,
      languages: {
        uk: SITE_URL,
        en: `${SITE_URL}/en`,
        'x-default': SITE_URL,
      },
    },
    other: {
      'geo.region': 'UA',
    },
  };
}

export function buildMasterMetadata(params: {
  masterToken: string;
  profile: IPublicMasterProfile;
  activeLocale: Locale;
  defaultLocale: Locale;
  messages: Messages;
}): Metadata {
  const { masterToken, profile, activeLocale, defaultLocale, messages } = params;
  const m = messages.metadata;

  const ukUrl = `${SITE_URL}/m/${masterToken}`;
  const enUrl = `${SITE_URL}/en/m/${masterToken}`;
  const canonicalUrl = defaultLocale === 'en' ? enUrl : activeLocale === 'uk' ? ukUrl : enUrl;
  const languages: Record<string, string> =
    defaultLocale === 'en'
      ? {
          en: enUrl,
          'x-default': enUrl,
        }
      : {
          uk: ukUrl,
          en: enUrl,
          'x-default': ukUrl,
        };

  const title = m.masterTitle.replace('{name}', profile.name);
  const description =
    profile.contact.about || m.masterDescriptionFallback.replace('{name}', profile.name);
  const imageUrl = profile.avatarUrl || profile.coverUrl || `${SITE_URL}/og-image.png`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages,
    },
    openGraph: {
      title,
      description,
      type: 'profile',
      locale: LOCALE_META[activeLocale].ogLocale,
      alternateLocale: [LOCALE_META[getAlternateLocale(activeLocale)].ogLocale],
      url: canonicalUrl,
      images: [{ url: imageUrl }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function buildBookingMetadata(params: {
  bookingToken: string;
  booking: IPublicBooking;
  activeLocale: Locale;
  messages: Messages;
}): Metadata {
  const { bookingToken, booking, activeLocale, messages } = params;
  const m = messages.metadata;
  const startsAt = new TZDate(booking.startTime, booking.timezone);
  const formattedDate = format(startsAt, 'd MMMM', { locale: getDateFnsLocale(activeLocale) });
  const formattedTime = format(startsAt, 'HH:mm');
  const title = m.bookingTitle
    .replace('{name}', booking.masterName)
    .replace('{date}', formattedDate)
    .replace('{time}', formattedTime);

  const pageUrl = `${SITE_URL}/${activeLocale}/b/${bookingToken}`;
  const imageUrl = booking.masterAvatarUrl || `${SITE_URL}/og-image.png`;

  return {
    title,
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: false,
      follow: false,
    },
    openGraph: {
      title,
      type: 'website',
      locale: LOCALE_META[activeLocale].ogLocale,
      url: pageUrl,
      images: [{ url: imageUrl }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      images: [imageUrl],
    },
  };
}

export function buildLandingJsonLd(locale: Locale, messages: Messages): Record<string, unknown> {
  const pageUrl = locale === routing.defaultLocale ? `${SITE_URL}/` : `${SITE_URL}/${locale}`;
  const inLanguage = LOCALE_META[locale].bcp47;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'BOOKEASY',
        legalName: 'ФОП Мойсеєнко Андрій Вікторович',
        alternateName: ['bookeasy', 'Book Easy', 'БукІзі'],
        brand: { '@type': 'Brand', name: 'BOOKEASY' },
        url: `${SITE_URL}/`,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/bookeasy-logo-512.png` },
        description: messages.landing.jsonLd.description,
        areaServed: { '@type': 'Country', name: 'Ukraine' },
        email: 'bookeasy.ua@gmail.com',
        sameAs: ['https://www.instagram.com/bookeasy.ua', 'https://t.me/BookEasyAppBot'],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'customer support',
            email: 'bookeasy.ua@gmail.com',
            availableLanguage: [...routing.locales],
          },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: 'BOOKEASY',
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: ['uk-UA', 'en-GB'],
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: messages.metadata.siteTitleDefault,
        description: messages.landing.jsonLd.description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#app` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage,
      },
      {
        '@type': 'WebApplication',
        '@id': `${SITE_URL}/#app`,
        name: 'BOOKEASY',
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Appointment Scheduling Software',
        operatingSystem: 'All',
        url: SITE_URL,
        description: messages.landing.jsonLd.description,
        image: `${SITE_URL}/og-image.png`,
        screenshot: [
          `${SITE_URL}/day-calendar.png`,
          `${SITE_URL}/online-section.png`,
          `${SITE_URL}/booking-details.png`,
          `${SITE_URL}/client-summary.png`,
          `${SITE_URL}/master-storefront.png`,
          `${SITE_URL}/master-schedule.png`,
          `${SITE_URL}/master-services.png`,
          `${SITE_URL}/analytics.png`,
          `${SITE_URL}/master-expenses.png`,
        ],
        featureList: messages.landing.jsonLd.featureList,
        author: { '@id': `${SITE_URL}/#organization` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: ['uk-UA', 'en-GB'],
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'UAH',
          lowPrice: '0',
          highPrice: '2250',
          offerCount: 3,
          offers: [
            { '@type': 'Offer', name: 'Trial', price: '0', priceCurrency: 'UAH' },
            {
              '@type': 'Offer',
              name: 'Care',
              price: '225',
              priceCurrency: 'UAH',
              priceSpecification: {
                '@type': 'UnitPriceSpecification',
                price: '225',
                priceCurrency: 'UAH',
                referenceQuantity: { '@type': 'QuantitativeValue', value: '1', unitCode: 'MON' },
              },
            },
            {
              '@type': 'Offer',
              name: 'Care',
              price: '2250',
              priceCurrency: 'UAH',
              priceSpecification: {
                '@type': 'UnitPriceSpecification',
                price: '2250',
                priceCurrency: 'UAH',
                referenceQuantity: { '@type': 'QuantitativeValue', value: '1', unitCode: 'ANN' },
              },
            },
          ],
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/terms`,
        url: `${SITE_URL}/terms`,
        name: 'Умови використання — BOOKEASY',
        description: 'Умови використання сервісу BOOKEASY.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'uk-UA',
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/privacy-policy`,
        url: `${SITE_URL}/privacy-policy`,
        name: 'Політика конфіденційності — BOOKEASY',
        description: 'Політика конфіденційності сервісу BOOKEASY.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'uk-UA',
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        isPartOf: { '@id': `${pageUrl}#webpage` },
        inLanguage,
        mainEntity: messages.landing.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  };
}

export function buildMasterJsonLd(params: {
  masterToken: string;
  profile: IPublicMasterProfile;
  services: IService[];
  activeLocale: Locale;
  messages: Messages;
}): Record<string, unknown> {
  const { masterToken, profile, services, activeLocale, messages } = params;
  const currentUrl = `${SITE_URL}/${activeLocale}/m/${masterToken}`;

  let priceRange: string | undefined;
  if (services.length > 0) {
    const prices = services.map((s) => Number(s.price));
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    priceRange = min === max ? `${min} UAH` : `${min} - ${max} UAH`;
  }

  const sameAs = [
    profile.contact.instagramLink,
    profile.contact.telegramLink,
    profile.contact.googleMapsLink,
  ].filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': currentUrl,
    name: profile.name,
    url: currentUrl,
    inLanguage: LOCALE_META[activeLocale].bcp47,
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
            name: messages.metadata.masterOfferCatalogName,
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
}
