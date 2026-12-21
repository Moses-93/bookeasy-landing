'use client';

import { useFormatter } from 'next-intl';

import { type Currency, CURRENCY_METADATA } from '@/lib/types';

export function useFormatPrice() {
  const format = useFormatter();

  return (value: string, currency: Currency = 'UAH'): string => {
    const num = Number(value);
    const symbol = CURRENCY_METADATA[currency].symbol;
    const amount = format.number(Number.isFinite(num) ? num : 0, {
      minimumFractionDigits: Number.isInteger(num) ? 0 : 2,
      maximumFractionDigits: 2,
    });
    return `${amount} ${symbol}`;
  };
}
