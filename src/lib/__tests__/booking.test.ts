import { describe, expect, it } from 'vitest';

import { canCancelBooking, type CancellableBookingInput } from '../booking';

const baseBooking: CancellableBookingInput = {
  status: 'active',
  allowBookingCancellation: true,
  startTime: '2026-06-10T10:00:00Z',
};

describe('canCancelBooking', () => {
  it('returns true for an active future booking with cancellation allowed', () => {
    const now = new Date('2026-06-10T09:59:59Z');
    expect(canCancelBooking(baseBooking, now)).toBe(true);
  });

  it('returns true for a pending future booking with cancellation allowed', () => {
    const now = new Date('2026-06-10T08:00:00Z');
    expect(canCancelBooking({ ...baseBooking, status: 'pending' }, now)).toBe(true);
  });

  it('returns false when allowBookingCancellation is false', () => {
    const now = new Date('2026-06-10T08:00:00Z');
    expect(canCancelBooking({ ...baseBooking, allowBookingCancellation: false }, now)).toBe(false);
  });

  it('returns false for cancelled or completed bookings', () => {
    const now = new Date('2026-06-10T08:00:00Z');
    expect(canCancelBooking({ ...baseBooking, status: 'cancelled' }, now)).toBe(false);
    expect(canCancelBooking({ ...baseBooking, status: 'completed' }, now)).toBe(false);
  });

  it('returns false at or after the appointment start time', () => {
    expect(canCancelBooking(baseBooking, new Date('2026-06-10T10:00:00Z'))).toBe(false);
    expect(canCancelBooking(baseBooking, new Date('2026-06-10T10:00:01Z'))).toBe(false);
  });

  it('returns false when startTime or now is invalid', () => {
    expect(canCancelBooking({ ...baseBooking, startTime: 'not-a-date' }, new Date())).toBe(false);
    expect(canCancelBooking(baseBooking, new Date('invalid'))).toBe(false);
  });
});
