import { z } from 'zod';

const INSTAGRAM_USERNAME_REGEX = /^[a-zA-Z0-9._]{1,30}$/;
const TELEGRAM_USERNAME_REGEX = /^[a-zA-Z0-9_]{5,32}$/;

const INSTAGRAM_REQUIRED_MESSAGE = 'Вкажіть Instagram';
const INSTAGRAM_INVALID_MESSAGE = 'Невірний Instagram — введіть username або посилання';
const TELEGRAM_REQUIRED_MESSAGE = 'Вкажіть Telegram';
const TELEGRAM_INVALID_MESSAGE = 'Невірний Telegram — введіть username або посилання';

const instagramPrefixes = [
  'https://instagram.com/',
  'https://www.instagram.com/',
  'http://instagram.com/',
  'http://www.instagram.com/',
  'instagram.com/',
  'www.instagram.com/',
  '@',
  '',
] as const;

const telegramPrefixes = [
  'https://t.me/',
  'https://telegram.me/',
  'http://t.me/',
  'http://telegram.me/',
  't.me/',
  'telegram.me/',
  '@',
  '',
] as const;

const normalizeHandleInput = (val: unknown): unknown => {
  if (val === null || val === undefined) return null;
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed) return null;
    return trimmed.replace(/\/?\?.*$/, '').replace(/\/$/, '');
  }
  return val;
};

export const instagramUsernameSchema = z.preprocess(
  normalizeHandleInput,
  z
    .templateLiteral([z.enum(instagramPrefixes), z.string().regex(INSTAGRAM_USERNAME_REGEX)], {
      error: INSTAGRAM_INVALID_MESSAGE,
    })
    .transform((val) => val.replace(/^(?:https?:\/\/)?(?:www\.)?instagram\.com\/?|^@/, ''))
    .nullable()
    .optional()
);

export const telegramUsernameSchema = z.preprocess(
  normalizeHandleInput,
  z
    .templateLiteral([z.enum(telegramPrefixes), z.string().regex(TELEGRAM_USERNAME_REGEX)], {
      error: TELEGRAM_INVALID_MESSAGE,
    })
    .transform((val) => val.replace(/^(?:https?:\/\/)?(?:www\.)?(?:t\.me|telegram\.me)\/?|^@/, ''))
    .nullable()
    .optional()
);

export const requiredInstagramUsernameSchema = instagramUsernameSchema.refine(
  (v): v is string => Boolean(v),
  { error: INSTAGRAM_REQUIRED_MESSAGE }
);

export const requiredTelegramUsernameSchema = telegramUsernameSchema.refine(
  (v): v is string => Boolean(v),
  { error: TELEGRAM_REQUIRED_MESSAGE }
);
