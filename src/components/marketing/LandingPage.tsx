'use client';

import { useEffect, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { HeartHandshake, Menu, ShieldBan, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

import { FAQ, PremiumPlan, SocialProof, WhoIsItFor } from '@/components/marketing';
import { AppStoreBadge, Brand, Footer, ScrollReveal } from '@/components/ui';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import type { Locale } from '@/i18n/config';

const BENEFIT_ITEMS = [
  {
    key: 'schedule',
    image: '/day-calendar.png',
    additionalImages: ['/online-section.png'],
  },
  {
    key: 'clients',
    image: '/booking-details.png',
    additionalImages: ['/client-summary.png'],
  },
  {
    key: 'booking',
    image: '/master-storefront.png',
    additionalImages: ['/master-schedule.png', '/master-services.png'],
  },
  {
    key: 'finances',
    image: '/analytics.png',
    additionalImages: ['/master-expenses.png'],
  },
  { key: 'blacklist' },
  { key: 'migration' },
] as const;

const HOW_IT_WORKS_KEYS = ['register', 'configure', 'share', 'accept'] as const;

const LandingPage = () => {
  const locale = useLocale() as Locale;
  const t = useTranslations('landing');
  const tCommon = useTranslations('common');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="bg-background text-foreground min-h-screen transition-colors duration-300">
      <nav
        aria-label="Main Navigation"
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ease-out ${
          isScrolled || isMobileMenuOpen
            ? 'border-border bg-background/90 border-b shadow-sm backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}>
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Brand to="/" />

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher
              activeLocale={locale}
              href="/"
              ariaLabel={tCommon('languageSwitcher.ariaLabel')}
            />
            <Link
              href="/login"
              className="text-muted-foreground hover:text-foreground hidden px-3 py-1.5 text-sm md:block">
              {tCommon('nav.login')}
            </Link>
            <Link
              href="/register"
              className="bg-primary text-primary-foreground hover:bg-primary/90 hidden rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-300 sm:block">
              {tCommon('nav.try')}
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-foreground hover:bg-accent/60 rounded-lg p-2 md:hidden"
              aria-label={isMobileMenuOpen ? tCommon('nav.closeMenu') : tCommon('nav.openMenu')}>
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen ? (
          <div className="border-border bg-background space-y-2 border-t p-3 md:hidden">
            <Link
              href="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:bg-accent/60 block w-full rounded-lg px-3 py-2 text-left">
              {tCommon('nav.login')}
            </Link>
            <Link
              href="/register"
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-primary text-primary-foreground block w-full rounded-lg px-3 py-2 text-left">
              {tCommon('nav.try')}
            </Link>
          </div>
        ) : null}
      </nav>

      <main>
        <section
          id="hero"
          className="from-accent to-background relative flex flex-col items-center overflow-hidden bg-gradient-to-b pt-28 pb-16 sm:pt-36 sm:pb-24">
          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
            <ScrollReveal
              as="p"
              trigger="mount"
              y={15}
              delay={0.1}
              className="text-accent-foreground mb-4 font-mono text-[10px] font-semibold tracking-[0.2em] uppercase sm:mb-6 sm:text-xs">
              {t('eyebrow')}
            </ScrollReveal>
            <ScrollReveal
              as="h1"
              trigger="mount"
              y={20}
              delay={0.2}
              className="font-display text-foreground max-w-4xl text-center text-4xl leading-[1.05] font-semibold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
              {t.rich('hero', {
                italic: (chunks) => (
                  <>
                    <br className="hidden sm:block" />
                    <span className="font-display text-foreground font-medium italic">
                      {chunks}
                    </span>
                  </>
                ),
              })}
            </ScrollReveal>
            <ScrollReveal
              as="p"
              trigger="mount"
              y={20}
              delay={0.3}
              className="text-muted-foreground mx-auto mt-6 max-w-2xl font-sans text-base leading-relaxed sm:mt-8 sm:text-lg md:text-xl">
              {t('subheadline')}
            </ScrollReveal>

            <ScrollReveal
              as="div"
              trigger="mount"
              y={20}
              delay={0.4}
              className="mt-10 flex w-full flex-col items-center sm:mt-12 sm:flex-row sm:flex-wrap sm:justify-center">
              <Link
                href="/register"
                className="bg-primary text-primary-foreground hover:bg-primary/90 order-1 flex h-12 w-full items-center justify-center gap-3 rounded-xl px-8 text-base font-semibold shadow-sm transition-all duration-300 hover:shadow-md sm:w-auto">
                {t('primaryCta')}
                <span className="text-xl font-light">→</span>
              </Link>
              <p className="text-accent-foreground order-2 mt-3.5 flex items-center justify-center gap-2 font-sans text-xs sm:order-3 sm:mt-4 sm:basis-full sm:text-sm">
                <span>{t('heroTrialFree')}</span>
                <span className="text-accent-foreground/40">•</span>
                <span>{t('heroNoCard')}</span>
              </p>
              <div className="order-3 mt-6 flex items-center sm:order-2 sm:mt-0 sm:ml-3">
                <AppStoreBadge surface="light" size="lg" />
              </div>
            </ScrollReveal>
          </div>
        </section>

        <SocialProof />

        <section
          id="benefits"
          className="mx-auto max-w-6xl scroll-mt-20 px-6 py-8 sm:py-10 lg:py-12">
          <ScrollReveal className="mb-8 text-center md:mb-12">
            <p className="text-accent-foreground mb-3 font-mono text-[10px] font-semibold tracking-[0.2em] uppercase sm:text-xs">
              {t('benefits.eyebrow')}
            </p>
            <h2 className="font-display text-foreground mx-auto mb-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              {t('benefits.hero')}
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
            {BENEFIT_ITEMS.map((item, index) => {
              const title = t(`benefits.items.${item.key}.title`);
              const text = t(`benefits.items.${item.key}.text`);
              const imageAlt = 'image' in item ? t(`benefits.items.${item.key}.imageAlt`) : title;

              const CONTENT_PADDING = 'p-8 sm:p-12 md:p-16 lg:p-24';
              const BG_CLASSES = [
                'bg-gradient-to-br from-blue-50/80 to-sky-50/50 border border-blue-100/50',
                'bg-gradient-to-bl from-violet-50/80 to-purple-50/50 border border-violet-100/50',
                'bg-gradient-to-tr from-emerald-50/80 to-teal-50/50 border border-emerald-100/50',
                'bg-gradient-to-tl from-amber-50/80 to-orange-50/50 border border-amber-100/50',
                'bg-gradient-to-br from-muted to-muted/50 border border-border',
                'bg-gradient-to-tr from-rose-50/80 to-pink-50/50 border border-rose-100/50',
              ];
              const CARD_HEIGHTS = [
                'min-h-[350px] md:min-h-[600px] lg:min-h-[700px]',
                'min-h-[350px] md:min-h-[500px] lg:min-h-[600px]',
                'min-h-[350px] md:min-h-[550px] lg:min-h-[600px]',
                'min-h-[350px] md:min-h-[600px] lg:min-h-[700px]',
                'h-full',
                'h-full',
              ];
              const IMAGE_CONTAINER_HEIGHTS = [
                'min-h-[350px]',
                'min-h-[320px]',
                'min-h-[250px]',
                'min-h-[350px]',
                '',
                '',
              ];

              const isTextOnly = index === 4 || index === 5;
              const isReversed = index % 2 !== 0 && !isTextOnly;
              const colSpan = isTextOnly ? 'md:col-span-6' : 'md:col-span-12';
              const layoutClass = isTextOnly
                ? 'flex-col'
                : `flex-col ${isReversed ? 'md:flex-row-reverse' : 'md:flex-row'} md:items-stretch`;
              const textContainerWidth = isTextOnly ? 'w-full' : 'md:w-5/12 lg:w-1/2';
              const textContainerClass = `${CONTENT_PADDING} ${textContainerWidth} relative z-30 flex flex-col justify-center`;
              const imageContainerClass = `relative w-full ${IMAGE_CONTAINER_HEIGHTS[index]} md:h-auto md:absolute ${isReversed ? 'md:left-0' : 'md:right-0'} md:top-0 md:bottom-0 md:w-7/12 lg:w-1/2 mt-8 md:mt-0`;
              const wrapperAlignment = isTextOnly
                ? ''
                : isReversed
                  ? 'md:justify-start md:pl-16 lg:pl-24'
                  : 'md:justify-end md:pr-16 lg:pr-24';
              const IMAGE_WRAPPER_CLASS = `absolute inset-0 w-full h-full pointer-events-none flex items-end justify-center ${wrapperAlignment} pb-0`;

              return (
                <ScrollReveal
                  key={item.key}
                  y={30}
                  className={`group relative flex overflow-hidden rounded-[32px] ${colSpan} ${CARD_HEIGHTS[index]} ${BG_CLASSES[index]} ${layoutClass}`}>
                  <div className={`relative z-20 ${textContainerClass}`}>
                    {index === 4 && <ShieldBan className="mb-6 h-10 w-10 text-rose-400" />}
                    {index === 5 && <HeartHandshake className="mb-6 h-10 w-10 text-rose-500" />}
                    <h3 className="text-foreground text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
                      {title}
                    </h3>
                    <p className="text-muted-foreground mt-4 text-base leading-relaxed break-words sm:text-lg md:mt-6 md:text-xl md:leading-loose">
                      {text}
                    </p>
                  </div>

                  {'image' in item && (index === 0 || index === 3) ? (
                    <div className={imageContainerClass}>
                      <div className={IMAGE_WRAPPER_CLASS}>
                        <div className="relative h-[320px] w-[300px] sm:h-[350px] sm:w-[350px] md:h-[500px] md:w-[480px] lg:h-[700px] lg:w-[700px]">
                          <div className="absolute top-[-25%] left-[5%] z-10 aspect-[1/2] w-[50%] transition-transform duration-700 group-hover:-translate-y-4 md:top-[-15%] md:left-[10%]">
                            <Image
                              preload={true}
                              src={item.additionalImages[0]}
                              alt={imageAlt}
                              fill
                              className="object-contain object-top opacity-95"
                              quality={100}
                              sizes="(max-width: 768px) 100vw, 50vw"
                            />
                          </div>
                          <div className="absolute top-[0%] right-[0%] z-20 aspect-[1/2] w-[60%] transition-transform duration-700 group-hover:-translate-y-4 md:top-[5%] md:right-[5%] md:w-[55%]">
                            <Image
                              preload={true}
                              src={item.image}
                              alt={imageAlt}
                              fill
                              className="object-contain object-top"
                              quality={100}
                              sizes="(max-width: 768px) 100vw, 50vw"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : 'image' in item && index === 1 ? (
                    <div className={imageContainerClass}>
                      <div className={IMAGE_WRAPPER_CLASS}>
                        <div className="relative h-[300px] w-[320px] sm:h-[350px] sm:w-[400px] md:h-[450px] md:w-[500px] lg:h-[650px] lg:w-[700px]">
                          <div className="absolute top-[-25%] right-[2%] z-10 aspect-[1/2] w-[45%] rotate-[5deg] transition-transform duration-700 group-hover:translate-x-4 group-hover:-translate-y-4 group-hover:rotate-[8deg] md:top-[-15%] md:right-[8%] md:w-[40%]">
                            <Image
                              preload={true}
                              src={item.additionalImages[0]}
                              alt={imageAlt}
                              fill
                              className="object-contain object-top opacity-90"
                              quality={100}
                              sizes="(max-width: 768px) 100vw, 50vw"
                            />
                          </div>
                          <div className="absolute top-[-10%] left-0 z-20 aspect-[1/2] w-[65%] -rotate-[3deg] transition-transform duration-700 group-hover:-translate-x-4 group-hover:-translate-y-4 group-hover:-rotate-[5deg] md:top-[0%] md:left-[5%] md:w-[52%]">
                            <Image
                              preload={true}
                              src={item.image}
                              alt={imageAlt}
                              fill
                              className="object-contain object-top"
                              quality={100}
                              sizes="(max-width: 768px) 100vw, 50vw"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : 'image' in item && index === 2 ? (
                    <div className={imageContainerClass}>
                      <div className={IMAGE_WRAPPER_CLASS}>
                        <div className="relative h-[300px] w-[300px] sm:h-[350px] sm:w-[350px] md:h-[450px] md:w-[450px] lg:h-[550px] lg:w-[550px]">
                          <div className="absolute top-[10%] right-[5%] z-10 aspect-[3/4] w-[45%] rotate-[8deg] transition-transform duration-700 group-hover:translate-x-6 group-hover:-translate-y-4 group-hover:rotate-[12deg] md:top-[10%] md:right-[0%] md:w-[48%]">
                            <Image
                              preload={true}
                              src={item.additionalImages[0]}
                              alt={imageAlt}
                              fill
                              className="object-contain object-top"
                              quality={100}
                              sizes="(max-width: 768px) 50vw, 40vw"
                            />
                          </div>
                          <div className="absolute top-[45%] left-[0%] z-20 aspect-[4/3] w-[50%] -rotate-[6deg] transition-transform duration-700 group-hover:-translate-x-6 group-hover:translate-y-2 group-hover:-rotate-[10deg] md:top-[45%] md:left-[0%] md:w-[55%]">
                            <Image
                              preload={true}
                              src={item.additionalImages[1] ?? item.additionalImages[0]}
                              alt={imageAlt}
                              fill
                              className="object-contain object-top"
                              quality={100}
                              sizes="(max-width: 768px) 50vw, 40vw"
                            />
                          </div>
                          <div className="absolute top-[0%] left-[25%] z-30 aspect-[1/2] w-[50%] rotate-0 transition-transform duration-700 group-hover:-translate-y-4 md:top-[0%] md:left-[22%] md:w-[58%]">
                            <Image
                              preload={true}
                              src={item.image}
                              alt={imageAlt}
                              fill
                              className="object-contain object-top"
                              quality={100}
                              sizes="(max-width: 768px) 70vw, 60vw"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        <section
          id="how-it-works"
          className="mx-auto max-w-6xl scroll-mt-20 px-6 py-8 sm:py-10 lg:py-12">
          <ScrollReveal className="mb-8 text-center md:mb-12">
            <p className="text-accent-foreground mb-3 font-mono text-[10px] font-semibold tracking-[0.2em] uppercase sm:text-xs">
              {t('howItWorks.eyebrow')}
            </p>
            <h2 className="font-display text-foreground mx-auto mb-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              {t('howItWorks.hero')}
            </h2>
          </ScrollReveal>

          <div className="pl-2 lg:hidden">
            <div className="space-y-0">
              {HOW_IT_WORKS_KEYS.map((key, index) => {
                const stepNumber = String(index + 1).padStart(2, '0');
                const isFirst = index === 0;
                const isLast = index === HOW_IT_WORKS_KEYS.length - 1;
                return (
                  <div key={key} className="relative flex items-start gap-4 sm:gap-5">
                    {isFirst ? (
                      <div className="bg-border absolute top-5 bottom-0 left-[19px] z-0 w-[1.5px]" />
                    ) : null}
                    {!isFirst && !isLast && (
                      <div className="bg-border absolute top-0 bottom-0 left-[19px] z-0 w-[1.5px]" />
                    )}
                    {isLast ? (
                      <div className="bg-border absolute top-0 left-[19px] z-0 h-5 w-[1.5px]" />
                    ) : null}

                    <div className="flex flex-shrink-0 flex-col items-center">
                      <div className="bg-primary text-primary-foreground relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold shadow-sm">
                        {stepNumber}
                      </div>
                    </div>
                    <div className={`pt-1 ${isLast ? 'pb-0' : 'pb-6 sm:pb-8'}`}>
                      <h3 className="text-foreground text-base leading-tight font-semibold sm:text-lg">
                        {t(`howItWorks.steps.${key}.title`)}
                      </h3>
                      <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed break-words sm:text-base">
                        {t(`howItWorks.steps.${key}.text`)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="bg-border absolute top-5 left-[20px] z-0 h-[1.5px] w-[75%]" />

            <div className="grid grid-cols-4 gap-8">
              {HOW_IT_WORKS_KEYS.map((key, index) => {
                const stepNumber = String(index + 1).padStart(2, '0');
                return (
                  <ScrollReveal key={key} className="relative z-10 flex flex-col items-start">
                    <div className="bg-primary text-primary-foreground mb-4 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-sm font-semibold shadow-sm">
                      {stepNumber}
                    </div>
                    <div>
                      <h3 className="text-foreground mb-2 text-lg font-semibold tracking-tight">
                        {t(`howItWorks.steps.${key}.title`)}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed break-words">
                        {t(`howItWorks.steps.${key}.text`)}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        <WhoIsItFor />

        <section
          id="pricing"
          className="border-border bg-card w-full scroll-mt-20 border-t py-8 sm:py-10 lg:py-12">
          <div className="mx-auto max-w-5xl px-6">
            <ScrollReveal className="mb-6 text-center sm:mb-10 md:mb-16">
              <p className="text-accent-foreground mb-3 font-mono text-[10px] font-semibold tracking-[0.2em] uppercase sm:text-xs">
                {t('pricingEyebrow')}
              </p>
              <h2 className="font-display text-foreground mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                {t('pricingTitle')}
              </h2>
              <p className="text-muted-foreground mx-auto mt-3 max-w-2xl font-sans text-base leading-relaxed sm:mt-4 sm:text-lg md:text-xl">
                {t('pricingSubheadline')}
              </p>
            </ScrollReveal>
            <PremiumPlan />
          </div>
        </section>

        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
