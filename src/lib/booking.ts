import { isBefore, isValid, parseISO } from 'date-fns';

import type { IPublicBooking } from './types';

export type CancellableBookingInput = Pick<
  IPublicBooking,
  'status' | 'allowBookingCancellation' | 'startTime'
>;

/**
 * Determines whether a public booking can currently be cancelled by the client.
 * Compares UTC instants directly: `booking.startTime` is ISO 8601 UTC from the backend.
 */
export function canCancelBooking(booking: CancellableBookingInput, now: Date): boolean {
  if (!booking.allowBookingCancellation) return false;
  if (booking.status !== 'active' && booking.status !== 'pending') return false;

  const startAt = parseISO(booking.startTime);
  if (!isValid(startAt) || !isValid(now)) return false;

  return isBefore(now, startAt);
}
