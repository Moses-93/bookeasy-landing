import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';

import { X } from 'lucide-react';
import { hasLocale } from 'next-intl';

import { BookingSuccess } from '@/components/booking';
import Brand from '@/components/ui/Brand';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import { resolveLocale } from '@/i18n/config';
import { getAllMessages } from '@/i18n/messages';
import { Link, redirect } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { buildBookingMetadata } from '@/i18n/seo';
import { fetchPublicBooking } from '@/lib/api';
import type { IPublicBooking } from '@/lib/types';

import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ locale: string; bookingToken: string }>;
  searchParams: Promise<{ confirmed?: string; [key: string]: string | string[] | undefined }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, bookingToken } = await params;
  const activeLocale = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  const messages = await getAllMessages(activeLocale);

  try {
    const booking = await fetchPublicBooking(bookingToken);
    return buildBookingMetadata({
      bookingToken,
      booking,
      activeLocale,
      messages,
    });
  } catch {
    return {
      title: messages.metadata.bookingNotFoundTitle,
      robots: { index: false, follow: false },
    };
  }
}

function getServerNowMs(): number {
  return Date.now();
}

export default async function PublicBookingPage({ params, searchParams }: PageProps) {
  const { locale, bookingToken } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const search = await searchParams;

  let booking: IPublicBooking;
  try {
    booking = await fetchPublicBooking(bookingToken);
  } catch (error) {
    console.error('[PublicBookingPage Error] Failed to fetch booking:', error);
    notFound();
  }

  const [messages, cookieStore] = await Promise.all([getAllMessages(locale), cookies()]);
  const bookingLanguage = (booking as IPublicBooking & { language?: string | null }).language;
  const bookingLocale = resolveLocale(bookingLanguage);
  const preferredLocaleCookie = cookieStore.get('NEXT_LOCALE')?.value;
  if (
    locale === routing.defaultLocale &&
    bookingLocale !== locale &&
    preferredLocaleCookie !== locale
  ) {
    redirect({ href: `/b/${bookingToken}`, locale: bookingLocale });
  }

  const showSuccessBadge = search.confirmed === 'true';
  const serverNowMs = getServerNowMs();

  return (
    <div data-surface="storefront" className="bg-background min-h-screen pb-16">
      <header className="border-border bg-card/80 sticky top-0 z-30 border-b shadow-[0_1px_3px_rgba(0,0,0,0.02)] backdrop-blur-md">
        <div className="mx-auto grid max-w-5xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-2 sm:gap-4 sm:px-6 sm:py-3 lg:px-8">
          <div className="flex justify-start">
            <LanguageSwitcher
              activeLocale={locale}
              href={`/b/${bookingToken}`}
              ariaLabel={messages.common.languageSwitcher.ariaLabel}
            />
          </div>

          <Brand href="/" />

          <div className="flex items-center justify-end gap-2">
            <Link
              href={`/m/${booking.masterToken}`}
              aria-label={messages.common.actions.close}
              className="border-border text-muted-foreground hover:border-input hover:bg-muted hover:text-foreground inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors sm:h-10 sm:w-10">
              <X size={18} />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-xl px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
        <BookingSuccess
          booking={booking}
          showSuccessBadge={showSuccessBadge}
          serverNowMs={serverNowMs}
        />
      </main>
    </div>
  );
}
