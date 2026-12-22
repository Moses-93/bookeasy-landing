import { describe, expect, it } from 'vitest';

import { createPhoneNumberSchema } from '../phone';

const phoneNumberSchema = createPhoneNumberSchema('UA');

describe('createPhoneNumberSchema', () => {
  it('normalizes valid international number to E.164', () => {
    const result = phoneNumberSchema.safeParse('+380 (99) 700-00-01');

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toBe('+380997000001');
    }
  });

  it('normalizes spaced international number to E.164', () => {
    const result = phoneNumberSchema.safeParse('+380 93 405 07 98');

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toBe('+380934050798');
    }
  });

  it('completes a local number with leading zero using default country', () => {
    const result = phoneNumberSchema.safeParse('099 123 45 67');

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toBe('+380991234567');
    }
  });

  it('completes a local number without leading zero using default country', () => {
    const result = phoneNumberSchema.safeParse('93 405 07 98');

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toBe('+380934050798');
    }
  });

  it('rejects numbers that do not match international numbering plans', () => {
    const result = phoneNumberSchema.safeParse('+99912345678');

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe('validation.phoneInvalid');
    }
  });

  it('preserves foreign country code pasted after default prefix', () => {
    const result = phoneNumberSchema.safeParse('+380+48 512 345 678');

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toBe('+48512345678');
    }
  });

  it('sanitizes duplicated default international number pasted after default prefix', () => {
    const result = phoneNumberSchema.safeParse('+380+380 93 405 07 98');

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toBe('+380934050798');
    }
  });

  it('sanitizes pasted local number after default prefix', () => {
    const result = phoneNumberSchema.safeParse('+380099 123 45 67');

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toBe('+380991234567');
    }
  });

  it('sanitizes pasted foreign number without plus after default prefix', () => {
    const result = phoneNumberSchema.safeParse('+38048 512 345 678');

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toBe('+48512345678');
    }
  });

  it('strips invisible directional characters from pasted numbers', () => {
    const result = phoneNumberSchema.safeParse('+380\u202A+38 (099) 123-45-67\u202C');

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toBe('+380991234567');
    }
  });
});
