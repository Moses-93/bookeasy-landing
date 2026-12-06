'use client';

import { useEffect, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { HeartHandshake, Menu, ShieldBan, X } from 'lucide-react';

import { FAQ, MARKETING_COPY, PremiumPlan, SocialProof, WhoIsItFor } from '@/components/marketing';
import { Brand, Footer, ScrollReveal } from '@/components/ui';

const JsonLd = ({ data }: { data: Record<string, unknown> }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
);

const LandingPage = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const copy = MARKETING_COPY;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      className="min-h-screen text-slate-900 transition-colors duration-300"
      style={{ backgroundColor: '#FFFBFB' }}>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              '@id': 'https://bookeasy.com.ua/#organization',
              name: 'BOOKEASY',
              legalName: 'ФОП Мойсеєнко Андрій Вікторович',
              alternateName: ['bookeasy', 'Book Easy', 'БукІзі'],
              brand: {
                '@type': 'Brand',
                name: 'BOOKEASY',
              },
              url: 'https://bookeasy.com.ua/',
              logo: {
                '@type': 'ImageObject',
                url: 'https://bookeasy.com.ua/bookeasy-logo-512.png',
              },
              description:
                'Застосунок для запису клієнтів та керування графіком. База клієнтів, історія візитів, аналітика, нагадування, онлайн-запис.',
              areaServed: {
                '@type': 'Country',
                name: 'Ukraine',
              },
              email: 'bookeasy.ua@gmail.com',
              sameAs: ['https://www.instagram.com/bookeasy.ua', 'https://t.me/BookEasyAppBot'],
              contactPoint: [
                {
                  '@type': 'ContactPoint',
                  contactType: 'customer support',
                  email: 'bookeasy.ua@gmail.com',
                  availableLanguage: ['uk'],
                },
              ],
            },
            {
              '@type': 'WebSite',
              '@id': 'https://bookeasy.com.ua/#website',
              url: 'https://bookeasy.com.ua/',
              name: 'BOOKEASY',
              publisher: {
                '@id': 'https://bookeasy.com.ua/#organization',
              },
              inLanguage: 'uk-UA',
            },
            {
              '@type': 'WebPage',
              '@id': 'https://bookeasy.com.ua/#webpage',
              url: 'https://bookeasy.com.ua/',
              name: 'Запис клієнтів та керування графіком — BOOKEASY',
              description:
                'Застосунок для запису клієнтів та керування графіком. База клієнтів, історія візитів, аналітика, нагадування, онлайн-запис.',
              isPartOf: {
                '@id': 'https://bookeasy.com.ua/#website',
              },
              about: {
                '@id': 'https://bookeasy.com.ua/#app',
              },
              publisher: {
                '@id': 'https://bookeasy.com.ua/#organization',
              },
              inLanguage: 'uk-UA',
            },
            {
              '@type': 'WebApplication',
              '@id': 'https://bookeasy.com.ua/#app',
              name: 'BOOKEASY',
              applicationCategory: 'BusinessApplication',
              applicationSubCategory: 'Appointment Scheduling Software',
              operatingSystem: 'All',
              url: 'https://bookeasy.com.ua',
              description:
                'Застосунок для запису клієнтів та керування графіком. База клієнтів, історія візитів, аналітика, нагадування, онлайн-запис.',
              image: 'https://bookeasy.com.ua/og-image.png',
              screenshot: [
                'https://bookeasy.com.ua/day-calendar.png',
                'https://bookeasy.com.ua/online-section.png',
                'https://bookeasy.com.ua/booking-details.png',
                'https://bookeasy.com.ua/client-summary.png',
                'https://bookeasy.com.ua/master-storefront.png',
                'https://bookeasy.com.ua/master-schedule.png',
                'https://bookeasy.com.ua/master-services.png',
                'https://bookeasy.com.ua/analytics.png',
                'https://bookeasy.com.ua/master-expenses.png',
              ],
              featureList: [
                'Онлайн-запис',
                'Календар і контроль графіка',
                'База клієнтів та історія візитів',
                'Нагадування клієнтам',
                'Облік прибутку',
                'Статистика заповненості графіка',
                'Облік доходів і витрат',
                'Чорний список клієнтів',
                'Портфоліо робіт',
                'Посилання для соцмереж',
              ],
              author: {
                '@id': 'https://bookeasy.com.ua/#organization',
              },
              publisher: {
                '@id': 'https://bookeasy.com.ua/#organization',
              },
              inLanguage: 'uk-UA',
              offers: {
                '@type': 'AggregateOffer',
                priceCurrency: 'UAH',
                lowPrice: '0',
                highPrice: '2250',
                offerCount: 3,
                offers: [
                  {
                    '@type': 'Offer',
                    name: 'Trial',
                    price: '0',
                    priceCurrency: 'UAH',
                  },
                  {
                    '@type': 'Offer',
                    name: 'Care',
                    price: '225',
                    priceCurrency: 'UAH',
                    priceSpecification: {
                      '@type': 'UnitPriceSpecification',
                      price: '225',
                      priceCurrency: 'UAH',
                      referenceQuantity: {
                        '@type': 'QuantitativeValue',
                        value: '1',
                        unitCode: 'MON',
                      },
                    },
                  },
                  {
                    '@type': 'Offer',
                    name: 'Care',
                    price: '2250',
                    priceCurrency: 'UAH',
                    priceSpecification: {
                      '@type': 'UnitPriceSpecification',
                      price: '2250',
                      priceCurrency: 'UAH',
                      referenceQuantity: {
                        '@type': 'QuantitativeValue',
                        value: '1',
                        unitCode: 'ANN',
                      },
                    },
                  },
                ],
              },
            },
            {
              '@type': 'WebPage',
              '@id': 'https://bookeasy.com.ua/terms',
              url: 'https://bookeasy.com.ua/terms',
              name: 'Умови використання — BOOKEASY',
              description: 'Умови використання сервісу BOOKEASY.',
              isPartOf: {
                '@id': 'https://bookeasy.com.ua/#website',
              },
              publisher: {
                '@id': 'https://bookeasy.com.ua/#organization',
              },
              inLanguage: 'uk-UA',
            },
            {
              '@type': 'WebPage',
              '@id': 'https://bookeasy.com.ua/privacy-policy',
              url: 'https://bookeasy.com.ua/privacy-policy',
              name: 'Політика конфіденційності — BOOKEASY',
              description: 'Політика конфіденційності сервісу BOOKEASY.',
              isPartOf: {
                '@id': 'https://bookeasy.com.ua/#website',
              },
              publisher: {
                '@id': 'https://bookeasy.com.ua/#organization',
              },
              inLanguage: 'uk-UA',
            },
            {
              '@type': 'FAQPage',
              '@id': 'https://bookeasy.com.ua/#faq',
              isPartOf: {
                '@id': 'https://bookeasy.com.ua/#webpage',
              },
              mainEntity: copy.faq.items.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: item.answer,
                },
              })),
            },
          ],
        }}
      />
      <nav
        aria-label="Main Navigation"
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ease-out ${
          isScrolled || isMobileMenuOpen
            ? 'border-b border-rose-100/40 bg-[#FFFBFB]/90 shadow-sm backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}>
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Brand to="/" />

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="hidden px-3 py-1.5 text-sm text-slate-600 hover:text-[#2C050C] md:block">
              Увійти
            </Link>
            <Link
              href="/register"
              className="hidden rounded-xl bg-[#2B030A] px-4 py-2 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#1C0105] sm:block">
              Спробувати
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-lg p-2 hover:bg-rose-50/40 md:hidden"
              aria-label={isMobileMenuOpen ? 'Закрити меню' : 'Відкрити меню'}>
              {isMobileMenuOpen ? (
                <X size={20} style={{ color: '#2C050C' }} />
              ) : (
                <Menu size={20} style={{ color: '#2C050C' }} />
              )}
            </button>
          </div>
        </div>

        {isMobileMenuOpen ? (
          <div className="space-y-2 border-t border-rose-100/40 bg-[#FFFBFB] p-3 md:hidden">
            <Link
              href="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full rounded-lg px-3 py-2 text-left hover:bg-rose-50/40">
              Увійти
            </Link>
            <Link
              href="/register"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full rounded-lg bg-[#2B030A] px-3 py-2 text-left text-white">
              Спробувати
            </Link>
          </div>
        ) : null}
      </nav>

      <main>
        <section
          id="hero"
          className="relative flex flex-col items-center overflow-hidden bg-[linear-gradient(180deg,#FAF4F2_0%,#EAD0C9_50%,#FFFBFB_100%)] pt-28 pb-16 sm:pt-36 sm:pb-24 md:bg-[linear-gradient(180deg,#FAF4F2_0%,#F5E3DE_70%,#FFFBFB_100%)]">
          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
            <ScrollReveal
              as="p"
              trigger="mount"
              y={15}
              delay={0.1}
              className="mb-4 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#8F5E66] uppercase sm:mb-6 sm:text-xs">
              {copy.landing.eyebrow}
            </ScrollReveal>
            <ScrollReveal
              as="h1"
              trigger="mount"
              y={20}
              delay={0.2}
              className="font-display max-w-4xl text-center text-4xl leading-[1.05] font-semibold tracking-tight text-[#2C050C] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
              Інструмент, що <br className="hidden sm:block" />
              <span className="font-display font-medium text-[#2C050C] italic">
                дбає про майстра.
              </span>
            </ScrollReveal>
            <ScrollReveal
              as="p"
              trigger="mount"
              y={20}
              delay={0.3}
              className="mx-auto mt-6 max-w-2xl font-sans text-base leading-relaxed text-[#5A3D42] sm:mt-8 sm:text-lg md:text-xl">
              {copy.landing.subheadline}
            </ScrollReveal>

            <ScrollReveal
              as="div"
              trigger="mount"
              y={20}
              delay={0.4}
              className="mt-10 flex w-full flex-col items-center gap-4 sm:mt-12">
              <Link
                href="/register"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#2B030A] px-10 py-4 text-base font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#1C0105] hover:shadow-md sm:w-auto">
                {copy.landing.primaryCta}
                <span className="text-xl font-light">→</span>
              </Link>
              <p className="mt-2 flex items-center gap-2 font-mono text-[10px] tracking-wider text-[#A17078] uppercase sm:text-xs">
                <span>7 днів безкоштовно</span>
                <span className="text-rose-300/60">•</span>
                <span>Без кредитних карток</span>
              </p>
            </ScrollReveal>
          </div>
        </section>

        <SocialProof />

        <section
          id="benefits"
          className="mx-auto max-w-6xl scroll-mt-20 px-6 py-8 sm:py-10 lg:py-12">
          <ScrollReveal className="mb-8 text-center md:mb-12">
            <p className="mb-3 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#8F5E66] uppercase sm:text-xs">
              {copy.benefits.eyebrow}
            </p>
            <h2 className="font-display mx-auto mb-4 max-w-2xl text-3xl font-semibold tracking-tight text-[#2C050C] sm:text-4xl md:text-5xl">
              {copy.benefits.hero}
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
            {copy.benefits.highlights.map((item, index) => {
              const CONTENT_PADDING = 'p-8 sm:p-12 md:p-16 lg:p-24';
              const BG_CLASSES = [
                'bg-gradient-to-br from-blue-50/80 to-sky-50/50 border border-blue-100/50',
                'bg-gradient-to-bl from-violet-50/80 to-purple-50/50 border border-violet-100/50',
                'bg-gradient-to-tr from-emerald-50/80 to-teal-50/50 border border-emerald-100/50',
                'bg-gradient-to-tl from-amber-50/80 to-orange-50/50 border border-amber-100/50',
                'bg-gradient-to-br from-slate-50 to-slate-100/50 border border-slate-200/50',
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

              const isTextOnly = index === 4 || index === 5;
              const isReversed = index % 2 !== 0 && !isTextOnly;
              const colSpan = isTextOnly ? 'md:col-span-6' : 'md:col-span-12';
              const minHeight = CARD_HEIGHTS[index];
              const bgClass = BG_CLASSES[index];
              const textClass = 'text-[#2C050C]';
              const descClass = 'text-[#5A3D42]';
              const layoutClass = isTextOnly
                ? 'flex-col'
                : `flex-col ${isReversed ? 'md:flex-row-reverse' : 'md:flex-row'} md:items-stretch`;

              const textContainerWidth = isTextOnly ? 'w-full' : 'md:w-5/12 lg:w-1/2';
              const textContainerClass = `${CONTENT_PADDING} ${textContainerWidth} relative z-30 flex flex-col justify-center`;

              const IMAGE_CONTAINER_HEIGHTS = [
                'min-h-[350px]',
                'min-h-[320px]',
                'min-h-[250px]',
                'min-h-[350px]',
                '',
                '',
              ];
              const imageContainerClass = `relative w-full ${IMAGE_CONTAINER_HEIGHTS[index]} md:h-auto md:absolute ${isReversed ? 'md:left-0' : 'md:right-0'} md:top-0 md:bottom-0 md:w-7/12 lg:w-1/2 mt-8 md:mt-0`;
              const wrapperAlignment = isTextOnly
                ? ''
                : isReversed
                  ? 'md:justify-start md:pl-16 lg:pl-24'
                  : 'md:justify-end md:pr-16 lg:pr-24';
              const IMAGE_WRAPPER_CLASS = `absolute inset-0 w-full h-full pointer-events-none flex items-end justify-center ${wrapperAlignment} pb-0`;

              return (
                <ScrollReveal
                  key={item.title}
                  y={30}
                  className={`group relative flex overflow-hidden rounded-[32px] ${colSpan} ${minHeight} ${bgClass} ${layoutClass}`}>
                  <div className={`relative z-20 ${textContainerClass}`}>
                    {index === 4 && <ShieldBan className="mb-6 h-10 w-10 text-rose-400" />}
                    {index === 5 && <HeartHandshake className="mb-6 h-10 w-10 text-rose-500" />}
                    <h3
                      className={`text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl ${textClass}`}>
                      {item.title}
                    </h3>
                    <p
                      className={`mt-4 text-base leading-relaxed break-words sm:text-lg md:mt-6 md:text-xl md:leading-loose ${descClass}`}>
                      {item.text}
                    </p>
                  </div>

                  {index === 0 || index === 3 ? (
                    <div className={imageContainerClass}>
                      <div className={IMAGE_WRAPPER_CLASS}>
                        <div className="relative h-[320px] w-[300px] sm:h-[350px] sm:w-[350px] md:h-[500px] md:w-[480px] lg:h-[700px] lg:w-[700px]">
                          <div className="absolute top-[-25%] left-[5%] z-10 aspect-[1/2] w-[50%] transition-transform duration-700 group-hover:-translate-y-4 md:top-[-15%] md:left-[10%]">
                            <Image
                              priority={true}
                              src={item.additionalImages?.[0] as string}
                              alt={item.imageAlt || item.title}
                              fill
                              className="object-contain object-top opacity-95"
                              quality={100}
                              sizes="(max-width: 768px) 100vw, 50vw"
                            />
                          </div>

                          <div className="absolute top-[0%] right-[0%] z-20 aspect-[1/2] w-[60%] transition-transform duration-700 group-hover:-translate-y-4 md:top-[5%] md:right-[5%] md:w-[55%]">
                            <Image
                              priority={true}
                              src={item.image as string}
                              alt={item.imageAlt || item.title}
                              fill
                              className="object-contain object-top"
                              quality={100}
                              sizes="(max-width: 768px) 100vw, 50vw"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : index === 1 ? (
                    <div className={imageContainerClass}>
                      <div className={IMAGE_WRAPPER_CLASS}>
                        <div className="relative h-[300px] w-[320px] sm:h-[350px] sm:w-[400px] md:h-[450px] md:w-[500px] lg:h-[650px] lg:w-[700px]">
                          <div className="absolute top-[-25%] right-[2%] z-10 aspect-[1/2] w-[45%] rotate-[5deg] transition-transform duration-700 group-hover:translate-x-4 group-hover:-translate-y-4 group-hover:rotate-[8deg] md:top-[-15%] md:right-[8%] md:w-[40%]">
                            <Image
                              priority={true}
                              src={item.additionalImages?.[0] as string}
                              alt={item.imageAlt || item.title}
                              fill
                              className="object-contain object-top opacity-90"
                              quality={100}
                              sizes="(max-width: 768px) 100vw, 50vw"
                            />
                          </div>
                          <div className="absolute top-[-10%] left-0 z-20 aspect-[1/2] w-[65%] -rotate-[3deg] transition-transform duration-700 group-hover:-translate-x-4 group-hover:-translate-y-4 group-hover:-rotate-[5deg] md:top-[0%] md:left-[5%] md:w-[52%]">
                            <Image
                              priority={true}
                              src={item.image as string}
                              alt={item.imageAlt || item.title}
                              fill
                              className="object-contain object-top"
                              quality={100}
                              sizes="(max-width: 768px) 100vw, 50vw"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : index === 2 ? (
                    <div className={imageContainerClass}>
                      <div className={IMAGE_WRAPPER_CLASS}>
                        <div className="relative h-[300px] w-[300px] sm:h-[350px] sm:w-[350px] md:h-[450px] md:w-[450px] lg:h-[550px] lg:w-[550px]">
                          <div className="absolute top-[10%] right-[5%] z-10 aspect-[3/4] w-[45%] rotate-[8deg] transition-transform duration-700 group-hover:translate-x-6 group-hover:-translate-y-4 group-hover:rotate-[12deg] md:top-[10%] md:right-[0%] md:w-[48%]">
                            <Image
                              priority={true}
                              src={item.additionalImages?.[0] as string}
                              alt={item.imageAlt || item.title}
                              fill
                              className="object-contain object-top"
                              quality={100}
                              sizes="(max-width: 768px) 50vw, 40vw"
                            />
                          </div>

                          <div className="absolute top-[45%] left-[0%] z-20 aspect-[4/3] w-[50%] -rotate-[6deg] transition-transform duration-700 group-hover:-translate-x-6 group-hover:translate-y-2 group-hover:-rotate-[10deg] md:top-[45%] md:left-[0%] md:w-[55%]">
                            <Image
                              priority={true}
                              src={item.additionalImages?.[1] as string}
                              alt={item.imageAlt || item.title}
                              fill
                              className="object-contain object-top"
                              quality={100}
                              sizes="(max-width: 768px) 50vw, 40vw"
                            />
                          </div>

                          <div className="absolute top-[0%] left-[25%] z-30 aspect-[1/2] w-[50%] rotate-0 transition-transform duration-700 group-hover:-translate-y-4 md:top-[0%] md:left-[22%] md:w-[58%]">
                            <Image
                              priority={true}
                              src={item.image as string}
                              alt={item.imageAlt || item.title}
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
            <p className="mb-3 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#8F5E66] uppercase sm:text-xs">
              {copy.howItWorks.eyebrow}
            </p>
            <h2 className="font-display mx-auto mb-4 max-w-2xl text-3xl font-semibold tracking-tight text-[#2C050C] sm:text-4xl md:text-5xl">
              {copy.howItWorks.hero}
            </h2>
          </ScrollReveal>

          <div className="pl-2 lg:hidden">
            <div className="space-y-0">
              {copy.howItWorks.steps.map((item, index) => {
                const stepNumber = String(index + 1).padStart(2, '0');
                const isFirst = index === 0;
                const isLast = index === copy.howItWorks.steps.length - 1;
                return (
                  <div key={item.title} className="relative flex items-start gap-4 sm:gap-5">
                    {isFirst ? (
                      <div className="absolute top-5 bottom-0 left-[19px] z-0 w-[1.5px] bg-rose-100/50" />
                    ) : null}
                    {!isFirst && !isLast && (
                      <div className="absolute top-0 bottom-0 left-[19px] z-0 w-[1.5px] bg-rose-100/50" />
                    )}
                    {isLast ? (
                      <div className="absolute top-0 left-[19px] z-0 h-5 w-[1.5px] bg-rose-100/50" />
                    ) : null}

                    <div className="flex flex-shrink-0 flex-col items-center">
                      <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#2B030A] text-sm font-semibold text-white shadow-sm">
                        {stepNumber}
                      </div>
                    </div>
                    <div className={`pt-1 ${isLast ? 'pb-0' : 'pb-6 sm:pb-8'}`}>
                      <h3 className="text-base leading-tight font-semibold text-[#2C050C] sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed break-words text-[#5A3D42] sm:text-base">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute top-5 left-[20px] z-0 h-[1.5px] w-[75%] bg-rose-100/50" />

            <div className="grid grid-cols-4 gap-8">
              {copy.howItWorks.steps.map((item, index) => {
                const stepNumber = String(index + 1).padStart(2, '0');
                return (
                  <ScrollReveal
                    key={item.title}
                    className="relative z-10 flex flex-col items-start">
                    <div className="mb-4 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#2B030A] text-sm font-semibold text-white shadow-sm">
                      {stepNumber}
                    </div>
                    <div>
                      <h3 className="mb-2 text-lg font-semibold tracking-tight text-[#2C050C]">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed break-words text-[#5A3D42]">
                        {item.text}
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
          className="w-full scroll-mt-20 border-t border-rose-100/30 bg-white py-8 sm:py-10 lg:py-12">
          <div className="mx-auto max-w-5xl px-6">
            <ScrollReveal className="mb-6 text-center sm:mb-10 md:mb-16">
              <p className="mb-3 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#8F5E66] uppercase sm:text-xs">
                вартість підписки
              </p>
              <h2 className="font-display mx-auto max-w-2xl text-3xl font-bold tracking-tight text-[#2C050C] sm:text-4xl md:text-5xl">
                {copy.landing.pricingTitle}
              </h2>
              <p className="mx-auto mt-3 max-w-2xl font-sans text-base leading-relaxed text-[#5A3D42] sm:mt-4 sm:text-lg md:text-xl">
                {copy.landing.pricingSubheadline}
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
