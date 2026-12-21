import { format } from 'date-fns';

/**
 * Parse ISO 8601 duration to total minutes.
 *
 * @example getDurationMinutes("PT1H30M") → 90
 */
export const getDurationMinutes = (iso8601: string): number => {
  const match = iso8601.match(/^PT(?:(\d+)H)?(?:(\d+)M)?$/);
  if (!match) return 0;

  const hours = match[1] ? parseInt(match[1], 10) : 0;
  const minutes = match[2] ? parseInt(match[2], 10) : 0;
  return hours * 60 + minutes;
};

/**
 * Format date/time to HH:mm string.
 *
 * @example formatTime("2025-03-15T14:30:00Z") → "14:30"
 */
export const formatTime = (value: string | Date): string => {
  const date = typeof value === 'string' ? new Date(value) : value;
  return format(date, 'HH:mm');
};

/**
 * Parse decimal string to number.
 */
export const parseDecimalString = (value: string): number | null => {
  const parsed = parseFloat(value);
  return isNaN(parsed) ? null : parsed;
};
