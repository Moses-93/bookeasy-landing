'use client';

import React from 'react';

import { format, parseISO } from 'date-fns';
import { CalendarX, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

import CustomCalendar from '@/components/ui/CustomCalendar';
import type { IBookableTimeSlot } from '@/lib/types';

interface TimePickerProps {
  availableDates: string[];
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
  timeSlots: IBookableTimeSlot[];
  selectedSlot: IBookableTimeSlot | null;
  onSelectSlot: (slot: IBookableTimeSlot) => void;
  isSlotsLoading?: boolean;
}

const TimePicker: React.FC<TimePickerProps> = ({
  availableDates,
  selectedDate,
  onSelectDate,
  timeSlots,
  selectedSlot,
  onSelectSlot,
  isSlotsLoading = false,
}) => {
  const t = useTranslations('booking.calendar');

  if (availableDates.length === 0) {
    return (
      <div className="border-border bg-card/70 mx-auto max-w-xl rounded-3xl border p-6 text-center shadow-[0_8px_30px_rgba(0,0,0,0.04)] backdrop-blur-md sm:p-10">
        <div className="bg-muted text-muted-foreground mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl">
          <CalendarX className="h-7 w-7" />
        </div>
        <h3 className="text-foreground mb-2 text-lg font-bold sm:text-xl">
          {t('noAvailableDates')}
        </h3>
        <p className="text-muted-foreground text-[14px] leading-relaxed">
          {t('noAvailableDatesDescription')}
        </p>
      </div>
    );
  }

  const formatSlotTime = (slot: IBookableTimeSlot) => {
    const start = parseISO(slot.startTime);
    return format(start, 'HH:mm');
  };

  const selectedDateStr = selectedDate ? format(selectedDate, 'yyyy-MM-dd') : null;

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-6 md:flex-row md:items-start md:justify-center">
      {/* Inline Calendar Grid */}
      <div className="border-border bg-card/60 flex w-full max-w-md flex-col items-center gap-2 rounded-[24px] border p-4 shadow-[0_4px_24px_rgba(0,0,0,0.02)] backdrop-blur-md sm:p-5 md:max-w-lg">
        <CustomCalendar
          value={selectedDateStr}
          onChange={(dateStr) => onSelectDate(parseISO(dateStr))}
          availableDates={availableDates}
          className="w-full"
          compact={false}
        />
      </div>

      {/* Available Time Slots Grid */}
      <div className="w-full max-w-md flex-1 space-y-3 sm:space-y-4">
        <div className="border-border flex items-center justify-between border-b pb-2">
          <h4 className="text-muted-foreground text-[11px] font-semibold tracking-[0.2em] uppercase">
            {t('availableTime')}
          </h4>
          {isSlotsLoading ? (
            <div className="text-muted-foreground flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase">
              <Loader2 className="h-3 w-3 animate-spin" />
              {t('loadingSlots')}
            </div>
          ) : null}
        </div>

        {isSlotsLoading && timeSlots.length === 0 ? (
          <div className="border-border bg-card/60 flex h-32 items-center justify-center rounded-[24px] border shadow-[0_4px_24px_rgba(0,0,0,0.02)] backdrop-blur-md">
            <Loader2 className="text-muted-foreground/40 h-6 w-6 animate-spin" />
          </div>
        ) : timeSlots.length > 0 ? (
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {timeSlots.map((slot) => {
              const isSelected = selectedSlot?.startTime === slot.startTime;
              const slotTime = formatSlotTime(slot);

              return (
                <button
                  key={slot.startTime}
                  onClick={() => onSelectSlot(slot)}
                  className={`w-full rounded-full px-2 py-2 text-sm font-semibold transition-all active:scale-95 sm:px-4 sm:py-2.5 ${
                    isSelected
                      ? 'bg-primary text-primary-foreground shadow-[0_8px_20px_rgba(0,0,0,0.2)]'
                      : 'bg-card/60 text-foreground hover:bg-card shadow-sm hover:shadow-md'
                  }`}>
                  {slotTime}
                </button>
              );
            })}
          </div>
        ) : !selectedDate ? (
          <div className="border-border bg-card/60 rounded-[24px] border px-4 py-8 text-center shadow-[0_4px_24px_rgba(0,0,0,0.02)] backdrop-blur-md">
            <p className="text-muted-foreground text-sm font-medium">{t('selectDatePrompt')}</p>
          </div>
        ) : (
          <div className="border-border bg-card/60 rounded-[24px] border px-4 py-8 text-center shadow-[0_4px_24px_rgba(0,0,0,0.02)] backdrop-blur-md">
            <p className="text-muted-foreground text-sm font-medium">{t('noSlotsForDate')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TimePicker;
