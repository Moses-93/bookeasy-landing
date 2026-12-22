'use client';

import { Briefcase, HandHeart, type LucideIcon, PenTool, Sparkles } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { ScrollReveal } from '@/components/ui';

type DirectionKey = 'beauty' | 'tattoo' | 'massage' | 'practice';

const DIRECTIONS: { id: DirectionKey; Icon: LucideIcon }[] = [
  { id: 'beauty', Icon: Sparkles },
  { id: 'tattoo', Icon: PenTool },
  { id: 'massage', Icon: HandHeart },
  { id: 'practice', Icon: Briefcase },
];

export const WhoIsItFor = () => {
  const t = useTranslations('landing.whoIsItFor');
  const heading = t('heading');
  const cleanHeading = heading.endsWith(':') ? heading.slice(0, -1) : heading;
  const subheadline = t('subheadline');

  return (
    <section className="mx-auto max-w-5xl scroll-mt-20 px-6 py-10 sm:py-14 lg:py-16">
      <ScrollReveal className="mb-8 flex flex-col items-center text-center md:mb-12">
        <p className="text-accent-foreground mb-3 font-mono text-[10px] font-semibold tracking-[0.2em] uppercase sm:text-xs">
          {t('eyebrow')}
        </p>
        <h2 className="font-display text-foreground mx-auto max-w-2xl text-center text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl">
          {cleanHeading}
        </h2>
        {subheadline ? (
          <p className="text-muted-foreground mx-auto mt-3 max-w-2xl text-center font-sans text-base leading-relaxed text-balance sm:mt-4 sm:text-lg">
            {subheadline}
          </p>
        ) : null}
      </ScrollReveal>

      <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
        {DIRECTIONS.map(({ id, Icon }, index) => (
          <ScrollReveal
            key={id}
            delay={index * 0.1}
            y={20}
            className="border-border bg-card/60 hover:border-input flex cursor-default flex-col rounded-2xl border p-6 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.05)] backdrop-blur-md transition-colors duration-300 select-none sm:p-7">
            <div className="bg-accent text-accent-foreground mb-4 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full">
              <Icon
                aria-hidden="true"
                className="text-accent-foreground h-6 w-6"
                strokeWidth={1.5}
              />
            </div>
            <h3 className="font-display text-foreground mb-2 text-lg font-semibold tracking-tight sm:text-xl">
              {t(`directions.${id}.label`)}
            </h3>
            <p className="text-muted-foreground font-sans text-sm leading-relaxed sm:text-base">
              {t(`directions.${id}.subtitle`)}
            </p>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};
