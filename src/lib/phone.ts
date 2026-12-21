import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { z } from 'zod';

export const phoneNumberSchema = z
  .string()
  .trim()
  .transform((val) => {
    const parsed = parsePhoneNumberFromString(val, { extract: false });
    return parsed?.isValid() ? parsed.number : null;
  })
  .pipe(z.e164({ error: 'validation.phoneInvalid' }));
