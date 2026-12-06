import { z } from 'zod';

import { phoneNumberSchema } from './phone';
import {
  instagramUsernameSchema,
  requiredInstagramUsernameSchema,
  requiredTelegramUsernameSchema,
  telegramUsernameSchema,
} from './social';

import type { components } from './api/schema';

type Schemas = components['schemas'];

export type Currency = Schemas['Currency'];

export const durationSchema = z.iso.duration();

export type IContact = Schemas['ContactSchema'];
export type IPhoto = Schemas['PhotoSchema'];
export type IPublicMasterProfile = Schemas['PublicMasterProfileSchema'];
export type IService = Schemas['ResponseServiceSchema'];
export type IServicePage = Schemas['PaginatedResponse_ResponseServiceSchema_'];
export type IBookableTimeSlot = Schemas['BookableTimeSlotSchema'];
export type IBookingStatus = Schemas['BookingStatus'];
export type IPublicBooking = Schemas['PublicBookingSchema'];
export type IBookingHistory = Schemas['BookingHistorySchema'];
export type FieldType = Schemas['FieldType'];
export type IFormField = Schemas['FormFieldSchema'];
export type IMasterCustomization = Schemas['MasterCustomizationSchema'];
export type ICreateBookingRequest = Schemas['CreateAnonymousBookingSchema'];
export type IBirthday = Schemas['BirthdaySchema'];

/** Presentation model of a booked service line (summary card). */
export type IBookedService = Pick<Schemas['BookedServiceSchema'], 'title' | 'price'>;

export interface CurrencyInfo {
  code: Currency;
  symbol: string;
  flag: string;
  label: string;
}

export const CURRENCY_METADATA: Record<Currency, CurrencyInfo> = {
  UAH: { code: 'UAH', symbol: '₴', flag: '🇺🇦', label: 'Гривня' },
  USD: { code: 'USD', symbol: '$', flag: '🇺🇸', label: 'Долар США' },
  EUR: { code: 'EUR', symbol: '€', flag: '🇪🇺', label: 'Євро' },
  PLN: { code: 'PLN', symbol: 'zł', flag: '🇵🇱', label: 'Злотий' },
};

export { phoneNumberSchema };

export const DEFAULT_FORM_FIELDS: IFormField[] = [
  { type: 'last_name', isVisible: true, isRequired: false, position: 0 },
  { type: 'instagram', isVisible: true, isRequired: false, position: 1 },
  { type: 'telegram', isVisible: true, isRequired: false, position: 2 },
  { type: 'comment', isVisible: false, isRequired: false, position: 3 },
  { type: 'birthday', isVisible: false, isRequired: false, position: 4 },
];

export const birthdaySchema = z
  .string({ error: 'Вкажіть дату народження' })
  .trim()
  .refine(
    (val) => {
      const parts = val.split('.');
      if (parts.length !== 2 && parts.length !== 3) return false;
      const [day, month, year = '2000'] = parts;
      return z.iso.date().safeParse(`${year}-${month}-${day}`).success;
    },
    { error: 'Некоректна дата народження' }
  )
  .transform((val): IBirthday => {
    const parts = val.split('.').map(Number);
    return { day: parts[0], month: parts[1], year: parts.length === 3 ? parts[2] : null };
  });

export const createContactFormSchema = (formFields?: IFormField[] | null) => {
  const fields = formFields ?? DEFAULT_FORM_FIELDS;
  const lastNameField = fields.find((f) => f.type === 'last_name');
  const instagramField = fields.find((f) => f.type === 'instagram');
  const telegramField = fields.find((f) => f.type === 'telegram');
  const commentField = fields.find((f) => f.type === 'comment');
  const birthdayField = fields.find((f) => f.type === 'birthday');

  const isLastNameRequired = Boolean(lastNameField?.isVisible && lastNameField.isRequired);
  const isInstagramRequired = Boolean(instagramField?.isVisible && instagramField.isRequired);
  const isTelegramRequired = Boolean(telegramField?.isVisible && telegramField.isRequired);
  const isCommentRequired = Boolean(commentField?.isVisible && commentField.isRequired);
  const isBirthdayRequired = Boolean(birthdayField?.isVisible && birthdayField.isRequired);

  return z.object({
    firstName: z
      .string()
      .trim()
      .min(2, "Ім'я повинно містити щонайменше 2 символи")
      .max(100, "Ім'я не може перевищувати 100 символів"),
    lastName: isLastNameRequired
      ? z
          .string({ error: 'Вкажіть прізвище' })
          .trim()
          .min(2, 'Прізвище повинно містити щонайменше 2 символи')
          .max(100, 'Прізвище не може перевищувати 100 символів')
      : z
          .string()
          .optional()
          .nullable()
          .transform((v) => {
            if (!v) return null;
            const s = v.trim();
            return s.length > 0 ? s : null;
          })
          .pipe(
            z
              .string()
              .min(2, 'Прізвище повинно містити щонайменше 2 символи')
              .max(100, 'Прізвище не може перевищувати 100 символів')
              .nullable()
          ),
    phoneNumber: phoneNumberSchema,
    instagramUsername: isInstagramRequired
      ? requiredInstagramUsernameSchema
      : instagramUsernameSchema,
    telegramUsername: isTelegramRequired ? requiredTelegramUsernameSchema : telegramUsernameSchema,
    comment: isCommentRequired
      ? z.string({ error: 'Додайте коментар' }).trim().min(1, 'Додайте коментар')
      : z
          .string()
          .optional()
          .nullable()
          .transform((v) => {
            if (!v) return null;
            const s = v.trim();
            return s.length > 0 ? s : null;
          }),
    birthday: isBirthdayRequired
      ? z
          .string({ error: 'Вкажіть дату народження' })
          .trim()
          .min(1, 'Вкажіть дату народження')
          .pipe(birthdaySchema)
      : z
          .string()
          .nullish()
          .transform((v) => (v?.trim() ? v.trim() : null))
          .pipe(birthdaySchema.nullable()),
  });
};

export type IClientFormInput = z.input<ReturnType<typeof createContactFormSchema>>;
export type IClientFormData = z.output<ReturnType<typeof createContactFormSchema>>;
export type ICreateBooking = ICreateBookingRequest;

type AssertAssignable<T extends U, U> = T;
export type _ClientFormContractCheck = AssertAssignable<
  IClientFormData,
  Omit<ICreateBookingRequest, 'masterId' | 'serviceIds' | 'timeSlotIds'>
>;
