import { describe, expect, it } from 'vitest';

import enMessages from '../../../messages/en.json';
import ukMessages from '../../../messages/uk.json';
import {
  APP_STORE_ID,
  APP_STORE_MIN_OS,
  APP_STORE_NAME,
  APP_STORE_URL,
  APPLE_DEVELOPER_URL,
} from '../../lib/app-store';
import { PRICING_PLANS } from '../../lib/pricing';
import {
  buildBaseLayoutMetadata,
  buildBookingMetadata,
  buildLandingJsonLd,
  buildLandingMetadata,
  buildLegalMetadata,
  buildMasterJsonLd,
  buildMasterMetadata,
} from '../seo';

describe('SEO metadata & JSON-LD', () => {
  it('buildBaseLayoutMetadata does not leak landing canonical, alternates, or itunes', () => {
    const meta = buildBaseLayoutMetadata('uk', ukMessages);
    expect(meta.alternates).toBeUndefined();
    expect(meta.itunes).toBeUndefined();
    expect(meta.openGraph).toBeUndefined();
    expect(meta.robots).toBeUndefined();
  });

  it('buildLandingMetadata includes Smart App Banner and omits geo.region', () => {
    const ukMeta = buildLandingMetadata('uk', ukMessages);
    const enMeta = buildLandingMetadata('en', enMessages);

    expect(ukMeta.itunes).toEqual({ appId: APP_STORE_ID });
    expect(enMeta.itunes).toEqual({ appId: APP_STORE_ID });
    expect(ukMeta.other).toBeUndefined();
    expect(ukMeta.alternates?.canonical).toBe('https://bookeasy.com.ua');
    expect(enMeta.alternates?.canonical).toBe('https://bookeasy.com.ua/en');
  });

  it('buildLandingJsonLd matches canonical URL, separates Organization vs MobileApplication, and syncs PRICING_PLANS', () => {
    const ukLd = buildLandingJsonLd('uk', ukMessages) as { '@graph': Record<string, unknown>[] };
    const enLd = buildLandingJsonLd('en', enMessages) as { '@graph': Record<string, unknown>[] };

    const webPages = ukLd['@graph'].filter((node) => node['@type'] === 'WebPage');
    expect(webPages).toHaveLength(1);
    expect(webPages[0]?.url).toBe('https://bookeasy.com.ua');
    expect(webPages[0]?.about).toEqual([
      { '@id': 'https://bookeasy.com.ua/#app' },
      { '@id': 'https://bookeasy.com.ua/#ios-app' },
    ]);

    const enWebPage = enLd['@graph'].find((node) => node['@type'] === 'WebPage');
    expect(enWebPage?.url).toBe('https://bookeasy.com.ua/en');

    const org = ukLd['@graph'].find((node) => node['@type'] === 'Organization') as {
      sameAs: string[];
    };
    expect(org.sameAs).toContain(APPLE_DEVELOPER_URL);
    expect(org.sameAs).not.toContain(APP_STORE_URL);

    const mobileApp = ukLd['@graph'].find(
      (node) => node['@type'] === 'MobileApplication'
    ) as Record<string, unknown>;
    expect(mobileApp).toBeDefined();
    expect(mobileApp.name).toBe(APP_STORE_NAME);
    expect(mobileApp.operatingSystem).toBe(APP_STORE_MIN_OS);
    expect(mobileApp.applicationCategory).toBe('BusinessApplication');
    expect(mobileApp.url).toBe(APP_STORE_URL);
    expect(mobileApp.downloadUrl).toBe(APP_STORE_URL);
    expect(mobileApp.installUrl).toBe(APP_STORE_URL);
    expect(mobileApp.sameAs).toEqual([APP_STORE_URL]);
    expect(mobileApp.aggregateRating).toBeUndefined();
    expect(mobileApp.review).toBeUndefined();
    expect(mobileApp.softwareVersion).toBeUndefined();

    const offers = mobileApp.offers as { highPrice: string; offers: Array<{ price: string }> };
    const maxPlanPrice = Math.max(...PRICING_PLANS.map((p) => Number(p.price)));
    expect(offers.highPrice).toBe(String(maxPlanPrice));
    expect(offers.offers.some((o) => o.price === '0')).toBe(true);

    const faqPage = ukLd['@graph'].find((node) => node['@type'] === 'FAQPage') as {
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
    };
    const faq3 = faqPage.mainEntity[2];
    expect(faq3.acceptedAnswer.text).toContain('App Store');
    expect(faq3.acceptedAnswer.text).not.toMatch(/<[^>]+>/);
  });

  it('buildMasterJsonLd matches buildMasterMetadata canonical for both uk and en-default masters, and buildBookingMetadata omits /uk/', () => {
    const profile = {
      masterId: 1,
      name: 'Test Master',
      contact: {},
    } as Parameters<typeof buildMasterJsonLd>[0]['profile'];

    const ukMasterLd = buildMasterJsonLd({
      masterToken: 'ABC-123',
      profile,
      services: [],
      activeLocale: 'uk',
      defaultLocale: 'uk',
      messages: ukMessages,
    });
    const ukMasterMeta = buildMasterMetadata({
      masterToken: 'ABC-123',
      profile,
      activeLocale: 'uk',
      defaultLocale: 'uk',
      messages: ukMessages,
    });
    expect(ukMasterLd['@id']).toBe('https://bookeasy.com.ua/m/ABC-123');
    expect(ukMasterLd.url).toBe(ukMasterMeta.alternates?.canonical);

    const enDefaultMasterLd = buildMasterJsonLd({
      masterToken: 'ABC-123',
      profile,
      services: [],
      activeLocale: 'uk',
      defaultLocale: 'en',
      messages: ukMessages,
    });
    const enDefaultMasterMeta = buildMasterMetadata({
      masterToken: 'ABC-123',
      profile,
      activeLocale: 'uk',
      defaultLocale: 'en',
      messages: ukMessages,
    });
    expect(enDefaultMasterLd['@id']).toBe('https://bookeasy.com.ua/en/m/ABC-123');
    expect(enDefaultMasterLd.url).toBe(enDefaultMasterMeta.alternates?.canonical);

    const bookingMeta = buildBookingMetadata({
      bookingToken: 'B-123',
      booking: {
        masterName: 'Test Master',
        startTime: '2026-12-25T10:00:00Z',
        timezone: 'Europe/Kyiv',
      } as Parameters<typeof buildBookingMetadata>[0]['booking'],
      activeLocale: 'uk',
      messages: ukMessages,
    });
    expect(bookingMeta.alternates?.canonical).toBe('https://bookeasy.com.ua/b/B-123');
  });

  it('buildLegalMetadata includes OpenGraph image and Twitter card without Smart App Banner', () => {
    const legalMeta = buildLegalMetadata({
      path: '/terms',
      title: 'Умови користування',
      description: 'Опис',
    });
    expect(legalMeta.alternates?.canonical).toBe('/terms');
    expect(legalMeta.openGraph?.images).toBeDefined();
    expect(legalMeta.twitter).toBeDefined();
    expect(legalMeta.itunes).toBeUndefined();
  });

  it('uk.json and en.json have identical key structure', () => {
    const collectKeys = (obj: unknown, prefix = ''): string[] => {
      if (Array.isArray(obj)) {
        return obj.flatMap((item, idx) => collectKeys(item, `${prefix}[${idx}]`));
      }
      if (obj && typeof obj === 'object') {
        return Object.entries(obj).flatMap(([k, v]) =>
          collectKeys(v, prefix ? `${prefix}.${k}` : k)
        );
      }
      return [prefix];
    };
    expect(collectKeys(ukMessages)).toEqual(collectKeys(enMessages));
  });
});
