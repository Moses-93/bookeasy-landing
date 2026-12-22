'use client';

import React from 'react';

import { CheckCircle2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface BookingStatusBadgeProps {
  title?: string;
  subtitle?: string;
}

export const BookingStatusBadge: React.FC<BookingStatusBadgeProps> = ({ title, subtitle }) => {
  const t = useTranslations('booking');
  const displayTitle = title ?? t('status.confirmed');
  const displaySubtitle = subtitle ?? t('status.confirmedSubtitle');

  return (
    <section className="border-success/20 bg-success-soft/45 overflow-hidden rounded-2xl border p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      <div className="flex items-center gap-3.5">
        <div className="border-success/20 bg-success-soft text-success flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border">
          <CheckCircle2 className="h-5 w-5" strokeWidth={2} />
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-foreground text-sm font-semibold sm:text-base">{displayTitle}</h1>
          {displaySubtitle ? (
            <p className="text-success mt-0.5 text-xs">{displaySubtitle}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default BookingStatusBadge;
