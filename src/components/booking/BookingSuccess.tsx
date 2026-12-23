'use client';

import React from 'react';

import Image from 'next/image';

import { TZDate } from '@date-fns/tz';
import InstagramIcon from '@mui/icons-material/Instagram';
import { CalendarCog, ChevronRight, MapPin, Phone, Send } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Link, useRouter } from '@/i18n/navigation';
import { canCancelBooking } from '@/lib/booking';
import type { IBookingStatus, IPublicBooking } from '@/lib/types';
import { phoneNumberSchema } from '@/lib/types';

import BookingCancelDrawer from './BookingCancelDrawer';
import BookingStatusBadge from './BookingStatusBadge';
import BookingSummaryCard from './BookingSummaryCard';

interface BookingSuccessProps {
  booking: IPublicBooking;
  showSuccessBadge?: boolean;
  serverNowMs: number;
}

/**
 * Booking confirmation success view in Apple HIG style.
 *
 * Provides instant confirmation feedback, master profile context,
 * booking details summary, Telegram bot authorization CTA, and booking management.
 */
const BookingSuccess: React.FC<BookingSuccessProps> = ({
  booking,
  showSuccessBadge = false,
  serverNowMs,
}) => {
  const router = useRouter();
  const t = useTranslations('booking');
  const [cancelledLocally, setCancelledLocally] = React.useState(false);
  const [isManageOpen, setIsManageOpen] = React.useState(false);

  const effectiveStatus: IBookingStatus = cancelledLocally ? 'cancelled' : booking.status;
  const isCancelled = effectiveStatus === 'cancelled';
  const canCancel = canCancelBooking(
    {
      status: effectiveStatus,
      allowBookingCancellation: booking.allowBookingCancellation,
      startTime: booking.startTime,
    },
    new Date(serverNowMs)
  );

  const startsAt = new TZDate(booking.startTime, booking.timezone);
  const endsAt = new TZDate(booking.endTime, booking.timezone);
  const durationMinutes = Math.round((endsAt.getTime() - startsAt.getTime()) / 60000);

  const handleCancelled = () => {
    setCancelledLocally(true);
    setIsManageOpen(false);

    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (url.searchParams.has('confirmed')) {
        url.searchParams.delete('confirmed');
        window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
      }
    }

    router.refresh();
  };

  const baseBotUrl = process.env.NEXT_PUBLIC_TELEGRAM_BOT_URL;

  const botUrl = baseBotUrl
    ? baseBotUrl.includes('?start=')
      ? baseBotUrl
      : `${baseBotUrl}?start=start`
    : undefined;

  const contact = booking.masterContact;

  const directContacts = React.useMemo(() => {
    const list = [];

    if (contact.phoneNumber) {
      const parsedPhone = phoneNumberSchema.safeParse(contact.phoneNumber);
      if (parsedPhone.success) {
        list.push({
          icon: Phone,
          href: `tel:${parsedPhone.data}`,
          label: t('storefront.call'),
        });
      }
    }

    if (contact.telegramLink) {
      list.push({
        icon: Send,
        href: contact.telegramLink,
        label: 'Telegram',
      });
    }

    if (contact.instagramLink) {
      list.push({
        icon: InstagramIcon,
        href: contact.instagramLink,
        label: 'Instagram',
      });
    }

    if (contact.googleMapsLink) {
      list.push({
        icon: MapPin,
        href: contact.googleMapsLink,
        label: t('storefront.map'),
      });
    }

    return list;
  }, [contact, t]);

  return (
    <div className="space-y-4 sm:space-y-5">
      {isCancelled ? (
        <BookingStatusBadge variant="cancelled" />
      ) : showSuccessBadge ? (
        <BookingStatusBadge variant="confirmed" />
      ) : null}

      <section className="border-border bg-card rounded-2xl border p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="border-border bg-muted relative h-11 w-11 shrink-0 overflow-hidden rounded-full border">
              {booking.masterAvatarUrl ? (
                <Image
                  src={booking.masterAvatarUrl}
                  alt={booking.masterName}
                  fill
                  className="object-cover"
                  unoptimized
                />
              ) : (
                <div className="text-muted-foreground flex h-full w-full items-center justify-center text-sm font-bold">
                  {booking.masterName.charAt(0).toUpperCase()}
                </div>
              )}
            </div>

            <div className="min-w-0">
              <span className="text-muted-foreground text-[11px] font-semibold tracking-wider uppercase">
                {t('summary.specialist')}
              </span>
              <h4 className="text-foreground truncate text-sm font-semibold">
                {booking.masterName}
              </h4>
            </div>
          </div>

          {directContacts.length > 0 ? (
            <div className="flex shrink-0 items-center gap-1.5">
              {directContacts.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-border bg-muted/80 text-muted-foreground hover:bg-muted hover:text-foreground flex h-9 w-9 items-center justify-center rounded-full border transition-colors"
                  aria-label={item.label}
                  title={item.label}>
                  <item.icon size={16} />
                </a>
              ))}
            </div>
          ) : null}
        </div>

        {contact.address ? (
          <div className="border-border text-muted-foreground mt-3 flex items-start gap-1.5 border-t pt-3 text-xs">
            <MapPin className="text-muted-foreground/70 mt-0.5 h-4 w-4 shrink-0" />
            {contact.googleMapsLink ? (
              <a
                href={contact.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground leading-relaxed transition-colors hover:underline">
                {contact.address}
              </a>
            ) : (
              <span className="leading-relaxed">{contact.address}</span>
            )}
          </div>
        ) : null}
      </section>

      <BookingSummaryCard
        startsAt={startsAt}
        endsAt={endsAt}
        durationMinutes={durationMinutes}
        services={booking.services}
        totalPrice={booking.price}
        currency={booking.currency}
      />

      {isCancelled ? (
        <Link
          href={`/m/${booking.masterToken}`}
          className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring/30 flex h-12 w-full items-center justify-center rounded-2xl text-[15px] font-semibold shadow-[0_4px_14px_rgba(0,0,0,0.12)] transition-all focus-visible:ring-2 focus-visible:outline-none active:scale-[0.98]">
          {t('cancel.bookAgain')}
        </Link>
      ) : canCancel ? (
        <button
          type="button"
          onClick={() => setIsManageOpen(true)}
          className="border-border bg-card text-foreground hover:bg-muted/50 focus-visible:ring-ring/30 flex h-[52px] w-full items-center justify-between rounded-2xl border px-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all focus-visible:ring-2 focus-visible:outline-none active:scale-[0.985] sm:px-5">
          <span className="flex items-center gap-3 text-sm font-semibold">
            <CalendarCog className="text-muted-foreground h-[18px] w-[18px] shrink-0" />
            <span>{t('cancel.manageAction')}</span>
          </span>
          <ChevronRight className="text-muted-foreground/60 h-4 w-4 shrink-0" />
        </button>
      ) : null}

      {botUrl ? (
        <section className="overflow-hidden rounded-2xl border border-sky-200/50 bg-sky-50/40 p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] sm:p-5">
          <div>
            <h2 className="text-foreground text-sm font-semibold sm:text-base">
              {t('success.telegramTitle')}
            </h2>
            <p className="text-muted-foreground mt-1 text-xs leading-relaxed sm:text-sm">
              {t('success.telegramDescription')}
            </p>
          </div>

          <a
            href={botUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0088cc] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(0,136,204,0.25)] transition-all hover:bg-[#0077b5] active:scale-[0.98]">
            <Send className="h-4 w-4" />
            <span>{t('success.telegramCta')}</span>
          </a>
        </section>
      ) : null}

      {canCancel || isManageOpen ? (
        <BookingCancelDrawer
          open={isManageOpen}
          onOpenChange={setIsManageOpen}
          bookingPublicId={booking.publicId}
          onCancelled={handleCancelled}
        />
      ) : null}
    </div>
  );
};

export default BookingSuccess;
