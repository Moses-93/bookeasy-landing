import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { z } from 'zod';

const PHONE_INVALID_MESSAGE = 'Невірний номер телефону';

export const phoneNumberSchema = z
  .string()
  .trim()
  .transform((val) => {
    const parsed = parsePhoneNumberFromString(val, { extract: false });
    return parsed?.isValid() ? parsed.number : null;
  })
  .pipe(z.e164({ error: PHONE_INVALID_MESSAGE }));
