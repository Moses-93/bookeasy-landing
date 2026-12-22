'use client';

import React, { useEffect } from 'react';

import Link from 'next/link';

import { TZDate } from '@date-fns/tz';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { FormProvider, useForm } from 'react-hook-form';
import useDetectKeyboardOpen from 'use-detect-keyboard-open';

import { getDurationMinutes } from '@/lib/formatters';
import {
  createContactFormSchema,
  type IBookableTimeSlot,
  type IClientFormData,
  type IClientFormInput,
  type ICreateBooking,
  type IMasterCustomization,
  type IService,
} from '@/lib/types';

import BookingSummaryCard from './BookingSummaryCard';
import { ClientFormFields } from './ClientFormFields';

import type { CountryCode } from 'libphonenumber-js';

interface BookingConfirmationProps {
  masterId: number;
  services: IService[];
  slot: IBookableTimeSlot;
  onConfirm: (booking: ICreateBooking) => void;
  timezone: string;
  isSubmitting?: boolean;
  showContactForm?: boolean;
  customization?: IMasterCustomization | null;
  defaultCountry: CountryCode;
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
  defaultCountry,
}) => {
  const t = useTranslations('booking.form');
  const tCommon = useTranslations('common.footer');

  const contactFormSchema = React.useMemo(
    () => createContactFormSchema(customization?.formFields, defaultCountry),
    [customization?.formFields, defaultCountry]
  );

  const form = useForm<IClientFormInput, unknown, IClientFormData>({
    resolver: zodResolver(contactFormSchema),
    mode: 'onChange',
    defaultValues: {
      firstName: '',
      lastName: '',
      phoneNumber: '',
      instagramUsername: '',
      telegramUsername: '',
      birthday: '',
      comment: '',
    },
  });

  const {
    handleSubmit,
    formState: { isValid },
  } = form;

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

  const onValidSubmit = (clientData: IClientFormData) => {
    onConfirm({
      masterId,
      serviceIds: services.map((s) => s.id),
      timeSlotIds: slot.groupIds,
      ...clientData,
    });
  };

  return (
    <FormProvider {...form}>
      <form
        noValidate
        onSubmit={handleSubmit(onValidSubmit)}
        className="flex min-h-full flex-col space-y-4 sm:space-y-6">
        <BookingSummaryCard
          startsAt={startsAt}
          endsAt={endsAt}
          durationMinutes={totalDurationMinutes}
          services={services}
          totalPrice={totalPrice.toString()}
          currency={currency}
        />

        {showContactForm ? (
          <ClientFormFields
            formFields={customization?.formFields}
            disabled={isSubmitting}
            defaultCountry={defaultCountry}
          />
        ) : null}

        <div className="text-muted-foreground mt-2 pb-4 text-center text-xs">
          <Link href="/terms" className="hover:text-foreground transition-colors">
            {tCommon('termsShort')}
          </Link>
          <span className="mx-2">•</span>
          <Link href="/privacy-policy" className="hover:text-foreground transition-colors">
            {tCommon('privacyShort')}
          </Link>
        </div>

        <div className="border-border bg-card/80 fixed inset-x-0 bottom-0 z-[60] rounded-t-[28px] border-t px-4 pt-3.5 pb-[max(1.25rem,calc(env(safe-area-inset-bottom)+0.75rem))] shadow-[0_-8px_30px_rgba(0,0,0,0.06)] backdrop-blur-md sm:px-6 sm:pt-4">
          <div className="mx-auto w-full max-w-xl">
            <button
              type="submit"
              disabled={isSubmitting || (showContactForm && !isValid)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl text-[15px] font-semibold shadow-[0_4px_14px_rgba(0,0,0,0.14)] transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100 sm:text-base">
              {isSubmitting ? <Loader2 size={22} className="animate-spin" /> : t('submit')}
            </button>
          </div>
        </div>
      </form>
    </FormProvider>
  );
};

export default BookingConfirmation;
