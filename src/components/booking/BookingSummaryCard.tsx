'use client';

import React from 'react';

import { format } from 'date-fns';
import { useFormatter, useTranslations } from 'next-intl';

import { useFormatPrice } from '@/hooks/useFormatPrice';
import type { Currency, IBookedService } from '@/lib/types';

interface BookingSummaryCardProps {
  startsAt: Date;
  endsAt: Date;
  durationMinutes: number;
  services: IBookedService[];
  totalPrice: string;
  currency: Currency;
}

export const BookingSummaryCard: React.FC<BookingSummaryCardProps> = ({
  startsAt,
  endsAt,
  durationMinutes,
  services,
  totalPrice,
  currency,
}) => {
  const intlFormat = useFormatter();
  const formatPrice = useFormatPrice();
  const t = useTranslations('booking.summary');
  const dayAndMonth = intlFormat.dateTime(startsAt, { day: 'numeric', month: 'long' });
  const weekday = intlFormat.dateTime(startsAt, { weekday: 'long' });
  const formattedTimeRange = `${format(startsAt, 'HH:mm')} – ${format(endsAt, 'HH:mm')}`;

  return (
    <section className="border-border bg-card relative overflow-hidden rounded-2xl border p-4 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05),0_1px_3px_rgba(0,0,0,0.03)] sm:p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="text-foreground text-[15px] font-semibold">{dayAndMonth}</span>
          <p className="text-muted-foreground mt-1 text-[13px] font-medium capitalize">{weekday}</p>
        </div>

        <div className="text-right">
          <span className="text-foreground text-[15px] font-semibold">{formattedTimeRange}</span>
          <div className="mt-1 flex justify-end">
            <span className="bg-muted text-muted-foreground inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium tabular-nums">
              {t('duration', { minutes: durationMinutes })}
            </span>
          </div>
        </div>
      </div>

      <div className="relative -mx-4 my-4 flex items-center sm:-mx-5" aria-hidden="true">
        <div className="border-border bg-background h-5 w-2.5 shrink-0 rounded-r-full border-y border-r" />
        <div
          className="mx-2 h-px flex-1"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to right, var(--border) 0, var(--border) 5px, transparent 5px, transparent 10px)',
          }}
        />
        <div className="border-border bg-background h-5 w-2.5 shrink-0 rounded-l-full border-y border-l" />
      </div>

      <div className="space-y-3">
        <div className="space-y-2.5">
          {services.map((item, idx) => (
            <div key={idx} className="flex items-baseline justify-between gap-3 text-sm">
              <span className="text-muted-foreground leading-tight font-medium break-words">
                {item.title}
              </span>
              <span className="text-foreground shrink-0 font-semibold tabular-nums">
                {formatPrice(item.price, currency)}
              </span>
            </div>
          ))}
        </div>

        {services.length > 1 ? (
          <div className="border-border text-foreground flex items-center justify-between border-t pt-3 text-sm font-semibold sm:text-base">
            <span>{t('total')}</span>
            <span className="tabular-nums">{formatPrice(totalPrice, currency)}</span>
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default BookingSummaryCard;
