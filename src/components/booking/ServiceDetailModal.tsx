'use client';

import React, { useEffect } from 'react';

import { AnimatePresence, motion } from 'framer-motion';
import { Clock, X } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { useFormatPrice } from '@/hooks/useFormatPrice';
import { getDurationMinutes } from '@/lib/formatters';
import type { IService } from '@/lib/types';

interface ServiceDetailModalProps {
  service: IService | null;
  onClose: () => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({ service, onClose }) => {
  const formatPrice = useFormatPrice();
  const t = useTranslations('booking.services');
  const tCommon = useTranslations('common.actions');
  useEffect(() => {
    if (!service) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service ? (
        <motion.div
          key="service-detail-modal-root"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div onClick={onClose} className="fixed inset-0 bg-black/60" aria-hidden="true" />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-detail-title"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{
              duration: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="border-border bg-card/95 relative z-10 flex max-h-[85vh] w-full max-w-lg flex-col rounded-[32px] border p-6 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15),0_0_0_1px_rgba(0,0,0,0.04)] backdrop-blur-xl sm:rounded-[36px] sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1 space-y-2.5">
                <h3
                  id="service-detail-title"
                  className="text-foreground text-[17px] leading-snug font-semibold tracking-tight break-words sm:text-[18px]">
                  {service.title}
                </h3>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="border-border bg-muted/80 text-muted-foreground inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium">
                    <Clock size={13} className="text-muted-foreground" />
                    {t('minutesShort', { minutes: getDurationMinutes(service.duration) })}
                  </span>
                  <span className="bg-primary text-primary-foreground inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold tabular-nums">
                    {formatPrice(service.price, service.currency)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t('closeDetails')}
                className="bg-muted/80 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring/30 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all focus-visible:ring-2 focus-visible:outline-none active:scale-90">
                <X size={16} />
              </button>
            </div>

            {service.description ? (
              <p className="text-muted-foreground my-5 max-h-[50vh] overflow-y-auto pr-1 text-[15px] leading-[1.65] font-normal tracking-[-0.01em] break-words whitespace-pre-line">
                {service.description.trim()}
              </p>
            ) : null}

            <button
              type="button"
              onClick={onClose}
              className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring/30 flex h-13 w-full shrink-0 items-center justify-center rounded-[20px] py-3.5 text-[15px] font-semibold shadow-sm transition-all focus-visible:ring-2 focus-visible:outline-none active:scale-[0.97]">
              {tCommon('close')}
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default ServiceDetailModal;
