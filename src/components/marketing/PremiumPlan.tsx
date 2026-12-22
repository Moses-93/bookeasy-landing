'use client';

import { useState } from 'react';

import Link from 'next/link';

import { Check } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { parseDecimalString } from '@/lib/formatters';
import { PRICING_PLANS } from '@/lib/pricing';

function formatAmount(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

function isYearlyDuration(duration?: string): boolean {
  if (!duration) return false;
  return duration.toUpperCase().includes('Y');
}

export function PremiumPlan() {
  const t = useTranslations('pricing');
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
          <div className="bg-muted inline-flex items-center rounded-full p-1">
            <button
              onClick={() => setBillingCycle('month')}
              className={`rounded-full px-6 py-2 text-sm font-semibold transition-all duration-200 ${
                billingCycle === 'month'
                  ? 'bg-card text-foreground shadow-[0_2px_8px_-2px_rgba(0,0,0,0.08)]'
                  : 'text-muted-foreground hover:text-foreground'
              }`}>
              {t('monthly')}
            </button>
            <button
              onClick={() => setBillingCycle('year')}
              className={`rounded-full px-6 py-2 text-sm font-semibold transition-all duration-200 ${
                billingCycle === 'year'
                  ? 'bg-card text-foreground shadow-[0_2px_8px_-2px_rgba(0,0,0,0.08)]'
                  : 'text-muted-foreground hover:text-foreground'
              }`}>
              {t('yearly')}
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
            className="border-border bg-card flex w-full flex-col overflow-hidden rounded-[32px] border shadow-[0_8px_40px_-12px_rgba(0,0,0,0.08)] md:flex-row">
            <div className="border-border flex w-full flex-col items-center justify-center border-b px-5 pt-7 pb-6 text-center sm:px-6 sm:pt-8 sm:pb-8 md:w-5/12 md:border-r md:border-b-0 md:px-8 md:pt-12 md:pb-10">
              {hasDiscount ? (
                isYearly && freeMonths !== null && freeMonths > 0 ? (
                  <div className="border-warning/25 bg-warning/10 text-warning mb-3 inline-flex items-center rounded-full border px-3 py-1 text-[10px] font-bold tracking-wider uppercase sm:mb-5 sm:text-xs">
                    {t('freeMonthsBadge', { count: freeMonths })}
                  </div>
                ) : discountPercent !== null ? (
                  <div className="border-success/25 bg-success/10 text-success mb-3 inline-flex items-center rounded-full border px-3 py-1 text-[10px] font-bold tracking-wider uppercase sm:mb-5 sm:text-xs">
                    {t('discountBadge', { percent: discountPercent })}
                  </div>
                ) : null
              ) : null}

              <h2 className="text-foreground mb-3 text-3xl font-semibold tracking-tight sm:mb-6 sm:text-4xl">
                {plan.title || 'Premium'}
              </h2>

              {hasOldPrice ? (
                <div className="text-muted-foreground mb-1 text-base font-medium">
                  <span className="text-muted-foreground/80 mr-2 text-[11px] tracking-wider uppercase">
                    {t('wasPrice')}
                  </span>
                  <span className="line-through">
                    {oldPrice} {currencyLabel}/{isYearly ? t('perYear') : t('perMonth')}
                  </span>
                </div>
              ) : null}

              <div className="my-1.5 flex items-center justify-center gap-2.5 sm:my-2 sm:gap-3">
                <span className="text-foreground text-6xl leading-none font-light tracking-tighter sm:text-7xl">
                  {plan.price}
                </span>
                <div className="mt-1.5 flex flex-col items-start justify-center gap-1 sm:mt-2 sm:gap-1.5">
                  <span className="text-foreground text-lg leading-none font-medium sm:text-xl">
                    {currencyLabel}
                  </span>
                  <span className="text-muted-foreground text-[10px] leading-none font-semibold tracking-widest uppercase">
                    /{isYearly ? t('perYear') : t('perMonth')}
                  </span>
                </div>
              </div>

              {savings !== null && savings > 0 ? (
                <p className="text-success mt-1 text-sm font-semibold">
                  {isYearly
                    ? t('savingsYearly', { amount: `${formatAmount(savings)} ${currencyLabel}` })
                    : t('savingsMonthly', { amount: `${formatAmount(savings)} ${currencyLabel}` })}
                </p>
              ) : null}

              <Link
                href={`/register?plan_id=${plan.id}`}
                className="bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-ring mt-5 flex w-full max-w-xs flex-col items-center justify-center gap-1 rounded-xl px-6 py-3.5 text-center font-semibold tracking-wide transition-all duration-200 ease-in-out focus:ring-2 focus:ring-offset-2 focus:outline-none sm:mt-8 sm:py-4">
                <span>{t('cta')}</span>
              </Link>

              <p className="text-muted-foreground mt-3 text-center text-xs font-medium sm:mt-4">
                {t('trialNote')}
              </p>
            </div>

            <div className="bg-muted/50 flex w-full flex-col justify-center p-5 sm:p-6 md:w-7/12 md:p-8">
              <ul className="space-y-4 sm:space-y-6 md:space-y-8">
                {plan.featureKeys.map((featureKey) => (
                  <li key={featureKey} className="flex items-start gap-3 sm:gap-4">
                    <Check className="text-border mt-0.5 h-6 w-6 shrink-0 stroke-[1.5]" />
                    <div className="flex flex-col text-left">
                      <span className="text-foreground mb-0.5 text-base font-semibold sm:mb-1 sm:text-[17px]">
                        {t(`features.${featureKey}.name`)}
                      </span>
                      <span className="text-muted-foreground mt-0.5 text-[13px] leading-relaxed sm:mt-1 sm:text-[14px]">
                        {t(`features.${featureKey}.description`)}
                      </span>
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
