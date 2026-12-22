'use client';

import React, { useState } from 'react';

import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  parseISO,
  startOfMonth,
  startOfWeek,
  subMonths,
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

import { getDateFnsLocale, type Locale } from '@/i18n/config';

interface CustomCalendarProps {
  value: string | null; // "yyyy-MM-dd"
  onChange: (date: string) => void;
  availableDates: string[];
  className?: string;
  compact?: boolean;
}

const CustomCalendar: React.FC<CustomCalendarProps> = ({
  value,
  onChange,
  availableDates,
  className = '',
  compact = true,
}) => {
  const locale = useLocale() as Locale;
  const t = useTranslations('booking.calendar');
  const weekdays = t.raw('weekdays') as string[];
  const dateFnsLocale = getDateFnsLocale(locale);
  const [currentMonth, setCurrentMonth] = useState(() => {
    const initialIso = value || availableDates[0];
    return parseISO(initialIso);
  });

  const onDateClick = (day: Date) => {
    onChange(format(day, 'yyyy-MM-dd'));
  };

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });
  const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });

  const selectedDate = value ? parseISO(value) : null;

  const navBtnClass = compact
    ? 'p-1.5 rounded-lg hover:bg-muted transition-colors'
    : 'p-1.5 rounded-full border border-border bg-card text-muted-foreground hover:border-input hover:bg-muted hover:text-foreground transition-colors';

  const titleClass = compact
    ? 'text-sm font-semibold uppercase tracking-wide text-foreground'
    : 'text-sm font-semibold capitalize tracking-wide text-foreground sm:text-base';

  const weekdayClass = compact
    ? 'text-center text-[10px] text-muted-foreground font-semibold py-1'
    : 'text-center text-[10px] sm:text-xs text-muted-foreground font-semibold py-1 uppercase tracking-wider';

  const gridGapClass = compact ? 'gap-1' : 'gap-1 sm:gap-1.5';

  return (
    <div className={`${compact ? 'w-[288px] sm:w-[320px]' : 'w-full'} ${className}`}>
      {/* Month Header */}
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
          className={navBtnClass}>
          <ChevronLeft size={compact ? 18 : 16} />
        </button>
        <span className={titleClass}>
          {format(currentMonth, 'LLLL yyyy', { locale: dateFnsLocale })}
        </span>
        <button
          type="button"
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          className={navBtnClass}>
          <ChevronRight size={compact ? 18 : 16} />
        </button>
      </div>

      {/* Week Days */}
      <div className={`mb-2 grid grid-cols-7 text-center ${compact ? '' : 'gap-1'}`}>
        {weekdays.map((day) => (
          <div key={day} className={weekdayClass}>
            {day}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className={`grid grid-cols-7 ${gridGapClass}`}>
        {calendarDays.map((day) => {
          const isSelected = selectedDate && isSameDay(day, selectedDate);
          const current = isSameMonth(day, monthStart);
          const dateKey = format(day, 'yyyy-MM-dd');
          const isAvailable = availableDates.includes(dateKey);

          let buttonSizeClass = '';
          let buttonStateClass = '';

          if (compact) {
            buttonSizeClass = 'h-9 w-9 sm:h-10 sm:w-10 rounded-lg text-sm';
            if (isSelected) {
              buttonStateClass = 'bg-primary text-primary-foreground';
            } else if (current && isAvailable) {
              buttonStateClass = 'text-foreground hover:bg-muted';
            } else if (current) {
              buttonStateClass = 'text-muted-foreground/40 cursor-not-allowed';
            } else {
              buttonStateClass = 'text-muted-foreground/20';
            }
          } else {
            buttonSizeClass =
              'flex h-9 w-full items-center justify-center rounded-xl text-sm sm:h-12';
            if (isSelected) {
              buttonStateClass =
                'bg-primary text-primary-foreground shadow-md border border-primary';
            } else if (current && isAvailable) {
              buttonStateClass =
                'text-foreground bg-card border border-border hover:border-input hover:bg-muted shadow-sm';
            } else if (current) {
              buttonStateClass =
                'text-muted-foreground/40 bg-muted border border-border/50 cursor-not-allowed';
            } else {
              buttonStateClass = 'text-muted-foreground/20 pointer-events-none opacity-0';
            }
          }

          return (
            <button
              key={day.toISOString()}
              type="button"
              disabled={!current || !isAvailable}
              onClick={() => onDateClick(day)}
              className={`${buttonSizeClass} ${buttonStateClass} font-semibold transition-all active:scale-95`}>
              {format(day, 'd')}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CustomCalendar;
