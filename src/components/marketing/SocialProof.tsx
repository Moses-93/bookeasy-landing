'use client';

import { CalendarCheck, Timer, UserPlus } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { AnimatedNumber, ScrollReveal } from '@/components/ui';

const METRICS = [
  { key: 'bookingsWeekly', value: 4000, suffix: '+', Icon: CalendarCheck },
  { key: 'newMastersDaily', value: 15, suffix: '+', Icon: UserPlus },
  { key: 'savedHoursMonthly', value: 15, suffix: '+', Icon: Timer },
] as const;

export function SocialProof() {
  const t = useTranslations('landing.socialProof');

  return (
    <section className="w-full py-8 sm:py-16">
      <div className="mx-auto max-w-5xl px-6">
        <ul
          role="list"
          className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-3 sm:gap-6">
          {METRICS.map(({ key, value, suffix, Icon }, index) => (
            <li key={key}>
              <ScrollReveal
                as="div"
                delay={index * 0.15}
                y={20}
                className="border-border bg-card/60 hover:border-input flex flex-row items-center rounded-2xl border p-5 text-left shadow-[0_4px_24px_-8px_rgba(0,0,0,0.05)] backdrop-blur-md transition-colors duration-300 sm:flex-col sm:justify-center sm:p-8 sm:text-center">
                <div className="bg-accent text-accent-foreground mr-4 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full sm:mr-0 sm:mb-5 sm:h-14 sm:w-14">
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="font-display from-foreground to-accent-foreground mb-1 bg-gradient-to-r bg-clip-text text-3xl font-semibold tracking-tight text-transparent tabular-nums sm:mb-3 sm:text-5xl md:text-6xl">
                    <AnimatedNumber value={value} delay={index * 0.15 + 0.2} />
                    {suffix}
                  </div>
                  <div className="text-muted-foreground text-[11px] font-medium tracking-wider text-balance uppercase sm:text-base">
                    {t(key)}
                  </div>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
