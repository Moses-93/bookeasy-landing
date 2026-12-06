'use client';

import { useState } from 'react';

import Link from 'next/link';

import { Check } from 'lucide-react';

import { parseDecimalString } from '@/lib/formatters';
import { PRICING_PLANS } from '@/lib/pricing';

function formatAmount(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

function isYearlyDuration(duration?: string): boolean {
  if (!duration) return false;
  return duration.toUpperCase().includes('Y');
}

function getMonthsText(count: number): string {
  const rem10 = count % 10;
  const rem100 = count % 100;
  if (rem100 >= 11 && rem100 <= 14) return 'місяців';
  if (rem10 === 1) return 'місяць';
  if (rem10 >= 2 && rem10 <= 4) return 'місяці';
  return 'місяців';
}

export function PremiumPlan() {
  const [billingCycle, setBillingCycle] = useState<'month' | 'year'>('month');
  const publicPlans = PRICING_PLANS;

  const hasMonthlyPlans = publicPlans.some((plan) => !isYearlyDuration(plan.duration));
  const hasYearlyPlans = publicPlans.some((plan) => isYearlyDuration(plan.duration));
  const showToggle = hasMonthlyPlans && hasYearlyPlans;

  const filteredPlans = publicPlans.filter((plan) =>
    billingCycle === 'year' ? isYearlyDuration(plan.duration) : !isYearlyDuration(plan.duration)
  );

  return (
    <div className="mx-auto w-full max-w-4xl space-y-4 sm:space-y-6">
      {showToggle ? (
        <div className="mb-2 flex justify-center sm:mb-4">
          <div className="inline-flex items-center rounded-full bg-[#f3f4f6] p-1">
            <button
              onClick={() => setBillingCycle('month')}
              className={`rounded-full px-6 py-2 text-sm font-semibold transition-all duration-200 ${
                billingCycle === 'month'
                  ? 'bg-white text-[#121212] shadow-[0_2px_8px_-2px_rgba(0,0,0,0.08)]'
                  : 'text-[#4b5563] hover:text-[#121212]'
              }`}>
              Місяць
            </button>
            <button
              onClick={() => setBillingCycle('year')}
              className={`rounded-full px-6 py-2 text-sm font-semibold transition-all duration-200 ${
                billingCycle === 'year'
                  ? 'bg-white text-[#121212] shadow-[0_2px_8px_-2px_rgba(0,0,0,0.08)]'
                  : 'text-[#4b5563] hover:text-[#121212]'
              }`}>
              Рік
            </button>
          </div>
        </div>
      ) : null}

      {filteredPlans.map((plan) => {
        const currencyLabel = plan.currency === 'UAH' ? '₴' : plan.currency;
        const oldPrice = plan.old_price ?? null;
        const hasOldPrice = oldPrice !== null && oldPrice !== plan.price;
        const current = parseDecimalString(plan.price);
        const old = hasOldPrice ? parseDecimalString(oldPrice) : null;
        const hasDiscount = old !== null && current !== null && old > 0 && current < old;
        const discountPercent = hasDiscount ? Math.round(((old - current) / old) * 100) : null;
        const savings = hasDiscount ? old - current : null;
        const isYearly = isYearlyDuration(plan.duration);
        const freeMonths =
          savings !== null && old !== null && old > 0 ? Math.round((savings / old) * 12) : null;

        return (
          <div
            key={plan.id}
            className="flex w-full flex-col overflow-hidden rounded-[32px] border border-[#e7e7e7] bg-[#ffffff] shadow-[0_8px_40px_-12px_rgba(0,0,0,0.08)] md:flex-row">
            <div className="flex w-full flex-col items-center justify-center border-b border-[#e7e7e7] px-5 pt-7 pb-6 text-center sm:px-6 sm:pt-8 sm:pb-8 md:w-5/12 md:border-r md:border-b-0 md:px-8 md:pt-12 md:pb-10">
              {hasDiscount ? (
                isYearly && freeMonths !== null && freeMonths > 0 ? (
                  <div className="mb-3 inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[10px] font-bold tracking-wider text-amber-800 uppercase sm:mb-5 sm:text-xs">
                    {freeMonths} {getMonthsText(freeMonths)} безкоштовно
                  </div>
                ) : discountPercent !== null ? (
                  <div className="mb-3 inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[10px] font-bold tracking-wider text-emerald-700 uppercase sm:mb-5 sm:text-xs">
                    -{discountPercent}% для перших клієнтів
                  </div>
                ) : null
              ) : null}

              <h2 className="mb-3 text-3xl font-semibold tracking-tight text-[#121212] sm:mb-6 sm:text-4xl">
                {plan.title || 'Premium'}
              </h2>

              {hasOldPrice ? (
                <div className="mb-1 text-base font-medium text-[#4b5563]">
                  <span className="mr-2 text-[11px] tracking-wider text-[#6b7280] uppercase">
                    Було
                  </span>
                  <span className="line-through">
                    {oldPrice} {currencyLabel}/{isYearly ? 'рік' : 'міс'}
                  </span>
                </div>
              ) : null}

              <div className="my-1.5 flex items-center justify-center gap-2.5 sm:my-2 sm:gap-3">
                <span className="text-6xl leading-none font-light tracking-tighter text-[#121212] sm:text-7xl">
                  {plan.price}
                </span>
                <div className="mt-1.5 flex flex-col items-start justify-center gap-1 sm:mt-2 sm:gap-1.5">
                  <span className="text-lg leading-none font-medium text-[#121212] sm:text-xl">
                    {currencyLabel}
                  </span>
                  <span className="text-[10px] leading-none font-semibold tracking-widest text-[#4b5563] uppercase">
                    {isYearly ? 'щороку' : 'щомісяця'}
                  </span>
                </div>
              </div>

              {savings !== null && savings > 0 ? (
                <p className="mt-1 text-sm font-semibold text-emerald-700">
                  Економія {formatAmount(savings)} {currencyLabel}{' '}
                  {isYearly ? 'на рік' : 'щомісяця'}
                </p>
              ) : null}

              <Link
                href={`/register?plan_id=${plan.id}`}
                className="mt-5 flex w-full max-w-xs flex-col items-center justify-center gap-1 rounded-[12px] bg-[#121212] px-6 py-3.5 text-center font-semibold tracking-wide text-[#ffffff] transition-all duration-[200ms] ease-in-out hover:bg-[#1f1f1f] focus:ring-2 focus:ring-[#121212] focus:ring-offset-2 focus:outline-none sm:mt-8 sm:py-4">
                <span>Спробувати безкоштовно</span>
              </Link>

              <p className="mt-3 text-center text-xs font-medium text-[#4b5563] sm:mt-4">
                Почніть 7-денний безкоштовний період. <br className="hidden md:block" />
                Скасуйте в будь-який момент.
              </p>
            </div>

            <div className="flex w-full flex-col justify-center bg-slate-50/50 p-5 sm:p-6 md:w-7/12 md:p-8">
              <ul className="space-y-4 sm:space-y-6 md:space-y-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 sm:gap-4">
                    <Check className="mt-0.5 h-6 w-6 shrink-0 stroke-[1.5] text-[#cfcfcf]" />
                    <div className="flex flex-col text-left">
                      <span className="mb-0.5 text-base font-semibold text-[#121212] sm:mb-1 sm:text-[17px]">
                        {feature.name}
                      </span>
                      {feature.description ? (
                        <span className="mt-0.5 text-[13px] leading-relaxed text-[#5a5a5a] sm:mt-1 sm:text-[14px]">
                          {feature.description}
                        </span>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
