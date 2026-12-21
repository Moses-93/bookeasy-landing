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
    <section className="overflow-hidden rounded-2xl border border-emerald-200/50 bg-emerald-50/40 p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      <div className="flex items-center gap-3.5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-200/50 bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-5 w-5" strokeWidth={2} />
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-sm font-semibold text-emerald-950 sm:text-base">{displayTitle}</h1>
          {displaySubtitle ? (
            <p className="mt-0.5 text-xs text-emerald-700/80">{displaySubtitle}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default BookingStatusBadge;
