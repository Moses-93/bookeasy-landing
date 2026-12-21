'use client';

import React from 'react';

import { useMask } from '@react-input/mask';
import { type CountryCode, getCountryCallingCode } from 'libphonenumber-js';
import { Globe } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Controller, useFormContext } from 'react-hook-form';
import PhoneInput from 'react-phone-number-input';
import en from 'react-phone-number-input/locale/en';
import ua from 'react-phone-number-input/locale/ua';
import 'react-phone-number-input/style.css';

import type { Locale } from '@/i18n/config';
import {
  DEFAULT_FORM_FIELDS,
  type IClientFormData,
  type IClientFormInput,
  type IFormField,
} from '@/lib/types';

const PHONE_LABELS: Record<Locale, typeof ua> = {
  uk: ua,
  en,
};

interface IClientFormFieldsProps {
  disabled?: boolean;
  formFields?: IFormField[] | null;
  defaultCountry: CountryCode;
}

const FieldError: React.FC<{ message?: string }> = ({ message }) => {
  const t = useTranslations();
  if (!message) return null;

  const text = message.startsWith('validation.') ? t(message as Parameters<typeof t>[0]) : message;

  return (
    <p role="alert" className="mt-1 text-xs font-medium text-red-600">
      {text}
    </p>
  );
};

export const ClientFormFields: React.FC<IClientFormFieldsProps> = ({
  disabled = false,
  formFields,
  defaultCountry,
}) => {
  const locale = useLocale() as Locale;
  const t = useTranslations('booking.form');
  const phoneLabels = PHONE_LABELS[locale];

  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<IClientFormInput, unknown, IClientFormData>();

  const birthdayInputRef = useMask({
    mask: '__.__.____',
    replacement: { _: /\d/ },
  });

  const allFields = (formFields ?? DEFAULT_FORM_FIELDS).filter((field) => field.isVisible);
  const lastNameField = allFields.find((field) => field.type === 'last_name');
  const customFields = allFields.filter(
    (field) => field.type !== 'comment' && field.type !== 'last_name'
  );
  const commentField = allFields.find((field) => field.type === 'comment');

  const birthdayRegistration = register('birthday');

  return (
    <>
      <fieldset
        disabled={disabled}
        className="flex flex-col overflow-hidden rounded-2xl border-[0.5px] border-slate-200/50 bg-white transition-opacity disabled:opacity-75">
        {/* Core Field: First Name */}
        <div className="flex flex-col border-b border-slate-100 px-4 py-2.5 transition-colors focus-within:bg-slate-50/50">
          <label
            htmlFor="client_first_name_input"
            className="mb-1 cursor-pointer text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            {t('firstNameLabel')} <span className="text-red-500">*</span>
          </label>
          <input
            id="client_first_name_input"
            type="text"
            autoComplete="given-name"
            autoCapitalize="words"
            placeholder={t('firstNamePlaceholder')}
            aria-invalid={Boolean(errors.firstName)}
            className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 outline-none"
            {...register('firstName')}
          />
          <FieldError message={errors.firstName?.message} />
        </div>

        {/* Dynamic Field: Last Name */}
        {lastNameField ? (
          <div className="flex flex-col border-b border-slate-100 px-4 py-2.5 transition-colors focus-within:bg-slate-50/50">
            <label
              htmlFor="client_last_name_input"
              className="mb-1 flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              {t('lastNameLabel')}{' '}
              {lastNameField.isRequired ? <span className="text-red-500">*</span> : null}
            </label>
            <input
              id="client_last_name_input"
              type="text"
              autoComplete="family-name"
              autoCapitalize="words"
              placeholder={t('lastNamePlaceholder')}
              aria-invalid={Boolean(errors.lastName)}
              className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 outline-none"
              {...register('lastName')}
            />
            <FieldError message={errors.lastName?.message} />
          </div>
        ) : null}

        {/* Core Field: Phone */}
        <div
          className={`flex flex-col px-4 py-2.5 ${
            customFields.length > 0 ? 'border-b border-slate-100' : ''
          } transition-colors focus-within:bg-slate-50/50`}>
          <label
            htmlFor="phone_number_input"
            className="mb-1 flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            {t('phoneLabel')} <span className="text-red-500">*</span>
          </label>
          <Controller
            name="phoneNumber"
            control={control}
            render={({ field }) => (
              <PhoneInput
                id="phone_number_input"
                name={field.name}
                defaultCountry={defaultCountry}
                countryOptionsOrder={['UA', 'PL', 'DE', 'CZ', 'GB', 'US', '|', '...']}
                labels={phoneLabels}
                international
                internationalIcon={Globe}
                countryCallingCodeEditable
                disabled={disabled}
                autoComplete="tel"
                placeholder={`+${getCountryCallingCode(defaultCountry)}`}
                className="flex w-full items-center gap-1.5 bg-transparent"
                numberInputProps={{
                  inputMode: 'tel',
                  'aria-invalid': Boolean(errors.phoneNumber),
                  className:
                    'w-full border-none bg-transparent p-0 text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-0',
                }}
                value={field.value || undefined}
                onBlur={field.onBlur}
                onChange={(value) => field.onChange(value ?? '')}
              />
            )}
          />
          <FieldError message={errors.phoneNumber?.message} />
        </div>

        {/* Dynamic Custom Fields */}
        {customFields.map((field, index) => {
          const isLast = index === customFields.length - 1;
          const borderClass = isLast ? '' : 'border-b border-slate-100';

          if (field.type === 'instagram') {
            return (
              <div
                key="instagram"
                className={`flex flex-col px-4 py-2.5 ${borderClass} transition-colors focus-within:bg-slate-50/50`}>
                <label
                  htmlFor="instagram_username_input"
                  className="mb-1 flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  {t('instagramLabel')}{' '}
                  {field.isRequired ? <span className="text-red-500">*</span> : null}
                </label>
                <input
                  id="instagram_username_input"
                  type="text"
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder={t('instagramPlaceholder')}
                  aria-invalid={Boolean(errors.instagramUsername)}
                  className="w-full border-none bg-transparent p-0 text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-0"
                  {...register('instagramUsername')}
                />
                <FieldError message={errors.instagramUsername?.message} />
              </div>
            );
          }

          if (field.type === 'telegram') {
            return (
              <div
                key="telegram"
                className={`flex flex-col px-4 py-2.5 ${borderClass} transition-colors focus-within:bg-slate-50/50`}>
                <label
                  htmlFor="telegram_username_input"
                  className="mb-1 flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  {t('telegramLabel')}{' '}
                  {field.isRequired ? <span className="text-red-500">*</span> : null}
                </label>
                <input
                  id="telegram_username_input"
                  type="text"
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder={t('telegramPlaceholder')}
                  aria-invalid={Boolean(errors.telegramUsername)}
                  className="w-full border-none bg-transparent p-0 text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-0"
                  {...register('telegramUsername')}
                />
                <FieldError message={errors.telegramUsername?.message} />
              </div>
            );
          }

          if (field.type === 'birthday') {
            return (
              <div
                key="birthday"
                className={`flex flex-col px-4 py-2.5 ${borderClass} transition-colors focus-within:bg-slate-50/50`}>
                <label
                  htmlFor="birthday_input"
                  className="mb-1 flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  {t('birthdayLabel')}{' '}
                  {field.isRequired ? <span className="text-red-500">*</span> : null}
                </label>
                <input
                  id="birthday_input"
                  type="text"
                  inputMode="numeric"
                  placeholder={t('birthdayPlaceholder')}
                  autoComplete="off"
                  aria-invalid={Boolean(errors.birthday)}
                  className="w-full border-none bg-transparent p-0 text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-0"
                  {...birthdayRegistration}
                  ref={(el) => {
                    if (el) {
                      birthdayInputRef.current = el;
                    }
                    birthdayRegistration.ref(el);
                  }}
                />
                <FieldError message={errors.birthday?.message} />
              </div>
            );
          }

          return null;
        })}
      </fieldset>

      {/* Comment Field */}
      {commentField ? (
        <div
          className={`flex flex-col rounded-2xl border-[0.5px] border-slate-200/50 bg-white px-4 py-3 transition-colors transition-opacity focus-within:bg-slate-50/50 ${disabled ? 'opacity-75' : ''}`}>
          <label
            htmlFor="comment_input"
            className="mb-1.5 flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            {t('commentLabel')}{' '}
            {commentField.isRequired ? <span className="text-red-500">*</span> : null}
          </label>
          <textarea
            id="comment_input"
            rows={4}
            disabled={disabled}
            autoComplete="off"
            autoCapitalize=""
            spellCheck={false}
            placeholder={t('commentPlaceholder')}
            aria-invalid={Boolean(errors.comment)}
            className="w-full resize-none border-none bg-transparent p-0 text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-0 disabled:cursor-not-allowed"
            {...register('comment')}
          />
          <FieldError message={errors.comment?.message} />
        </div>
      ) : null}
    </>
  );
};
