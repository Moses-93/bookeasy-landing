'use client';

import React, { useEffect, useState } from 'react';

import { useRouter } from 'next/navigation';

import { format, parseISO } from 'date-fns';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, ChevronLeft } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

import { useBookingFlow } from '@/hooks/useBookingFlow';
import { useFormatPrice } from '@/hooks/useFormatPrice';
import type { Locale } from '@/i18n/config';
import { ApiError, createAnonymousBooking, fetchBookableTimeSlots } from '@/lib/api';
import { getDurationMinutes } from '@/lib/formatters';
import {
  durationSchema,
  type IBookableTimeSlot,
  type IBookingHistory,
  type ICreateBooking,
  type IMasterCustomization,
  type IPublicMasterProfile,
  type IService,
} from '@/lib/types';

import { BookingConfirmation, MasterHero, MasterPortfolio, ServiceSelector, TimePicker } from '.';
import Brand from '../ui/Brand';
import LanguageSwitcher from '../ui/LanguageSwitcher';

import type { CountryCode } from 'libphonenumber-js';

interface BookingFlowProps {
  masterId: number;
  masterToken: string;
  onComplete?:
    | ((data: ICreateBooking) => Promise<IBookingHistory>)
    | ((data: ICreateBooking) => IBookingHistory);
  masterInfo: IPublicMasterProfile;
  showContactForm?: boolean;
  services: IService[];
  availableDates: string[];
  customization?: IMasterCustomization | null;
  defaultCountry: CountryCode;
}

const BookingFlow: React.FC<BookingFlowProps> = ({
  masterId,
  masterToken,
  onComplete,
  masterInfo,
  showContactForm = false,
  services,
  availableDates,
  customization,
  defaultCountry,
}) => {
  const router = useRouter();
  const locale = useLocale() as Locale;
  const formatPrice = useFormatPrice();
  const t = useTranslations('booking');
  const tCommon = useTranslations('common');
  const [isStorefront, setIsStorefront] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleBookingComplete = onComplete || createAnonymousBooking;

  const initialDate = React.useMemo(() => {
    return availableDates.length > 0 ? parseISO(availableDates[0]) : null;
  }, [availableDates]);

  const {
    step,
    selectedServices,
    selectedDate,
    selectedSlot,
    isSubmitting,
    setSelectedDate,
    setSelectedSlot,
    toggleService,
    handleNext,
    handleBack,
    handleBook,
    resetFlow,
  } = useBookingFlow({ onComplete: handleBookingComplete, maxSteps: 3, initialDate });

  const totalDurationMinutes = React.useMemo(() => {
    return selectedServices.reduce((acc, s) => acc + getDurationMinutes(s.duration), 0);
  }, [selectedServices]);

  const totalPrice = React.useMemo(() => {
    return selectedServices.reduce((acc, s) => acc + (parseFloat(s.price) || 0), 0);
  }, [selectedServices]);

  const currency = selectedServices[0]?.currency ?? 'UAH';

  const duration = React.useMemo(() => {
    if (totalDurationMinutes <= 0) return null;
    return durationSchema.parse(`PT${totalDurationMinutes}M`);
  }, [totalDurationMinutes]);

  const formattedDate = selectedDate ? format(selectedDate, 'yyyy-MM-dd') : null;
  const currentKey =
    !isStorefront && duration && formattedDate ? `${masterId}_${duration}_${formattedDate}` : '';

  const [slotsData, setSlotsData] = useState<{ key: string; slots: IBookableTimeSlot[] }>({
    key: '',
    slots: [],
  });

  const isSlotsLoading = Boolean(currentKey && slotsData.key !== currentKey);
  const displayTimeSlots = slotsData.key === currentKey ? slotsData.slots : [];

  useEffect(() => {
    if (!currentKey || !duration || !formattedDate) {
      return;
    }
    let cancelled = false;
    fetchBookableTimeSlots(masterId, duration, formattedDate)
      .then((slots) => {
        if (!cancelled) {
          setSlotsData({ key: currentKey, slots });
        }
      })
      .catch((err) => {
        console.error('Failed to load time slots', err);
        if (!cancelled) {
          setSlotsData({ key: currentKey, slots: [] });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [currentKey, masterId, duration, formattedDate]);

  const handleConfirm = async (booking: ICreateBooking) => {
    setErrorMsg(null);
    try {
      const result = await handleBook(booking);
      if (result.publicId) {
        router.push(`/${locale}/b/${result.publicId}?confirmed=true`);
      }
    } catch (error) {
      if (error instanceof ApiError) {
        setErrorMsg(error.hasServerMessage ? error.message : t(`errors.${error.errorCode}`));
      } else {
        setErrorMsg(t('errors.generic'));
      }
    }
  };

  const stepHeader =
    step === 1
      ? { title: t('steps.selectServices') }
      : step === 2
        ? { title: t('steps.selectDateTime') }
        : step === 3
          ? { title: t('steps.confirmBooking') }
          : null;

  if (isStorefront) {
    return (
      <div className="min-h-screen bg-[#FDFBFB] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#FFF0F0]/50 via-[#FDFBFB] to-[#FDFBFB] pb-24 sm:pb-28">
        <MasterHero
          info={masterInfo}
          topRightSlot={
            <LanguageSwitcher
              activeLocale={locale}
              ukHref={`/uk/m/${masterToken}`}
              enHref={`/en/m/${masterToken}`}
              variant="floating"
              ariaLabel={tCommon('languageSwitcher.ariaLabel')}
            />
          }
        />

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <MasterPortfolio photos={masterInfo.portfolio ?? []} />
        </div>

        <footer className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex justify-center bg-gradient-to-t from-[#FDFBFB] via-[#FDFBFB]/90 to-transparent [mask-image:linear-gradient(to_top,black_60%,transparent_100%)] px-4 pt-12 pb-6 backdrop-blur-[2px] [-webkit-mask-image:linear-gradient(to_top,black_60%,transparent_100%)] sm:px-6">
          <button
            onClick={() => {
              resetFlow();
              setIsStorefront(false);
            }}
            className="pointer-events-auto h-[52px] w-full max-w-xl rounded-2xl bg-zinc-950 text-[15px] font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.16)] transition-all duration-200 hover:bg-zinc-800 active:scale-[0.98] sm:text-base">
            {t('storefront.bookOnline')}
          </button>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBFB] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#FFF0F0]/50 via-[#FDFBFB] to-[#FDFBFB] pb-32 sm:pb-36">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 shadow-[0_1px_3px_rgba(0,0,0,0.02)] backdrop-blur-md">
        <div className="mx-auto grid max-w-5xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-2 sm:gap-4 sm:px-6 sm:py-3 lg:px-8">
          <div className="flex justify-start">
            {step > 1 ? (
              <button
                onClick={handleBack}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 sm:h-10 sm:w-10">
                <ChevronLeft size={18} />
              </button>
            ) : step === 1 ? (
              <button
                onClick={() => setIsStorefront(true)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 sm:h-10 sm:w-10">
                <ChevronLeft size={18} />
              </button>
            ) : null}
          </div>

          <Brand />

          <div className="flex items-center justify-end gap-2">
            {[1, 2, 3].map((itemStep) => {
              const active = itemStep === step;
              const done = itemStep < step;

              return (
                <div
                  key={itemStep}
                  className={`h-1.5 rounded-full transition-all ${active ? 'w-6 bg-zinc-950' : done ? 'w-2 bg-zinc-600' : 'w-2 bg-zinc-200'}`}
                />
              );
            })}
          </div>
        </div>
      </header>

      {masterInfo.onlineBooking === false ? (
        <div className="flex items-center gap-2.5 border-y border-amber-100 bg-amber-50 px-4 py-3 text-[13px] font-medium text-amber-900 sm:px-6">
          <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
          {t('storefront.onlineBookingDisabled')}
        </div>
      ) : null}

      <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
        <div className="space-y-4 sm:space-y-6">
          {errorMsg ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800">
              {errorMsg}
            </div>
          ) : null}

          {stepHeader ? (
            <section>
              <h1 className="text-left text-[14px] font-semibold tracking-[0.14em] text-stone-500 uppercase">
                {stepHeader.title}
              </h1>
            </section>
          ) : null}

          {step === 1 && (
            <ServiceSelector
              services={services}
              selectedServices={selectedServices}
              onToggleService={toggleService}
            />
          )}

          {step === 2 && (
            <TimePicker
              availableDates={availableDates}
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              timeSlots={displayTimeSlots}
              selectedSlot={selectedSlot}
              onSelectSlot={setSelectedSlot}
              isSlotsLoading={isSlotsLoading}
            />
          )}

          {step === 3 && selectedServices.length > 0 && selectedDate ? (
            masterInfo.onlineBooking === false ? (
              <div className="mx-auto max-w-xl rounded-3xl border border-amber-100 bg-white p-6 text-center shadow-[0_8px_30px_rgba(0,0,0,0.04)] sm:p-10">
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                  <CalendarDays className="h-7 w-7" />
                </div>
                <h2 className="mb-3 text-xl font-bold text-stone-900">
                  {t('storefront.onlineBookingDisabled')}
                </h2>
                <p className="mb-8 text-[14px] leading-relaxed text-zinc-500">
                  {t('storefront.onlineBookingDisabledDescription')}
                </p>
              </div>
            ) : (
              <BookingConfirmation
                masterId={masterId}
                services={selectedServices}
                slot={selectedSlot!}
                timezone={masterInfo.timezone}
                onConfirm={handleConfirm}
                isSubmitting={isSubmitting}
                showContactForm={showContactForm}
                customization={customization}
                defaultCountry={defaultCountry}
              />
            )
          ) : null}
        </div>
      </div>

      <AnimatePresence>
        {step < 3 &&
        ((step === 1 && selectedServices.length > 0) || (step === 2 && selectedSlot !== null)) ? (
          <motion.footer
            key={`footer-step-${step}`}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 z-[60] rounded-t-[28px] border-t border-slate-200/80 bg-white/80 px-4 pt-3.5 pb-[max(1.25rem,calc(env(safe-area-inset-bottom)+0.75rem))] shadow-[0_-8px_30px_rgba(0,0,0,0.06)] backdrop-blur-md sm:px-6 sm:pt-4">
            <div className="mx-auto max-w-xl">
              {step === 1 ? (
                <div className="flex items-center justify-between gap-3 sm:gap-4">
                  <div className="w-[35%] min-w-0 shrink-0 truncate text-[14px] font-bold tracking-tight text-zinc-900 sm:text-[15px]">
                    {t('services.minutesShort', { minutes: totalDurationMinutes })} •{' '}
                    {formatPrice(totalPrice.toString(), currency)}
                  </div>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex h-[52px] flex-1 items-center justify-center rounded-2xl bg-zinc-950 text-[15px] font-semibold text-white shadow-[0_4px_14px_rgba(0,0,0,0.14)] transition-all duration-200 hover:bg-zinc-800 active:scale-[0.98] sm:text-base">
                    {tCommon('actions.continue')}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="h-[52px] w-full rounded-2xl bg-zinc-950 text-[15px] font-semibold text-white shadow-[0_4px_14px_rgba(0,0,0,0.14)] transition-all duration-200 hover:bg-zinc-800 active:scale-[0.98] sm:text-base">
                  {tCommon('actions.continue')}
                </button>
              )}
            </div>
          </motion.footer>
        ) : null}
      </AnimatePresence>
    </div>
  );
};

export default BookingFlow;
