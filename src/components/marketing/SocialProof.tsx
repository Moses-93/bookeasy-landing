'use client';

import { CalendarCheck, Timer, UserPlus } from 'lucide-react';

import { MARKETING_COPY } from '@/components/marketing/copy';
import { AnimatedNumber, ScrollReveal } from '@/components/ui';

const ICONS = [CalendarCheck, UserPlus, Timer];

export function SocialProof() {
  const { socialProof } = MARKETING_COPY;

  return (
    <section className="w-full py-8 sm:py-16">
      <div className="mx-auto max-w-5xl px-6">
        <ul
          role="list"
          className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-3 sm:gap-6">
          {socialProof.metrics.map((metric, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <li key={index}>
                <ScrollReveal
                  as="div"
                  delay={index * 0.15}
                  y={20}
                  className="flex flex-row items-center rounded-2xl border border-rose-100/40 bg-white/60 p-5 text-left shadow-[0_4px_24px_-8px_rgba(0,0,0,0.05)] backdrop-blur-md transition-colors duration-300 hover:border-rose-200 sm:flex-col sm:justify-center sm:p-8 sm:text-center">
                  <div className="mr-4 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-rose-50 text-[#8F5E66] sm:mr-0 sm:mb-5 sm:h-14 sm:w-14">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="font-display mb-1 bg-gradient-to-r from-[#2C050C] to-[#8F5E66] bg-clip-text text-3xl font-semibold tracking-tight text-transparent tabular-nums sm:mb-3 sm:text-5xl md:text-6xl">
                      <AnimatedNumber value={metric.value} delay={index * 0.15 + 0.2} />
                      {metric.suffix}
                    </div>
                    <div className="text-[11px] font-medium tracking-wider text-balance text-[#5A3D42] uppercase sm:text-base">
                      {metric.label}
                    </div>
                  </div>
                </ScrollReveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
