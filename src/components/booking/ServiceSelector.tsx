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
              className={`group focus-visible:ring-ring/30 relative flex cursor-pointer flex-col gap-2.5 rounded-[22px] p-3.5 text-left transition-all duration-200 select-none focus-visible:ring-2 focus-visible:outline-none sm:rounded-[24px] sm:p-5 md:h-full ${
                isSelected
                  ? 'border-primary bg-muted/40 ring-primary/5 border shadow-sm ring-1'
                  : 'border-border bg-card hover:border-input border shadow-sm hover:shadow-md'
              }`}>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <h4
                    className={`text-[16px] font-semibold tracking-tight break-words transition-colors duration-200 ${
                      isSelected ? 'text-primary' : 'text-foreground'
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
                      className="text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring/30 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none">
                      <Info size={15} />
                    </button>
                  ) : null}
                </div>

                {hasDescription ? (
                  <p className="text-muted-foreground mt-1 line-clamp-1 text-[13px] leading-relaxed break-words">
                    {service.description}
                  </p>
                ) : null}
              </div>

              <div className="mt-1 flex w-full items-end gap-2.5 sm:mt-3 sm:gap-3 md:mt-auto">
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                    isSelected
                      ? 'border-primary/10 bg-primary/5 text-primary'
                      : 'border-border bg-muted text-muted-foreground'
                  }`}>
                  <Clock size={12} />{' '}
                  {t('minutesShort', { minutes: getDurationMinutes(service.duration) })}
                </span>
                <span
                  className={`ml-auto block text-right text-[18px] font-semibold tracking-tight whitespace-nowrap tabular-nums transition-colors duration-200 ${
                    isSelected ? 'text-primary' : 'text-foreground'
                  }`}>
                  {formatPrice(service.price, service.currency)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {visibleServices.length === 0 ? (
        <div className="border-border bg-card/60 text-muted-foreground rounded-[24px] border px-6 py-10 text-center text-sm shadow-sm backdrop-blur-md">
          {t('empty')}
        </div>
      ) : null}

      <ServiceDetailModal service={activeInfoService} onClose={() => setActiveInfoService(null)} />
    </div>
  );
};

export default ServiceSelector;
