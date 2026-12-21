import 'server-only';

import type { Locale } from './config';
import type ukMessages from '../../messages/uk.json';

export type Messages = typeof ukMessages;

const messageLoaders: Record<Locale, () => Promise<Messages>> = {
  uk: () => import('../../messages/uk.json').then((m) => m.default),
  en: () => import('../../messages/en.json').then((m) => m.default),
};

export async function getAllMessages(locale: Locale): Promise<Messages> {
  return messageLoaders[locale]();
}
