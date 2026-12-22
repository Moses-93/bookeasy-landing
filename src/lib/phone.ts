import {
  type CountryCode,
  getCountryCallingCode,
  isValidPhoneNumber,
  parseIncompletePhoneNumber,
  parsePhoneNumberFromString,
} from 'libphonenumber-js';
import { z } from 'zod';

const VALIDATION_MESSAGE = 'validation.phoneInvalid';

function normalizePhoneCandidate(raw: string, defaultCountry?: CountryCode): string {
  const direct = parsePhoneNumberFromString(raw, defaultCountry);
  if (direct?.isValid()) {
    return direct.number;
  }

  const digits = parseIncompletePhoneNumber(raw);
  if (digits && !digits.startsWith('+')) {
    const intl = parsePhoneNumberFromString(`+${digits}`);
    if (intl?.isValid()) {
      return intl.number;
    }
  }

  return digits;
}

export function createPhoneNumberSchema(defaultCountry?: CountryCode) {
  const defaultPrefix = defaultCountry ? `+${getCountryCallingCode(defaultCountry)}` : '';

  return z
    .string()
    .trim()
    .transform((val) => {
      const direct = parsePhoneNumberFromString(val, defaultCountry);
      if (direct?.isValid()) {
        return direct.number;
      }

      if (defaultPrefix && val.startsWith(defaultPrefix)) {
        const fromStripped = normalizePhoneCandidate(
          val.slice(defaultPrefix.length),
          defaultCountry
        );
        if (isValidPhoneNumber(fromStripped)) {
          return fromStripped;
        }
      }

      return normalizePhoneCandidate(val, defaultCountry);
    })
    .pipe(z.e164({ error: VALIDATION_MESSAGE }))
    .refine((val) => isValidPhoneNumber(val), { error: VALIDATION_MESSAGE });
}

export const phoneNumberSchema = createPhoneNumberSchema();
