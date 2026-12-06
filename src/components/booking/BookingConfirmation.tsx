'use client';

import React, { useEffect, useState } from 'react';

import Link from 'next/link';

import { TZDate } from '@date-fns/tz';
import { Loader2 } from 'lucide-react';
import useDetectKeyboardOpen from 'use-detect-keyboard-open';

import { getDurationMinutes } from '@/lib/formatters';
import {
  createBookingSchema,
  type IBookableTimeSlot,
  type ICreateBooking,
  type IMasterCustomization,
  type IService,
} from '@/lib/types';

import BookingSummaryCard from './BookingSummaryCard';
import { ClientFormFields } from './ClientFormFields';

interface BookingConfirmationProps {
  masterId: number;
  services: IService[];
  slot: IBookableTimeSlot;
  onConfirm: (booking: ICreateBooking) => void;
  timezone: string;
  isSubmitting?: boolean;
  showContactForm?: boolean;
  customization?: IMasterCustomization | null;
}

const BookingConfirmation: React.FC<BookingConfirmationProps> = ({
  masterId,
  services,
  slot,
  onConfirm,
  timezone,
  isSubmitting = false,
  showContactForm = false,
  customization,
}) => {
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isFormValid, setIsFormValid] = useState(!showContactForm);

  const bookingSchema = React.useMemo(
    () => createBookingSchema(customization?.formFields),
    [customization?.formFields]
  );

  const handleFormInput = (e: React.SyntheticEvent<HTMLFormElement>) => {
    if (!showContactForm) return;

    const formData = new FormData(e.currentTarget);
    const result = bookingSchema.safeParse({
      ...Object.fromEntries(formData),
      masterId: masterId,
      serviceIds: services.map((s) => s.id),
      timeSlotIds: slot.groupIds,
    });

    setIsFormValid(result.success);
  };

  const startsAt = new TZDate(slot.startTime, timezone);
  const totalDurationMinutes = services.reduce((acc, s) => acc + getDurationMinutes(s.duration), 0);
  const endsAt = new TZDate(startsAt.getTime() + totalDurationMinutes * 60000, timezone);

  const totalPrice = services.reduce((acc, s) => acc + (parseFloat(s.price) || 0), 0);
  const currency = services[0]?.currency ?? 'UAH';

  const isKeyboardOpen = useDetectKeyboardOpen();

  useEffect(() => {
    if (!isKeyboardOpen) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [isKeyboardOpen]);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidationError(null);

    const formData = new FormData(e.currentTarget);
    const validationResult = bookingSchema.safeParse({
      ...Object.fromEntries(formData),
      masterId: masterId,
      serviceIds: services.map((s) => s.id),
      timeSlotIds: slot.groupIds,
    });

    if (!validationResult.success) {
      setValidationError(validationResult.error.issues[0]?.message ?? 'Некоректні дані бронювання');
      return;
    }

    onConfirm(validationResult.data);
  };

  return (
    <form
      onSubmit={handleSubmit}
      onInput={handleFormInput}
      onChange={handleFormInput}
      className="flex min-h-full flex-col space-y-4 sm:space-y-6">
      <BookingSummaryCard
        startsAt={startsAt}
        endsAt={endsAt}
        durationMinutes={totalDurationMinutes}
        services={services}
        totalPrice={totalPrice.toString()}
        currency={currency}
      />

      {validationError ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-800">
          {validationError}
        </div>
      ) : null}

      {showContactForm ? (
        <ClientFormFields formFields={customization?.formFields} disabled={isSubmitting} />
      ) : null}

      <div className="mt-2 pb-4 text-center text-xs text-slate-400">
        <Link href="/terms" className="transition-colors hover:text-slate-600">
          Умови
        </Link>
        <span className="mx-2">•</span>
        <Link href="/privacy-policy" className="transition-colors hover:text-slate-600">
          Конфіденційність
        </Link>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-[60] rounded-t-[28px] border-t border-slate-200/80 bg-white/80 px-4 pt-3.5 pb-[max(1.25rem,calc(env(safe-area-inset-bottom)+0.75rem))] shadow-[0_-8px_30px_rgba(0,0,0,0.06)] backdrop-blur-md sm:px-6 sm:pt-4">
        <div className="mx-auto w-full max-w-xl">
          <button
            type="submit"
            disabled={isSubmitting || !isFormValid}
            className="flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-zinc-950 text-[15px] font-semibold text-white shadow-[0_4px_14px_rgba(0,0,0,0.14)] transition-all duration-200 hover:bg-zinc-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100 sm:text-base">
            {isSubmitting ? <Loader2 size={22} className="animate-spin" /> : 'Записатися'}
          </button>
        </div>
      </div>
    </form>
  );
};

export default BookingConfirmation;
