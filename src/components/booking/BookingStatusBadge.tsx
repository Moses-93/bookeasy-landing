'use client';

import React from 'react';

import { CheckCircle2, XCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';

export type BookingStatusBadgeVariant = 'confirmed' | 'cancelled';

interface BookingStatusBadgeProps {
  variant?: BookingStatusBadgeVariant;
  title?: string;
  subtitle?: string;
}

export const BookingStatusBadge: React.FC<BookingStatusBadgeProps> = ({
  variant = 'confirmed',
  title,
  subtitle,
}) => {
  const t = useTranslations('booking');
  const isCancelled = variant === 'cancelled';

  const displayTitle = title ?? (isCancelled ? t('status.cancelled') : t('status.confirmed'));
  const displaySubtitle =
    subtitle ?? (isCancelled ? t('status.cancelledSubtitle') : t('status.confirmedSubtitle'));

  return (
    <section
      className={
        isCancelled
          ? 'border-destructive/20 bg-destructive-soft/50 overflow-hidden rounded-2xl border p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)]'
          : 'border-success/20 bg-success-soft/45 overflow-hidden rounded-2xl border p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)]'
      }>
      <div className="flex items-center gap-3.5">
        <div
          className={
            isCancelled
              ? 'border-destructive/20 bg-destructive-soft text-destructive flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border'
              : 'border-success/20 bg-success-soft text-success flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border'
          }>
          {isCancelled ? (
            <XCircle className="h-5 w-5" strokeWidth={2} />
          ) : (
            <CheckCircle2 className="h-5 w-5" strokeWidth={2} />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-foreground text-sm font-semibold sm:text-base">{displayTitle}</h1>
          {displaySubtitle ? (
            <p
              className={
                isCancelled ? 'text-destructive mt-0.5 text-xs' : 'text-success mt-0.5 text-xs'
              }>
              {displaySubtitle}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default BookingStatusBadge;
