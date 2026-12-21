'use client';

import React, { useState } from 'react';

import { Clock, Info } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { useFormatPrice } from '@/hooks/useFormatPrice';
import { getDurationMinutes } from '@/lib/formatters';
import type { IService } from '@/lib/types';

import { ServiceDetailModal } from './ServiceDetailModal';

interface ServiceSelectorProps {
  services: IService[];
  selectedServices: IService[];
  onToggleService: (service: IService) => void;
}

const ServiceSelector: React.FC<ServiceSelectorProps> = ({
  services,
  selectedServices,
  onToggleService,
}) => {
  const formatPrice = useFormatPrice();
  const t = useTranslations('booking.services');
  const [activeInfoService, setActiveInfoService] = useState<IService | null>(null);
  const visibleServices = services;

  return (
    <div className="space-y-3 sm:space-y-5">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {visibleServices.map((service) => {
          const isSelected = selectedServices.some((s) => s.id === service.id);
          const hasDescription = Boolean(service.description?.trim());

          return (
            <div
              key={service.id}
              role="checkbox"
              tabIndex={0}
              aria-checked={isSelected}
              onClick={(e) => {
                if (e.target === e.currentTarget || !(e.target as HTMLElement).closest('button')) {
                  onToggleService(service);
                }
              }}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) {
                  e.preventDefault();
                  onToggleService(service);
                }
              }}
              className={`group relative flex cursor-pointer flex-col gap-2.5 rounded-[22px] p-3.5 text-left transition-all duration-200 select-none focus-visible:ring-2 focus-visible:ring-zinc-950/30 focus-visible:outline-none sm:rounded-[24px] sm:p-5 md:h-full ${
                isSelected
                  ? 'border border-zinc-950 bg-zinc-50/40 shadow-sm ring-1 ring-zinc-950/5'
                  : 'border border-zinc-200 bg-white shadow-sm hover:border-zinc-300 hover:shadow-md'
              }`}>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <h4
                    className={`text-[16px] font-semibold tracking-tight break-words transition-colors duration-200 ${
                      isSelected ? 'text-zinc-950' : 'text-stone-800'
                    }`}>
                    {service.title}
                  </h4>
                  {hasDescription ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveInfoService(service);
                      }}
                      onKeyDown={(e) => {
                        e.stopPropagation();
                      }}
                      aria-label={`${t('details')}: ${service.title}`}
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-stone-400 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:ring-2 focus-visible:ring-zinc-950/30 focus-visible:outline-none">
                      <Info size={15} />
                    </button>
                  ) : null}
                </div>

                {hasDescription ? (
                  <p className="mt-1 line-clamp-1 text-[13px] leading-relaxed break-words text-stone-500">
                    {service.description}
                  </p>
                ) : null}
              </div>

              <div className="mt-1 flex w-full items-end gap-2.5 sm:mt-3 sm:gap-3 md:mt-auto">
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                    isSelected
                      ? 'border-zinc-950/10 bg-zinc-950/5 text-zinc-950'
                      : 'border-zinc-200 bg-zinc-50 text-stone-500'
                  }`}>
                  <Clock size={12} />{' '}
                  {t('minutesShort', { minutes: getDurationMinutes(service.duration) })}
                </span>
                <span
                  className={`ml-auto block text-right text-[18px] font-semibold tracking-tight whitespace-nowrap tabular-nums transition-colors duration-200 ${
                    isSelected ? 'text-zinc-950' : 'text-stone-800'
                  }`}>
                  {formatPrice(service.price, service.currency)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {visibleServices.length === 0 ? (
        <div className="rounded-[24px] border border-white/80 bg-white/60 px-6 py-10 text-center text-sm text-stone-500 shadow-sm backdrop-blur-md">
          {t('empty')}
        </div>
      ) : null}

      <ServiceDetailModal service={activeInfoService} onClose={() => setActiveInfoService(null)} />
    </div>
  );
};

export default ServiceSelector;
