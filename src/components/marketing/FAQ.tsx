'use client';

import { useState } from 'react';

import { useTranslations } from 'next-intl';

import { APP_STORE_URL } from '@/lib/app-store';

interface FaqItem {
  question: string;
  answer: string;
}

function renderFaqAnswer(answer: string) {
  const marker = 'App Store';
  const index = answer.indexOf(marker);
  if (index === -1) return answer;

  return (
    <>
      {answer.slice(0, index)}
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="text-foreground focus-visible:outline-ring rounded-sm underline underline-offset-4 transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2">
        {marker}
      </a>
      {answer.slice(index + marker.length)}
    </>
  );
}

export const FAQ = () => {
  const t = useTranslations('landing.faq');
  const items = t.raw('items') as FaqItem[];
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-8 sm:py-10 lg:py-12">
      <div className="mb-8 text-center md:mb-12">
        <p className="text-accent-foreground mb-3 font-mono text-[10px] font-semibold tracking-[0.2em] uppercase sm:text-xs">
          {t('eyebrow')}
        </p>
        <h2 className="font-display text-foreground mx-auto mb-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
          {t('hero')}
        </h2>
      </div>

      <div className="mx-auto max-w-3xl space-y-2.5">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={item.question}
              style={{ WebkitMaskImage: '-webkit-radial-gradient(white, black)' }}
              className={`bg-background overflow-hidden rounded-[20px] border transition-shadow duration-300 ease-out ${
                isOpen
                  ? 'border-foreground/15 shadow-[0_12px_24px_-10px_rgba(74,6,20,0.1)]'
                  : 'border-border shadow-[inset_0_2px_8px_rgba(74,6,20,0.04)] hover:-translate-y-px hover:shadow-[0_8px_16px_-8px_rgba(74,6,20,0.08)]'
              }`}>
              <button
                id={`faq-trigger-${index}`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
                onClick={() => toggle(index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left select-none">
                <span className="text-foreground text-sm leading-snug font-semibold tracking-tight sm:text-base">
                  {item.question}
                </span>
                <span
                  style={{
                    transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                    transition: 'transform 0.25s ease-out',
                  }}
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                    isOpen
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-accent text-accent-foreground'
                  }`}
                  aria-hidden="true">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round">
                    <line x1="5" y1="1" x2="5" y2="9" />
                    <line x1="1" y1="5" x2="9" y2="5" />
                  </svg>
                </span>
              </button>

              <div
                id={`faq-panel-${index}`}
                role="region"
                aria-labelledby={`faq-trigger-${index}`}
                style={{
                  display: 'grid',
                  gridTemplateRows: isOpen ? '1fr' : '0fr',
                  transition:
                    'grid-template-rows 0.3s cubic-bezier(0.04, 0.62, 0.23, 0.98), opacity 0.2s linear',
                  opacity: isOpen ? 1 : 0,
                  overflow: 'hidden',
                }}>
                <div style={{ minHeight: 0 }}>
                  <p className="text-muted-foreground px-6 pb-5 text-sm leading-relaxed sm:text-base">
                    {renderFaqAnswer(item.answer)}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FAQ;
