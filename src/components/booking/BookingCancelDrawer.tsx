'use client';

import React from 'react';

import { Drawer } from '@base-ui/react/drawer';
import { AlertCircle, CalendarX2, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { useRouter } from '@/i18n/navigation';
import { cancelPublicBooking, ConflictError, ValidationError } from '@/lib/api';

interface BookingCancelDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  bookingPublicId: string;
  onCancelled: () => void;
}

export const BookingCancelDrawer: React.FC<BookingCancelDrawerProps> = ({
  open,
  onOpenChange,
  bookingPublicId,
  onCancelled,
}) => {
  const router = useRouter();
  const t = useTranslations('booking.cancel');

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const handleOpenChange = (nextOpen: boolean) => {
    if (isSubmitting && !nextOpen) return;
    setErrorMessage(null);
    onOpenChange(nextOpen);
  };

  const handleConfirmCancel = async () => {
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      await cancelPublicBooking(bookingPublicId);
      onCancelled();
    } catch (error) {
      if (error instanceof ConflictError) {
        setErrorMessage(t('errors.disabled'));
        router.refresh();
      } else if (error instanceof ValidationError) {
        setErrorMessage(t('errors.notCancellable'));
        router.refresh();
      } else {
        setErrorMessage(t('errors.generic'));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Drawer.Root
      open={open}
      onOpenChange={handleOpenChange}
      swipeDirection="down"
      disablePointerDismissal={isSubmitting}>
      <Drawer.Portal>
        <Drawer.Backdrop
          data-surface="storefront"
          className="fixed inset-0 z-50 bg-black opacity-[calc(var(--backdrop-opacity)*(1-var(--drawer-swipe-progress)))] transition-opacity duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] [--backdrop-opacity:0.45] data-ending-style:opacity-0 data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-starting-style:opacity-0 data-swiping:duration-0 supports-[-webkit-touch-callout:none]:absolute supports-[-webkit-touch-callout:none]:min-h-dvh"
        />

        <Drawer.Viewport
          data-surface="storefront"
          className="fixed inset-0 z-50 flex items-end justify-center sm:p-6">
          <Drawer.Popup className="bg-card text-foreground border-border relative -mb-[3rem] max-h-[calc(80%+3rem)] w-full max-w-md [transform:translateY(var(--drawer-swipe-movement-y))] touch-auto overflow-y-auto overscroll-contain rounded-t-[28px] border-t px-5 pt-3 pb-[calc(max(1.5rem,env(safe-area-inset-bottom,0px))+3rem)] shadow-[0_-12px_40px_rgba(0,0,0,0.12)] transition-transform duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] outline-none data-ending-style:[transform:translateY(calc(100%-3rem+2px))] data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-starting-style:[transform:translateY(calc(100%-3rem+2px))] data-swiping:select-none supports-[-webkit-touch-callout:none]:max-h-[calc(80vh+3rem)] motion-reduce:transition-opacity motion-reduce:data-ending-style:[transform:translateY(0)] motion-reduce:data-ending-style:opacity-0 motion-reduce:data-starting-style:[transform:translateY(0)] motion-reduce:data-starting-style:opacity-0 sm:mb-0 sm:rounded-[28px] sm:border sm:p-6 sm:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.18)]">
            <div
              className="bg-border mx-auto mb-5 h-1.5 w-10 rounded-full sm:hidden"
              aria-hidden="true"
            />

            <Drawer.Content>
              <div className="flex flex-col items-center text-center">
                <div className="bg-destructive-soft text-destructive flex h-12 w-12 items-center justify-center rounded-2xl">
                  <CalendarX2 className="h-6 w-6" strokeWidth={1.8} />
                </div>

                <Drawer.Title className="text-foreground mt-4 text-[18px] leading-snug font-semibold tracking-[-0.02em]">
                  {t('sheetTitle')}
                </Drawer.Title>

                <Drawer.Description className="text-muted-foreground mt-1.5 max-w-xs text-sm leading-relaxed">
                  {t('sheetDescription')}
                </Drawer.Description>
              </div>

              {errorMessage ? (
                <div
                  role="alert"
                  className="border-destructive/20 bg-destructive-soft/70 text-destructive mt-4 flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              ) : null}

              <div className="mt-6 grid grid-cols-2 gap-2.5">
                <Drawer.Close
                  disabled={isSubmitting}
                  className="bg-muted text-foreground hover:bg-muted/80 focus-visible:ring-ring/30 flex h-12 w-full items-center justify-center rounded-2xl text-[15px] font-semibold transition-all focus-visible:ring-2 focus-visible:outline-none active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100">
                  {t('keepAction')}
                </Drawer.Close>

                <button
                  type="button"
                  onClick={handleConfirmCancel}
                  disabled={isSubmitting}
                  className="bg-destructive-soft text-destructive hover:bg-destructive-soft/80 focus-visible:ring-destructive/30 flex h-12 w-full items-center justify-center gap-2 rounded-2xl text-[15px] font-semibold transition-all focus-visible:ring-2 focus-visible:outline-none active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100">
                  {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : t('confirmAction')}
                </button>
              </div>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
};

export default BookingCancelDrawer;
